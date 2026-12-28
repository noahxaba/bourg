/* ===== Première rencontre avec un habitant : les gestes et le rythme =====
   Rien que du mouvement ici : aucun texte, aucune règle. La scène est menée par meetShow (section « Première rencontre » de index.html). Le jeu marche sans ce fichier.
   RENCONTRE.T : durée de chaque temps, en secondes. RENCONTRE.maison[tempérament] : sa façon de regarder la maison. RENCONTRE.geste[id sans « h_ »] : [durée, dessin, effet] = ce qu'il fait pour se présenter.
   dessin(R, q, u) : q = secondes écoulées, u = avancement de 0 à 1. R est celui du moteur d'animations (voir OCC et MICRO) : hx, hy = tête ; tx, ty = buste (un pixel ou deux au plus) ; eye, mouth = visage ;
     k = pose de la planche d'origine (5_9 et 6_2 : signe de la main ; 6_3 : bras levés ; 6_4 : bras tendu ; 3_9 et 3_10 : mains devant soi) ; pr = objet tenu (PROPS) ; tilt = second dessin de l'objet.
     Jamais de membre repeint (demande de Noah).
   effet(q) : rend l'instant à montrer dans VIE_FX[id] (l'oiseau, les cartes, les notes…), ou null pour ne rien montrer.
   Tout nouvel habitant doit avoir sa ligne ici ; sans elle, il fait un simple signe de tête. */
