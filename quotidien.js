/* ===== Vie quotidienne : la façon de vivre de chaque habitant =====
   Que des textes et des habitudes ici : les règles, les gestes et les affaires posées à côté d'eux sont dans index.html (sections « Vie quotidienne des habitants » et « Manières de vivre »). Le jeu marche sans ce fichier.
   QUOTIDIEN[id sans « h_ »] :
     dit  ce qu'il marmonne pendant son geste à lui, en bulle quand le joueur passe tout près (ou en accueil si on lui parle à ce moment-là)
     j    ses rendez-vous : [conditions, un jour sur n (1 = chaque fois), de, à (heures), lieu, occupations, phrase d'accueil].
          Conditions : celles de dialogues.js (pluie, neige, soleil, hiver, dimanche…), plus lundi à vendredi, nuages, feuilles, lune (presque pleine). Lieux : ceux de LIEU (« a/b » = b si a n'existe pas), « tamaison » = près de chez le joueur.
          Occupations : celles de OCC ; « sig » = son geste à lui. Le premier rendez-vous qui convient l'emporte ; sous la pluie, il faut « pluie » dans les conditions.
     pluie neige soir   il se met à pleuvoir, à neiger, la nuit tombe
     peche travail fleur deco   le joueur vient de pêcher, de couper du bois ou casser une pierre, de cueillir, de poser une décoration, juste à côté
     court tenue mascotte attend   le joueur passe en courant, a changé de tenue, sa mascotte est là, il reste planté à côté
     abri feu gal   phrases d'accueil : à l'abri de la pluie, au coin du feu, à la Galerie
   Bulles courtes (95 signes au plus). Tout est inventé pour Bourg : ne rien présenter comme un fait historique. Charlie Chaplin mime, entre parenthèses.
   Ni reproche au joueur, ni accord masculin ou féminin pour lui. Noah ne parle que de Roman, Joseph, Roméo, Jouy-en-Josas et des maths. */
