/* ================= JOIES : dessin et rythme des premières satisfactions =================
 Cinq petits moments, cinq matières différentes, pour qu'on les reconnaisse d'un coup d'œil :
  - récolte     : la ressource tombe pour de vrai, se pose, accroche la lumière, puis file dans le sac ;
  - fabrication : l'établi vu de près, l'objet se monte morceau par morceau sous le maillet ;
  - décoration  : l'objet descend, pèse sur le sol, et un souffle part dans l'herbe autour de lui ;
  - niveau      : un anneau de lumière monte le long du joueur, un laurier se ferme sur le nouveau nombre ;
  - amitié      : une lueur part de chacun, elles se rejoignent en un cœur qui se remplit.
 Ici : seulement des dessins et des durées (en secondes). Aucun texte, aucune règle, rien de sauvegardé.
 Les scènes sont lancées depuis index.html, section « Premières satisfactions » (fonctions sat…).
 Sans ce fichier, le jeu marche pareil, sans ces animations. */
window.JOIES=(()=>{
const OR='#ffd36b',CR='#fff4d6',AM='#c0761a',VI='#3a2c5c';
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,sm=u=>{u=cl(u);return u*u*(3-2*u)},out=u=>1-(1-cl(u))**3;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]};
const px=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
/* trame 4 × 4 : une lumière s'éteint par points, jamais en dégradé lisse */
const BA=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],tram=(x,y,k)=>BA[(y&3)*4+(x&3)]<k*16;
/* le dessin sans ses bords vides */
const trims=new WeakMap();
function trim(c){let r=trims.get(c);if(r)return r;const w=c.width,h=c.height,[k,g]=mk(w,h);g.drawImage(c,0,0);const D=g.getImageData(0,0,w,h).data;let a=w,b=h,e=-1,f=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(D[(y*w+x)*4+3]>40){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}if(e<0){a=b=0;e=w-1;f=h-1}r={c:k,x:a,y:b,w:e-a+1,h:f-b+1};trims.set(c,r);return r}
/* reflet en biais qui traverse un dessin, f de 0 à 1 */
let tc,tg;
function gleam(g,c,x,y,w,h,f,a=.75){if(f<=0||f>=1)return;if(!tc||tc.width<w||tc.height<h)[tc,tg]=mk(Math.max(w,64),Math.max(h,64));tg.globalCompositeOperation='source-over';tg.clearRect(0,0,tc.width,tc.height);tg.drawImage(c,0,0,w,h);tg.globalCompositeOperation='source-atop';tg.fillStyle=CR;const m=f*(w+h+8)-8;
 for(let j=0;j<h;j++){tg.fillRect(Math.round(m-j),j,3,1);tg.fillRect(Math.round(m-j)+5,j,1,1)}tg.globalCompositeOperation='destination-in';tg.fillStyle='#000';tg.beginPath();for(let j=0;j<h;j++)tg.rect(Math.round(m-j),j,6,1);tg.fill();g.globalAlpha=a;g.drawImage(tc,0,0,w,h,x,y,w,h);g.globalAlpha=1}

/* ---- récolte ---- */
const R={fall:.36,hop:.52,go:1.02};
/* où en est la ressource : u = chemin parcouru, y = hauteur en pixels, q = quarts de tour, f = reflet */
function fall(t,h){if(t<R.fall){const u=cl(t/R.fall);return{u:u*(1.25-.25*u),y:h*(1-u)+44*u*(1-u),q:Math.floor(u*4)&3,f:0}}
 if(t<R.hop){const u=(t-R.fall)/(R.hop-R.fall);return{u:1,y:Math.sin(u*Math.PI)*3,q:0,f:0}}return{u:1,y:0,q:0,f:(t-R.hop)/(R.go-R.hop)*1.15}}
