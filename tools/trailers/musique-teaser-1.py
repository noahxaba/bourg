#!/usr/bin/env python3
"""Musique originale et bruitages du teaser 1, entièrement calculés (aucun échantillon, donc aucun droit à payer).
120 battements par minute, sol majeur, 8 mesures = 16 s. Les coups de percussion tombent sur les transformations de l'image.
     python3 tools/trailers/musique-teaser-1.py sortie.wav [--musique-seule]
"""
import sys
import wave
import numpy as np

SR, DUREE, T = 48000, 16.0, 0.5
N = int(SR * DUREE)
ALEA = np.random.default_rng(1408)
# les mêmes instants que FRAPPES dans teaser-1.js
FRAPPES = [2, 2.5, 3, 3.5, 3.875, 4.25, 4.5]
SEC = {n: 12 * o + i for o in range(1, 10) for i, n in enumerate(f'{x}{o - 1}' for x in 'C C# D D# E F F# G G# A A# B'.split())}


def hz(n):
    return 440 * 2 ** (((SEC[n] if isinstance(n, str) else n) - 69) / 12)


def temps(d):
    return np.arange(int(SR * d)) / SR


def filtre(x, coupe, haut=False):
    """Filtre doux dans le domaine des fréquences."""
    f = np.fft.rfftfreq(len(x), 1 / SR)
    g = 1 / np.sqrt(1 + (f / coupe) ** 4)
    return np.fft.irfft(np.fft.rfft(x) * (1 - g if haut else g), len(x))


class Piste:
    def __init__(self):
        self.g, self.d = np.zeros(N + SR * 3), np.zeros(N + SR * 3)

    def pose(self, t, x, v=1.0, pan=0.0):
        i = int(round(t * SR))
        if i < 0:
            x, i = x[-i:], 0
        x = x[:len(self.g) - i]
        a = (pan + 1) * np.pi / 4
        self.g[i:i + len(x)] += x * v * np.cos(a) * 1.414
        self.d[i:i + len(x)] += x * v * np.sin(a) * 1.414


# ---------------------------------------------------------------- instruments
def fondu(x, a=.004, r=.03):
    n, m = int(a * SR), int(r * SR)
    x = x.copy()
    x[:n] *= np.linspace(0, 1, n)
    x[-m:] *= np.linspace(1, 0, m)
    return x


def kalimba(n, d=1.1):
    """Lames pincées, chaudes : la voix de la mélodie."""
    t, f = temps(d), hz(n)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 4.2) + .32 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 7)
    x += .16 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 28)
    return fondu(x, .002, .05)


def pulse(n, d, large=.25, v=5.0):
    """Onde carrée douce, comme une vieille console, sans repliement."""
    t, f, x = temps(d), hz(n), 0
    vib = .004 * np.sin(2 * np.pi * v * t) * np.clip(t * 5 - .6, 0, 1) / v * f
    for k in range(1, 30):
        if f * k > 9000:
            break
        x = x + np.sin(np.pi * k * large) / k * np.cos(2 * np.pi * k * (f * t + vib)) * np.exp(-k * .09)
    env = np.minimum(1, t / .006) * (.55 + .45 * np.exp(-t * 7))
    return fondu(x * env, .004, min(.06, d * .3))


def corde(n, d=.8, brillant=.55):
    """Petite guitare (corde pincée de Karplus et Strong)."""
    f = hz(n)
    p = int(SR / f)
    ligne = ALEA.uniform(-1, 1, p)
    ligne = brillant * ligne + (1 - brillant) * np.roll(ligne, 1)
    ligne -= ligne.mean()
    tours = [ligne]
    for _ in range(int(d * SR / p) + 1):
        ligne = .4975 * (ligne + np.roll(ligne, 1))
        tours.append(ligne)
    return fondu(np.concatenate(tours)[:int(d * SR)], .001, .08)


def basse(n, d):
    t, f = temps(d), hz(n)
    x = np.sin(2 * np.pi * f * t) + .42 * np.sin(4 * np.pi * f * t) * np.exp(-t * 5) + .2 * np.sin(6 * np.pi * f * t) * np.exp(-t * 9)
    return fondu(np.tanh(x * 1.3) * (.6 + .4 * np.exp(-t * 6)), .005, .04)


