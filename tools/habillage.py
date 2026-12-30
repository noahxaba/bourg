#!/usr/bin/env python3
"""Pièces dessinées de l'interface : cadres en pixels et signes de la police.

    python3 tools/habillage.py      (demande : pip install pillow fonttools brotli)

- Cadres (boutons, cartes, champs, planche de bois des pages) : dessinés ici, sur une grille de 3 px d'écran,
  puis recopiés en variables CSS dans `habillage.css`, entre les deux repères. Ne pas les retoucher à la main.
- Signes : Tiny5 n'a ni croix, ni coche, ni étoile, ni flocon… Sans dessin, chaque téléphone met les siens
  (parfois un emoji en couleur). `polices/signes.woff2` les dessine sur la grille de Tiny5.
"""
import base64, io, os, random
from PIL import Image

ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Z = 9  # un pixel du dessin = 9 px d'image = 3 px d'écran sur un iPhone (net aussi en 2x)


def hx(c):
    c = c.lstrip('#')
    return tuple(int(c[i:i + 2], 16) for i in range(0, len(c), 2)) + ((255,) if len(c) == 6 else ())


def uri(im):
    im = im.resize((im.width * Z, im.height * Z), Image.NEAREST)
    b = io.BytesIO()
    im.quantize(colors=32, method=Image.Quantize.FASTOCTREE).save(b, 'PNG', optimize=True)
    return 'url(data:image/png;base64,' + base64.b64encode(b.getvalue()).decode() + ')'


# coins en marches : combien de pixels manquent sur chaque rangée en partant du bord
COIN = {1: [1], 2: [2, 1], 3: [3, 2, 1], 4: [4, 2, 1, 1]}


def forme(w, h, r):
    """Ensemble des pixels d'un rectangle aux coins en marches."""
    m = COIN.get(r, [])
    out = set()
    for y in range(h):
        k = m[y] if y < len(m) else m[h - 1 - y] if h - 1 - y < len(m) else 0
        out |= {(x, y) for x in range(k, w - k)}
    return out


def bord(s):
    return {(x, y) for x, y in s if any((x + a, y + b) not in s for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))}


def cadre(encre, fond, clair=None, socle=None, ombre=None, creux=None, r=2, n=11, enfonce=False):
    """Pièce 9 tranches. `socle` = tranche du bas (épaisseur), `ombre` = ombre plate sous la pièce.
    Une pièce enfoncée n'a plus ni socle ni ombre : le bouton descend de 3 px par le CSS."""
    im = Image.new('RGBA', (n, n + 1), (0, 0, 0, 0))
    p = im.load()
    s = forme(n, n, r)
    if ombre and not enfonce:
        for x, y in s:
            p[x, y + 1] = hx(ombre)
    b = bord(s)
    dedans = s - b
    for q in dedans:
        p[q] = hx(fond)
    for x, y in dedans:
        if (x, y - 1) in b and clair:
            p[x, y] = hx(clair)
        if (x, y - 1) in b and creux:
            p[x, y] = hx(creux)
        if (x, y + 1) in b and socle and not enfonce:
            p[x, y] = hx(socle)
    for q in b:
        p[q] = hx(encre)
    return im


