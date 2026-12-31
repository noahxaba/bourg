// Recréer la planche avec node tools/heros-h2-build.cjs depuis la racine de Bourg.
// Calcul hors jeu. Buste et visage H1, gestes de la PR 168 (Claude Code), salut et mimiques H2.
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const raw=html.match(/^const SPR=(.*);$/m)[1];
const polish=html.slice(html.indexOf('function polishHero('),html.indexOf('function sprGrid('));
if(!polish)throw Error('La retouche H1 est nécessaire');
const rigSource=String.raw`const GEST={
 /* bois, pierre, tronc : on arme, on frappe, on se relève */
 frappe0:{y:0,p:-1,t:[-1,0],d:[140,38,20],g:[128,36,25],pd:[-3,0,0],pg:[3,0,0]},frappe1:{y:-1,p:-1,t:[0,0],d:[165,34,0],g:[155,32,0],pd:[-3,0,-1],pg:[3,0,0]},
 frappe2:{y:2,p:3,t:[1,1],d:[62,-10,0],g:[62,-8,0],pd:[-4,0,-1],pg:[4,0,0]},frappe3:{y:1,p:2,t:[1,0],d:[48,-6,12],g:[45,-4,12],pd:[-3,0,0],pg:[3,0,0]},
 /* fruits, lucioles : on se hausse, on attrape, on ramène contre soi */
 haut0:{y:1,p:0,t:[0,0],d:[70,12,45],g:[10,14,20],pd:[-1,0,0],pg:[1,0,0]},haut1:{y:-1,p:1,t:[1,0],d:[165,34,0],g:[-15,24,15],pd:[-2,0,-1],pg:[2,0,-1]},
 haut2:{y:-2,p:1,t:[1,0],d:[172,28,0],g:[-20,28,15],pd:[-2,0,-1],pg:[2,0,-1]},haut3:{y:0,p:0,t:[0,0],d:[60,-12,75],g:[6,12,15],pd:[-1,0,0],pg:[1,0,0]},
 /* fleurs, champignons, coquillages, plantation : on s'accroupit, la main au sol */
 bas0:{y:2,p:1,t:[1,0],d:[40,4,10],g:[20,16,40],pd:[-2,0,0],pg:[2,0,0]},bas1:{y:4,p:3,t:[2,1],d:[38,-4,-6],g:[34,20,60],pd:[-4,0,-1],pg:[3,0,0]},
 bas2:{y:4,p:3,t:[2,1],d:[30,-8,0],g:[34,20,60],pd:[-4,0,-1],pg:[3,0,0]},bas3:{y:1,p:0,t:[0,0],d:[52,-12,80],g:[10,12,20],pd:[-1,0,0],pg:[1,0,0]},
 /* insectes : les mains s'ouvrent, se referment en coupe, puis on regarde entre les doigts */
 coupe0:{y:1,p:1,t:[1,0],d:[72,34,10],g:[72,34,10],pd:[-3,0,0],pg:[3,0,0]},coupe1:{y:0,p:3,t:[2,0],d:[82,-6,8],g:[82,-6,8],pd:[-4,0,-1],pg:[4,0,0]},
 coupe2:{y:0,p:0,t:[0,1],d:[55,-20,62],g:[55,-20,62],pd:[-1,0,0],pg:[1,0,0]},
 /* pêche : le bras part en arrière, la ligne file, on patiente, on ferre */
 lance0:{y:0,p:-2,t:[0,0],d:[160,36,0],g:[60,-14,60],pd:[-4,0,0],pg:[3,0,0]},lance1:{y:1,p:2,t:[1,0],d:[78,-8,0],g:[60,-16,20],pd:[-4,0,-1],pg:[4,0,0]},
 peche0:{y:0,p:0,t:[0,0],d:[46,-6,38],g:[44,-18,34],pd:[-2,0,0],pg:[2,0,0]},peche1:{y:1,p:0,t:[0,0],d:[44,-6,38],g:[42,-18,34],pd:[-2,0,0],pg:[2,0,0]},
 ferre0:{y:2,p:-3,t:[0,0],d:[70,-6,55],g:[66,-18,55],pd:[-3,0,0],pg:[5,0,1]},ferre1:{y:2,p:-2,t:[0,0],d:[62,-6,60],g:[58,-18,60],pd:[-3,0,0],pg:[5,0,1]},
 /* fierté : la prise tenue à bout de bras, l'élan et la réception d'un bond */
 fier0:{y:0,p:0,t:[0,0],d:[168,36,0],g:[168,36,0],pd:[-1,0,0],pg:[1,0,0]},fier1:{y:1,p:0,t:[0,0],d:[160,40,0],g:[160,40,0],pd:[-1,0,0],pg:[1,0,0]},
 elan:{y:3,p:1,t:[0,1],d:[-34,14,10],g:[-34,14,10],pd:[-1,0,0],pg:[1,0,0]},saut:{y:-1,p:0,t:[0,-1],d:[160,46,0],g:[160,46,0],pd:[-2,0,-1],pg:[1,2,-1]},pose:{y:2,p:0,t:[0,1],d:[40,40,30],g:[40,40,30],pd:[-1,0,0],pg:[1,0,0]},
 /* freinage, souffle court après une longue course, pas suspendu (démarrage) */
 frein:{y:2,p:-3,t:[-1,0],d:[-24,26,20],g:[34,22,30],pd:[-3,0,0],pg:[6,0,1]},souffle0:{y:0,p:1,t:[0,0],d:[14,10,34],g:[14,10,34],pd:[-1,0,0],pg:[1,0,0]},souffle1:{y:1,p:1,t:[0,1],d:[10,14,34],g:[10,14,34],pd:[-1,0,0],pg:[1,0,0]}};
/* planche d'origine de chaque vue : image, dernière ligne de la tête, première et dernière ligne et colonnes du buste, milieu du corps ; lignes comptées depuis le haut d'une image de 42 */
const RIG_V={f:{k:'0_0',hd:26,ty:[27,35],tx:[10,20],c:15,dome:5},b:{k:'0_7',hd:27,ty:[28,35],tx:[9,18],c:14,dome:5},s:{k:'0_9',hd:27,ty:[28,35],tx:[11,18],c:15,dome:5}};
/* pied dans l'air ou au sol à l'instant u (0 à 1) du cycle ; run : foulée plus longue, avec un moment où aucun pied ne touche */
function rigStep(u,run){u=(u%1+1)%1;const st=run?.36:.5,S=run?6.4:5.2;if(u<st){const q=u/st;return[S*(1-2*q),0,q<.1&&!run?1:q>.7?-1:0]}
 const q=(u-st)/(1-st);return[-S*Math.cos(q*Math.PI),Math.pow(Math.sin(q*Math.PI),.8)*(run?4.6:2.6),q<.5?-1:q>.75&&!run?1:0]}
function rigGait(i,run){const u=i/8,s=Math.sin((u+.125)*Math.PI*2),c=Math.cos(u*Math.PI*2);
 return run?{y:[0,1,-1,-2][i%4],p:2.6,t:[.6,[0,1,0,-1][i%4]],g:[-52*c,6,74],d:[52*c,6,74],pg:rigStep(u,1),pd:rigStep(u+.5,1),w:0}
  :{y:[-1,0,-1,-2][i%4],p:.7,t:[.3,0],g:[-38*c,7,16],d:[38*c,7,16],pg:rigStep(u,0),pd:rigStep(u+.5,0),w:s*.8}}
const gesC={};
function gesOf(key){if(gesC[key])return gesC[key];const[v,rest]=key.split('~'),[nm,sw]=rest.split('+'),[a,b]=nm.split('/'),V=RIG_V[v],gt=n=>/^[mc]\d$/.test(n)?rigGait(+n[1],n[0]==='c'):GEST[n],A=gt(a),B=b?gt(b):null;
 const Q=B?{...A,y:B.y+Math.min(2,Math.max(-1,A.y)),p:Math.max(A.p,B.p),pg:B.pg,pd:B.pd,w:B.w}:A,W=52,H=58,CX=26,GY=50,G=Array.from({length:H},()=>Array(W).fill(-1)),K=v==='s'?0:v==='f'?.42:-.42;
 const[w0,h0,,src]=SPR.fr[V.k],off=42-h0,cell=(x,y)=>{y-=off;const c=y>=0&&y<h0&&x>=0&&x<w0?src[y*w0+x]:'.';return c==='.'?-1:SPR_AL.indexOf(c)};
 const OLI=SPR_OUT,put=(x,y,i)=>{if(y>=0&&y<GY&&x>=0&&x<W)G[y][x]=i},R=Math.round,BX=CX-V.c,BY=GY-41;
 const side=v==='s',lean=Q.p,by=Q.y,sway=side?0:Q.w||0,D=Math.PI/180;
 /* place d'un point du corps à l'image : côté (droite du personnage positive), hauteur en lignes de l'image, avant */
 const pr=(sd,y,fw)=>side?[CX-fw+sd*.35,y+BY-sd*.12]:[CX+(v==='f'?-sd:sd)+sway*.4,y+BY+fw*K*1.3];
 /* un membre : boudin ombré du haut gauche au bas droit, contour, puis matières selon la longueur */
 const SOFT={2:SPR_AL.indexOf('i'),3:SPR_AL.indexOf('n')},limb=(pts,r,mat,dim,soft)=>{const L=[];let len=0;for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push([pts[i-1],pts[i],len,l]);len+=l}const M=new Map();
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);for(let y=Math.floor(Math.min(...ys)-r-1);y<=Math.max(...ys)+r+1;y++)for(let x=Math.floor(Math.min(...xs)-r-1);x<=Math.max(...xs)+r+1;x++){let bd=9,bt=0,sh=0;
   for(const[p,q,s0,l]of L){const vx=q[0]-p[0],vy=q[1]-p[1],t=l?Math.max(0,Math.min(1,((x-p[0])*vx+(y-p[1])*vy)/(l*l))):0,dx=x-p[0]-vx*t,dy=y-p[1]-vy*t,d=Math.hypot(dx,dy);if(d<bd){bd=d;bt=(s0+l*t)/(len||1);sh=dx*.75+dy*.65}}
   if(bd<=r+(bt>.86?.15:0)){const m=mat(bt),k=sh<-.45?0:sh<.5?1:2;M.set(x+','+y,SPR_AL.indexOf(m[Math.min(3,k+(dim?1:0))]))}}
  for(const k of M.keys()){const[x,y]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,u=G[Y]&&G[Y][X];if(M.has(X+','+Y)||u===undefined)continue;put(X,Y,soft&&u>=0?SOFT[SPR.grp[u]]||OLI:OLI)}}
  for(const[k,i]of M){const[x,y]=k.split(',').map(Number);put(x,y,i)}};
 /* pieds : dessinés à la main, le bout à gauche de profil */
 const SHOE=side?{0:['..otuo','.orstuo','ogfhiso','qqqqqqq'],1:['.oootuo','ogrrsto','ohgstuo','.qoiso.','...qq..'],'-1':['...osuo','..orsto','.orstuo','ogfiuo.','qqqqq..']}:v==='f'?{0:['ostuuo','uggfst','qqqqqq'],1:['ostuuo','ugffgt','uggfst','qqqqqq'],'-1':['ostuuo','orstuo','.qqqq.']}:{0:['ostuuo','orstuo','qqqqqq'],1:['ostuuo','orstuo','qqqqqq'],'-1':['ostuuo','orstuo','uggfiu','.qqqq.']};
 const foot=(x,y,p)=>{const S=SHOE[p],n=S.length,x0=R(x)-(side?4:p&&v!=='f'?3:3),y0=R(y)-n+1;S.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')put(x0+i,y0+j,SPR_AL.indexOf(c))}))};
 const hipY=35+by,leg=(q,[fw,up,pt])=>{const wd=side?1.2:3.1,[hx,hy]=pr(q*wd,hipY-.5,0),[x,y]=side?[CX-fw+q*.4+.5,GY-1-up]:[CX+(v==='f'?-q:q)*(wd+.4),GY-1-up+Math.min(0,K*fw)];
  const ax=x,ay=y-(side?3.2:2.6)-(pt?.6:0),dx=ax-hx,dy=ay-hy,l=Math.hypot(dx,dy),L=6.6,k=Math.sqrt(Math.max(0,L*L-l*l))*.5,kx=side?-1:0,bend=side?k:0;
  limb([[hx,hy],[(hx+ax)/2+kx*bend,(hy+ay)/2-(side?bend*.25:0)],[ax,ay]],1.75,()=>'klmn',side&&q>0);foot(x+(side&&pt===-1?-.4:0),y,pt)};
 const hand={},arm=(q,[a,sp,el])=>{const wd=side?.8:v==='b'?5.4:5.8,Y0=29.4+by,sh=pr(q*wd,Y0,lean*.8),X=Math.max(0,Math.min(1,(a-30)/90)),U=2.7+X*1.5,F=2.8+X*(a>110?2.2:1.2),seg=(ang,s,l)=>[Math.sin(s*D)*l,Math.cos(ang*D)*Math.cos(s*D)*l,Math.sin(ang*D)*Math.cos(s*D)*l],P1=seg(side?Math.min(a,138):a,sp,U),P2=seg(side?Math.min(a+el,150):a+el,sp*(el>40?-.2:1),F);
  const e=pr(q*(wd+P1[0]),Y0+P1[1],lean*.8+P1[2]),h=pr(q*(wd+P1[0]+P2[0]),Y0+P1[1]+P2[1],lean*.8+P1[2]+P2[2]);h[1]=Math.min(h[1],GY-2.5);hand[side?(q<0?'d':'g'):q>0?'d':'g']=[h[0]-CX,h[1]-GY];
  return{q,z:side?-q:(P1[2]+P2[2])*(v==='f'?1:-1),up:h[1]<BY+25+by,draw:()=>limb([sh,e,h],1.3,t=>t<.4?'efgh':'9acd',side&&q>0,side&&q<0)}};
/* de profil, le bras qui agit est celui qu'on voit */
 const sw2=side&&GEST[a],AR=[arm(1,sw2?Q.g:Q.d),arm(-1,sw2?Q.d:Q.g)],F0=side?[1,-1]:(Q.pd[0]*K>Q.pg[0]*K?[-1,1]:[1,-1]);
 /* ordre : ce qui est derrière, jambes, buste, tête, bras de devant */
 for(const A of AR)if(A.z<-.4&&!(A.up&&!side)&&(side||A.z<-3))A.draw();
 for(const q of F0)leg(q,q>0?Q.pd:Q.pg);
 const tdx=side?-R(lean*.5):R(sway),hdx=side?-R(lean+Q.t[0]):R(sway),hdy=R(by+Q.t[1]+(side?0:Math.max(0,lean)*.35*(v==='f'?1:0)));
 for(let Y=V.ty[0]-1;Y<=V.ty[1];Y++)for(let y=Math.max(Y,V.ty[0]),x=V.tx[0]-1;x<=V.tx[1]+1;x++){const u=side?-R(lean*(35-y)/9):tdx,e=x<V.tx[0]||x>V.tx[1],i=e?OLI:cell(x,y);let n=i;if(!e&&(i<0||SPR.grp[i]===1&&(side||x<V.tx[0]+2||x>V.tx[1]-2)))n=SPR_AL.indexOf(y>33?'l':'g');put(x+BX+u,Y+BY+by,n)}
 for(const A of AR)if(!A.up&&!side&&A.z>=-3)A.draw();
 const s=sw==='1'?-1:sw==='2'?1:0;for(let y=0;y<=V.hd;y++)for(let x=0;x<w0;x++){const i=cell(x,y);if(i>=0)put(x+BX+hdx+(y<V.dome?s:0),y+BY+hdy,i)}
 for(const A of AR)if(A.up&&!side||side&&A.z>=-.4)A.draw();
 let x0=W,x1=0,y0=H;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(G[y][x]>=0){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y)}
 x0=Math.max(0,x0-1);x1=Math.min(W-1,x1+1);y0=Math.max(0,y0-1);const g=G.slice(y0,GY+1).map(r=>r.slice(x0,x1+1));
 return gesC[key]={fr:[x1-x0+1,g.length,CX-x0,g.map(r=>r.map(i=>i<0?'.':SPR_AL[i]).join('')).join('')],base:V.k,dx:BX+hdx-x0,dy:BY+hdy-y0-off,ty:by-hdy,s:s||(/^m\d$/.test(b||a)?[0,1,1,0,0,-1,-1,0][+(b||a)[1]]:0),hand}}`;