def nappe(notes, d):
    t, x = temps(d), 0
    for n in notes:
        for det in (-.7, .7):
            f = hz(n) + det
            x = x + sum(np.sin(2 * np.pi * f * k * t + k * det) / k ** 1.7 for k in range(1, 7))
    return fondu(x / len(notes), .12, .35)


def grosse_caisse(d=.32, f0=150, f1=47):
    t = temps(d)
    ph = 2 * np.pi * (f1 * t + (f0 - f1) / 26 * (1 - np.exp(-26 * t)))
    return fondu(np.sin(ph) * np.exp(-t * 9) + .25 * filtre(ALEA.normal(size=len(t)), 3500) * np.exp(-t * 160), .001, .04)


def claquement(d=.24):
    t = temps(d)
    b = filtre(filtre(ALEA.normal(size=len(t)), 6500), 900, True)
    e = sum(np.where(t >= q, np.exp(-(t - q) * v), 0) for q, v in ((0, 160), (.011, 160), (.023, 22)))
    return fondu(b * e, .001, .05)


def shaker(d=.07, v=60):
    t = temps(d)
    return fondu(filtre(ALEA.normal(size=len(t)), 6000, True) * np.minimum(1, t / .008) * np.exp(-t * v), .002, .02)


def tom(f, d=.38):
    t = temps(d)
    return fondu(np.sin(2 * np.pi * (f * t + f * .5 / 22 * (1 - np.exp(-22 * t)))) * np.exp(-t * 8) + .12 * filtre(ALEA.normal(size=len(t)), 2500) * np.exp(-t * 60), .001, .05)


def bois(f=900, d=.09):
    t = temps(d)
    return fondu((np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.7 * t)) * np.exp(-t * 55), .0008, .02)


def cymbale(d=2.2, v=2.2):
    t = temps(d)
    return fondu(filtre(ALEA.normal(size=len(t)), 4200, True) * np.exp(-t * v), .002, .3)


def montee(d):
    """Souffle qui grandit jusqu'au coup suivant."""
    t = temps(d) / d
    b = filtre(ALEA.normal(size=len(t)), 5200)
    return fondu(filtre(b, 700, True) * t ** 2.6, .01, .012)


def clochettes(notes, pas=.045):
    d = pas * len(notes) + .9
    x = np.zeros(int(SR * d) + SR)
    for i, n in enumerate(notes):
        t = temps(.85)
        q = np.sin(2 * np.pi * hz(n) * t) * np.exp(-t * 7) + .3 * np.sin(2 * np.pi * hz(n) * 3 * t) * np.exp(-t * 16)
        k = int(i * pas * SR)
        x[k:k + len(q)] += fondu(q, .001, .05)
    return x[:int(SR * d)]


def eclabousse(d=.45):
    t = temps(d)
    b = ALEA.normal(size=len(t))
    return fondu(filtre(b, 2400) * np.exp(-t * 9) * np.minimum(1, t / .015), .003, .1) + .3 * fondu(np.sin(2 * np.pi * (240 * t + 900 * t * t)) * np.exp(-t * 14), .003, .1)


# ---------------------------------------------------------------- partition
melodie, accords, bas, batterie, effets = (Piste() for _ in range(5))

# mesure 1 : presque rien, la tente. Le motif de quatre notes reviendra en grand à la fin.
MOTIF = [(0, 'D5', .5), (.5, 'G5', .5), (1, 'B5', .25), (1.25, 'A5', .25), (1.5, 'G5', .5)]
for t, n, d in MOTIF:
    melodie.pose(t, kalimba(n), .34, -.1)
for t, n in ((0, 'G3'), (.25, 'D4'), (.5, 'B3'), (.75, 'D4'), (1, 'E3'), (1.25, 'B3'), (1.5, 'D4'), (1.75, 'F#4')):
    accords.pose(t, corde(n, .9), .26, .25)
effets.pose(1.0, montee(1.0), .10)

# les accords, une mesure chacun (deux pour la dernière montée)
HARM = [None, ('G2', ['G3', 'B3', 'D4', 'A4']), ('C2', ['G3', 'C4', 'E4', 'B4']), ('D2', ['F#3', 'A3', 'D4', 'E4']),
        ('E2', ['G3', 'B3', 'E4', 'F#4']), ('C2', ['G3', 'C4', 'E4', 'B4'])]