def planche():
    """Haut de page : une large planche de bois, le papier dessous. Aucun joint au milieu : il barrait le nom de la page. Tranches : haut 26, côtés 8, bas 2."""
    W, HB, H = 8 + 96 + 8, 24, 32
    rnd = random.Random(7)
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    p = im.load()
    m = [5, 3, 2, 1, 1]
    s = {(x, y) for y in range(H) for x in range(m[y] if y < 5 else 0, W - (m[y] if y < 5 else 0))}
    b = {(x, y) for x, y in s if any((x + i, y + j) not in s and y + j < H for i, j in ((1, 0), (-1, 0), (0, -1)))}
    BOIS, CLAIR, FONCE, VEINE, ENCRE = '#a06a44', '#c08a5c', '#7c4c32', '#93603e', '#5a3a28'
    for x, y in s:
        c = '#fff6e2'
        if y < HB - 1:
            c = BOIS
            if y == 1:
                c = CLAIR
            elif y == HB - 2:
                c = FONCE
        elif y == HB - 1:
            c = ENCRE
        elif y == HB:
            c = '#e2cdb8'  # ombre de la planche sur le papier
        p[x, y] = hx(c)
    for y0, y1 in ((3, 21),):  # veines du bois, courtes et irrégulières
        for y in range(y0, y1, 2):
            x = rnd.randrange(4, 16)
            while x < W - 6:
                L = rnd.randrange(5, 19)
                for i in range(L):
                    if x + i < W - 4 and (x + i, y) in s:
                        p[x + i, y] = hx(VEINE)
                if rnd.random() < .45 and x + L + 1 < W - 4:
                    p[x + L, y + 1] = hx(VEINE)
                x += L + rnd.randrange(8, 26)
    for x, y in ((8 + 22, 6), (8 + 71, 18)):  # nœuds du bois
        for i, j, c in ((0, 0, FONCE), (1, 0, FONCE), (-1, 0, VEINE), (2, 0, VEINE), (0, -1, VEINE), (1, -1, VEINE), (0, 1, VEINE), (1, 1, VEINE)):
            p[x + i, y + j] = hx(c)
    for q in b:
        p[q] = hx(ENCRE)
    return im


def dessin(rangs, pal):
    im = Image.new('RGBA', (len(rangs[0]), len(rangs)), (0, 0, 0, 0))
    for y, l in enumerate(rangs):
        for x, c in enumerate(l):
            if c in pal:
                im.putpixel((x, y), hx(pal[c]))
    return im


ENCRE = '#5a3a28'
PIECES = {
    # boutons : miel = l'action principale, papier = les autres, prune = l'onglet choisi, brique = on efface
    'miel': cadre(ENCRE, '#ffd36b', '#ffefb0', '#e39c3c', '#3a2c5c55'),
    'miel-bas': cadre(ENCRE, '#f6bf56', creux='#d98f34', enfonce=True),
    'papier': cadre(ENCRE, '#fff3d6', '#fffdf6', '#e9c993', '#3a2c5c40'),
    'papier-bas': cadre(ENCRE, '#f8e4b8', creux='#e0bd84', enfonce=True),
    'prune': cadre('#392337', '#5e3c54', '#7c566e', '#432a3e', '#3a2c5c40'),
    'brique': cadre('#672a31', '#b8483f', '#d8736052'[:7], '#8a3236', '#3a2c5c40'),
    'brique-bas': cadre('#672a31', '#a23c38', creux='#7c2a30', enfonce=True),
    'eteint': cadre('#cbb092', '#f1e3c8', r=2, enfonce=True),
    'diamant': cadre('#10173e', '#b4e2ff', '#f4fdff', '#6cb0e8', '#10173e'),
    'diamant-bas': cadre('#10173e', '#9bd2f6', creux='#5a9ad8', enfonce=True),
    # onglets et filtres au repos, plus légers que les boutons
    'onglet': cadre('#d2ae80', '#fffaee', '#ffffff', '#f0dcb6', '#3a2c5c1c'),
    # fiches : une feuille posée sur la page
    'feuille': cadre('#dcb987', '#fffaf0', '#ffffff', None, '#e9d3aa', r=2),
    'feuille-prete': cadre('#c0761a', '#fff2c8', '#fffbe6', '#ffe09a', '#e0b060', r=2),
    'champ': cadre('#b58a62', '#fffdf6', creux='#ecd9b8', r=1),
    # bulles, messages, fenêtres
    'panneau': cadre(ENCRE, '#fff6e2', '#fffdf6', '#f0dab0', '#3a2c5c70', r=3, n=13),
    'refus': cadre('#8a3236', '#ffe9dc', '#fff6ee', '#f2c4b0', '#3a2c5c70', r=3, n=13),
    'planche': planche(),
    # réglettes et interrupteur
    'rail': cadre('#a8805a', '#ecd9b8', creux='#d2b48a', r=1, n=5),
    'curseur': dessin([
        '..kkkk..', '.kHHHHk.', 'kHmmmmmk', 'kmmoommk', 'kmmoommk', 'kmmmmmsk', '.kssssk.', '..kkkk..'],
        {'k': ENCRE, 'H': '#ffefb0', 'm': '#ffd36b', 's': '#e39c3c', 'o': '#c0761a'}),
    'leve-non': dessin([
        '.kkkkkkkkkkkkk.', 'kcccccccccccddk', 'kwHHHHkccccddck'.replace('w', 'k'), 'kkHmmskcccccxck'.replace('x', 'c'),
        'kkmmmskccccccck', 'kkmssskccccccck', 'kbkkkkbbbbbbbbk', '.kkkkkkkkkkkkk.'],
        {'k': ENCRE, 'c': '#d9bf9a', 'd': '#d9bf9a', 'b': '#e8d3ae', 'H': '#fffdf6', 'm': '#fff3d6', 's': '#e0bd84'}),
    'leve-oui': dessin([
        '.kkkkkkkkkkkkk.', 'kccccccccccccck', 'kcccccccckHHHHk', 'kcccccccckHmmsk',
        'kcccccccckmmmsk', 'kcccccccckmsssk', 'kbbbbbbbbbkkkkk', '.kkkkkkkkkkkkk.'],
        {'k': ENCRE, 'c': '#e8a332', 'b': '#ffc95c', 'H': '#fffdf6', 'm': '#fff3d6', 's': '#e0bd84'}),
    'fleche-bas': dessin(['kkkkkkk', '.kkkkk.', '..kkk..', '...k...'], {'k': '#8a5a3a'}),
}

