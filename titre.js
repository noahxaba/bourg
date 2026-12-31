/* ===== Écran titre vivant =====
   Le vrai bourg, vu un peu de plus loin : le sol s'arrondit vers un horizon, et derrière lui on voit la mer, les îles voisines et le ciel de l'heure.
   Ce fichier ne contient que du dessin. Il ne lit ni n'écrit aucune sauvegarde, et sans lui le jeu garde l'ancien écran titre.

   Le jeu (index.html, section « Écran titre ») lui donne ses outils dans `J`, puis l'appelle depuis drawW, seulement quand mode vaut 'title' :
     cadre(CX,CY)   début d'image : place l'horizon et prépare la courbe du sol
     Y(g)           hauteur à l'écran d'un point du sol (g = sa hauteur quand la carte est à plat)
     fond(t,dt)     le sol à plat est peint : on le range, et le haut de l'image devient transparent
     tour(g)        appelé avant chaque dessin debout, du plus loin au plus proche : pose le sol arrondi et son voile de lointain au bon moment
     prend(g,X,Y,w,h), rend()   entourent chaque dessin debout (faux : il est caché, rien à peindre) : sa place exacte sur la courbe, au-delà du pixel entier, et le voile de lointain qui le quitte peu à peu
     avant(t)       feuillages du premier plan, puis on note ce qui cache le ciel
     ciel(t)        après la lumière de l'heure : le ciel, la mer et les îles viennent derrière tout le reste
     cam(t)         où regarde la caméra
     oiseau, teinte le rouge-gorge posé sur le logo, et la lumière de l'heure sur ses lettres
     entrer(fin)    passage au jeu sans coupure : l'horizon se relève et la caméra rejoint le joueur, puis fin()
   Réduction des animations : une seule image fixe, ni glissement ni oiseau en vol. */