def groove(m, t0, fond, notes, plein=1.0):
    """Une mesure de guitare syncopée, basse ronde et nappe."""
    for q, v in ((0, 1), (.375, .7), (.5, .55), (.875, .75), (1, .9), (1.375, .7), (1.625, .75), (1.75, .5)):
        for k, n in enumerate(notes):
            accords.pose(t0 + q + k * .008, corde(n, .42), .15 * v * plein, (-.45, .45, -.2, .3)[k])
    for q, d, o in ((0, .34, 0), (.375, .12, 0), (.75, .22, 12), (1, .34, 0), (1.375, .12, 7), (1.625, .3, 12)):
        bas.pose(t0 + q, basse(SEC[fond] + o, d), .34 * plein)
    accords.pose(t0, nappe(notes, 2.1), .035 * plein)


# mesures 2 et 3 (2 à 5 s) : chaque maison = un tom plus haut, un accord plus haut, puis le manoir éclate
ESCALIER = [('G2', ['G3', 'B3', 'D4']), ('A2', ['A3', 'C4', 'E4']), ('B2', ['B3', 'D4', 'G4']), ('C3', ['C4', 'E4', 'G4']),
            ('D3', ['D4', 'F#4', 'A4']), ('E3', ['E4', 'G4', 'B4']), ('G2', ['G4', 'B4', 'D5', 'G5'])]
for i, (t, (fond, notes)) in enumerate(zip(FRAPPES, ESCALIER)):
    fin = i == 6
    batterie.pose(t, grosse_caisse(.5 if fin else .32), .95 if fin else .78)
    batterie.pose(t, tom(92 + 17 * i), .5, -.4 + .13 * i)
    batterie.pose(t, claquement(), .75 if fin else .34)
    batterie.pose(t, bois(700 + 90 * i), .22, .3)
    for k, n in enumerate(notes):
        accords.pose(t + k * .012, corde(n, 1.4 if fin else .7, .7), .3, -.4 + .27 * k)
        melodie.pose(t + k * .012, kalimba(SEC[n] + 12, .7), .13, .4 - .27 * k)
    bas.pose(t, basse(fond, .5 if fin else .3), .4)
    effets.pose(t, clochettes([SEC[notes[-1]] + 12, SEC[notes[-1]] + 19]), .07 + .008 * i, .2)
effets.pose(4.5, cymbale(), .2)
effets.pose(4.5, clochettes(['G5', 'B5', 'D6', 'G6', 'B6', 'D7'], .05), .13)
for t in np.arange(2, 4.5, .125):
    batterie.pose(t, shaker(), .10 + .05 * ((t * 4) % 1 == 0), .35)
for t, n, d in ((2, 'D5', .25), (2.25, 'G5', .25), (2.5, 'E5', .25), (2.75, 'A5', .25), (3, 'G5', .25), (3.25, 'B5', .25), (3.5, 'C6', .37), (3.875, 'D6', .37), (4.25, 'E6', .25), (4.5, 'G6', .5)):
    melodie.pose(t, pulse(n, d * .92), .085, -.15)

# 5 à 8 s : tout est lancé, une note par vague de décorations
groove(3, 5.0, 'C2', ['G3', 'C4', 'E4', 'B4'])
for q, v in ((7, 1), (7.375, .7), (7.5, .6), (7.75, .8)):
    for k, n in enumerate(['F#3', 'A3', 'D4', 'E4']):
        accords.pose(q + k * .008, corde(n, .42), .16 * v, (-.45, .45, -.2, .3)[k])
for q, d, n in ((7, .34, 'D2'), (7.375, .12, 'D2'), (7.5, .2, 'D3'), (7.75, .2, 'A2')):
    bas.pose(q, basse(n, d), .34)
AIR = [(5, 'E5', .25), (5.25, 'G5', .25), (5.5, 'B5', .375), (5.875, 'A5', .125), (6, 'G5', .25), (6.25, 'E5', .25), (6.5, 'D5', .25), (6.75, 'E5', .25),
       (7, 'F#5', .25), (7.25, 'A5', .25), (7.5, 'D6', .25), (7.75, 'C6', .125), (7.875, 'A5', .125)]
for t, n, d in AIR:
    melodie.pose(t, pulse(n, d * .94), .10, -.12)
    melodie.pose(t, kalimba(n, .8), .19, .18)
for i, t in enumerate(np.arange(5, 7.75, .125)):
    effets.pose(t, bois(620 + 55 * ((i * 5) % 9), .06), .055, -.6 + 1.2 * ((i * 7) % 11) / 10)