/* image de la ressource, déjà tournée et éclairée */
const pcs=new WeakMap();
function piece(c,q,f){let A=pcs.get(c);if(!A){A={};pcs.set(c,A)}const b=trim(c),n=Math.max(b.w,b.h)+2;if(!A[q]){const[k,g]=mk(n,n);g.translate(n/2,n/2);g.rotate(q*Math.PI/2);g.drawImage(b.c,b.x,b.y,b.w,b.h,-Math.floor(b.w/2),q?-Math.floor(b.h/2):Math.ceil(n/2)-b.h,b.w,b.h);A[q]={c:k,w:n,h:n,ax:n>>1,ay:n-2}}
 if(!(f>0&&f<1))return A[q];const s=A.l||(A.l={c:mk(n,n)[0],w:n,h:n,ax:n>>1,ay:n-2}),g=s.c.getContext('2d');g.clearRect(0,0,n,n);g.drawImage(A[q].c,0,0);gleam(g,A[q].c,0,0,n,n,f,.85);return s}

/* ---- fabrication ---- */
const F={mat:[.16,.27,.38],join:.56,hit:[.8,1.06,1.34],shine:1.5,out:2.15,end:2.4,w:128,h:88},K={hit:[.02,.15,.3],shine:.42,end:.85,w:68,h:48};
/* l'objet monté du bas vers le haut : la tranche i se pose juste avant le coup i */
function build(g,c,x,y,t,H){const b=trim(c),n=H.length;let base=b.h;for(let i=0;i<n;i++){const top=Math.round(b.h*(1-(i+1)/n)),h=base-top;const d=t-(H[i]-.1);if(d>=0){const up=Math.round((1-cl(d/.1))**2*9);g.globalAlpha=cl(d/.05);g.drawImage(b.c,b.x,b.y+top,b.w,h,x-(b.w>>1),y-b.h+top-up,b.w,h);g.globalAlpha=1}base=top}}
/* copeaux : de petites virgules de bois, qui retombent */
function chips(g,x,y,t,at,n,s,fl){const u=t-at;if(u<0||u>.55)return;for(let i=0;i<n;i++){const h=((i*37+s*53)%17)/17,k=((i*29+s*11)%13)/13,a=(i%2?1:-1)*(12+h*34),X=x+a*u*1.5,Y=Math.min(fl,y-(34+k*46)*u+190*u*u);if(u>.4&&(i+Math.floor(u*30))%2)continue;const C=['#ffe2b0','#e0b27c','#c8945e'][i%3];px(g,C,X,Y,2,1);px(g,C,X+(a>0?1:0),Y-1)}}
const MAL=['.ooooooooo.','ollllllllho','ohhhhhhhhdo','ohhhhhhhhdo','ohhhhhhhhdo','oddddddddDo','.ooooooooo.',...Array(8).fill('....omo....'),'....ooo....'],MC={o:'#4a2e3a',l:'#e8c08a',h:'#c8945e',d:'#a8744e',D:'#8a5a3a',m:'#e6bc88'};let mal;
function mallet(g,x,y,a){if(!mal){const[c,k]=mk(11,16);MAL.forEach((r,j)=>[...r].forEach((q,i)=>{if(MC[q])px(k,MC[q],i,j)}));mal=c}g.save();g.translate(Math.round(x),Math.round(y));g.rotate(a);g.drawImage(mal,-5,-16);g.restore()}
let shop;
function atelier(){if(shop)return shop;const[c,g]=mk(160,104);px(g,'#6a4650',0,0,160,104);for(let i=0;i<9;i++){px(g,'#573a4a',i*19-6,0,1,66);px(g,'#7a5258',i*19-5,0,1,66);px(g,'#573a4a',i*19+2+(i*7%9),14+(i*23%40),2,1)}
 /* la lampe : un cône de lumière tramé */for(let y=0;y<66;y++)for(let x=0;x<160;x++){const d=Math.abs(x-80)/(20+y*.95);if(d<1&&tram(x,y,(1-d)*.95))px(g,d<.45&&tram(x+1,y,.75-d)?'#a87a62':'#8c6058',x,y)}
 /* au mur : scie, équerre, étagère et ses pots */const o='#4a2e3a';px(g,o,23,23,22,5);px(g,'#b8b0c8',28,24,16,2);px(g,'#dcd4e8',28,24,16,1);px(g,'#a8744e',24,24,4,3);for(let i=0;i<8;i++)px(g,'#b8b0c8',28+i*2,26);px(g,o,27,34,4,20);px(g,o,27,50,14,4);px(g,'#c8945e',28,35,2,18);px(g,'#c8945e',28,51,12,2);
 px(g,o,111,40,30,5);px(g,'#a8744e',112,41,28,2);px(g,'#8a5a3a',112,43,28,1);for(const[x,w,h,a,b]of[[114,7,9,'#d07a5e','#e6a46a'],[123,5,6,'#6a9ac0','#9ac4dc'],[130,8,11,'#7aa86a','#a8cc8a']]){px(g,o,x-1,39-h,w+2,h+1);px(g,a,x,40-h,w,h);px(g,b,x+1,41-h,2,h-2)}
 /* l'établi */px(g,o,0,64,160,40);px(g,'#f0cc98',0,65,160,1);px(g,'#d8a570',0,66,160,17);for(const[y,s]of[[71,3],[77,31]]){px(g,'#b98252',0,y,160,1);for(let i=0;i<4;i++)px(g,'#c8945e',(s+i*43)%160,y+2,11,1)}for(let y=66;y<83;y++)for(let x=36;x<124;x++){const d=Math.hypot((x-80)/44,(y-74)/11);if(d<1&&tram(x,y,(1-d)*1.1))px(g,'#ecc08a',x,y)}
 px(g,'#8a5a3a',0,84,160,20);px(g,'#a8744e',0,84,160,2);px(g,'#6e4434',0,101,160,3);return shop=c}