window.TITRE=J=>{
const{cx,cv,mk,mix,hex,clamp}=J,ease=u=>u*u*(3-2*u),TW=32,TD=21,B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const R=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
let k=1,prog=0,NORD=260,hv=0,dy=0,dx=0,mo=0,nl=0,spot=null,go=null,VW=0,VH=0,g1=0,hy0=0,Rd=1,hy=0,ext=0,rows=[],CX=0,CY=0,cx0=0,posed=false,BF,bg,MK,mg,SK,sg,skT=-9,skK='';

/* ---- la courbe : au-dessus de g1 le sol s'enroule comme sur un gros rouleau de rayon Rd / k ; k = 1 au titre. Vers le jeu, le rouleau grossit : l'horizon monte, sort par le haut, puis le sol finit de s'aplatir (k = 0). Ne pas mélanger la vue ronde et la vue plate à la place : l'horizon sautait hors de l'écran à mi-chemin ---- */
const Y=g=>{const n=g-dy;if(n>=g1||k<1e-4)return g;const q=Rd/k;return g1+dy-q*Math.sin(Math.min(2.7,(g1-n)/q))};/* dy : la fraction de pixel que doux rattrape ; sans elle, l'horizon tremblerait à chaque pas de la caméra */
/* pas de k tel que rien à l'écran n'aille jamais plus vite que le reste du trajet (e de 0 à 1) */
let PK=null;function courbe(e){if(!PK||PK.g!==g1||PK.r!==Rd){const N=400,L=[0];for(let i=1;i<=N;i++){const q=1-(i-.5)/N,a=Math.asin(Math.min(1,g1*q/Rd));L[i]=L[i-1]+Rd/q/q*(Math.sin(a)-a*Math.cos(a))}PK={g:g1,r:Rd,L,N}}
 const{L,N}=PK,v=e*L[N];let a=0,b=N;while(b-a>1){const m=a+b>>1;L[m]<=v?a=m:b=m}return 1-(a+(L[b]>L[a]?(v-L[a])/(L[b]-L[a]):0))/N}
const part=()=>{const u=go&&!pose?go.u||0:0;return glisse()?clamp(Math.min(u,1-u)*12,0,1):0};/* 0 au départ et à l'arrivée */
const net=(v,e=v)=>{const n=Math.round(v);return n+(e-n)*mo};/* au pixel entier quand rien ne bouge, à sa place exacte pendant le mouvement */
function cadre(X,Z,fy=0,fx=0){mo=part();dy=fy*mo;dx=fx*mo;nl=0;VW=J.VW;VH=J.VH;CX=X;CY=Z;g1=Math.round(VH*.52);hy0=Math.round(VH*.315);Rd=g1-hy0;NORD=Math.ceil(g1*.58);k=prog?courbe(prog):1;hv=k<1e-4?-1e4:g1+dy-Rd/k;posed=false;
 rows=[];hy=g1;let last=g1;for(let g=g1-1;g>-NORD;g--){const y=Y(g);if(y>=last)break;const r=Math.round(y);if(r<0)break;for(let q=Math.round(last)-1;q>=r;q--)rows[q]=g;last=y;hy=r}
 ext=hy<rows.length?Math.max(0,-rows[hy]):0;
 /* jusqu'où chercher les dessins debout : bien au-delà de l'horizon, tant qu'une cime de 110 px peut en dépasser ; sinon les arbres surgissent d'un coup */
 const q=Rd/k;return k<1e-4?0:Math.max(0,Math.ceil((hv>-4?q*Math.min(2.7,Math.PI-Math.asin(Math.max(-1,1-110/q))):g1-rows[0])-g1))}

/* ---- le sol ---- */
/* Pendant l'arrivée dans le jeu, le sol (terrain, herbe, mer, ombres) est peint d'avance, une fois, pour tout le trajet de la caméra (dalles), puis seulement déplacé : le refaire à chaque image hachait le mouvement. Eau et herbe sont prises à l'instant où l'on arrivera, pour que rien ne saute à la fin.
   feuille() : où le jeu peint son sol en ce moment ; `pose` = une dalle en cours, `vide` = nulle part, le sol est déjà prêt */
let pose=null,vide=null,FS=null,sx0=0,sy0=0;const DUREE=4.4,ATTEND=.25;/* le mouvement ne part qu'une fois le sol prêt et le logo presque effacé */
function dalles(t,a,b){const A=a.map(Math.round),B=b.map(Math.round),x0=Math.min(A[0],B[0]),y0=Math.min(A[1],B[1])-NORD,[c,g]=mk(VW+Math.abs(A[0]-B[0]),VH+NORD+Math.abs(A[1]-B[1]));
 g.imageSmoothingEnabled=false;const vu=new Set();for(const[x,y]of[[A[0],y0],[B[0],y0],[A[0],B[1]],[B[0],A[1]],A,B]){const n=x+','+y;if(vu.has(n)&&(x!==B[0]||y!==B[1]))continue;vu.add(n);pose={x,y,g,f:0};g.save();g.translate(x-x0,y-y0);g.beginPath();g.rect(0,0,VW,VH);g.clip();try{J.peins(t)}finally{g.restore()}if(!pose.f)throw new Error('sol du titre');pose=null}
 return{c,x0,y0,VW,VH}}
const glisse=()=>!!(go&&go.sol&&!pose);
function feuille(){if(pose)return pose.g;if(!glisse())return cx;if(go.sol.VW!==VW||go.sol.VH!==VH){go.sol=null;return cx}return(vide||(vide=mk(1,1)))[1]}
/* silhouettes devant le ciel : à l'écran titre on relit l'écran ; pendant l'arrivée, le jeu les dessine une seconde fois ici (haut), ce qui coûte bien moins */
function masque(){const h=Math.max(1,hy+1);if(!MK||MK.width!==VW||MK.height<h)[MK,mg]=mk(VW,Math.max(h,hy0+2));else mg.clearRect(0,0,VW,h)}
const haut=y=>hy>0&&y<=hy&&glisse()?mg:null;
/* rend vrai quand il n'y avait qu'une dalle à peindre */
function fond(){if(pose){pose.f=1;return true}
 if(glisse()){const o=go.sol;FS=o.c;sx0=CX-o.x0;sy0=CY-o.y0;masque();cx.clearRect(0,0,VW,VH);cx.drawImage(FS,sx0,sy0+g1,VW,VH-g1,0,g1,VW,VH-g1);return false}
 const h=g1+ext;if(!BF||BF.width!==VW||BF.height<h)[BF,bg]=mk(VW,Math.max(h,g1+NORD));bg.globalCompositeOperation='copy';bg.drawImage(cv,0,0,VW,g1,0,ext,VW,g1);bg.globalCompositeOperation='source-over';FS=BF;sx0=0;sy0=ext;
 if(ext){bg.save();bg.beginPath();bg.rect(0,0,VW,ext);bg.clip();R(bg,J.TH.water,0,0,VW,ext);bg.drawImage(J.GC,-CX,ext-CY-J.GC.pad);bg.restore()}
 cx.clearRect(0,0,VW,g1);return false}
/* voile du lointain, seulement sur ce qui est déjà peint, jamais sur le ciel : fort au-delà de l'horizon, puis de moins en moins sur le sol qui s'approche */
function voile(a,y,h){a*=k*(1-.55*pal().n);if(a<.01)return;cx.globalCompositeOperation='source-atop';cx.globalAlpha=a;R(cx,pal().hz,0,y,VW,h);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
/* le sol arrondi : rangée par rangée, au pixel près, quand rien ne bouge ; pendant le mouvement, par bandes prises à leur place exacte, sinon les rangées sautent une à une et le sol grésille */
function rangees(){for(let y=hy;y<g1;){const s=rows[y];let n=1;while(y+n<g1&&rows[y+n]===s+n)n++;cx.drawImage(FS,sx0,s+sy0,VW,n,0,y,VW,n);y+=n}}
function bandes(){const q=Rd/k,o=g1+dy,G=y=>y>=o?y:o-q*Math.asin(Math.min(1,(o-y)/q)),top=Math.max(0,hv),b=g1+1;cx.save();cx.imageSmoothingEnabled=true;cx.globalAlpha=mo;let y=top,a=G(y);
 while(y<b){const n=Math.min(b,Math.floor(y)+(y-hv<q*.35?1:4)),e=G(n);cx.drawImage(FS,sx0,a+sy0,VW,e-a,0,y,VW,n-y);if(y===top&&glisse()&&hv>0){mg.globalAlpha=mo;mg.drawImage(FS,sx0,a+sy0,VW,Math.max(1,e-a),0,y,VW,n-y);mg.globalAlpha=1}y=n;a=e}cx.restore()}
function poser(){posed=true;voile(.34,0,g1);if(!mo||k<1e-4)rangees();else{if(mo<1)rangees();bandes()}for(let i=0;i<14;i++)voile(.42*Math.pow(1-i/14,1.6),Math.round(hv)+i*6,6)}
function tour(g){if(!posed&&g>(hy<rows.length?rows[hy]:0))poser()}

/* un dessin debout. Tant que le voile de l'horizon le couvre, il est d'abord peint sur une petite feuille à lui (une par dessin et par image) : elle reçoit son reste de voile, puis se pose à la fraction de pixel. Ailleurs sur la courbe, un simple décalage suffit (`encore` le redessine devant le ciel) */
const PF=[],M=26;let pr=null;
function prend(g,X,Y0,w,h){pr=null;const n=g-dy;if(n>=g1||k<1e-4)return null;if(!posed&&Y0>hv+1)return false;/* entièrement caché derrière l'horizon */const y=Y(g),f=mo*(y-g-Math.round(y)+Math.round(g)),v=posed?.34*k*(1-.55*pal().n)*(1-ease(clamp((y-hv)/60,0,1))):0,H=haut(Y0);
 if(v<.01){if(!H&&Math.abs(f)<.01)return null;cx.save();cx.imageSmoothingEnabled=true;cx.translate(0,f);pr={H,f};return cx}
 const W=w+M*2,E=h+M*2;let p=PF[nl];if(!p||p[0].width<W||p[0].height<E)p=PF[nl]=mk(Math.max(W,p?p[0].width:0,110),Math.max(E,p?p[0].height:0,120));nl++;const c=p[1];c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.imageSmoothingEnabled=false;c.clearRect(0,0,p[0].width,p[0].height);c.setTransform(1,0,0,1,M-X,M-Y0);pr={p,X:X-M,Y:Y0-M+f,W,E,v,H};return c}
function rend(encore){const q=pr;pr=null;if(!q)return;if(!q.p){cx.restore();if(q.H){const g=q.H;g.save();g.imageSmoothingEnabled=true;g.translate(0,q.f);encore(g);g.restore()}return}const[c,g]=q.p;if(q.v>=.01){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=q.v;R(g,pal().hz,0,0,q.W,q.E);g.globalAlpha=1}
 for(const d of q.H?[cx,q.H]:[cx]){d.save();d.globalAlpha=1;d.imageSmoothingEnabled=true;d.drawImage(c,0,0,q.W,q.E,q.X,q.Y,q.W,q.E);d.restore()}}

/* ---- couleurs du ciel : la même palette que la petite fenêtre et la page du ciel ---- */
let PAL={};function pal(){const S=J.S,h=J.hour(),q=[Math.round(h*12),S.wx,J.TH.ck,J.TH.season,J.TH.snow].join();if(PAL.k===q)return PAL;const p=J.cielPal(h,S.wx),g=J.gris(S.wx),am=h<12,f=p.w*(1-g);/* aube rose, couchant abricot : plus francs que dans la petite fenêtre, car le ciel est grand */p.bot=mix(p.bot,am?'#ffc9b6':'#ffb27c',f*.62);p.top=mix(p.top,am?'#a48fd0':'#a87cb8',f*.3);
 const sun=mix('#ffffff','#ffd9b4',p.w),C=(d,n)=>mix(mix(mix(d,'#7c7fa6',g*.5),'#ff9d86',p.w*n),'#4a4186',p.n*.78);
 return PAL={...p,k:q,g,h,hz:mix(mix(p.bot,'#ffffff',.12*(1-p.n)),'#a99fd6',p.n*.55),cl:[C(sun,.05),C('#eef3fc',.22),C('#cbd6ee',.42),C('#a9b5dc',.5)],
  sea:[mix(p.bot,J.TH.water,.35),mix(mix(p.bot,J.TH.water,.78),'#2c2a66',p.n*.45)]}}

/* ---- nuages : boules posées sur une base plate, quatre nuances, éclairés d'en haut à gauche ---- */
const CLS=[[150,46,9,1],[112,34,7,2],[84,24,6,3],[52,12,4,4],[38,8,3,5]].map(([W,H,n,s])=>{const r=J.rng(s*977),B=[];for(let i=0;i<n;i++){const u=(i+.5)/n,m=Math.sin(u*Math.PI);B.push([W*(.1+.8*u)+(r()-.5)*W*.06,H-4-m*H*(.18+.3*r()),W/n*(.62+.5*r())*(.6+.5*m),H*(.2+.3*m*(.7+.5*r()))])}
 const D=new Uint8Array(W*H);for(let y=0;y<H-1;y++)for(let x=0;x<W;x++){let b=9,z=0;for(const[a,c,p,q]of B){const u=(x-a)/p,v=(y-c)/q,d=u*u+v*v;if(d<1&&y<=H-3+((x>>2)%3?0:1)){const n=1-(-u*.45-v*.8+Math.sqrt(1-d)*.45);if(n<b)b=n;z=1}}if(z)D[y*W+x]=1+clamp(Math.floor(b*1.75+(y/H)*1.1+(B4[(y&3)*4+(x&3)]-.5)*.7),0,3)}
 return{W,H,D,k:'',c:null}});
function nuage(i,p){const n=CLS[i],q=p.cl.join();if(n.k!==q){n.k=q;const[c,g]=n.c?[n.c,n.c.getContext('2d')]:mk(n.W,n.H),im=g.createImageData(n.W,n.H),C=p.cl.map(hex);n.D.forEach((v,j)=>{if(v){im.data.set(C[v-1],j*4);im.data[j*4+3]=255}});g.putImageData(im,0,0);n.c=c}return n.c}
/* temps : [grands et moyens, petits près de l'horizon] ; x régulier avec un décalage, jamais deux à la même hauteur */
const CIELS={Soleil:[3,4],Nuages:[7,6],Pluie:[17,6],Orage:[19,6],Neige:[9,5],Sable:[3,3]};
function nuages(g,H,t,p){const S=J.S,[n,m]=CIELS[S.wx]||[4,4],px=(CX-cx0)*.05;
 for(let i=0;i<m;i++){const c=nuage(3+i%2,p),L=VW+180,x=((i*L/m+i*29+t*(.5+i%3*.12)-px)%L+L)%L-70;g.globalAlpha=.75;g.drawImage(c,Math.round(x),Math.round(H-34-c.height-(i*17)%26))}
 const T=S.wx==='Pluie'||S.wx==='Orage';for(let i=0;i<n;i++){const c=nuage(T?i%2:(i*2+1)%3,p),L=VW+320,x=((i*L/n+(i*53)%47+t*(1.3+i%3*.45)-px*3)%L+L)%L-155,y=T?-18+(i*37%100)/100*H*.6:H*(.04+(i*.41+.12)%1*.58);g.globalAlpha=T?.94:.92;g.drawImage(c,Math.round(x),Math.round(y))}g.globalAlpha=1}

/* ---- la mer au loin et les îles voisines ---- */
const SEA=30;let ISC=null,ISK='';
const crete=(x,A)=>{let y=0;for(const[c,w,h,q]of A){const u=(x-c)/w;if(Math.abs(u)<1)y=Math.max(y,h*Math.pow(1-u*u,q))}return y};
function iles(p){const n=J.TH.snow,q=p.k+VW;if(ISK===q)return ISC;ISK=q;const W=VW+80,H=60,[c,g]=mk(W,H),T=J.TH,F=(a,d)=>mix(mix(a,'#3a3478',p.n*.62),p.hz,d),
  /* [relief, brume, bois] : une chaîne pâle très loin, puis deux îles habitées */
  L=[[[[W*.3,W*.2,17,.8],[W*.42,W*.12,25,1.1],[W*.55,W*.16,14,.9]],.74,0],[[[W*.1,W*.17,13,.7],[W*.05,W*.08,23,1.2]],.46,1],[[[W*.88,W*.19,12,.7],[W*.93,W*.09,28,1.3],[W*.82,W*.05,17,1]],.42,1]];
 for(const[A,d,b]of L)for(let x=0;x<W;x++){let y=crete(x,A);if(y<1)continue;y+=Math.sin(x*.7)*.6+Math.sin(x*.23)*.9;const bois=b&&y>4?[2,3,4,3,2,1,3,2][(x+(x>>3))%8]:0,h=Math.max(1,Math.round(y+bois)),l=crete(x-3,A)<y-.4?0:1;
   R(g,F(n?'#eef3fc':mix(T.grass2,'#5a6a90',.25),d),x,H-h,1,h);if(b)R(g,F(l?mix(T.leaf,'#4a5a90',.5):mix(T.leaf,'#5f79a0',.3),d),x,H-h,1,Math.max(1,Math.round(h*.55)));if(n)R(g,F('#ffffff',d*.8),x,H-h,1,b?2:4);if(b)R(g,F('#fff0cc',d),x,H-1,1,1)}
 /* quelques toits à droite, un phare à gauche */
 for(const[x,y,r]of[[.845,8,'#c8605a'],[.872,10,'#5a78b8'],[.905,9,'#d89040']]){const X=Math.round(W*x),Z=H-y;R(g,F('#fff0d8',.2),X-3,Z,6,5);R(g,F(r,.2),X-4,Z-2,8,2);R(g,F(r,.2),X-2,Z-4,4,2);if(p.n>.35)R(g,'#ffdf90',X-1,Z+1,2,2)}
 {const X=Math.round(W*.155),Z=H-9;R(g,F('#fff4e0',.12),X-1,Z-9,4,11);R(g,F('#c8605a',.12),X-1,Z-6,4,2);R(g,F('#c8605a',.12),X-1,Z-1,4,2);R(g,F('#5a3a48',.12),X-2,Z-10,6,1);R(g,p.n>.35?'#fff0b0':F('#ffe9b0',.2),X,Z-12,2,2);R(g,F('#5a3a48',.12),X-1,Z-13,4,1);c.ph=[X+1,Z-11]}
 return ISC=c}
const voileB=(g,x,y,p)=>{const F=a=>mix(mix(a,'#3a3478',p.n*.55),p.hz,.2);R(g,F('#7a4a3c'),x-4,y,9,2);R(g,F('#5a3a48'),x,y-10,1,10);for(let i=0;i<8;i++){R(g,F('#fff6e2'),x+1,y-9+i,Math.max(1,Math.round(i*.65)),1);if(i>2)R(g,F('#f0d2b8'),x-Math.round((i-2)*.6),y-9+i,Math.round((i-2)*.6),1)}if(p.n>.35)R(g,'#ffe9a0',x+3,y-1)};
function large(g,H,t,p,lx,lk){const y0=H-SEA,W=VW;for(let y=0;y<SEA+12;y++){const u=y/SEA;R(g,mix(p.sea[0],p.sea[1],clamp(Math.round(u*6)/6,0,1)),0,y0+y,W,1)}
 const I=iles(p),px=Math.round(clamp((CX-cx0)*.1,-38,38));g.drawImage(I,-40-px,y0+5-I.height);
 if(p.n>.35){const f=J.RM?1:Math.pow(.5+.5*Math.sin(t*1.3),6),X=I.ph[0]-40-px,Z=y0+5-I.height+I.ph[1];for(const[r,a]of[[9,.1],[5,.2],[2,.5]]){g.globalAlpha=a*(.25+.75*f);J.disque(g,X,Z,r,'#fff0b0')}g.globalAlpha=1}
 /* rides : fines et serrées au loin, plus longues devant ; plus claires sous le soleil bas ou la lune */
 const tt=J.RM?3:t;for(let i=0;i<64;i++){const u=(i*.618)%1,y=Math.round(y0+3+u*u*(SEA+6)),n=Math.floor(tt*.5+i*.37),x=Math.round(((Math.sin(i*91.7+n*12.9)*43758.5)%1+1)%1*W),q=Math.sin(((tt*.5+i*.37)%1)*Math.PI),w=2+Math.round(u*9);g.globalAlpha=q*(.22+.2*u);R(g,p.n>.5?'#b9b4ea':'#ffffff',x,y,w,1)}
 if(lk>.05)for(let y=1;y<SEA+8;y+=2){const u=y/SEA,n=Math.floor(tt*2.2+y*3.1),w=2+u*12;for(let j=0;j<2;j++){const x=lx+Math.sin(n*7.3+y*5+j*2.6)*w;g.globalAlpha=lk*(.85-.4*u);R(g,p.n>.5?'#fff4d6':p.w>.2?'#ffe0b0':'#fffbe8',Math.round(x-w*.3),y0+y,Math.max(2,Math.round(w*.6)),1)}}
 g.globalAlpha=1;
 /* une voile qui traverse la baie en quelques minutes */{const L=W+60,x=((tt*1.6+W*.62)%L)-30;if(!/Orage/.test(J.S.wx))voileB(g,Math.round(x),y0+13,p)}}

/* ---- oiseaux : une petite bande de temps en temps, le jour et par temps calme ---- */
const AILE=[[[-3,-2],[-2,-1],[-1,0],[0,1],[1,0],[2,-1],[3,-2]],[[-3,0],[-2,0],[-1,0],[0,1],[1,0],[2,0],[3,0]],[[-3,2],[-2,1],[-1,0],[0,0],[1,0],[2,1],[3,2]]];
const calme=()=>!/Pluie|Orage|Sable/.test(J.S.wx);
function oiseaux(g,H,t,p){if(J.RM||p.n>.4||!calme())return;const T=38,u=(t+26)%T,n=Math.floor((t+26)/T),d=n%2?-1:1;if(u>17)return;const x0=d>0?-40+u*28:VW+40-u*28,y0=H*(.62+.12*((n*.37)%1))-u*2.2;
 for(let i=0;i<5;i++){const x=Math.round(x0-d*(i+1>>1)*(11+i)-i),y=Math.round(y0+(i%2?-1:1)*(i+1>>1)*5+Math.sin(t*1.1+i)*1.5),f=(t*3.2+i*.7)%5,A=AILE[f<3?Math.floor(f):1];for(const[a,b]of A)R(g,mix('#4b426e',p.hz,.18),x+a,y+b)}}

/* ---- le ciel entier, repeint dix fois par seconde (à chaque image pendant l'arrivée dans le jeu) ---- */
let BKC=null,BKK='',ST=null;
function peindre(t){const H=hy0+14,p=pal();if(!SK||SK.width!==VW||SK.height!==H){[SK,sg]=mk(VW,H);BKK='';ST=null}const g=sg,S=J.S,h=p.h,[a,b]=J.TH.day,base=hy0-SEA+5;
 if(BKK!==p.k+H){BKK=p.k+H;const[c,q]=mk(VW,H),N=14;for(let y=0;y<H;y++){const f=Math.pow(clamp(y/base,0,1),1.15)*N,i=Math.min(N,Math.floor(f)),e=f-i,A=mix(p.top,p.bot,i/N),B=mix(p.top,p.bot,Math.min(1,(i+1)/N));R(q,A,0,y,VW,1);if(e>.25){q.fillStyle=B;for(let x=0;x<4;x++)if(B4[(y&3)*4+x]<(e-.25)/.75)for(let X=x;X<VW;X+=4)q.fillRect(X,y,1,1)}}BKC=c}
 g.globalAlpha=1;g.drawImage(BKC,0,0);
 if(p.n>.2&&p.g<.6){if(!ST||ST.w!==VW){const r=J.rng(77);ST=Array.from({length:Math.round(VW*base/620)},()=>[r()*VW|0,Math.pow(r(),1.3)*base*.94|0,r()*6.3,r()]);ST.w=VW}for(const[x,y,q,z]of ST){const l=(.6+.4*Math.sin((J.RM?0:t)*(1+z)+q))*p.n*(1-p.g)*(z>.8?1:.72);g.globalAlpha=l;R(g,z>.35?'#fff4d6':'#cfc4f0',x,y);if(z>.93){g.globalAlpha=l*.5;R(g,'#fff4d6',x-1,y,3,1);R(g,'#fff4d6',x,y-1,1,3)}}g.globalAlpha=1}
 if(J.TH.aurora&&p.n>.5)for(let x=0;x<VW;x+=2){const y=Math.round(base*.3+Math.sin(x*.03+t*.3)*9);R(g,`rgba(120,240,200,${.24*p.n*(.6+.4*Math.sin(x*.05+t*.7))})`,x,y,2,Math.round(base*.32));R(g,`rgba(190,140,255,${.18*p.n})`,x,y-6,2,7)}
 J.ruban(g,VW,base,t);
 /* le soleil et la lune suivent leur arc ; bas sur la mer matin et soir */
 let lx=0,lk=0;const arc=u=>[Math.round(VW*(.14+.72*u)),Math.round(base+6-Math.sin(Math.PI*u)*base*.86)];g.globalAlpha=Math.max(0,1-p.g*1.15);
 if(h>=a-.5&&h<=b+.5){const[x,y]=arc((h-a)/(b-a));J.soleil(g,x,y,12,p.w);lx=x;lk=(1-p.g)*(.25+.75*p.w)}
 else{const nl=24-b+a,[x,y]=arc((h>b?h-b:h+24-b)/nl),ph=J.lune(),f=.5-.5*Math.cos(ph*2*Math.PI),q=g.globalAlpha;g.globalAlpha=q*.13*(.4+.6*f);J.disque(g,x,y,21,'#fff4d6');g.globalAlpha=q;J.croissant(g,x,y,10,ph,.35);lx=x;lk=(1-p.g)*(.15+.65*f)}
 g.globalAlpha=1;nuages(g,base,t,p);
 /* brume claire posée sur l'horizon */for(let i=0;i<5;i++){g.globalAlpha=.14;R(g,p.hz,0,base-4-i*7,VW,4+i*7)}g.globalAlpha=1;
 large(g,hy0+4,t,p,lx,lk);oiseaux(g,base,t,p)}
function ciel(t){const H=(mo?Math.max(hy,Math.floor(hv)):hy)+1;if(H<=1||!MK)return;const now=J.RM?0:t;if(skK!==pal().k+VW+VH||now-skT>.1||now<skT||go){skK=pal().k+VW+VH;skT=now;peindre(now)}
 cx.save();cx.beginPath();cx.rect(0,0,VW,H);cx.clip();cx.globalAlpha=1;cx.globalCompositeOperation='destination-in';cx.drawImage(MK,0,0);cx.globalCompositeOperation='destination-over';cx.imageSmoothingEnabled=mo>0;cx.drawImage(SK,dx,net(hy,hv)-hy0);R(cx,pal().top,0,0,VW,H);cx.restore()}

/* ---- premier plan : des arbres tout proches dans les coins du bas ; ils bougent au vent et glissent plus vite que le bourg ---- */
const FG=[[-14,-66,0],[8,-44,1],[-26,-22,2],[36,-8,0]];let FC,fg;
function avant(t){if(!posed)poser();const H=170;if(prog<.98&&VH>560){const P0=90,HF=H+80;if(!FC||FC.width!==VW+P0*2)[FC,fg]=mk(VW+P0*2,HF);fg.globalCompositeOperation='source-over';fg.clearRect(0,0,FC.width,HF);const d=prog*155,px=(CX+dx-cx0)*.4;
  /* les arbres ne bougent pas dans leur feuille : c'est elle qui glisse */
  for(const s of[0,1])for(const[x,y,v]of FG){const T=J.arbre((v+s)%3),X=P0+(s?VW-x-6:x),Z=H+22+y;J.feuille(fg,T,X-T.ax,Z-T.ay,J.pli((X-P0-Math.round(px))/TW,s*9+v,t)*1.2)}
  fg.globalCompositeOperation='source-atop';fg.globalAlpha=.4;R(fg,'#3a2c5c',0,0,FC.width,HF);fg.globalAlpha=1;cx.save();cx.imageSmoothingEnabled=mo>0;cx.drawImage(FC,net(-px,dx-px)-P0,net(VH-H+d,VH-H+d+dy));cx.restore()}
 const h=Math.max(1,hy+1);if(h<2||glisse())return;if(!MK||MK.width!==VW||MK.height<h)[MK,mg]=mk(VW,Math.max(h,hy0+2));mg.globalCompositeOperation='copy';mg.drawImage(cv,0,0,VW,h,0,0,VW,h);mg.globalCompositeOperation='source-over'}

/* ---- un rouge-gorge se pose sur le logo, regarde autour de lui et repart ; jamais la nuit ni sous la pluie ---- */
const OBP={o:'#4a2e3a',b:'#8f6c55',l:'#b08a6a',r:'#ea7448',w:'#fff0d8',k:'#2a1a2a',y:'#d8a050'},OB=[['...ooo......','..obbbo.....','.yrkbbbo....','..rrrbbboo..','..rrrlbbbbo.','..orrwlbbbbo','...owwwllooo','....oowwo...','.....y.y....'],['...ooo......','..obbbo.....','.yrkbbbo....','..rrrbbbo...','..rrrwbbbo..','...rrwwbbboo','....owwoobbo','.....oo..oo.'],['.....obbo...','....olbbo...','.oooolbbo...','obbbolbo....','yrkbbbbboo..','.rrrwbbbbboo','..orwwwooo..','....ooo.....']];
const OBS=[[121,41,46],[20,28,34],[84,41,46]];let ob={t:0,n:0,f:''};/* où il se pose : [x, haut de la lettre avec la neige, sans la neige] */
function oiseau(g,dt,nv){const put=(i,x,y,m)=>{const q=[i,x|0,y|0,m].join();if(ob.f===q)return;ob.f=q;g.clearRect(0,0,177,99);if(i<0)return;const O=OB[i];O.forEach((w,j)=>[...w].forEach((c,a)=>{if(OBP[c])R(g,OBP[c],Math.round(x)+(m?6-a:a-6),Math.round(y)-O.length+j)}))};
 if(pal().n>.35||!calme())return put(-1);ob.t+=dt;const[px,a,b]=OBS[ob.n%3],py=nv?a:b;if(J.RM)return put(0,px,py,0);const t=ob.t-3.5;if(t<0)return put(-1);const vol=(u,x,y)=>put(Math.floor(ob.t*9)%2+1,x,y,u);
 if(t<1.5){const u=1-t/1.5;return vol(0,px+u*u*(190-px)+u*8,py-Math.sin(u*2.4)*24*u-u*6)}
 if(t<17){const q=t-1.5,h=q%4.3,s=h<.22?Math.round(Math.sin(h/.22*Math.PI)*3):0,m=Math.floor((q+1.2)/3.1)%2;return put(0,px+(Math.floor(q/4.3)%3-1)*2,py-s,m)}
 if(t<18.6){const u=(t-17)/1.6;return vol(0,px-u*u*(px+20),py-Math.sin(u*1.5)*26)}
 put(-1);if(t>40){ob.t=0;ob.n++}}
const teinte=()=>{const p=pal();return p.n>.05?`rgba(66,52,140,${(.17*p.n).toFixed(2)})`:p.w>.05?`rgba(255,140,96,${(.24*p.w).toFixed(2)})`:p.g>.1?`rgba(110,116,160,${(.24*p.g).toFixed(2)})`:'transparent'};

/* ---- la caméra ---- */
/* sans maison à soi, on regarde la maison d'habitant la mieux entourée : des arbres autour, un peu d'eau au loin, loin des bords */
function lieu(){const f=J.maison();if(f)return[f[0]+f[2]/2,f[1]+f[3]];let best=-1e9,at=[29.5,33];for(const o of J.objs.values()){if(o.kind!=='bld'||!(o.hid||o.nid))continue;const x=o.x+o.w/2,z=o.z+o.d;let s=0;for(const q of J.objs.values()){const dx=Math.abs(q.x-x),dz=z-q.z;if(dx>7||dz<-5||dz>17)continue;s+=q.kind==='tree'?dz>0?1:.3:q.kind==='bld'?3:q.kind==='flower'||q.kind==='bush'?.4:0}s=Math.min(s,20)-Math.max(0,8-x)*3-Math.max(0,x-J.OW+8)*3-Math.max(0,14-z)*1.5;if(s>best){best=s;at=[x,z]}}return at}
function vise(t){if(!spot)spot=lieu();const x=spot[0]*TW-VW/2+(J.RM?0:Math.sin(t*Math.PI*2/70)*1.7*TW),m=J.OW*TW-J.VW;cx0=clamp(spot[0]*TW-J.VW/2,0,Math.max(0,m));return[clamp(x,0,Math.max(0,m)),spot[1]*TD-Math.round(J.VH*.6)]}
/* l'arrivée avance au rythme des images : une image en retard n'est jamais rattrapée d'un bond */
function cam(t){VW=J.VW;if(pose)return[pose.x,pose.y];const a=vise(go?go.t0:t);if(!go){prog=0;return a}const d=go.l===undefined?0:clamp(t-go.l,0,.04);go.l=t;go.w=(go.w||0)+d;if(go.w>ATTEND)go.u=Math.min(1,(go.u||0)+d*(go.v||1)/DUREE);const u=go.u||0,e=ease(u),b=go.b;prog=e;if(u>=1&&!go.f){go.f=1;cv.style.willChange='';setTimeout(go.fin,0)}return[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e]}
/* le jeu peint au pixel entier : à cette vitesse, la caméra avancerait par petits crans. Le reste (moins d'un pixel) est rendu en glissant l'image elle-même, à peine agrandie pour ne découvrir aucun bord ; nul au départ et à l'arrivée */
let gl0='';function doux(fx,fy){const m=part(),v=m?`translate(${(-fx*m).toFixed(3)}px,${(-fy*m).toFixed(3)}px) scale(${1+m*1.04/VW})`:'';if(!pose&&v!==gl0)cv.style.transform=gl0=v}
function proche(t=0){VW=J.VW;VH=J.VH;const a=vise(t),b=J.cible();return Math.abs(a[0]-b[0])>VW*1.3||Math.abs(a[1]-b[1])>VH?null:[a,b]}
/* rend faux quand le joueur est trop loin de l'endroit montré : le jeu garde alors son fondu */
function entrer(t,fin){if(J.RM||go)return false;const q=proche(t);if(!q)return false;const[a,b]=q;let sol=null;try{sol=dalles(t,a,b)}catch(e){pose=null;console.error(e);return false}go={t0:t,b,sol,fin};cv.style.willChange='transform';return true}
/* une dalle à blanc pendant que l'écran titre attend : le nord de l'île et la vue d'arrivée sont déjà préparés quand on touche « Continuer » */
let chT=0;function chauffe(dt,t){if(J.RM||go||chT<0||(chT+=dt)<1.4)return;chT=-1;try{const q=proche(t);if(q)dalles(t,...q)}catch(e){pose=null;console.error(e)}}
return{cadre,Y,haut,prend,rend,presse(){if(go)go.v=2.6},doux,feuille,chauffe,fond,glisse,get dalle(){return !!pose},get avance(){return pose?DUREE:0},tour,avant,ciel,cam,entrer,oiseau,teinte,lieu:()=>spot||(spot=lieu()),pal,calme,neuf(){chT=0;ob={t:0,n:0,f:''};spot=null;go=null;prog=0},get fin(){return go&&!go.f&&go.fin}}};
