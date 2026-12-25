"""Dessine l'icône de l'app à partir de logo.png : python3 tools/icone.py (demande Pillow).

Écrit icon.png (iPhone), icon-192.png, icon-512.png et icon-ronde.png (Android, avec une marge).
"""
import random
from pathlib import Path
from PIL import Image, ImageDraw

R = Path(__file__).resolve().parent.parent
N, PX = 1024, 16                      # taille de travail, taille d'un pixel de neige
ENCRE = (36, 24, 42, 255)             # contour prune de la charte
CIEL = ('#4f9df0', '#8cc8fa', '#d3efff')
LETTRES = [(4, 14), (15, 25), (26, 36), (37, 45), (46, 56)]   # colonnes de B, o, u, r, g
SAUT = [1, -2, 1, -2, 0]              # chaque lettre monte ou descend un peu
W = (255, 255, 255)


def lettre(logo, a, b):
    """Une lettre seule, avec son contour refait tout autour."""
    im = Image.new('RGBA', (b - a + 2, 27))
    for y in range(3, 25):
        for x in range(a, b):
            p = logo.getpixel((x, y))
            if p[3] < 128 or (x > 53 and y < 7):     # les étincelles du logo ne comptent pas
                continue
            im.putpixel((x - a + 1, y + 1), p)
    plein = [(x, y) for x in range(im.width) for y in range(27) if sum(im.getpixel((x, y))[:3]) > 130]
    for x, y in plein:
        for i, j in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if im.getpixel((i, j))[3] == 0:
                im.putpixel((i, j), ENCRE)
    return im


def mot():
    logo = Image.open(R / 'logo.png').convert('RGBA')
    im = Image.new('RGBA', (59, 33))
    for (a, b), s in zip(LETTRES, SAUT):
        im.alpha_composite(lettre(logo, a, b), (a - 1, 3 + s))
    return im.crop(im.getbbox())


def ciel():
    a, m, b = [tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) for c in CIEL]
    im = Image.new('RGB', (N, N))
    for y in range(N):
        t = y / (N - 1) * 2
        p, q, t = (a, m, t) if t < 1 else (m, b, t - 1)
        im.paste(tuple(round(u + (v - u) * t) for u, v in zip(p, q)), (0, y, N, y + 1))
    return im


def flocon(d, x, y, s, c=W, traine=True):
    def r(i, j, w, h, f):
        d.rectangle([(x + i) * PX, (y + j) * PX, (x + i + w) * PX - 1, (y + j + h) * PX - 1], fill=f)
    if traine and s:
        for q in range(1, 4):
            r(q + s, -q - s, 1, 1, W + (150 - q * 35,))
    r(-s, 0, 2 * s + 1, 1, c)
    r(0, -s, 1, 2 * s + 1, c)
    if s == 2:
        r(-1, -1, 3, 3, c)


def neige(im, haut, bas):
    """Flocons de trois tailles qui filent en diagonale, sans passer sous le mot."""
    d, h, pris = ImageDraw.Draw(im, 'RGBA'), random.Random(11), []
    for _ in range(9000):
        x, y = h.randrange(1, N // PX - 1), h.randrange(1, N // PX - 1)
        if len(pris) == 30:
            break
        if haut < y < bas or any(abs(x - a) + abs(y - b) < 7 for a, b in pris):
            continue
        flocon(d, x, y, [1, 0, 0, 0, 1, 2][len(pris) % 6])
        pris.append((x, y))
    flocon(d, 57, 17, 2, (255, 246, 210), False)


def icone(u):
    im = ciel()
    neige(im, 17, 47)
    m = mot()
    m = m.resize((m.width * u, m.height * u), Image.NEAREST)
    im.paste(m, ((N - m.width) // 2, (N - m.height) // 2), m)
    return im


if __name__ == '__main__':
    grande = icone(17)
    for nom, t in (('icon.png', 180), ('icon-192.png', 192), ('icon-512.png', 512)):
        grande.resize((t, t), Image.LANCZOS).save(R / nom, optimize=True)
    icone(14).resize((512, 512), Image.LANCZOS).save(R / 'icon-ronde.png', optimize=True)
