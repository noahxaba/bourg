# AGENTS.md — règles communes pour travailler sur Bourg

Ce fichier est lu automatiquement par Codex (OpenAI) et par Claude Code (via `CLAUDE.md`).
Les deux agents suivent les mêmes règles. **Lis-le en entier avant de toucher au code.**
Tout le texte du jeu, les commits et les PR sont en **français**.

---

## 1. Le jeu en bref

**Bourg** est un jeu mobile « cozy » en pixel art, en format vertical, pensé pour iPhone et installé sur l'écran d'accueil (PWA). Le joueur vit sur une petite île enneigée : il récolte, pêche, décore, agrandit sa maison, accueille des habitants et collectionne skins et mascottes. Ton doux, jamais punitif, pas de publicité, pas d'achat réel.

La personne qui dirige le projet s'appelle Louise (compte GitHub `noahxaba`). C'est elle qui décide de ce qui entre dans le jeu et qui fusionne les PR.

## 2. Règle actuelle : on n'ajoute plus de contenu, on améliore l'existant

Jusqu'à nouvel ordre de Louise :

- **Pas de nouvelle fonctionnalité, île, boutique, monnaie, habitant, skin, mascotte ou évènement** sans demande explicite de sa part.
- Le travail consiste à **polir ce qui existe** : bugs, lisibilité, fluidité, qualité des sprites, ergonomie sur iPhone, cohérence visuelle, textes.
- **Ne réintroduis jamais ce qui a été retiré** (voir section 6), même partiellement, même « en option ».
- Si une demande est ambiguë, choisis l'interprétation la plus prudente (améliorer plutôt qu'ajouter) et dis-le dans la PR.

## 3. Organisation du code

Le dépôt est volontairement minimal : pas de framework, pas de build, pas de dépendances. Tout tourne tel quel dans le navigateur.

| Fichier | Rôle |
| --- | --- |
| `index.html` | **Tout le jeu** (≈ 3 200 lignes, ≈ 570 Ko) : CSS, moteur, graphismes générés par le code, interface, sauvegarde. |
| `sw.js` | Service worker (hors ligne + mises à jour automatiques). Contient la version du cache `V`. |
| `manifest.webmanifest`, `icon*.png`, `logo*.png` | Installation sur l'écran d'accueil, logos. |
| `partage.jpg`, `icon-ronde.png` | Image montrée quand on partage le lien (balises `og:` en haut de `index.html`, adresse complète obligatoire) ; icône Android qui supporte d'être rognée en rond. Hors du cache `sw.js` : le jeu ne s'en sert pas. |
| `polices/` | Tiny5 et Pixelify Sans (licence libre OFL), servies par le jeu : elles marchent hors ligne. Ne plus appeler Google Fonts. |
| `docs/charte.md` | Charte visuelle (à respecter pour tout graphisme ou écran). |
| `docs/planche-personnage.png` | Planche de référence du personnage. |
| `tools/sprites-origine.json`, `tools/retouche.py` | Planche d'origine du personnage ; `python3 tools/retouche.py` la retouche et la recopie dans `index.html` (ligne `const SPR=`). |
| `logo-neige.png`, `tools/neige-logo.py` | Neige du logo de l'écran titre : `python3 tools/neige-logo.py` la redessine (relief, glaçons, creux des lettres). `lgNv` (section `Écran titre`) la fait s'accumuler pendant l'intro. |
| `tools/icone.py` | Dessine les quatre icônes de l’app (`icon.png`, `icon-192.png`, `icon-512.png`, `icon-ronde.png`) à partir de `logo.png`. |
| `README.md` | Mode d'emploi pour joueurs et testeurs (mode test, installation). Ne jamais y écrire les codes secrets : le dépôt est public. |

Le dossier partagé du projet contient d'anciennes copies (`bourg2d/`, `bourg/`, `givrebourg/`, `pixel-empire/`) : **la seule source de vérité est ce dépôt**.

### 3.1 Se repérer dans `index.html`

Le fichier est découpé par des commentaires de section. Cherche-les plutôt que de lire tout le fichier :

```
grep -n "/\* =====" index.html
```

