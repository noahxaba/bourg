/* ===== Bourg : les quatre îles au choix, en paysages =====
   Uniquement du dessin. Le choix, le prénom et la partie restent dans index.html (`cinIsle`, `cinLand`) : ce fichier ne lit que le terrain et ne modifie jamais S.
   Chaque île est une carte postale à son heure : Lincoln au petit matin, Chairman en plein après-midi, Grant au couchant, l'île à hélice sous les étoiles.
   La forme est la vraie : le terrain vient de `IN.maps` (même générateur, même graine que la partie). Les arbres et les maisons sont placés pour l'image.

   Branchement : index.html appelle `iles()`, qui fabrique une seule fois ce module en lui prêtant ses outils (J : S, TH et RM se lisent en direct). Ensuite, I = iles() :
     I.peint(g, W, H, t, o)   peint l'image ; o.k = île, o.dx = sens du passage (1 ou -1). Sans ce fichier, l'ancienne longue-vue s'affiche.
     I.nom(k)                 écrit le nom de l'île dans le ciel ; I.nom() l'efface
     I.mot(k)                 la phrase de l'île, dans le panneau
     I.cadre(vh, ih, z)       cadrage : la part de l'image cachée en haut sur un écran court, pour garder l'île au-dessus du panneau
     I.fin()                  rend la mémoire quand le film se ferme
   Pour régler une île : sa ligne dans VUE (heure, relief, bois, maisons) et sa mise en scène dans VIE. Une heure = une ligne de HEURE.
   Repères : le terrain se compte en cases (X de 0 à 60, Z de 0 à 72) ; `pr(L, X, Z)` donne sa place dans l'image. */