window.RENCONTRE=(()=>{
const bat=(q,p,on)=>q%p<on,saut=(q,a,b,h)=>q<=a||q>=b?0:Math.sin((q-a)/(b-a)*Math.PI)*h;
return{
T:{voir:.85,pose:.3,salut:1.35,maison:2.3},
/* il découvre la maison, puis revient vers le joueur (la tête se tourne toute seule vers l'une, puis vers l'autre) */
maison:{
gai(R,q){R.eye=q<.5?'':q<1.1?'grand':'joie';R.mouth=q>.45&&q<1?'o':'sourire';R.hy=q>1.6&&q<1.8||q>1.95&&q<2.1?1:0},
vif(R,q){R.eye=q<.4?'':q<1?'grand':'joie';R.mouth=q<.4?'':q<1?'o':'rire';R.ty=R.hy=q>.4&&q<.75?-1:0;R.bob=saut(q,1.15,1.45,3)},
doux(R,q){R.eye=q<.7?'':'doux';R.mouth='sourire';R.hx=q>.9&&q<1.7?1:0},
digne(R,q){R.ty=q<1.5?-1:0;R.hy=q<1.5?-1:q<2?1:0;R.eye=q>1.5&&q<2?'ferme':'';R.mouth=q<1?'plat':'sourire'},
/* il ne le dira pas, mais il la trouve bien */
bougon(R,q){R.eye=q<1.2?'bougon':'';R.mouth=q<1.2?'moue':q<1.7?'plat':'sourire';R.hx=q>.5&&q<1.2?1:0;R.hy=q>1.5&&q<1.75?1:0}},
geste:{
/* Parmentier choisit sa plus belle pomme de terre dans le panier, et la tend */
noisette:[2.6,(R,q)=>{if(q<1.1){R.pr='panier';R.eye='bas';R.hy=q<.9?2:1;R.ty=1;R.hx=bat(q,.5,.25)?1:0}else{R.k='6_4';R.eye='joie';R.mouth=q<1.9?'rire':'sourire'}}],
/* Monet recule d'un pouce, plisse les yeux et pose trois touches dans l'air */
lilas:[2.6,(R,q)=>{R.pr='pinceau';if(q<.9){R.tx=R.hx=-1;R.eye='mi';R.mouth='plat'}else if(q<2){R.tilt=bat(q,.36,.18);R.tx=R.hx=R.tilt?1:0;R.mouth='sourire'}else{R.eye='doux';R.mouth='sourire'}}],
/* Cousteau regarde le joueur aux jumelles, alors qu'il est juste là */
galet:[2.4,(R,q)=>{if(q<1.3){R.pr='jumelles';R.k='3_9';R.tx=q<.6?0:1}else{R.eye=q<1.6?'grand':'joie';R.mouth=q<1.6?'o':'rire';R.hy=q>1.7&&bat(q,.24,.12)?1:0}}],
/* Michel-Ange cherche la statue dans le visage du joueur */
basalte:[2.5,(R,q)=>{R.pr='ciseau';if(q<1.4){R.eye='bougon';R.mouth='plat';R.tilt=q>.5&&bat(q,.45,.16);R.hx=R.tilt?1:0;R.spark=R.tilt}else{R.hy=q<1.8?1:0;R.eye=q<1.9?'mi':'';R.mouth='sourire'}}],
/* Nightingale lève sa lampe pour mieux voir */
brume:[2.4,(R,q)=>{R.pr='lanterne';R.ty=R.hy=q>.2&&q<1.2?-1:0;R.eye=q<1.2?'':'doux';R.mouth='sourire';if(q>1.4&&q<1.9)R.hy=1},q=>q],
/* La Quintinie : la révérence apprise à Versailles */
pepin:[2.4,(R,q)=>{const s=q>.4&&q<1.7;if(q<.4||q>1.9)R.pr='poire';R.ty=s?(q<.6||q>1.5?1:2):0;R.hy=s?(q<.6||q>1.5?1:3):0;R.eye=s?'ferme':q>1.9?'joie':'';R.mouth='sourire'}],
/* Thoreau ne bouge plus : un oiseau vient voir, lui aussi */
mirabelle:[3.2,(R,q)=>{R.still=1;R.mouth='sourire';R.eye=q<.6?'':q<2.3?'haut':'joie'},q=>q<1.5?1.9+q:q<2.3?4+q-1.5:Math.min(14.5,12.6+(q-2.3)*2.2)],
/* Carême goûte : il manquait juste un voisin */
praline:[2.5,(R,q)=>{R.pr='fouet';if(q<1){R.tilt=bat(q,.24,.12);R.tx=R.tilt?1:0;R.eye='bas';R.hy=1}else if(q<1.6){R.eye='ferme';R.mouth='plat';R.hy=q<1.3?1:0}else{R.eye='joie';R.mouth='rire';R.hy=bat(q,.3,.15)?1:0}}],
/* Amundsen au garde-à-vous, puis la joie l'emporte */
cabestan:[2.3,(R,q)=>{if(q<1.1){R.ty=R.hy=-1;R.mouth='plat';R.still=1}else if(q<1.9){R.k='6_3';R.bob=saut(q,1.12,1.5,4);R.eye='joie';R.mouth='rire'}else R.mouth='sourire'}],
/* Perrault ouvre son livre à une page blanche */
griotte:[2.6,(R,q)=>{R.pr='livre';R.k='3_9';R.tilt=q>.5&&q<.8;R.eye=q<.8?'bas':q<1.5?'grand':'joie';R.mouth=q<.8?'':q<1.5?'o':'sourire';R.hy=q<.8?1:0;if(q>1.9)R.hx=1}],
/* Mercator vérifie : c'est bien ici */
boussole:[2.4,(R,q)=>{if(q<1.4){R.pr='bous';R.hy=1;R.eye='bas';R.tx=R.hx=q<.5?-1:q<1?1:0}else{R.k=q<2?'6_4':null;R.eye='joie';R.mouth='sourire'}}],
/* Linné examine cette nouvelle espèce à la loupe */
cerfeuil:[2.5,(R,q)=>{R.pr='loupe';if(q<1.5){R.ty=q>.2?1:0;R.hy=q>.2?2:0;R.hx=q>.7&&q<1.2?1:0;R.eye=q>1?'grand':'mi';R.mouth=q>1?'o':''}else{R.eye='joie';R.mouth='sourire';R.hy=q<1.8?1:0}}],
/* Houdini fait passer un paquet de cartes d'une main à l'autre, puis plus rien */
sesame:[2.8,(R,q)=>{if(q<1.9){R.pr=q<.2?'cartes':null;R.k='3_9';R.eye=bat(q,.8,.4)?'gauche':'droite'}else{R.k='6_4';R.eye='clin'}R.mouth='sourire'},q=>q<1.9?q+1:Math.min(5,4+(q-1.9)*1.4)],
/* Galilée lâche deux cailloux ; ils arrivent ensemble, il est ravi */
aurore:[2.7,(R,q)=>{if(q<.7){R.k='6_3';R.eye='haut';R.mouth='plat'}else if(q<1.2){R.eye='bas';R.hy=2;R.ty=1;R.mouth='o'}else{R.eye='joie';R.mouth='rire';R.hy=bat(q,.4,.2)?1:0}},q=>q+.75],
/* Palissy montre son plat au lézard */
majolique:[2.4,(R,q)=>{R.pr='plat';R.k='3_9';R.eye=q<1?'bas':'joie';R.hy=q<1?1:0;R.ty=q>1&&q<1.7?-1:0;R.mouth=q<1?'plat':'sourire'}],
/* Bentley garde un souvenir */
givre:[2.3,(R,q)=>{R.k='3_9';R.pr='photo';R.still=q<1.3;R.eye=q<1.3?'clin':'joie';R.hy=q<1.3?1:0;R.flash=q>1.1&&q<1.24;R.mouth=q<1.3?'':'rire'}],
/* La Fontaine tient déjà une morale ; il la note avant qu'elle file */
lafontaine:[2.6,(R,q)=>{if(q<.9){R.k='3_10';R.eye='haut';R.mouth='plat'}else if(q<1.9){R.pr='carnet';R.k='3_9';R.eye='bas';R.hy=1;R.tilt=bat(q,.3,.15)}else{R.eye='clin';R.mouth='sourire'}}],
/* Eiffel prend ses mesures d'un œil */
eiffel:[2.5,(R,q)=>{if(q<1.3){R.eye='clin';R.tx=q<.65?-1:1;R.hx=R.tx;R.mouth='plat'}else if(q<2){R.pr='carnet';R.k='3_9';R.eye='bas';R.hy=1;R.tilt=bat(q,.3,.15)}else{R.ty=-1;R.eye='joie';R.mouth='sourire'}}],
/* Marie Curie agite sa fiole : la réaction est bonne */
curie:[2.5,(R,q)=>{R.pr='fiole';if(q<.9){R.tx=bat(q,.24,.12)?1:0;R.eye='bas';R.mouth='plat'}else if(q<1.4){R.eye='grand';R.mouth='o'}else{R.eye='joie';R.mouth='sourire';R.hy=q<1.7?1:0}}],
/* Verne : le personnage principal vient d'arriver */
verne:[2.6,(R,q)=>{if(q<.8){R.eye='grand';R.mouth='o';R.hy=-1}else if(q<1.9){R.pr='carnet';R.k='3_9';R.eye='bas';R.hy=1;R.tilt=bat(q,.24,.12)}else{R.eye='joie';R.mouth='sourire'}}],
/* Vinci lâche son oiseau de bois, qui fait le tour et revient */
vinci:[3.1,(R,q)=>{if(q<.25||q>2.75){R.k='6_4';R.eye=q>1?'joie':'';R.mouth='sourire'}else{const a=(q-.25)/2.5*Math.PI*4;R.lk=Math.cos(a)>.3?1:Math.cos(a)<-.3?-1:0;R.eye='haut';R.mouth='o'}},q=>q<.25||q>2.75?null:.45+(q-.25)*1.7],
/* Cléopâtre accorde un signe de tête ; un seul */
cleopatre:[2.6,(R,q)=>{R.pr='eventail';R.tilt=bat(q,1,.5);R.ty=-1;R.hy=q>1.2&&q<1.8?1:-1;R.eye=q<1.2?'mi':q<1.8?'ferme':'';R.mouth='sourire'}],
/* Einstein allait dire quelque chose */
einstein:[2.6,(R,q)=>{if(q<1.3){R.k='3_10';R.eye='haut';R.mouth='plat'}else if(q<1.7){R.eye='grand';R.mouth='o';R.hy=-1}else{R.eye='joie';R.mouth='rire';R.hy=bat(q,.26,.13)?1:0}}],
/* Hugo déclame une phrase entière, sans la dire */
hugo:[2.6,(R,q)=>{if(q<1.7){R.k='6_4';R.eye=q<.9?'haut':'ferme';R.mouth=bat(q,.32,.17)?'rire':'parle'}else{R.eye='doux';R.mouth='sourire';R.hy=q<2?1:0}}],
/* Charlot salue bien bas, perd l'équilibre et fait comme si de rien n'était */
chaplin:[2.8,(R,q)=>{R.pr='badine';if(q<.8){R.ty=2;R.hy=3;R.eye='ferme';R.mouth='sourire'}else if(q<1.6){R.tx=bat(q,.3,.15)?1:-1;R.hx=-R.tx;R.eye='grand';R.mouth='o'}else{R.eye=q<2.1?'':'clin';R.mouth=q<2.1?'plat':'sourire';R.lk=q<2.1?1:0;R.tilt=q>2.1&&bat(q,.3,.15)}}],
/* Joséphine Baker : trois pas, un éclat de rire */
baker:[2.4,(R,q)=>{const b=Math.floor(q/.24);if(q<1.45){R.tx=b%2?1:-1;R.hx=-R.tx;R.sq=b%2;R.bob=Math.abs(Math.sin(q/.24*Math.PI))*1.6}else R.k=q<2.1?'6_3':null;R.eye='joie';R.mouth='rire'}],
/* Noah compte les chaises de la famille */
noah:[2.6,(R,q)=>{if(q<1.5){R.pr='craie';R.tilt=bat(q,.4,.2);R.hx=R.tx=R.tilt?1:0;R.eye='mi';R.mouth='plat'}else{R.eye='joie';R.mouth='rire';R.bob=saut(q,1.5,1.85,3)}},q=>q],
/* Mozart dirige une entrée, puis salue la salle */
mozart:[2.6,(R,q)=>{R.pr='baguette';if(q<1.6){const b=Math.floor(q/.27);R.tilt=b%2;R.tx=[1,0,-1,0][b%4];R.hx=[1,1,-1,-1][b%4];R.hy=b%2;R.eye=q<.8?'ferme':'joie';R.mouth='sourire'}else{R.ty=q<2.3?2:0;R.hy=q<2.3?3:0;R.eye='ferme';R.mouth='sourire'}},q=>q<1.7?q:null]}}
})();
