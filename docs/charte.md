# Charte visuelle de Bourg

Règles à suivre pour tout nouveau graphisme ou écran.

## Monde (pixel art en relief)
- **Rendu** : objets modélisés en petits volumes, projetés en vue trois-quarts plongeante (dessus + face visibles).
- **Lumière** : vient du haut à gauche. Ombre portée vers le bas à droite, douce et semi-transparente.
- **Ombres teintées** : on n'assombrit jamais en gris ou en noir ; les ombres glissent vers un violet froid (`#3a2c5c`).
- **Lumières teintées** : les reflets glissent vers une crème chaude (`#fff4d6`).
- **Contours** : extérieur plus sombre que la couleur voisine, jamais noir pur. Arête sombre entre dessus et face.
- **Teintes** : pastel, saturation moyenne. Pas plus de 4 nuances par matière.
- **Variété** : un même objet existe en plusieurs silhouettes (ex. 3 variantes d'arbres) pour casser la répétition.

- **Végétation** : feuillage en touffes rondes, claires en haut à gauche, qui portent leur ombre sur celles de derrière ; neige en petits coussins au bord bleuté. Au vent, les bouts bougent d'un ou deux pixels, chacun à son tour ; le tronc reste droit.
- **Eau** : sable vu à travers l'eau, eau claire, puis large plus bleu, en bandes tramées (jamais de dégradé lisse). Rives arrondies ; talus de terre et son ombre là où l'herbe surplombe l'eau. Écume d'un pixel, irrégulière, qui avance vite et se retire lentement ; le ciel teinte l'eau à l'aube et au couchant.
- **Bâtiments** : une matière reconnaissable par toit et par mur (tuiles, écailles, ardoises, chaume, brique, pierre, rondins), 4 nuances au plus, joints d'un pixel. Ombre nette sous chaque rebord ; neige en coussins arrondis depuis le faîte, au bord bleuté, sans cacher la couleur du toit ; un peu d'herbe ou de neige au pied des murs. Fenêtres : reflet de ciel le jour, rideaux et lampe ambrée le soir.
- **Lumière du jour** : aube rose poudré et pêche avec une brume basse ; matin frais ; midi clair, à peine chaud ; après-midi ambré aux ombres plus présentes ; coucher orange et lavande avec des reflets dorés dans les vitres ; crépuscule violet où les lampes s'allument une à une ; nuit bleu profond, fenêtres ambrées. Halos petits, en paliers tramés, jamais blancs.
- **Météo** : trois plans (loin derrière les maisons, au milieu, tout près), tailles et vitesses différentes, poussés par le vent commun. Flocons blancs avec une ombre bleutée d'un pixel pour se lire sur la neige ; pluie en traits d'un pixel inclinés par marches ; flaques plates bleu ardoise à reflet clair. Voiles légers, tramés en haut de l'écran seulement : le premier plan reste net.

## Palette de base
| Rôle | Couleurs |
| --- | --- |
| Encre / contours | `#120c14` `#24182a` `#3a2a40` |
| Texte clair | `#f7ecdc` `#f4e6d0` `#c4ad98` |
| Accent or (niveau, pièces, sélection) | `#ffd36b` `#e8c048` |
| Neige / ciel | `#f4f6fc` `#e8eef9` `#d0daf0` `#a5bbce` |
| Feuillage | `#3f8a55` `#5aa444` `#38803a` |
| Bois / terre | `#8a5a3a` `#a8744e` `#c8945e` |
| Rouges festifs | `#c8403c` `#e04040` `#f6a8a4` |
| Eau | `#6aa4de` `#b9e1f4` |

## Interface
- **Police** : Tiny5 (pixelisée, chiffres très lisibles) pour tout le texte ; Pixelify Sans réservée au logo.
- **Formes** : pièces dessinées pixel par pixel (`habillage.css`), coins entaillés en marches de 3 px, contour brun chaud, reflet crème en haut, épaisseur ambrée en bas, ombre violet froid d'un pixel. Ni coin arrondi lisse, ni halo, ni dégradé.
- **Boutons** : miel pour l'action principale, papier pour les autres, brique pour ce qui efface ; jamais de vert. Appuyé, le bouton descend de son épaisseur (3 px).
- **Pages** : une planche de bois en haut avec l'enseigne de la page, du papier crème dessous. La Boutique premium garde son velours bleu.
- **Signes** (✕, ★, ✓, flèches) : dessinés sur la grille de Tiny5 ; jamais d'emoji ni de signe du téléphone.
- **Zones** : haut = identité et monnaies ; droite = actions du moment (défis, événement) ; bas = navigation (Inventaire, Carte, Boutique).
- **Une seule chose qui clignote à la fois** (tutoriel, alerte ou événement), jamais plusieurs.
- **Thème des panneaux** : clair crème (fond `#fff6e2`, texte prune `#4a2e3a`, titres ambre `#c0761a`, contour `#5a3a28`), comme les pastilles du haut.
