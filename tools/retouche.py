"""Retouche légère de la planche d'origine du personnage (tools/sprites-origine.json).

On garde les dessins et les nuances de la planche ; on corrige seulement :
  - les pixels isolés accrochés au vide (pixels en trop),
  - les trous d'un pixel dans la silhouette (pixels manquants),
  - les pixels clairs posés sur le bord (le contour reste fermé),
  - les grains isolés (un pixel d'une autre matière perdu au milieu d'une zone).

Usage : python3 tools/retouche.py [chemin.json]   (sans argument : met à jour « const SPR=... » dans index.html)
"""
import json, os, re, sys
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AL = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
SRC = json.load(open(os.path.join(ROOT, 'tools', 'sprites-origine.json')))
PAL = SRC['pal']
GRP = SRC['grp']
OUT = 4


def lum(i):
    h = PAL[i].lstrip('#'); r, g, b = (int(h[k:k + 2], 16) for k in (0, 2, 4))
    return .3 * r + .59 * g + .11 * b


def N4(G, x, y):
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        X, Y = x + dx, y + dy
        yield G[Y][X] if 0 <= Y < len(G) and 0 <= X < len(G[0]) else None


def N8(G, x, y):
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            if dx or dy:
                X, Y = x + dx, y + dy
                yield G[Y][X] if 0 <= Y < len(G) and 0 <= X < len(G[0]) else None


def clean(w, h, ax, s):
    G = [[None if s[y * w + x] == '.' else AL.index(s[y * w + x]) for x in range(w)] for y in range(h)]
    g = lambda v: None if v is None else GRP[v]
    fixes = Counter()
    # 1. pixels en trop
    for _ in range(2):
        for y in range(h):
            for x in range(w):
                if G[y][x] is not None and sum(v is not None for v in N4(G, x, y)) <= 1:
                    G[y][x] = None; fixes['trop'] += 1
    # 2. pixels manquants
    for y in range(h):
        for x in range(w):
            if G[y][x] is None and sum(v is not None for v in N4(G, x, y)) >= 3:
                c = Counter(v for v in N8(G, x, y) if v is not None)
                G[y][x] = c.most_common(1)[0][0]; fixes['manquant'] += 1
    neck = next((y for y in range(h) if sum(1 for x in range(w) if g(G[y][x]) == 2) >= 4), h)
    # 3. contour fermé : un pixel clair sur le bord devient trait
    for y in range(h):
        for x in range(w):
            v = G[y][x]
            if v is not None and g(v) != OUT and any(n is None for n in N4(G, x, y)) and lum(v) > 95:
                G[y][x] = 25; fixes['contour'] += 1
    # 4. grains isolés (hors yeux)
    N = [r[:] for r in G]
    for y in range(h):
        for x in range(w):
            v = G[y][x]
            if v is None or g(v) == OUT: continue
            if y < neck and g(v) == 2: continue                    # reflets des yeux
            nb = [n for n in N8(G, x, y)]
            if any(n is None for n in nb): continue
            same = sum(1 for n in nb if g(n) == g(v))
            cg = Counter(g(n) for n in nb if g(n) != OUT)
            if same == 0 and cg and cg.most_common(1)[0][1] >= 5:
                tg = cg.most_common(1)[0][0]
                N[y][x] = Counter(n for n in nb if g(n) == tg).most_common(1)[0][0]; fixes['grain'] += 1
            elif same >= 1:
                ci = Counter(n for n in nb)
                top, k = ci.most_common(1)[0]
                if k >= 6 and v not in nb and g(top) == g(v):
                    N[y][x] = top; fixes['nuance'] += 1
    G = N
    return ''.join('.' if v is None else AL[v] for r in G for v in r), fixes


def build():
    fr, tot = {}, Counter()
    for k, (w, h, ax, s) in SRC['fr'].items():
        s2, f = clean(w, h, ax, s); fr[k] = [w, h, ax, s2]; tot += f
    return {'pal': PAL, 'grp': GRP, 'fr': fr, 'seq': SRC['seq']}, tot


if __name__ == '__main__':
    out, tot = build()
    print('corrections :', dict(tot))
    if len(sys.argv) > 1:
        json.dump(out, open(sys.argv[1], 'w'))
    else:
        p = os.path.join(ROOT, 'index.html'); t = open(p, encoding='utf8').read()
        line = 'const SPR=' + json.dumps(out, separators=(',', ':')) + ';\n'
        t, n = re.subn(r'const SPR=\{.*\n', lambda m: line, t, count=1)
        assert n, 'ligne const SPR= introuvable'
        open(p, 'w', encoding='utf8').write(t)
