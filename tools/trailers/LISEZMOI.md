# Tournage des teasers

Cet outil filme le **vrai jeu** : le moteur, les dessins et les objets de `index.html`, mis en scène avec des parties de démonstration. Rien ici n'est chargé par le jeu publié, et aucune vraie partie n'est lue ni modifiée : tout se passe dans un navigateur neuf, sur une copie servie en local.

## Refaire le teaser 1

```
node tools/trailers/sauvegardes.js      # reconstruit les deux parties de démonstration
node tools/trailers/tourne.js teaser-1  # tourne les 960 images (une dizaine de minutes)
node tools/trailers/monte.js teaser-1   # musique et montage
```

Les vidéos arrivent dans `/tmp/teasers` : `teaser-1.mp4` et `teaser-1-sans-texte.mp4`. Il faut Node avec Playwright, ffmpeg et Python avec numpy.

Pour retoucher un seul plan : `node tools/trailers/tourne.js teaser-1 large`, puis `monte.js`. Pour voir quelques images sans tout tourner : `--vue=0.5,2.9` (instants du plan, en secondes).

## Les fichiers

| Fichier | Rôle |
| --- | --- |
| `horloge.js` | Remplace le temps et le hasard du navigateur : chaque image avance d'exactement 1/60 s, donc deux tournages donnent la même vidéo. |
| `moteur.js` | Ouvre le jeu et lui ajoute, dans la copie servie seulement, une porte d'entrée pour la mise en scène. |
| `plan-du-bourg.js` | Plan du bourg de niveau 78, quartier par quartier. |
| `sauvegardes.js` | Construit les parties de `sauvegardes/` et vérifie chaque pose avec les règles du jeu. |
| `apercu.js` | Image du bourg entier, pour travailler le plan. |
| `plateau.js` | Caméra, apparitions, titres, envoi des images. |
| `teaser-1.js` | Le découpage : un plan par moment, avec ses mouvements de caméra. |
| `musique-teaser-1.py` | Musique et bruitages originaux, entièrement calculés. |
| `tourne.js`, `monte.js` | Tournage puis montage. |

## Un autre teaser

Copier `teaser-1.js` en `teaser-2.js` (plans, titres, durées) et `musique-teaser-1.py` en `musique-teaser-2.py`. Le reste sert tel quel.

## Le film dans le jeu

Le teaser 1 est aussi le rêve du premier habitant (`reve.js`). Après un nouveau montage, refaire ses trois fichiers, puis augmenter `CACHE` dans `reve.js` :

```
ffmpeg -i /tmp/teasers/teaser-1.mp4 -an -c:v libx264 -preset medium -crf 30 -tune animation -pix_fmt yuv420p -movflags +faststart reve/film.mp4
ffmpeg -i /tmp/teasers/teaser-1.mp4 -vn -c:a aac -b:a 112k -movflags +faststart reve/film.m4a
ffmpeg -ss 13.95 -i /tmp/teasers/teaser-1.mp4 -frames:v 1 -q:v 5 reve/film.jpg
```
