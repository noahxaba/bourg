# Bourg

Jeu mobile « cozy » en pixel art, vertical, pensé pour iPhone et installable sur l'écran d'accueil (PWA).

## Fichiers
- `index.html` : tout le jeu (moteur, graphismes générés par le code, interface, sauvegarde).
- `sw.js` : service worker (cache hors ligne). Incrémenter `V` à chaque mise en ligne : les apps installées le détectent (au lancement et à chaque retour dans l’app) et se rechargent toutes seules, sans toucher à la sauvegarde.
- `manifest.webmanifest`, `icon*.png` : installation sur l'écran d'accueil.
- `polices/` : Tiny5 et Pixelify Sans avec leur licence, gardées hors ligne avec le jeu.
- `docs/` : planches et captures de référence.
- `tools/sprites-origine.json` : planche d'origine du personnage. `python3 tools/retouche.py` en fait une retouche légère (pixels isolés, trous) et la recopie dans `index.html` (ligne `const SPR=`).

## Jouer en local
```
npx http-server -c-1 .
```
puis ouvrir http://localhost:8080 en vue mobile.

## Sauvegarde
Stockée dans le navigateur (`localStorage`, clé `bourg2d-v1`). Elle est propre à chaque adresse : garder toujours la même URL.

Une copie de secours (`bourg2d-v1-secours`) est refaite toutes les minutes. Une partie abîmée est réparée ou reprise depuis cette copie, et l'original reste dans `bourg2d-v1-abimee`. Si le jeu est ouvert dans deux fenêtres, seule la dernière continue. Quand l'appareil n'a plus de place, un bandeau le dit tant que la partie n'est pas enregistrée.

Les photos de l'album sont rangées à part (IndexedDB, base `bourg-album`) : elles ne peuvent ni remplir ni abîmer la sauvegarde. Elles restent sur l'appareil, même après « Nouvelle partie ».

## Mode test (caché)
Ouvrir le jeu avec `?test` à la fin de l'adresse (ex. `https://…/?test`) : niveau 999, pièces et diamants infinis, et un bloc « Mode test » dans Options (remplir le sac, tous les objets de déco, +5 niveaux, finir les fabrications). La partie test a sa propre sauvegarde (`bourg2d-test`) et ne touche pas à la vraie. Le mode reste actif sur cet appareil jusqu'à « Quitter le mode test » ou `?normal`. Aucun bouton ne le montre aux autres joueurs.
Dans l'app installée (où `?test` ne passe pas) : Options, puis toucher 7 fois de suite la ligne « Écran d'accueil ». Le même geste permet d'en sortir.

## Écran d'installation (iPhone)
Sur iPhone/iPad, le jeu ne se lance que depuis l'app installée : dans un navigateur, un écran bloquant explique en 3 étapes comment ajouter Bourg à l'écran d'accueil. Dans Chrome iOS ou un navigateur intégré (Instagram, Messenger…), il propose de copier le lien pour l'ouvrir dans Safari. Jamais affiché en mode test ni sur ordinateur ou Android. Pour le prévisualiser sur ordinateur : `?install`.

## Codes secrets
À taper dans Profil, puis « Code secret » :
- `ASTRALIS` : le skin Ultra « Voyageur cosmique » (ou `?astralis` à la fin de l’adresse).
- `NOAH` : Noah, habitant légendaire caché (héros cosmique de Jouy-en-Josas). Il n’apparaît jamais par invitation ni sur l’Île mystère. On choisit où poser sa maison, qui a une galaxie animée au-dessus du toit.
- `PLUME` : Plume, mascotte Ultra cachée (un chat sibérien tout en fourrure, yeux bleus). Il s’installe tout de suite autour de la tente. Jamais en boutique ni sur l’Île mystère ; dans la galerie des mascottes, il reste une silhouette « ??? » tant qu’on n’a pas le code.