def rythme(t0, t1, casse=()):
    t = t0
    while t < t1 - 1e-6:
        b = round((t - t0) / .125)
        if b % 16 in (0, 6, 8, 11):
            batterie.pose(t, grosse_caisse(), .66)
        if b % 8 == 4:
            batterie.pose(t, claquement(), .44)
        batterie.pose(t, shaker(.07, 45 if b % 4 == 2 else 75), .13 if b % 4 == 2 else .085, .35)
        if b % 16 in (3, 7, 14):
            batterie.pose(t, bois(1050), .10, -.45)
        t += .125


rythme(5, 8)
effets.pose(7.25, montee(.75), .11)

# 8 à 11 s : la pêche, l'achat, l'amitié. Chaque moment a son coup et sa couleur.
rythme(8.5, 10.5)
batterie.pose(8, grosse_caisse(), .7)
batterie.pose(8, bois(1400), .3)
melodie.pose(8, pulse('D6', .1), .12)
melodie.pose(8.125, pulse('D6', .1), .12)                       # « ! » : ça mord
effets.pose(8.15, eclabousse(), .34, -.25)
effets.pose(8.15, montee(.35), .12)
for k, n in enumerate(['E4', 'G4', 'B4', 'E5']):
    accords.pose(8.5 + k * .01, corde(n, .8, .7), .26, -.4 + .27 * k)
batterie.pose(8.5, claquement(), .5)
batterie.pose(8.5, tom(98), .55)
effets.pose(8.5, clochettes(['B5', 'E6', 'G6', 'B6']), .13)      # le grand requin blanc
bas.pose(8, basse('E2', .4), .36)
bas.pose(8.5, basse('E2', .3), .36)
bas.pose(8.875, basse('E3', .1), .3)
for t, n, d in ((8.5, 'B5', .25), (8.75, 'G5', .25), (9, 'E6', .25), (9.25, 'D6', .25), (9.5, 'C6', .25), (9.75, 'E6', .25), (10, 'D6', .25), (10.25, 'G6', .5)):
    melodie.pose(t, pulse(n, d * .94), .10, -.12)
    melodie.pose(t, kalimba(n, .8), .17, .18)
for t, fond, notes in ((9, 'C2', ['G3', 'C4', 'E4']), (9.5, 'A2', ['A3', 'C4', 'E4']), (10, 'D2', ['A3', 'D4', 'F#4']), (10.5, 'D2', ['A3', 'D4', 'G4'])):
    for q in (0, .125, .375):
        for k, n in enumerate(notes):
            accords.pose(t + q + k * .008, corde(n, .4), .17, -.35 + .35 * k)
    bas.pose(t, basse(fond, .22), .35)
    bas.pose(t + .375, basse(SEC[fond] + 12, .1), .3)
for i in range(6):                                               # les pièces
    effets.pose(9.15 + i * .045, fondu(np.sin(2 * np.pi * (2300 + 260 * (i % 3)) * temps(.12)) * np.exp(-temps(.12) * 32), .001, .02), .09, -.3 + .12 * i)
batterie.pose(9.5, tom(120), .5)
effets.pose(9.5, cymbale(1.0, 5), .11)
effets.pose(9.5, clochettes(['A5', 'C6', 'E6', 'A6']), .10)      # la grande roue se pose
effets.pose(10.25, clochettes(['D6', 'F#6', 'A6', 'D7'], .06), .13)  # le cœur
for i, t in enumerate((10.5, 10.625, 10.75, 10.8125, 10.875, 10.9375)):
    batterie.pose(t, tom(100 + 18 * i), .3 + .05 * i, -.5 + .2 * i)
effets.pose(10.1, montee(.9), .15)

# 11 à 14 s : le motif de la tente, en grand. 14 s : le logo. 14,5 s : la question.
effets.pose(11, cymbale(2.8, 1.6), .22)
batterie.pose(11, grosse_caisse(.5), .9)
rythme(11, 14)
for t, d, fond, notes in ((11, 1, 'G2', ['G3', 'B3', 'D4', 'G4']), (12, 1, 'E2', ['G3', 'B3', 'E4', 'G4']), (13, .5, 'C2', ['G3', 'C4', 'E4', 'G4']), (13.5, .5, 'D2', ['A3', 'D4', 'F#4', 'A4'])):
    accords.pose(t, nappe(notes + [SEC[notes[-1]] + 12], d + .35), .075)
    for q in np.arange(0, d, .125):
        n = notes[int(q / .125) % 4]
        accords.pose(t + q, corde(n, .5), .24, -.5 + .33 * (int(q / .125) % 4))
    for q in np.arange(0, d, .25):
        bas.pose(t + q, basse(SEC[fond] + (12 if q % .5 else 0), .2), .36)