'use strict';
window.ILES=J=>{
const{mk,hex,mix,hash3,noise,spr,inBay,inGrad,inSun,inCloud,IN,ISLS,WA,BR,GR,PA,wmDist,wmMini,wmBlob,wmWalk,vegR,treeS,homeSpr}=J;
const HZ=80,Y0=110,Y1=290,FU=.52;/* horizon, fond et devant de l'île, fuite de la perspective */
const rgb=h=>hex(h),cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,ss=v=>{v=cl(v);return v*v*(3-2*v)};
const by=(x,y)=>inBay[(y&3)*4+(x&3)]/16-.47;
const R=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
/* ---- Les heures : ciel (haut vers horizon), mer (horizon vers nous), hauts-fonds, écume, nuages, puis la lumière posée sur chaque couleur : `m` multiplie, `a` ajoute, `s` sature ; `o` = direction et force de l'ombre ---- */
const HEURE={
 matin:{ciel:['#78a9dc','#8dbde4','#abd2e8','#cde3e2','#efe6c8','#ffdca6'],mer:['#f4e4c4','#b4e0d8','#7accd4','#54b2cc','#4098c0','#3784b2'],fond:['#d0f8e6','#74e2d2','#4cc8cc'],ec:'#ffffff',nua:['#fffaf0','#ffecd4','#f4d6c8','#cfc4d6','#a8b0d0'],m:[1.05,.99,.9],a:[4,2,6],s:1.08,l:[1,.2],o:[1.5,.25,.2],loin:'#a9bfd8',mot:'#fffaf0',omb:'#3c4a80'},
 jour:{ciel:['#3f8fdc','#58a5e6','#7abcee','#a2d4f4','#cdeaf6','#ecf8f4'],mer:['#b8e8f0','#6ccbe6','#41b0dc','#3096cc','#287eb8','#2369a4'],fond:['#d8fff0','#84f0e0','#4cd4dc'],ec:'#ffffff',nua:['#ffffff','#f4f9fe','#dce9f8','#b4cdee','#8cade0'],m:[1.03,1.02,.97],a:[2,2,0],s:1.2,l:[.7,.7],o:[.55,.35,.24],loin:'#8cb8e0',mot:'#ffffff',omb:'#24508e'},
 soir:{ciel:['#3a2f70','#573f86','#80569a','#b06ea2','#dc8f9c','#f8b88e','#ffe0a4'],mer:['#ffcf98','#eda48e','#c07f9e','#8d67a6','#64549c','#463f84','#34306e'],fond:['#ffd8b4','#e6a0ac','#ae7cb0'],ec:'#fff0dc',nua:['#ffe9c8','#ffc4a4','#ec95a0','#b06ea2','#74509a'],m:[1.03,.8,.72],a:[20,6,26],s:1.12,l:[.15,1.15],o:[.1,1.5,.3],loin:'#a4689c',mot:'#fff2d4',omb:'#3a2050'},
 nuit:{ciel:['#121033','#181744','#212356','#2d346c','#3f4c86','#5a6ca4'],mer:['#6076b0','#40528e','#2e3c74','#232d60','#1b224f','#161b42'],fond:['#a8c8e8','#5a80b8','#3c5a98'],ec:'#d4e4fa',nua:['#8c9cd0','#6474b0','#485690','#343e74','#262c5c'],m:[.5,.57,.78],a:[8,10,26],s:.95,l:[.9,.4],o:[.7,.5,.34],loin:'#36407a',mot:'#fff4d6',omb:'#0c0a28'}};
/* ---- Les îles : h heure, rel relief en pixels, bois(x, z, bruit) = chance d'un arbre, seul = arbres placés à la main, M maisons [niveau, X, Z], L lanternes, N passants [X, Z, X, Z] ---- */
const VUE={
 lac:{h:'matin',mot:'La brume se lève sur le lagon. Au milieu, un îlot n’attend que toi.',nb:46,rel:17,bois:(x,z,n)=>n>.42?.9:.16,seul:[[15.6,46.6],[18.6,47.6]],M:[[2,34.5,30],[1,25.5,38],[3,35.5,43]],L:[],N:[[30,40,30,53],[33,34,40,34]]},
 croissant:{h:'jour',mot:'Du sable tiède, une eau claire, et un voilier à l’ancre dans ta baie.',nb:44,rel:13,bois:(x,z,n)=>Math.hypot((x-30)/27,(z-70)/33)<1?0:n>.5?.8:.1,seul:[[9.5,53],[51,53],[15,46],[44,45]],M:[[3,24,37],[2,36.5,36.5],[1,47.5,49],[1,11.5,50]],L:[],N:[[20,43,38,43]]},
 archipel:{h:'soir',mot:'Un pont, une lanterne, encore un pont. Chaque îlot a sa lumière.',nb:40,rel:13,bois:(x,z,n)=>n>.5?.75:.2,seul:[[55,24],[5,33],[53,60],[16,62]],M:[[3,34.5,30],[1,51.5,38.5],[2,23,63.5],[1,47,55],[1,8,38.5]],L:[[12,34],[17,34],[41,34],[45,34],[30,42],[30,52],[37,59],[42,59],[50,45],[50,51]],N:[[22,34,38,34],[20,59,28,59]]},
 helice:{h:'nuit',mot:'Elle avance sans bruit. Ici, le ciel change un peu chaque soir.',nb:38,rel:10,bois:(x,z,n)=>Math.hypot((x-30)/13,(z-37)/12)<1?0:n>.44?.8:.22,seul:[[27.6,36.4],[32.6,37.6]],M:[[4,30,25.5],[2,18,33],[2,42.5,32],[3,38.5,46.5]],L:[[20.5,41],[24,45],[30,47],[36,29],[40.5,37],[24,29.5],[30,52],[14,34],[30,57],[46,36]],N:[[23,45,36,45]]}};
let mem={},dessous={},cur=null,prev=null,t0=0,sens=1,prets=0;
/* la lumière de l'heure, posée une fois sur chaque couleur */
const ton=(c,H)=>{const l=c[0]*.3+c[1]*.59+c[2]*.11;return c.map((v,i)=>cl(Math.round((l+(v-l)*H.s)*H.m[i]+H.a[i]),0,255))};
const teinte=(src,H)=>{const[c,g]=mk(src.width,src.height);g.drawImage(src,0,0);const im=g.getImageData(0,0,c.width,c.height),D=im.data;for(let i=0;i<D.length;i+=4)if(D[i+3]){const q=ton([D[i],D[i+1],D[i+2]],H);D[i]=q[0];D[i+1]=q[1];D[i+2]=q[2]}g.putImageData(im,0,0);return c};
/* case du terrain vers l'image : [x, y, échelle] */
const ech=Z=>1/(1+FU*(1-Z/72)),yv=Z=>Y1-(1-ech(Z))*(Y1-Y0)/(1-1/(1+FU));
const pr=(L,X,Z)=>{const s=ech(Z);return[L.W/2+(X-30)*L.tn*s,yv(Z)-L.haut(X,Z)*s,s]};
/* ---- Le terrain : vraie forme, rives arrondies, relief doux, peint colonne par colonne du premier plan vers le fond ---- */
const Q=4,MX=16,MZ=10,GW=(60+MX*2)*Q,GH=(72+MZ*2)*Q;
function terrain(k,W){
 const V=VUE[k],H=HEURE[V.h],G=IN.maps[k],sd=J.S.seed%991+5,sn=!!J.TH.snow,n1=noise(sd,3.1,110),n2=noise(sd+3,9,110),n3=noise(sd+7,1.3,110);
 const at=(x,z)=>x<0||z<0||x>59||z>71?WA:G[(z|0)*60+(x|0)],sec=(x,z)=>{const g=at(x,z);return g===WA||g===BR?0:1},herbe=(x,z)=>{const g=at(x,z);return g===GR||g===PA?1:0};
 const flou=(f,x,z)=>{x-=.5;z-=.5;const a=Math.floor(x),b=Math.floor(z),u=x-a,v=z-b;return(f(a,b)*(1-u)+f(a+1,b)*u)*(1-v)+(f(a,b+1)*(1-u)+f(a+1,b+1)*u)*v};
 /* nature de chaque point : 0 eau, 1 herbe, 2 sable, 3 chemin, 4 pont */
 const K=new Uint8Array(GW*GH),mer=new Uint8Array(GW*GH);
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=(i+.5)/Q-MX,z=(j+.5)/Q-MZ;let q=0;if(x>-1&&z>-1&&x<61&&z<73){const w=(n1(x+4,z+4)-.5)*.5,g=at(x,z);
   if(flou(sec,x+w,z-w)>.48)q=flou(herbe,x-w*1.6,z+w*1.6)>.5?1:2;if(g===PA&&q)q=3;if(g===BR)q=4}
  K[j*GW+i]=q;mer[j*GW+i]=q===0||q===4?1:0}
 const terre=mer.map(v=>v?0:1),DT=wmDist(mer,GW,GH),DM=wmDist(terre,GW,GH);
 const ig=(x,z)=>cl(Math.floor((z+MZ)*Q),0,GH-1)*GW+cl(Math.floor((x+MX)*Q),0,GW-1);
 const HT=new Float32Array(GW*GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const n=j*GW+i,q=K[n];if(!q)continue;if(q===4){HT[n]=2.4;continue}const d=DT[n]/Q,x=i/Q+4,z=j/Q+4;HT[n]=.5+1.1+ss(d/1.1)*.9+(q===2?0:1)+ss((d-1.4)/7)*V.rel*(.1+ss((n2(x,z)-.22)/.56)*1.05)}
 /* relief adouci : pas de marche d'une case à l'autre */
 for(let p=0;p<3;p++){const A=HT.slice();for(let j=2;j<GH-2;j++)for(let i=2;i<GW-2;i++){const n=j*GW+i;if(!K[n]||K[n]===4)continue;let s=0,c=0;for(const e of[0,-2,2,-2*GW,2*GW])if(K[n+e]&&K[n+e]!==4){s+=A[n+e];c++}HT[n]=s/c}}
 const L={k,V,H,W,tn:Math.min(W,214)*.0186,haut:(x,z)=>HT[ig(x,z)],nat:(x,z)=>K[ig(x,z)],dt:(x,z)=>DT[ig(x,z)]/Q,sn};
 const T=c=>ton(rgb(c),H),om=H.omb;
 const g1=sn?'#eaf0fb':J.TH.grass,g2=sn?'#cbd7f0':J.TH.grass2,PAL={1:[mix(g2,om,sn?.24:.34),mix(g2,om,sn?.08:.12),mix(g1,g2,.35),mix(g1,sn?'#ffffff':'#fff0a0',.16),mix(g1,sn?'#ffffff':'#fff4b0',.42)],2:[mix(J.TH.sand,om,.3),mix(J.TH.sand,om,.12),J.TH.sand,mix(J.TH.sand,'#fffaf0',.3),mix(J.TH.sand,'#fffaf0',.55)],3:[mix(sn?'#c4bada':J.TH.path,om,.24),mix(sn?'#c4bada':J.TH.path,om,.1),sn?'#d2cae4':J.TH.path,mix(sn?'#d2cae4':J.TH.path,'#fff4d6',.25),mix(sn?'#d2cae4':J.TH.path,'#fff4d6',.42)],4:['#6a4438','#8f6044','#b5835a','#cc9a6c','#deb184']};
 for(const q in PAL)PAL[q]=PAL[q].map(T);const fl=(sn?['#ffffff','#b8c8ea']:J.TH.flowers).map(T),fonds=H.fond.map(rgb),mouil=T(mix(J.TH.sand,mix(J.TH.water,om,.4),.42)),talus=[T(mix(sn?'#a8a4cc':J.TH.cliff,om,.3)),T(mix(sn?'#a8a4cc':J.TH.cliff,om,.52))];
 const gl=['#eef6fd','#a8d2ee','#d4ecfa'].map(T),etroit=n=>{for(const[a,b]of[[4,0],[-4,0],[0,4],[0,-4],[3,3],[-3,3],[3,-3],[-3,-3],[8,0],[-8,0],[0,8],[0,-8]]){const v=DM[n+a+b*GW];if(v>=6.6)return false}return true};
 const HI=422,[c,g]=mk(W,HI),im=g.createImageData(W,HI),B=im.data,ec=[],put=(x,y,p,a=255)=>{if(y<0||y>=HI)return;const j=(y*W+x)*4;B[j]=p[0];B[j+1]=p[1];B[j+2]=p[2];B[j+3]=a};
 const ligne=[];for(let z=82;z>-9;z-=.16)ligne.push([z,ech(z),yv(z)]);
 for(let x=0;x<W;x++){let yb=HI;for(const[z,s,y0]of ligne){const X=30+(x+.5-W/2)/(L.tn*s);if(X<=-MX||X>=60+MX)continue;const n=ig(X,z),q=K[n],ht=HT[n]*s,y=Math.round(y0-ht);if(y>=yb)continue;const y2=yb;yb=y;
   if(!q){const d=DM[n]/Q;const mare=Math.hypot((X-ISLS[k].e[0])/3.6,(z-ISLS[k].e[1])/2.5)<1.3&&IN.maps[k][(ISLS[k].e[1])*60+ISLS[k].e[0]]===WA;if(mare||d<1.7&&etroit(n)){/* rivière, bras de mer, étang : eau claire, sans écume ; l'étang gèle avec la neige */const gel=sn&&mare;for(let Y=y;Y<Math.min(y2,HI);Y++)put(x,Y,gel?gl[d<.35?0:n3(X+16,z+16)+by(x,Y)*.3>.62?2:1]:d<.3?fonds[0]:d+by(x,Y)*.7<.75?fonds[1]:fonds[2],gel?255:235);continue}if(d<7.5)for(let Y=y;Y<Math.min(y2,HI);Y++){const w=d+(n2(X+16,z+16)-.5)*2.6+by(x,Y)*1.7;if(w<1.2)put(x,Y,fonds[0],235);else if(w<3)put(x,Y,fonds[1],225);else if(w<5)put(x,Y,fonds[2],w<4.1?205:135);if(d<2.6)ec.push(x,Y,d)}continue}
   const e=3,gx=HT[n+e]-HT[n-e],gz=HT[Math.min(K.length-1,n+e*GW)]-HT[Math.max(0,n-e*GW)],P=PAL[q],d=DT[n]/Q;
   for(let Y=y;Y<Math.min(y2,HI);Y++){const bb=by(x,Y);let v=2+(gx*H.l[0]+gz*H.l[1])*.55+(n3(X+16,z+16)-.5)*1.5+(n2(X+16,z+16)-.5)*1.1+bb*.9,col;
    if(q===2){if(d<.55)col=mouil;else v+=.25}
    if(q===4)v=(Math.floor((K[n-1]===4&&K[n+1]===4?X:z)*2)%2?1:2.6)+(Y-y>1?-2:0);
    if(!col)col=P[Math.round(cl(v,0,4))];
    if(q===1){const f=hash3(x,Y,sd);if(f<.012+(k==='lac'?.012:0)&&d>1.6)col=fl[(f*4e4|0)%fl.length];else if(f>.985)col=P[1]}
    /* face d'un talus : le bord de l'herbe au-dessus du sable ou de l'eau */
    if(Y-y>=1&&q!==4&&d<1.7)col=talus[Y-y>1?1:0];
    put(x,Y,col)}}}
 g.putImageData(im,0,0);L.sol=c;L.ec=ec;
 bois(L,sd);plante(L,g);return L}
