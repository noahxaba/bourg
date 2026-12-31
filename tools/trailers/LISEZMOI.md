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
| `reve.js` | Les deux plans du rêve joué dans le jeu, repris du teaser 1 au ralenti. |
| `musique-teaser-1.py` | Musique et bruitages originaux, entièrement calculés. |
| `tourne.js`, `monte.js` | Tournage puis montage. |

## Un autre teaser

Copier `teaser-1.js` en `teaser-2.js` (plans, titres, durées) et `musique-teaser-1.py` en `musique-teaser-2.py`. Le reste sert tel quel.

## Le film dans le jeu

Le rêve du premier habitant (`reve.js`, à la racine) montre deux plans du teaser 1, tournés plus lentement et sans musique : le bourg qui grandit, puis la caméra qui recule sans coupure visible jusqu’à la vue d’ensemble. Le découpage est dans `tools/trailers/reve.js`. Pour refaire ses fichiers (le film, sa première image, sa dernière, et les dix images fixes qui racontent le même rêve quand le film ne peut pas être lu, aux instants de `PAS` dans `reve.js`) :

```
node tools/trailers/tourne.js reve
cd /tmp/teasers/reve
ffmpeg -i jardins-image.mkv -i large-image.mkv -filter_complex "[0][1]xfade=duration=0.6:offset=4.5,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -an -c:v libx264 -preset slow -crf 30 -tune animation -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart film.mp4
ffmpeg -sseof -0.05 -i film.mp4 -frames:v 1 -q:v 5 film.jpg
ffmpeg -i film.mp4 -frames:v 1 -q:v 4 debut.jpg
i=1; for t in 0.9 1.7 2.4 3.1 3.9 4.7 5.5 6.2 6.9 7.8; do ffmpeg -ss $t -i film.mp4 -frames:v 1 -vf scale=648:-1:flags=area -q:v 7 pas-$i.jpg; i=$((i+1)); done
```

Les copier dans `reve/`, puis augmenter `CACHE` dans `reve.js`.
