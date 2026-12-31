/* ===== Un monde vivant dès l'arrivée =====
   Oiseaux, papillons, abeilles, libellules, canards, lucioles, et ce que le passage de chacun laisse derrière lui. Que du dessin :
   aucun gain, aucune collision, rien dans la partie sauvegardée. Sans ce fichier, le jeu tourne comme avant.

   Le jeu l'appelle par `viv()` (section Végétation et vent de index.html), et seulement à ces endroits :
     ents(L,t,dt)   ajoute les bêtes à la liste triée de drawW : elles passent derrière les maisons et les arbres comme tout le monde
     sol(W2S,t,dt)  ce qui se pose par terre ou sur l'eau : sillages, éclaboussures, poisson qui saute
     nuit(W2S,t)    après la teinte de la nuit : les lucioles
     pas(e,x,z)     un pas vient d'être posé (e : le joueur, un habitant, la mascotte)
     frole(o)       une fleur ou un buisson vient d'être frôlé
     passe(x,z)     quelqu'un d'autre que le joueur marche-t-il ici ? rend son décalage, pour pencher la plante
     brin(k,t)      un brin d'herbe foulé se redresse : inclinaison à ajouter

   Où et quand (seulement au Bourg, dehors) :
     moineaux près des maisons et des chemins, mésanges et rouges-gorges dans l'herbe, mouettes sur la plage ; ils se perchent aussi
     sur les toits et les arbres, s'envolent quand on arrive et reviennent plus tard. La pluie les fait quitter le sol, la nuit les fait partir.
     canards par deux sur l'eau ; papillons et abeilles du printemps à l'automne, libellules l'été, chouette la nuit, lucioles les nuits d'été.
   Des bandes déjà posées attendent hors de l'écran du côté où l'on marche. Peu à la fois : voir MAX. Avec la réduction des animations, les bêtes sont posées, immobiles, et s'effacent si on approche. */