/* scène de près : o = objet, m = ressources (3 au plus), nm = nom de l'objet */
function craft(g,t,o,m,nm){const sh=F.hit.some(h=>t>=h&&t<h+.045)?1:0,X=80,Y=80;g.save();g.clearRect(0,0,F.w,F.h);g.translate(-16,-14);g.drawImage(atelier(),0,sh);
 const b=trim(o),done=t>=F.hit[2];/* ombre posée sur l'établi */if(t>F.hit[0]){g.globalAlpha=.3;g.fillStyle=VI;g.beginPath();g.ellipse(X+3,Y,b.w*.55+2,3,0,0,7);g.fill();g.globalAlpha=1}
 const L=m.slice(0,3),pos=L.length===1?[-30]:L.length===2?[-34,34]:[-40,38,-18];L.forEach((c,i)=>{const a=F.mat[i],q=trim(c);if(t<a)return;const u=cl((t-a)/.15),v=sm((t-F.join-i*.03)/.2);if(v>=1)return;const x=X+pos[i]*(1-v),y=Y-1-(1-u*u)*46-Math.sin(v*Math.PI)*12,k=1-.45*v,w=Math.round(q.w*k),h=Math.round(q.h*k);
  if(u>=1&&!v){g.globalAlpha=.26;px(g,VI,x-(q.w>>1)+2,Y-2,q.w,3);g.globalAlpha=1}const s=u>=1&&t<a+.2?1:0;g.drawImage(q.c,q.x,q.y,q.w,q.h,Math.round(x-w/2),Math.round(y-h+s),w,h-s)});
 build(g,o,X,Y+sh,t,F.hit);if(t>F.shine)gleam(g,b.c.width===b.w&&b.c.height===b.h?b.c:crop(b),X-(b.w>>1),Y-b.h,b.w,b.h,(t-F.shine)/.42);
 F.hit.forEach((h,i)=>chips(g,X+(i-1)*6,Y-b.h*(i+1)/3,t,h,7,i,82));
 /* le maillet : il s'arme, frappe, repart */if(t>F.hit[0]-.22&&t<F.hit[2]+.26){let i=F.hit.findIndex(h=>t<h+.12);if(i<0)i=2;const d=t-F.hit[i],side=i===1?-1:1,ty=Y-b.h*(i+1)/3-2;const a=d<-.07?1:d<0?-d/.07:cl(d/.16),q=d>0&&i===2?cl(d/.26):0;g.globalAlpha=i===0?cl((t-F.hit[0]+.22)/.08):1-q;mallet(g,X+side*(b.w*.5+15+a*5),ty+9-a*11-q*6,side*(-1.45+a*1));g.globalAlpha=1}
 /* sa petite plaque de laiton, sur le bord de l'établi */if(done&&nm){const u=cl((t-F.hit[2]-.1)/.14);if(u>0){g.globalAlpha=u;g.font="10px Tiny5,'Pixelify Sans'";g.textAlign='center';const w=Math.round(g.measureText(nm).width)+12,x=Math.round(X-w/2);px(g,'#4a2e3a',x-1,86,w+2,14);px(g,OR,x,87,w,12);px(g,CR,x,87,w,1);px(g,'#e0a040',x,98,w,1);px(g,AM,x+2,92);px(g,AM,x+w-3,92);g.fillStyle='#4a2e3a';g.fillText(nm,X,97);g.textAlign='left';g.globalAlpha=1}}g.restore()}