for t, n, d in ((11, 'D5', .5), (11.5, 'G5', .5), (12, 'B5', .25), (12.25, 'A5', .25), (12.5, 'G5', .5), (13, 'E5', .25), (13.25, 'G5', .25), (13.5, 'A5', .25), (13.75, 'F#5', .25)):
    for o, v in ((0, .10), (12, .055)):
        melodie.pose(t, pulse(SEC[n] + o, d * .96), v, -.15 if o else .1)
    melodie.pose(t, kalimba(SEC[n] + 12, 1.2), .2, .2)
for t in (13.5, 13.625, 13.75, 13.875):
    batterie.pose(t, claquement(), .22 + (t - 13.5) * .4)
effets.pose(13.1, montee(.9), .14)

batterie.pose(14, grosse_caisse(.6, 170, 42), 1.0)
batterie.pose(14, claquement(), .6)
effets.pose(14, cymbale(2.4, 1.9), .24)
effets.pose(14, clochettes(['G5', 'B5', 'D6', 'G6', 'B6'], .04), .13)
bas.pose(14, basse('G1', 1.6), .45)
accords.pose(14, nappe(['G3', 'B3', 'D4', 'A4', 'G4'], 1.9), .085)
for k, n in enumerate(['G3', 'D4', 'G4', 'B4', 'D5']):
    accords.pose(14 + k * .014, corde(n, 1.8, .7), .32, -.4 + .2 * k)
# « Jusqu'où iras-tu ? » : trois notes qui montent et restent ouvertes
for t, n in ((14.5, 'D6'), (14.75, 'G6'), (15, 'A6')):
    melodie.pose(t, kalimba(n, 1.4), .30, .1)
    batterie.pose(t, bois(900), .10, -.2)


# ---------------------------------------------------------------- mélange
def salle(p, dose):
    """Petite salle de bois : un écho très court et diffus, le même pour toute la musique."""
    n = int(SR * 1.1)
    out = []
    for x in (p.g, p.d):
        r = filtre(ALEA.normal(size=n), 4200) * np.exp(-np.arange(n) / SR * 5.5)
        r /= np.sqrt((r ** 2).sum())
        m = len(x) + n
        out.append(x + dose * np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(r, m), m)[:len(x)])
    p.g, p.d = out


for p, dose in ((melodie, .30), (accords, .22), (effets, .30), (batterie, .07)):
    salle(p, dose)
# la musique s'efface un instant sous chaque grosse caisse
creux = np.ones(N + SR * 3)
for t in FRAPPES + [5, 11, 14]:
    i, q = int(t * SR), temps(.22)
    creux[i:i + len(q)] = np.minimum(creux[i:i + len(q)], 1 - .4 * np.exp(-q * 14))
mix = [sum(getattr(p, c) * g for p, g in ((melodie, 1.25 * creux), (accords, 1.15 * creux), (bas, .72 * creux), (batterie, .8), (effets, 0 if '--musique-seule' in sys.argv else 1.0))) for c in 'gd']
x = np.stack(mix, 1)[:N]
x = np.stack([filtre(x[:, c], 32, True) for c in (0, 1)], 1)
# plus intime au début et entre deux élans : le manoir, le bourg entier et le logo doivent paraître plus grands
instants, forces = zip((0, .5), (1.9, .55), (2, .74), (4.2, .86), (4.5, 1), (5.1, .84), (8, .84), (10.9, .84), (11, 1), (16, 1))
x *= np.interp(np.arange(N) / SR, instants, forces)[:, None]
x = np.tanh(x / np.abs(x).max() * 1.35)
n = int(.35 * SR)
x[-n:] *= (np.cos(np.linspace(0, np.pi, n)) * .5 + .5)[:, None]
x *= .84 / np.abs(x).max()
with wave.open([a for a in sys.argv[1:] if not a.startswith('--')][0], 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((x * 32767).astype('<i2').tobytes())
