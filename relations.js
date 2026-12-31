/* ===== Relations entre habitants : ce qu'ils se disent quand ils se croisent =====
   Que des textes ici : les règles (qui rejoint qui, quand, une seule fois…) sont dans index.html, section « Relations entre habitants ». Le jeu marche sans ce fichier.
   duos['a b'] = les scènes de deux habitants, dans l'ordre (id sans « h_ », ordre des deux noms libre mais à ne plus changer). Une scène :
     k  clé unique dans le duo, à ne JAMAIS renommer (elle est dans les sauvegardes)
     r  répliques en bulles, chacun son tour en commençant par a ; i:1 = b commence ; une réplique qui débute par « + » garde le même personnage
     a, b  ce que chacun en dit ensuite au joueur : une phrase, ou {t: phrase, c: [[ce que dit le joueur, réponse], …]} ; « | » sépare les bulles
     si conditions, les mêmes que dans dialogues.js (pluie, soir, hiver…)
     f:1 = brouille légère. q = celui qui fera le premier pas (0 = a, 1 = b) ; c = conseils du joueur : [conseil, réponse, première phrase de la réconciliation] ;
         p = première phrase si personne n'a donné de conseil ; r2 = suite de la réconciliation (l'autre répond) ; oa, ob = ce qu'ils en disent après
   fables[id] = [deux premiers vers, deux derniers, réaction, ce qu'il en dit au joueur] : La Fontaine en a une pour chacun.
   dit / rep = quand un duo n'a rien de nouveau : une remarque de l'un, une réponse de l'autre. Toute remarque doit aller avec toute réponse.
   Bulles courtes (95 signes au plus). Tout est inventé pour Bourg : ne rien présenter comme un fait historique. Charlie Chaplin mime, entre parenthèses. Ni reproche au joueur, ni accord masculin ou féminin pour lui.
   Noah n'est pas ici, exprès : il garde ses propres sujets. */