window.VIVANT=J=>{
const{mk,spr,clamp,vegR,TW,TD,OW,MW,MH,SOL,ventF,VENT,AIR,LUX,seaAt,seaRing,seaDrops}=J,H=Math.random,PI2=Math.PI*2;
const MAX={bande:3,papillon:5,abeille:3,libellule:2,luciole:7};

/* ---- dessins : tournés vers la droite, le miroir est fait tout seul ---- */
/* petit oiseau : o contour, b dos, t calotte, h tête, w aile, c ventre, k œil, y bec, l pattes */
const PO={
 pose:['....ooo...','...ottto..','..ohhkhyy.','oobbbcco..','owwwbcco..','.oowwcco..','...oooo...','....l.l...'],
 dos:['...ooo....','..ottto...','.yyhkhho..','oobbbbco..','owwwbcco..','.oowwcco..','...oooo...','....l.l...'],
 pique:['..........','..ooo.....','.obbbooo..','owwbbbhho.','owwwbchkho','.ooocccoyy','...ooooo.y','....l.l...'],
 haut:['..oo.......','..owwo.....','...owwo.oo.','oo.owwbohho','.obbbbbhkhy','..oobcccco.','....oooo...','...........'],
 bas:['...........','........oo.','oo.ooooohho','.obbbbbhkhy','..oowwbcco.','...owwoco..','..owwo.o...','..oo.......']};
/* mouette */
const MO={
 pose:['.........ooo..','........ohhho.','........ohkhyy','...ooooohhhoo.','ooowwwwwhhho..','okkwwwwwhho...','.ooohhhhho....','....ooooo.....','.....y..y.....'],
 dos:['........ooo...','.......ohhho..','......yyhkho..','...oooohhhho..','ooowwwwwhhho..','okkwwwwwhho...','.ooohhhhho....','....ooooo.....','.....y..y.....'],
 pique:['..............','...oooooo.....','ooowwwwwhho...','okkwwwwwhhhoo.','.ooohhhhhhhhho','....ooooohhkho','.....y..yooyy.','.....y..y..y..'],
 haut:['..oo............','..okoo..........','...owwoo........','....owwwo...ooo.','ooo..owwwoohhho.','ohhhhhwwhhhhkhyy','.ooohhhhhhhhoo..','....oooooooo....'],
 plane:['................','................','............ooo.','ooo.oooooohhhho.','ohhhwwwwwwhhkhyy','.oowwwwwhhhhoo..','.okwwoooooo.....','.oko............'],
 bas:['................','............ooo.','ooo..oooooohhho.','ohhhhhwwhhhhkhyy','.ooohwwwhhhhoo..','....owwwoooo....','...owwo.........','..okoo..........']};
/* canard : colvert (g tête verte) et cane */
const CA={nage:['........ooo..','.......oggko.','.......ogggyy','oo.....onnoo.','obooooobcco..','obbwwwwbccco.','.obwwwbbccco.','..obbbbbcoo..'],
 mange:['.............','.............','.oo..........','obboooo......','obbwwwbboo...','.obwwwwbbcoo.','..obbbbbccgo.','...obbbbcggo.'],
 toilette:['.............','....ooo......','...oggko.....','oo.yygggoo...','oboobnnbcco..','obbwwwwbccco.','.obwwwbbccco.','..obbbbbcoo..']};
/* chouette, de face */
const CH={pose:['.o.....o.','obbooobbo','obddbddbo','obdkbdkbo','obbbybbbo','owbcccbwo','owccbccwo','owcbccbwo','.occcccbo','..oyoyo..'],
 clin:['.o.....o.','obbooobbo','obddbddbo','obwwbwwbo','obbbybbbo','owbcccbwo','owccbccwo','owcbccbwo','.occcccbo','..oyoyo..'],
 dos:['.o.....o.','obbooobbo','obbbddbdo','obbbdkbko','obbbbbbyo','owbbcccwo','owccbccwo','owcbccbwo','.occcccbo','..oyoyo..']};
const PAP={ouvert:['ab...ba','aab.baa','.aakaa.','.bakab.','..b.b..'],demi:['.b.b.','.aka.','.aka.','.bkb.'],clos:['.ba.','.aab','.aa.','.kb.'],};
const COUL={
 moineau:{t:'#8a5a44',o:'#5a3a4a',b:'#a8764e',h:'#8a5a44',w:'#74503f',c:'#ecd9bd',k:'#3a2440',y:'#d8a050',l:'#b07858'},
 rouge:{t:'#a08a6c',o:'#5a3a4a',b:'#a08a6c',h:'#ec8a4a',w:'#84705c',c:'#f49a58',k:'#3a2440',y:'#6a4a48',l:'#a87058'},
 mesange:{t:'#6a9cd8',o:'#41466e',b:'#7aa884',h:'#6a9cd8',w:'#5682c0',c:'#f6dc7a',k:'#2e2a50',y:'#4a4668',l:'#7a80a8'},
 perruche:{t:'#8ada78',o:'#2f5a48',b:'#6cc070',h:'#8ada78',w:'#3f9a80',c:'#f0e070',k:'#3a2440',y:'#f09a6a',l:'#c08a68'},
 mouette:{o:'#6a6c94',h:'#fdfaf2',w:'#b4bcda',k:'#443c62',y:'#f0a850'},
 colvert:{o:'#4e4058',g:'#3f8a70',k:'#2e2440',y:'#f0c050',n:'#fff4e0',b:'#b8a898',w:'#8e8494',c:'#9a5e4c'},
 cane:{o:'#5a4048',g:'#b08a62',k:'#3a2840',y:'#e09a50',n:'#c49c70',b:'#c09a6c',w:'#96704e',c:'#cfa878'},
 chouette:{o:'#5a4258',b:'#b08a70',d:'#f6e6cc',k:'#3a2440',w:'#8a6858',c:'#ead0ae',y:'#e8a850'}};
const PC=[['#f8e25a','#d8a83a'],['#ffffff','#b8bce0'],['#ff9c46','#8a4a48'],['#8ab4f4','#5a68b8'],['#f4a0c0','#b0608e']];
/* petite ombre au sol, une par taille */
const OMB={};const ombre=r=>OMB[r]||(OMB[r]=(()=>{const h=Math.max(1,Math.round(r*.45)),[c,g]=mk(r*2+1,h*2+1);g.fillStyle='#3a2c5c';for(let y=-h;y<=h;y++){const w=Math.round(r*Math.sqrt(1-(y/(h+.4))**2));g.fillRect(r-w,h+y,w*2+1,1)}return{c,ax:r,ay:h}})());
const IM={};
/* image prête pour drawW : ax, ay = point posé au sol */
function img(k,R,P,m,r,bas=0){const q=k+(m?'-':'');if(IM[q])return IM[q];const w=Math.max(...R.map(s=>s.length)),L=R.map(s=>{const l=[...s.padEnd(w,'.')];return(m?l.reverse():l).join('')}),c=spr(L,P);return IM[q]={c,w,h:R.length,ax:w>>1,ay:R.length-1+bas,sh:r?ombre(r):null}}
const bete=(e,k,p,r)=>img(e+k+p,k[p]||k,COUL[e],0,r);
const FORME={mouette:MO,chouette:CH};
const oiseau=(e,p,m)=>{const F=FORME[e]||PO;return img(e+p,F[p]||F.pose,COUL[e],m,e==='mouette'?5:3)};

/* ---- le moment ---- */
let cx=null;/* là où le jeu peint en ce moment : l'écran, ou la feuille du sol à l'écran titre */let neufN=0,T0=-9,P0=null,cx0=0,cz0=0,jour=1,sec=1;
const ou={x0:0,x1:0,z0:0,z1:0};
const vu=(x,z,m=0)=>x>ou.x0-m&&x<ou.x1+m&&z>ou.z0-m&&z<ou.z1+m;
/* l'averse d'une partie précédente, qui finit de s'effacer à l'écran, ne compte pas */const mouille=()=>J.S.wx==='Pluie'||J.S.wx==='Orage',pluie=()=>mouille()?AIR.pluie:0;
const ete=()=>J.TH.season==='ete',chaud=()=>!J.TH.snow&&(J.TH.season!=='hiver'||J.TH.ck==='maroc'||J.TH.ck==='bresil');
const fleuri=()=>jour>.6&&sec>.7&&chaud();
const tuile=(x,z)=>x>=0&&z>=0&&x<OW&&z<MH?J.gnd[z*MW+x]:-1;
const libre=(x,z)=>{const a=Math.floor(x),b=Math.floor(z);return a>0&&b>0&&a<OW-1&&b<MH-1&&J.walkTile(a,b)&&!J.occ[b*MW+a]&&!J.objs.has(a+','+b)&&[SOL.herbe,SOL.sable,SOL.terre].includes(tuile(a,b))};
const loinDe=(x,z,d)=>!(J.jeu()&&Math.hypot(J.P.x-x,J.P.z-z)<d)&&!J.vils.some(v=>v.out&&!v.gal&&Math.hypot(v.x-x,v.z-z)<d*.6);
/* profondeur de l'eau en un point du monde, 0 sur la terre et sous un pont */
const fond=(x,z)=>{const g=tuile(Math.floor(x),Math.floor(z));return g===SOL.eau?seaAt(J.mer,x*TW,z*TD,1):0};
const large=(x,z,r)=>fond(x,z)>5&&fond(x-r,z)>3&&fond(x+r,z)>3&&fond(x,z-r)>3&&fond(x,z+r)>3;
function cherche(n,f,m=0){for(let i=0;i<n;i++){const x=ou.x0-m+H()*(ou.x1-ou.x0+m*2),z=ou.z0-m+H()*(ou.z1-ou.z0+m*2);if(f(x,z))return[x,z]}return null}

/* ---- perchoirs : le faîte d'un toit ou la cime d'un arbre, lus une fois sur l'image ---- */
function faite(s){if(s.pch)return s.pch;const{w,h,mask}=s,L=[],T=new Int16Array(w).fill(999);for(let x=0;x<w;x++)for(let y=0;y<h;y++)if(mask[y*w+x]){T[x]=y;break}
 let m=999;for(let x=3;x<w-3;x++)if(Math.abs(T[x-3]-T[x])<4&&Math.abs(T[x+3]-T[x])<4)m=Math.min(m,T[x]);
 for(let x=5;x<w-5;x++)if(T[x]<=m+5&&Math.abs(T[x-3]-T[x])<4&&Math.abs(T[x+3]-T[x])<4&&!(s.ch||[]).some(c=>Math.abs(c[0]-x)<8))L.push([x,T[x]]);return s.pch=L}
function perchoir(m,ok){const L=[];for(const o of J.objs.values()){if(!o.s||!o.s.mask||o.x>=OW||!(o.kind==='bld'&&o.w>1||o.kind==='tree'&&o.s.h>50)||o.lift)continue;const x=o.kind==='bld'?o.x+o.w/2:o.x+.5,z=o.kind==='bld'?o.z+o.d/2:o.z+.5;if(!vu(x,z,m)||z*TD-o.s.ay<ou.z0*TD+70||ok&&!ok(o))continue;L.push([o,x,z])}
 while(L.length){const[o,x,z]=L.splice(H()*L.length|0,1)[0],F=faite(o.s);if(!F.length)continue;const[a,b]=F[H()*F.length|0];return{o,s:o.s,x:x+(a-o.s.ax)/TW,z,h:o.s.ay-b,key:(o.kind==='bld'?o.z+o.d-(o.kind2?1:0):o.z+.62)+.004}}return null}

/* ---- oiseaux ---- */
let B=[],bandeN=0,prochain=0,grand=20,cri=0;
function especes(x,z){const g=tuile(Math.floor(x),Math.floor(z)),k=J.TH.ck;if(g===SOL.sable)return['mouette',1+(H()*3|0)];if(k==='bresil'&&H()<.6)return['perruche',2+(H()*2|0)];
 let maison=9;for(const o of J.objs.values())if(o.kind==='bld'&&o.w>1&&o.x<OW)maison=Math.min(maison,Math.hypot(o.x+o.w/2-x,o.z+o.d-z));
 if(maison<5&&H()<.75||g===SOL.terre)return['moineau',3+(H()*2|0)];return H()<(J.TH.season==='hiver'?.6:.35)?['rouge',1]:['mesange',2+(H()*2|0)]}
const bord=(x,d)=>[d>0?ou.x1+1.5:ou.x0-1.5,0];
/* une bande arrive : posée si l'on vient d'entrer, sinon elle descend du ciel */
function bande(la,pres,hors){const p=cherche(pres?150:hors?60:26,(x,z)=>(!pres||Math.hypot(J.P.x-x,J.P.z-z)<5.5&&z>J.P.z-3)&&(hors?!vu(x,z,.4):z>ou.z0+4&&z<ou.z1-3.5)&&libre(x,z)&&loinDe(x,z,3)&&!B.some(b=>Math.hypot(b.x-x,b.z-z)<3.5),hors?2.8:0);if(!p)return;const[e,n]=especes(...p),id=++bandeN,d=H()<.5?-1:1,fin=26+H()*34;
 for(let i=0,j=0;i<n&&j<20;j++){const x=p[0]+(i?(H()-.5)*2.4:0),z=p[1]+(i?(H()-.5)*1.7:0);if(!libre(x,z)||B.some(b=>b.id===id&&Math.hypot(b.tx-x,b.tz-z)<.42))continue;i++;
  const b={e,id,x,z,tx:x,tz:z,h:0,m:H()<.5?1:0,st:'sol',t:H(),a:'pose',fin:fin+H()*3,n:0,ap:J.RM&&!pres?0:1};if(!la){b.x=d>0?ou.x0-1.5-H():ou.x1+1.5+H();b.z=z-1+H();vole(b,x,z,0,85,i*.14)}B.push(b)}}
/* une trajectoire : départ, arrivée, hauteurs ; att = petit retard, pour que la bande ne parte pas d'un bloc */
function vole(b,x,z,h,h0,att=0,k=null){b.st='vol';b.sx=b.x;b.sz=b.z;b.sh=h0??b.h;b.tx=x;b.tz=z;b.th=h;b.att=att;b.t=0;b.pc=k;const d=Math.hypot(x-b.x,(z-b.z)*.7)+Math.abs(b.sh-h)/60;b.d=Math.max(.55,d/(b.e==='mouette'?4.6:6.4));b.m=x<b.x?1:0;b.arc=k||h?14:Math.min(40,8+d*5)}
/* la bande entière s'envole : vers un toit, un arbre, ou au loin */
function envol(b,x,z){const G=B.filter(q=>q.id===b.id&&q.st!=='vol');if(!G.length)return;const s=b.x>=x?1:-1,toit=H()<.45&&b.e!=='chouette';let i=0;
 for(const q of G.sort((a,c)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(c.x-x,c.z-z))){const k=toit?perchoir(-1,o=>Math.hypot(o.x-x,o.z-z)>4):null;if(J.RM){q.st='fin';q.t=0;continue}
  if(k){vole(q,k.x,k.z,k.h,q.h,i*.09,k);q.fin=10+H()*16}else{vole(q,s>0?ou.x1+2+H()*2:ou.x0-2-H()*2,q.z-1-H()*6,65+H()*60,q.h,i*.07+H()*.12);q.d*=.85+H()*.4;q.bye=1}i++}
 if(J.jeu()&&T0-cri>.7&&vu(b.x,b.z)){cri=T0;for(let j=0;j<Math.min(6,2+G.length);j++)J.nz(760+H()*300,.045,.011,.8,j*.06+H()*.015,1)}
 }
function oiseaux(dt,L,t){const nuit=jour<.35,abri=pluie()>.3;
 /* en marchant, on découvre des bandes déjà posées un peu plus loin */const va=J.jeu()&&J.P.mv;prochain-=dt*(va?1.8:1);const ids=new Set(B.map(b=>b.id));if(prochain<0){prochain=5+H()*9;if(!nuit&&!abri&&ids.size<MAX.bande&&(J.TH.ck!=='maroc'||H()<.6)){if(J.RM)bande(true);else if(va&&H()<.65)bande(true,0,1);else if(H()<.3){const k=perchoir(-1);if(k){const b={e:H()<.5?'rouge':'mesange',id:++bandeN,x:H()<.5?ou.x0-2:ou.x1+2,z:k.z,h:90,m:0,st:'sol',t:0,a:'pose',fin:18+H()*24,n:0};vole(b,k.x,k.z,k.h,90,0,k);B.push(b)}}else bande(false)}
  /* la nuit, parfois, une chouette sur un toit ou une cime */if(nuit&&!abri&&!B.length&&H()<.5){const k=perchoir(-1);if(k)B.push({e:'chouette',id:++bandeN,x:k.x,z:k.z,h:k.h,pc:k,m:0,st:'toit',t:0,a:'pose',fin:60+H()*60,n:0,ap:J.RM?1:0})}}
 /* une mouette traverse de temps en temps, son ombre glisse sur le sol */grand-=dt;if(grand<0){grand=24+H()*26;if(!nuit&&!abri&&!J.RM&&AIR.neige<.9){const d=H()<.5?1:-1,z=ou.z0+6+H()*(ou.z1-ou.z0-8),n=H()<.3?2:1;for(let i=0;i<n;i++)B.push({e:'mouette',id:--bandeN-1e6,x:(d>0?ou.x0-1.5:ou.x1+1.5)-d*i*1.3,z:z+i*.9,h:78-i*8,m:d<0?1:0,st:'plane',v:d*(2.5+H()*.4),t:H()*9,a:'plane',n:0})}}
 for(let i=B.length-1;i>=0;i--){const b=B[i];b.t+=dt;b.ap=Math.min(1,(b.ap??1)+dt*1.5);let p='pose',h=b.h;
  if(b.st==='fin'){if(b.t>.35){B.splice(i,1);continue}}
  else if(b.st==='plane'){b.x+=b.v*dt;b.z-=.12*dt;h=b.h+Math.sin(b.t*.9)*5;/* quelques battements, puis elle plane */const u=b.t%4.2;p=u<1.1?['haut','plane','bas','plane'][Math.floor(u*9)&3]:'plane';if(b.v>0?b.x>ou.x1+3:b.x<ou.x0-3){B.splice(i,1);continue}}
  else if(b.st==='vol'){const u=clamp((b.t-b.att)/b.d,0,1);if(b.t<b.att)p='dos';else{/* départ vif, arrivée freinée */const e=b.bye?u*(.35+.65*u):1-(1-u)*(1-u)*(.4+.6*(1-u)),q=b.th>b.sh?1-(1-u)**2:u*u*(3-2*u);b.x=b.sx+(b.tx-b.sx)*e;b.z=b.sz+(b.tz-b.sz)*e;h=b.h=b.sh+(b.th-b.sh)*q+Math.sin(u*Math.PI)*b.arc;p=b.e==='mouette'?['haut','plane','bas','plane'][Math.floor(b.t*11)&3]:Math.floor(b.t*(u>.85?20:15))%2?'haut':'bas';
    if(u>=1){if(b.bye){B.splice(i,1);continue}b.h=b.th;b.st=b.pc?'toit':'sol';b.t=0;b.a='pose';b.d2=.3+H()*.6}}}
  else{/* posé : il picore, sautille, regarde autour de lui */
   const pr=J.jeu()?Math.hypot(J.P.x-b.x,J.P.z-b.z):99,peur=b.st==='toit'?(b.pc.o.kind==='tree'?1.2:.9):J.P?.mv?(J.P.run?2.7:1.75):.75;b.fin-=dt;
   if(b.st==='toit'&&(b.pc.o.s!==b.pc.s||J.objs.get(b.pc.o.key)!==b.pc.o&&b.pc.o.kind==='tree')){envol(b,b.x,b.z);continue}
   if(pr<peur||b.st==='sol'&&J.vils.some(v=>v.out&&!v.gal&&Math.hypot(v.x-b.x,v.z-b.z)<.8)){envol(b,J.jeu()&&pr<peur?J.P.x:b.x,J.jeu()&&pr<peur?J.P.z:b.z)}
   else if(b.fin<0||(nuit?b.e!=='chouette':b.e==='chouette'&&jour>.6)||abri&&b.st==='sol'){if(J.RM){b.st='fin';b.t=0}else if(b.e==='chouette'){b.st='fin';b.t=0}else{/* le tour est fini : elles repartent ensemble, ou celui du toit descend */if(b.st==='toit'&&!nuit&&!abri&&H()<.5){const q=cherche(12,(x,z)=>libre(x,z)&&loinDe(x,z,3)&&Math.hypot(x-b.x,z-b.z)<7&&z<ou.z1-3.5);if(q){b.fin=20+H()*20;b.pc=null;vole(b,q[0],q[1],0)}else b.fin=5}else envol(b,b.x+(H()<.5?1:-1),b.z)}}
   else if(!J.RM&&b.t>(b.d2||.5)){b.t=0;const r=H();
    if(b.e==='chouette'){b.a=b.a!=='pose'?'pose':r<.6?'clin':'dos';b.d2=b.a==='clin'?.16:b.a==='dos'?1.5+H()*2:1.5+H()*4}
    else if(b.a==='pique'){b.a='pose';b.d2=.12+H()*.25;b.n--}
    else if(b.n>0){b.a='pique';b.d2=.13+H()*.1}
    else if(r<.34&&b.st==='sol'){b.n=2+(H()*3|0);b.a='pique';b.d2=.2}
    else if(r<.62&&b.st==='sol'){const s=b.m?-1:1,x=b.x+s*(.24+H()*.2),z=b.z+(H()-.5)*.3;if(H()<.75&&libre(x,z)){b.a='saut';b.ox=b.x;b.oz=b.z;b.nx=x;b.nz=z;b.d2=.2}else{b.m^=1;b.a='pose';b.d2=.3+H()*.5}}
    else if(r<.8){b.a='dos';b.d2=.4+H()*.9}else{b.a='pose';if(H()<.3)b.m^=1;b.d2=.4+H()*1.4}}
   if(b.a==='saut'){const u=clamp(b.t/.2,0,1);b.x=b.ox+(b.nx-b.ox)*u;b.z=b.oz+(b.nz-b.oz)*u;h=Math.round(Math.sin(u*Math.PI)*4);if(u>=1){b.a='pose';b.t=0;b.d2=H()<.45?.05:.3+H()*.8;J.trace(0,b.x,b.z)}}else p=b.a}
  if(!vu(b.x,b.z-h/TD,3)&&b.st!=='vol'&&b.st!=='plane'){B.splice(i,1);continue}
  const s=oiseau(b.e,p,b.m),v=b.st==='fin'?1-b.t/.35:b.ap;L.push({key:b.pc&&b.st==='toit'?b.pc.key:b.st==='sol'?b.z:b.z+Math.min(1.5,h/30),s:v<1?pale(s,v):s,wx:b.x,wz:b.z,bob:Math.round(h),shs:b.pc&&b.st==='toit'?{}:null})}}
/* apparition ou départ en fondu : quatre paliers gardés */
function pale(s,v){const k=clamp(Math.round(v*4),1,4);if(k>3)return s;const F=s.pa||(s.pa=[]);if(!F[k]){const[c,g]=mk(s.w,s.h);g.globalAlpha=k/4;g.drawImage(s.c,0,0);F[k]={...s,c,sh:null}}return F[k]}

/* ---- papillons, abeilles, libellules : de fleur en fleur, poussés par le vent commun ---- */
let I=[],inT=0,FL=[];
function fleurs(){FL=[];const c=J.now();for(const o of J.objs.values())if((o.kind==='flower'||o.kind==='bush'&&!J.TH.snow)&&o.s&&o.x<OW&&vu(o.x+.5,o.z+.5,2)&&!(J.S.cd[o.key]>c))FL.push(o)}
function insectes(dt,L,t,neuf){inT-=dt;const n=k=>I.reduce((s,q)=>s+(q.k===k?1:0),0);
 if(inT<0||neuf){inT=.8;fleurs();const f=FL.filter(o=>o.kind==='flower');if(fleuri()){const au=J.TH.season==='automne',mx=Math.min(au?2:MAX.papillon,Math.ceil(f.length/2));let a=n('papillon');
   for(let g=0;g<(neuf?mx:1);g++)if(f.length&&a<mx&&(neuf||H()<.4)){const o=neuf&&J.P?f.sort((a,b)=>Math.hypot(a.x-J.P.x,a.z-J.P.z)-Math.hypot(b.x-J.P.x,b.z-J.P.z))[Math.min(f.length-1,a*2+(H()*2|0))]:f[H()*f.length|0];I.push({k:'papillon',c:PC[H()*PC.length|0],x:neuf?o.x+.5:H()<.5?ou.x0-.5:ou.x1+.5,z:neuf?o.z+.5:o.z-1+H()*2,h:neuf?13:30,o,st:neuf?'pose':'vol',t:H()*2,d:1.5+H()*4,w:H()*9,m:H()<.5});a++}
   let b=n('abeille');if(!au&&!J.RM)for(let g=0;g<(neuf?3:1);g++)if(f.length>1&&b<MAX.abeille&&(neuf||H()<.3)){const o=f[H()*f.length|0];I.push({k:'abeille',x:o.x+.5,z:o.z+.5,h:14,o,st:'pose',t:0,d:2+H()*3,w:H()*9,ap:0});b++}
   if(ete()&&!J.RM&&n('libellule')<MAX.libellule&&(neuf||H()<.2)){const p=cherche(20,(x,z)=>fond(x,z)>.5&&fond(x,z)<9);if(p)I.push({k:'libellule',x:p[0],z:p[1],h:12,st:'pose',t:0,d:1,w:H()*9,ap:0,c:H()<.5?['#5ab4e8','#3a6ab0']:['#e87a6a','#a04a58']})}}}
 const bon=fleuri();
 for(let i=I.length-1;i>=0;i--){const q=I[i];q.t+=dt;q.ap=clamp((q.ap??1)+(bon&&!q.bye?dt*2:-dt*(J.RM?9:.7)),0,1);if(!vu(q.x,q.z,4)||!bon&&q.ap<=0||q.bye&&q.ap<=0){I.splice(i,1);continue}
  const pr=J.jeu()?Math.hypot(J.P.x-q.x,J.P.z-q.z):9,f=ventF(q.x,q.z,t);
  if(q.k==='papillon'){
   if(J.RM){if(pr<.9)q.bye=1}
   else if(q.st==='pose'){if(q.t>q.d||pr<(J.P?.mv?1.25:.6)||f>1.05){/* il part ; dérangé, il tourne un moment autour avant de se reposer plus loin */q.st='vol';q.t=0;const K=FL.filter(o=>o!==q.o&&o.kind==='flower'&&Math.hypot(o.x-q.x,o.z-q.z)<7&&(!J.jeu()||Math.hypot(o.x+.5-J.P.x,o.z+.5-J.P.z)>1.8));q.o=K.length?K[H()*K.length|0]:null;q.tour=pr<1.3?1.6:0;if(!q.o)q.gx=q.x+(H()-.5)*8,q.gz=q.z+(H()-.5)*6}}
   else{q.tour=Math.max(0,q.tour-dt||0);const gx=q.o?q.o.x+.5:q.gx,gz=q.o?q.o.z+.5:q.gz,a=gx-q.x,b=gz-q.z,d=Math.hypot(a,b)||1,v=q.tour?0:Math.min(1.25,.35+d);
    /* un vol jamais droit : il zigzague, monte et retombe, et une rafale l'emporte */
    q.x+=(a/d*v+Math.sin(t*2.3+q.w)*.75+VENT.d*f*.35+(q.tour?Math.cos(t*3.4+q.w)*1.2:0))*dt;q.z+=(b/d*v+Math.cos(t*1.9+q.w*2)*.5+(q.tour?Math.sin(t*3.4+q.w)*.9:0))*dt;const hh=(d<.7&&!q.tour?13:25+Math.sin(t*1.3+q.w)*7)+Math.sin(t*7+q.w)*3;q.h+=(hh-q.h)*Math.min(1,dt*3.5);q.m=a<0;
    if(d<.16&&q.o&&!q.tour){q.st='pose';q.t=0;q.x=gx;q.z=gz;q.h=13;q.d=2+H()*5}else if(!q.o&&d<.5||q.t>14){const K=FL.filter(o=>o.kind==='flower');q.t=0;q.o=K.length?K[H()*K.length|0]:null;if(!q.o){q.gx=q.x+(H()-.5)*8;q.gz=q.z+(H()-.5)*6}}}
   const vol=q.st==='vol',u=(q.t+q.w)%2.6,p=J.RM?'clos':vol?['ouvert','demi','clos','demi'][Math.floor(t*15+q.w)&3]:u<.9?'clos':u<1.1||u>2.4?'demi':'ouvert',s=img('pap'+q.c[0]+p,PAP[p],{a:q.c[0],b:q.c[1],k:'#5a3a50'},q.m,2,2);
   L.push({key:q.z+.14,s:q.ap<1?pale(s,q.ap):s,wx:q.x,wz:q.z,bob:Math.round(q.h),shs:vol?null:{}})}
  else if(q.k==='abeille'){/* elle tourne autour de la fleur, s'y plonge, passe à la suivante */if(q.t>q.d){q.t=0;q.d=2+H()*3;const K=FL.filter(o=>Math.hypot(o.x+.5-q.x,o.z+.5-q.z)<5);if(K.length)q.o=K[H()*K.length|0]}const o=q.o,r=pr<1.1?.75:.34,gx=o.x+.5+Math.sin(t*3.1+q.w)*r,gz=o.z+.5+Math.cos(t*2.3+q.w)*r*.6,k=1-Math.exp(-dt*3.2),x=q.x;q.x+=(gx-q.x)*k;q.z+=(gz-q.z)*k;q.h=14+Math.sin(t*5.3+q.w)*4;const p=Math.floor(t*22)&1,s=img('abe'+p,p?['.w..','.ww.','ykyk','.ky.']:['....','ww..','ykyk','.ky.'],{w:'#ffffff',y:'#ffc83c',k:'#5a3a3c'},q.x<x,1);L.push({key:q.z+.2,s:q.ap<1?pale(s,q.ap):s,wx:q.x,wz:q.z,bob:Math.round(q.h)})}
  else{/* libellule : immobile, puis un trait */if(q.st==='pose'&&(q.t>q.d||pr<1.6)){let g=null;for(let j=0;j<10&&!g;j++){const x=q.x+(H()-.5)*5,z=q.z+(H()-.5)*4;if(fond(x,z)>.5&&fond(x,z)<12)g=[x,z]}if(g){q.st='vol';q.t=0;q.sx=q.x;q.sz=q.z;[q.gx,q.gz]=g;q.m=g[0]<q.x;q.d=.35+Math.hypot(g[0]-q.x,g[1]-q.z)*.09}else q.t=0}
   if(q.st==='vol'){const u=clamp(q.t/q.d,0,1),e=u*u*(3-2*u);q.x=q.sx+(q.gx-q.sx)*e;q.z=q.sz+(q.gz-q.sz)*e;if(u>=1){q.st='pose';q.t=0;q.d=.8+H()*2.6}}
   const p=Math.floor(t*24)&1,s=img('lib'+q.c[0]+p,p?['...w.w..','....ww..','bababacc','........']:['........','...ww...','bababacc','..w.w...'],{w:'#e8f6ff',a:q.c[0],b:q.c[1],c:q.c[1]},q.m,2);L.push({key:q.z+.2,s:q.ap<1?pale(s,q.ap):s,wx:q.x,wz:q.z,bob:Math.round(12+Math.sin(t*2+q.w)*2)})}}}

/* ---- canards et poisson qui saute ---- */
let D=[],caT=0,sautT=6,PS=null;const EAU=[];
function canards(dt,L,t,neuf){caT-=dt;
 if((neuf||caT<0)&&!D.length){caT=9+H()*12;if(jour>.2&&AIR.orage<.2&&J.mer){const p=cherche(neuf?60:30,(x,z)=>large(x,z,.9)&&(neuf||!vu(x,z,-.6)),neuf?0:1.6);if(p){const m=H()<.5?1:0;D=[{e:'colvert',x:p[0],z:p[1],m,v:0,a:'nage',t:0,d:2,w:0},{e:'cane',x:p[0]+(m?.75:-.75),z:p[1]+.35,m,v:0,a:'nage',t:0,d:3,w:4}]}}}
 const chef=D[0];for(let i=0;i<D.length;i++){const q=D[i];q.t+=dt;
  if(!J.RM){if(i===0){if(!q.g&&q.t>q.d){q.t=0;const r=H();if(r<.55){for(let j=0;j<12&&!q.g;j++){const x=q.x+(H()-.5)*7,z=q.z+(H()-.5)*4;if(large(x,z,.7)&&large((x+q.x)/2,(z+q.z)/2,.6))q.g=[x,z]}q.a='nage';q.d=1}else{q.a=r<.8?'mange':'toilette';q.d=1.2+H()*2}}}
   else{/* la cane suit, un peu en arrière */const x=chef.x+(chef.m?.75:-.75),z=chef.z+.35;if(Math.hypot(x-q.x,z-q.z)>.5&&large(x,z,.3))q.g=[x,z];else if(!q.g&&q.t>q.d){q.t=0;q.a=q.a==='nage'?(H()<.6?'mange':'toilette'):'nage';q.d=1.4+H()*2.4}}
   /* le joueur au bord : ils s'éloignent sans s'affoler */if(J.jeu()&&!q.g&&Math.hypot(J.P.x-q.x,J.P.z-q.z)<2.4){const a=q.x-J.P.x,b=q.z-J.P.z,d=Math.hypot(a,b)||1,x=q.x+a/d*2,z=q.z+b/d*1.4;if(large(x,z,.5))q.g=[x,z]}
   const to=q.g?.62:0;q.v+=(to-q.v)*Math.min(1,dt*2);if(q.g){q.a='nage';const a=q.g[0]-q.x,b=q.g[1]-q.z,d=Math.hypot(a,b);if(d<.12||!large(q.x+a/d*.3,q.z+b/d*.3,.2)){q.g=null;q.t=0;q.d=1.5+H()*3}else{q.x+=a/d*q.v*dt;q.z+=b/d*q.v*dt;if(Math.abs(a)>.15)q.m=a<0?1:0}}
   if(q.a==='mange')EAU.length<20&&H()<dt*2&&EAU.push({x:q.x+(q.m?-.2:.2),z:q.z,t:0,l:1.1,r:7,a:.4});if(q.v>.25&&(q.w-=dt)<0){q.w=.42;EAU.push({x:q.x+(q.m?.16:-.16),z:q.z,t:0,l:1.5,r:9,a:.42})}}
  const r=img(q.e+q.a,CA[q.a],COUL[q.e],q.m,0);L.push({key:q.z,s:r,wx:q.x,wz:q.z,bob:J.RM?0:Math.round(.5+.5*Math.sin(t*1.7+i*2)),shs:{}})}
 if(D.length&&(D.every(q=>!vu(q.x,q.z,3.5))||AIR.orage>.4))D=[]}
/* sauts, sillages et gouttes : à plat, sous les personnages */
function sol(W2S,t,dt){cx=J.cx;if(!ici())return;dt=clamp(dt,0,.05);
 for(const q of D){const[x,y]=W2S(q.x,0,q.z);cx.globalAlpha=.34;const s=img(q.e+q.a,CA[q.a],COUL[q.e],q.m,0);cx.save();cx.translate(0,y*2+1);cx.scale(1,-1);cx.drawImage(s.c,0,3,s.w,5,x-s.ax+(J.RM?0:Math.round(Math.sin(t*2+q.z)*.7)),y-4,s.w,5);cx.restore();cx.globalAlpha=1}
 for(let i=EAU.length-1;i>=0;i--){const e=EAU[i];e.t+=dt;if(e.t>e.l){EAU.splice(i,1);continue}if(e.t<0)continue;const u=e.t/e.l,[x,y]=W2S(e.x,0,e.z);seaRing(x,y,2+u*e.r,e.a*(1-u));if(e.g)seaDrops(x,y,e.t,e.g,.7,['#ffffff','#dff0ff'])}
 if(!J.RM&&J.mer){sautT-=dt;if(sautT<0){sautT=11+H()*17;if(AIR.pluie<.2&&!J.peche()){const p=cherche(24,(x,z)=>large(x,z,.8)&&z<ou.z1-3);if(p){PS={x:p[0],z:p[1],m:H()<.5?1:0,t:0};EAU.push({x:p[0],z:p[1],t:0,l:1,r:9,a:.6,g:5})}}}
  if(PS){PS.t+=dt;const u=PS.t/.62,s=PS.m?-1:1;if(u>=1){EAU.push({x:PS.x+s*.62,z:PS.z,t:0,l:1.3,r:14,a:.75,g:7});PS=null}else{const[x,y]=W2S(PS.x+s*u*.62,0,PS.z),h=Math.sin(u*Math.PI)*15,k=u<.36?'m':u<.64?'p':'d',R={m:['...oo','..owo','.oswo','obso.','.oo..','o....'],p:['.ooooo..','obbbbkoo','.osswwo.','..oooo.o'],d:['o....','.oo..','obso.','.obwo','..obo','...oo']}[k];const c=img('poi'+k,R,{o:'#4a5c90',b:'#7a9ad0',s:'#b8d0ee',w:'#f4faff',k:'#2e2a50'},PS.m,0);cx.drawImage(c.c,x-c.ax,Math.round(y-h)-4)}}}
 particules(W2S,t,dt)}

/* ---- ce que l'on dérange en passant ---- */
const Q=[],brins=new Map(),vus=new WeakMap();let marche=[];
const part=q=>{if(Q.length<40)Q.push({t:0,...q})};
function particules(W2S,t,dt){for(let i=Q.length-1;i>=0;i--){const q=Q[i];q.t+=dt;if(q.t>q.l){Q.splice(i,1);continue}if(q.t<0)continue;q.x+=(q.vx+(q.f?VENT.d*ventF(q.x,q.z,t)*q.f:0))*dt;q.y+=q.vy*dt;q.vy-=q.g*dt;if(q.y<0){q.y=0;q.vx=0;q.vy=0;q.f=0;if(q.k==='saute'&&!q.fini){q.fini=1;q.l=Math.min(q.l,q.t+.5)}}
  const[x,y]=W2S(q.x,q.y,q.z);cx.globalAlpha=clamp((q.l-q.t)*3,0,1);cx.fillStyle=q.c;if(q.k==='feuille'){const n=q.y?Math.floor(q.t*7+q.w)&1:0;cx.fillRect(x-1,y-1,n?2:3,n?3:2);cx.fillStyle=q.c2;cx.fillRect(x+(n?0:1),y+(n?1:0),n?1:2,1)}else if(q.k==='saute'){cx.fillRect(x-1,y-1,3,1);cx.fillRect(x+(q.vx<0?1:-1),y-2,1,1);cx.fillStyle='#3f6a44';cx.fillRect(x-1,y,1,1)}else cx.fillRect(x,y,q.b||1,1)}cx.globalAlpha=1}
const FE=[['#e6a46a','#b9694e'],['#d07a5e','#9c4f52'],['#ffd58a','#d89a56']];
/* un pas : brins couchés, feuilles mortes soulevées, sauterelle, flaque */
function pas(e,x,z){if(J.RM||!ici())return;const g=tuile(Math.floor(x),Math.floor(z)),me=e===J.P;
 if(AIR.wet>.25&&J.flaque(Math.floor(x),Math.floor(z))){EAU.push({x,z,t:0,l:.8,r:10,a:.7,g:me?6:3},{x,z,t:-.12,l:.8,r:7,a:.45});if(me)return}
 if(g!==SOL.herbe||!me||J.TH.snow)return;
 if(J.TH.season==='automne'&&H()<.8){let pres=0;for(let b=-2;b<=2&&!pres;b++)for(let a=-2;a<=2;a++)if(J.objs.get(Math.floor(x+a)+','+Math.floor(z+b))?.kind==='tree'){pres=1;break}if(pres)for(let i=0;i<(e.run?4:2);i++){const c=FE[H()*3|0];part({k:'feuille',x:x+(H()-.5)*.9,z:z+(H()-.5)*.4,y:.05,vx:(H()-.5)*2+(e.vx||0)*.2,vy:1.5+H()*1.3,g:3,f:.7,l:1.5+H()*.7,c:c[0],c2:c[1],w:H()*9})}}
 else if(chaud()&&jour>.5&&H()<.045){const s=H()<.5?-1:1;part({k:'saute',x:x+s*.35,z:z-.15,y:0,vx:s*2,vy:3,g:9,l:1.4,c:'#a8d860'})}}
/* une fleur ou un buisson frôlé lâche un peu de lui-même ; parfois, un oiseau en sort */
function frole(o){if(J.RM||!ici())return;const b=o.kind==='bush',x=o.x+.5,z=o.z+.6,sn=J.TH.snow,n=b?4:3,C=sn?['#ffffff','#d3ddf2']:b?['#8cc070','#5a9a5c']:[J.TH.flowers[(o.x+o.z)&3],'#ffe9a0'];
 for(let i=0;i<n;i++)part({x:x+(H()-.5)*(b?.9:.6),z,y:(b?.5:.42)+H()*.25,vx:(H()-.5)*.9,vy:sn?.1:.35+H()*.4,g:sn?3:1.1,f:sn?.1:.6,l:sn?.7:1.1+H()*.5,c:C[i%2],b:b||i%2===0?2:1});
 if(b&&jour>.5&&sec>.6&&!(T0-(o._ois??-99)<90)&&B.length<9&&H()<.4){o._ois=T0;const q={e:sn?'rouge':'mesange',id:++bandeN,x,z:z+.1,h:12,m:0,st:'toit',pc:null,t:0,a:'pose',fin:9,n:0,ap:1};B.push(q);q.st='sol';envol(q,J.P.x,J.P.z)}}
/* qui marche en ce moment, à part le joueur : ses pas marquent le sol et couchent l'herbe */
function marcheurs(dt,t){marche=[];const un=(e,p,r)=>{let q=vus.get(e);if(!q){vus.set(e,{x:e.x,z:e.z,d:0,s:0});return}const a=e.x-q.x,b=e.z-q.z,d=Math.hypot(a,b);if(d>1.5){q.x=e.x;q.z=e.z;return}if(d<.0005)return;q.x=e.x;q.z=e.z;if(!vu(e.x,e.z,1))return;if(r)marche.push(e);couche(e.x,e.z,a,t);if((q.d+=d)>p){q.d=0;q.s^=1;const l=d||1;J.trace(r,e.x+b/l*(q.s?.105:-.105)*(r||.4),e.z-a/l*(q.s?.105:-.105)*(r||.4),a/l,b/l);if(r)pas(e,e.x,e.z)}};
 for(const v of J.vils)if(v.out&&!v.gal&&!v.door)un(v,.5,1);if(J.pet)un(J.pet,.26,0);if(J.P&&J.P.mv&&J.jeu())couche(J.P.x,J.P.z,J.P.vx||0,t);
 if(brins.size>160||t-(brins.net||0)>3){brins.net=t;for(const[k,b]of brins)if(t-b.t>1.7)brins.delete(k)}}
/* un brin tous les 24 × 18 pixels (GP) : on couche ceux que le pied touche */
function couche(x,z,dx,t){const G=J.GP;if(!G||J.RM)return;const px=x*TW,py=z*TD+G.PAD,i0=Math.floor(px/24),j0=Math.floor(z*TD/18);for(let j=j0-1;j<=j0+1;j++)for(let i=i0-1;i<=i0+1;i++){const k=j*G.TC+i;if(i<0||j<0||!G.tf[k])continue;const a=G.tx[k]-px,b=G.ty[k]-py;if(a*a+b*b*2<120)brins.set(k,{t,d:a<0?-1:1})}}
/* couché d'abord, puis il se redresse en se balançant */
function brin(k,t){const b=brins.get(k);if(!b)return 0;const u=t-b.t;if(u>1.7||u<0){brins.delete(k);return 0}return b.d*(u<.35?2.6:2.6*Math.cos((u-.35)*6.5)*Math.exp(-(u-.35)*2.4))}
function passe(x,z){for(const e of marche){const a=x-e.x,b=z-e.z;if(a*a+b*b<.6)return a||.01}return 0}

/* ---- lucioles des nuits d'été : elles s'allument chacune à leur heure ---- */
let LU=[];
function nuit(W2S,t){cx=J.cx;if(!ici())return;const on=jour<.25&&chaud()&&J.TH.season!=='automne'&&AIR.pluie<.1;if(on&&LU.length<MAX.luciole&&H()<.03||on&&neufN){const n=neufN?MAX.luciole:1;neufN=0;for(let i=0;i<n;i++){const p=cherche(10,(x,z)=>[SOL.herbe].includes(tuile(Math.floor(x),Math.floor(z)))&&libre(x,z)&&z<ou.z1-3);if(p)LU.push({x:p[0],z:p[1],w:H()*20,p:3+H()*2.5})}}
 const c=J.halo('viv',11,[[0,[216,255,140,.5]],[.4,[190,240,110,.2]],[1,[170,230,90,0]]]);
 for(let i=LU.length-1;i>=0;i--){const q=LU[i],d=J.jeu()?Math.hypot(J.P.x-q.x,J.P.z-q.z):9;if(d<1.3){q.x+=(q.x-J.P.x)/d*.012;q.z+=(q.z-J.P.z)/d*.008}const a=Math.pow(Math.max(0,Math.sin((t+q.w)*PI2/q.p)),2)*(1-jour*4);if(!vu(q.x,q.z,2)||!on){if(a<.05||!vu(q.x,q.z,2)){LU.splice(i,1);continue}}if(a<.04)continue;const s=J.RM?0:1,[x,y]=W2S(q.x+Math.sin(t*.5+q.w)*.7*s,.55+Math.sin(t*.8+q.w)*.22*s,q.z+Math.cos(t*.37+q.w)*.5*s);cx.globalAlpha=a;cx.globalCompositeOperation='lighter';cx.drawImage(c,x-c.o,y-c.o);cx.globalCompositeOperation='source-over';cx.fillStyle='#f4ffc0';cx.fillRect(x,y,2,1);cx.fillRect(x,y+1,1,1)}cx.globalAlpha=1}

/* ---- à chaque image ---- */
const ici=()=>{const S=J.S;return!!(S&&J.P&&!S.inside&&!S.city&&!S.isle&&J.GP)};
function ents(L,t,dt){if(!ici()){T0=-9;return}const c=J.cam,saut=Math.abs(c.x-cx0)>J.VW||Math.abs(c.y-cz0)>J.VH;cx0=c.x;cz0=c.y;Object.assign(ou,{x0:c.x/TW,x1:(c.x+J.VW)/TW,z0:c.y/TD,z1:(c.y+J.VH)/TD});jour=1-LUX.night;sec=1-pluie();
 /* on vient d'arriver (entrée dans le jeu, retour d'une île, porte de la maison) : tout est déjà là, rien ne surgit */
 const neuf=P0!==J.P||t-T0>2.5||t<T0||saut;T0=t;P0=J.P;dt=clamp(dt,0,.05);
 if(neuf){neufN=1;B=[];I=[];D=[];LU=[];Q.length=EAU.length=0;PS=null;brins.clear();prochain=3+H()*4;grand=5+H()*8;sautT=4+H()*6;caT=6;if(jour>.35&&!mouille()){bande(true,1);bande(true);const k=perchoir(-1,o=>o.type!=='tente');if(k)B.push({e:J.TH.snow?'rouge':'mesange',id:++bandeN,x:k.x,z:k.z,h:k.h,pc:k,m:H()<.5?1:0,st:'toit',t:0,a:'pose',fin:14+H()*20,n:0})}else if(jour<=.35){prochain=.5}}
 marcheurs(dt,t);oiseaux(dt,L,t);insectes(dt,L,t,neuf);canards(dt,L,t,neuf)}
return{ents,sol,nuit,pas,frole,passe,brin,get etat(){return{B,I,D,LU,Q,EAU,brins}}}};
