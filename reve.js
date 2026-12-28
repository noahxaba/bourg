/* ===== Le rêve du premier habitant =====
   Que de l'image, du son et du rythme ici, plus une phrase par habitant (mot). Le moment et les dialogues sont dans index.html, section « Le rêve du bourg ».
   REVE.prep()  : va chercher le film sans bloquer le jeu. Il pèse 6 Mo : il n'est donc pas dans la liste F de sw.js, il a son propre cache, rempli une seule fois.
   REVE.amorce(): à appeler pendant un dialogue. Au prochain appui, le film reçoit l'autorisation de démarrer (iPhone en mode économie d'énergie).
   REVE.joue(o) : une bulle naît au-dessus d'une tête, grandit jusqu'à remplir l'écran, montre le film, puis se referme. o.fin() est appelée une seule fois, quoi qu'il arrive.
     o = {app, tete() : [x, y] à l'écran, rm : mouvements réduits, son() : {ctx, vol} ou null, bruit(nom), fin}
   REVE.plein() : la bulle cache tout l'écran (le jeu arrête de se peindre derrière).
   Le film est le teaser « Tout commence par une tente » (tools/trailers/). Pour le changer : remplacer reve/film.mp4 (H.264), film.m4a (sa musique, à part, pour suivre le volume du jeu) et film.jpg (vue du bourg entier), puis augmenter CACHE.
   Sans le film (hors ligne, format refusé), la caméra recule sur film.jpg, qui est toujours installée avec le jeu. */
