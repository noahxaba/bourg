"""Personnage de base : pièces dessinées à la main (tools/perso/*.txt) -> données CH dans index.html.

Lettres des pièces :
  cheveux 1 2 3 4 (clair -> foncé) · peau S s t · haut W w v · pantalon P p q
  trait intérieur i · contour o · chaussures B b n · blanc de l'œil e · iris r · pupille k · joues c
Le jeu assemble tête + corps à l'exécution (une tête par coiffure et par vue : face, profil, dos).

Usage : python3 tools/perso.py      (met à jour la ligne « const PERSO=... » de index.html)
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'tools', 'perso')
LT = '1234SstWwvPpqioBbnerkc'
PAL = ['#e6a052', '#c4743a', '#9c5230', '#6e3426',   # 0 cheveux
       '#fde0c2', '#f2bf98', '#d89874',              # 1 peau
       '#f7f2e8', '#dcd4ca', '#b0a6b0',              # 2 haut
       '#6e7eaa', '#4c5680', '#363c5e',              # 3 pantalon
       '#5a3438', '#2c1a22',                         # 4 traits
       '#a68c76', '#7c6456', '#5a463e',              # 5 chaussures
       '#fffaf2',                                    # 6 blanc des yeux
       '#8a5a34', '#3a2430',                         # 7 iris, pupille
       '#f4a294']                                    # 8 joues
GRP = [0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 7, 7, 8]
STYLES = ['epis', 'carre', 'long', 'queue']
VIEWS = ['front', 'side', 'back']


def load(n):
    rows = [l.rstrip('\n') for l in open(os.path.join(D, n + '.txt'), encoding='utf8')]
    while rows and not rows[-1].strip(): rows.pop()
    w = max(len(r) for r in rows)
    for r in rows:
        for c in r:
            assert c == '.' or c in LT, (n, c)
    return [r.ljust(w, '.') for r in rows]


def main():
    heads = {s: {v: load(('head' if s == 'epis' else s) + '_' + v) for v in VIEWS} for s in STYLES}
    bodies = {n[:-4]: load(n[:-4]) for n in sorted(os.listdir(D)) if n.startswith('body_')}
    ch = {'lt': LT, 'pal': PAL, 'grp': GRP, 'heads': heads, 'bodies': bodies}
    p = os.path.join(ROOT, 'index.html'); t = open(p, encoding='utf8').read()
    line = 'const PERSO=' + json.dumps(ch, separators=(',', ':'), ensure_ascii=False) + ';\n'
    t, n = re.subn(r'const PERSO=\{.*\n', lambda m: line, t, count=1)
    if not n:
        t = t.replace('/* ===== Personnage de base', line + '/* ===== Personnage de base', 1)
    open(p, 'w', encoding='utf8').write(t)
    print('ok', len(line), 'octets')


if __name__ == '__main__':
    main()