const crops=new WeakMap();function crop(b){let c=crops.get(b);if(!c){const[k,g]=mk(b.w,b.h);g.drawImage(b.c,b.x,b.y,b.w,b.h,0,0,b.w,b.h);crops.set(b,c=k)}return c}
/* version courte, dans la carte du catalogue : même geste, sans l'atelier */
function card(g,t,o){const b=trim(o),X=(K.w>>1)+b.x+(b.w>>1)-(o.width>>1),Y=(K.h>>1)+b.y+b.h-(o.height>>1);g.clearRect(0,0,K.w,K.h);build(g,o,X,Y,t,K.hit);K.hit.forEach((h,i)=>chips(g,X,Y-b.h*(i+1)/3,t,h,5,i+3,Y));if(t>K.shine)gleam(g,crop(b),X-(b.w>>1),Y-b.h,b.w,b.h,(t-K.shine)/.36)}

/* ---- décoration posée ---- */
const D={drop:.15,end:.34,drop1:.44,wave:5.2,reach:4.6,end1:2.3};
function land(t,first){const a=first?D.drop1:D.drop,h=first?15:6;if(t<a){const u=cl(t/a);return{y:Math.round(h*(1-u*u)),sq:0}}t-=a;return{y:0,sq:t<.06?2:t<.13?1:0}}
/* la lumière qu'il pose autour de lui : trois paliers francs, comme les halos des lampes ; k = palier d'intensité, 1 à 4 */
const nap={};
function pool(rx,ry,k){const n=rx+'x'+ry+'x'+k;if(nap[n])return nap[n];const[c,g]=mk(rx*2,ry*2);g.fillStyle=CR;g.globalAlpha=.05*k;for(const q of[1,.8,.6])for(let y=0;y<ry*2;y++){const w=Math.round(rx*q*Math.sqrt(Math.max(0,1-((y-ry+.5)/(ry*q))**2)));if(w>0)g.fillRect(rx-w,y,w*2,1)}c.rx=rx;c.ry=ry;return nap[n]=c}
/* l'endroit s'éveille : une fleur (ou un cristal de givre, sur la neige) sort de terre, k = pousse de 0 à 1, i = laquelle */
const flo={},FC=[['#f08aa8','#ffd0dc'],['#ffd36b','#fff4d6'],['#b89af0','#e4d6ff'],['#ffffff','#ffe9c8']];
function bloom(i,k,snow){const st=Math.round(cl(k)*5),n=i%4+'|'+st+(snow?'n':'');if(flo[n])return flo[n];const[c,g]=mk(9,14),h=Math.round(st*(1.2+i%4%2*.3)),y=13-h;if(st){if(snow){px(g,'#8fa8d8',4,y,1,h+1);px(g,'#e8f0ff',3,y+1,1,h-1);if(st>2){px(g,'#a8bce4',2,y+3,1,2);px(g,'#8fa8d8',6,y+2,1,3);px(g,'#ffffff',4,y-1)}if(st>4){px(g,'#ffffff',3,y,3,1);px(g,'#ffffff',4,y-2,1,3)}}
 else{px(g,'#3f8a55',4,y,1,h+1);if(st>1)px(g,'#6cb052',5,13-(h>>1),2,1);if(st>2)px(g,'#5aa444',2,12-(h>>1),2,1);const[a,b]=FC[i%4];if(st===3)px(g,a,4,y-1,1,2);if(st===4){px(g,a,3,y-1,3,2)}if(st>4){px(g,a,3,y-2,3,3);px(g,a,2,y-1,5,1);px(g,b,3,y-2,2,1);px(g,i%4===1?'#e0803a':'#ffd36b',4,y-1)}}}
 return flo[n]={c,w:9,h:14,ax:4,ay:13}}