/* ---- Ce qui se dresse : arbres en bosquets, maisons, lanternes ---- */
function bois(L,sd){const{V}=L,n=noise(sd+21,6.5,110),A=[],libre=(x,z,r)=>A.every(([a,b])=>Math.hypot(a-x,(b-z)*1.1)>r)&&V.M.every(([,a,b])=>Math.abs(a-x)>4.2||z<b-3.6||z>b+3.4)&&V.L.every(([a,b])=>Math.hypot(a-x,b-z)>2.4)&&V.N.every(([a,b,c,d])=>x<Math.min(a,c)-1.6||x>Math.max(a,c)+1.6||z<Math.min(b,d)-.5||z>Math.max(b,d)+4.2);
 const ok=(x,z)=>L.nat(x,z)===1&&L.dt(x,z)>1.1&&[-1,1].every(e=>L.nat(x+e,z)!==3)&&L.nat(x,z+1)!==3;
 for(const[x,z]of V.seul)A.push([x,z,1.22]);
 for(let i=0;i<1500&&A.length<V.nb;i++){const x=1+vegR(i,1,sd)*58,z=1+vegR(i,2,sd)*70;if(!ok(x,z))continue;const v=n(x+4,z+4);/* un arbre ne cache pas l'eau qui dessine l'île : lagon, rivière, bras de mer */if([2,3.5,5].some(e=>!L.nat(x,z-e))&&vegR(i,5,sd)>.12)continue;if(vegR(i,3,sd)>V.bois(x,z,v))continue;if(libre(x,z,v>.48?2.15:3.4))A.push([x,z,.84+vegR(i,4,sd)*.3])}
 L.A=A}
