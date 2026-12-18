# Bourg

Jeu mobile « cozy » en pixel art, vertical, pensé pour iPhone et installable sur l'écran d'accueil (PWA).

## Fichiers
- `index.html` : tout le jeu (moteur, graphismes générés par le code, interface, sauvegarde).
- `sw.js` : service worker (cache hors ligne). Incrémenter `V` à chaque mise en ligne.
- `manifest.webmanifest`, `icon*.png` : installation sur l'écran d'accueil.
- `docs/` : planches et captures de référence.
- `tools/perso/` : pièces du personnage dessinées à la main (têtes par coiffure et par vue, corps par pose). `python3 tools/perso.py` les recopie dans `index.html` (ligne `const PERSO=`).
- `tools/sprites-origine.json` : ancienne planche re-pixélisée, gardée pour référence.

## Jouer en local
```
npx http-server -c-1 .
```
puis ouvrir http://localhost:8080 en vue mobile.

## Sauvegarde
Stockée dans le navigateur (`localStorage`, clé `bourg2d-v1`). Elle est propre à chaque adresse : garder toujours la même URL.