/* ---- laurier (montée de niveau) ---- */
const N={rise:.8,crown:.62,full:1.12,fall:1.85,end:2.35};
const VERT=['#2f5a48','#4a9455','#8fce72'],DORE=['#8a5220','#e0a040','#ffe08a'];
/* une feuille : petite ellipse tournée, claire du côté de la lumière */
function leaf(g,x,y,a,l,w,C){const c=Math.cos(a),s=Math.sin(a),R=Math.ceil(l)+1,mx=x+c*l,my=y+s*l;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const X=Math.round(mx)+i,Y=Math.round(my)+j,u=(X-mx)*c+(Y-my)*s,v=-(X-mx)*s+(Y-my)*c,d=(u/l)**2+(v/w)**2;if(d>1.15)continue;px(g,d>.62?C[0]:(-i-j*1.3)>-.2?C[2]:C[1],X,Y)}}
/* deux branches qui montent de chaque côté de (x, y) ; p = pousse de 0 à 1 ; C = couleurs ; b = baies */
function laurel(g,x,y,r,p,C=VERT,b=0){const n=Math.max(4,Math.round(r/3.6)),L=r*.17+1.1;for(const s of[-1,1]){const A=q=>Math.PI/2-s*(.12+q*2.35);for(let q=0;q<p;q+=.6/r){const a=A(q);px(g,C[0],x+Math.cos(a)*r,y+Math.sin(a)*r)}
 for(let i=0;i<n;i++){const q=(i+.6)/n,k=cl((p-q)*n*.8);if(k<=0)continue;const a=A(q),X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r,d=a-s*Math.PI/2;leaf(g,X,Y,d-.75,L*k,L*.52*k+.3,C);leaf(g,X,Y,d+.75,L*k*.9,L*.48*k+.3,C);if(b&&i%2&&k>=1){px(g,'#8a2f3c',X-1,Y-1,3,3);px(g,'#e8604c',X-1,Y-1,2,2);px(g,'#ffd0b0',X-1,Y-1)}}}
 /* le petit nœud qui les tient */if(p>.12){const z=r>20?2:1;for(const s of[-1,1])px(g,'#8a2f3c',x+(s<0?-1-2*z:2),y+r-z,1+z,z+1),px(g,'#e8604c',x+(s<0?-2*z:2),y+r-z,z,z);px(g,'#c8403c',x-1,y+r-z,2+(z>1),1+z)}}
const lau={};
function crown(p,gold){const k=Math.round(cl(p)*14),n=k+(gold?'d':'');if(lau[n])return lau[n];const[c,g]=mk(46,42);laurel(g,23,19,15,k/14,gold?DORE:VERT);/* un liseré crème : il se lit aussi devant un arbre */const[f,e]=mk(46,42);for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1]])e.drawImage(c,i,j);e.globalCompositeOperation='source-in';e.fillStyle=CR;e.fillRect(0,0,46,42);e.globalCompositeOperation='source-over';e.drawImage(c,0,0);return lau[n]=f}
/* anneau de lumière : moitié arrière puis moitié avant, pour passer vraiment autour du joueur */
function ring(front,t){const[c,g]=ring[front]||(ring[front]=mk(44,30)),u=cl(t/N.rise);g.clearRect(0,0,44,30);const rx=15-u*2,a=u<.12?u/.12:u>.86?(1-u)/.14:1;for(let i=0;i<72;i++){const w=i/72*Math.PI*2,s=Math.sin(w);if(front?s<0:s>=0)continue;const X=Math.round(22+Math.cos(w)*rx),Y=Math.round(8+s*4.5);g.globalAlpha=a;px(g,OR,X,Y,1,2);px(g,CR,X,Y);/* la lumière coule derrière lui */const l=2+((i*7)%9)*(1-u*.4);if(i%3===0)for(let j=2;j<l+2;j++){g.globalAlpha=a*(1-j/(l+3))*.55;px(g,OR,X,Y+j)}}g.globalAlpha=1;return{c,w:44,h:30,ax:22,ay:8}}
/* la bande de lumière qui passe sur le joueur, à la hauteur de l'anneau */
let gc,gg;
function glow(s,y){if(!gc||gc.width<s.w||gc.height<s.h)[gc,gg]=mk(Math.max(64,s.w),Math.max(64,s.h));gg.globalCompositeOperation='source-over';gg.clearRect(0,0,gc.width,gc.height);for(let j=-5;j<=4;j++){gg.globalAlpha=(1-Math.abs(j)/6)*.6;px(gg,j<0?CR:OR,0,s.ay-y+j,s.w,1)}gg.globalAlpha=1;gg.globalCompositeOperation='destination-in';gg.drawImage(s.c,0,0);return{c:gc,w:s.w,h:s.h,ax:s.ax,ay:s.ay}}