/* une miniature du jeu, à la lumière de l'heure ; gardée par taille */
function mini(L,id,spr,ht){const q=Math.max(4,Math.round(ht)),key=L.V.h+id+q;if(dessous[key])return dessous[key];const s=spr(),m=wmMini(s,q/s.h);return dessous[key]={...m,c:teinte(m.c,L.H)}}
function plante(L,g){const D=L.D=[],H=L.H,U=L.W<214?L.W/195:214/195,sd=J.S.seed%97;
 L.A.forEach(([X,Z,z],i)=>{const[x,y,s]=pr(L,X,Z),pin=J.TH.tree!=='palm'&&vegR(i,8,sd)<(J.TH.tree==='pine'?1:.34),v=(vegR(i,9,sd)*3)|0,alt=vegR(i,7,sd)<.4;const m=mini(L,(pin?'p':'a')+v+(alt?1:0),()=>pin?treeS('pine',0,0,v):treeS(J.TH.tree,0,alt,v),(pin?21:18.5)*z*s*U);D.push({x,y,m,X,Z,a:1,n:i})});
 for(const[lv,X,Z]of L.V.M){const[x,y,s]=pr(L,X,Z),m=mini(L,'m'+lv+X,()=>homeSpr({lv,wall:(X|0)%4,roof:(X*7|0)%5,pend:0}),[0,24,26,29,31][lv]*s*U);D.push({x,y,m,X,Z,m2:1})}
 D.sort((a,b)=>a.y-b.y);
 /* ombres : toutes sur le terrain, dans le sens de la lumière */
 g.globalCompositeOperation='source-atop';for(const e of D){const w=e.m.c.width*(e.m2?.5:.38),[ox,oy,al]=H.o,n=e.m2?5:6;g.globalAlpha=al*.55;for(let i=0;i<=n;i++){const u=i/n,r=w*(1-u*.35);wmBlob(g,e.x+ox*e.m.c.height*.42*u,e.y+oy*e.m.c.height*.36*u,Math.max(2,r*.8),Math.max(1,Math.round(r*.3)),i%2?H.omb:H.omb)}}g.globalAlpha=1;g.globalCompositeOperation='source-over';
 L.lum=[];for(const e of D)if(e.m2)L.lum.push([e.x,e.y-e.m.c.height*.12,13,1]);
 for(const[X,Z]of L.V.L){const[x,y]=pr(L,X,Z);D.push({x,y,la:1,X,Z});L.lum.push([x,y-7,8])}D.sort((a,b)=>a.y-b.y)}
/* halo en paliers tramés : jamais de dégradé recréé à chaque image */
const halos={};function halo(r,c,al){const id=r+c+al;if(halos[id])return halos[id];const n=r*2+1,[q,g]=mk(n,n),p=rgb(c),im=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=1-Math.hypot(x-r,(y-r)*1.25)/r;if(v<=0)continue;const i=(y*n+x)*4,k=Math.round(cl(v*1.1+by(x,y)*.24)*4)/4;im.data[i]=p[0];im.data[i+1]=p[1];im.data[i+2]=p[2];im.data[i+3]=k*k*al*255}g.putImageData(im,0,0);return halos[id]=q}
/* ---- Le lointain : ciel, astres, reliefs à l'horizon, mer. Peint une fois par île ---- */
function lointain(L){const{W,H,k}=L,HI=422,[c,g]=mk(W,HI),lo=rgb(H.loin);g.drawImage(inGrad(W,HZ,H.ciel),0,0);
 if(k==='helice'){/* la Voie lactée en travers du ciel */const n=noise(9,7,W+90);for(let y=0;y<HZ;y++)for(let x=0;x<W;x++){const d=Math.abs((x-W*.36)*.42+(y-38)*.9)/22;if(d<1&&(1-d)*n(x,y+9)+by(x,y)*.34>.5)R(g,'#3e4684',x,y)}}
 const mont=(cx,w,h,f,coul,pied)=>{for(let x=Math.max(0,Math.floor(cx-w));x<Math.min(W,cx+w);x++){const u=Math.abs(x+.5-cx)/w,t=h*f(u,x);for(let y=0;y<t;y++){const v=y/t,b=(x-cx)/w*.9+by(x,HZ-y)*.6;R(g,b>.12?mix(coul,H.omb,.14):v>.8&&pied?pied:coul,x,HZ-1-y)}}};
 const cime=(p,s)=>(u,x)=>Math.pow(1-u,p)*(.92+Math.sin(x*.6+s)*.04+Math.sin(x*.23+s)*.06);
 if(k==='lac'){/* le mont Franklin, très loin, dans la brume */const X=W*.79;mont(X,46,30,(u,x)=>Math.min(.86,cime(1.35,1)(u,x)),mix(H.loin,'#f4e8d0',.28),'#f0eee8');mont(X-34,30,11,cime(1.1,3),mix(H.loin,'#f4e8d0',.44));mont(W*.12,40,9,cime(1,5),mix(H.loin,'#f4e8d0',.5));L.vol=[X,HZ-26]}
 else if(k==='croissant'){mont(W*.1,34,8,cime(1,2),H.loin);mont(W*.93,30,6,cime(1.2,4),mix(H.loin,'#ffffff',.2))}
 else if(k==='archipel'){mont(W*.08,26,13,cime(1.2,1),H.loin);mont(W*.27,17,7,cime(1,2),mix(H.loin,'#f8b88e',.34));mont(W*.74,20,8,cime(1,6),mix(H.loin,'#f8b88e',.34));mont(W*.94,28,17,cime(1.3,5),H.loin)}
 g.drawImage(inGrad(W,HI-HZ,H.mer),0,HZ);R(g,H.mer[0],0,HZ,W,1);
 /* la mer s'assombrit et s'éclaircit en longues plaques, plus serrées au loin */
 const n=noise(41,8,W+HI);for(let y=HZ+4;y<HI;y++){const d=(y-HZ)/(HI-HZ),ec=.35+d*1.6;for(let x=0;x<W;x++){const v=n((x-W/2)/ec*.5+90,(y-HZ)*1.9/(.4+d)+4)+by(x,y)*.22;const f=Math.min(1,d*3.2);if(v>.74){g.globalAlpha=.16*f;R(g,'#ffffff',x,y);g.globalAlpha=1}else if(v<.27){g.globalAlpha=.13*f;R(g,H.omb,x,y);g.globalAlpha=1}}}
 L.fond=c}
