/* ===== Le rêve du premier habitant =====
   Que de l'image, du son et du rythme ici, plus une phrase par habitant (mot). Le moment et les dialogues sont dans index.html, section « Le rêve du bourg ».
   REVE.prep()  : va chercher le film sans bloquer le jeu. Il pèse plusieurs Mo : il n'est donc pas dans la liste F de sw.js, il a son propre cache, rempli une seule fois.
   REVE.amorce(): à appeler pendant un dialogue. Au prochain appui, le film reçoit l'autorisation de démarrer (iPhone en mode économie d'énergie).
   REVE.joue(o) : une bulle naît au-dessus d'une tête, grandit jusqu'à remplir l'écran, montre le film, puis se referme. o.fin() est appelée une seule fois, quoi qu'il arrive.
     o = {app, tete() : [x, y] à l'écran, rm : mouvements réduits, bruit(nom), fin}
   REVE.plein() : la bulle cache tout l'écran (le jeu arrête de se peindre derrière).
   Le film reprend les deux plans du teaser où le bourg grandit (tools/trailers/reve.js). Il est muet : la musique de Bourg continue sans coupure pendant le rêve (demande de Noah). Pour le changer : remplacer reve/film.mp4 (H.264), debut.jpg (sa première image) et film.jpg (vue du bourg entier), puis ajuster DUREE et PAS, et augmenter CACHE.
   Le film n'est jamais montré directement : chaque image est recopiée sur une toile (ec) seulement si elle est plus loin que la précédente (m.vu). Quoi que fasse le lecteur (blocage, retour au début, mémoire reprise par le téléphone), le rêve ne peut donc qu'avancer ou attendre. Ne jamais remettre une image d'avant m.vu.
   Sans le film (hors ligne, format refusé, économie d'énergie) ou s'il se bloque en route, douze images fixes (debut.jpg, pas-1.jpg à pas-10.jpg, film.jpg), installées avec le jeu, racontent le même rêve en entier. Elles sont tirées du film : les refaire avec lui (tools/trailers/LISEZMOI.md). */