window.RELATIONS={
duos:{
/* ---------- les grands duos ---------- */
'aurore einstein':[
{k:'sol',r:['Albert ! Je lâche deux cailloux. Ils arrivent ensemble. Regarde !','Magnifique. Et si c’était le sol qui montait ?','Le sol ? Monter ? … Redis-moi ça lentement.','Lentement, vite… Tout cela dépend beaucoup de toi.'],
 a:'Einstein prétend que c’est peut-être le sol qui monte vers mes cailloux. J’ai posé la main par terre pour vérifier. Il ne bouge pas. Enfin, je crois.',b:'Galilée m’a montré ses cailloux. J’ai soupçonné le sol. Depuis, il marche avec beaucoup de précautions.'},
{k:'train',r:['Enferme-toi dans la cale d’un bateau. S’il glisse bien, impossible de savoir qu’il avance !','J’ai fait pareil avec un train.','C’est quoi, un train ?','Un bateau qui a peur de l’eau.'],
 a:{t:'Einstein m’a expliqué le train. C’est un bateau qui a peur de l’eau. Tu en as déjà pris un ?',c:[['Oui, souvent','Et tu n’as pas lâché un seul caillou dedans, pour voir ? Quel gâchis.'],['Pas ici','Alors on en construira un. Il fera le tour de l’étang, et personne ne saura s’il avance.']]},b:'J’ai dit à Galilée que je lui devais presque tout. Il a répondu « presque ? » et il a sorti un carnet.'},
{k:'pomme',f:1,i:1,r:['J’ai remis ta pendule à l’heure. Elle retardait.','Elle ne retardait pas ! J’étudiais son balancier !','La pomme, au bout du fil ? Je l’ai mangée.','C’était le balancier !','… Il était très bon.'],
 a:'Einstein a mangé mon balancier. Une pomme que j’observais depuis neuf jours. Elle avait enfin trouvé son rythme.',b:'Galilée ne me parle plus. J’ai mangé une pomme. Il se trouve qu’elle donnait l’heure.',q:1,
 c:[['Offre-lui une autre pomme','Du même poids, alors. Il va falloir toutes les peser. Voilà mon après-midi.','Galilée ? J’ai pesé quarante pommes. Celle-ci est la bonne.'],['Dis-lui simplement pardon','Tiens, c’est plus court que ma solution. J’en étais à la troisième équation.','Galilée, pardon pour la pomme. Tiens, une autre. Je n’y ai même pas goûté.']],
 p:'Galilée ? Je te rapporte une pomme. J’ai dîné avant, par prudence.',r2:['Voyons… Elle oscille. Oh, elle oscille très bien !','Alors, on est réconciliés ?','Depuis hier. Je comptais juste les secondes.'],
 oa:'Einstein et moi, c’est réparé. J’ai accroché la nouvelle pomme plus haut, avec une étiquette : « Ceci n’est pas un goûter. »',ob:'Galilée m’a pardonné. Il avait compté les secondes de notre dispute. Je lui ai demandé si elles lui avaient paru longues. Il a dit oui. J’ai pris des notes.'},
{k:'lumiere',r:['Dis, Albert. La lumière des étoiles… elle se fatigue, à force ?','Jamais. Elle garde toujours la même allure.','Celle que j’ai vue hier venait de loin, alors ?','Elle était en route depuis très longtemps. Pour finir dans ton œil.','… J’aurais dû ranger un peu.'],
 a:'Einstein dit que certaines lumières ont voyagé des siècles avant de m’arriver dans l’œil. Ce soir, je leur souhaiterai la bienvenue. À chacune.',b:'Galilée regardait le ciel avec un tube et deux bouts de verre. Moi, j’avais un bureau et un bon crayon. De nous deux, c’est lui qui a eu froid aux pieds.'},
{k:'chat',r:['J’ai refait l’expérience des cailloux, avec un chat.','Et alors ?','Il a refusé de participer. Il a poussé les cailloux lui-même.','Voilà le premier vrai scientifique de l’île.'],
 a:'Nous avons un nouvel assistant, Einstein et moi. Il a des moustaches et il fait tomber tout ce qu’on pose. Sa méthode est irréprochable.',b:'Avec Galilée, nous avons confié le laboratoire à un chat. Les résultats sont par terre. C’est exactement ce qu’on attendait.'}],
'lilas vinci':[
{k:'sourire',r:['Tu as mis combien de temps à peindre ce sourire ?','Des années. J’y pense encore.','Moi, si je mets plus de dix minutes, le soleil est parti.','Il fallait lui demander de poser.'],
 a:'Léonard retouche le même sourire depuis des années. Je lui ai dit que la lumière avait changé, depuis. Il a répondu : « Elle, non. »',b:'Monet peint plus vite que le soleil ne descend. Je n’avais jamais vu quelqu’un faire la course avec un astre. Et gagner parfois.'},
{k:'bleu',r:['Regarde ces ombres : elles sont mauves !','Mes montagnes, au loin, deviennent bleues. C’est l’air qui se glisse entre elles et nous.','Alors tu peignais l’air ?','Et toi, tu peins l’heure. Nous sommes de drôles de messieurs.'],
 a:{t:'Léonard et moi, on a cherché la couleur de l’air tout l’après-midi. Tu dirais quoi, toi ?',c:[['Bleu','C’est ce que dit Léonard. Vous êtes deux. Il va être insupportable.'],['Rose, le soir','Ah ! Ne bouge plus. Je vais chercher un témoin, et une toile.']]},b:'Monet dit que mes ombres sont trop brunes. J’ai regardé la mienne. Elle était mauve. J’ai soixante carnets à corriger.'},
{k:'moustache',f:1,i:1,r:['J’ai fini ton tableau de l’étang, pendant ta sieste.','Il était fini !','Il manquait les nervures des feuilles. J’en ai fait quatre cents.','C’était une impression, Léonard. Une IMPRESSION !'],
 a:'Léonard a « terminé » ma toile. On compte maintenant les pattes des moucherons. Je ne voulais pas les connaître à ce point.',b:'J’ai ajouté quatre cents nervures à l’étang de Monet, et il boude. Je croyais que c’était un oubli.',q:1,
 c:[['Laisse-le finir seul','Le plus dur, pour moi, ce n’est pas de finir. C’est de ne pas commencer.','Claude, je n’ai rien touché aujourd’hui. J’ai regardé ton étang de loin.'],['Offre-lui une toile vide','Vide ? Sans un seul petit croquis dans le coin ? … Tu es une personne exigeante.','Claude, voici une toile vide. Et j’ai regardé la tienne de loin. Sans crayon.']],
 p:'Claude, j’ai regardé ta toile de loin, en plissant les yeux. J’ai compris.',r2:['De loin ? Combien de pas ?','Douze. Au treizième, les nénuphars ont bougé.','… Viens. Au quinzième, on entend les grenouilles.'],
 oa:'Léonard a reculé de quinze pas, et il a enfin vu l’étang. Il est resté là une heure. Il n’avait même pas son carnet.',ob:'Monet m’a appris à ne pas finir. C’est très difficile. Je n’ai pas terminé ma phr…'},
{k:'echange',r:['On échange nos pinceaux, une matinée ?','D’accord. Le tien est tout ébouriffé.','Le tien n’a que trois poils !','Le deuxième est en trop. Je ne voulais pas le vexer.'],
 a:'J’ai peint avec le pinceau de Léonard. Trois poils. À midi, j’avais fini un pétale. Il était très ressemblant.',b:'Avec le pinceau de Monet, j’ai fait un pré entier en un seul geste. J’ai ri tout haut. Ne le répète pas à mes carnets.'}],
'verne galet':[
{k:'plan',r:['Jacques-Yves, j’ai une expédition pour nous deux. Vingt mille lieues.','En longueur ou en profondeur ?','En longueur, sous l’eau. J’ai déjà écrit la fin.','Alors j’emporte la caméra, pour vérifier.'],
 a:{t:'Cousteau et moi préparons une expédition sous l’étang. Il s’occupe de l’équipement, moi des dangers. Tu vois lequel, pour commencer ?',c:[['Un calmar géant','Dans un étang ? … Un calmar géant et très patient. J’achète !'],['Un canard vu d’en dessous','Quatre pages de terreur ! Deux palmes immenses fendent la surface… Merci, je cours écrire.']]},b:'Jules a écrit la fin de notre expédition avant le départ. Il paraît que je m’en sors. Lui, il hésite encore, pour le suspense.'},
{k:'equipage',i:1,r:['J’ai fait la liste du matériel : palmes, masques, saucisson.','J’ai la même, sans les palmes et sans les masques.','Et l’équipage ?','Toi, moi, et un crabe. Il est de mauvaise humeur, il fera un capitaine parfait.'],
 a:'Notre capitaine est un crabe. Il ne donne qu’un ordre : à gauche. Ou à droite. Jamais tout droit.',b:'Le crabe a accepté le poste de capitaine. Il m’a pincé en signe de contrat. J’ai déjà eu des armateurs plus durs.'},
{k:'recit',f:1,r:['Chapitre neuf : Cousteau, terrifié, appelle à l’aide.','Terrifié ? Par une loutre ?','Une loutre de douze mètres.','Jules, elle tenait dans ma main ! Elle a éternué !'],
 a:'Cousteau exige que je corrige la loutre. Un héros qui câline un monstre au chapitre neuf ! Mes lecteurs vont fermer le livre.',b:'Jules raconte partout qu’une loutre m’a terrorisé. J’ai des principes. Et la loutre aussi, elle est vexée.',q:0,
 c:[['Rends la loutre gentille','Un monstre gentil… Personne n’attend ça. Même moi, je ne l’attendais pas !','Jacques-Yves, j’ai réécrit la loutre. Elle te sauve la vie au chapitre dix.'],['Change le nom du héros','Je l’appellerai Jean-Yves Rousteau. On n’y verra que du feu.','Jacques-Yves, le héros s’appelle Rousteau, maintenant. Et la loutre est son amie.']],
 p:'Jacques-Yves, j’ai mesuré la loutre. Trente centimètres. J’ai corrigé.',r2:['Elle sera contente. Et le sous-marin ?','Il a une cuisine, maintenant. Pour ton saucisson.','Jules… C’est ton plus beau livre.'],
 oa:'Cousteau et moi sommes de nouveau associés. La loutre a demandé un pourcentage sur les ventes. En sardines.',ob:'Jules a corrigé son livre. J’ai lu le nouveau chapitre à la loutre. Elle s’est endormie à la deuxième page, et j’ai dit à Jules que c’était d’émotion.'},
{k:'depart',r:['C’est le grand jour. Tout le monde à bord de la baignoire !','Elle prend l’eau, Jules.','Un sous-marin sans eau, ça n’a aucun sens.','Combien de profondeur ?','Assis, vingt centimètres. Debout, quinze.'],
 a:'L’expédition est un succès ! Nous avons exploré le bord de l’étang, sur deux mètres. Cousteau a trouvé une botte. J’en ai fait un continent.',b:'On a coulé au bout de deux mètres. J’ai plongé pour récupérer le journal de bord de Jules. Il avait déjà noté : « Arrivée triomphale. »'}],
'cleopatre eiffel':[
{k:'commande',r:['Gustave. Il me faut un palais.','De quelle taille, Majesté ?','Visible depuis Alexandrie.','Nous sommes assez loin d’Alexandrie.','Alors il sera haut. C’est votre métier, je crois ?'],
 a:'J’ai commandé un palais à Gustave Eiffel. Il a sorti un mètre ruban, puis il est devenu tout pâle. J’en déduis qu’il est ému.',b:{t:'Cléopâtre veut un palais visible depuis l’Égypte. J’ai commencé les calculs. Il me manque un peu de fer. Toute la production mondiale, à peu près.',c:[['Propose plus petit','À une reine ? Tu lui diras, toi ? … Voilà. Personne ne veut lui dire.'],['Fais-le en bois','Un palais léger, démontable, avec de jolies croix partout… Laisse-moi, j’ai une idée.']]}},
{k:'maquette',i:1,r:['Voici la maquette de votre palais. Un dixième de la taille réelle.','Où sont les crocodiles ?','Ils ne figuraient pas dans la commande.','Un palais sans crocodiles, Gustave, c’est une gare.','… J’en ai fait de très belles, des gares.'],
 a:'Le palais de Gustave ressemble à une gare. Une jolie gare. J’ai demandé à quelle heure passait le premier trône.',b:'J’ai ajouté deux crocodiles en fer à la maquette. Leur mâchoire s’ouvre avec un ressort. Cléopâtre a dit « enfin ». C’est mon plus beau compliment de la semaine.'},
{k:'boulons',f:1,r:['Vos boulons se voient, Gustave.','C’est la structure, Majesté. Elle est honnête.','L’honnêteté se porte à l’intérieur. Couvrez-les d’or.','De l’or sur du fer puddlé ? Jamais !','Alors je reprends mes crocodiles.'],
 a:'Gustave refuse de dorer deux mille boulons. J’ai pourtant proposé de les choisir moi-même, un par un.',b:'Elle veut dorer mes boulons. Un boulon travaille, il ne se rend pas au bal ! J’ai posé ma clé anglaise, et j’ai quitté l’audience à reculons.',q:1,
 c:[['Dore un seul boulon','Un seul… Le dernier. Celui qu’on pose à la fin. C’est très élégant, ce que tu dis là.','Majesté, il y a deux mille boulons. Un seul est en or. Trouvez-le.'],['Fais des boulons en étoile','La norme ne prévoit rien contre l’étoile. J’ai vérifié mentalement, par deux fois.','Majesté, j’ai dessiné un boulon en forme d’étoile. Il tient mieux que les autres.']],
 p:'Majesté, j’ai poli mes boulons un par un. Au soleil, on jurerait de l’or.',r2:['… Montrez. Oh. Celui-ci me regarde.','C’est le vôtre. Il tient tout le reste.','Naturellement. Vous êtes pardonné, Gustave. Relevez-vous.','Je resserrais une vis, Majesté.'],
 oa:'Un seul boulon soutient tout le palais, et il porte mon nom. Voilà un architecte qui a compris la monarchie.',ob:'Cléopâtre vient saluer son boulon tous les matins. Elle lui demande s’il tient bon. Entre nous, il est purement décoratif.'},
{k:'inauguration',r:['Le palais est achevé, Gustave ?','Il mesure deux mètres dix, Majesté. On y entre à une personne.','Une seule ?','La reine.','… C’est exactement ce que je voulais.'],
 a:'J’ai reçu les clés de mon palais. Je m’y tiens debout, très droite. Il n’y a de place pour aucun ennemi. C’est le plus sûr que j’aie jamais eu.',b:'Deux mètres dix, une porte, une fenêtre tournée vers le sud. Elle y reste dix minutes chaque soir. Je crois que c’est mon ouvrage préféré. Ne le dis pas à la tour.'}],

/* ---------- sciences, voyages et machines ---------- */
'curie einstein':[
{k:'chapeau',r:['Albert, ton chapeau est dans mon laboratoire depuis lundi.','Je le cherchais ! Il était où ?','Sur ta tête, quand tu es entré.','Alors qu’est-ce que je porte, là ?','Mon saladier.'],
 a:'Einstein est reparti avec mon saladier sur la tête. Il a dit qu’il pensait mieux. J’ai noté l’observation, je ne l’ai pas encore reproduite.',b:'Marie m’a prêté un saladier remarquable. Les idées y tournent en rond, puis elles tombent au fond, toutes propres.'},
{k:'montagne',r:['On va marcher ? J’ai une idée coincée.','Moi aussi. La mienne est coincée depuis onze ans.','Alors on prendra le grand chemin.'],
 a:'Quand Einstein marche, il s’arrête net au milieu du chemin et il lève un doigt. J’ai appris à marcher un peu sur le côté.',b:{t:'Marie marche vite, et moi je pense lentement. À nous deux, nous avançons à une allure raisonnable. Tu viendrais, la prochaine fois ?',c:[['Avec plaisir','Prends des biscuits. L’univers s’explique beaucoup mieux avec des biscuits.'],['Vous parlez de quoi ?','De la structure de la matière. Et de ses genoux à elle, et des miens. Surtout des genoux.']]}}],
'mozart einstein':[
{k:'violon',r:['Albert, tu joues ma sonate !','Tu la reconnais ?','Presque. Tu as mis des silences là où j’avais mis des notes.','Je cherchais la page.'],
 a:'Einstein joue ma musique avec énormément de cœur et environ la moitié des notes. L’autre moitié, il la hoche.',b:'J’ai joué du Mozart devant Mozart. C’est comme expliquer la gravité à une pomme. Elle est polie, mais elle sait déjà.'},
{k:'mesure',f:1,r:['Un, deux, trois, quatre… Tu es en retard !','Le temps n’est pas le même pour tout le monde.','En musique, SI !','Je pourrais te le démontrer.','Et moi, je pourrais te confisquer l’archet.'],
 a:'Monsieur Einstein arrive au dernier accord quand le public a déjà son manteau. Et il dit que c’est moi qui vais trop vite !',b:'Mozart m’a confisqué mon archet. J’ai tenté de jouer avec une baguette de pain. Le son était croustillant.',q:0,
 c:[['Rends-lui l’archet','Bon. Mais je garde la baguette de pain. En otage.','Albert, voilà ton archet. À la dernière note, maintenant, je t’attendrai.'],['Écris-lui un morceau lent','Un morceau où il ne peut pas être en retard… Avec une dernière note qui l’attend. Oh ! OH !','Albert ! J’ai écrit un morceau très lent. Et à la fin, je t’attends.']],
 p:'Albert, j’ai écrit un duo. À la fin, je t’attends. C’est marqué sur la partition.',r2:['Combien de temps m’attends-tu ?','Autant qu’il faut. J’ai dessiné un petit soleil au-dessus de la note.','Alors j’arriverai pile à l’heure du soleil.'],
 oa:'Notre duo dure quatre minutes. Avec Einstein, sept. Dans les trois minutes de trop, on entend les oiseaux. C’est le meilleur passage.',ob:'Mozart m’attend, maintenant, sur la dernière note. Il tape du pied, mais très doucement. C’est de l’amitié, mesurée à trois temps.'}],
'aurore verne':[
{k:'canon',r:['Jules, tu veux envoyer des gens sur la Lune… avec un canon ?','Un très gros canon. Avec des coussins.','Moi, j’y suis allé avec deux lentilles.','Et l’accueil ?','Beaucoup de trous, personne pour ouvrir.'],
 a:'Verne m’a demandé si la Lune avait une porte d’entrée. J’ai regardé toute la nuit. Je penche pour la face de derrière.',b:'Galilée connaît chaque montagne de la Lune. Je lui ai demandé où l’on pouvait y déjeuner. Il m’a montré un cratère avec vue.'},
{k:'lune4',si:'soir',r:['Jupiter a quatre lunes, bien visibles. Tu en veux une pour ton livre ?','Je prends la plus petite. Elle est plus facile à meubler.','Tu y mettrais qui ?','Un savant italien qui parle tout seul.','… Il aura une chaise, au moins ?'],
 a:'Je suis le héros du prochain Verne. J’habite une lune, avec une chaise. J’ai négocié la chaise.',b:'Galilée relit mes chapitres. Il corrige l’astronomie, et il réclame à chaque page une deuxième chaise, « pour les visites ».'}],
'aurore brume':[
{k:'veille',si:'soir',r:['Florence ! Éteins ta lampe, je perds Saturne !','Si je l’éteins, je perds mes patients.','Trente secondes ?','Vingt. Et tu mets une écharpe.'],
 a:'Florence m’a accordé vingt secondes de noir complet. Et une écharpe, un bonnet, une tisane. J’ai observé Saturne à travers la vapeur.',b:'Galilée passe ses nuits la tête en l’air et le cou à l’air. Je lui ai tricoté une écharpe. Il l’a mise autour de sa lunette.'},
{k:'carte',i:1,r:['Je note les nuits où tout le monde dort bien.','Je note les nuits où le ciel est clair.','Comparons… Ce sont les mêmes !','Alors, quand je suis content, le bourg ronfle ?','C’est ce que dit mon graphique.'],
 a:'Florence a mis mes étoiles et ses dormeurs sur un même dessin. On dirait une fleur. Je suis le pétale du haut.',b:{t:'D’après mes relevés, on dort mieux quand le ciel est clair. Et toi, tu dors bien, en ce moment ?',c:[['Comme une pierre','Parfait. Je te mets dans le grand pétale, avec Galilée et les hérissons.'],['Bof','Une tisane, une fenêtre entrouverte, et personne ne parle de Saturne après minuit. Ordre de l’infirmière.']]}}],
'aurore boussole':[
{k:'rond',r:['La Terre tourne, Gerardus.','Je sais. C’est très pénible, pour dessiner.','Tu ne protestes pas ?','Je demande juste qu’elle prévienne avant.'],
 a:'Enfin quelqu’un que ça ne fâche pas, que la Terre tourne ! Mercator tient seulement son encrier à deux mains.',b:'Galilée affirme que la Terre tourne. Je m’en doutais : ma règle n’est jamais là où je l’ai posée.'},
{k:'ciel',i:1,r:['J’ai commencé la carte du ciel. Où est le nord ?','Là-haut, vers cette étoile.','Et la sortie ?','Il n’y en a pas.','C’est la première carte où je ne peux perdre personne.'],
 a:'Mercator dessine mes étoiles. Il a tracé des sentiers entre elles, « pour ceux qui voudraient y aller à pied ».',b:'Le ciel de Galilée est immense et parfaitement mal rangé. J’ai laissé une grande marge, au cas où il en trouverait encore.'}],
'boussole cabestan':[
{k:'pole',r:['Roald, sur ma carte, le pôle est étiré à l’infini.','Je confirme. À pied, c’est l’impression que ça donne.','Tu m’en veux ?','Un peu. Mes orteils, surtout.'],
 a:'Amundsen a vraiment marché là où je n’ai mis que du blanc. Je lui ai demandé ce qu’il y avait. « Du blanc. » J’avais donc raison.',b:'La carte de Mercator est belle, mais elle ne dit rien du vent. J’ai soufflé dessus pour la compléter.'},
{k:'raccourci',f:1,i:1,r:['Je t’ai suivi trois heures, avec ta carte. On a fait le tour du puits.','La carte est juste. C’est le puits qui est rond.','Au pôle, je me serais trompé moins longtemps !','Au pôle, il n’y a qu’une direction !'],
 a:'Amundsen a dit que ma carte tournait en rond. Devant témoins ! Il y avait un merle.',b:'Trois heures autour d’un puits. J’ai mangé mes provisions de secours. Je ne suis pas en colère, je suis prudent.',q:0,
 c:[['Refaites la route à deux','Lui devant, moi derrière avec la plume ? Il va falloir que j’apprenne à écrire en marchant.','Roald, refaisons la carte ensemble. Toi tu marches, moi je dessine.'],['Ajoute une flèche','Une seule flèche. « Par là. » Trente ans de métier pour en arriver là. C’est très beau.','Roald, j’ai ajouté une flèche. Une grande. Elle évite le puits.']],
 p:'Roald, j’ai corrigé la carte. Le puits est rond, et moi aussi, un peu.',r2:['Hum. On la teste tout de suite ?','J’ai pris des chaussettes de rechange.','Alors là… Là, tu parles comme un explorateur.'],
 oa:'On a retraversé l’île, Amundsen et moi. Pas un seul puits. Il a planté un petit drapeau à l’arrivée. C’était devant ma porte.',ob:'Mercator a marché six kilomètres sans se plaindre, et il les a tous dessinés. Ses chaussettes méritent une médaille.'}],
'boussole galet':[
{k:'fond',r:['Jacques-Yves, qu’y a-t-il sous ce bleu ?','Des montagnes, des forêts, des villes entières de poissons.','J’ai mis « mer ». Trois lettres.','Tu vas manquer d’encre, mon vieux.'],
 a:'Cousteau m’a appris que mes grandes taches bleues étaient pleines. Quatre cents ans que je les colorie sans me douter de rien.',b:'Mercator veut cartographier le fond de l’eau. Il a trempé une feuille. Elle a coulé, et il a dit : « Très bon début. »'},
{k:'adresse',i:1,r:['Un bernard-l’hermite a déménagé trois fois cette semaine.','TROIS ? J’avais noté son adresse !','Il a pris plus grand, avec vue.','Dis-lui de laisser un mot à la poste, la prochaine fois !'],
 a:'J’ai une carte à jour des logements de crabes. Elle est fausse depuis ce matin. C’est un métier ingrat.',b:'Mercator court derrière un bernard-l’hermite avec une gomme. Je filme. C’est le meilleur documentaire de ma carrière.'}],
'cabestan givre':[
{k:'flocon',r:['Wilson, tu en as photographié combien, de ces flocons ?','Plus de cinq mille. Et toi, tu en as croisé combien ?','J’ai arrêté de compter quand ils sont entrés dans mes bottes.','Oh… Tu te souviens de leur forme ?','Froide.'],
 a:'Bentley voulait que je lui décrive les flocons du pôle. J’ai dit « nombreux ». Il a noté avec un grand respect.',b:'Amundsen a marché sur des milliards de merveilles ! Je ne lui en veux pas. Mais j’ai regardé ses semelles, au cas où.'},
{k:'gants',i:1,r:['Je travaille sans gants, pour ne pas abîmer les cristaux.','Au pôle, j’avais deux paires de gants. Et une moufle par-dessus.','Mais comment tu tournais les pages ?','Avec le nez.'],
 a:'J’ai donné mes moufles de réserve à Bentley. Il en a mis une sur son appareil. L’autre aussi.',b:'Les moufles d’Amundsen sentent le chien de traîneau et l’aventure. Mon appareil photo n’a jamais eu aussi chaud.'}],
'cabestan mirabelle':[
{k:'loin',r:['Henry, tu n’as jamais eu envie d’aller loin ?','J’ai beaucoup voyagé. Autour de mon étang.','Et tu as découvert quoi ?','Le même étang, chaque jour différent. Et toi ?','Un drapeau… et l’envie de rentrer.'],
 a:'Thoreau a fait le tour de son étang plus souvent que moi le tour du monde. On a comparé nos semelles. Il gagne.',b:'Amundsen est allé jusqu’au bout du monde pour y trouver du silence. J’en ai aussi, derrière ma cabane. Je lui en ai coupé une tranche.'},
{k:'provisions',i:1,r:['Pour ma promenade, j’emporte une pomme.','Pour la mienne : biscuits, tente, corde, lampe, fusée, dix biscuits.','Et si tu as faim ?','J’ai dit biscuits deux fois.'],
 a:'Thoreau part en forêt avec une pomme et revient avec la même. Il l’avait oubliée. C’est le meilleur explorateur que je connaisse, et le plus inquiétant.',b:'J’ai accompagné Amundsen jusqu’au pont. Nous avons monté un camp de base, planté deux drapeaux et goûté trois fois. Le pont est à cent pas.'}],
'cabestan praline':[
{k:'biscuit',r:['Marie-Antoine, il me faut un biscuit qui tienne cent jours.','Cent jours ? Mes gâteaux tiennent dix minutes !','Ils s’effondrent ?','On les mange, Roald.'],
 a:'Carême m’a fait un biscuit d’expédition en trois étages, avec une balustrade. J’ai dû prévoir un deuxième traîneau.',b:'Amundsen juge un gâteau en le tapant contre une table. Le mien a fendu la table. Il l’a serré dans ses bras.'},
{k:'igloo',i:1,r:['J’ai bâti un igloo en meringue.','Laisse voir… L’entrée est du bon côté. Le toit est bien rond.','Tu y dormirais ?','J’y dormirais, puis je mangerais les murs.'],
 a:'J’ai passé la nuit près d’un igloo en meringue. Au réveil, il n’avait plus de porte. J’avais un peu de sucre dans la moustache.',b:'Quelqu’un a mangé la porte de mon igloo. Les traces mènent chez Amundsen, avec une régularité de navigateur.'}],
'eiffel vinci':[
{k:'helice',r:['Léonard, ta machine volante… elle est lourde.','Elle est inspirée.','Il lui manque un moteur.','Il lui manque un oiseau. J’en cherche un volontaire.'],
 a:'J’ai vérifié les plans de Léonard. Tout est faux d’un rien, et tout est magnifique. J’ai rangé ma gomme.',b:{t:'Eiffel a calculé que ma machine volerait très bien, à condition de ne pas quitter le sol. Tu l’essaierais, toi ?',c:[['Tout de suite !','Voilà l’esprit ! Mets d’abord ce coussin. Et celui-là. Et ces trois-là.'],['Après toi','C’est ce que dit aussi Eiffel. Et le pigeon.']]}},
{k:'pont',i:1,r:['J’ai dessiné un pont qui tient sans un clou.','Sans un BOULON ?','Les bois se poussent les uns les autres. Ils se tiennent par politesse.','… J’ai besoin de m’asseoir.'],
 a:'Un pont sans boulon. J’en ai rêvé. Dans mon rêve, tous mes boulons me regardaient sans rien dire.',b:'J’ai construit mon pont sans clou devant Eiffel. Il en a fait le tour, il a sauté dessus, puis il m’a offert un boulon. « En souvenir. »'}],
'basalte vinci':[
{k:'marbre',f:1,r:['Paraît que tu dis que la sculpture, ça fait trop de poussière.','J’ai dit que les sculpteurs ressemblent à des boulangers.','BOULANGERS ?','Couverts de farine. C’est de l’observation.','Hmpf. Finis donc un tableau, pour voir.'],
 a:'Il m’a traité de boulanger. Moi. J’ai tapé si fort que la statue a fait un pas en arrière.',b:'Michel-Ange est fâché. J’ai comparé sa poussière à de la farine. C’est pourtant très beau, un boulanger, dans la lumière du matin.',q:1,
 c:[['Va le voir travailler','Dans la poussière ? Avec mon beau manteau rose ? … Bien. Pour la science.','J’ai essayé ton métier, une matinée. Tu ne tapes pas la pierre. Tu l’écoutes.'],['Apporte-lui du pain','Du pain à un homme que j’ai traité de boulanger… C’est risqué. C’est parfait.','Voici du pain. Je l’ai pétri moi-même. Il est aussi dur que ton marbre.']],
 p:'J’ai essayé de sculpter. J’ai fait un galet. Il était déjà rond au départ.',r2:['Hmpf. Fais voir tes mains. …T’as des ampoules.','Une par doigt. J’ai tout dessiné.','Tiens. Prends mon petit marteau. Je te le PRÊTE.'],
 oa:'Léonard sculpte derrière chez moi, maintenant. C’est épouvantable. Je lui ai dit que c’était pas mal. Va savoir pourquoi.',ob:'Michel-Ange m’a prêté son petit marteau. Il a dit « prêté » quatre fois. Chez lui, c’est une déclaration.'},
{k:'plafond',i:1,r:['Ton plafond, tu l’as peint couché ?','Debout. La tête en arrière. Quatre ans.','Et tu n’as pas dessiné une machine pour tenir ta tête ?','…','Je te la fais pour demain.'],
 a:'Il m’a fabriqué un support pour la nuque. Avec des ressorts. Quatre ans de torticolis, et lui, il règle ça en une nuit. Ça m’énerve.',b:'Michel-Ange porte mon support de nuque quand il croit que personne ne regarde. Je fais semblant de regarder ailleurs. J’ai fait un croquis quand même.'}],
'basalte eiffel':[
{k:'trous',r:['Ta tour, là. Y a plus de trous que de tour.','C’est pour laisser passer le vent.','Moi, quand le vent veut passer, il fait le tour.','Et combien pèse ta statue ?','Assez pour que le vent réfléchisse.'],
 a:'Eiffel construit avec du vide. J’ai vérifié : j’ai passé la main au travers. Ça tient. Ça m’agace, mais ça tient.',b:'Michel-Ange a regardé ma tour un quart d’heure. Puis il a dit : « Y a rien à enlever. » Venant de lui, j’ai dû m’asseoir.'},
{k:'fil',i:1,r:['Tu me prêtes ton fil à plomb ?','Pourquoi faire ?','Vérifier que ma maison est droite.','Elle penche d’un cheveu. Je le vois d’ici. Je dormais plus.'],
 a:'J’ai redressé la maison d’Eiffel, la nuit, d’un coup d’épaule. Il croit que c’est le terrain qui s’est tassé. Tais-toi.',b:'Ma maison s’est remise droite toute seule cette nuit. Le terrain, sans doute. Il y a pourtant une trace d’épaule sur le mur. De marbre.'}],
'curie brume':[
{k:'lampe',i:1,r:['Il y a encore de la lumière chez toi, à minuit.','J’attends un résultat.','Et moi, j’attends que tu dormes. On verra qui gagne.','… Le résultat peut attendre.'],
 a:'Florence passe sous ma fenêtre avec sa lampe et elle tousse. Une fois : il est tard. Deux fois : au lit. Je n’ai jamais osé la troisième.',b:'Marie travaille trop tard. J’ai glissé une ordonnance sous sa porte : « Dormir. À renouveler tous les soirs. »'},
{k:'chiffres',r:['Tu dessines tes chiffres en forme de fleur ?','Les ministres ne lisent pas les tableaux. Mais ils regardent les fleurs.','C’est redoutable.','Je sais. J’ai obtenu mille draps propres avec trois pétales.'],
 a:'Florence m’a appris à faire des graphiques en pétales. J’ai présenté mon caillou de cette façon. On m’a demandé où en acheter un bouquet.',b:{t:'Marie et moi comptons tout. Elle mesure les cailloux, et moi les bâillements. Tu as bâillé, là ?',c:[['Non !','Noté : « nie tout ». C’est le premier signe.'],['Un peu…','Un demi-bâillement. J’ajoute un petit pétale. Il est joli.']]}}],
'curie givre':[
{k:'petit',r:['Montre-moi ce flocon. Six branches, toujours ?','Toujours six. Jamais cinq, jamais sept.','La nature sait compter.','Et elle ne recopie jamais sur sa voisine !'],
 a:'Bentley m’a montré un flocon au microscope. Nous avons retenu notre souffle à deux. C’est la meilleure méthode de travail que je connaisse.',b:'Marie est la seule personne qui comprenne qu’on puisse rater le dîner pour un flocon. Elle avait raté le sien pour un caillou.'},
{k:'patience',i:1,r:['Il a fondu avant la photo. Encore.','J’ai remué des tonnes de minerai pour une pincée de poudre.','Des tonnes ?','Demain, tu en auras un autre. Ils tombent du ciel, les tiens !'],
 a:'Bentley perdait courage. Je lui ai parlé de mes tonnes de minerai. Il est reparti en chantant, et il a photographié ma cuillère.',b:'Quand un flocon fond trop vite, je pense à Marie et à ses tonnes de cailloux. Puis je tends la main, et j’attends le suivant.'}],

/* ---------- peintres, jardins et nature ---------- */
'givre lilas':[
{k:'blanc',i:1,r:['La neige n’est pas blanche, Wilson. Elle est rose, là. Et bleue, ici.','Dans mon appareil, elle est grise.','Pauvre appareil. Il faut l’emmener voir l’étang.'],
 a:'Monet a colorié une de mes photos. Mon flocon est mauve, avec un reflet abricot. Il a l’air de revenir de vacances.',b:'Bentley voit les flocons de tout près, et moi de très loin. Entre nous deux, il y a toute la neige.'},
{k:'pose',r:['Ne bouge pas, Claude ! La lumière est parfaite.','Je sais. Je suis en train de la peindre.','Tu peins pendant que je photographie ?','Et ce merle, là-bas, nous regarde tous les deux.'],
 a:'J’ai une photo de Monet qui peint. Et lui, il a une toile de moi qui photographie. Il manque quelqu’un pour dessiner le merle.',b:'Sur la photo de Bentley, je suis flou. Sur ma toile, lui aussi. On ne s’était jamais trouvés aussi ressemblants.'}],
'givre galet':[
{k:'eau',r:['La neige, c’est de la mer qui a pris l’air !','Et la mer, c’est une neige qui a pris son temps.','On travaille sur la même chose, alors ?','Oui. Mais toi, tu gardes les pieds secs.'],
 a:'Cousteau dit que mes flocons finissent tous chez lui, dans la mer. Je lui ai demandé d’en prendre soin. Il a promis.',b:'Bentley m’a confié un flocon. Il a fondu en route. Je l’ai versé dans la mer, avec les honneurs dus à son rang.'},
{k:'objectif',i:1,r:['Je t’emmène photographier sous l’eau ?','Mon appareil n’a pas pied.','Je lui ai fabriqué un bocal.','… Il a l’air d’un poisson très sérieux.'],
 a:'Mon appareil photo a passé dix minutes dans un bocal. Il a pris onze photos. Sur les onze, on voit un bigorneau qui sourit.',b:'Premier reportage sous-marin de Bentley ! Il a félicité chaque bulle. Une par une. On est remontés à la nuit.'}],
'cerfeuil lilas':[
{k:'nom',r:['C’est un Nymphaea, ta fleur, là.','C’est une tache rose avec du soir autour.','Nymphaea alba.','Rose, Carl. Regarde-la, avant de l’appeler.'],
 a:'Monet m’a interdit de nommer une fleur pendant une minute. J’ai tenu quarante secondes. C’est vrai qu’elle était rose.',b:'Linné connaît le nom de tout ce qui pousse. J’ai essayé de l’imiter. J’ai appelé un pissenlit « Bernard ». Il l’a écrit.'},
{k:'horloge',i:1,r:['Ton horloge de fleurs indique quelle heure ?','Le liseron s’ouvre. Il est cinq heures.','Et cette lumière dorée ?','Elle n’est pas dans mon catalogue.','Alors il est l’heure de poser le catalogue.'],
 a:'J’ai ajouté une ligne à mon catalogue : « Lumière de cinq heures. Ne se cueille pas. » C’est Monet qui a dicté.',b:'Avec les fleurs de Linné, je sais exactement quand le soir arrive. Je suis prêt avant lui. C’est la première fois.'}],
'cerfeuil pepin':[
{k:'poire',f:1,r:['Ta poire porte une mauvaise étiquette.','Elle porte le nom que le ROI lui a donné !','Pyrus communis.','« Communis » ? Ma poire, COMMUNE ?'],
 a:'La Quintinie s’est fâché pour un mot de latin. « Communis » veut dire « qu’on trouve souvent ». Il a répondu qu’on ne me trouverait plus souvent chez lui.',b:'Il a dit « commune » à ma poire. Devant elle ! Depuis, elle refuse de mûrir. Je la comprends.',q:0,
 c:[['Invente-lui un nom','Un nom rien que pour elle ? C’est contraire à la méthode. … Quintinia ? Oh, c’est joli.','J’ai revu l’étiquette. Elle s’appelle maintenant Quintinia magnifica.'],['Goûte-la d’abord','La goûter ? J’ai classé six mille plantes, et je n’en ai mangé que douze. Tu as peut-être raison.','J’ai goûté ta poire. Je retire le latin.']],
 p:'J’ai retiré l’étiquette. Ta poire n’en a pas besoin, on la reconnaît de loin.',r2:['… Elle a rougi. Tu vois ?','Elle est mûre.','Elle est FLATTÉE. Prends-en une, va. Et une pour ton herbier.'],
 oa:'La Quintinie m’a offert une poire pour mon herbier. Elle est trop épaisse, il ne ferme plus. Je l’ai laissé ouvert à cette page.',ob:'Linné a fait des excuses à ma poire. En latin, puis en français. Elle a mûri dans la nuit.'},
{k:'epouvantail',r:['Ton épouvantail n’effraie aucun oiseau.','Je sais. Il les écoute.','Turdus merula, ton préféré ?','Non. Gérard.'],
 a:'Dans le potager de La Quintinie, un merle s’appelle Gérard. J’ai voulu corriger. Gérard s’est retourné à l’appel de son nom. J’ai perdu.',b:'Linné a mis une étiquette à mon épouvantail. « Homo paille. » On a ri tous les trois. Surtout l’épouvantail, avec le vent.'}],
'cerfeuil mirabelle':[
{k:'mousse',r:['Quel nom donnes-tu à cette mousse, Henry ?','Aucun. Je m’assieds dessus.','Et elle ne dit rien ?','Elle s’enfonce un peu. C’est sa façon de dire bonjour.'],
 a:'Thoreau vit au milieu de cent plantes dont il ignore le nom. Elles l’adorent. Je suis un peu jaloux.',b:'Linné m’a présenté à toutes les herbes de mon jardin. Cent douze poignées de main. Nous nous connaissions déjà, mais sans les formalités.'},
{k:'silence',i:1,r:['Écoute. Tu entends ?','Un Erithacus rubecula. Rouge-gorge.','Et maintenant ?','Rien.','Voilà. Celui-là, comment l’appelles-tu ?'],
 a:{t:'Thoreau me demande un nom latin pour le silence. Je cherche depuis hier. Tu as une idée ?',c:[['« Silentium »','C’est exact… et un peu bruyant, tu ne trouves pas ? Il y a trois syllabes de trop.'],['Ne le nomme pas','Une étiquette vide… Je vais la poser dans l’herbe, là-bas. Sans rien dire.']]},b:'Linné a passé une heure entière près de moi sans nommer quoi que ce soit. Il transpirait. C’était très beau.'}],
'majolique cerfeuil':[
{k:'feuille',r:['Je peux mouler ta fougère ?','Laquelle ? J’en ai quarante-deux.','La plus frisée.','Polypodium. Traite-la bien, elle est chatouilleuse.'],
 a:'J’ai une assiette avec une fougère de Linné dedans. Il est venu vérifier qu’elle ne manquait pas de lumière.',b:'Palissy a cuit ma fougère au four. Elle est ressortie verte, brillante, éternelle. J’ai corrigé sa fiche : « Vivace. Très. »'},
{k:'lezard',i:1,r:['Ton lézard en terre cuite a disparu du plat.','Impossible, il est émaillé.','Il est parti par la fenêtre.','… Alors celui-là était un vrai.'],
 a:'Un vrai lézard s’était installé dans mon plat, entre deux faux. Linné ne l’a pas vu. Je suis très fier des deux faux.',b:'J’ai classé un lézard de Palissy pendant une heure. C’était de la vaisselle. Celui d’à côté aussi. Le troisième a cligné.'}],
'noisette pepin':[
{k:'roi',r:['Des petits pois ! Et le roi les aimait ?','Il se levait la nuit pour en manger.','Moi, le roi portait mes fleurs de pomme de terre.','À manger ?','À la boutonnière. On ne peut pas tout avoir.'],
 a:'La Quintinie et moi, on a chacun eu un roi pour client. On a comparé. Le sien laissait moins de pourboire que le mien, qui n’en laissait pas.',b:'Parmentier m’a offert une pomme de terre avec un ruban. Je l’ai plantée à côté des poires. Elles se tiennent plus droites, par jalousie.'},
{k:'terre',f:1,i:1,r:['Tu as planté des patates dans mes allées !','Elles ont roulé toutes seules.','Quarante patates ? En ligne droite ?','Ce sont des patates très disciplinées.'],
 a:'La Quintinie me boude, pour quarante petites pommes de terre. Je voulais lui faire une surprise. Elle a bien levé.',b:'J’avais une allée de gravier digne d’un château. Maintenant, elle fait des frites. Je ne dirai rien. Je ratisse très fort, c’est tout.',q:0,
 c:[['Aide-le à ratisser','Le ratisseur ratissé ! Je prends mon râteau, et des sandwichs.','J’ai apporté mon râteau et des sandwichs. J’enlève toutes les patates.'],['Offre-lui la récolte','Quarante plants, ça fait bien deux cents patates. Il va lui falloir un plus grand château.','J’ai tout déterré. Deux cents patates ! Elles sont à toi.']],
 p:'J’ai déterré les patates et remis ton gravier. Je l’ai même lavé.',r2:['Laisse-en une rangée. Le long du mur.','Ah ?','Les fleurs sont jolies. Je le dis en tant que spécialiste, pas en tant qu’ami.','C’est noté, l’ami.'],
 oa:'La Quintinie a gardé une rangée de mes patates. Il leur a mis une petite haie. Une HAIE ! J’en ai pleuré dans la purée.',ob:'La fleur de pomme de terre est ravissante. J’ai dit à Parmentier que je la gardais pour l’équilibre des couleurs. Il a eu l’élégance de faire semblant.'}],
'noisette praline':[
{k:'gateau',f:1,r:['Goûte ! C’est un gâteau.','C’est une pomme de terre avec une cerise dessus.','Oui. Un gâteau.','Antoine. J’ai bâti des temples en sucre. CECI est une pomme de terre.'],
 a:'Carême a refusé de goûter mon gâteau. Il a parlé d’« insulte à la cerise ». La patate, elle, n’a rien dit. Elle a de l’éducation.',b:'Une cerise. Sur une patate. J’en ai rêvé cette nuit. Elle montait les marches de ma pièce montée en me regardant dans les yeux.',q:1,
 c:[['Goûte-le quand même','Bien. Une bouchée. Les yeux fermés. Et si je m’évanouis, desserre-moi le foulard.','Antoine, j’ai goûté ton gâteau. Et j’en ai fait des colonnes de temple.'],['Faites un gâteau à deux','Lui la patate, moi la cerise, et une architecte au milieu : la crème. Hum. HUM !','Antoine, faisons un temple à deux. Avec des colonnes en pommes de terre.']],
 p:'Antoine, j’ai fait un temple. Les colonnes sont en pommes de terre.',r2:['C’est vrai ? Et ça tient debout ?','Mieux que le nougat. Je n’en ai parlé à personne.','Je vais en parler à tout le monde !'],
 oa:'Carême utilise mes patates pour ses colonnes. J’ai accroché une pancarte à l’étal : « Fournisseur officiel de temples. »',ob:'La pomme de terre a une excellente tenue architecturale. Je ne l’ai pas dit à Parmentier. Je l’ai chuchoté. Il l’a entendu depuis la plage.'},
{k:'odeur',r:['Tu as mis du caramel sur mon étal ?','C’est pour attirer le client.','Il vient acheter des poireaux, et il repart triste !','Vends-lui une tarte aux poireaux. Je m’occupe du chagrin.'],
 a:'Carême et moi, on a lancé la tarte aux poireaux caramélisés. On en a vendu une. C’est lui qui l’a achetée.',b:'J’ai acheté la tarte aux poireaux pour encourager Parmentier. J’y suis retourné le lendemain. Par curiosité. Puis par gourmandise.'}],
'noisette cleopatre':[
{k:'perle',r:['Majesté, goûtez cette pomme de terre ! C’est la perle du potager.','J’ai déjà eu des perles. Elles étaient plus petites.','Et moins nourrissantes !','… C’est un argument.'],
 a:'Cléopâtre a commandé une pomme de terre « présentée avec respect ». Je l’ai posée sur un coussin. Elle a repris du coussin. Enfin, de la patate.',b:'Parmentier m’a servi un légume sur un coussin de velours. Aucun de mes ambassadeurs n’y avait pensé. Je le nomme ministre.'},
{k:'monnaie',i:1,r:['Combien, ce poireau ?','Deux pièces, Majesté.','Il y a mon visage dessus, sur mes pièces. Cela vaut davantage.','Alors je vous rends la monnaie en compliments.','Gardez le poireau. Continuez.'],
 a:'Cléopâtre a payé un poireau avec son profil. J’ai rendu quatre compliments et une carotte. Mes comptes sont devenus très poétiques.',b:'J’adore le marché. On y vient pour un poireau, on en repart avec quatre compliments. À Alexandrie, il fallait lever des impôts pour cela.'}],
'mirabelle hugo':[
{k:'long',r:['Victor, ton livre pèse plus lourd que ma cabane.','C’est qu’il y a du monde dedans.','Moi, dans le mien, il y a un étang.','Et il en sort toujours quelqu’un. Toi, tout mouillé de pensées.'],
 a:'Hugo m’a offert son roman. Je m’en sers pour caler ma porte, et je le lis quand le vent tombe. Il est excellent des deux façons.',b:'Thoreau a écrit un livre entier sur un étang. Je lui ai demandé la suite. Il m’a emmené la voir. Elle avait des canards.'},
{k:'arbre',i:1,r:['J’ai planté un chêne, un jour, en pensant à ceux qui viendraient.','Et ils sont venus ?','Nous sommes là, Henry.','… Il faut que j’aille planter quelque chose.'],
 a:'Hugo plante des arbres pour des gens qu’il ne connaîtra pas. J’ai planté une noisette. J’ai dit à l’écureuil que c’était pour plus tard. Il réfléchit.',b:{t:'Thoreau et moi avons planté un petit arbre près du sentier. Il mesure un pouce. À qui le donnerais-tu ?',c:[['À un enfant','Alors ils grandiront ensemble, et l’arbre gagnera. Les arbres gagnent toujours, avec beaucoup de tendresse.'],['À un oiseau','Il est déjà venu visiter. Il a trouvé que c’était un peu petit, mais que le quartier avait de l’avenir.']]}}],
'mozart mirabelle':[
{k:'bruit',f:1,r:['Henry ! Écoute : pam, pam, pa-pa-pam !','J’écoutais déjà. Il y avait une mésange.','Elle chantait faux !','Elle chantait SEULE, Wolfgang.'],
 a:'Thoreau préfère une mésange à mon opéra. Une MÉSANGE. Elle ne connaît que deux notes ! … Bon. Elles sont bien placées.',b:'Mozart est venu répéter dans mes bois. Les écureuils ont applaudi, puis ils ont déménagé. Moi aussi, un peu.',q:0,
 c:[['Joue tout doucement','Doucement ? Moi ? … Comme quand on marche sur la neige, tu veux dire ? Oh, mais ça, je sais faire.','Henry… (Il chuchote.) J’ai écrit un morceau tout bas. Il ne réveille personne.'],['Écoute la mésange','D’accord. Une minute. Sans bouger. Tu me tiens les mains ?','Henry, je suis resté une heure sous l’arbre. Elle a TROIS notes !']],
 p:'Henry, je viens sans instrument. Regarde, mes poches sont vides.',r2:['Assieds-toi. Ça va commencer.','Quoi donc ?','Le vent, puis la feuille, puis la mésange. Pas d’entracte.','… C’est rudement bien orchestré.'],
 oa:'J’ai passé l’après-midi avec Thoreau, à écouter pousser l’herbe. C’est en fa. Je n’ai rien dit pendant onze minutes. Record battu.',ob:'Mozart revient tous les jours s’asseoir près de moi. Il se tait très bien. On entend tout de même ses doigts, sur ses genoux.'},
{k:'pluiem',si:'pluie',r:['Tu entends la pluie sur ton toit ? C’est à trois temps !','Le seau, dans la cuisine, est à quatre.','Tu as une fuite, Henry ?','J’ai un orchestre.'],
 a:'Je suis allé écouter la fuite de Thoreau. J’ai déplacé le seau de deux pouces. Voilà, c’est un menuet.',b:'Mozart a accordé ma fuite d’eau. Je devais réparer le toit. Maintenant, je n’ose plus.'}],

/* ---------- scène, contes et musique ---------- */
'baker chaplin':[
{k:'canne',r:['Charlie ! Montre-moi ta démarche !','(Il marche en canard, s’arrête, et lui offre son bras.)','Comme ça ? Un pied à gauche, un pied à droite…','(Il applaudit, trébuche, et salue le caillou.)'],
 a:'Chaplin m’a appris sa démarche ! Je l’ai mise en musique. Maintenant, tout le premier rang repart du spectacle en canard.',b:'(Il imite Joséphine qui l’imite. On ne sait plus très bien qui est qui. Lui non plus.)'},
{k:'grimace',i:1,r:['(Il louche.)','(Elle louche encore plus fort.) Ha ! À toi !','(Il louche d’un seul œil, puis de l’autre.)','Tricheur ! Oh, j’ai mal aux joues !'],
 a:{t:'Concours de grimaces avec Charlie : match nul. L’arbitre riait trop. Tu en connais une, toi ?',c:[['(Loucher)','AH ! Garde-la, garde-la ! … Non, arrête, je vais rater mon entrée !'],['Je ne sais pas en faire','Ça, avec ce petit air sérieux ? C’est la meilleure de toutes, tu n’imagines pas !']]},b:'(Il te montre son trophée : une cuillère. Il s’y regarde, à l’envers, et sursaute.)'}],
'mozart baker':[
{k:'rythme',r:['Joséphine, tu danses à contretemps !','C’est du jazz, mon chou. Le contretemps, c’est l’adresse.','Et on a le droit ?','On a le devoir !'],
 a:'Joséphine m’a appris le jazz. On joue la note À CÔTÉ de la note, exprès ! On me grondait pour ça, à quatre ans !',b:'J’ai montré trois pas à Mozart, il a écrit trois menuets qui swinguent. Sa perruque est partie au deuxième.'},
{k:'rappel',i:1,r:['Tu salues combien de fois, toi, à la fin ?','Une. Puis encore une. Puis je me cache, et j’attends.','Et si personne ne rappelle ?','Je rappelle moi-même. Avec une grosse voix.'],
 a:'Joséphine et moi, on s’entraîne à saluer. On en est à quarante saluts. On n’a pas encore écrit le spectacle.',b:'Mozart crie « Bravo ! » depuis le fond, caché derrière un arbre. Il change de voix à chaque fois. On dirait une salle pleine.'}],
'baker hugo':[
{k:'pas',r:['Victor, viens danser !','Mes genoux ont soixante-dix ans de plus que moi.','Alors juste les épaules !','… Les épaules, c’est encore de la prose. Mais je sens venir un vers.'],
 a:'Victor Hugo danse ! Avec les épaules, assis, très sérieux. Au refrain, sa barbe a suivi toute seule.',b:'Joséphine m’a fait danser les épaules. Mon banc en parle encore. C’est un banc réservé, d’ordinaire.'},
{k:'tribu',i:1,r:['Tu as beaucoup d’enfants autour de toi, Joséphine ?','Douze ! Venus de partout. Une vraie petite Terre à table.','Et ils t’écoutent ?','Pas du tout. C’est à ça que je sais qu’ils vont bien.'],
 a:'Victor garde des bonbons dans sa poche, « au cas où un enfant passerait ». Je suis passée. J’ai eu un bonbon.',b:'Joséphine a une grande table dans le cœur, et elle rajoute toujours une chaise. J’ai écrit ça, je l’ai raturé, et je l’ai gardé.'}],
'baker cleopatre':[
{k:'entree',i:1,r:['Comment entrez-vous en scène, Joséphine ?','En descendant un grand escalier. Avec des plumes !','Seulement des plumes ?','Et un sourire. Et vous ?','Sur un bateau doré. Nous sommes du même métier.'],
 a:'Cléopâtre m’a prêté son regard. Tu sais, celui qui fait taire une salle. Je l’ai essayé sur une mouette. Elle s’est excusée.',b:'Joséphine descend un escalier comme d’autres signent un traité. J’ai fait poser trois marches devant ma porte. Je m’exerce.'},
{k:'guepard',r:['Moi, j’avais un guépard, avec un collier !','Un guépard. Au palais, nous avions des chats.','Le mien descendait dans la fosse, au milieu des musiciens !','Les miens étaient assis sur les lettres. C’est pire.'],
 a:'Cléopâtre et moi, on parle fauves. Elle a gagné. Il paraît qu’un chat, assis sur un traité de paix, ça retarde la paix de trois jours.',b:'Joséphine promenait un guépard. J’ai gardé un visage impassible, mais je veux un guépard.'}],
'chaplin sesame':[
{k:'malle',i:1,r:['Mesdames et messieurs, je vais sortir de cette malle !','(Il s’assoit sur le couvercle pour lacer sa chaussure.)','Charlie ? … Charlie, tu es dessus ?','(Il regarde partout, et cherche d’où vient la voix.)'],
 a:'(Il mime une malle, un couvercle, une chaussure. Puis il met un doigt sur sa bouche.)',b:'Je me suis échappé de prisons, de coffres et de camisoles. Mais jamais, JAMAIS d’une malle avec Chaplin assis dessus.'},
{k:'fleur',r:['(Il tend une fleur à Houdini.)','Merci ! Regarde, je la fais disparaître !','(Il retourne ses poches, soulève son chapeau, regarde sous un caillou, inconsolable.)','Tiens, tiens, la voilà ! Ne pleure pas !'],
 a:'(Il respire sa fleur retrouvée, puis te la tend. Elle est attachée à sa manche par un fil.)',b:'J’ai fait disparaître la fleur de Charlie. Il a eu l’air si triste que je l’ai fait revenir quatre fois. Quel métier !'}],
'brume chaplin':[
{k:'pansement',r:['Tu es encore tombé ?','(Il montre son genou. Puis l’autre. Puis son chapeau.)','Le chapeau aussi ?','(Il hoche la tête, gravement.)','Bon. Un petit pansement au chapeau.'],
 a:'Chaplin tombe six fois par jour, exprès. J’ai pourtant soigné son chapeau. Il a dormi toute la nuit sur un oreiller. Le chapeau.',b:'(Il te montre le pansement sur son chapeau. Il fait mine d’avoir très mal, puis lui donne un baiser.)'},
{k:'ombre',si:'soir',r:['Ma lampe fait de grandes ombres, ce soir.','(Avec ses mains, il fait un lapin sur le mur.)','Oh ! Et maintenant ?','(Le lapin tire son chapeau et souhaite bonne nuit.)'],
 a:'Je faisais ma ronde, et il y avait un lapin d’ombre sur chaque maison. Personne n’a fait de cauchemar cette nuit-là. J’ai mis à jour mes statistiques.',b:'(Il fait un lapin avec ses doigts. Le lapin te reconnaît et remue une oreille.)'}],
'griotte sesame':[
{k:'fee',r:['Harry, tu saurais changer une citrouille en carrosse ?','Avec un rideau, une trappe et deux chevaux patients.','Ma fée, elle, dit juste « bibi ».','Elle doit avoir un très bon assistant.'],
 a:'Houdini cherche le « truc » de ma fée marraine. Il a inspecté la citrouille. Il a trouvé des graines. Il dit que c’est louche.',b:'Perrault refuse de me dire comment fait sa fée. « Par magie », répond-il. Entre professionnels, c’est vexant.'},
{k:'minuit',i:1,r:['Charles, ton héroïne perd une pantoufle. Moi, je peux perdre des menottes.','Et le prince retrouverait qui, avec des menottes ?','Un serrurier.','… C’est une très belle histoire d’amour.'],
 a:'Je tiens un nouveau conte : un prince parcourt le royaume avec une paire de menottes. Aucun poignet ne va. C’est Houdini, il est déjà parti.',b:'Je suis dans un conte de Perrault ! Je disparais à minuit. Comme tout le monde, remarque. Mais moi, avec du style.'}],
'griotte lafontaine':[
{k:'loup',r:['Mon loup est plus malin que le tien, Jean.','Le tien se déguise en grand-mère, Charles.','Et le tien a peur d’un collier !','Il préfère être libre. Et il a le ventre vide, mais il est coiffé comme il veut.'],
 a:'La Fontaine et moi avons fait dîner nos deux loups ensemble. Le sien a refusé la laisse, le mien a gardé la chemise de nuit. Belle soirée.',b:'Le loup de Perrault a mangé une grand-mère. Le mien ne fait que discuter. Je crois que c’est pour ça qu’il est si maigre.'},
{k:'morale',f:1,i:1,r:['Tu finis encore par une morale, Charles ? C’est mon idée.','La mienne est en vers !','La mienne aussi !','La mienne a une citrouille !'],
 a:'La Fontaine prétend que j’ai copié sa morale. Une morale, ça appartient à tout le monde ! Surtout la mienne, qui est meilleure.',b:'Perrault et moi, on ne se parle plus. On s’envoie des morales. La dernière disait : « Qui copie son voisin finit dans le ravin. » Ça rime, au moins.',q:0,
 c:[['Écrivez-en une à deux','Lui le début, moi la fin ? Et si on se rejoint au milieu, on y mettra un renard en pantoufles.','Jean, j’ai un renard en pantoufles, et pas de morale. Tu m’aides ?'],['Laisse-lui la morale','Lui donner ma morale… Et moi, je garde la citrouille. C’est honnête.','Jean, je te laisse la morale. Je garde la citrouille.']],
 p:'Jean, j’ai cherché une morale à notre dispute. Il n’y en a pas. C’était donc idiot.',r2:['Attends… « Deux conteurs se battaient pour la fin d’une histoire… »','« … l’enfant s’était endormi bien avant leur victoire. »','Oh. Elle est bonne, celle-là. On la signe à deux ?'],
 oa:'Notre première fable à quatre mains est signée. On a juste eu un petit désaccord sur l’ordre des noms. On a tiré à la courte paille. Le loup a perdu.',ob:'« Deux conteurs se battaient pour la fin d’une histoire, l’enfant s’était endormi bien avant leur victoire. » On est très contents. On l’a trouvée en se taisant.'}],
'griotte hugo':[
{k:'pauvre',r:['Victor, tes héros sont bien malheureux.','Et les tiens se font manger par un loup !','Oui, mais il y a une galette.','… C’est vrai. J’aurais dû mettre une galette.'],
 a:'Hugo a relu un de ses grands chapitres et il a ajouté une galette. Il pleurait encore, mais la bouche pleine.',b:'Perrault m’a conseillé d’ajouter une fée. J’ai ajouté un évêque avec deux chandeliers. Chacun ses fées.'},
{k:'enfants',i:1,r:['Raconte-moi comme on raconte aux petits.','Il était une fois une petite île…','Et ensuite ?','Tout le monde s’y couchait trop tard, à cause des histoires.'],
 a:'Le grand Victor Hugo s’est endormi au milieu de mon conte. C’est la plus haute récompense du métier. J’ai fini tout bas, pour sa barbe.',b:'Perrault raconte, et j’ai de nouveau six ans. À la fin, mes genoux se rappellent leur âge, mais ils ont bien ri.'}],
'griotte cleopatre':[
{k:'pantoufle',i:1,r:['Cette Cendrillon. Elle a couru pieds nus, avec une seule chaussure ?','À minuit, dans l’escalier !','Une reine ne court pas. Elle fait reculer minuit.','… Je note. JE NOTE !'],
 a:'Dans la version de Cléopâtre, l’horloge présente ses excuses, et c’est le prince qui essaie la chaussure. Je dois dire qu’elle a du souffle.',b:'J’ai corrigé Cendrillon. Elle garde ses deux pantoufles, et elle obtient le royaume. Perrault hésite à cause de la longueur : cela tient en une ligne.'},
{k:'belle',r:['Majesté, seriez-vous d’accord pour dormir cent ans ?','Avec quel oreiller ?','Il y aurait des ronces, un prince…','Pas de prince. On me réveillera pour le goûter.'],
 a:'J’ai proposé à Cléopâtre le rôle de la Belle au bois dormant. Elle a répété une heure. On n’a pas osé la réveiller. Le rôle est à elle.',b:'Perrault m’a offert un rôle : dormir. J’y ai été, paraît-il, bouleversante.'}],
'hugo verne':[
{k:'mer',i:1,r:['Votre pieuvre, Victor ! J’en ai eu des frissons.','Et la vôtre, Jules ! Combien de bras ?','Huit.','La mienne aussi. Elles se connaissent peut-être.'],
 a:'Verne et moi avons chacun une pieuvre dans un roman. Nous rêvons de les présenter. Il faudra une grande table, et seize couverts.',b:'Hugo raconte la mer comme si elle lui répondait. J’ai tendu l’oreille. Elle lui répond, mais elle met beaucoup d’adjectifs.'},
{k:'debout',r:['J’écris debout, Jules. Et vous ?','Dans une petite cabine, à l’aube, face à la fenêtre.','Et si l’on échangeait ?','J’ai essayé hier. Au bout d’une page, mes pieds demandaient un chapitre assis.'],
 a:'Verne a essayé mon pupitre, et moi sa cabine. J’ai eu le mal de mer en écrivant une lettre à mon épicier.',b:'Hugo est resté une heure dans ma cabine de travail. Il en est ressorti avec trois cents vers et la poignée de la porte. Il s’est emporté.'}],
'sesame verne':[
{k:'tour',r:['Jules, je me fais enfermer au fond de l’eau, dans une caisse.','Et vous sortez comment ?','Je ne le dis à personne.','Mon capitaine aussi garde ses secrets. Lui, il a un orgue.','… Il me faut un orgue.'],
 a:'J’ai demandé un orgue pour mon prochain numéro sous l’eau. Verne dit que c’est très courant, dans les sous-marins. J’ai un doute.',b:'Houdini s’échappe des caisses, et mes héros y montent exprès. Nous avons conclu qu’il fallait surtout de bonnes caisses.'},
{k:'quatrevingts',i:1,r:['Le tour du monde en quatre-vingts jours. Qui dit mieux ?','Le tour de l’étang en quatre-vingts secondes, menotté.','… Pari tenu !','Compte ! Un, d… Voilà, je suis derrière toi.'],
 a:'J’ai battu Verne de soixante-dix-neuf jours. Il dit que l’étang ne compte pas. L’étang, lui, a applaudi. C’était peut-être un canard.',b:'Houdini a fait le tour de l’étang avant que je dise « deux ». J’ai examiné la berge : une seule trace de pas. Au milieu.'}],
'sesame vinci':[
{k:'serrure',r:['Léonard, ta serrure. Dix secondes, et je l’ouvre.','Essaie.','… C’est ouvert depuis le début ?','Le plus sûr moyen de dérouter un voleur, c’est de lui tenir la porte.'],
 a:'Léonard m’a battu avec une porte ouverte. J’ai passé une heure à la crocheter. Une heure ! Le chat entrait et sortait.',b:'Houdini a crocheté une porte ouverte pendant une heure. Je l’ai dessiné sous tous les angles. Il a de très belles mains quand il se trompe.'},
{k:'miroir',i:1,r:['J’écris à l’envers. Il faut un miroir pour me lire.','Je peux lire ça sans miroir.','Comment ?','En me tenant de l’autre côté de la feuille.'],
 a:'Je lis les carnets de Léonard par transparence, au soleil. Page douze, il y a une recette de soupe. À l’envers, elle a l’air redoutable.',b:'Houdini a percé le secret de mon écriture. Je suis passé au plan suivant : j’écris normalement, mais très mal.'}],
'basalte cleopatre':[
{k:'buste',i:1,r:['Michel-Ange. Vous allez sculpter mon buste.','Faut poser. Trois mois. Sans bouger.','Une reine ne pose pas, elle demeure.','Hmpf. Pour une fois qu’on me comprend.'],
 a:'Elle a tenu quatre heures sans ciller. QUATRE. J’ai des modèles en marbre qui bougent plus que ça.',b:'Michel-Ange a commencé mon buste. Il grogne à chaque coup de marteau. J’ai fini par comprendre que ce sont des compliments.'},
{k:'nezb',f:1,r:['Le nez est fini.','Il est grand.','Il est JUSTE. Je sculpte ce que je vois.','Alors regardez de plus loin, Monsieur.','Je suis déjà à la plage, Majesté !'],
 a:'Elle a dit que son nez était trop grand. C’est un nez superbe. J’aurais voulu le même pour Moïse. Je suis vexé.',b:'J’ai renvoyé mon sculpteur pour une affaire de nez. Le buste est resté, à moitié fini. Il me regarde. Il a l’air de donner raison à l’autre.',q:0,
 c:[['Dis-lui qu’il est superbe','Lui DIRE ? Avec des mots ? … Et si je tapais juste deux coups sur la porte, bien polis ?','Majesté. Votre nez. C’est… le plus beau que j’aie taillé. Voilà. C’est dit.'],['Mets le buste au soleil','La lumière de cinq heures… Elle arrive de côté. Elle va le caresser au lieu de le montrer. Pas bête.','Majesté. Venez voir le buste à cinq heures. Juste une minute.']],
 p:'Majesté. J’ai pas touché au nez. J’ai refait tout le reste, pour qu’il soit à la hauteur.',r2:['… Il a l’air de quelqu’un qui sait où il va.','C’est ce que j’ai vu. La première fois.','Vous ne changerez rien, Michel-Ange. C’est un ordre.','Hmpf. J’allais pas.'],
 oa:'Le buste est fini. Elle passe devant chaque matin et elle le salue. Il lui répond pas. Il est comme moi, il est timide.',ob:'J’ai fait la paix avec mon nez. Michel-Ange l’avait compris avant moi. On ne taille pas une reine dans un caillou facile.'}],
'majolique cleopatre':[
{k:'service',i:1,r:['Votre vaisselle grouille de lézards, Bernard.','C’est ma spécialité, Majesté.','Pouvez-vous faire des crocodiles ?','… J’attendais cette question depuis seize ans.'],
 a:'Service royal, douze assiettes, vingt-quatre crocodiles. Je n’ai pas dormi, le four non plus. Nous sommes très heureux.',b:'Mes assiettes ont des crocodiles au fond. Les invités finissent leur soupe avec prudence, puis avec soulagement. Je n’ai jamais autant ri à table.'},
{k:'bleue',r:['J’ai cherché votre bleu d’Égypte pendant trois jours.','Et vous l’avez trouvé ?','Non. J’ai trouvé un vert superbe, par erreur.','Alors ce sera le vert d’Égypte. Je le décrète.'],
 a:'Quand je rate une couleur, Cléopâtre la décrète. J’ai six nouvelles teintes officielles, cette semaine. Elle appelle ça gouverner. Moi, ça m’arrange.',b:'Palissy se trompe avec un talent rare. J’officialise tout. Mon royaume possède désormais un « brun de catastrophe » magnifique.'}],
'majolique praline':[
{k:'four',f:1,r:['Marie-Antoine, tu as mis un soufflé dans MON four ?','Il était chaud ! Il était libre !','Il est à mille degrés !','… Je me disais, aussi. Il a gonflé très vite.'],
 a:'Il y a du soufflé partout dans mon four. J’ai une grenouille au fromage. UNE GRENOUILLE AU FROMAGE.',b:'Palissy refuse de m’ouvrir. Mon soufflé est monté si haut qu’il a emporté le chapeau du four. C’était mon chef-d’œuvre, et il a duré une seconde.',q:1,
 c:[['Nettoie son four','Avec cette toque ? … Bon. Je la retourne, elle fera un seau.','Bernard, j’ai récuré ton four. Et je t’ai fait un gâteau. Chez moi.'],['Demande la prochaine fois','Demander AVANT… On m’avait parlé de cette technique. Elle est moderne.','Bernard, puis-je… t’offrir ce gâteau ? Tu vois, je demande d’abord.']],
 p:'Bernard, je t’apporte un gâteau. Cuit chez moi. Dans un four pour gâteaux.',r2:['Il est en forme de grenouille ?','Glaçage vert, façon émail. Seize essais.','Seize… Entre, Marie-Antoine. Entre donc.'],
 oa:'Carême a cherché son glaçage pendant seize essais. Moi, mon émail, pendant seize ans. On s’est regardés, et on n’a plus rien dit. On a mangé la grenouille.',ob:'Palissy a mis mon gâteau grenouille dans sa vitrine, entre deux vraies assiettes. Un client a voulu l’acheter. J’ai dit : « Vite, elle fond. »'},
{k:'moule',i:1,r:['Il me faut un moule à gâteau en forme d’île.','Avec les plages ?','Et la petite maison, là. Celle qui fume.','Pour la fumée, il faudra une allumette.'],
 a:'J’ai fait un moule de l’île entière. Il y a même ta maison, avec sa cheminée. Carême tient à ce que la fumée soit en crème.',b:'Je fais des îles au beurre dans le moule de Palissy. On se dispute toujours le même morceau : ta maison. Elle est moelleuse.'}],
'basalte majolique':[
{k:'terre2',r:['De la terre. Tu travailles de la terre.','Et toi du caillou !','Hmpf. Le caillou, ça dure.','Mon émail aussi. Je peux te faire un caillou brillant, si tu veux.','…Fais voir.'],
 a:'Palissy m’a émaillé un caillou. Vert. Je l’ai mis avec les outils. C’est voyant, ça permet de retrouver les outils. Rien d’autre.',b:'Michel-Ange garde mon caillou émaillé dans sa poche de devant. Il dit que c’est pour caler. Pour caler quoi ? Il a changé de sujet.'},
{k:'plancher',i:1,r:['J’ai brûlé mon plancher, un jour, pour finir une fournée.','J’ai dormi quatre ans dans mes bottes, pour finir un plafond.','On est un peu bêtes, non ?','Hmpf. Beaucoup. Passe-moi l’argile.'],
 a:'Lui, c’est les planchers. Moi, c’est les plafonds. À nous deux, on ferait une pièce entière. Invivable.',b:'Michel-Ange est la première personne à ne pas avoir ri de mon plancher brûlé. Il a juste demandé si le plat était réussi.'}],
'cleopatre pepin':[
{k:'jardin',r:['Jean-Baptiste, un jardin royal doit avoir des palmiers.','Avec ce climat, Majesté ?','Expliquez-leur.','J’ai un poirier qui accepte de faire le palmier. De loin.'],
 a:'La Quintinie a taillé un poirier en palmier. Il donne des poires. C’est un palmier étranger, il a son accent.',b:'Louis voulait des figues en juin, Cléopâtre veut des palmiers en décembre. Au moins, avec elle, on boit le thé pendant que l’arbre refuse.'},
{k:'allee',i:1,r:['Mes allées sont droites, Majesté. Louis y tenait.','Trop droites. On me voit arriver.','C’est le principe !','Moi, je préfère apparaître. Mettez-moi un virage.'],
 a:'J’ai obtenu un virage. Un seul, avec un buisson. J’en surgis chaque matin. La Quintinie laisse tomber son arrosoir avec beaucoup de talent.',b:'Elle surgit de derrière le buis tous les matins à neuf heures. Je le sais. Je sursaute quand même. Mon arrosoir a des bosses.'}],

/* ---------- les premiers voisins ---------- */
'noisette lilas':[
{k:'nature',r:['Claude ! Mon étal te plaît ? Peins-le !','J’ai commencé. Mais tu as vendu la moitié du tableau.','C’est qu’elles étaient belles, ces courges !','Il me reste un poireau et beaucoup de regrets.'],
 a:'Monet peint mon étal. Je n’ose plus rien vendre. Hier, j’ai demandé à une cliente de revenir chercher son navet quand il serait sec.',b:'La toile du marché est finie. On y voit un poireau, et tout autour, la place des choses qui étaient là. C’est très émouvant, un poireau.'},
{k:'fleurs',i:1,r:['Tes pommes de terre ont fleuri, Antoine. Blanc, avec du mauve.','Ah ? Je ne regardais que dessous.','Tu as passé ta vie à côté d’un bouquet.','Eh bien… Et toi, tu as passé la tienne à côté d’un gratin !'],
 a:'Monet m’a fait remarquer mes propres fleurs. Quarante ans de métier ! Je regardais par terre. J’en ai mis une à ma boutonnière.',b:{t:'Parmentier m’a échangé un bouquet de fleurs de pomme de terre contre une leçon. Sais-tu ce que c’était, la leçon ?',c:[['Une recette ?','Le gratin. « Peins-le vite, il refroidit. » J’en ai fait trois versions, et j’en ai mangé quatre.'],['Vendre ?','Non, manger à midi. Je n’y avais jamais pensé. La lumière est mauvaise à midi, alors autant.']]}}],
'noisette galet':[
{k:'friture',f:1,r:['Jacques-Yves, tes poissons, avec mes frites…','Mes poissons sont des AMIS, Antoine.','Je disais ça comme ça.','Celui-là s’appelle Firmin !'],
 a:'J’ai parlé de frites devant les poissons de Cousteau. Il leur a bouché les oreilles. Depuis, il achète ses carottes sans me regarder.',b:'Parmentier a regardé Firmin avec une rondelle de citron à la main. J’ai vu la rondelle. Firmin aussi.',q:0,
 c:[['Excuse-toi auprès de Firmin','Auprès du poisson ? … Bon. Je mets mon tablier du dimanche.','Je viens voir Firmin. J’ai préparé quelques mots.'],['Invente des frites sans poisson','Des frites… seules ? Toutes nues dans un cornet ? Mais ça ne marchera jam… attends.','J’ai inventé les frites sans rien. Personne n’est blessé.']],
 p:'J’ai apporté des miettes de pain pour Firmin. Et j’ai jeté le citron.',r2:['Firmin, tu entends ? … Il fait des bulles.','C’est bon signe ?','Trois bulles. C’est un pardon. Il est généreux, ce poisson.'],
 oa:'Je suis réconcilié avec Cousteau et avec Firmin. J’apporte des miettes tous les jours. Il me reconnaît à mon tablier. Firmin. Cousteau aussi, remarque.',ob:'Parmentier et Firmin sont devenus inséparables. Il lui raconte ses histoires de marché. Firmin l’écoute la bouche ouverte.'},
{k:'algue',i:1,r:['Goûte cette algue ! C’est le légume de demain.','On disait ça de ma patate.','Et alors ?','Et alors, mets un gardien devant. Le jour. Et retire-le la nuit.'],
 a:'J’ai donné mon plus vieux truc à Cousteau : faire garder ses algues par un soldat. On n’avait pas de soldat. On a mis un épouvantail en maillot.',b:'Mes algues sont gardées comme un trésor. Cette nuit, on m’en a volé trois ! Parmentier m’a serré dans ses bras. « Ça y est, elles sont à la mode ! »'}],
'galet lilas':[
{k:'sous',r:['Claude, tu as vu l’étang d’en dessous ?','D’en dessous ?','Tes nénuphars, vus d’en bas, ce sont des nuages avec des tiges !','… Donne-moi ce masque.'],
 a:'Monet a mis la tête sous l’eau ! Il est resté penché une demi-minute. En ressortant, il a dit : « Il y a un deuxième ciel. » Il pleurait, ou il gouttait.',b:'J’ai vu mes nénuphars par en dessous. Cinquante ans que je les peins, et je ne connaissais que leur chapeau.'},
{k:'vague',i:1,r:['Demande à la mer de garder cette vague encore un instant.','Je lui demande. … Elle dit qu’elle en a une autre.','Pareille ?','Mieux. Mais il faut être rapide.'],
 a:'Je sers d’interprète entre Monet et la mer. Il voudrait qu’elle s’arrête. Elle voudrait qu’il se mouille. On avance doucement.',b:'Cousteau m’a appris à compter les vagues avant de peindre. À la septième, je lève le pinceau. À la huitième, j’ai les pieds dans l’eau.'}],
'basalte noisette':[
{k:'patate',i:1,r:['Michel-Ange ! Une statue de pomme de terre, pour mon étal !','…','En marbre !','…C’est déjà rond. J’aurais rien à faire.','Alors c’est vite fini !'],
 a:'Il voulait une patate en marbre. J’ai dit non. Je l’ai faite quand même. Deux jours. Y a tous les yeux. Une patate, c’est plein d’yeux.',b:'J’ai une pomme de terre en marbre sur mon étal ! Un client a voulu l’éplucher. Michel-Ange l’a regardé, et il s’est excusé auprès de la patate.'},
{k:'soupe',r:['T’as encore laissé de la soupe devant ma porte.','Moi ? Jamais. C’était sûrement le vent.','Le vent met du persil, maintenant ?','C’est un vent très bien élevé.'],
 a:'Quelqu’un pose de la soupe devant chez moi quand je travaille tard. Je sais qui c’est. Je rends le bol propre. On en parle pas.',b:'Michel-Ange oublie de manger. Alors il y a du vent, le soir, avec du persil. Il me rend le bol avec un petit caillou poli dedans. On n’en parle pas.'}],
'noisette brume':[
{k:'voleur',i:1,r:['Antoine, quelqu’un vole tes pommes de terre, la nuit.','Chut ! C’est exprès !','J’ai failli le soigner. Il avait mal au dos.','Il en prend trop à la fois. Tu lui diras de plier les genoux ?'],
 a:'Mes voleurs de patates ont une infirmière. Florence leur montre comment porter le sac. C’est le vol le plus sain de tout le pays.',b:'J’ai croisé un voleur de pommes de terre pendant ma ronde. Je lui ai montré comment se baisser sans se faire mal. Il a remis une patate, par politesse.'},
{k:'bouillon',r:['Florence, un bol avant la ronde ?','Il y a des légumes ?','Il n’y a que ça.','Alors ce n’est pas un bouillon, c’est une ordonnance.'],
 a:'Florence prescrit ma soupe à tout le bourg. « Un bol, matin et soir. » Je n’ai jamais eu d’aussi bonne publicité. Ni d’aussi autoritaire.',b:'La soupe de Parmentier guérit le rhume, la tristesse et un cas de mauvaise foi. J’ai les chiffres. Le cas de mauvaise foi, c’était Michel-Ange.'}],
'basalte lilas':[
{k:'flou',f:1,r:['Ton tableau, il est pas net.','C’est la brume du matin.','Moi, mes statues, on voit où elles commencent.','Et moi, je peins l’endroit où les choses hésitent.','Elles ont qu’à se décider !'],
 a:'Monet m’a dit que je sculptais « des certitudes ». Il l’a dit gentiment. C’est ça qui m’a énervé.',b:'Michel-Ange voudrait que mes nuages se décident. Je lui ai répondu que ses rochers pourraient rêver un peu. Il est parti en claquant une porte. Il n’y avait pas de porte.',q:0,
 c:[['Regarde l’étang à l’aube','Me lever à cinq heures pour regarder de la buée ? … T’es dur en affaires.','J’y suis allé, à l’aube. On voit pas les bords. C’est… bien.'],['Offre-lui un banc de pierre','Un banc. Pour qu’il attende son brouillard assis. Ça, c’est utile. Ça, je sais faire.','Je t’ai fait un banc. Pour tes trucs flous. Ils sont beaux, tes trucs flous.']],
 p:'J’ai mis mes lunettes. Ton étang est toujours flou. Mais il est beau. Voilà.',r2:['Michel-Ange… C’est la phrase la plus floue que tu aies jamais dite.','Hmpf. Pousse-toi, que je regarde.','Il y a toute la place.'],
 oa:'Je vais voir l’étang avec Monet, le matin. On cause pas. Une fois, la brume avait la forme d’une épaule. J’ai rien dit. J’ai pris des notes.',ob:'Michel-Ange a vu une épaule dans la brume. Il croit que je n’ai pas remarqué. J’ai peint la brume, et l’épaule, et lui qui la regardait.'},
{k:'poussiere',i:1,r:['Ta poussière de marbre, au soleil, est rose.','C’est de la poussière.','Regarde. Elle danse.','…Hmpf. Je balaierai demain.'],
 a:'J’ai pas balayé, à cause de Monet. Vers quatre heures, ça brille dans l’atelier. C’est idiot. Je m’assois et je regarde.',b:'J’ai montré à Michel-Ange que sa poussière dansait. Il n’a plus balayé depuis. On ne voit plus ses pieds, mais il est heureux.'}],
'basalte galet':[
{k:'epave',i:1,r:['J’ai trouvé une statue au fond de l’eau !','Elle est de qui ?','Des bernacles, surtout. Et d’un poulpe, pour le chapeau.','Hmpf. Y a de l’idée.'],
 a:'Cousteau m’a remonté une pierre du fond. La mer l’avait taillée. Trois cents ans de travail, sans marteau. J’ai trouvé ça humiliant et magnifique.',b:'Michel-Ange a félicité la mer pour une pierre polie. Il lui a dit : « Continue. » Elle continue.'},
{k:'plonge',r:['Moi, l’eau, c’est non.','Même jusqu’aux genoux ?','…Jusqu’aux chevilles.','Je note : Michel-Ange, moins dix centimètres. C’est une première mondiale !'],
 a:'J’ai mis les pieds dans l’eau. Cousteau a crié « Bravo ! » si fort que j’ai failli tomber. Dix centimètres. J’y retournerai pas. Demain, peut-être.',b:'Grande plongée de Michel-Ange : dix centimètres ! Il a gardé son chapeau et son air fâché. Un petit poisson lui a chatouillé l’orteil. Il a presque souri.'}],
'brume lilas':[
{k:'nuit',r:['Tu peins encore ? Il fait nuit, Claude.','Je peins ta lampe. Elle fait un petit soleil qui marche.','Il est minuit passé.','C’est pour ça. À midi, on ne le remarquerait pas.'],
 a:'Monet a peint ma ronde : un point jaune, dans beaucoup de bleu. Je ne savais pas qu’on me voyait d’aussi loin.',b:'La lampe de Florence passe d’une maison à l’autre, et la nuit change de couleur sur son chemin. J’ai manqué de jaune.'},
{k:'yeux',i:1,r:['Mes yeux fatiguent, Florence. Je vois tout un peu flou.','C’est grave ?','Pour un notaire, oui. Pour moi, c’est lundi.','Repos quand même. Vingt minutes. Avec une compresse.'],
 a:'J’ai soigné les yeux de Monet : du repos, de l’eau fraîche. Il a peint la compresse. Elle est très réussie. Elle ressemble à un nuage.',b:'Florence m’a mis une compresse sur les yeux. Dessous, c’était orange, avec des bords verts. J’aurais voulu y rester plus longtemps.'}],
'brume galet':[
{k:'phare',i:1,r:['J’ai vu ta lampe depuis la mer, cette nuit.','Tu étais en mer ? Sans bonnet ?','J’ai cru que c’était un phare.','C’était une infirmière. Et elle est très mécontente.'],
 a:'Cousteau se sert de ma lampe comme d’un phare. J’ai dû changer ma ronde. Je passe deux fois devant la plage, et je tousse très fort.',b:'Je rentre au port en suivant Florence. C’est le seul phare au monde qui m’attend sur le quai avec une serviette et une tisane.'},
{k:'lucioles',i:1,r:['Au fond de la mer, il y a des poissons qui brillent.','Comme des lucioles ?','Avec des dents.','… Des lucioles qui n’ont pas dormi. Il leur faut une tisane.'],
 a:'Cousteau m’a parlé de poissons qui fabriquent leur propre lampe. Des confrères. J’aimerais leur demander s’ils ont mal au front.',b:'Florence veut envoyer de la tisane aux poissons des abysses. J’ai étudié la question. C’est la première expédition pour laquelle je manque de tasses.'}],
'basalte brume':[
{k:'dos',i:1,r:['Montre-moi ce dos.','Il va très bien, mon dos.','Alors ramasse ce caillou.','…Il est très bien par terre, ce caillou.'],
 a:'La Nightingale m’a fait asseoir. J’ai dit que j’avais pas mal. Elle a attendu. Elle attend mieux que le marbre, cette femme. J’ai pris la tisane.',b:'Michel-Ange n’a jamais mal nulle part. C’est écrit dans son dossier, à toutes les pages, de plus en plus fort.'},
{k:'veilleuse',r:['T’es passée trois fois devant l’atelier, cette nuit.','Tu ne dormais pas.','Je réfléchissais. Fort.','J’ai entendu. Avec un marteau.'],
 a:'La nuit, je tape, et sa lampe s’arrête devant la fenêtre. Elle dit rien. J’arrête au bout d’un moment. C’est pas elle qui décide. C’est mon bras.',b:'Quand Michel-Ange n’arrive pas à dormir, il sculpte. Je reste un moment sous sa fenêtre avec ma lampe. Le marteau ralentit, et puis il s’arrête.'}]
},
/* ---------- les fables de La Fontaine : une par habitant ---------- */
fables:{
noisette:['Un marchand de patates, assis sur son trésor,\ncriait à tout venant : « C’est meilleur que de l’or ! »','On rit, puis l’on goûta. Le soir, plus une frite.\nQui parle avec amour n’a pas besoin de suite.','Plus une frite ! C’est exactement comme ça que ça s’est passé !','La Fontaine a mis mes patates en vers. Je les vends deux sous de plus. Trois si on connaît la fin par cœur.'],
lilas:['Un peintre poursuivait un rayon sur l’étang ;\nle rayon se sauvait, l’autre courait d’autant.','La nuit tomba. « Perdu ! » soupira le bonhomme.\nLe rayon dormait là, sur sa toile, tout comme.','Tout comme… Oui. C’est doux, ça.','Dans la fable de La Fontaine, le rayon finit par dormir sur ma toile. J’ai soulevé la toile, ce matin. On ne sait jamais.'],
galet:['Un marin demandait à la mer ses secrets.\n« Viens les prendre », dit-elle. Il plongea sans apprêts.','Il revint plein d’algues, et plus savant qu’un livre.\nQui veut comprendre un monde accepte de le suivre.','Et plein d’algues ! C’est très documenté !','J’ai lu ma fable à la mer. Elle a fait une vague de plus que d’habitude. Je crois qu’elle s’est reconnue.'],
basalte:['Un sculpteur grommelait du matin jusqu’au soir.\nUn moineau, pas peureux, vint chez lui pour s’asseoir.','L’homme gronda : « Va-t’en ! », puis tailla… un perchoir.\nLes cœurs les plus bourrus gagnent à se faire voir.','C’est pas un perchoir. C’est une chute de marbre. Avec des miettes dessus.','Il a raconté l’histoire du moineau. À tout le monde. J’ai une réputation. …Le moineau va bien, merci.'],
brume:['Une dame à la lampe, en traversant la nuit,\ncomptait les endormis et marchait sans un bruit.','« Et toi, dit le hibou, qui veille sur ta tête ? »\nUn village entier dort, et chacun s’inquiète.','Oh… Il a une question très juste, ce hibou.','Depuis la fable de La Fontaine, on laisse des petites bougies aux fenêtres sur mon passage. Je fais semblant de ne pas savoir pour qui.'],
pepin:['Un jardinier parlait à son poirier penché :\n« Droit, Monsieur ! » L’arbre, lui, faisait l’effarouché.','L’homme se pencha donc, et vit mûrir la poire.\nQui change un peu d’avis récolte la victoire.','Je ne me suis pas penché. Je me suis incliné. C’est différent.','La Fontaine affirme que je change d’avis. C’est faux, je n’ai jamais changé d’avis. Enfin, une fois. Bon, tous les printemps.'],
mirabelle:['Un sage au bord de l’eau ne faisait rien du tout.\n« Paresseux ! » dit la pie en courant n’importe où.','Le soir, elle avait vu mille choses, très vite ;\nlui, une libellule. Il lui en fit visite.','… (Il sourit très longtemps.)','La fable de La Fontaine parle d’une libellule. Je l’ai cherchée pour la lui lire. Elle m’attendait.'],
praline:['Un pâtissier bâtit un palais tout en crème,\net pleura de le voir mangé le jour même.','« Console-toi, lui dit un enfant barbouillé :\nles palais des rois morts, qui les a digérés ? »','Digérés ! C’est la plus belle définition de l’architecture !','J’ai écrit la fable de La Fontaine sur un gâteau. En sucre glace. On l’a mangée avant la rime. Je suis comblé.'],
cabestan:['Un grand explorateur, au bout de la banquise,\nplanta là son drapeau, son nez rouge et sa bise.','Un manchot demanda : « Et maintenant, monsieur ? »\nIl rentra. Un bon feu vaut un pôle, ou bien mieux.','Il était très impoli, ce manchot. Mais il avait raison.','La Fontaine a rencontré mon manchot ! Ou un cousin. Même démarche, même façon de poser les questions qui dérangent.'],
griotte:['Un conteur racontait si bien le loup, la nuit,\nqu’il finit par avoir peur de son propre bruit.','Il courut chez un loup lui demander de l’aide.\nLe loup lut une histoire. Il n’est meilleur remède.','Je n’ai pas eu peur. J’ai fait semblant. Sous la couverture.','Dans la fable de La Fontaine, le loup me lit une histoire. J’ai laissé un livre à l’orée du bois. Ce matin, il y avait un marque-page.'],
boussole:['Un faiseur de cartons, qui savait l’univers,\nse perdit en allant chercher deux poireaux verts.','« Quoi, vous ? » dit le marchand. « C’est que, dit-il, ma route\npasse par la Chine. » On a tous droit au doute.','C’était un détour ! Un détour justifié !','La Fontaine a mis mes poireaux dans une fable. J’ai refait le trajet : par la Chine, c’est quand même un peu plus long.'],
cerfeuil:['Un savant mit un nom sur chaque fleur du bois.\nUne herbe dit : « Et moi ? » Il se tut cette fois.','Il s’assit, l’écouta jusqu’à la nuit venue.\nOn nomme bien les gens quand on les a connus.','… Je crois que je sais de quelle herbe il parle.','J’ai cherché l’herbe de la fable. Je l’ai trouvée. Je ne lui ai pas mis d’étiquette. On se voit le mardi.'],
sesame:['Un roi des évadés, enfermé dans sa caisse,\nen sortit sans un bruit, par ruse et par souplesse.','Mais un ami lui prit la main : il s’arrêta.\nDe tous les nœuds, c’est là le seul qu’il ne défit pas.','Hé ! Il a trouvé mon point faible !','La Fontaine a trouvé le seul nœud que je ne défais pas. J’ai essayé, pour voir. J’ai gardé la main.'],
aurore:['Un savant regardait les lunes, le nez haut ;\nil ne vit pas le puits, mais il y vit de l’eau.','Dans l’eau dansait la lune. « Oh ! dit-il, la voisine ! »\nQui tombe avec esprit fait bonne et belle mine.','Je n’étais pas tombé. J’observais par en dessous.','La Fontaine a raconté l’histoire du puits. J’ai pourtant noté des choses très intéressantes, au fond. Il y a un écho en italien.'],
majolique:['Pour nourrir son grand four, un potier brûla tout :\nla chaise, l’armoire, et le lit jusqu’au bout.','Un beau plat en sortit. Il mangea la soupe à terre.\nIl faut garder un siège, et sa passion entière.','J’ai gardé un tabouret, tout de même !','Depuis la fable, tout le monde m’offre des chaises. J’en ai onze. Je te jure que je ne les brûlerai pas. Pas les onze.'],
givre:['Un homme aimait la neige et lui tendait les doigts.\n« Je fonds », dit le flocon. « Je sais. Reste une fois. »','Il en garda l’image et sourit tout l’été.\nOn retient bien les gens sans les avoir gardés.','Excuse-moi. J’ai un flocon dans l’œil.','La Fontaine a écrit mon flocon en quatre vers. J’ai photographié la feuille. C’est ma plus belle photo de neige sans neige.'],
eiffel:['Un ingénieur monta sa tour jusqu’aux nuages.\n« Trop haut ! Trop laid ! » criaient les sages des villages.','Vingt ans après, chacun s’y donnait rendez-vous.\nLaisse passer le vent, et les avis surtout.','C’est… exactement le principe de la structure.','La Fontaine a compris ma tour : le vent passe, les avis aussi. J’ai fait graver ça sous un boulon. On ne le voit pas. Je sais qu’il y est.'],
curie:['Une dame cherchait dans un tas de cailloux\nune lueur cachée. On la croyait chez les fous.','Un soir, dans le hangar, la nuit devint bleutée.\nLa patience est un feu qui prend sans allumettes.','Bleutée, oui. Il a bien vu.','La Fontaine m’a demandé ce que j’avais ressenti, ce soir-là. J’ai dit : « C’était joli. » Il en a fait un vers. Moi, une note de bas de page.'],
verne:['Un rêveur sur son quai partait pour d’autres mondes ;\nson encrier roulait sous les vagues profondes.','« Mais tu n’as pas bougé ! » lui dit un matelot.\n« Regarde donc mes pieds. » Ils étaient tout dans l’eau.','Ils étaient trempés, c’est vrai ! Au chapitre trois !','La Fontaine a immortalisé mes pieds mouillés. Je lui ai répondu par une lettre, postée depuis le centre de la Terre. Enfin, depuis ma cave.'],
vinci:['Un génie avait fait le plan d’une fourchette,\nd’un char, d’un perroquet, d’une paire de lunettes.','« Et ton dîner ? » lui dit son estomac. « Demain. »\nQui fait tout à la fois meurt quelquefois de faim.','C’est injuste. J’ai dessiné un très beau dîner.','La Fontaine se moque de moi. J’ai voulu lui répondre, mais en chemin j’ai inventé une charnière. Rappelle-moi ce que je disais ?'],
cleopatre:['Une reine exigeait que la mer se retire.\nLa mer vint à ses pieds, mais pour la faire rire.','« C’est bien, dit-elle alors. Tu m’as fait révérence. »\nPour garder la couronne, il faut de l’élégance.','La mer s’est retirée. Six heures plus tard. Elle est lente, voilà tout.','La Fontaine a écrit que la mer m’avait fait rire. C’est exact. Il n’aurait pas dû le voir. Je lui ai offert une datte pour son silence, il l’a mise en vers.'],
einstein:['Un savant cherchait l’heure, et sa pipe, et sa rue ;\nune enfant le mena par la main, tout émue.','« Je connais l’univers, dit-il, à peu de chose… »\n« Oui. Mais ta porte est bleue. » Il lui offrit une rose.','Elle est bleue ? Tiens ! Ça va beaucoup m’aider.','Grâce à La Fontaine, je sais que ma porte est bleue. J’ai aussi retrouvé ma pipe. Elle était dans la fable.'],
hugo:['Un vieux lion d’écrivain rugissait des romans.\nUne fourmi lui dit : « Et moi, j’y suis ? » « Dedans.','Page mille, au soleil, avec ta miette ronde. »\nLe grand cœur est celui qui loge le petit monde.','La fourmi a droit à un chapitre entier, à présent. Elle le méritait.','Je suis un vieux lion, paraît-il. J’ai rugi tout seul devant ma glace. La fourmi m’a demandé de baisser un peu.'],
chaplin:['Un vagabond glissa sur une peau de fruit,\nsalua le trottoir et repartit sans bruit.','Le trottoir, depuis lors, attend qu’il se présente.\nTomber avec tendresse est une chose savante.','(Il retire son chapeau, glisse, et salue La Fontaine depuis le sol.)','(Il mime la fable en entier. À la fin, il joue aussi le trottoir. C’est le trottoir le plus touchant que tu aies vu.)'],
baker:['Une étoile dansait plus vite que l’orchestre.\n« Attendez ! » dit la flûte, essoufflée et pédestre.','Elle prit par la main la flûte et le tambour.\nBriller, c’est amener les autres au grand jour.','Oh, mon chou ! Viens là que je t’embrasse !','Je chante la fable de La Fontaine en rappel, maintenant ! La flûte pleure à chaque fois. Elle dit que c’est la buée.'],
mozart:['Un petit musicien, plus vif qu’une alouette,\najoutait une note à chaque pirouette.','« Trop de notes ! » dit l’Empereur. L’enfant, poli :\n« Laquelle ôter, Sire ? » On en cherche une, depuis lui.','On cherche toujours ! J’ai vérifié, elles servent TOUTES !','La Fontaine m’a mis en fable ! Je l’ai mise en musique, puis il a remis la musique en fable. On ne peut plus s’arrêter. Au secours. Encore !']},
/* ce que La Fontaine en dit au joueur : {x} = le nom de l'habitant */
fab:['J’ai lu ma fable à {x}, tout à l’heure. J’avais les mains moites. On ne sait jamais comment un lion va prendre une histoire de lion.','J’ai une fable sur {x}. Je l’ai commencée en marchant, et finie dans un fossé. L’inspiration regarde rarement où elle met les pieds.','{x} m’a inspiré quatre vers. J’en avais écrit huit. Les quatre autres se sont enfuis, une histoire de fourmis et de miettes.','Tu connais la fable de {x} ? Prête l’oreille au vent, on se la répète déjà d’un buisson à l’autre.'],
/* ---------- rien de nouveau entre eux : une remarque, une réponse ---------- */
dit:{
noisette:['J’ai trouvé une patate en forme de canard. Je n’ose pas la cuire.','Ce matin, j’ai offert un navet au facteur. Il a rougi.','J’ai rangé mes poireaux par ordre de politesse.'],
lilas:['L’ombre de cet arbre est passée au violet pendant que je clignais.','J’ai peint le vent, ce matin. Il est revenu voir.','Un canard a traversé ma toile. Je l’ai gardé.'],
galet:['Un crabe m’a suivi jusqu’ici. Ne vous retournez pas.','La mer a dit quelque chose, ce matin. Je n’avais pas de crayon.','J’ai appris à une étoile de mer à faire bonjour. Elle est un peu raide.'],
basalte:['J’ai donné un coup de marteau à côté. C’est mieux comme ça.','Y a un caillou qui me regarde depuis lundi.','J’ai souri ce matin. C’était un éternuement.'],
brume:['Cette nuit, un hérisson ronflait devant la troisième maison.','J’ai compté les étoiles et les couvertures. Il manque une couverture.','Une luciole m’a accompagnée. Elle fait très bien les virages.'],
pepin:['J’ai une asperge qui prend de grands airs.','Mon poirier a fait une fleur hors saison. Je ne l’ai pas grondé.','J’ai retrouvé mon sécateur. Il était dans ma main.'],
mirabelle:['J’ai regardé tomber une feuille, du début à la fin.','Un écureuil m’a pris pour un arbre. J’en suis très fier.','J’ai oublié quel jour nous sommes. C’est une excellente journée.'],
praline:['J’ai rêvé d’un escalier en nougatine. J’ai glissé à la douzième marche.','Mon soufflé est retombé avec une grâce infinie.','J’ai mis une pincée de sel dans le sucre. On ne parle que de ça.'],
cabestan:['J’ai mis deux chaussettes à chaque pied, au cas où la plage se refroidirait.','Le vent tourne. Je l’ai senti dans ma moustache.','J’ai planté un drapeau sur la colline. Une taupe l’a déplacé.'],
griotte:['J’ai croisé un chat sans bottes. Il avait l’air de chercher quelqu’un.','Il était une fois… et puis j’ai perdu la page.','Une citrouille m’a regardé drôlement. Il n’était que midi.'],
boussole:['L’île mesure trois pas de plus qu’hier. J’ai de nouvelles chaussures.','J’ai trouvé un sentier qui ne mène nulle part. J’y suis allé, c’est charmant.','Mon compas a fait un rond parfait. Je n’ose plus m’en servir.'],
cerfeuil:['Une marguerite a perdu un pétale. J’ai corrigé sa fiche.','J’ai salué une fougère. C’était un plumeau.','J’ai classé mes chaussettes. Il reste une espèce unique.'],
sesame:['J’ai fait disparaître mon chapeau. Je le cherche depuis mardi.','Je me suis enfermé dehors. C’est nettement plus difficile.','Une colombe a démissionné, ce matin. Elle a pris le foulard.'],
aurore:['J’ai vu une étoile bouger. C’était un moustique.','J’ai laissé tomber ma tartine. Elle a mis le temps prévu.','La Lune avait un petit air penché, hier soir.'],
majolique:['J’ai fait un plat si réussi que le lézard cherche la sortie.','Mon four a toussé. J’ai dit : « À tes souhaits. »','J’ai de l’argile jusque dans les idées.'],
givre:['J’ai trouvé un flocon presque carré. Il s’est excusé et il a fondu.','J’ai photographié une goutte. Elle a tenu la pose jusqu’au bout.','Mes doigts sont gelés et je suis très content.'],
lafontaine:['Le corbeau a changé de fromage. Le renard est tout désorienté.','J’ai dormi sous un chêne. Un gland m’a réveillé avec beaucoup d’à-propos.','La tortue est arrivée. Je ne me rappelle plus de quoi c’était, la course.'],
eiffel:['J’ai compté les marches de ma maison. Il y en a trois. Elles sont excellentes.','Un oiseau niche dans ma tour. Il n’a demandé aucun permis.','J’ai resserré une chaise. Elle me l’a rendu en confort.'],
curie:['J’ai pesé une plume. Il a fallu que je retienne mon souffle.','Mon expérience a raté d’une façon très prometteuse.','J’ai retrouvé un sandwich dans mes notes. Page quarante.'],
verne:['J’ai vu passer un nuage en forme de sous-marin. Ou l’inverse.','J’ai fait le tour de ma chambre en huit minutes. Record battu.','J’ai inventé une machine à remonter les chaussettes.'],
vinci:['J’ai commencé onze choses ce matin. Demandez-moi laquelle est la soupe.','Une mouche a étudié mon tableau. Elle s’est posée sur la meilleure partie.','J’ai dessiné un oiseau. Il est reparti par la marge.'],
cleopatre:['Une mouette m’a volé un gâteau. J’ai admiré l’audace.','J’ai fait la sieste sur un ton très officiel.','Le vent a décoiffé ma perruque. Il sera jugé demain.'],
einstein:['J’ai mis mes deux chaussettes au même pied. L’autre se sent plus libre.','J’ai cherché mes lunettes avec mes lunettes.','J’ai eu une idée dans l’escalier. Elle est restée à l’étage.'],
hugo:['J’ai écrit une phrase si longue qu’elle a pris un goûter au milieu.','Un enfant m’a demandé si ma barbe était un pull.','J’ai barré un mot. Il m’a manqué, je l’ai remis.'],
chaplin:['(Il raconte avec les mains un combat épique contre une chaise pliante.)','(Il sort un sandwich de son chapeau, et le chapeau du sandwich.)','(Il marche sur son lacet, s’excuse, et cède le passage à son autre pied.)'],
baker:['J’ai chanté dans la cuisine, et la casserole a pris la deuxième voix !','J’ai perdu une plume. Un moineau la porte, il est magnifique.','J’ai dansé avec le balai. Il conduit très mal.'],
mozart:['La porte de l’étal grince en si bémol. Je suis passé douze fois !','J’ai écrit un air pour les canards. Ils veulent le refaire en plus vite.','J’ai éternué en mesure. On m’a demandé un rappel.']},
rep:{
noisette:['Ça, ça mérite une petite patate chaude.','Tu m’en diras tant ! Je vais le raconter à toute la file.'],
lilas:['C’est joli. De quelle couleur, exactement ?','Attends, ne bouge pas, tu l’as dit avec une très belle lumière.'],
galet:['Formidable ! Tu me le refais devant la caméra ?','J’ai vu un mérou faire exactement la même tête.'],
basalte:['Hmpf. …Raconte la suite.','C’est n’importe quoi. Continue.'],
brume:['Et tu as bien dormi, avec tout ça ?','Assieds-toi un instant. Voilà. Maintenant, tu peux reprendre.'],
pepin:['De mon temps, le roi en aurait fait une fête.','Patience. Ces choses-là mûrissent en octobre.'],
mirabelle:['Oui… On peut rester un moment à y penser.','Voilà qui remplit très bien une journée.'],
praline:['Avec un peu de crème, ce serait parfait.','J’en ferais volontiers une pièce montée !'],
cabestan:['Au pôle, personne n’aurait osé.','Tu avais des provisions, au moins ?'],
griotte:['Et ils vécurent heureux ?','Attends, je cherche où mettre le loup, là-dedans.'],
boussole:['Où ça, exactement ? Il me faut l’endroit.','Je vais l’ajouter sur la carte. En tout petit.'],
cerfeuil:['Fascinant. C’est une espèce que je n’avais pas.','Je note. Tu peux répéter plus lentement ?'],
sesame:['Et le plus beau, c’est que tu n’as rien dans les manches !','Je connais le truc. Mais je ne dirai rien.'],
aurore:['Tu l’as observé combien de fois ? Une seule ne suffit pas.','On ne me croirait pas non plus. J’ai l’habitude.'],
majolique:['Ça ferait un très beau fond d’assiette.','Il m’a fallu seize ans pour en arriver là.'],
givre:['Oh ! Tu as pu faire une photo ?','C’est unique au monde. Enfin, comme tout le reste.'],
lafontaine:['J’entends une morale qui arrive. Elle est essoufflée.','Et le renard, il en pense quoi ?'],
eiffel:['Intéressant. Et ça tient debout ?','Je peux te faire un plan, si tu veux.'],
curie:['Il faudrait recommencer, pour être sûr.','Très bien. Et la deuxième fois ?'],
verne:['Quel premier chapitre !','J’avais prévu ça, mais pour dans cent ans.'],
vinci:['Attends, je dessine. … Voilà. Pardon, tu disais ?','Je m’étais toujours posé la question. À l’envers.'],
cleopatre:['Je t’autorise à en être fier. Un quart d’heure.','On a bâti des temples pour moins que cela.'],
einstein:['C’est relatif. Mais c’est drôle dans tous les cas.','Et si c’était l’inverse ? Pense-y en marchant.'],
hugo:['Tu viens de résumer deux cents pages. Je suis un peu vexé.','Comme c’est humain. Même quand ça ne l’est pas.'],
chaplin:['(Il hoche la tête avec tant de sérieux que son chapeau tombe.)','(Il applaudit sans bruit, du bout des doigts.)'],
baker:['Ha ! Avec un tambour derrière, on en fait un numéro !','Tu es un amour. Recommence, plus fort !'],
mozart:['Tu l’as dit en do ! Redis-le en fa !','Tra la la, et ensuite ? ET ENSUITE ?']},
/* deux habitants fâchés qui se croisent */
boude:[['Hum.','Hum.','Je n’ai rien dit.','Moi non plus.'],['Tiens. Il y a du vent.','Oui. Un vent très frais.','Je parlais au vent.'],['Je passais.','Eh bien, passe.','Je passe LENTEMENT.']]
};