/* étoiles : tirées une fois, elles scintillent chacune à son rythme */
function etoiles(g,W,t,n){for(let i=0;i<n;i++){const x=vegR(i,1,77)*W|0,y=vegR(i,2,77)*(HZ-8)|0,v=Math.sin(t*(1+vegR(i,3,77))+i*2.4);if(v<-.55)continue;R(g,i%6===0?'#fff4d6':i%3?'#8f9cd8':'#cfd8ff',x,y);if(i%17===0&&v>.4){R(g,'#7f8cc8',x-1,y,3);R(g,'#7f8cc8',x,y-1,1,3);R(g,'#ffffff',x,y)}}}
/* colonne de lumière sous le soleil ou la lune : elle ne passe jamais sur la terre (elle est peinte avant) */
function traine(g,X,t,c,w0,al){for(let y=HZ+1;y<330;y+=y<HZ+16?1:2){const d=(y-HZ)/250,w=w0+d*26+Math.sin(y*1.7+t*2.4)*(2+d*7);if(w<1||Math.sin(y*2.3-t*1.7)<-.55)continue;g.globalAlpha=al*(1-d*.8);R(g,c,X-w/2+Math.sin(y*.9+t*1.6)*(1+d*5),y,Math.round(w))}g.globalAlpha=1}
/* vaguelettes : fines et serrées au loin, larges devant ; `v` = vitesse, pour l'île qui avance */
function vagues(g,L,t,v){const{W,H}=L,n=54;for(let i=0;i<n;i++){const d=(i+.5)/n,y=HZ+4+d*d*250,s=.4+d*1.5,sp=(v?v:2.2)*(.3+d),W2=W+30,x=((vegR(i,5,31)*W2+t*sp)%W2+W2)%W2-15,q=Math.sin(t*(.9+vegR(i,6,31)*.7)+i*2.7);if(q<-.1)continue;const w=Math.round((3+vegR(i,7,31)*5)*s);g.globalAlpha=(d<.2?.65:.42)*Math.min(1,q+.3);R(g,d<.16?H.ec:H.fond[1],x,y,w);if(d>.35&&q>.3)R(g,H.ec,x+1,y-1,Math.max(1,w>>1))}g.globalAlpha=1}
/* ressac : douze dessins, peints au premier passage puis relus en boucle */
function ressac(g,L,t){const N=12,f=J.RM?3:Math.floor(t*4.2)%N;L.rs=L.rs||[];if(!L.rs[f]){const[c,q]=mk(L.W,422),im=q.createImageData(L.W,422),e=rgb(L.H.ec),E=L.ec;for(let i=0;i<E.length;i+=3){const x=E[i],y=E[i+1],d=E[i+2],ph=vegR(x>>3,y>>2,4)*.5,u=((f/N+ph)%1),r=.2+u*1.75;if(Math.abs(d-r)<.2+.1*(1-u)&&vegR(x>>1,y,9)>u*.72||d<.3){const j=(y*L.W+x)*4;im.data[j]=e[0];im.data[j+1]=e[1];im.data[j+2]=e[2];im.data[j+3]=d<.3?215:235*(1-u*.65)}}q.putImageData(im,0,0);L.rs[f]=c}g.drawImage(L.rs[f],0,0)}
const nuage=(g,L,x,y,s,n,al)=>{const id=L.V.h+s+'_'+n;let c=dessous[id];if(!c){const[a,b]=mk(s*4+4,s*2+8);inCloud(b,s*2+2,Math.round(s*1.6)+2,s,n,L.H.nua);c=dessous[id]=a}g.globalAlpha=al===undefined?1:al;g.drawImage(c,Math.round(x-s*2-2),Math.round(y-s*1.6-2));g.globalAlpha=1};
const derive=(x,t,v,W,m)=>((x+t*v+m)%(W+m*2)+W+m*2)%(W+m*2)-m;
/* un oiseau : trois positions d'ailes, il bat puis plane */
function oiseau(g,x,y,t,i,c,z){const b=Math.sin(t*.7+i*2),q=b>.2?0:Math.round(Math.sin(t*9+i*1.7));x=Math.round(x);y=Math.round(y);R(g,c,x,y,z?2:1);if(z){const e=q?-q*2:-2;R(g,c,x-2,y-q-(q?0:1),2);R(g,c,x+2,y-q-(q?0:1),2);R(g,c,x-4,y+e,2);R(g,c,x+4,y+e,2)}else{R(g,c,x-1,y-q);R(g,c,x+1,y-q);R(g,c,x-2,y-q-(q?0:1));R(g,c,x+2,y-q-(q?0:1))}}
/* le Sloughi, à l'ancre : coque crème et lie-de-vin, voiles ferlées, un pavillon, son reflet qui tremble */
const NAV=['..........p.........','..........pff.......','..........p.........','.........ep.........','........eep.........','.......eeepw........','......eeeepww.......','......eeeepwww......','.....eeeeepwwww.....','....eeeeeepwwwww....','....eeeeeepwwwwww...','...eeeeeeepwwwwwww..','...eeeeeeepwwwwwww..','..........p.........','.o........p.......oo','.ooooooooooooooooooo','..rrrrrrrrrrrrrrrrr.','..RRRRRRRRRRRRRRRR..','...RRRRRRRRRRRRRR...'];
function voilier(g,L,x,y,t){const P=dessous.nav||(dessous.nav=teinte(spr(NAV,{p:'#7a4c3a',f:'#d8443c',e:'#ead8c4',w:'#fffaf0',o:'#c8905c',r:'#a83848',R:'#7a2844'}),L.H)),r=J.RM?0:Math.round(Math.sin(t*1.1)*.9);x=Math.round(x);y=Math.round(y);for(let i=0;i<9;i++){const w=17-i*1.4+Math.sin(t*2+i)*2;g.globalAlpha=.4-i*.035;R(g,i<3?'#8a4a64':'#e8fbff',x-w/2+Math.sin(t*2.2+i*1.3)*1.4,y+1+i,Math.round(w))}g.globalAlpha=1;
 /* il roule doucement : le haut du mât penche d'un pixel */const h=P.height;g.drawImage(P,0,0,P.width,9,x-10+r,y-h+1,P.width,9);g.drawImage(P,0,9,P.width,h-9,x-10,y-h+10,P.width,h-9)}
