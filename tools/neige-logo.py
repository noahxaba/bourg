#!/usr/bin/env python3
"""Dessine la neige posée sur le logo de l'écran titre (logo-neige.png).

    python3 tools/neige-logo.py

Une case du logo (59 × 25) = 4 pixels de neige. Il faut Pillow et numpy.
"""
import os
import numpy as np
from PIL import Image

RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
N = 4
W, H = 59 * N, 25 * N
rng = np.random.default_rng(12)

# congères posées sur les lettres : début, fin, dessus de la lettre (en cases), épaisseur, sommet (0 à 1)
TAS = [(3.1, 13.7, 4, 3.0, .4), (14.2, 24.6, 8, 2.7, .6), (24.7, 29.9, 8, 1.9, .4),
       (30.9, 36.0, 8, 2.2, .62), (35.8, 45.0, 8, 2.5, .32), (45.2, 55.3, 8, 3.0, .6)]
# langues de neige qui débordent sur la lettre : centre, demi-largeur, longueur (en cases)
LANGUES = [(4.6, 1.1, 1.0), (8.3, 1.5, .7), (12.2, 1.2, 1.9), (15.9, 1.1, 1.7), (20.6, 1.7, .8), (23.6, .8, 1.3),
           (26.2, 1.0, 1.2), (28.8, .7, .7), (32.3, .9, .7), (34.6, 1.0, 1.6), (37.9, 1.2, 1.3), (42.6, 1.3, .9),
           (47.0, 1.2, 1.1), (50.6, 1.4, .7), (53.6, 1.0, 2.0)]
# neige tombée dans les creux des lettres : début, fin, fond, épaisseur
CREUX = [(7, 11, 8, .8), (7, 11, 13, 1.1), (18, 21, 13, 1.2), (29, 32, 13, 1.3), (49, 52, 13, 1.2), (46, 49, 17, .9)]
# glaçons : colonne, longueur (en pixels de neige)
GLACONS = [(20, 3), (47, 8), (50, 4), (63, 5), (94, 4), (105, 3), (137, 7), (140, 4), (152, 4), (188, 3), (213, 8), (216, 5)]

NUANCES = [(165, 187, 206), (208, 218, 240), (232, 238, 249), (255, 255, 255)]
CONTOUR = (122, 132, 178)
OMBRE = (58, 44, 92)


def bruit(n, pas):
    p = rng.uniform(-1, 1, n // pas + 3)
    x = np.arange(n) / pas
    i = x.astype(int)
    f = x - i
    f = f * f * (3 - 2 * f)
    return p[i] * (1 - f) + p[i + 1] * f


def flou(a, r):
    k = np.exp(-np.arange(-3 * r, 3 * r + 1) ** 2 / (2 * r * r))
    k /= k.sum()
    for axe in (0, 1):
        a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, 3 * r, 'edge'), k, 'valid'), axe, a)
    return a


def voisin(m, dx, dy):
    r = np.zeros_like(m)
    r[max(0, dy):H + min(0, dy), max(0, dx):W + min(0, dx)] = m[max(0, -dy):H + min(0, -dy), max(0, -dx):W + min(0, -dx)]
    return r


X = np.arange(W) + .5
Y = (np.arange(H) + .5)[:, None]
masse = np.zeros((H, W), bool)
bosses = bruit(W, 9) * 1.1 + bruit(W, 4) * .5
langue = np.zeros(W)
for c, l, h in LANGUES:
    u = np.clip(np.abs(X - c * N) / (l * N), 0, 1)
    langue = np.maximum(langue, h * N * (1 - u ** 2.4))
for a, b, base, ep, som in TAS:
    a, b, base = a * N, b * N, base * N
    m = a + (b - a) * som
    u = np.where(X < m, (m - X) / (m - a), (X - m) / (b - m))
    dedans = u < 1
    u = np.clip(u, 0, 1)
    haut = base + 2 - (ep * N + 2) * (1 - u ** 2.1) ** .7 + bosses * (1 - u ** 4)
    bas = base + 1.6 + langue - 2.2 * u ** 9
    masse |= dedans & (Y > np.maximum(haut, 1)) & (Y < bas)

creux = np.zeros((H, W), bool)
for a, b, fond, ep in CREUX:
    u = (X - a * N) / ((b - a) * N)
    pente = ep * N * (.5 + .5 * (1 - np.clip(u, 0, 1)) ** 2) + bosses * .4
    creux |= (u > 0) & (u < 1) & (Y < fond * N) & (Y > fond * N - pente)

neige = masse | creux
# relief : la neige est gonflée, éclairée d'en haut à gauche, puis ramenée à 4 nuances
z = np.sqrt(np.clip(flou(masse.astype(float), 3) - .3, 0, 1)) * 9 + flou(rng.normal(0, 1, (H, W)), 2) * 1.5
gy, gx = np.gradient(z)
lum = (gx * .55 + gy * .95 + .62) / np.sqrt(gx ** 2 + gy ** 2 + 1)
trame = np.array([[0, 2], [3, 1]])[np.arange(H)[:, None] % 2, np.arange(W) % 2] / 4 - .375
v = lum + trame * .1
n = np.digitize(v, [-.12, .3, .62])
n[creux & ~masse] = 2
n[creux & ~masse & ~voisin(creux, 0, 1)] = 3
n[creux & ~masse & ~voisin(creux, 0, -1)] = 1
n[masse & ~voisin(masse, 0, 1)] = 3                                  # crête éclairée
n[masse & ~voisin(masse, 0, -1)] = 0                                 # dessous à l'ombre
n[masse & ~voisin(masse, -1, 0) & (n > 1)] = 1                       # bord droit
grain = neige & (rng.random((H, W)) < .035)                          # grain de la poudreuse
n[grain] = np.clip(n[grain] + rng.choice([-1, 1], grain.sum()), 0, 3)

img = np.zeros((H, W, 4), np.uint8)
lettres = np.asarray(Image.open(os.path.join(RACINE, 'logo-lettres.png')).convert('RGBA').resize((W, H), 0))[..., 3] > 0
# ombre portée sur les lettres
for d, alpha in ((3, 45), (2, 105), (1, 150)):
    o = (voisin(masse, 0, d) | voisin(masse, 1, d)) & lettres & ~neige
    img[o] = (*OMBRE, alpha)
# contour doux, pour détacher la neige du sol blanc
c = (voisin(masse, 1, 0) | voisin(masse, -1, 0) | voisin(masse, 0, -1)) & ~masse & ~lettres
img[c] = (*CONTOUR, 255)
for x, l in GLACONS:
    y = np.flatnonzero(masse[:, x])[-1] + 1
    for k in range(l):
        img[y + k, x] = (*((255, 255, 255) if k < l - 2 else (185, 225, 244)), 255)
        if k < l * .55:
            img[y + k, x + 1] = (150, 190, 226, 255)
for i, t in enumerate(NUANCES):
    img[neige & (n == i)] = (*t, 255)
Image.fromarray(img).save(os.path.join(RACINE, 'logo-neige.png'), optimize=True)