/* C22 — Une idée au passage. La suite 0 arrive sans intervention, les suivantes
   correspondent aux deux conseils donnés à a. Les clés des scènes restent stables. */
{
 const histoire=(duo,k,r,a,b,c,suites)=>{
  const suite=suites.map(([r,a,b],i)=>({k:k+'.'+i,r,a,b}));
  window.RELATIONS.duos[duo].splice(1,0,{k,r,a,b,c,suite})
 };
 histoire('noisette lilas','enseigne',
 ['Claude, on me demande tous les jours ce que je vends. Tu me ferais une enseigne ?','Bien sûr. Je vois un matin de brume, des reflets mauves…','Je vends des pommes de terre.','Oui. Au premier plan.'],
 'Il a mis son chevalet devant la boutique. Il me reste une chance de choisir le modèle.','Antoine voudrait une enseigne qu’on reconnaît de loin. Moi, j’aimerais qu’on ait envie de s’approcher.',
 [['La plus grosse patate','Je vais chercher Berthe. Oui, elle a un prénom.'],['Peins plutôt le vendeur','Il va falloir que je trouve mon beau tablier.']],[
 [['Il y a un trou dans ton tableau, Claude.','Glisse une pomme de terre dedans.','Oh ! Et quand je la vends ?','Tu changes d’enseigne.'],'Je change le modèle à chaque vente. Les clients restent pour voir la suite.','C’est ma première nature morte qui se renouvelle toute seule.'],
 [['Berthe ne tient pas sur la planche.','Alors je vais en peindre la moitié.','Et l’autre moitié ?','Sur la porte. Ferme un peu, tu vas voir.'],'Tu avais raison pour Berthe. Les gens ferment ma porte pour la voir entière. Même en entrant.','Pour une fois, mon tableau a des gonds.'],
 [['Ne bouge plus, Antoine.','Même pas pour servir ?','Surtout pas. Tu souris juste avant de dire le prix.','C’est mon meilleur moment.'],'Ton idée de portrait était bonne. On me demande déjà si le tablier est à vendre.','J’ai laissé une place pour le prix. Il change plus souvent que son sourire.']
 ]);
 histoire('brume lilas','veille',
 ['Claude, une enfant a peur du noir. Tu pourrais lui peindre une nuit qui rassure ?','Qu’est-ce qu’elle voit de son lit ?','Un grand carré noir.','Alors commençons par une petite lumière.'],
 'Je voudrais lui apporter un détail à peindre. Quelque chose qu’elle reconnaîtra.','Florence me demande une nuit assez petite pour tenir sur une table de chevet.',
 [['Ta lampe de ronde','Je la poserai près de sa fenêtre.'],['Une luciole','J’en ai vu une dans les roseaux. Je vais lui montrer le chemin.']],[
 [['Elle a mis le tableau sous son oreiller.','Mais elle ne le voit plus !','Elle dit que maintenant, c’est la nuit qui dort.'],'Je suis sortie sur la pointe des pieds. On ne réveille pas la nuit.','J’ai peint six couches de bleu. Elle a trouvé la septième en fermant les yeux.'],
 [['Tu as peint ma lampe deux fois ?','Non, une fois. Le reste, c’est le reflet de la vraie sur le verre.','Elle saura quand je passe.'],'Comme tu me l’as proposé, j’ai levé ma lampe. Une petite main a répondu derrière la vitre.','Ce tableau s’allume tous les soirs à l’heure de la ronde.'],
 [['La luciole est repartie, Claude.','Pas avant d’avoir signé. Regarde, là.','Ce point vert ?','C’est elle qui a choisi la place.'],'Ta luciole a fait une heureuse. Maintenant, elle attend la nuit pour chercher ses sœurs.','J’ai laissé une seule touche de vert. C’est la plus petite signature que je connaisse.']
 ]);
 histoire('noisette cleopatre','couronne',
 ['Majesté, une pomme de terre de mon étal a trois couronnes.','Ce sont des germes, Antoine.','Elle a pourtant droit à un titre.','Je vous écoute.'],
 'Elle plaisante, mais elle attend vraiment que je lui propose un titre.','Il a aligné ses légumes par ordre de taille. J’ai connu des cours moins disciplinées.',
 [['Reine du potager','Il me faut un trône. Une cagette fera l’affaire.'],['Ambassadrice de la purée','Je vais prévenir les cuisines. Pas de geste brusque.']],[
 [['J’ai planté la prétendante.','Sans attendre mon décret ?','Elle commençait à faire des racines.','Voilà au moins une dynastie solide.'],'Je guette les premières feuilles de la famille royale.','Je lui ai accordé un lopin de terre. Elle en a aussitôt pris possession.'],
 [['La reine du potager vous reçoit.','Sur une cagette ?','En bois véritable.','Je réclame une audience privée.'],'Ton titre lui va si bien que je refuse de la vendre.','J’ai salué une pomme de terre ce matin. Nous étions seules. Enfin, je le croyais.'],
 [['Notre ambassadrice de la purée est revenue des cuisines.','Entière ?','Oui. Elle a négocié la libération de six carottes.','Je lui confie les affaires étrangères.'],'Grâce à ton idée, il y a sept légumes en liberté dans ma boutique.','Je ne sais pas ce qu’elle a dit au cuisinier. Il a servi du riz.']
 ]);
 histoire('baker chaplin','rappel',
 ['Charlie, on a un problème. Ils applaudissent avant la fin du numéro.','(Il salue, attend, puis recommence à saluer.)','Justement. On ne rentrera jamais chez nous.'],
 'Il nous faut une sortie de scène. Si possible avant le petit déjeuner.','(Il montre la sortie, puis ses chaussures. Elles refusent.)',
 [['Sortez à reculons','On donnera l’impression d’arriver. J’adore !'],['Faites entrer le public','Je leur laisse le premier pas.']],[
 [['On a oublié de fermer le rideau.','(Il prend le rideau par la main et le raccompagne en coulisses.)','Bravo. Maintenant ils applaudissent le rideau.'],'Le rideau a eu droit à son premier rappel. Charlie est fou de jalousie.','(Il tend un bouquet au rideau et reprend discrètement une fleur.)'],
 [['Encore trois pas en arrière… deux… un…','(Il franchit la porte à reculons et frappe de l’extérieur.)','Charlie, surtout, n’entre pas !'],'Ta sortie à reculons a marché. Le public nous a attendus de l’autre côté.','(Il rembobine sa démarche, jusqu’à retrouver son chapeau.)'],
 [['À vous de danser, mesdames et messieurs !','(Il s’assied au premier rang et applaudit.)','Charlie ! Tu as applaudi avant la fin !'],'Avec ton idée, j’ai découvert un danseur formidable au dernier rang. Il vendait les billets.','(Il fait mine de déchirer un billet, puis en plie un tout petit danseur.)']
 ]);
 histoire('aurore einstein','minute',
 ['Albert, je parie que je peux compter une minute sans montre.','Parfait. Je vais vérifier.','Avec quoi ?','Ah.'],
 'Je voudrais une mesure indépendante. Albert propose de compter en même temps que moi, plus fort.','Galilée a parié une minute de son temps. Je cherche encore comment la lui rendre.',
 [['Comptez les gouttes','Un bol, un peu d’eau, une épingle. Je m’en occupe.'],['Utilisez un pendule','Je vais emprunter une ficelle. Et une pomme.']],[
 [['J’ai fini !','Moi aussi, mais je ne voulais pas t’interrompre.','Depuis quand ?','Une bonne minute.'],'Nous avons déclaré deux vainqueurs. C’était le seul moyen de finir avant la nuit.','J’ai gagné une minute. Je l’ai passée à attendre Galilée.'],
 [['Soixante gouttes !','Cinquante-neuf, Galilée.','Tu en as raté une.','Non. Deux sont tombées ensemble. Elles se tenaient la main.'],'Ton bol fonctionne très bien. Je referai l’essai dès qu’Albert aura fini de sécher ses notes.','Nous sommes en désaccord sur une goutte. C’est très peu pour un océan de questions.'],
 [['La pomme ne se balance plus.','Il lui manque un morceau.','Albert…','Je voulais savoir si une pomme plus légère irait plus vite.'],'Ta ficelle a tenu. C’est la pomme qui a souffert.','Le résultat de l’expérience ? Un peu acide.']
 ]);
}