/* une barque et sa rame */
function barque(g,L,x,y,t,d){x=Math.round(x);y=Math.round(y);const o=T2(L,'#4a2c3c'),b=T2(L,'#b47a50'),h=T2(L,'#e0ac78');g.globalAlpha=.5;for(let i=0;i<5;i++)R(g,L.H.ec,x-d*(9+i*5)+Math.sin(t*3+i)*1,y+1+(i%2),4-(i>>1));g.globalAlpha=1;R(g,o,x-7,y-2,14,3);R(g,b,x-6,y-2,12,2);R(g,h,x-7,y-3,14);R(g,o,x-5,y+1,10);R(g,T2(L,'#4a6a9a'),x-1,y-7,4,4);R(g,T2(L,'#f4c8a4'),x-1,y-10,3,3);R(g,T2(L,'#e8c870'),x-2,y-11,5);R(g,T2(L,'#e8c870'),x-1,y-12,3);const q=Math.sin(t*2.2);for(let i=0;i<8;i++)R(g,h,x+2+i*(q>0?.9:.6),y-6+i,1);R(g,'#ffc860',x+d*6,y-6,2,2);g.globalCompositeOperation='lighter';g.drawImage(halo(9,'#ffa850',.34),x+d*6-8,y-14);g.globalCompositeOperation='source-over'}
const T2=(L,c)=>{const id='c'+L.V.h+c;return dessous[id]||(dessous[id]='#'+ton(rgb(c),L.H).map(v=>v.toString(16).padStart(2,'0')).join(''))};
/* ---- La mise en scène de chaque île : ciel(…) derrière, sol(…) sur l'île, avant(…) par-dessus ---- */
const VIE={
 lac:{ciel(g,L,t){const W=L.W;inSun(g,W*.2,HZ-13,8);nuage(g,L,derive(W*.55,t,.5,W,50),34,11,3,.85);nuage(g,L,derive(W*.05,t,.35,W,50),50,9,8,.8);nuage(g,L,derive(W*.86,t,.7,W,50),16,8,5,.7);
   /* un filet de fumée sur le volcan endormi */for(let i=0;i<7;i++){const u=(t*.05+i/7)%1;g.globalAlpha=.55*(1-u);R(g,'#fff6e6',L.vol[0]+u*16+Math.sin(u*7+i)*1.6,L.vol[1]-u*17,2+Math.round(u*4),2)}g.globalAlpha=1},
  eau(g,L,t){traine(g,L.W*.2,t,'#fff2c8',5,.6)},
  avant(g,L,t){const W=L.W;/* la brume glisse sur le lagon et la rivière, sans jamais couvrir les maisons */
   for(const[X,Z,w,p]of[[11,42,34,0],[21,52,40,2],[15,57,30,4],[46,61,26,1],[43,47,20,3],[24,11,46,5]]){const[x,y]=pr(L,X,Z),a=.5+.32*Math.sin(t*.35+p*1.4),q=brume(w);g.globalAlpha=J.RM?.6:a;g.drawImage(q,Math.round(x-w+Math.sin(t*.13+p)*9),Math.round(y-4))}g.globalAlpha=1;
   /* trois hérons blancs traversent en file */const u=(t*.045)%1.5;for(let i=0;i<3;i++){const x=W*1.12-(u*W*1.35)+i*11,y=196-u*46+i*5+Math.sin(t+i)*1.5;if(!J.RM||i<3)oiseau(g,J.RM?W*.34+i*12:x,J.RM?170+i*6:y,t,i,'#ffffff',1)}
   ronds(g,L,...pr(L,11.5,50),t,0)}},
 croissant:{ciel(g,L,t){const W=L.W;nuage(g,L,derive(W*.84,t,.5,W,70),70,26,14,.97);nuage(g,L,derive(W*.1,t,.4,W,70),66,18,11,.95);nuage(g,L,derive(W*.45,t,.9,W,60),28,10,22,.9)},
  eau(g,L,t){/* éclats de plein soleil */for(let i=0;i<20;i++){const n=Math.floor(t*.9+i*.37),l=(t*.9+i*.37)%1,x=vegR(n,i,5)*L.W,y=HZ+8+vegR(n,i,6)*230;if(l>.6)continue;const q=l>.15&&l<.42;R(g,'#ffffff',x,y);if(q){R(g,'#ffffff',x-1,y,3);R(g,'#ffffff',x,y-1,1,3)}}},
  objets(L){const[x,y]=pr(L,30,64);return[{y,f:(g,t)=>voilier(g,L,x,y,t)}]},
  avant(g,L,t){const W=L.W,[x0,y0]=pr(L,13.5,55);/* un cerf-volant tenu depuis la plage */const kx=x0+26+Math.sin(t*.7)*7+Math.sin(t*1.9)*2,ky=y0-74+Math.sin(t*.9+1)*5;g.globalAlpha=.75;for(let i=0;i<=30;i++){const u=i/30;if(i%2)R(g,'#fffaf0',x0+(kx-x0)*u,y0-6+(ky+5-y0+6)*u+Math.sin(u*Math.PI)*9)}g.globalAlpha=1;
   for(let j=-6;j<=8;j++){const w=j<0?6+j:Math.round((8-j)*.75);R(g,'#7a2844',kx-w-1,ky+j,w*2+3);if(w>0){R(g,j<0?'#ff7a5c':'#ffd36b',kx-w,ky+j,w+1);R(g,j<0?'#e0483c':'#f0a83c',kx+1,ky+j,w)}}
   for(let i=0;i<13;i++){const x=kx-i*1.2+Math.sin(t*4-i*.7)*(1+i*.16),y=ky+9+i*1.5;R(g,i%4===1?'#e0483c':'#fffaf0',x-(i%4===1?1:0),y,i%4===1?3:1)}
   wmWalk((x,y,c,w=1,h=1)=>R(g,c,x,y,w,h),x0-2,y0+1,{hair:'#6a3a2a',jacket:'#e86a4a',pants:'#3f5a8a'},0);
   /* mouettes au-dessus de la baie */for(let i=0;i<4;i++){const a=t*(.22+i*.03)+i*1.7,[bx,by2]=pr(L,30,58);oiseau(g,bx+Math.cos(a)*(26+i*5),by2+18-i*5+Math.sin(a)*9,t,i,'#ffffff',i<2)}}},
 archipel:{ciel(g,L,t){const W=L.W;inSun(g,W*.52,HZ-9,10);nuage(g,L,derive(W*.2,t,.4,W,60),44,13,3,.9);nuage(g,L,derive(W*.9,t,.5,W,60),32,15,8,.9);nuage(g,L,derive(W*.6,t,.3,W,60),14,8,5,.7);
   /* de longs filets de nuages barrent le soleil */for(const[x,y,w]of[[.5,HZ-12,34],[.58,HZ-6,46],[.36,HZ-19,30]])R(g,'#e08c96',derive(W*x,t,.25,W,40)-w/2,y,w);
   /* un vol d'oies rentre */const u=(t*.03)%1.3;for(let i=0;i<7;i++){const q=Math.ceil(i/2)*(i%2?1:-1);oiseau(g,(J.RM?.3:u)*W*1.2-20-Math.abs(q)*6,40-u*8+q*3.2,t,i,'#4a2c5e',0)}},
  eau(g,L,t){traine(g,L.W*.52,t,'#ffe6b0',9,.8)},
  objets(L){return[{bouge:1,f:(g,t)=>{const u=J.RM?.42:(t*.022)%1,q=u<.5?u*2:2-u*2,X=3+q*10,Z=51.5+Math.sin(q*3)*2.5,[x,y]=pr(L,X,Z);barque(g,L,x,y+Math.sin(t*1.6)*.6,t,u<.5?1:-1)}}]},
  avant(g,L,t){ronds(g,L,...pr(L,40,49),t,1)}},
 helice:{ciel(g,L,t){const W=L.W;etoiles(g,W,t,90);/* la lune */const X=W*.84,Y=54;g.globalCompositeOperation='lighter';g.drawImage(halo(30,'#7f92e0',.42),X-30,Y-30);g.globalCompositeOperation='source-over';for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++){const d=Math.hypot(x,y);if(d>8.3)continue;R(g,d>7.3?'#d4d4ee':(Math.hypot(x+2,y-1)<2.2||Math.hypot(x-3,y+3)<1.7||Math.hypot(x-2,y-4)<1.3)?'#dcd8ea':x+y<3?'#fffaf0':'#f0ecf4',X+x,Y+y)}
   nuage(g,L,derive(W*.2,t,-1.1,W,60),62,12,3,.55);nuage(g,L,derive(W*.7,t,-.8,W,60),70,15,8,.6);
   /* une étoile filante, de loin en loin */const n=Math.floor(t/9),u=(t%9)/.9;if(u<1&&n&&!J.RM)for(let i=0;i<14;i++){g.globalAlpha=(1-i/14)*Math.sin(u*Math.PI);R(g,'#fff4d6',W*(.2+vegR(n,1,2)*.3)+u*46-i*1.5,12+vegR(n,2,2)*14+u*17-i*.55)}g.globalAlpha=1},
  eau(g,L,t){traine(g,L.W*.84,t,'#dfe6ff',6,.5);
   /* le sillage : elle va vers la gauche, l'eau s'ouvre devant et file derrière */const[a,b]=pr(L,58,40),[e,f]=pr(L,1,33);for(let i=0;i<34;i++){const u=(t*.16+vegR(i,1,8))%1,s=i%2?1:-1,x=a-6+u*(L.W-a+16),y=b+s*(5+u*20)+vegR(i,2,8)*9-4;g.globalAlpha=.75*(1-u);R(g,L.H.ec,x,y,Math.round(3+u*7))}for(let i=0;i<14;i++){const u=(t*.22+i/14)%1,s=i%2?1:-1;g.globalAlpha=.6*(1-u);R(g,L.H.ec,e-7+u*17,f+s*(3+u*22),Math.round(2+u*4))}g.globalAlpha=1},
  avant(g,L,t){if(L.sn)return;/* lucioles autour de la place */for(let i=0;i<12;i++){const a=t*.2+i*2.1,[x,y]=pr(L,30+Math.cos(a)*(7+i%4*3),38+Math.sin(a*1.3)*(6+i%3*3)),v=Math.sin(t*1.7+i*2.6);if(v<0)continue;R(g,v>.5?'#f4ffb0':'#a8c870',x,y-5-Math.sin(t+i)*3);if(v>.7)R(g,'#6a8a58',x-1,y-5-Math.sin(t+i)*3)}}}};