/* ---- amitié ---- */
const A={meet:.52,join:.68,fill:1.15,out:1.7,end:2.05},A2={join:.14,fill:.55,out:.95,end:1.25};
const HE=['..ooo...ooo..','.orrro.orrro.','orwwrrorrrrro','orwrrrrrrrrdo','orrrrrrrrrrdo','orrrrrrrrrddo','.orrrrrrrrdo.','..orrrrrrdo..','...orrrrdo...','....orrdo....','.....odo.....','......o......'],
/* plus grand quand l'amitié monte d'un niveau : le nombre tient dedans */
HG=['...oooo...oooo...','..orrrro.orrrro..','.orwwrrrorrrrrro.','orwwrrrrrrrrrrrdo','orwrrrrrrrrrrrrdo','orrrrrrrrrrrrrrdo','orrrrrrrrrrrrrrdo','orrrrrrrrrrrrrddo','.orrrrrrrrrrrrdo.','..orrrrrrrrrrdo..','...orrrrrrrrdo...','....orrrrrrdo....','.....orrrrdo.....','......orrdo......','.......odo.......','........o........'],HP={o:'#7a2f4e',r:'#f0708c',w:'#ffe4dc',d:'#cc4a70'},HV={o:'#7a2f4e',r:'#fff0e6',w:'#ffffff',d:'#ecd2cc'};
/* cœur rempli jusqu'à f (0 à 1) ; dx = écart des deux moitiés, big = grand, cerclé d'or */
function heart(g,x,y,f,dx=0,big=0){const M=big?HG:HE,h=M.length,m=M[0].length>>1;/* rempli en surface, pas en hauteur : le bas du cœur est tout petit */let lv=h-1,q=f*M.join('').replace(/[.o]/g,'').length;while(lv>1&&q>0)q-=M[--lv].replace(/[.o]/g,'').length;if(f>=1)lv=0;
 for(let j=0;j<h;j++)for(let i=0;i<m*2+1;i++){const c=M[j][i];if(c==='.')continue;px(g,c==='o'&&big?'#b8701c':j===lv&&f<1&&f>0&&c!=='o'?'#ffb0b8':(j>=lv?HP:HV)[c],x-m+i+(i<m?-dx:i>m?dx:0),y+j)}
 if(big)for(let j=0;j<h;j++){px(g,OR,x-m-1+M[j].indexOf('o'),y+j);px(g,OR,x-m+1+M[j].lastIndexOf('o'),y+j)}}
/* la lueur en chemin, de a vers b, avec sa traîne */
function mote(g,a,b,u,c){for(let i=6;i>=0;i--){const v=u-i*.045;if(v<=0||v>1)continue;const q=sm(v),x=a[0]+(b[0]-a[0])*q,y=a[1]+(b[1]-a[1])*q-Math.sin(q*Math.PI)*9;g.globalAlpha=1-i/8;if(i)px(g,i<3?c:OR,x,y,i<4?2:1,i<4?2:1);else{px(g,c,x-2,y-1,5,3);px(g,c,x-1,y-2,3,5);px(g,CR,x-1,y-1,3,3)}}g.globalAlpha=1}
const LY=60;/* hauteur du laurier au-dessus des pieds du joueur, en pixels */
return{LY,R,F,K,D,N,A,A2,VERT,DORE,fall,piece,trim,gleam,craft,card,land,pool,bloom,laurel,leaf,crown,ring,glow,heart,mote,cl,sm,out}})();