window.REVE=(()=>{
const CACHE='bourg-film-3',DUREE=9.35,TENUE=1.4,PAS=[0,.9,1.7,2.4,3.1,3.9,4.7,5.5,6.2,6.9,7.8,9.1];/* TENUE : on contemple le bourg entier avant que la bulle se referme. PAS : instants du film montrés par debut.jpg, pas-1.jpg à pas-10.jpg et film.jpg */
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,io=u=>u*u*(3-2*u),li=(a,b,u)=>a+(b-a)*u;
const mot={
pepin:'J’ai vu pousser cette tente en une minute. Mes poiriers sont jaloux.',
mirabelle:'Une toile, un arbre, le silence. C’est déjà beaucoup.',
praline:'J’apportais un gâteau de bienvenue. Il était très bon.',
cabestan:'Belle tente. Au pôle Sud, la mienne penchait davantage.',
griotte:'Il était une fois… une tente. Ça commence bien.',
boussole:'Je viens d’ajouter ta tente sur ma carte. C’est le plus gros point.',
cerfeuil:'Une tente rose, à feuille unique. Je ne connaissais pas l’espèce.',
sesame:'Une tente sortie d’un sac ! Même moi, je ne fais pas mieux.',
aurore:'De là-haut, on doit voir ta tente. Je vérifie ce soir.',
majolique:'J’ai fait un plat pour ta tente. Le lézard dessus est offert.',
givre:'Ne bouge plus… Voilà : la première photo de ta tente.',
lafontaine:'La tortue avait raison : on arrive toujours avec sa maison.',
eiffel:'Quatre piquets, deux pentes : c’est solide. J’aurais ajouté trois étages.',
curie:'J’ai vu de la lumière sous la toile. Rassure-moi, c’est une lampe ?',
verne:'J’ai fait le tour de ta tente en quatre-vingts pas.',
vinci:'J’ai dessiné ta tente. J’ai ajouté des ailes, on ne sait jamais.',
cleopatre:'Le comité d’accueil, c’est moi. Il est au complet.',
einstein:'Trois minutes pour venir, un quart d’heure pour trouver comment dire bonjour.',
hugo:'J’avais un discours de six pages. Le vent l’a lu avant toi.',
chaplin:'J’ai répété mon entrée. J’ai quand même trébuché sur un piquet.',
baker:'Une tente, une scène… il ne manque que la musique !',
mozart:'Ta toile claque en do majeur. C’est très bon signe.',
noisette:'Je venais avec un gratin. J’ai eu faim en route.',
lilas:'Je cherchais du rose pour mon tableau. Ta tente est arrivée.',
galet:'J’ai vu ta tente depuis la mer. Excellent repère.'};

/* ---- le film, rangé sur l'appareil ---- */
let film=null,job=null;
async function prend(n){
 const u=new URL('reve/'+n,document.baseURI).href;let c=null,r=null;
 try{c=await caches.open(CACHE);r=await c.match(u)}catch{c=null}
 if(!r){r=await fetch(u);if(r.status!==200)throw new Error(n+' : '+r.status);if(c)try{await c.put(u,r.clone())}catch{/* plus de place : on le montre sans le garder */}}
 return r.blob()}
function prep(){vue(0);
 return job||(job=(async()=>{try{film=await prend('film.mp4');/* les films d'avant libèrent leur place */try{for(const n of await caches.keys())if(/^bourg-film-/.test(n)&&n!==CACHE)await caches.delete(n)}catch{}}catch(e){job=null/* on réessaiera */}})())}
let vid=null,url='',rate=false,pris=false;
/* le lecteur peut naître avant l'arrivée du film : ce qui compte pour l'iPhone, c'est qu'il ait reçu un appui */
function lecteur(){if(vid)return vid;const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.disablePictureInPicture=true;v.setAttribute('aria-hidden','true');return vid=v}
function video(){
 if(url||rate||!film)return url&&!rate?vid:null;
 const v=lecteur();v.addEventListener('error',()=>{if(url&&vid===v)rate=true});url=URL.createObjectURL(film);v.src=url;v.load();chauffe();return v}
/* un iPhone ne prépare la première image d'un film qu'après un vrai départ : on le lance, puis on l'arrête aussitôt au début. Dès que le rêve l'a lancé pour de bon (parti), plus personne n'y touche : il ne recommence jamais */
function chauffe(){const v=vid;if(v&&url&&!(on&&on.parti))v.play().then(()=>{if(vid!==v||on&&on.parti)return;v.pause();if(v.currentTime)v.currentTime=0}).catch(()=>{})}
function amorce(la){/* la = on est déjà dans l'appui */
 prep();if(la&&!on){if(video())chauffe();else lecteur().play().catch(()=>{});return}if(pris)return;pris=true;const T=['touchend','pointerup','click','keydown'],go=()=>{if(on)return fin();const v=video()||lecteur();fin();if(url)chauffe();else v.play().catch(()=>{})},fin=()=>{for(const t of T)removeEventListener(t,go,true)};
 for(const t of T)addEventListener(t,go,true)}
function range(){if(vid){vid.pause();vid.removeAttribute('src');vid.load();vid.remove()}if(url)URL.revokeObjectURL(url);vid=null;url='';rate=pris=false;film=job=null;VUES.length=0}

/* ---- les images fixes, prêtes à peindre ; chargées seulement quand on en a besoin (chacune pèse lourd dans la mémoire du téléphone) ---- */
const VUES=[];
function vue(i){if(VUES[i])return VUES[i];const V=VUES[i]={im:null,non:false},e=new Image();e.src='reve/'+(i?i<PAS.length-1?'pas-'+i:'film':'debut')+'.jpg';V.pret=(e.decode?e.decode():new Promise((a,b)=>{e.onload=a;e.onerror=b})).then(()=>V.im=e,()=>{V.non=true;return null});return V}
const amorceImages=()=>{for(let i=1;i<PAS.length;i++)VUES[i]=null;if(VUES[0]?.non)VUES[0]=null;vue(0)};

/* ---- la bulle : une couronne de nuages en gros pixels autour de l'image ---- */
const PX=2,C={bord:'#5a3a28',ombre:'#d5c6ec',clair:'#fff6e2'},disques={};
function disque(r,c){r=Math.max(1,Math.round(r));const k=r+c;if(disques[k])return disques[k];const a=document.createElement('canvas');a.width=a.height=r*2+1;const g=a.getContext('2d');g.fillStyle=c;for(let y=-r;y<=r;y++){const w=Math.round(Math.sqrt(r*r+r*.6-y*y)||0);if(w>=0)g.fillRect(r-Math.min(w,r),y+r,Math.min(w,r)*2+1,1)}a.r=r;return disques[k]=a}
const h=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};
/* les bosses, réparties sur le tour d'un rectangle ; leur nombre ne change pas pendant que la bulle grandit : rien ne saute */
const NX=9,NY=13,TOUR=(()=>{const L=[];for(let i=0;i<NX;i++)L.push([i/NX,0],[1-i/NX,1]);for(let i=0;i<NY;i++)L.push([1,i/NY],[0,1-i/NY]);return L})();
function nuage(g,W,H,q,t,rm){
 /* q = {x, y, w, h} l'image, r = rayon des bosses, c = arrondi des coins, u = 0 petite à 1 plein écran, dx, dy = décalage des bords vers dehors, b = épaisseur du nuage */
 const pose=(c,d,x,y)=>{const a=disque(d,c);g.drawImage(a,Math.round(x)-a.r,Math.round(y)-a.r)};
 const X0=q.x-q.dx,Y0=q.y-q.dy,w=q.w+q.dx*2,l=q.h+q.dy*2,c=q.c;
 const P=TOUR.map(([u,v],i)=>{const m=rm?0:Math.sin(t*1.5+i*2.4)*q.r*.09;let x=u*w,y=v*l;
  /* coins arrondis : la petite bulle est ronde, l'écran rempli est droit */const a=x<c?c:x>w-c?w-c:x,b=y<c?c:y>l-c?l-c:y;if(a!==x&&b!==y){const d=Math.hypot(x-a,y-b);x=a+(x-a)/d*c;y=b+(y-b)/d*c}
  /* petite, elle a quelques grosses bosses ; grande, elles se valent toutes */return[X0+x,Y0+y,q.r*((i>>1)%3?.62+h(i)*.2:1.22+h(i)*.3)*(1-q.u)+q.r*(.82+h(i)*.42)*q.u+m,u,v]});
 if(q.b<1)for(const[x,y,r]of P)pose(C.bord,r+1.5,x,y);
 for(const[x,y,r]of P)pose(C.ombre,r,x,y+(y>q.y+q.h/2?0:1.5));
 if(q.b>=1){g.fillStyle=C.clair;const X=Math.round(q.x-q.dx),Y=Math.round(q.y-q.dy),R=Math.round(q.x+q.w+q.dx),B=Math.round(q.y+q.h+q.dy),b=Math.round(q.b);
  for(const[x,y,r,u,v]of P){/* le dehors s'épaissit */const ex=(u===0?-1:u===1?1:0)*b,ey=(v===0?-1:v===1?1:0)*b;pose(C.bord,r+1.5,x+ex,y+ey)}
  g.fillRect(X-b,Y-b,R-X+b*2,b);g.fillRect(X-b,B,R-X+b*2,b);g.fillRect(X-b,Y,b,B-Y);g.fillRect(R,Y,b,B-Y);
  for(const[x,y,r,u,v]of P)pose(C.clair,r,x+(u===0?-1:u===1?1:0)*b,y+(v===0?-1:v===1?1:0)*b)}
 /* la lumière vient d'en haut à gauche : le bas des bosses garde un liseré mauve */
 for(const[x,y,r]of P)pose(C.clair,r-1.4,x-.6,y-.8);}

/* ---- la scène ---- */
const N={points:.46,nait:.8,flotte:1.55,attend:6,grandit:1.35,rentre:.8,pop:.22};
let on=null;
function joue(o){
 if(on){o.fin&&o.fin();return}
 const app=o.app,el=document.createElement('div'),st=(e,c)=>{e.style.cssText=c;return e};
 st(el,'position:absolute;inset:0;z-index:48;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent');el.id='reve';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Le rêve du bourg : les chemins, la place et les jardins apparaissent, puis le bourg entier au soleil couchant');
 amorceImages();const nuit=st(document.createElement('div'),'position:absolute;inset:0;background:#3a2c5c;opacity:0'),box=st(document.createElement('div'),'position:absolute;left:0;top:0;overflow:hidden;background:#8fc27a;visibility:hidden'),CS='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 42%';
 /* la toile du rêve : elle garde la dernière image montrée tant qu'une plus avancée n'est pas prête */const ec=st(document.createElement('canvas'),CS+';z-index:1');ec.width=1080;ec.height=1920;const eg=ec.getContext('2d',{alpha:false});eg.fillStyle='#8fc27a';eg.fillRect(0,0,1080,1920);const peint=(im,a=1)=>{eg.globalAlpha=a;eg.drawImage(im,0,0,1080,1920);eg.globalAlpha=1};const cv=st(document.createElement('canvas'),'position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none'),g=cv.getContext('2d');
 const bt=st(document.createElement('button'),"position:absolute;right:10px;top:calc(env(safe-area-inset-top) + 8px);min-height:44px;padding:0 14px;font:400 16px Tiny5,'Pixelify Sans',sans-serif;color:#4a2e3a;background:#fff6e2;border:3px solid #5a3a28;border-radius:12px;box-shadow:2px 2px 0 #3a2c5c;opacity:0;transition:opacity .2s");bt.type='button';bt.textContent='Passer';
 box.append(ec);el.append(nuit,box,cv,bt);app.append(el);
 const m=on={ph:'nait',t:0,all:0,u:0,l:performance.now(),t0:performance.now(),sec:false,plein:false,vu:0,stop:false};
 const ecran=()=>{const v=video();if(v&&v.parentNode!==box)box.append(st(v,CS))};ecran();vue(0).pret.then(im=>{if(im&&on===m&&!m.vu&&!m.zi)peint(im)});
 const va=p=>{m.ph=p;m.t=0},bruit=n=>{try{o.bruit&&o.bruit(n)}catch{}};
 const pret=()=>!!vid&&!rate&&vid.readyState>=2&&!vid.seeking;
 /* sans film, ou s'il s'arrête en route : la suite du rêve, en images, à partir du même instant */
 const secours=()=>{if(m.sec)return;m.sec=true;m.zt=m.vu;/* la première image fixe est toujours plus loin que la dernière du film */m.zi=PAS.findIndex((t,i)=>i&&t>m.vu+.15);if(m.zi<0)m.zi=PAS.length;m.za=0;m.zw=0;if(vid)vid.pause()};
 const vues=dt=>{const i=m.zi,F=o.rm?.2:.32;if(i>=PAS.length){m.zt+=dt;return}const V=vue(i);if(i+1<PAS.length)vue(i+1);
  /* pas encore arrivée : on contemple ce qu'on voit, sans jamais revenir en arrière */if(!V.im&&!V.non&&(m.zw+=dt)<(m.zl?.4:3)){m.zt=Math.min(m.zt+dt,PAS[i]-F/2);return}
  m.zt+=dt;if(!V.im){m.zi++;m.zw=0;m.zl=1;m.zt=Math.max(m.zt,PAS[i]);return}const a=cl((m.zt-PAS[i]+F/2)/F);if(a>m.za){peint(V.im,a>=1?1:(a-m.za)/(1-m.za));m.za=a}if(a>=1){m.zi++;m.za=m.zw=0;if(i<PAS.length-1)VUES[i]=null}};
 /* un film déjà vu ne repart pas du début : s'il se bloque, on réessaie à l'endroit où il en était, puis on finit en images */
 const repart=()=>{if(m.sec)return;if(m.vu&&vid.readyState&&!vid.seeking&&vid.currentTime<m.vu-.2)vid.currentTime=m.vu;vid.play().catch(()=>{if(on===m&&m.ph==='film'&&!m.vu&&!document.hidden)secours()})};
 /* certains lecteurs rendent une image vide : on le voit une fois, au départ */const vide=()=>{const a=document.createElement('canvas');a.width=a.height=4;const q=a.getContext('2d');q.drawImage(vid,0,0,4,4);return q.getImageData(0,0,4,4).data.every((v,i)=>i%4===3||v<12)};
 const lance=()=>{m.parti=1;if(m.sec)return;if(vid.currentTime>.05)vid.currentTime=0;repart()};
 const fini=()=>{if(m.stop)return;m.stop=true;document.removeEventListener('visibilitychange',cache);removeEventListener('keydown',touche,true);el.remove();on=null;range();try{o.fin&&o.fin()}catch(e){console.error(e)}};
 const sort=()=>{if(m.ph==='rentre'||m.ph==='pop')return;bt.style.opacity=0;bt.disabled=true;if(vid)vid.pause();m.u0=m.u;if(m.u<.02){va('pop');bruit('pop')}else{va('rentre');bruit('rentre')}};
 const cache=()=>{if(m.ph!=='film'||m.sec||m.tenu)return;if(document.hidden)vid.pause();else repart()};
 const touche=e=>{e.stopPropagation();if(e.key==='Escape'||(e.key==='Enter'||e.key===' ')&&document.activeElement===bt){e.preventDefault();sort()}};
 document.addEventListener('visibilitychange',cache);addEventListener('keydown',touche,true);
 for(const n of['pointerdown','pointermove','pointerup','touchstart','touchmove','touchend','click'])el.addEventListener(n,e=>e.stopPropagation(),{passive:true});
 bt.addEventListener('click',sort);
 if(o.rm)secours();/* mouvements réduits : des images fixes, jamais le film */
 const image=now=>{if(on!==m)return;requestAnimationFrame(image);const dt=Math.min(.05,Math.max(0,(now-m.l)/1000));m.l=now;if(document.hidden)return;m.t+=dt;m.all+=dt;
  try{pas(dt)}catch(e){console.error(e);fini()}};
 function pas(dt){
  const W=app.clientWidth,H=app.clientHeight;let s=1,pop=0;
  if(rate)secours();if(!m.sec&&m.ph==='nait'){/* le film vient peut-être d'arriver */ecran()}
  if(m.ph==='nait'){
   if(!m.p1){m.p1=1;bruit('point0')}if(m.t>.16&&m.p1<2){m.p1=2;bruit('point1')}if(m.t>.32&&m.p1<3){m.p1=3;bruit('point2')}if(m.t>N.points&&m.p1<4){m.p1=4;bruit('bulle')}
   const q=cl((m.t-N.points)/(N.nait-N.points));s=o.rm?1:q<=0?0:1+(q<.7?q/.7*1.12-1:.12*(1-(q-.7)/.3));if(m.t>=N.flotte&&(pret()||m.sec||m.t>N.attend)){if(!pret())secours();va('grandit');bruit('grandit');bt.style.opacity=1}
  }else if(m.ph==='grandit'){m.u=o.rm?1:io(cl(m.t/N.grandit));if(m.t>=(o.rm?.05:N.grandit)){m.u=1;va('film');lance()}}
  else if(m.ph==='film'){
   if(m.sec){vues(dt);if(m.zi>=PAS.length&&m.zt>=DUREE+TENUE)sort()}
   else if(m.tenu){if((m.tenu+=dt)>TENUE)sort()}
   else{const c=vid.currentTime,bon=vid.readyState>=2&&!vid.seeking;
    if(bon&&c>m.vu+.004){if(!m.vu&&vide())secours();else{peint(vid);m.vu=c;m.fige=0}}
    else{const f=m.fige||0;m.fige=f+dt;if(m.fige>(!m.vu?3:c<m.vu-.2?2.2:1.2))secours();else if(m.vu&&bon&&c<m.vu-.2||Math.floor(m.fige*2)>Math.floor(f*2))repart()}
    if(!m.sec&&m.vu>=DUREE-.1){vid.pause();m.tenu=.001}}
  }else if(m.ph==='rentre'){m.u=o.rm?0:m.u0*(1-io(cl(m.t/N.rentre)));if(m.t>=(o.rm?.05:N.rentre)){m.u=0;va('pop');bruit('pop')}}
  else if(m.ph==='pop'){pop=cl(m.t/N.pop);s=1+pop*.18;if(m.t>=N.pop)return fini()}
  m.plein=m.ph==='film';
  /* place de la bulle : près de la tête, puis tout l'écran */
  const[hx,hy]=o.tete(),u=m.u,w0=136*s,h0=106*s,fw=Math.min(W,H*9/16),fh=fw*16/9,flot=o.rm?0:Math.sin(m.all*2.1)*2.5*(1-u);
  const cx0=cl(hx+34,106,W-106),cy0=cl(hy-112,132,H-190),k=Math.max(0,w0)*Math.pow(fw/Math.max(1,w0),u),l=Math.max(0,h0)*Math.pow(fh/Math.max(1,h0),u),X=li(cx0,W/2,u)-k/2,Y=li(cy0+flot,H/2,u)-l/2;
  box.style.visibility=s>.05&&!pop?'visible':'hidden';box.style.width=k+'px';box.style.height=l+'px';const coin=Math.min(k,l)*.46*(1-cl(u*1.25));box.style.borderRadius=coin+'px';box.style.transform=`translate(${X}px,${Y}px)`;
  nuit.style.opacity=(m.ph==='pop'?.22*(1-pop):.22*cl(m.all/.8))+.3*u;
  const cw=Math.ceil(W/PX),ch=Math.ceil(H/PX);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;g.imageSmoothingEnabled=false}else if(m.plein&&(m.cd=(m.cd||0)+dt)<.08)return;/* plein écran : les nuages respirent doucement, 12 fois par seconde */m.cd=0;g.clearRect(0,0,cw,ch);
  const bx=(W-fw)/2,by=(H-fh)/2,r=li(14,Math.max(by>20||bx>20?34:26,fw/NX*.64,fh/NY*.64),u)*Math.min(1,s);
  if(pop){/* la bulle éclate en petits morceaux */for(let i=0;i<16;i++){const a=i/16*6.283+h(i)*.3,d=li(.9,1.45,pop);const x=(X+k/2+Math.cos(a)*k*.62*d)/PX,y=(Y+l/2+Math.sin(a)*l*.66*d)/PX,q=disque((6+h(i+9)*5)*(1-pop)/PX*1.6,i%3?C.clair:C.ombre);g.drawImage(q,Math.round(x)-q.r,Math.round(y)-q.r)}return}
  /* les petites bulles montent de la tête ; elles s'effacent dès que le nuage grandit et ne se posent jamais sur l'image */
  if(u<.1)[[0,3.5,-6,0],[.16,5.5,-20,7],[.32,8,-37,17]].forEach(([a,q,dy,dx],i)=>{const z=cl((m.all-a)/.14)*(1-u*10);if(z<=0)return;const x=(hx+dx*cl((cx0-hx)/34,-1,1))/PX,y=(hy+dy+(o.rm?0:Math.sin(m.all*2.6+i)*1.2))/PX;if(s>.05&&x*PX>X-q&&x*PX<X+k+q&&y*PX>Y-q&&y*PX<Y+l+q)return;for(const[c,e,d]of[[C.bord,1,0],[C.ombre,0,0],[C.clair,-.7,-.5]]){const b=disque(q*z/PX+e,c);g.drawImage(b,Math.round(x+d)-b.r,Math.round(y+d)-b.r)}});
  if(s>.05)nuage(g,cw,ch,{x:X/PX,y:Y/PX,w:k/PX,h:l/PX,r:r/PX,dx:r*li(.35,bx>20?.12:1.25,u)/PX,dy:r*li(.35,by>20?.3:1.25,u)/PX,c:coin/PX,u:cl(u*1.3),b:cl((u-.6)/.4)**2*(Math.max(bx,by)+60)/PX},m.all,o.rm)}
 requestAnimationFrame(image)}
return{mot,prep,amorce,joue,plein:()=>!!on&&on.plein,get on(){return !!on},get etat(){return on}}
})();