window.QUOTIDIEN={
noisette:{
dit:['Je garde mes patates. Enfin, je fais semblant. Sers-toi !','Un œil ouvert, un œil fermé. C’est tout le métier de gardien.','Tiens, il en manquait trois. Le plan marche très bien.'],
j:[['dimanche',1,9,12.5,'place','sig saluer','Le dimanche, je monte la garde sur la place. Un panier gardé, tout le monde en veut !'],
['automne/hiver',2,15,17.5,'tamaison/place','sig balayer','J’ai posé mon panier près de chez toi. Ma foi, si quelque chose disparaît, je n’ai rien vu.'],
['soleil',3,8,10,'mer','cueillir sig','Des patates cuites à l’eau de mer. Je cherche la bonne vague.']],
pluie:'Oh, on arrose mes plants gratuitement !',neige:'Un voile de purée sur tout le village. Magnifique.',soir:'La nuit tombe. C’est l’heure où les voleurs de patates sortent. Enfin !',
peche:'Avec un poisson pareil, il ne manque que mes frites !',travail:'Quel coup de main ! Tu retournerais un champ avant midi.',fleur:'Les fleurs de patate sont jolies aussi, tu sais. Un peu vexées, surtout.',deco:'Ça, c’est de l’étalage ! On a envie d’entrer.',
court:'Doucement ! Rien ne presse, sauf la purée.',tenue:'Nouvel habit ? On dirait une belle vitrine un jour de marché.',mascotte:'Elle renifle mon panier. Une cliente de goût.',attend:'Tu fais la queue ? Tu es en tête de file, félicitations.',
abri:'Il pleut sur mon étal. J’ai rentré les patates d’abord, moi ensuite.',feu:'Dans la braise, sous la cendre, une petite heure. Ne me demande pas quoi.',gal:'J’étudie la concurrence. Ils n’ont pas une seule patate. C’est dans la poche.'},

lilas:{
dit:['Ne bouge plus, lumière. Encore trois touches…','Ce n’est pas du bleu. C’est du bleu de dix secondes.','De près, ce sont des taches. Recule un peu : c’est toi, là-bas.'],
j:[['nuages/feuilles',2,9.5,12.5,'etang','sig','Les nuages me font un cadeau : ils changent le tableau pendant que je peins.'],
['neige/gel',2,14,17,'tamaison/foret','sig','La neige n’est jamais blanche. Devant chez toi, elle est rose et un peu mauve.'],
['samedi',1,17,20,'mer','sig contempler','Le samedi, je peins le coucher du soleil. Il pose très mal, il descend tout le temps.']],
pluie:'Oh ! Tous mes reflets se mettent à danser.',neige:'Vite, une toile ! Elle va changer d’avis.',soir:'Voilà, tout devient violet. J’attendais ça depuis midi.',
peche:'Attends, avant de le ranger… Quelle couleur, ce dos !',travail:'Tu as fait bouger l’ombre. C’est très bien aussi comme ça.',fleur:'Laisse-moi regarder ce jaune une seconde. Merci, je l’ai.',deco:'Un pas à gauche… Non, c’était parfait. Je ne touche plus à rien.',
court:'Tu viens de passer en trois coups de pinceau !',tenue:'Cette couleur, dans cette lumière ! Ne te change surtout pas.',mascotte:'Elle s’est assise dans mon tableau. Je la garde.',attend:'Reste là. Tu tiens très bien le premier plan.',
abri:'J’écoute la pluie sur le toit. Même les yeux fermés, elle est grise et argent.',feu:'Regarde les braises : douze oranges différents, et aucun ne reste en place.',gal:'Tant de vitrines, tant de reflets ! Je n’ai pas vu un seul article.'},

galet:{
dit:['Là-bas ! Un dauphin. Ou une bouée très heureuse.','Paré à plonger. Il manque juste quelqu’un pour tenir la serviette.','Chut. Sous la surface, il se passe des choses.'],
j:[['pluie',1,8,18,'mer','sig contempler','Sous la pluie, la mer applaudit. Je ne manque jamais une représentation.'],
['samedi/dimanche',1,14,17,'etang/mer','sig observer','Exploration du week-end : l’étang. Profondeur inconnue, canards hostiles.'],
['tard',2,19,21,'mer','contempler sig','La nuit, la mer brille parfois toute seule. Je veille, au cas où.']],
pluie:'De l’eau dessus, de l’eau dessous. Je me sens chez moi !',neige:'Des flocons sur la mer. Ils n’ont pas le temps de dire bonjour.',soir:'En bas, c’est toujours cette heure-ci. On s’y habitue, tu verras.',
peche:'Belle rencontre ! Salue-le de ma part avant de le ranger.',travail:'Tu ferais un bon chef mécanicien, à bord.',fleur:'Au fond, j’ai vu des fleurs qui te serrent la main.',deco:'On dirait l’épave d’un très joli bateau. C’est un compliment !',
court:'Tout doux ! On remonte par paliers !',tenue:'Superbe combinaison ! Elle est étanche ?',mascotte:'Un nouvel équipier ! Il a le pied marin ?',attend:'Tu observes sans bruit. C’est comme ça qu’on voit les plus belles choses.',
abri:'La pluie tombe, le hublot est propre. On est presque sous l’eau.',feu:'Après une plongée, rien ne vaut un feu. Même sans la plongée.',gal:'Les vitrines, c’est comme un aquarium. Sauf que c’est moi qu’on regarde.'},

basalte:{
dit:['Il est dedans. Il se cache. Je vois déjà son nez.','Tais-toi, marbre. C’est moi qui parle.','Encore un éclat… Là. Non, c’était son oreille.'],
j:[['pluie',2,9,17,'rocher/arbre','sig','La pluie enlève la poussière. Pour une fois que quelqu’un m’aide.'],
['lundi',1,8,12,'rocher/jardin','sig observer','Le lundi, j’attaque un bloc neuf. Le lundi, il est moins méfiant.'],
['soleil',3,14,17,'mer','contempler sculpter','Je regarde les vagues sculpter la côte. Elles n’ont jamais fini. Les pauvres.']],
pluie:'Hmpf. Même le ciel ne sait pas viser.',neige:'De la poussière de marbre. Partout. Je n’ai rien fait, cette fois.',soir:'Je continue à la lampe. La pierre ne dort pas non plus.',
peche:'Ça ne tient pas la pose, un poisson.',travail:'Le poignet, voilà. On y croirait presque.',fleur:'Jolie. En marbre, elle aurait tenu trois siècles.',deco:'C’est droit. … Bon. C’est même beau.',
court:'Hé ! Tu fais trembler mon burin !',tenue:'Les plis tombent bien. Je les aurais faits plus profonds.',mascotte:'Qu’elle s’assoie sur le bloc. Et qu’elle ne bouge plus. … Raté.',attend:'Tu regardes ? D’habitude, ça m’agace. Reste.',
abri:'Il pleut. J’ai rentré le marbre. Moi, je sèche tout seul.',feu:'Je me chauffe les mains. Elles ont encore du travail, elles.',gal:'Tout brille, ici. Il y en a une, de statue ? Non ? Alors je regarde les murs.'},

brume:{
dit:['Tout va bien par ici. Je le note, et je passe au suivant.','Une lampe, un sourire, une couverture. Dans cet ordre.','J’ai compté les soupirs du village. Ils sont tous légers.'],
j:[['lune',1,20,24,'etang/fleur','contempler sig','Sous la pleine lune, ma lampe se repose. Moi, presque.'],
['pluie',1,19,29,'ronde','ronde sig','Quand il pleut la nuit, je passe deux fois. Quelqu’un pourrait avoir peur du tonnerre.'],
['dimanche',1,21,24,'tamaison/ronde','sig ronde','Le dimanche soir, je commence par ta maison. Ta fenêtre est la plus tranquille.']],
pluie:'Quelqu’un a laissé du linge dehors, je le sens.',neige:'Ils tombent sans un bruit. Ce sont mes meilleurs patients.',soir:'Ma lampe est allumée. Tu peux souffler.',
peche:'Lave-toi bien les mains après. Oui, même le poisson.',travail:'Montre tes paumes. Pas d’ampoule ? Très bien, continue.',fleur:'Une fleur au chevet, et on guérit deux fois plus vite.',deco:'Quel coin reposant. J’y enverrais volontiers mes malades.',
court:'Sans courir dans les couloirs, s’il te plaît !',tenue:'C’est très seyant. Et est-ce assez chaud ?',mascotte:'Pattes propres, œil vif. Bonne pour le service.',attend:'Tu ne dors pas ? Reste là, je veille pour deux.',
abri:'La pluie sur les vitres fait un très bon remède. Une dose suffit.',feu:'Approche. Pas trop près. Voilà, la bonne température.',gal:'Je fais ma ronde ici aussi. Les vitrines dorment bien.'},

pepin:{
dit:['Tourne-toi vers la lumière, ma belle. Voilà. Demain, tu seras mûre.','On ne presse pas une poire. On lui tient compagnie.','Révérence, monsieur l’oranger. Il aime les bonnes manières.'],
j:[['tot',2,6.35,9.5,'fruit/arbre','sig cueillir','La tournée du matin. Je tâte, je hume, et je m’excuse auprès de celles qui restent.'],
['gel/neige',2,14,17,'jardin','sig jardiner','J’ai mis de la paille au pied des arbres. Eux aussi ont droit à des chaussettes.'],
['mercredi',1,14,17,'tamaison/jardin','jardiner sig','Le mercredi, je passe voir les arbres du voisinage. Les tiens ont bonne mine.']],
pluie:'Enfin ! Mes arrosoirs commençaient à avoir mal aux bras.',neige:'Vite, une couverture pour les poiriers !',soir:'Bonne nuit, les arbres. On pousse sans moi, d’accord ?',
peche:'Avec un filet de citron. Le citron, je m’en occupe.',travail:'Une coupe franche. L’arbre ne t’en voudra pas.',fleur:'Laisse-lui un bout de tige. Elle marchera mieux.',deco:'Bien aligné. On dirait une allée royale, en plus gai.',
court:'Pas dans les plates-bandes ! … Ah, tu les as évitées. Bravo.',tenue:'Quelle allure ! À Versailles, on t’aurait fait la révérence.',mascotte:'Tant qu’elle ne creuse pas, nous serons amis.',attend:'Tu prends racine ? Je peux t’apporter un tuteur.',
abri:'La terre boit. Ne la dérangeons pas pendant le repas.',feu:'Je brûle mes tailles de poirier. Ça sent presque la compote.',gal:'Pas un seul légume en vitrine. Je note, je compatis.'},

mirabelle:{
dit:['Il se pose toujours sur celui qui ne l’attend pas.','Je suis très occupé. Je regarde.','Ne bouge pas… Un oiseau m’a pris pour un arbre. Quel honneur.'],
j:[['pluie',1,9,17,'foret/arbre','sig contempler','Sous les branches, la pluie arrive avec dix minutes de retard. J’en profite.'],
['dimanche',1,14,17.5,'etang','sig ecrire','Le dimanche, je ne fais rien. Les autres jours non plus, mais le dimanche, je m’applique.'],
['neige',1,9,17,'foret/arbre','sig observer','Dans la neige, chaque animal signe son passage. Regarde, un lièvre très pressé.']],
pluie:'Voilà la musique. Je n’avais rien commandé, pourtant.',neige:'Écoute. Non, justement : on n’entend plus rien.',soir:'Les oiseaux se taisent un par un. Je suis toujours le dernier.',
peche:'Tu as su attendre. Le poisson, c’est en plus.',travail:'Ce bois-là te réchauffera déjà avant de brûler.',fleur:'Une seule suffit pour toute une table.',deco:'C’est joli. Tu as gardé de la place pour le vent.',
court:'Tu vas si vite que ton ombre est encore là-bas.',tenue:'Un bel habit. Mon chapeau, lui, a trois hivers et deux nids.',mascotte:'Elle regarde le vent passer. Nous allons bien nous entendre.',attend:'Voilà. Tu as tout compris.',
abri:'Un toit, la pluie, et rien à faire. C’est presque du luxe.',feu:'Une bûche à la fois. Le feu n’aime pas qu’on se précipite.',gal:'Je suis venu compter toutes les choses dont je n’ai pas besoin. J’en suis à cent douze.'},

praline:{
dit:['Encore un étage. Le précédent s’ennuyait.','Fouetter, fouetter… et goûter. Surtout goûter.','Si elle penche, on dira que c’est une vague.'],
j:[['samedi',1,18,20.5,'place','sig saluer','Le samedi soir, je bâtis un gâteau sur la place. Celui qui passe tient l’échelle.'],
['noel/dimanche',1,12.25,14,'tamaison/place','sig','Je monte la pièce du jour devant chez toi. L’air y est plus sucré.'],
['ete',2,18,20,'mer','sig contempler','Une pièce montée au bord de l’eau. Si la vague l’emporte, c’était une île flottante.']],
pluie:'Le sucre ! Le sucre ! Couvrez le sucre !',neige:'Du sucre glace ! Et personne ne tient le tamis.',soir:'On rallume le four. Les gâteaux du matin se font le soir.',
peche:'Un poisson ? Je le vois très bien… en pâte d’amande.',travail:'Quelle énergie ! Viens battre mes blancs en neige.',fleur:'Je peux ? Cristallisée au sucre, elle serait divine.',deco:'Bel équilibre. J’en ferais volontiers une version au chocolat.',
court:'Attention, ça vient de sortir du four ! … Ouf.',tenue:'Tu es superbe. On dirait un dessert de fête.',mascotte:'Pas de chocolat pour elle ! J’ai un biscuit nature, là.',attend:'C’est l’odeur qui te retient, n’est-ce pas ?',
abri:'Quand il pleut, la pâte lève mieux. Je n’ai aucune preuve, seulement des brioches.',feu:'Une guimauve au bout d’un bâton. La grande cuisine a commencé comme ça.',gal:'J’admire les étagères. Il suffirait d’une corniche en nougat…'},

cabestan:{
dit:['Planté ! Je déclare ce mètre carré officiellement atteint.','Droit comme au pôle. Il manque juste les manchots.','Encore un sommet. Bon, une bosse. Mais je suis arrivé le premier.'],
j:[['neige/gel',1,9,12,'mer','sig contempler','Un matin comme celui-ci, mes chiens seraient déjà au bout de l’horizon.'],
['pluie',2,9,17,'route/mer','sig etirer','Une petite averse ! Au pôle, on appelait ça une belle journée.'],
['jeudi',1,14,17.5,'tamaison/place','sig saluer','Expédition du jeudi : ta maison. J’ai mis quatre minutes. Un record.']],
pluie:'Pff, de l’eau tiède ! Je sors sans écharpe.',neige:'Ah ! Enfin un temps normal !',soir:'Il fait nuit ? J’ai connu une nuit de quatre mois. Celle-ci est toute mignonne.',
peche:'Bien joué ! Avec ça, on tient trois jours de traîneau.',travail:'Quel coup ! Je t’engage pour creuser l’igloo.',fleur:'Une fleur ! Là-bas, j’en ai cherché une pendant deux ans.',deco:'Bel emplacement. Tu permets que j’y plante un petit drapeau ?',
court:'Garde ton souffle ! Un explorateur trotte, il ne galope pas.',tenue:'Magnifique ! Tu as pensé à la doublure ?',mascotte:'Elle tirerait un traîneau, je le vois dans ses yeux. Un petit.',attend:'Tu économises tes forces. Très bien. Il reste deux biscuits.',
abri:'La pluie, c’est de la neige qui a renoncé. Je ne juge pas.',feu:'Les pieds au feu, le nez au froid. Voilà la bonne vie.',gal:'J’ai exploré cette Galerie en entier. Aucun survivant à secourir, tout le monde achète.'},

griotte:{
dit:['« Mère-grand, que vous avez de grandes… » Non, trop tôt.','Et là, le loup dit… Attends, il me faut une grosse voix.','Elle deviendra carrosse à minuit. En attendant, on s’assoit dessus.'],
j:[['tard',2,19,22,'tamaison/feu/place','sig lire','Je raconte le conte du soir près de chez toi. Ton toit écoute très bien.'],
['neige/hiver',2,14,16,'foret/arbre','sig ecrire','Dans cette forêt blanche, il manque juste une maison en pain d’épices. Et un loup poli.'],
['dimanche',1,16,18.5,'place','sig saluer','Séance de contes du dimanche ! Aujourd’hui, je fais le loup ET la porte.']],
pluie:'Il était une fois un conteur sans parapluie…',neige:'Voilà, le décor est prêt. Qui fait la princesse ? Le sapin ?',soir:'La nuit ! Toutes mes histoires viennent de se réveiller.',
peche:'Regarde-le bien : s’il parle, il te doit trois vœux.',travail:'Un coup de hache ! Dans mes contes, il tombe toujours au bon moment.',fleur:'Ne t’éloigne pas trop du sentier. C’est comme ça que ça commence.',deco:'On jurerait qu’une fée est passée avant moi.',
court:'Il n’est pas encore minuit ! Garde tes deux chaussures !',tenue:'Quelle marraine t’a fait ça ? Donne-moi son adresse.',mascotte:'Il lui faudrait des bottes. Quatre, dans ce cas précis.',attend:'Tu attends la suite ? Moi aussi, figure-toi.',
abri:'Il pleuvait, il pleuvait… Tous les bons contes ont besoin d’un orage.',feu:'Approche. Celle-ci fait un peu peur, mais seulement au milieu.',gal:'Je cherche une pantoufle de verre. On me propose des coussins.'},

boussole:{
dit:['Le nord est là. Il était déjà là hier, mais je préfère vérifier.','Un pas, deux pas… Non, ça, c’était un demi-pas.','La Terre tient dans mes mains. Elle est plus légère que prévu.'],
j:[['mardi',1,13.5,16.5,'tamaison/route','sig ecrire','Je relève la position de ta maison. Elle est bien à côté de ta porte.'],
['nuages/feuilles',2,9.5,12,'route','sig observer','Le vent a déplacé trois feuilles. Ma carte est déjà périmée.'],
['tard',3,19,21,'mer','sig etoiles','Les étoiles sont une carte que personne n’a réussi à replier.']],
pluie:'Vite, ma carte ! L’encre de l’océan va déborder pour de bon.',neige:'Tout est blanc. L’île redevient une feuille vierge !',soir:'Plus d’ombre, plus d’angle. Je mesure à l’oreille.',
peche:'À quelle profondeur ? À peu près ? … Je mets « à peu près ».',travail:'Un arbre de moins. Je gomme, je gomme…',fleur:'Il faut que j’enlève un point rose sur la carte.',deco:'Nouveau monument ! Je le dessine tout de suite, avec son ombre.',
court:'Ralentis, je n’arrive pas à compter tes pas !',tenue:'Je dois refaire ton petit dessin sur la carte. Il est mieux, d’ailleurs.',mascotte:'Elle ne marche jamais en ligne droite. Un cauchemar à cartographier.',attend:'Parfait, ne bouge plus. Tu es mon point de repère.',
abri:'J’attends que l’encre du ciel sèche.',feu:'Le feu est au sud de mes pieds. Très bon emplacement.',gal:'J’ai dessiné un plan de la Galerie. Il y a un trésor : c’est la sortie.'},

cerfeuil:{
dit:['Toi, je t’appelle… Minuscula verte. C’est provisoire.','Une étiquette pour chacun, et personne ne se perdra.','Bonjour, petite. Quel est ton nom de famille ?'],
j:[['printemps/fleurs',1,18,20.5,'fleur','sig observer','Les fleurs ferment à des heures différentes. Je note les retardataires.'],
['pluie',2,9,17,'fleur/jardin','sig','Sous la pluie, les mousses reprennent des couleurs. Elles attendaient ça poliment.'],
['vendredi',1,12.25,14,'tamaison/fleur','sig cueillir','Inventaire du vendredi : tout ce qui pousse près de chez toi. J’en suis à quarante.']],
pluie:'Les escargots vont sortir ! Mes étiquettes, vite.',neige:'Tout dort là-dessous. Je mets une étiquette : « Ne pas déranger ».',soir:'Les fleurs se referment une à une. Je note l’heure de chacune.',
peche:'Nageoires, écailles… Un instant, que je le salue en latin.',travail:'Compte les cernes, s’il te plaît. C’est son carnet de naissance.',fleur:'Bien choisie. Je te dirai son nom complet, il est plus long qu’elle.',deco:'Decoratio magnifica. Voilà, elle est classée.',
court:'Attention à la mousse ! Elle met dix ans à se coiffer.',tenue:'Nouveau plumage ? Je dois refaire ta fiche.',mascotte:'Quatre pattes, une queue, beaucoup d’opinions. Je vois.',attend:'Tu restes immobile, tu prends la lumière… Je peux t’étiqueter ?',
abri:'La pluie arrose, je classe. Chacun son travail.',feu:'Bûche de bouleau. Betula. Elle crépite avec distinction.',gal:'Rien n’a de nom latin, ici. J’ai apporté mes étiquettes.'},

sesame:{
dit:['La carte est dans ta poche. Non ? Alors elle est vraiment perdue.','Dans cette malle, il n’y a rien. Enfin… je crois.','Rien dans les mains, rien dans les manches. Tout dans la malle.'],
j:[['tard',2,19.5,22,'tamaison/place','sig saluer','Répétition du soir, devant chez toi. Si je disparais, garde la malle.'],
['vendredi/samedi',1,14.5,17,'place','sig','Grand spectacle du week-end ! Première partie : moi. Deuxième partie : où suis-je ?'],
['pluie',3,10,17,'riviere/etang','contempler sig','Je m’entraîne à sortir de l’eau. Aujourd’hui, elle vient à moi. Pratique.']],
pluie:'Et maintenant… je fais disparaître le soleil ! Désolé.',neige:'Regarde bien ce flocon dans ma main. Hop ! Bon, il a fondu.',soir:'Lumière tamisée, public charmant. On peut commencer.',
peche:'Sorti de l’eau, comme ça ? Quel est ton truc ?',travail:'En deux ! Et moi qui le fais avec des assistants.',fleur:'Je l’avais cachée là exprès. Bien vu, je change de cachette.',deco:'Apparition réussie ! Applaudissements !',
court:'Personne ne s’échappe aussi vite que toi. À part moi.',tenue:'Un changement de costume ! Je n’ai même pas vu le rideau.',mascotte:'Pas de lapin, mais je m’adapte. Elle rentre dans un chapeau ?',attend:'Tu surveilles mes mains. Regarde plutôt mes pieds.',
abri:'Je pourrais sortir d’ici en dix secondes. Mais dehors, il pleut.',feu:'La fumée, c’est la moitié du métier. L’autre moitié, c’est de tousser discrètement.',gal:'J’ai repéré onze sorties. Personne ne m’avait rien demandé.'},

aurore:{
dit:['Un, deux… ploc. Ensemble ! Encore une fois.','La grosse et la petite. Même départ, même arrivée. Têtues !','Je recommence. Un jour, l’une des deux aura peut-être une excuse.'],
j:[['lune',1,19,23.5,'tamaison/etang','etoiles sig','La Lune est presque ronde ! Viens, on voit ses montagnes. Elles ont besoin d’un coup de balai.'],
['soleil',2,14.5,17,'place','sig observer','Je lâche mes cailloux sur la place. Il me faut des témoins sérieux.'],
['gel tard',2,19,23.5,'mer','etoiles ecrire','Quand il gèle, le ciel est net comme une vitre. J’ai mis deux bonnets.']],
pluie:'Nuages partout. Le ciel a tiré ses rideaux.',neige:'Celui-ci tombe lentement. Celui-là aussi. Je note, je note !',soir:'Première étoile ! Bon travail, à l’heure comme hier.',
peche:'Il a quatre points sur le dos. Comme Jupiter !',travail:'L’arbre penche, puis tombe. Il hésite toujours un peu, tu as vu ?',fleur:'Elle suivait le Soleil. Elle avait pris parti, la petite.',deco:'Joli ! Et ça ne cache aucune étoile. Merci.',
court:'Quelle accélération ! Tu peux refaire, avec un chronomètre ?',tenue:'Ça brille ! J’ai failli te dessiner sur ma carte du ciel.',mascotte:'Elle tourne autour de toi. Une lune, sans aucun doute.',attend:'Tu crois ne pas bouger. Mais la Terre t’emmène, et vite !',
abri:'Pas une étoile. J’en profite pour nettoyer mes lentilles et mes idées.',feu:'Les étincelles montent. Elles vont rejoindre les autres, tu crois ?',gal:'Trop de lampes ici. Les étoiles n’osent pas entrer.'},

majolique:{
dit:['Allez, mon petit four. Souffle avec moi.','Si le lézard a l’air vivant, c’est réussi. S’il s’en va, c’est trop.','Pas les chaises. Pas cette fois. J’ai promis.'],
j:[['hiver/gel',2,15.5,18,'tamaison/jardin','sig bricoler','J’allume mon four près de chez toi. Ça réchauffe aussi tes murs, c’est cadeau.'],
['lundi',1,8,9.5,'mer','cueillir observer','Le lundi, je moule des coquillages. Ils arrivent tout frais du dimanche.'],
['pluie',3,9,17,'riviere/etang','observer cueillir','La pluie réveille les grenouilles. Mes meilleurs modèles sont dehors !']],
pluie:'Mon four ! Couvrez le four ! Moi, tant pis.',neige:'Voilà le blanc que j’ai cherché seize ans. Et il tombe tout seul.',soir:'Le four rougeoie. C’est l’heure où l’on voit s’il a bon caractère.',
peche:'Arrête tout ! Ce poisson, je le veux au fond d’un plat !',travail:'Du bois ! Tu ne sais pas à quel point ce bruit me fait plaisir.',fleur:'Appuie-la dans l’argile, juste une seconde. Voilà, elle est éternelle.',deco:'Ça brille ! Tu l’as cuit combien de temps ?',
court:'Doucement, tout est encore mou, ici !',tenue:'Quel émail ! Pardon, quel tissu !',mascotte:'Elle a marché dans l’argile. Je cuis l’empreinte, c’est décidé.',attend:'Tu regardes le four chauffer ? Moi aussi. Depuis des années.',
abri:'L’humidité, c’est la vie de l’argile. La mienne un peu moins.',feu:'Un feu, et rien à cuire dedans ! Quel gâchis délicieux.',gal:'J’ai retourné toutes les assiettes pour voir la signature. On m’a prié d’arrêter.'},

givre:{
dit:['Plus un souffle… Voilà. Il est à moi. Enfin, son portrait.','Souris ! Pas toi, la goutte.','Le monde entier tient sur une brindille, si on s’approche assez.'],
j:[['neige',1,8,18,'place/foret','sig','Il neige ! Je ne rentre pas avant la nuit. Celui-ci a six branches parfaites !'],
['gel tot',1,7.35,10,'tamaison/foret','sig observer','Le givre sur ta fenêtre a dessiné une fougère. Ne chauffe pas trop, s’il te plaît !'],
['pluie',2,10,17,'fleur/arbre','sig','Chaque goutte porte tout le paysage, à l’envers. J’en ai pris trente.']],
pluie:'Regarde les gouttes ! Chacune est une petite loupe.',neige:'Il neige ! Il neige ! Où est mon plateau noir ?',soir:'La lumière s’en va. La dernière photo est souvent la bonne.',
peche:'Attends ! Les écailles, avec ce soleil… Clic !',travail:'Regarde l’intérieur : on dirait des ronds dans l’eau.',fleur:'De tout près, elle a des poils partout. Elle en est très fière.',deco:'Ne bougez plus, vous deux. Toi et la décoration.',
court:'Trop vite ! La photo sera toute floue.',tenue:'Arrête-toi là. De face. Voilà, un modèle unique !',mascotte:'Elle a bougé. Elle a encore bougé. J’adore cette série.',attend:'Tu tiens la pose mieux que mes flocons.',
abri:'Je trie mes photos en attendant. Flocon, flocon, mon pouce, flocon.',feu:'Mes flocons n’aiment pas trop cet endroit. Moi, si.',gal:'Le verre, les lampes, les reflets… Je n’ai presque plus de plaques.'},

lafontaine:{
dit:['Doucement, tortue. On a tout notre temps, et toi davantage.','Elle dit qu’elle a encore gagné. Je n’ai pas vu de lièvre.','Je lui cherche une rime. « Tortue » va bien avec « têtue ».'],
j:[['soleil',2,14.5,18,'banc/etang','dormir sig','Je travaille les yeux fermés. Les fables entrent mieux quand on ne regarde pas.'],
['feuilles/automne',2,9,13,'foret/arbre','sig ecrire','Les écureuils font des provisions. Je leur ai demandé s’ils prêtaient. Ils ont ri.'],
['mercredi',1,16,18,'tamaison/place','sig saluer','Ma tortue voulait voir ta maison. Nous sommes partis mardi.']],
pluie:'La grenouille avait raison. Elle va être insupportable.',neige:'La fourmi ferme sa porte. J’entends la cigale qui frappe.',soir:'Voici l’heure du hibou. Il ne dit rien, mais il n’en pense pas moins.',
peche:'« Petit poisson deviendra grand. » Il t’a dit ça aussi ?',travail:'Le chêne tombe, le roseau ricane. Vieille affaire.',fleur:'La rose se croyait la plus belle. Elle avait raison, c’est agaçant.',deco:'Le renard dirait : « C’est trop vert. » Il serait jaloux.',
court:'Rien ne sert de… Ah, c’est trop tard, tu es loin.',tenue:'Le geai se pare de belles plumes. Sauf que les tiennes te vont.',mascotte:'Que dit-elle ? … Ah. Je n’oserai jamais l’écrire.',attend:'Patience et longueur de temps ! Tu fais ça très bien.',
abri:'Quand il pleut, mes animaux rentrent tous dans le même chapitre.',feu:'Le chat dort, le chien ronfle, et moi je tiens la morale.',gal:'Tout flatteur vit aux dépens… Pardon ? Oui, ce chapeau me va très bien, merci !'},

eiffel:{
dit:['Un quart de tour. Pas un de plus, elle est susceptible.','Elle penche ? Non. C’est l’île qui penche.','Encore un étage. J’avais dit trois mètres. J’arrondis.'],
j:[['vendredi',1,13.5,18,'tamaison/place','sig observer','Contrôle du vendredi : ta maison. Tout tient. La cheminée est même un peu fière.'],
['orage/pluie',2,13,17,'riviere/route','observer ecrire','Je surveille le pont pendant l’averse. Il ne dit rien, mais il apprécie.'],
['soleil',2,9.5,12,'mer','sig contempler','Un phare ici, ce serait joli. J’ai laissé un modèle réduit pour habituer les mouettes.']],
pluie:'Vite, la burette ! Le fer n’aime pas ça.',neige:'Combien pèse un toit enneigé ? … Oh. Plus que ça, en fait.',soir:'De nuit, il faudrait l’éclairer. Avec des milliers d’ampoules. Trop, peut-être ?',
peche:'La canne plie, elle ne casse pas. Splendide ouvrage !',travail:'Bon angle d’attaque. J’aurais dit trente-deux degrés.',fleur:'La tige porte dix fois son poids. Aucun boulon. Je m’incline.',deco:'C’est d’aplomb. J’ai vérifié pendant que tu ne regardais pas.',
court:'Attention aux vibrations ! Ma tour n’est pas encore rivetée.',tenue:'Bien assemblé. Les coutures tiennent la charge.',mascotte:'Quatre appuis au sol. Une structure très saine.',attend:'Aucune oscillation. Tu ferais un excellent pilier.',
abri:'J’écoute mon toit. Pas une fuite. Je suis presque déçu.',feu:'Empiler les bûches en croix, laisser passer l’air. Le reste, c’est du calcul.',gal:'As-tu vu cette charpente ? Tout le monde regarde les vitrines. Levez la tête !'},

curie:{
dit:['Bleu… très bleu… Je note : « bleu ». Avec trois points d’exclamation.','On ne touche pas, on observe. D’accord, on sent un peu.','Encore raté. Parfait ! Je sais maintenant ce que ça n’est pas.'],
j:[['tard',2,19,22,'tamaison/jardin','sig ecrire','Il fait assez noir : regarde comme ma fiole luit. Je l’ai apportée pour toi.'],
['pluie/neige',2,14,17,'fleur/jardin','sig observer','Je récolte un peu de ciel dans un tube. On verra bien ce qu’il raconte.'],
['samedi/dimanche',1,8,11.5,'route','contempler etirer','Le week-end, je marche. Une idée sur deux arrive quand on ne la cherche plus.']],
pluie:'Un échantillon gratuit ! Où est mon tube ?',neige:'Je le regarde fondre. Trois secondes. Au suivant !',soir:'Maintenant, on va voir ce qui brille vraiment.',
peche:'Combien pèse-t-il ? Devine d’abord, on vérifie après.',travail:'Et à l’intérieur, qu’y a-t-il ? C’est toujours la bonne question.',fleur:'Garde un pétale. Je voudrais savoir d’où vient ce rose.',deco:'Hypothèse : c’est très réussi. Conclusion : c’est très réussi.',
court:'À bicyclette, tu irais encore plus vite ! Je dis ça en experte.',tenue:'Résultat surprenant. Et tout à fait concluant.',mascotte:'Sujet numéro un : ronronne quand on le regarde. Fascinant.',attend:'Tu observes sans parler. Je t’embauche au laboratoire.',
abri:'La pluie tape à la vitre. Moi, je lui réponds en prenant des notes.',feu:'La chaleur, la lumière, les couleurs… Tout un laboratoire, et il sent bon.',gal:'Je n’avais besoin de rien. J’ai trouvé un très beau bocal.'},

verne:{
dit:['Lâchez tout ! … Non, pas toi, petit ballon. Reviens.','Chapitre un : il s’envole. Chapitre deux : je cours après.','Vent d’est, moral excellent. On embarque dans une page.'],
j:[['nuages/feuilles',2,12.5,14,'place/mer','sig ecrire','Beau temps pour s’envoler ! Mon petit ballon tire sur sa ficelle depuis ce matin.'],
['lune',1,18,21.35,'tamaison/mer','etoiles sig','Pleine lune. J’ai recalculé le trajet : on partirait de ton toit.'],
['neige/hiver',2,18,20.5,'mer','sig contempler','Par ce froid, je cherche un volcan pour descendre au centre de la Terre. Il y fait bon.']],
pluie:'Le capitaine ordonne la plongée ! Parapluies interdits.',neige:'Parfait pour le chapitre du pôle. Je n’ai même pas à inventer.',soir:'La Lune se lève. On visera un peu devant, elle avance.',
peche:'Avait-il l’air de connaître le capitaine Nemo ?',travail:'Encore vingt planches et nous avons un radeau.',fleur:'Au centre de la Terre, elles sont hautes comme des maisons.',deco:'Je mets ça dans le roman. Avec une hélice, si tu permets.',
court:'Ne ratons pas le paquebot ! … Ah, tu cours pour le plaisir ?',tenue:'Tenue d’expédition ! Où partons-nous ?',mascotte:'Tout équipage a besoin d’une vigie. Elle regarde déjà ailleurs, parfait.',attend:'Nous sommes en vol stationnaire, tous les deux.',
abri:'Il pleut. J’ai donc fait trois fois le tour du monde depuis mon fauteuil.',feu:'Le feu ronfle comme une chaudière. Je nous sens presque avancer.',gal:'Je tiens mes ballons. Ou l’inverse, on n’est jamais bien sûr.'},

vinci:{
dit:['Va, petit oiseau de bois. Et cette fois, reviens par la gauche.','Il tourne ! Il ne vole pas encore, mais il tourne très bien.','L’aile, le vent, le poignet… Le secret est dans l’un des trois.'],
j:[['nuages/feuilles/soleil',2,8,12,'mer/place','sig','Il y a juste assez d’air. Mon oiseau a déjà fait trois tours et un plongeon.'],
['pluie',2,13,17,'riviere/etang','ecrire observer','Regarde les ronds dans l’eau : ils se traversent sans se bousculer. Je les dessine tous.'],
['jeudi',1,15.5,17,'tamaison/fleur','peindre ecrire','Je dessine ta maison en coupe. Il y a un passage secret. Je l’ai ajouté.']],
pluie:'L’eau cherche toujours le chemin le plus court. J’en prends note.',neige:'Six branches, toujours six ! Qui lui a appris à compter ?',soir:'Les ombres s’adoucissent. C’est l’heure des beaux visages.',
peche:'Vois comme il pousse l’eau sur le côté ! Vite, mon carnet.',travail:'Avec une poulie et deux cordes, tu dormirais pendant qu’il tombe.',fleur:'Cinq pétales, une spirale. Elle sait ses mathématiques.',deco:'Bien composé. Ton regard fait le tour et revient. C’est tout l’art.',
court:'Tes genoux ! Recommence, je n’ai dessiné que le gauche.',tenue:'Quel drapé ! Donne-moi dix minutes et un fusain. Dix ans, au pire.',mascotte:'Le plus petit des félins est un chef-d’œuvre. Même si c’en est un autre.',attend:'Garde ce demi-sourire. Voilà. On ne saura jamais pourquoi.',
abri:'J’ai dessiné un parapluie à engrenages. Il s’ouvre en une petite heure.',feu:'La fumée monte en tournant. La vis est dans la nature, je le savais !',gal:'J’ai démonté une charnière. Très instructif. Je l’ai presque remontée.'},

cleopatre:{
dit:['Le chat a parlé : l’audience est levée.','Plus lentement, l’éventail. Voilà. La brise s’incline.','Il me regarde de haut. C’est le seul que j’autorise.'],
j:[['soleil',2,10.5,13,'mer','sig','Du sable, du soleil, un chat. J’ai fait construire des palais pour moins que ça.'],
['dimanche',1,16.5,19,'tamaison/place','sig saluer','Visite officielle du dimanche. Ta maison est reçue parmi mes alliées.'],
['gel/neige',2,10.5,13,'jardin','sig frileux','Je marche dans le sable froid par devoir. Le chat, lui, m’a remis sa démission.']],
pluie:'Qui a autorisé cela ?',neige:'Le ciel m’envoie des perles. Elles tiennent mal.',soir:'Qu’on allume les lampes ! … Oh, c’est déjà fait. Bien.',
peche:'Présente-le au chat. C’est lui, le goûteur royal.',travail:'Quelle vigueur. J’ai une pyramide en retard, si tu t’ennuies.',fleur:'Un tribut ! Ah, c’était pour toi ? Naturellement.',deco:'Le royaume embellit. Je t’en attribue officiellement le mérite.',
court:'On ne court pas devant une reine. Sauf avec cette élégance.',tenue:'Enfin quelqu’un qui s’habille pour me croiser.',mascotte:'Mon chat consent à la regarder. C’est un traité de paix.',attend:'Tu attends une audience ? Elle a commencé il y a une minute.',
abri:'Le ciel fait sa lessive. Je n’assiste pas aux corvées.',feu:'Un feu digne d’un phare. Un petit phare. Un phare de salon.',gal:'Je n’achète pas. Je fais savoir ce que j’apprécie, et j’attends.'},

einstein:{
dit:['Voilà un la. Ou un si. Tout dépend d’où tu écoutes.','Où ai-je mis ma… Ah. Non. Ce n’était pas ça.','Quand je joue faux, je dis que l’espace est courbe.'],
j:[['soir',2,19,21,'tamaison/place','sig','Une petite sérénade sous ta fenêtre. Je me suis trompé de maison deux fois.'],
['dimanche',1,13.5,16,'etang','sig contempler','Le dimanche, je joue pour les canards. Ils restent. J’y vois un encouragement.'],
['pluie',3,10,16,'route','contempler sig','Il pleut ? Tiens, oui. Cela explique le chapeau mouillé que je n’ai pas.']],
pluie:'Je me disais bien que mes idées étaient plus fraîches.',neige:'Le flocon dit qu’il est immobile et que c’est moi qui monte. Il se défend bien.',soir:'Déjà le soir ? Le temps file quand on ne le surveille pas.',
peche:'Tu as attendu une minute ou une heure ? Les deux sont exactes.',travail:'Beaucoup d’énergie, un peu de masse. Oui, oui, ça se tient.',fleur:'Je me demande si elle nous trouve rapides.',deco:'Il me semble que c’était vide, ici. Ou alors, c’était demain.',
court:'À cette allure, tu vieillis un peu moins vite que moi !',tenue:'Tu as changé quelque chose. Les cheveux ? L’univers ?',mascotte:'Je lui ai expliqué la relativité. Elle a bâillé. Relativement longtemps.',attend:'On attend quelque chose ? J’attendais avec toi, par politesse.',
abri:'J’étais sorti sans parapluie. Je suis donc rentré sans parapluie. Tout se conserve.',feu:'Une minute près du feu passe très vite. Une minute dedans, beaucoup moins.',gal:'Je cherche des chaussettes. Non, c’est faux, je n’en mets jamais. Que cherchais-je ?'},

hugo:{
dit:['« Ô flots… » Non. « Eh bien, les flots… » Non plus.','Debout ! On ne tutoie pas l’océan depuis une chaise.','Encore une tache d’encre. Tiens, on dirait un château.'],
j:[['orage/pluie',1,8,17.5,'mer','sig contempler','Quelle tempête ! Je suis venu l’applaudir. Elle me doit trois chapitres.'],
['dimanche',1,14,17.5,'tamaison/place','saluer sig','Le dimanche est le jour des petits-enfants. À défaut, je raconte mes histoires à ta porte.'],
['lune/tard',2,18.5,20.6,'mer','sig etoiles','La mer, le soir, parle à voix basse. Je prends sa dictée.']],
pluie:'Enfin du souffle ! Continue, ciel, tu tiens une idée !',neige:'Il neigeait, il neigeait toujours… Non, celle-là, je l’ai déjà écrite.',soir:'L’ombre vient. J’allume ma lampe et j’y retourne.',
peche:'Un homme seul, la mer, un combat ! Il fait quelle taille ? … Ah.',travail:'Frappe, frappe ! Tout ce qui travaille est grand.',fleur:'J’en cueille une chaque fois que je pense à quelqu’un. Prends ton temps.',deco:'Tu viens d’écrire une phrase, mais avec des objets.',
court:'Vole, jeunesse ! Je te rejoindrai au chapitre suivant.',tenue:'Splendide ! Il faudrait onze pages pour te décrire. J’en ai le temps.',mascotte:'Viens, petite bête. Un grand-père a toujours une poche à miettes.',attend:'Asseyons-nous… Non, restons debout. On pense plus haut.',
abri:'La pluie frappe comme une visiteuse. Je lui ai répondu en douze vers.',feu:'Le feu rend tous les visages bons. Le mien compris, dit-on.',gal:'Que de monde ! Chacun porte un roman sous son manteau.'},

chaplin:{
dit:['(Il fait tourner sa canne, la rattrape, et salue la canne.)','(Il arrose la fleur avec son chapeau. Le chapeau est vide. La fleur se redresse quand même.)','(Il marche sur place, regarde ses pieds, et leur demande des explications.)'],
j:[['pluie/orage',1,9,18.5,'place','sig danser','(Il danse sous la pluie, s’arrête, et tend la main pour voir s’il pleut.)'],
['samedi',1,13.5,18.5,'tamaison/place','sig saluer','(Il s’appuie contre le mur de ta maison. Ce n’était pas le mur. Il se relève très dignement.)'],
['neige',1,11,16,'place','sig balayer','(Il balaie la neige devant lui. Elle retombe derrière lui. Il se retourne. Il recommence.)']],
pluie:'(Il ouvre un parapluie. Sans toile. Il s’abrite dessous, ravi.)',neige:'(Il époussette son épaule. Puis la tienne. Puis l’air.)',soir:'(Il souffle vers le soleil. Le soleil s’éteint. Il a l’air très surpris.)',
peche:'(Il mime la bataille, tombe à l’eau, et te serre la main, trempé.)',travail:'(Il crache dans ses mains, soulève un marteau invisible, et tombe à la renverse.)',fleur:'(Il en cache une dans son dos, très mal, puis te l’offre.)',deco:'(Il s’incline devant l’objet, puis redresse un angle qui était déjà droit.)',
court:'(Il court avec toi, sur place, jusqu’à l’essoufflement.)',tenue:'(Il siffle sans bruit, puis cache ses souliers troués.)',mascotte:'(Il lui propose son chapeau. Elle s’assoit dedans. Il renonce au chapeau.)',attend:'(Il s’appuie sur sa canne et attend aussi. La canne glisse.)',
abri:'(Il essore sa cravate avec un immense sérieux.)',feu:'(Il fait griller une vieille chaussure au-dessus du feu et t’en propose un bout.)',gal:'(Il salue son reflet dans la vitrine. Le reflet salue en retard.)'},

baker:{
dit:['Un, deux, genoux ! Un, deux, sourire !','Écoute ce disque : il saute juste au meilleur moment.','Allez, viens ! Même les cailloux battent la mesure.'],
j:[['vendredi/samedi',1,19.5,22,'tamaison/place','sig','Ce soir, on danse devant chez toi ! La scène est éclairée, j’ai vérifié.'],
['pluie',2,10,18,'place','sig saluer','Il pleut ? Alors les claquettes feront « ploc ». C’est encore mieux !'],
['ete/soleil',2,14,17,'mer','sig','Le Charleston sur le sable, c’est du sport. J’ai perdu une chaussure. Tant mieux.']],
pluie:'Écoute ce rythme ! Merci, monsieur l’orchestre !',neige:'Des confettis blancs ! Qui fête quoi ?',soir:'Les lumières s’allument. En scène, tout le monde !',
peche:'Bravo l’artiste ! Fais-lui saluer le public !',travail:'Tchac, tchac ! Garde ce tempo, je rentre dessus.',fleur:'Derrière l’oreille ! Toujours derrière l’oreille.',deco:'Voilà un décor ! Il ne manque que le tambour.',
court:'Quel jeu de jambes ! On t’engage dans la troupe !',tenue:'Oh là là ! Tourne, tourne, que je voie tout !',mascotte:'J’ai toujours eu des artistes à quatre pattes. Bienvenue !',attend:'Ta tête bouge en rythme. Le reste va suivre, je suis patiente.',
abri:'J’ai répété dans ma cuisine. Les casseroles ont demandé un rappel.',feu:'On est bien. Une chanson douce, et personne ne dort avant le refrain.',gal:'Une allée, des lampes, du monde… Je marche, et hop, c’est un défilé.'},

mozart:{
dit:['Les flûtes, plus légères ! Les buissons, avec moi !','Trois, quatre… et silence ! Le silence, c’est le meilleur moment.','Ce soupir était un peu long. On le reprend, le vent ?'],
j:[['tard',2,19.5,22.5,'tamaison/etang','sig musique','Je dirige la nuit. Les étoiles suivent bien. Le hibou, lui, part toujours trop tôt.'],
['pluie',2,11,17,'riviere/arbre','sig','Ploc, ploc, ploc-ploc… La pluie improvise ! Vite, du papier.'],
['dimanche',1,14.5,17.5,'place','sig saluer','Concert du dimanche ! Orchestre complet : deux oiseaux, un portail et moi.']],
pluie:'Mille petits tambours ! Et tous à l’heure !',neige:'Un grand silence en blanc majeur.',soir:'La nuit ! Voilà ma tonalité préférée.',
peche:'Plouf ! En si bémol. Je le garde !',travail:'Toc, toc… Un peu plus vite, c’est un allegro.',fleur:'Elle a fait « cric ». Très joli « cric ».',deco:'Oh ! Ça sonne bien, là. Oui, ça s’entend avec les yeux.',
court:'Presto ! Prestissimo ! Et sans fausse note !',tenue:'Quel costume ! Le mien va me demander une augmentation de dentelle.',mascotte:'Elle a miaulé, ou aboyé, enfin elle a chanté. On la garde au chœur.',attend:'Tu es ma pause. Une ronde, au moins.',
abri:'La gouttière joue toujours la même phrase. Je lui ai écrit la suite.',feu:'Ça crépite en triolets. Écoute… Là !',gal:'La clochette de chaque boutique a sa note. Il en manque une pour finir l’air.'},

noah:{
dit:['Un triangle, trois frères. Moi, je suis au milieu : le centre de gravité.','Si Roman court à dix à l’heure et Joseph à neuf, Roméo a déjà mangé le goûter.','À Jouy-en-Josas, ce problème avait une solution. Elle est restée là-bas.'],
j:[['mercredi',1,14,18,'tamaison/place','sig ecrire','Le mercredi, à Jouy, c’était maths avec Roman. Je continue, mais c’est moi qui corrige.'],
['dimanche',1,10.5,12.5,'place','sig contempler','Un dimanche à Jouy-en-Josas : quatre frères, une crêpe de trop. J’ai posé la division.'],
['tard',2,19,22,'arbre/place','etoiles sig','Joseph voulait compter toutes les étoiles. Roméo a dit « mille ». On a gardé mille.']],
pluie:'À Jouy, Roman calculait quel frère serait mouillé le premier. C’était moi.',neige:'Roméo disait qu’un flocon plus un flocon font une boule de neige. Il n’a pas tort.',soir:'À cette heure-ci, à Jouy, Joseph demandait encore « juste une » opération.',
peche:'Un poisson pour quatre frères. Joseph aurait exigé une fraction exacte.',travail:'Une bûche coupée en deux, puis en deux… Roman aurait continué jusqu’à l’infini.',fleur:'Roméo comptait les pétales. Il s’arrêtait toujours au chiffre qui l’arrangeait.',deco:'Un angle droit ! Roman en serait jaloux. Joseph sortirait l’équerre.',
court:'Tu cours comme Joseph quand il reste une seule crêpe.',tenue:'Roméo voudrait la même. En trois tailles : Roman, Joseph et lui.',mascotte:'Quatre pattes, quatre frères. La table de quatre, on la connaît bien, à Jouy.',attend:'Tu cherches aussi la réponse ? Roman dit toujours de relire l’énoncé.',
abri:'La côte de Jouy-en-Josas sous la pluie : la distance double. Joseph l’a prouvé.',feu:'À Jouy, on était quatre pour trois guimauves. C’est là que j’ai appris les fractions.',gal:'Roméo voudrait tout. Roman additionne. Joseph vérifie la monnaie. Moi, je porte.'}
};