const build=()=>{
const S=JSON.parse(raw),alpha='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',frames={},cycles={};
const rig=rigSource.replace("const gesC",`// Salut : anticipation, bras ouvert, poignet qui revient et relâchement.
for(const [i,[height,angle,spread,bend]] of [[1,10,18,8],[0,48,55,12],[-1,95,60,28],[-1,136,35,10],[-1,112,62,28],[-1,141,34,10],[0,92,55,18],[0,32,28,8]].entries()){
 GEST["salut"+i]={y:height,p:0,t:[0,0],g:[-4,9,10],d:[angle,spread,bend],pd:[0,0,0],pg:[0,0,0]};
}
const gesC`);
for(let key of ['0_0','0_7','0_9']){
 let [w,h,ax,p]=S.fr[key],G=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>alpha.indexOf(p[y*w+x]))),O=G.map(row=>row.map(v=>S.pal[v]||null));
 new Function('SPR','G','out','pal','key',polish+";polishHero(G,out,pal,G.findIndex(r=>r.some(v=>v>=0)),key)")(S,G,O,S.pal,key);
 S.fr[key]=[w,h,ax,O.flat().map(c=>alpha[S.pal.indexOf(c)]||'.').join('')];
}
const mk=new Function('SPR','SPR_AL','SPR_OUT',rig+';return gesOf')(S,alpha,26),org=JSON.parse(raw);
for(let [dir,v] of [['down','f'],['left','s'],['up','b']])for(let [act,prefix] of [['walk','m'],['run','c'],['wave','salut'],['rest','souffle'],['pick','bas']]){
 let q=S.seq[dir],keys=q[act],pair=[[],[]];cycles[dir+act]=pair;
 for(let i=0;i<8;i++){
 let old=keys?keys[keys.length===2?0:keys.length===3?[0,0,1,1,2,2,1,1][i]:i>>1]:act==='pick'&&q.act?q.act[i>>1]:q.idle[0];
 if(keys?.length===2&&i>=4)old=q.idle[0];let n=act==='rest'?[0,0,1,1,1,1,0,0][i]:act==='pick'?i>>1:i;
 let k=v+'~'+prefix+n+(act==='run'?[1,1,1,2,2,2,2,1][i].toString().replace(/^/,'+'):'');
 let {fr,dx,dy}=mk(k),[w,h,ax,p]=fr;
 if(v==='f'&&(act==='wave'&&i>=3&&i<=5||act==='rest'&&i===3)){
 const a=p.split(''),ink=(x,y,row)=>[...row].forEach((c,j)=>a[(dy+y)*w+dx+x+j]=c);
 for(let x of [9,18]){ink(x,21,act==='wave'?'979':'999');ink(x,22,act==='wave'?'898':'888');ink(x,23,'aaa')}
 if(act==='wave'){ink(13,24,'d99d');ink(14,25,'dd')}
 p=a.join('')
 }
 let bob=keys?Math.round(Math.abs(Math.sin(i*Math.PI/4))*(act==='run'?2:1)):0,id=old+'b'+bob;
 frames[id]=[...org.fr[old],bob];frames[k+(p===fr[3]?'':'!')]=[w,h,ax,p,0];pair[0].push(id);pair[1].push(k+(p===fr[3]?'':'!'))
 }
}
return {pal:S.pal,fr:frames,cycles}
};
const header="// Bourg H2 · planche de prévisualisation. Chaque pose contient largeur, hauteur, axe, pixels et décalage vertical.\n// Marche, course, ramassage et souffle calculés hors jeu avec les gestes de la PR 168 sur le héros H1.\n// Le profil droit est obtenu par symétrie. Chaque paire contient les 8 temps avant puis après.\n";
fs.writeFileSync('tools/heros-h2.js',header+'const H2='+JSON.stringify(build())+';\n');