# enseignes des pages qui n'ont pas de bouton à elles (14 × 14) ; les autres reprennent le logo de leur bouton (ensLogo, index.html)
EP = {'k': '#3f2a2c', 'w': '#fffdf6', 'c': '#f3dfb8', 'C': '#d9b98a', 'r': '#d8504a', 'R': '#a8343c', 'b': '#8fc0ea', 'B': '#5a8ad0',
      'g': '#7cb86a', 'G': '#4a8a55', 'y': '#ffd36b', 'Y': '#fff0b0', 'o': '#e39c3c', 'O': '#c0761a', 'm': '#a8744e', 'M': '#7c4c32',
      's': '#ffd8b8', 'p': '#5e3c54', 'v': '#c8d0e0', 'V': '#8a92b0'}
ENSEIGNES = {
    'bric': ['.kkkkkkkkkkkk.', 'krrwwrrwwrrwwk', 'krrwwrrwwrrwwk', 'krrwwrrwwrrwwk', 'kRRccRRccRRcck', '.kkkkkkkkkkkk.', '.kccccccccccC.'.replace('C.', 'k.'),
             '.kckkkkckkkck.', '.kckbbkckOkck.', '.kckbbkckOkck.', '.kckkkkckykck.', '.kcccccckOkck.', '.kkkkkkkkkkkk.', '..............'],
    'maison': ['......kk......', '.....krrk.kk..', '....krrrrkmk..', '...krrrrrrkk..', '..krrrrrrrrk..', '.krrrrrrrrrrk.', 'krRRRRRRRRRRrk',
               '.kwwwwwwwwwck.', '.kwkkkwwkkkck.', '.kwkbkwwkmkck.', '.kwkkkwwkmkck.', '.kwwwwwwkykck.', '.kkkkkkkkkkkk.', '..............'],
    'infos': ['.....y........', '..y..y..y.....', '...kkkkk......', '..kYyyyyk.....', '.kYyyyyyokkk..', 'yykyyyykkwwwk.', '..kyyykwwwwwwk',
              '..kyyokwwwwwwk', '...kkkwwwwwwwk', '..y.kwwwwwwwvk', '....kvvvvvvvvk', '.....kkkkkkkk.', '..............', '..............'],
    'planter': ['..............', '..kkk...kkk...', '.kgggk.kgggk..', '.kggGgkgGggk..', '..kgGgkgGgk...', '...kkGkGkk....', '.....kGk......',
                '.....kGk......', '..kkkkGkkkkk..', '.kmmmmmmmmmMk.', 'kmMmmmMmmmMMMk', 'kMMmMMMMmMMMMk', '.kkkkkkkkkkkk.', '..............'],
    'date': ['...kk....kk...', '.kkvkkkkkvkkk.', '.krrrrrrrrrrk.', '.kRRRRRRRRRRk.', '.kwwwwwwwwwck.', '.kwCCwCCwCCck.', '.kwwwwwwwwwck.',
             '.kwCCwrrwCCck.', '.kwwwwrrwwwck.', '.kwCCwCCwwwck.', '.kwwwwwwwwwck.', '.kcccccccccck.', '.kkkkkkkkkkkk.', '..............'],
    'frimas': ['....kkkkk.....', '....kpppk.....', '....krrrk.....', '..kkkkkkkkk...', '...kwwwwwk....', '...kwkwkwk....', '...kwwowwk....',
               '..krrrrrrrk...', '.kwwwwwrwwvk..', 'kwwwwkwrwwwvk.', 'kwwwwwwwwwwvk.', 'kwwwwkwwwwvvk.', '.kvwwwwwvvvk..', '..kkkkkkkkk...'],
}
for _n, _r in ENSEIGNES.items():
    PIECES['e-' + _n] = dessin([(_l + '.' * 14)[:14] for _l in _r], EP)


