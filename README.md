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
Ouvrir le jeu avec `?test` à la fin de l'adresse (ex. `https://…/?test`) : niveau 999, un exemplaire de chaque grand objet (légendaire ou épique) dans le Sac, pièces et diamants infinis, et un bloc « Mode test » dans Options (remplir le sac, tous les objets de déco, +5 niveaux, finir les fabrications). La partie test a sa propre sauvegarde (`bourg2d-test`) et ne touche pas à la vraie. Le mode reste actif sur cet appareil jusqu'à « Quitter le mode test » ou `?normal`. Aucun bouton ne le montre aux autres joueurs.
Dans l'app installée (où `?test` ne passe pas) : Options, puis toucher 7 fois de suite la ligne « Écran d'accueil ». Le même geste permet d'en sortir.
Pour revoir la première rencontre avec les habitants : `?test&rencontre` (ceux qui sont installés, l'un après l'autre), ou `?test&rencontre=vinci,chaplin` pour en choisir.

## Écran d'installation
- **iPhone et iPad** : le jeu ne se lance que depuis l'app installée. Dans un navigateur, un écran bloquant explique comment ajouter Bourg à l'écran d'accueil, avec les étapes de la version de Safari détectée. Trois petits dessins de la barre de Safari (trois traits, trois points, Partager) permettent de choisir celle qu'on a sous les yeux. Dans un navigateur intégré (Instagram, Messenger…), il propose de copier le lien pour l'ouvrir dans Safari.
- **Android** : le même écran s'affiche une seule fois, avant la première partie, avec les étapes de Chrome, Samsung Internet, Firefox ou Edge, et un bouton « Installer Bourg » quand le navigateur le permet. On peut toujours continuer dans le navigateur ; l'écran reste accessible dans Options.
- Jamais affiché en mode test ni sur ordinateur.
- Pour prévisualiser un cas : `?install=` suivi de `ios27`, `ios26`, `ios18`, `ipad`, `ioschrome`, `iosapp`, `chrome`, `samsung`, `firefox`, `edge` ou `app`.