Sections principales (dans l'ordre) : thème crème et écran titre (CSS) · `PAYS` (`const C`, thèmes par pays et saison) · `DONNÉES` (`RES`, `REC`, `DECO`, `NPC`, `ACH`…) · `ICÔNES` (`IC`) · personnage de base (`SPR`, `HERO_LOOK`, `NPC_LOOK`) · `MONDE` (carte `MW×MH`, types de sol `GR SA WA PA…`, `ZN`) · terraformage/chemins (`PSTY`) · `ÉTAT` (`TEST`, `KEY`, `save()`, `loadSave()`, `freshState()`) · `AUDIO` · `UI` (`openSheet`, dialogues `ask`/`say`) · boucle quotidienne, pêche (`FISH`), insectes (`BUGS`) · évènements de saison (`EVENTS`) · note du bourg, marchand · Galerie de Bourg et boutiques · Boutique Étoilée (`COS_RAR`, `COS`, `COSI`, `cos()`) · maison du joueur · maisons des habitants (`HSTY`) · cinématique de Gaston · inventaire (Casier + Sac) · `ENTRÉES` · `PERSONNAGES` (codes secrets `codeTry`, `noahCode`) · `TEMPS` · `ANIMATIONS ET ÉMOTIONS` (`anim`, `OCC`, `MOOD`, `anReact`) · `BOUCLE` (`loop`, `update`, `draw`) · `DÉMARRAGE` (`buildWorld`, `start`, `enter`) · cartes, habitants, Noël, neige · carte illustrée des îles · évènement de Noël (Monsieur Frimas).

Style du code : JavaScript compact, souvent une fonction par ligne, noms courts. **Garde ce style** et n'entreprends pas de reformatage ou de découpage du fichier : ça rendrait chaque PR impossible à relire et provoquerait des conflits avec l'autre agent.

### 3.2 Service worker : incrémenter le cache à chaque PR

- Dans `sw.js`, `const V='bourg-vNN'`. **Toute PR qui modifie le jeu incrémente `V` d'une unité** (actuellement `bourg-v193`).
- Les apps installées détectent le nouveau service worker et se rechargent seules, sans toucher à la sauvegarde.
- Si tu ajoutes un fichier servi au jeu, ajoute-le aussi à la liste `F` de `sw.js`.
- Après avoir mis ta branche à jour avec `main`, vérifie que ton numéro est bien **le plus grand + 1** (deux PR peuvent avoir pris le même numéro : en cas de conflit sur `V`, prends le maximum + 1).
- Le numéro montré aux joueurs (bas des Options) est `VERSION`, dans la section `ÉTAT`. Il ne change qu'à une version publique, pas à chaque PR.
- Mentionne la version dans le message de commit, entre parenthèses, comme l'historique : `… (cache v48)`.
- Le service worker ne s'enregistre qu'en `https:` et pas sur les domaines `claude` (aperçus d'artefacts).

### 3.3 Sauvegarde et migrations : ne jamais casser une partie existante

- La partie est dans `localStorage`, clé `bourg2d-v1` (`bourg2d-test` en mode test). L'objet d'état global s'appelle `S` ; `freshState()` donne une partie neuve ; `save()` écrit, `loadSave()` lit.
- **Les joueurs gardent leur partie d'une version à l'autre.** Toute modification de la forme de `S` doit lire les anciennes sauvegardes sans erreur (valeurs par défaut avec `S.x=S.x||…`).
- **Quand on retire quelque chose que le joueur possédait, on le rembourse une seule fois**, avec un drapeau de version et un petit message (`toast`). Exemples existants à imiter :
  - `cos()` : drapeaux `S.cos.v2` (anciennes tenues → étoiles) et `S.cos.v3` (bonnets → étoiles, table `HAT_REFUND`).
  - `bulbRefund()` (appelée dans `buildWorld()`) : bulbes de la Bourse rachetés en pièces.
  - Maisons des habitants : les anciennes parties gardent les 3 premiers habitants et reçoivent une maison près de leur ancien coin.
- Ne renomme pas une clé de `S` existante. Ne change jamais la clé `KEY`.
- **Robustesse (V0.34, section `ÉTAT`)** : `loadSave()` lit la partie avec `parseVillage`, puis `mendVillage` répare champ par champ (valeur de la copie de secours `KEY-secours`, sinon valeur de départ). La forme attendue est dans `SV_NEED` / `SV_MAY` / `SV_ROW` : **une nouvelle clé de `S` y est ajoutée**, et une ancienne partie saine ne doit jamais être « réparée ». L'original d'une partie abîmée reste dans `KEY-abimee`. Si le démarrage échoue, `bootFail` tente la copie de secours, puis s'arrête sans rien écrire.
- **Une seule fenêtre joue à la fois** : entrer dans le jeu prend la main (`claimGame`, `takeOver`), l'autre enregistre et s'arrête (`goStale`). `save()` rend `true` seulement si la partie est écrite ; ne jamais annoncer « sauvegardé » sans le vérifier. Quand la place manque, le bandeau `#svw` reste affiché.
- **Un paiement et ce qu'il donne se font dans le même instant**, sans `setTimeout` ni `fade` entre les deux (exemple : `mystGo`). Le visiteur de l'Île mystère est gardé dans `S.vis`.
- Cadeau du jour et pièces des habitants : une fois par **vrai** jour (`realDue`), même si la date du jeu est changée.
- Teste toujours avec une sauvegarde ancienne (ou au moins une partie déjà avancée) en plus d'une partie neuve.

### 3.4 Graphismes : tout est dessiné par le code

- Il n'y a quasiment pas d'images : sprites, décors, icônes et maisons sont **générés en JavaScript** (pixels sur canvas, volumes « cuits » par `bake()`), puis mis en cache.
- Respecte `docs/charte.md` : vue trois-quarts plongeante, lumière en haut à gauche, **ombres teintées violet froid** (`#3a2c5c`) et reflets crème (`#fff4d6`), jamais de noir pur ni de gris, contours plus sombres que la couleur voisine, teintes pastel, 4 nuances max par matière.
- Interface : panneaux crème (fond `#fff6e2`, texte prune `#4a2e3a`, titres ambre `#c0761a`, contour `#5a3a28`), coins arrondis, contour 3 px, ombre plate 3 px. **Une seule chose qui clignote à la fois.**
- Police : **Tiny5** pour tout le texte et tous les chiffres (dans l'interface comme sur les canvas : `Tiny5,'Pixelify Sans'`), **Pixelify Sans** seulement pour le logo. Jamais sous 13 px dans une page, 12 px sur les petits boutons de l'écran de jeu.
- **Règles communes des pages** (bloc CSS « V0.32 ») : zones à toucher de 44 px au moins, un titre simple quand la page n'a qu'une vue et des onglets sinon, noms en entier (jamais de « … »), transitions de 140 à 220 ms, tout s'arrête avec la réduction des animations.
- **Achats et ventes** : passer par `coinBtn` ou `tx(clé, fn)` (un double appui ne paie qu'une fois) et afficher `lack(…)` quand il manque de l'argent. `openSheet` garde la place dans chaque liste (`viewKey`) ; une fiche s'ouvre toujours en haut. Un bouton de retour porte la classe `sback` : Échap revient à la liste, la croix ferme tout.
- **Végétation et vent** (section du même nom, juste avant `treeS`) : arbres, buissons, fleurs, champignons et jeunes arbres ne passent plus par `bake()` : ils sont peints touffe par touffe (`vegLeaf`, `vegFlower`, `vegYoung`), 4 nuances au plus, neige posée sur chaque touffe. Chaque pixel connaît sa touffe (`id`, 0 = fixe) ; `vegDraw(g, s, X, Y, pli)` choisit une pose penchée, peinte une seule fois (`vegPose`). Le tronc ne bouge jamais, et rien ne change dans la partie ni dans les places. **Un seul vent pour tout le jeu** : `ventF(x, z, t)` donne sa force à un endroit (les rafales traversent le bourg), `VENT.d` son sens (-1 à gauche quand il neige ou pleut, 1 sinon), `ventPli(x, z, t)` l'inclinaison d'une plante. Tout ce qui bouge au vent doit s'en servir, jamais une sinusoïde à part. Nul avec la réduction des animations. Un nouveau végétal passe par `vegKeep(clé, …)`.
- **Eau, rives et plages** (section du même nom, après `repaintTile`) : `seaMake` mesure une fois, à la peinture du sol, la distance de chaque pixel à la rive ; `seaTone` en tire la couleur (sable vu à travers l'eau, eau claire, large), `seaCls` arrondit les rives **à l'image seulement** (cases, collisions et coins de pêche ne bougent pas ; `seaSpot` décale juste l'ombre du poisson et le bouchon vers l'eau). `seaDraw` ajoute la vie : ressac (12 dessins par case de rive, planches partagées et limitées `SEA_P`), vaguelettes levées par `ventF`, gouttes de pluie, teinte du ciel (`seaSky()` : couleur, force, ciel dégagé). `seaLight` pose les éclats du soleil bas et la lune (vraie phase) après la teinte de la nuit, jamais par-dessus un arbre ou un personnage. Trois eaux : `GP.sea` (Bourg), `GP.isl` (îles), `GBG.sea` (Galerie). À réutiliser : `seaAt` (profondeur), `seaRing` (rond dans l'eau), `seaDrops` (éclaboussure). Le large (`seaPat`) et la carte partagent le même bruit : pas de raccord visible.
- Les sprites ont une marge autour (pour les chapeaux et les halos). Un nouveau sprite doit exister sous les 4 angles (face, côté, dos) et suivre les mêmes animations que le personnage de base.
- **Barbes et coiffures** (section du même nom, `beardFx`, `hairFx`) : dessinées à partir des pixels du visage et des cheveux, avec les repères relevés pose par pose dans `HEAD_AT` (menton, bords du visage, élan). Une barbe s'ajoute dans `BEARD_ST` (`st:nom:#couleur`), une coiffure dans `HAIR_ST`. Ne jamais revenir à une pièce tamponnée (`STAMP`) : elle ne suit pas les mouvements. Toute nouvelle pose du personnage doit avoir sa ligne dans `HEAD_AT`.
- **Moteur d'animations commun** (`anim()`) : habitants, passants, visiteur, marchand et joueur. Une occupation = un nom dans `v.occ`, son dessin dans `OCC` et son objet dans `PROPS` ; une humeur = une ligne de `MOOD` (déduite de la phrase par `anMood`) ; une réaction = `anReact(v,'adore'|'aime'|'poli'|'salut'|'surpris', image)`. Visages dans `FACE_EYE` / `FACE_MOUTH`. Ne crée pas de second système. Rien de tout cela n'est sauvegardé.
- Les skins ont leurs propres couvre-chefs dessinés : **il n'existe plus de bonnet séparé**.
- **Son** (section `AUDIO`) : une seule partition à la fois (`musicTick` : Galerie, Snowfall à Noël, Bourg ailleurs), qui reprend où elle en était (`musicPos`) et ne revient jamais au début après un ralentissement. `auWake` relance le son au retour dans le jeu ou au premier geste. Un bruitage s'ajoute dans `sfx` avant `sfxOnce()` (deux appels au même instant = un seul son). Porte d'une maison : `sfx.door`.
- **Lumière de la journée** (section du même nom, `SKY_K`) : une seule table, une ligne par moment (nuit, aube, matin, midi, après-midi, coucher, crépuscule), placée d'après le lever et le coucher du pays (`TH.day`). `bourgSky(t)` rend l'instant présent (`LUX`) : teintes `top` / `base`, force et longueur des ombres, liseré des bâtiments (`rim`, `rimOf`), éclat des vitres (`gold`), brume de l'aube (`mist`, `mistDraw`), nuit (`night`, 0 à 1). Tout passe d'un moment à l'autre sans saut, et la météo grise le tout en douceur. `lampK(x, z, r)` donne la force d'une lampe ou d'une fenêtre : chacune a son heure, les lampadaires d'abord (`r` petit), plus tôt par temps gris ; toute nouvelle source de lumière doit s'en servir. Les lampes ne comptent que dans le lieu où l'on est. Halos : `halo()`, en paliers tramés, réunis en `lighten` (deux lampes voisines ne se brûlent pas) ; jamais de dégradé recréé à chaque image. Ombres au sol : toutes sur un même calque (`shadeLayer`), teintées `#3a2c5c`. `dark()` et `twilight()` restent les repères des règles du jeu (lucioles, sons) : ne pas les changer pour un effet visuel. Si les couleurs du ciel changent, accorder `seaSky()`.
- **Joueur caché** derrière un arbre, une maison ou un grand meuble : `veil()` le laisse deviner, dehors comme dans les intérieurs (jamais en mode Photo). Toutes les ombres dehors suivent la force donnée par `bourgSky(t).alpha`.
- **Réduction des animations** : `RM` suit le réglage en direct ; ni éclair, ni flash, ni rafale quand il est actif.
- Zones de l'écran : en haut trois cartouches égaux (niveau avec sa jauge, diamants, pièces : `#hud`) ; à droite ce qui se passe en ce moment (Défis, Évènement) ; à gauche, sous l'horloge, Modification et Photo (`sideBtn`) ; en bas la barre de navigation (Boutique, Carte au centre, Inventaire) et, juste au-dessus de l'Inventaire, le coin `#nook` avec le Carnet : Habitants (et mascottes), Poissons, Insectes (`carnetNav`). Toutes les pastilles de notification passent par `badgeSet()` (classe `.ntf`).
- Bas de la carte du Bourg : la caméra descend sous la dernière ligne (`SEA_S`, hauteur de la barre `barPx`), la mer y est prolongée par `seaSouth`, et `southFish` garantit des coins de pêche sur la plage du sud.
- Toute page se ferme avec la croix **ou en la glissant vers le bas** (`swipeDown(el, fermer, peut)`) : `#sheet`, album photo, annonce du jour, niveau gagné. Une nouvelle page plein écran doit y être branchée ; une zone qui a son propre glissement doit en être exclue.

## 4. Ce qui existe aujourd'hui (décembre 2026)

- **Quatre îles** sur une carte illustrée animée (un seul appui pour voyager) : **le Bourg** (île enneigée bordée de plage, sans zone rocheuse, arbres clairsemés qu'on peut traverser), **la Galerie de Bourg** (zone commerçante vivante, passants animés, façades propres à chaque boutique) **l'Île mystère** (isolée en pleine mer, 1 000 pièces avec confirmation, jamais de diamants ; on y recrute un habitant et on y découvre des fruits) et **l'Île du mois** (la fête du moment, voir juste dessous).
- **Île du mois** (section du même nom, demandée par Noah) : île 100 % évènementielle, une par mois, chacune avec **sa mascotte, son jeu et sa série de 5 objets**. Elle occupe la zone de l'Île mystère (`S.isle` vaut 3, `isleSet` repeint la zone) ; voyage gratuit, rien en diamants. Une fête d'`EVENTS` avec `isle:1` s'y joue et n'a pas de stand à la Galerie. **Février** (`carnaval`) : Pampille la pie et le **bal masqué** (`balOpen`, `mode` vaut `'bal'`, élément `#bal`) : elle donne des indices (`BAL_T`, `balClues` garantit un seul bon invité), on touche le bon danseur, trois fois ; le niveau monte le 10 et le 20 (`fiPh`). Une erreur ne coûte rien, le jeu est payé une fois par jour (`fiDid`), puis rejouable pour le plaisir. S'y ajoutent 12 tas de confettis et trois défis par jour. Réunir les 5 objets offre la **petite mascotte** à adopter (`fiBuy`, `S.fiS` retient les objets d'une année sur l'autre). À la fin du mois, les confettis restants deviennent des pièces (`fiClose`) et le joueur resté sur l'île est ramené au Bourg (`fiTick`). Hors saison, l'île dort sur la carte. Pour ajouter un mois : suivre le commentaire en tête de section ; pas de monnaie nouvelle ailleurs, pas d'habitant secret, pas d'urgence artificielle.
- **Boutiques de la Galerie** : **Bric-à-Bourg** (Acheter / Vendre avec rareté ; 8 vedettes et 12 nouveautés qui tournent chaque jour, tous les communs toujours en rayon dans « Les classiques » ; 10 séries à thème, table `SER` : le Jardin japonais en compte 30 et chaque série a 2 légendaires détaillés (`ser2Parts`) ; une vedette par jour est un légendaire japonais ; ni fruit, ni pousse, ni biscuit surprise : retirés à la demande de Noah), **Toit Douillet** (maisons et agrandissement). Bouton Rafraîchir payant.
- **Grands objets légendaires** (section du même nom, table `GRAND`, demandés par Noah) : dehors, un légendaire de cette table occupe 3 à 5 cases de large, bouge sans arrêt et réagit quand on le touche (`grdGo`) ; dans certains on monte (`ride`, la caméra suit, un appui fait descendre). Dans la maison et sur les présentoirs, il garde sa petite taille (`decoParts`) : passer par `decoFootOf(k, r, x)`, jamais par `dsz`, pour la place d'un objet posé. Prix `p` (10 000 à 25 000 pièces), charme `c`, revente à 15 %. Un nouvel objet = une ligne de `GRAND` ; `grdGrow` agrandit une seule fois (`S.grk`) ceux des anciennes parties, au plus près de leur place, sinon retour dans le sac. Les 36 légendaires et les 48 épiques y sont tous ; les épiques (1 à 3 cases, sans `act` ni `p`) gardent leur prix, leur charme et leur revente à 30 %. Un ancien petit modèle s'agrandit avec `sc` et `K.big(k, pièces à retirer)`, puis on redessine par-dessus ce qui bouge avec les effets partagés de `grdFx` (drapeau, jet, fumée, notes, étincelles, feu d'artifice, confettis). Une seule image repeinte par modèle, 16 fois par seconde et seulement à l'écran : ne pas dessiner ces objets ailleurs.
- **Petits objets vivants** (table `LIVE`, juste après `GRAND`, choix de Noah : « grandir selon la rareté ») : les 66 rares et 44 communs gardent leur taille et bougent sur place, dehors comme dans la maison, avec les mêmes outils que `GRAND` et les petits effets de `grdFx` (`bird`, `flame`, `steam`, `drop`, `petals`…). `K.at` suit l'orientation de l'objet ; ce qui est dessiné sur une façade se protège avec `K.f`. Les autres communs restent immobiles, exprès. L'image d'un objet posé se demande toujours à `decoNow(d, t)`. **Au Bric-à-Bourg**, cartes, fiches et présentoirs montrent ce même objet vivant (`shopLive`, `shopPut`, `shopDeco`), réduit pour tenir en entier, mais sans saturer l'écran (demande de Noah) : vedettes et fiche bougent sans arrêt, les petits objets se relaient un sur trois (`shopClk`), fond des cartes et étagères du mur immobiles, rien ne se repeint pendant le défilement, et le monde derrière une boutique ouverte ne se repeint que 8 fois par seconde. **Aucun personnage dessiné dans un objet** (passager, spectateur, musicien…) : seul le joueur y monte. Au démarrage, `P` n'existe pas encore quand le décor se peint : un dessin ne doit jamais s'appuyer dessus.
- **Boutique premium** (`SHOP_E`, page `etoile`, bouton « Boutique » de la barre du bas dont le diamant brille en continu) : skins et mascottes en diamants, par rareté. Elle s'ouvre de partout et n'est plus un lieu de la Galerie : ne pas l'y remettre.
- **Intérieurs des deux boutiques** (section `Intérieurs des boutiques`) : on entre en passant la porte (`shTick`, `SH_DEF`), on ressort par le paillasson, sans rien confirmer. Les articles exposés sont ceux du jour et ouvrent la fenêtre d'achat habituelle sur le bon article. La boutique en cours est dans `SHI` (jamais sauvegardée : `save()` garde la place devant la porte). Pièce peinte une fois (`shGen`, `SH_ROOM`), meubles `SH_F`, trajets `shPath`.
- **Intérieurs des maisons d'habitants** (section `Intérieurs des habitants`, même moteur que les boutiques) : une pièce à l'image de chacun, une ligne par habitant dans la table `HSI` (sol, mur, lit, phrases d'accueil, coins de l'habitant, meubles). On entre en poussant la porte (`hsDoors`), chez soi aussi (ni menu ni bouton main près des maisons ; « Déménager » est dans la fiche de l'habitant, « Sauvegarder » dans les Options) ; si l'habitant est sorti, un mot dit qu'il est dehors et où (`vilKnock`). `SHI.h` = l'habitant chez qui on se trouve, `v.in` = il est chez lui, `v.hin` = le joueur est avec lui (`hsTick`). Le lieu `porte` d'un emploi du temps veut dire « chez lui » (`lifeIn`). La nuit, il dort dans son lit et on peut entrer sans bruit. Rien n'est sauvegardé. **Tout nouvel habitant doit avoir sa ligne dans `HSI`.**
- **Deux commerçants exclusifs**, visibles seulement à l'intérieur (textes et postes dans `KP`, dessin `KP_DRAW`) : **Barnabé Farfouille** (Bric-à-Bourg), **Côme Songetoit** (Toit Douillet). Ce ne sont pas des habitants : ni invitation, ni amitié.
- **Maison du joueur** au cœur du jeu : 8 maisons au design unique, prix progressifs, agrandissement immédiat (on paie et c'est fait) avec la cinématique de Gaston le bricoleur, travaux de nuit, intérieur.
- **Habitants** : personnages avec amitié, demandes, quêtes, cadeaux. **6 habitants installés au maximum** ; une nouvelle partie (`S.nv`) commence avec **deux habitants tirés au sort** (`firstHabs`, raretés de l’Île mystère `MYR`, jamais les secrets), logés dans un coin au hasard avec un chemin jusqu’à la route (`S.hab.ini`) ; à partir de `S.nv` 2, la nature (`genObjects`) a un tirage par case, donc rien ne change de place à la relance ; Parmentier, Monet et Cousteau y sont des habitants comme les autres (`npc:1` dans `HAB`), alors que dans les anciennes parties ils ont leur maison dès le début (`S.npcH`) : passer par `habL()` et `npcL()` plutôt que `HAB` et `NPC` ; chacun a sa maison à son image (18 styles) et suit son propre emploi du temps (table `LIFE`, section « Vie quotidienne des habitants » : lieux préférés, occupations, météo, visites à la Galerie, rien n’est sauvegardé ; il rentre chez lui pour les repas, la pluie et la nuit ; à sa porte, un mot dit où il est et une cloche le fait revenir) ; son talent ne compte qu'une fois installé.
- **Noah**, habitant légendaire **secret** : débloqué uniquement par un code (Profil → Code secret, voir `codeTry`), jamais par invitation ni sur l'Île mystère. Maison avec galaxie animée. Répliques sur Jouy-en-Josas, Joseph, Roméo et Roman. Ne pas le rendre visible autrement.
- **Skin Ultra « Voyageur cosmique »** animé : débloqué uniquement par un code (voir `codeTry`).
- **Plume**, mascotte Ultra **secrète** (chat sibérien) : débloquée uniquement par un code (voir `codeTry`), jamais en boutique ni sur l'Île mystère (`secret:1` dans `PETS`).
- **Skins** complets avec vrais couvre-chefs. **Légendaires** : pour le moment, seule la **Statue d’or** est en vente (choix de Noah) ; Viking, Sakura éternel et Opale vivante sont en pause (`off:1` : hors boutique, gardés par ceux qui les ont) (table `LEG`, une fonction par skin `lk.leg`, pinceaux dans `legKit` : `k.each` recolore, `k.shape` ajoute une tenue, `k.aura` fait la lueur), plus le Père Noël pendant l’évènement ; jamais de casque ni de cornes sur un nouveau légendaire. `old:1` = plus proposé, gardé par ceux qui l’ont acheté (Chevalier d’argent, Robot, Esprit de la forêt) : ne pas supprimer ces lignes ; **mascottes** animées qui vivent autour de la tente.
- **Inventaire** : onglet **Casier** (skins et mascottes sur fond de rareté, aperçu, Équiper) et **Sac** (décorations, matériaux, outils ; une case par fruit).
- **Évènement de Noël, jusqu'au 31 janvier** : Monsieur Frimas et ses échanges payés directement avec les boules de neige du sac (plus de dépôt, voir `friMerge`), skin légendaire « Père Noël » (500, jamais en Boutique), Comète le renne légendaire, trois défis de Noël par jour (`FRI_Q`, section à part dans Défis), onglet Évènement animé, calendrier de l'Avent en décembre. Il s'éteint tout seul après le 31 janvier (`EVENTS`, `evEnd`, `noelOn`).
- **Mode Modification** (bouton « Modification » à gauche, `dmode.ed`, fonctions `ed…`) au Bourg et dans la maison : déplacer au doigt, tourner, dupliquer, ranger, grouper, annuler/rétablir, grille, recherche, filtres et favoris (`S.dpref`), vue sans interface. Un meuble déplacé reste dans `decos` tant qu'il n'est pas reposé (jamais perdu en cas de fermeture). La **caméra libre** `FC` (zoom et déplacement tactiles) est réutilisable par d'autres modes grâce à un « crochet ».
- **Mode Photo** (bouton « Photo » à gauche, `dmode.pho`, fonctions `pho…`), partout dans le jeu : caméra libre `FC`, formats portrait / carré / paysage, cadres de saison (`phoArt`), nom et date, héros masqué ou en pose (`PHO_POSE`, et `anPose` pour les expressions quand elle existe). La photo est découpée dans l'image du monde (`phoGrab`), jamais redessinée. **Album** dans IndexedDB (`bourg-album`, 150 photos), séparé de la sauvegarde ; `S.pho` ne garde que les réglages. Avant/après, « Refaire cette photo » (même cadrage), cartes postales, partage et export PNG.
- **Chemins** : section du mode Modification (terre, pavés, briques, planches, sable, gomme), sauvegardés dans `S.paths`.
- **Fruits** visibles sur environ la moitié des arbres (pomme, poire, pêche, cerise, orange), fruits dorés rares, repousse quotidienne, **cueillette automatique** en s'approchant (fruits et bois), bouton « Couper » avec une hache.
- **Fruits à découvrir** (`S.vf`, `VF()`) : une nouvelle partie n'a qu'un seul fruit d'arbre, tiré au sort (`b`) ; les parties d'avant la v145 ont `b:null` et gardent tous leurs fruits. Chaque Île mystère porte un fruit (`isleFruit` : 35 % de chances qu'il soit nouveau, sûr au 4e voyage) ; le cueillir le découvre (`fruitFound`). Avec une **pelle** (table `TOOL`), on plante un fruit du sac (bouton « Planter » à l'arrêt, page `planter`, `plantTree(f,1)`) : l'arbre (`S.plant`, `g` = jours) grandit en 3 jours (2 ou 1 avec une pelle dorée ou étoilée) puis donne 3 fruits par jour. Les anciennes pousses achetées (`S.pousse`) se plantent toujours sans pelle.
- **Établi** (`craftTab`, deux rubriques, Outils et Décoration ; la rubrique Ressources a été retirée à la demande de Noah) : seulement des outils et des objets simples, faits **de ressources ramassées** (`REC`, deux ressources au plus). Planches et briques n’existent plus : rendues en bois et en pierre (`matRefund`, 1 pour 3) ; ne pas recréer de matériau intermédiaire. Statue, Kiosque et Fontaine s’achètent au Bric-à-Bourg. **Haches et pelles en quatre raretés** (table `TOOL` : pierre, fer, dorée, étoilée qui ne casse jamais ; `toolOf` prend la meilleure, `toolUse` l’use, `S.axeU`, `S.pelU` et `S.tu` gardent l’usure). Le tronc demande au moins une hache en fer. Toucher une ressource d’un modèle déplie une phrase courte qui dit où en trouver (`RSRC`, `resTip`) : ni page, ni bouton, ni flèche qui guide (choix de Noah). **Toute nouvelle ressource d’une recette doit avoir sa ligne dans `RSRC`** et son dessin dans `resIcons`.
- **Pêche** à la touche : ombre du poisson, « ! » à toucher au bon moment, « Parfait ! », séries d'affilée.
- **Poissons et insectes** (tables `FISH` et `BUGS`, 24 chacune, tous des animaux réels) : un dessin unique par espèce (`BEAST`, pinceaux de `beastKit`, image par `beastIcon(s)`) et une phrase vraie (`BEAST_T`). Quatre raretés, tirées avant l'espèce (`beastRoll`, chances dans `BEAST_P` : rare 25 %, épique 5 %, légendaire 0,5 %, un peu plus avec une série de pêche) ; un épique ou un légendaire ne sort jamais « faute de mieux ». Chaque espèce est un objet du sac à son nom (`z_` + id dans `RES`, `BEASTZ`) : communs et rares au prix de `BEAST_V` (18 à 48 pièces), épiques 250 à 900, légendaires 8 000 à 15 000 (ces deux derniers jamais proposés en cadeau). Les ressources génériques « Poisson » et « Insectes » ont été retirées à la demande de Noah et rachetées (`preyRefund`) : ne pas les remettre, ni dans une recette ni dans une demande. `poisson` et `insecte` ne sont plus que des compteurs (`stat`) et des icônes. La luciole reste une ressource. Légendaires : Régalec, Esturgeon béluga, Grand requin blanc, Cœlacanthe ; Dynaste Hercule, Phasme de Lord Howe, Abeille géante de Wallace, Reine Alexandra. Un légendaire raté mord une seconde fois ; sa prise ouvre une fenêtre (`legQ`, `legShow`). Ne pas renommer les id : le Carnet (`S.dex`) s'en sert.
- **Rendez-vous du jour** (section du même nom, élément `#day`) : à la première connexion de la journée, un cadeau à ouvrir d'un seul appui (`giftShow`, série de 7 jours `LOGIN`, `S.login`), puis l'annonce de l'évènement en cours (`adShow`, une fois par jour, `S.evAd`). L'annonce lit `curEvent()` : elle suit toute seule l'évènement du moment, et rien ne s'affiche hors évènement. Le premier jour, les deux attendent la fin du petit guide. **Bienvenue** (table `WEL`, `S.wel` = cadeaux déjà reçus, 0 pour les anciennes parties) : les 37 premiers cadeaux remplacent la série `LOGIN`, qui reprend ensuite là où elle en était. Semaine de bienvenue (7 cadeaux, skin épique `k_polaire`), puis mois de bienvenue (30 cadeaux, 1 diamant tous les 6 jours et 30 diamants au dernier). Un cadeau par vrai jour de visite, rien n'est perdu en cas d'absence. Le skin n'est jamais vendu en boutique (`ev:1`).
- **Défis et succès** (section `DÉFIS`, page `objectifs`) : onglet Défis avec trois sous-onglets (**Du jour** `S.daily`, **Évènement** `S.fri.q`, **De la semaine** `S.sem`, tiré le lundi et allégé si on arrive en cours de route ; a remplacé les défis du mois `S.mon`, repris par `semFromMonth`) et onglet **Succès** (table dans `achInit`, 7 catégories `ACH_CAT`, 5 raretés Commun à Ultra, récompenses `ACH_RW`). **Rien n'est versé tout seul : le joueur réclame** (`claimDo`). Un défi réussi a `done`, puis `got` une fois réclamé ; `S.ach[id]` vaut 2 (à réclamer) puis 1 (réclamé, comme les succès des anciennes parties). Une récompense de défi oubliée est versée au changement de jour ou de semaine (`lateGive`). La pastille du bouton Défis compte les récompenses à réclamer (`goalTodo`).
- **Ciel et bourg** (section du même nom, page `infos`) : on l'ouvre par la petite fenêtre sur le ciel en haut à gauche (`#clkw`, `hudCiel`). Onglet **Le ciel** (heure, météo, frise de la journée à glisser, prochaines heures, lune, saison, agenda) et onglet **Ton bourg** (note en étoiles, panorama qui grandit avec elle, points de `noteParts`). Un seul peintre pour tous les ciels : `cielDraw`. Pas d'informations de compte ici.
- **Envie de revenir** (V0.33.1, section du même nom) : aucun gain nouveau, tout montre mieux l'existant. **À portée de main** (`nearGoals`, `nearView`) : le prochain rang puis les objectifs les plus proches, dans « Ton bourg » et dans Défis quand le coffre du jour est ouvert. **Grands moments** (`joyTick`, une seule fenêtre à la fois) : nouveau rang (`rankShow`) et collection complète (`colList`, `colShow`), fêtés une seule fois (`S.rkM`, `S.col` ; une ancienne partie ne fête rien rétroactivement). Une montée de niveau n'ouvre une fenêtre que si elle compte (`lvBig`), sinon un message ; elle ne ferme jamais une page. Les réussites de Défis passent par `goalNews`, qui les regroupe : ne pas appeler `toast` directement. **Agenda** aujourd'hui / demain (`dayNews`) dans « Le ciel », avec un point sur la petite fenêtre seulement les jours particuliers (`dayHot`, `S.vu`). **Le chemin parcouru** (`townMem`) : photos avant / après de l'album et chiffres du bourg. Jauge d'amitié : `friendBar`.
- **Équilibre de l'économie** (V0.33, réglé par simulation de parties de 5, 15 et 45 minutes par jour) : paliers `RANKS` (charme), `NOTE_T` (étoiles) et `FLV` (amitié). `S.eco` retient le rang et les étoiles des parties d'avant (`palier`, anciens seuils `…_V1`) : personne ne redescend ; toute nouvelle modification de ces paliers doit garder cette protection. Un objet qui se fabrique se revend au plus 1,5 fois ses matériaux (`decoSell`) ; après le niveau 40, 500 pièces par niveau et 1 diamant tous les 5 niveaux ; les pièces des habitants sont versées une fois par jour, même si le jeu était fermé à minuit (`renteDay`, `S.rente`). Prix des skins en diamants : commun 3, rare 8, épique 20, légendaire 60 (`COS_RAR`).
- Boucle quotidienne (carnet de collection), note du bourg, marchand ambulant, succès, saisons et météo selon la date réelle.
- **Introduction : le ballon de Jules Verne** (section du même nom, `cinIntro`, élément `#cin`, `mode` vaut `'cin'`) : avant toute partie neuve, un film en pixel art où **seul Jules Verne parle** (aucun portrait à côté du texte). Le joueur écrit son prénom, choisit son île, jette le lest et s'écrase. Décors dans `CSH` (petit canvas agrandi, ce qui ne bouge pas passe par `inK`), répliques dans `cinIntro` et `vrLeave`. « Passer » mène au prénom, puis à l'île, puis à la tente. Réduction des animations : plans fixes, ni secousse ni écran blanc. `cinLand` construit la partie sur l'île choisie.
- **Quatre formes d'îles** (table `ISLS`, clé `S.isl` : `lac`, `croissant`, `archipel`, `helice`) : choix définitif, mêmes ressources partout (`genObjects` complète les arbres et les pierres). Une partie **sans `S.isl` garde l'île d'origine**, à la case près : ne pas toucher à sa branche dans `terBase`. Pas de rivière partout : passer par `hasRiver()`. La carte dessine la vraie forme (`wmTerr`).
- **Jules Verne remplace le petit guide** des parties `S.isl` (fonctions `vr…`, `S.vr`) : tente, 3 bois (`S.tuto` 2), établi et fabrication (3), première décoration et +100 pièces (4), pose (5), puis il recoud son ballon et repart (9). Il marche devant et attend le joueur. Il n'est jamais un des deux habitants de départ.
- **La neige ne tient que du 1er décembre au 31 janvier** (`snowDay`, règle de Noah), partout : île, toits, Galerie, carte, introduction. Février est un hiver sans neige. Tester `TH.snow`, jamais `TH.season==='hiver'`, pour dessiner de la neige.
- **Petit guide d'origine** (parties commencées avant la v164, sans `S.isl`) (section `Tutoriel`, `S.tuto` de 0 à 5, puis 9 = terminé) : sortir l'établi, le poser, 3 bois, fabriquer une décoration (+100 pièces, une seule fois, à l'étape 4), poser sa première décoration. La consigne est calculée d'après la situation (`guideTxt`) et une flèche montre l'arbre, l'établi ou la porte (`guideGoal`, `guideMark`). Sans décoration posée, il se retire seul après 2 min 30. Pendant le guide : ni succès annoncé, ni niveau affiché, ni cadeau. **Le premier jour, toute fenêtre qui s'ouvre seule doit vérifier `calm()` puis appeler `calmFor(secondes)`** : cadeau, mascotte et annonce ne s'enchaînent jamais.
- **Écran titre** avec le bourg qui vit et logo animé ; **tutoriel** ; **Options dans le Profil**.
- **Installation obligatoire sur iPhone/iPad** (écran bloquant dans le navigateur), proposée une seule fois sur Android avant la première partie (`offerInstall`, clé `bourg-inst`, « Continuer dans le navigateur »), puis dans Options. Les étapes suivent le téléphone (`instKind`, `instSteps`) : Safari iOS 27 (trois traits à gauche), iOS 26 (trois points à droite), iOS 18 et présentations « En bas » / « En haut » (Partager dans la barre). La présentation choisie dans Safari n'est pas détectable : le joueur touche le dessin qui ressemble à sa barre (`instBar`). La version d'iOS se lit dans `Version/NN`, jamais dans « iPhone OS ». `?install` ou `?install=ios26` pour prévisualiser (voir README).
- **Mode test caché** : `?test` (niveau 999, ressources infinies, sauvegarde séparée), ou 7 appuis sur « Écran d'accueil » dans Options. `?normal` pour sortir.

## 5. Pas de bouton ou de mention visible

Le mode test, les codes secrets et Noah ne doivent jamais apparaître pour un joueur normal (pas de bouton, pas d'indice dans l'interface).

## 6. Ce qui a été retiré (ne pas réintroduire)

- **Bonnets** (catégorie, boutique, casier, bonnet générique sur les skins) : remboursés en étoiles.
- **Bourse aux bulbes** : bulbes rachetés.
- **Île des Brises**.
- **Carte « Noël à Bourg »** (île séparée sur la carte ; l'évènement de Noël, lui, existe toujours).
- **Salon des Flocons** (boutique ; il n'en reste qu'une façade fermée « bientôt » dans la Galerie, via `SHOP_C` : ne pas la rouvrir).
- **Zone rocheuse** du Bourg.
- **Prêt de maison** pour l'agrandissement.
- Aussi : vendeurs devant les boutiques, boutons Options et Décorer de la barre, ancienne intro noire, teintures/tenues/accessoires séparés (remplacés par des skins complets).

## 7. Flux de travail entre agents (Codex et Claude)

1. **Un sujet = une branche = une PR.** Ne pousse jamais directement sur `main`. Nom de branche libre mais explicite (Claude utilise `claude/…`, Codex peut utiliser `codex/…`).
2. **Pars toujours de `main` à jour** (`git fetch origin main`) juste avant de commencer.
3. **Un seul agent par zone du jeu à la fois.** Avant de commencer, regarde les PR ouvertes (`gh pr list` ou l'onglet Pull requests) : si une PR ouverte touche la même zone (même section de `index.html`, même boutique, même système), ne travaille pas dessus en parallèle.
4. **Une PR doit être fusionnée avant d'enchaîner** sur un sujet voisin. Comme presque tout est dans `index.html`, deux PR ouvertes en même temps entrent facilement en conflit.
5. Avant d'ouvrir ou de mettre à jour une PR : mets ta branche à jour avec `main`, résous les conflits, **revérifie le numéro de cache** (section 3.2).
6. **Aperçu Netlify** : chaque PR reçoit automatiquement un aperçu (`https://deploy-preview-<numéro>--celadon-pie-bf084a.netlify.app`) avec un QR code pour l'ouvrir sur iPhone. Louise teste là. Le jeu en production est servi par GitHub Pages depuis `main`.
7. **Seule Louise fusionne.** Un agent ne fusionne jamais une PR, la sienne comprise.
8. Garde les PR petites et ciblées. Pas de refactorisation, de reformatage ou de renommage en masse non demandés.

### Description de PR (modèle utilisé jusqu'ici)

Titre court en français qui dit ce que le joueur verra. Corps :

```
## Ce qui change
- … (du point de vue du joueur, en phrases simples)
- Cache du service worker : vNN.

## Vérifié
Comment tu as testé (navigateur, taille d'écran, mode test, dates simulées, ancienne sauvegarde), et « aucune erreur dans la console ».
```

Mets à jour `README.md` si tu changes quelque chose qui y est décrit (mode test, codes, installation).

## 8. Tester

Il n'y a pas de suite de tests automatisés. On teste dans le navigateur :

```
npx http-server -c-1 .
```

puis `http://localhost:8080/?test` en vue mobile (≈ 390 × 844). Vérifie :

- aucune erreur dans la console ;
- une partie neuve **et** une sauvegarde existante ;
- le rendu en hiver et dans au moins un autre thème si tu touches au décor ;
- si tu touches à Noël : une date pendant l'évènement et une après le 31 janvier ;
- le format iPhone (encoches, `env(safe-area-inset-*)`, pas de bord noir).

Le service worker ne s'active pas en `http://localhost`, ce qui évite les soucis de cache pendant les tests.