# --- pièces de l'écran de jeu ---
VIDE = '#00000000'


def cadran():
    """Horloge : une lucarne arrondie. Rend la pièce et la découpe du ciel (polygone CSS, 1 pixel = 3 px)."""
    W, H, HR = 27, 28, 14
    im = Image.new('RGBA', (W, H + 1), (0, 0, 0, 0))
    m = [round(13.5 - (13.5 ** 2 - (13 - y) ** 2) ** .5) for y in range(HR)]
    bas = {H - 1: 2, H - 2: 1}
    s = {(x, y) for y in range(H) for x in range(m[y] if y < HR else bas.get(y, 0), W - (m[y] if y < HR else bas.get(y, 0)))}
    b = bord(s)
    for x, y in s:
        im.putpixel((x, y + 1), hx('#3a2c5c40'))
    for x, y in s:
        c = '#fff3d6'
        if (x, y) in b or y == HR:
            c = ENCRE
        elif y == HR + 1:
            c = '#fffdf6'
        elif (x, y + 1) in b:
            c = '#e9c993'
        im.putpixel((x, y), hx(c))
    g, d = [], []
    for y in range(1, HR):
        xs = [x for x in range(W) if (x, y) in s and (x, y) not in b]
        a, z = min(xs) - 1, max(xs)
        g += [(a, y - 1), (a, y)]
        d += [(z, y - 1), (z, y)]
    poly = 'polygon(' + ','.join(f'{x * 3}px {y * 3}px' for x, y in d + g[::-1]) + ')'
    return im, poly


def coin():
    """Quart de rond derrière le carnet."""
    N = 24
    im = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    s = {(x, y) for x in range(N) for y in range(N) if (N - x - .5) ** 2 + (N - y - .5) ** 2 < 23.7 ** 2}
    b = {(x, y) for x, y in s if (x - 1, y) not in s or (x, y - 1) not in s}
    for x, y in s:
        k = x + y
        c = '#ffe9b4' if k < 20 else '#f6d596' if k > 26 else '#ffe9b4' if (x + y * 2) % 4 < 2 else '#f6d596'
        if (x, y) in b:
            c = ENCRE
        elif (x - 1, y) in b or (x, y - 1) in b:
            c = '#fff8dc'
        im.putpixel((x, y), hx(c))
    return im


