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

## Mode test (caché)
Ouvrir le jeu avec `?test` à la fin de l'adresse (ex. `https://…/?test`) : pièces et étoiles infinies, sac sans limite, et un bloc « Mode test » dans Options (remplir le sac, tous les objets de déco, +5 niveaux, finir les fabrications). La partie test a sa propre sauvegarde (`bourg2d-test`) et ne touche pas à la vraie. Le mode reste actif sur cet appareil jusqu'à « Quitter le mode test » ou `?normal`. Aucun bouton ne le montre aux autres joueurs.

## Écran d'installation (iPhone)
Avant la toute première partie, sur iPhone/iPad dans un navigateur (pas dans l'app installée), un écran explique en 3 étapes comment ajouter Bourg à l'écran d'accueil, car la sauvegarde est propre à chaque endroit où l'on joue. Dans Chrome iOS ou un navigateur intégré (Instagram, Messenger…), il propose de copier le lien pour l'ouvrir dans Safari. « Jouer quand même dans le navigateur » le masque pour de bon. Jamais affiché en mode test, ni si une partie existe déjà. Pour le prévisualiser sur ordinateur : `?install`.
