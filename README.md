# Bourg

Jeu mobile « cozy » en pixel art, vertical, pensé pour iPhone et installable sur l'écran d'accueil (PWA).

## Fichiers
- `index.html` : tout le jeu (moteur, graphismes générés par le code, interface, sauvegarde).
- `sw.js` : service worker (cache hors ligne). Incrémenter `V` à chaque mise en ligne.
- `manifest.webmanifest`, `icon*.png` : installation sur l'écran d'accueil.
- `docs/` : planches et captures de référence.
- `tools/sprites-origine.json` : planche d'origine du personnage. `python3 tools/retouche.py` en fait une retouche légère (pixels isolés, trous) et la recopie dans `index.html` (ligne `const SPR=`).

## Jouer en local
```
npx http-server -c-1 .
```
puis ouvrir http://localhost:8080 en vue mobile.

## Sauvegarde
Stockée dans le navigateur (`localStorage`, clé `bourg2d-v1`). Elle est propre à chaque adresse : garder toujours la même URL.