const brume=w=>{const id='br'+w;if(dessous[id])return dessous[id];const[c,g]=mk(w*2,11);for(let y=0;y<11;y++)for(let x=0;x<w*2;x++){const u=(x-w)/w,v=(y-5-Math.sin(x*.21+w)*1.6)/5;if(1-u*u-v*v+by(x,y)*.7>.32)R(g,1-u*u-v*v>.62?'#fffdf4':'#eef4ee',x,y)}return dessous[id]=c};
/* un poisson a sauté : des ronds s'élargissent */
function ronds(g,L,x,y,_s,t,i){const u=((t+i*2.5)%6)/1.8;if(u>1||J.RM)return;g.globalAlpha=.8*(1-u);const r=Math.round(2+u*8);R(g,L.H.ec,x-r+2,y-r*.35,r*2-3);R(g,L.H.ec,x-r+2,y+r*.35,r*2-3);R(g,L.H.ec,x-r,y,1);R(g,L.H.ec,x+r,y,1);if(u<.2)R(g,'#ffffff',x,y-4+u*8,1,3);g.globalAlpha=1}
/* ---- L'île debout : arbres dans le vent, maisons, fumées, lanternes, passants, du fond vers le devant ---- */
function debout(g,L,t){const H=L.H,nu=L.V.h==='nuit',so=L.V.h==='soir',d=L.V.h==='nuit'?-1:1,O=L.obj||(L.obj=VIE[L.k].objets?VIE[L.k].objets(L):[]);
 for(const o of O)if(o.bouge||o.y<150)o.f(g,t);
 const px=(x,y,c,w=1,h=1)=>R(g,c,x,y,w,h),N=L.V.N.map(([a,b,c,e],i)=>{const u=J.RM?.4:(t*.05+i*.37)%2,q=u<1?u:2-u,[x,y]=pr(L,a+(c-a)*q,b+(e-b)*q);return{x,y,i}}),look=[{hair:'#7a4a34',jacket:'#d8604c',pants:'#4a4a74'},{hair:'#e0b060',jacket:'#4a8a9a',pants:'#6a4a4a'}].map(l=>Object.fromEntries(Object.entries({skin:'#fbd1b6',...l}).map(([a,b])=>[a,T2(L,b)])));let ni=N.sort((a,b)=>a.y-b.y);
 for(const e of L.D){while(ni.length&&ni[0].y<e.y){const p=ni[0];ni=ni.slice(1);wmWalk(px,p.x,p.y,look[p.i%2],Math.floor(t*3.4+p.i)&1)}
  if(e.la){R(g,T2(L,'#4a3444'),e.x,e.y-6,1,6);R(g,'#ffd980',e.x-1,e.y-9,3,3);R(g,'#fff6d0',e.x,e.y-8);continue}
  const m=e.m,x=Math.round(e.x-m.ax),y=Math.round(e.y-m.ay);
  if(e.a){/* la rafale traverse l'île : la cime part d'un pixel, le pied ne bouge pas */const f=J.RM?0:Math.sin(t*1.15-e.X*.11*d-e.Z*.05)+.35*Math.sin(t*2.7+e.n*1.9),q=f>.72?d:0,w=m.c.width,h=m.c.height,k=Math.round(h*.46);if(q){g.drawImage(m.c,0,0,w,k,x+q,y,w,k);g.drawImage(m.c,0,k,w,h-k,x,y+k,w,h-k)}else g.drawImage(m.c,x,y);continue}
  g.drawImage(m.c,x,y);if((nu||so)&&m.gl)g.drawImage(m.gl,x,y);
  for(const[a,b]of m.ch||[])for(let j=0;j<5;j++){const u=J.RM?j/5:(t*.2+j/5+e.X*.13)%1;g.globalAlpha=(nu?.42:.78)*(1-u);const r=u<.3?1:u<.65?2:3;R(g,H.nua[u<.5?0:1],x+a-r/2+(u*u*9)*d+Math.sin(u*6+e.X)*1.2,y+b-1-u*19,r,r)}g.globalAlpha=1}
 for(const p of ni)wmWalk(px,p.x,p.y,look[p.i%2],Math.floor(t*3.4+p.i)&1);
 for(const o of O)if(!o.bouge&&o.y>=150)o.f(g,t);
 if(nu||so){g.globalCompositeOperation='lighter';for(let i=0;i<L.lum.length;i++){const[x,y,r,m]=L.lum[i],q=halo(Math.round(r*(nu?1.25:1)),'#ff9c48',(nu?.8:.5)*(m?.6:1));g.globalAlpha=J.RM?.9:.86+.14*Math.sin(t*2.1+i*1.7);g.drawImage(q,Math.round(x-q.width/2),Math.round(y-q.height/2))}g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
/* ce qui tombe suit la saison : quelques flocons, pétales ou feuilles, jamais un rideau */
function saison(g,L,t){const W=L.W,n=L.sn?26:J.TH.season==='printemps'||J.TH.season==='automne'?9:0,C=L.sn?['#ffffff','#e4ecfb']:J.TH.season==='automne'?['#e08a4a','#f0b860']:['#ffd4de','#fff4f4'],d=L.V.h==='nuit'||L.sn?-1:1;for(let i=0;i<n;i++){const v=.5+vegR(i,1,9)*.7,x=derive(vegR(i,2,9)*W+Math.sin(t*.7+i)*5,t,5*v*d,W,6),y=(vegR(i,3,9)*330+t*9*v)%330;R(g,C[i&1],x,y,L.sn?(v>1?2:1):2,L.sn&&v>1?2:1)}}
function ile(k,W){const id=k+W+J.TH.ck+J.TH.season+(J.TH.snow?1:0);let L=mem[id];if(!L){L=mem[id]=terrain(k,W);lointain(L)}return L}
function arriere(g,L,t){g.drawImage(L.fond,0,0,L.W,HZ,0,0,L.W,HZ);VIE[L.k].ciel(g,L,t);g.drawImage(L.fond,0,HZ,L.W,422-HZ,0,HZ,L.W,422-HZ);vagues(g,L,t,L.k==='helice'?13:0)}
function terre(g,L,t){VIE[L.k].eau(g,L,t);g.drawImage(L.sol,0,0);ressac(g,L,t);debout(g,L,t);VIE[L.k].avant(g,L,t)}
let tmp=null;
function peint(g,W,H,t,o){const k=VUE[o.k]?o.k:'lac';if(k!==cur){prev=J.RM||!cur?null:cur;cur=k;t0=t;sens=o.dx||1}
 const L=ile(k,W),u=prev?cl((t-t0)/.62):1;if(u>=1)prev=null;
 if(prev){/* l'une s'éloigne, l'autre arrive ; le ciel passe d'une heure à l'autre */const A=ile(prev,W),e=1-Math.pow(1-u,3);if(!tmp||tmp[0].width!==W)tmp=mk(W,422);arriere(g,A,t);tmp[1].globalAlpha=1;arriere(tmp[1],L,t);g.globalAlpha=ss(u*1.15);g.drawImage(tmp[0],0,0);g.globalAlpha=1;const D=W*1.05;
  g.save();g.translate(-Math.round(D*e)*sens,0);g.globalAlpha=1;terre(g,A,t);g.restore();g.save();g.translate(Math.round(D*(1-e))*sens,0);terre(g,L,t);g.restore()}
 else{arriere(g,L,t);terre(g,L,t)}
 saison(g,L,t);
 /* les autres îles se préparent une à une, pendant qu'on regarde celle-ci */
 if(!prev&&t-t0>.4&&prets<4&&!(peint.w>t)){peint.w=t+.3;ile(Object.keys(VUE)[prets++],W)}}
/* ---- Le nom de l'île, posé dans le ciel ---- */
function nom(k){const el=document.getElementById('cin');let n=el.querySelector('.cnom');if(n)n.remove();if(!k||!VUE[k])return;n=document.createElement('div');n.className='cnom '+VUE[k].h;const b=document.createElement('b'),s=document.createElement('small');b.textContent=ISLS[k].n;s.textContent=ISLS[k].d;n.append(b,s);el.insertBefore(n,el.querySelector('.cp'))}
/* cadrage : l'île au milieu de la place libre entre le haut de l'écran et le panneau */
function cadre(vh,ih,z){const p=document.querySelector('#cin .cd'),top=p?p.getBoundingClientRect().top-document.getElementById('cin').getBoundingClientRect().top:vh*.7,ex=ih-vh;if(ex<=1)return 0;return cl(((Y1+14)*2*z-top)/ex)}
return{peint,nom,cadre,mot:k=>VUE[k].mot,fin(){mem={};dessous={};cur=prev=tmp=null;prets=0;peint.w=0;nom()}}
};