window.REVE=(()=>{
const CACHE='bourg-film-1',DUREE=15.85,LARGE=11/* le recul de la caméra commence là dans la musique */;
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

/* ---- le film et sa musique, rangés sur l'appareil ---- */
let film=null,zic=null,job=null;
async function prend(n){
 const u=new URL('reve/'+n,document.baseURI).href;let c=null,r=null;
 try{c=await caches.open(CACHE);r=await c.match(u)}catch{c=null}
 if(!r){r=await fetch(u);if(r.status!==200)throw new Error(n+' : '+r.status);if(c)try{await c.put(u,r.clone())}catch{/* plus de place : on le montre sans le garder */}}
 return r.blob()}
function prep(){
 return job||(job=(async()=>{try{const[f,z]=await Promise.all([prend('film.mp4'),prend('film.m4a').catch(()=>null)]);film=f;zic=z&&await z.arrayBuffer()}catch(e){job=null/* on réessaiera */}})())}
let vid=null,url='',rate=false,pris=false;
function video(){
 if(vid||rate||!film)return vid;
 const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.disablePictureInPicture=true;v.setAttribute('aria-hidden','true');
 v.addEventListener('error',()=>{rate=true});url=URL.createObjectURL(film);v.src=url;v.load();return vid=v}
function amorce(){
 prep();if(pris)return;pris=true;const T=['touchend','pointerup','click','keydown'],go=()=>{const v=video();if(!v||on)return;for(const t of T)removeEventListener(t,go,true);v.play().then(()=>{if(!on||on.ph!=='film'){v.pause();v.currentTime=0}}).catch(()=>{})};
 for(const t of T)addEventListener(t,go,true)}
function range(){if(vid){vid.pause();vid.removeAttribute('src');vid.load();vid.remove()}if(url)URL.revokeObjectURL(url);vid=null;url='';rate=pris=false;film=zic=null;job=null}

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
 st(el,'position:absolute;inset:0;z-index:48;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent');el.id='reve';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Le rêve du bourg : une tente devient une maison, puis un bourg entier au soleil couchant');
 const nuit=st(document.createElement('div'),'position:absolute;inset:0;background:#3a2c5c;opacity:0'),box=st(document.createElement('div'),'position:absolute;left:0;top:0;overflow:hidden;background:#8fc27a;visibility:hidden'),im=st(new Image(),'position:absolute;left:0;top:0;transform-origin:0 0;image-rendering:pixelated;max-width:none');
 im.alt='';im.src='reve/film.jpg';const cv=st(document.createElement('canvas'),'position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none'),g=cv.getContext('2d');
 const bt=st(document.createElement('button'),"position:absolute;right:10px;top:calc(env(safe-area-inset-top) + 8px);min-height:44px;padding:0 14px;font:400 16px Tiny5,'Pixelify Sans',sans-serif;color:#4a2e3a;background:#fff6e2;border:3px solid #5a3a28;border-radius:12px;box-shadow:2px 2px 0 #3a2c5c;opacity:0;transition:opacity .2s");bt.type='button';bt.textContent='Passer';
 box.append(im);el.append(nuit,box,cv,bt);app.append(el);
 const m=on={ph:'nait',t:0,all:0,u:0,l:performance.now(),t0:performance.now(),snd:null,sec:false,plein:false,vu:0,stop:false};
 const ecran=()=>{const v=video();if(v&&v.parentNode!==box)box.append(st(v,'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 42%'))};ecran();
 const va=p=>{m.ph=p;m.t=0},bruit=n=>{try{o.bruit&&o.bruit(n)}catch{}};
 /* musique du film, au volume du jeu */
 let tampon=null,lu=false;const partition=()=>{if(lu||!zic||o.rm)return;const s=o.son&&o.son();lu=true;if(s)try{s.ctx.decodeAudioData(zic.slice(0),b=>{tampon=b},()=>{})}catch{}};partition();
 const tais=(d=.25)=>{const s=m.snd;m.snd=null;if(s)try{const t=s.ctx.currentTime;s.g.gain.cancelScheduledValues(t);s.g.gain.setValueAtTime(s.v,t);s.g.gain.linearRampToValueAtTime(0,t+d);s.src.stop(t+d+.05)}catch{}};
 const chante=at=>{tais(.03);const s=o.son&&o.son();if(!s||!tampon||at>=tampon.duration-.1||s.ctx.state!=='running')return;const src=s.ctx.createBufferSource(),G=s.ctx.createGain(),t=s.ctx.currentTime;src.buffer=tampon;G.gain.setValueAtTime(0,t);G.gain.linearRampToValueAtTime(s.vol,t+.06);src.connect(G).connect(s.ctx.destination);src.start(t,at);m.snd={src,g:G,ctx:s.ctx,v:s.vol}};
 const pret=()=>!!vid&&!rate&&vid.readyState>=2;
 /* sans film : la même fin, sur l'image du bourg entier */
 const secours=()=>{if(m.sec)return;m.sec=true;m.st=m.all;if(vid)vid.style.visibility='hidden';if(m.ph==='film'){m.t=0;m.zt=0;chante(LARGE)}};
 const vue=()=>{const w=box.clientWidth,H=box.clientHeight,k=o.rm?1:io(cl((m.zt||0)/3.6)),e=Math.exp(Math.log(5)*(1-k)),z=Math.max(w/1080,H/1920)*e,cy=li(596,960,o.rm?1:1-(e-1)/4);im.style.width='1080px';im.style.transform=`translate(${w/2-540*z}px,${H/2-cy*z}px) scale(${z})`};
 const lance=()=>{if(m.sec){m.zt=0;chante(LARGE);return}vid.currentTime=0;if(o.rm){m.plan=-1;return}vid.play().then(()=>{if(on===m&&m.ph!=='rentre'&&!m.snd)chante(vid.currentTime)}).catch(()=>secours())};
 const fini=()=>{if(m.stop)return;m.stop=true;tais();document.removeEventListener('visibilitychange',cache);removeEventListener('keydown',touche,true);el.remove();on=null;range();try{o.fin&&o.fin()}catch(e){console.error(e)}};
 const sort=()=>{if(m.ph==='rentre'||m.ph==='pop')return;bt.style.opacity=0;bt.disabled=true;tais(.4);if(vid)vid.pause();m.u0=m.u;if(m.u<.02){va('pop');bruit('pop')}else{va('rentre');bruit('rentre')}};
 const cache=()=>{if(m.ph!=='film'||m.sec||o.rm){if(document.hidden)tais(.05);return}if(document.hidden){tais(.05);vid.pause()}else vid.play().then(()=>{if(on===m&&m.ph==='film')chante(vid.currentTime)}).catch(()=>secours())};
 const touche=e=>{e.stopPropagation();if(e.key==='Escape'||(e.key==='Enter'||e.key===' ')&&document.activeElement===bt){e.preventDefault();sort()}};
 document.addEventListener('visibilitychange',cache);addEventListener('keydown',touche,true);
 for(const n of['pointerdown','pointermove','pointerup','touchstart','touchmove','touchend','click'])el.addEventListener(n,e=>e.stopPropagation(),{passive:true});
 bt.addEventListener('click',sort);
 const PLANS=[1.2,4.9,7.6,13.6];
 const image=now=>{if(on!==m)return;requestAnimationFrame(image);const dt=Math.min(.05,Math.max(0,(now-m.l)/1000));m.l=now;if(document.hidden)return;m.t+=dt;m.all+=dt;
  try{pas(dt)}catch(e){console.error(e);fini()}};
 function pas(dt){
  const W=app.clientWidth,H=app.clientHeight;let s=1,pop=0;
  if(rate)secours();if(!m.sec&&m.ph==='nait'){/* le film vient peut-être d'arriver */ecran();partition()}
  if(m.ph==='nait'){
   if(!m.p1){m.p1=1;bruit('point0')}if(m.t>.16&&m.p1<2){m.p1=2;bruit('point1')}if(m.t>.32&&m.p1<3){m.p1=3;bruit('point2')}if(m.t>N.points&&m.p1<4){m.p1=4;bruit('bulle')}
   const q=cl((m.t-N.points)/(N.nait-N.points));s=o.rm?1:q<=0?0:1+(q<.7?q/.7*1.12-1:.12*(1-(q-.7)/.3));if(m.t>=N.flotte&&(pret()||m.sec||m.t>N.attend)){if(!pret())secours();va('grandit');bruit('grandit');bt.style.opacity=1}
  }else if(m.ph==='grandit'){m.u=o.rm?1:io(cl(m.t/N.grandit));if(!o.rm&&!m.parti&&m.u>.62){m.parti=1;lance()}if(m.t>=(o.rm?.05:N.grandit)){m.u=1;va('film');if(o.rm)lance()}}
  else if(m.ph==='film'){
   if(m.sec){if(m.zt>(o.rm?3.5:5))sort()}
   else if(o.rm){const n=Math.floor(m.t/1.7);if(n>=PLANS.length)sort();else if(n!==m.plan){m.plan=n;vid.currentTime=PLANS[n]}const w=m.t%1.7;box.style.opacity=Math.min(1,w/.3,(1.7-w)/.2)}
   else{const c=vid.currentTime;if(vid.ended||c>=DUREE)sort();else if(c>m.vu+.01){m.vu=c;m.fige=0;if(!m.snd&&tampon&&c<DUREE-1&&!m.rs){m.rs=1;chante(c)}}else if((m.fige=(m.fige||0)+dt)>1.4){if(c>LARGE)sort();else secours()}}
  }else if(m.ph==='rentre'){m.u=o.rm?0:m.u0*(1-io(cl(m.t/N.rentre)));if(m.t>=(o.rm?.05:N.rentre)){m.u=0;va('pop');bruit('pop')}}
  else if(m.ph==='pop'){pop=cl(m.t/N.pop);s=1+pop*.18;if(m.t>=N.pop)return fini()}
  if(m.sec){if(m.ph==='grandit'||m.ph==='film')m.zt=(m.zt||0)+dt;}
  m.plein=m.ph==='film';if(m.sec||!vid)vue();
  /* place de la bulle : près de la tête, puis tout l'écran */
  const[hx,hy]=o.tete(),u=m.u,w0=136*s,h0=106*s,fw=Math.min(W,H*9/16),fh=fw*16/9,flot=o.rm?0:Math.sin(m.all*2.1)*2.5*(1-u);
  const cx0=cl(hx+34,106,W-106),cy0=cl(hy-112,132,H-190),k=Math.max(0,w0)*Math.pow(fw/Math.max(1,w0),u),l=Math.max(0,h0)*Math.pow(fh/Math.max(1,h0),u),X=li(cx0,W/2,u)-k/2,Y=li(cy0+flot,H/2,u)-l/2;
  box.style.visibility=s>.05&&!pop?'visible':'hidden';box.style.width=k+'px';box.style.height=l+'px';const coin=Math.min(k,l)*.46*(1-cl(u*1.25));box.style.borderRadius=coin+'px';box.style.transform=`translate(${X}px,${Y}px)`;if(m.sec||!vid)vue();
  nuit.style.opacity=(m.ph==='pop'?.22*(1-pop):.22*cl(m.all/.8))+.3*u;
  const cw=Math.ceil(W/PX),ch=Math.ceil(H/PX);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;g.imageSmoothingEnabled=false}else if(m.plein&&(m.cd=(m.cd||0)+dt)<.08)return;/* plein écran : les nuages respirent doucement, 12 fois par seconde */m.cd=0;g.clearRect(0,0,cw,ch);
  const bx=(W-fw)/2,by=(H-fh)/2,r=li(14,Math.max(by>20||bx>20?34:26,fw/NX*.64,fh/NY*.64),u)*Math.min(1,s);
  if(pop){/* la bulle éclate en petits morceaux */for(let i=0;i<16;i++){const a=i/16*6.283+h(i)*.3,d=li(.9,1.45,pop);const x=(X+k/2+Math.cos(a)*k*.62*d)/PX,y=(Y+l/2+Math.sin(a)*l*.66*d)/PX,q=disque((6+h(i+9)*5)*(1-pop)/PX*1.6,i%3?C.clair:C.ombre);g.drawImage(q,Math.round(x)-q.r,Math.round(y)-q.r)}return}
  /* les petites bulles montent de la tête */
  if(u<.5&&m.ph!=='pop')[[0,3.5,-6,0],[.16,5.5,-20,7],[.32,8,-37,17]].forEach(([a,q,dy,dx],i)=>{const z=cl((m.all-a)/.14)*(1-u*2);if(z<=0)return;const x=(hx+dx*cl((cx0-hx)/34,-1,1))/PX,y=(hy+dy+(o.rm?0:Math.sin(m.all*2.6+i)*1.2))/PX;for(const[c,e,d]of[[C.bord,1,0],[C.ombre,0,0],[C.clair,-.7,-.5]]){const b=disque(q*z/PX+e,c);g.drawImage(b,Math.round(x+d)-b.r,Math.round(y+d)-b.r)}});
  if(s>.05)nuage(g,cw,ch,{x:X/PX,y:Y/PX,w:k/PX,h:l/PX,r:r/PX,dx:r*li(.35,bx>20?.12:1.25,u)/PX,dy:r*li(.35,by>20?.3:1.25,u)/PX,c:coin/PX,u:cl(u*1.3),b:cl((u-.6)/.4)**2*(Math.max(bx,by)+60)/PX},m.all,o.rm)}
 requestAnimationFrame(image)}
return{mot,prep,amorce,joue,plein:()=>!!on&&on.plein,get on(){return !!on},get etat(){return on}}
})();