def rond(n, encre, fond, clair=None, socle=None, ombre=None):
    im = Image.new('RGBA', (n, n + 1), (0, 0, 0, 0))
    s = {(x, y) for x in range(n) for y in range(n) if (x + .5 - n / 2) ** 2 + (y + .5 - n / 2) ** 2 < (n / 2) ** 2 + .3}
    b = bord(s)
    for x, y in s if ombre else ():
        im.putpixel((x, y + 1), hx(ombre))
    for x, y in s:
        c = encre if (x, y) in b else clair if clair and (x, y - 1) in b else socle if socle and (x, y + 1) in b else fond
        im.putpixel((x, y), hx(c))
    return im


def halo(n=17):
    """Lueur tramée du diamant."""
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0))
    for x in range(n):
        for y in range(n):
            r = ((x - n // 2) ** 2 + (y - n // 2) ** 2) ** .5
            if r < 5.4 or r < 7 and (x + y) % 2 == 0 or r < 8.4 and x % 2 == 0 and y % 2 == 0:
                im.putpixel((x, y), hx('#8fdcff' + ('b0' if r < 5.4 else '88')))
    return im


CADRAN, CIEL = cadran()
PIECES.update({
    # contour seul : le fond vient de l'élément (jauge du niveau, scène de l'évènement)
    'contour': cadre(ENCRE, VIDE, '#fffdf6cc', '#d6954f55', '#3a2c5c40'),
    'contour-fete': cadre('#4a2034', VIDE, None, None, '#3a2c5c40'),
    'cadran': CADRAN,
    'coin': coin(),
    'bulle': rond(16, ENCRE, '#fff3d6', '#fffdf6', '#ecc88a', '#3a2c5c55'),
    'bulle-bas': rond(16, ENCRE, '#ffdf92', '#e9b860'),
    'mot': cadre(ENCRE, '#fff6e2', r=1, n=7, enfonce=True),
    'pastille': cadre('#6a2236', '#cf3f4c', '#ee8078', '#a02c40', r=2, n=8, enfonce=False),
    'manche': rond(37, '#fffdf699', '#fffdf61c'),
    'pouce': rond(15, '#fffdf6', '#fffdf6a8'),
    'halo': halo(),
    'eclat': dessin(['..w..', '..w..', 'wwwww', '..w..', '..w..'], {'w': '#ffffff'}),
    'flocons': dessin(['.w...........', '.............', '.............', '........w....', '.............', '.............', '...w.........', '.............', '...........w.', '.............', '.............'], {'w': '#ffffffcc'}),
})

# signes : grille de Tiny5 (1 pixel = 128 unités), dernière rangée = un pixel sous la ligne
SIGNES = {
    '✕': ['x.....x', 'xx...xx', '.xx.xx.', '..xxx..', '.xx.xx.', 'xx...xx', 'x.....x'],
    '✓': ['', '......x', '.....xx', 'xx..xx.', '.xxxx..', '..xx...', ''],
    '★': ['...x...', '...x...', 'xxxxxxx', '.xxxxx.', '..xxx..', '.xx.xx.', '.x...x.'],
    '☆': ['...x...', '..x.x..', 'xxx.xxx', '.x...x.', '.x.x.x.', 'xxx.xxx', ''],
    '♥': ['', '.xx.xx.', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'],
    '✦': ['...x...', '...x...', '..xxx..', 'xxxxxxx', '..xxx..', '...x...', '...x...'],
    '✨': ['..x....', '.xxx..x', 'xxxxx..', '.xxx.x.', '..x.xxx', 'x....x.', ''],
    '❄': ['...x...', '.x.x.x.', '..xxx..', 'xxx.xxx', '..xxx..', '.x.x.x.', '...x...'],
    '⚠': ['...x...', '..xxx..', '..x.x..', '.xx.xx.', '.xxxxx.', 'xxx.xxx', 'xxxxxxx'],
    '▸': ['', 'x..', 'xx.', 'xxx', 'xx.', 'x..', ''],
    '▾': ['', '', 'xxxxx', '.xxx.', '..x..', '', ''],
    '◆': ['...x...', '..xxx..', '.xxxxx.', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'],
    '●': ['', '.xxx.', 'xxxxx', 'xxxxx', 'xxxxx', '.xxx.', ''],
    '→': ['', '...x..', '...xx.', 'xxxxxx', '...xx.', '...x..', ''],
    '←': ['', '..x...', '.xx...', 'xxxxxx', '.xx...', '..x...', ''],
    '↻': ['', '.xxx.x', 'x...xx', 'x..xxx', 'x.....', 'x...x.', '.xxx..'],
    '☀': ['...x...', '.x...x.', '..xxx..', 'x.xxx.x', '..xxx..', '.x...x.', '...x...'],
    '☁': ['', '..xx...', '.xxxxx.', 'xxxxxxx', 'xxxxxxx', '', ''],
    '🌙': ['.xxx..', 'xx....', 'xx....', 'xxx..x', 'xxxxxx', '.xxxx.', ''],
}


def police():
    from fontTools.fontBuilder import FontBuilder
    from fontTools.pens.ttGlyphPen import TTGlyphPen
    U = 128
    noms, cmap, larg, dess = ['.notdef'], {}, {'.notdef': (512, 0)}, {'.notdef': TTGlyphPen(None).glyph()}
    for ch, rangs in SIGNES.items():
        n = 'u%04X' % ord(ch)
        noms.append(n)
        cmap[ord(ch)] = n
        pen = TTGlyphPen(None)
        w = max(map(len, rangs))
        for i, l in enumerate(rangs):  # une rangée de pixels = un rectangle
            y, x = (5 - i) * U, 0
            while x < len(l):
                if l[x] != 'x':
                    x += 1
                    continue
                a = x
                while x < len(l) and l[x] == 'x':
                    x += 1
                pen.moveTo((a * U, y)); pen.lineTo((a * U, y + U)); pen.lineTo((x * U, y + U)); pen.lineTo((x * U, y)); pen.closePath()
        dess[n] = pen.glyph()
        larg[n] = ((w + 1) * U, 0)
    fb = FontBuilder(1024, isTTF=True)
    fb.setupGlyphOrder(noms)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(dess)
    fb.setupHorizontalMetrics(larg)
    fb.setupHorizontalHeader(ascent=896, descent=-256)
    fb.setupNameTable({'familyName': 'Bourg Signes', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=896, sTypoDescender=-256, usWinAscent=1536, usWinDescent=512)
    fb.setupPost()
    fb.font['head'].created = fb.font['head'].modified = 3860000000  # même fichier à chaque fois
    fb.font.recalcTimestamp = False
    fb.font.flavor = 'woff2'
    fb.font.save(os.path.join(ICI, 'polices/signes.woff2'))
    return ','.join('U+%X' % c for c in sorted(cmap))


def main():
    plage = police()
    css = os.path.join(ICI, 'habillage.css')
    t = open(css, encoding='utf8').read()
    a, z = '/* <pièces> */', '/* </pièces> */'
    lignes = [":root{"] + [f'--p-{k}:{uri(im)};' for k, im in PIECES.items()] + [f'--ciel:{CIEL};', '}',
        f"@font-face{{font-family:Tiny5;font-weight:400;font-display:swap;src:url(polices/signes.woff2) format('woff2');unicode-range:{plage}}}"]
    t = t[:t.index(a) + len(a)] + '\n' + '\n'.join(lignes) + '\n' + t[t.index(z):]
    open(css, 'w', encoding='utf8').write(t)
    if os.environ.get('PLANCHE'):  # aperçu des pièces, pour les relire en grand
        W = max(i.width for i in PIECES.values()) * 6 + 20
        o = Image.new('RGB', (W, sum(i.height * 6 + 10 for i in PIECES.values())), '#cfd8ea')
        y = 5
        for im in PIECES.values():
            g = im.resize((im.width * 6, im.height * 6), Image.NEAREST)
            o.paste(g, (10, y), g)
            y += g.height + 10
        o.save(os.environ['PLANCHE'])


main()
