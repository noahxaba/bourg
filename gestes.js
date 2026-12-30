/* ================= GESTES : les petits mouvements de l'interface =================
 Une page se pose, une fiche sort de sa carte, un onglet glisse du bon côté : chaque mouvement dit d'où l'on vient.
  - page        : l'enseigne se balance une fois sur sa planche ;
  - onglets     : l'onglet touché remonte, le contenu arrive du côté où il se trouve, le reste ne bouge pas ;
  - fiche       : l'image grandit depuis la carte touchée, et y retourne ;
  - choix       : la carte choisie et son grand aperçu font un petit saut ;
  - récompenses : quelques pièces vont du bouton au reçu, les cartes se rangent, « Reçu » tombe comme un tampon ;
  - messages    : ils montent d'un cran, un refus fait non de la tête ;
  - fenêtres    : elles s'effacent au lieu de disparaître d'un coup.
 Règles : 140 à 240 ms (420 pour le trajet d'une pièce), jamais en boucle, rien n'attend la fin d'un geste, et l'appui suivant ne le subit pas.
 Seulement transform, translate et opacity. Ici ni texte, ni règle du jeu, ni sauvegarde.
 Appelé par index.html (openSheet, toast, claimDo, lvClose, dayClose), jamais avec la réduction des animations. Sans ce fichier, le jeu marche pareil. */
window.GESTES=(()=>{
const $=i=>document.getElementById(i),OUT='cubic-bezier(.2,.8,.3,1)',POSE='cubic-bezier(.2,1.35,.45,1)';
const calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const bouge=(el,k,ms,o)=>el&&el.animate?el.animate(k,{duration:ms,easing:OUT,fill:'backwards',...o}):null;
const NAV='.booknav,.lkcats,.accat,.cnav,.seg,.sers,#tabs';
const mot=e=>(e.textContent||'').replace(/[\d\s/✓]+/g,'');
const onglet=n=>[...n.children].findIndex(b=>b.classList.contains('on'));
const navs=()=>[...$('sheet').querySelectorAll(NAV)].filter(n=>n.id!=='tabs'||n.querySelector('button.on')).map(n=>({n,k:n.className+[...n.children].map(mot).join('|'),i:onglet(n)}));
/* la fiche ouverte : son image et le nom de l'objet */
const fiche=()=>{const B=$('sbody'),d=B.querySelector('.sdet'),h=d?null:B.querySelector('.achh');if(d)return{el:d,img:d,nom:B.querySelector('.sdt b')?.textContent};return h?{el:h,img:h.querySelector('canvas'),nom:null}:null};
const vu=r=>{const b=$('sbody').getBoundingClientRect();return r.width>0&&r.bottom>b.top+8&&r.top<b.bottom-8};
/* de là à ici : a = rectangle de départ, el = l'élément déjà à sa place */
function depuis(el,a,ms,max=9){const b=el.getBoundingClientRect();if(!b.width||!a)return;const s=Math.min(max,a.width/b.width);
 return bouge(el,[{transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${s})`,zIndex:5},{transform:'none',zIndex:5}],ms)}
/* ce qui suit un élément dans la page, jusqu'au bas de l'écran */
function suite(el){const B=$('sbody'),L=[];let n=el;while(n&&n.parentNode!==B)n=n.parentNode;const bas=B.getBoundingClientRect().bottom;for(n=n?n.nextElementSibling:B.firstElementChild;n&&L.length<14;n=n.nextElementSibling){const r=n.getBoundingClientRect();if(r.top>bas)break;L.push(n)}return L}

let carte=null,pas=0,choix=null;/* dernière carte touchée, sens de la dernière flèche, choix en cours */
$('sbody').addEventListener('click',e=>{
 const t=e.target,c=t.closest('.scard,.ach'),f=t.closest('.shopBrowse button:not(.sback)');
 pas=f?(f===f.parentNode.lastElementChild?1:-1):0;
 if(c&&!t.closest('.clm')){const i=c.querySelector('canvas');carte={i:[...$('sbody').querySelectorAll('.scard,.ach')].indexOf(c),r:(i||c).getBoundingClientRect(),t:performance.now()}}
 const k=t.closest('.lkcard:not(.sel,.more)'),eq=t.closest('.lkeq');
 if((k||eq)&&!calme()&&!choix)choix=requestAnimationFrame(()=>{choix=null;if($('sheet').hidden)return;const B=$('sbody'),s=B.querySelector('.lkcard.sel'),h=B.querySelector('.lkhero canvas');
  if(k&&!s)return;
  if(k)bouge(s,[{scale:.94},{scale:1.04,offset:.5},{scale:1}],190);
  bouge(h,[{translate:'0 3px'},{translate:'0 -4px',offset:.45},{translate:'0 0'}],200);
  if(eq)bouge(B.querySelector('.lkeq'),[{scale:.94},{scale:1}],170,{easing:POSE})})
},true);

/* avant et après chaque ouverture ou changement de page */
function avant(was){return was?{was,navs:navs(),f:(f=>f&&{nom:f.nom,r:f.img&&f.img.getBoundingClientRect()})(fiche())}:{was:null}}
/* rend true si le mouvement est fait ; sinon la page garde son fondu simple */
function apres(a){
 const B=$('sbody'),T=$('tabs'),dir=pas;pas=0;
 if(!a.was){/* ouverture : le bas de la page monte (CSS), l'enseigne finit de se balancer */
  T.querySelectorAll('.ens,h2,button:not(.x)').forEach(e=>{e.style.transformOrigin='50% -10px';bouge(e,[{transform:'translateY(-5px) rotate(-2.2deg)'},{transform:'translateY(1px) rotate(1.2deg)',offset:.55},{transform:'none'}],240,{delay:50})});return true}
 const f=fiche();
 if(f&&!a.f){/* la carte devient la fiche */
  const c=carte&&performance.now()-carte.t<500?carte:null;if(!c||!f.img)return false;
  if(f.img!==f.el)bouge(f.el,[{clipPath:'none'},{clipPath:'none'}],210);/* la médaille part de plus bas que son cadre */
  depuis(f.img,c.r,210);suite(f.el).forEach(e=>bouge(e,[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],170,{delay:50}));return true}
 if(f&&a.f){if(!dir||f.nom===a.f.nom)return a.f.nom===f.nom;/* article suivant ou précédent */
  [f.img,...suite(f.el)].forEach(e=>bouge(e,[{opacity:.3,transform:`translateX(${22*dir}px)`},{opacity:1,transform:'none'}],170));return true}
 if(a.f){/* la fiche retourne dans sa carte */
  const L=[...B.querySelectorAll('.scard,.ach')],c=a.f.nom?L.find(x=>x.querySelector('.snm b')?.textContent===a.f.nom):carte&&L[carte.i];carte=null;
  if(!c||!a.f.r||!vu(c.getBoundingClientRect()))return false;
  depuis(c,a.f.r,200,1.7);return true}
 const N=navs();for(const q of N){const o=a.navs.find(x=>x.k===q.k);if(!o||o.i===q.i||o.i<0||q.i<0)continue;const d=q.i>o.i?1:-1;
  bouge(q.n.children[q.i],[{translate:'0 3px'},{translate:'0 -2px',offset:.55},{translate:'0 0'}],180);
  (q.n.id==='tabs'?suite(null):suite(q.n)).forEach(e=>bouge(e,[{opacity:.35,transform:`translateX(${18*d}px)`},{opacity:1,transform:'none'}],170));return true}
 return false}

/* récompense réclamée : ce qu'il y avait à l'écran juste avant */
const titre=c=>c.querySelector('b')?.textContent;
function prise(el){const c=el.closest('.dq,.acs,.ach,.dhero'),tout=!c,L=new Map();$('sbody').querySelectorAll('.dq').forEach(d=>L.set(titre(d),{y:d.getBoundingClientRect().top,fait:d.classList.contains('done')}));return{r:el.getBoundingClientRect(),L,tout}}
function gain(a,ic,recu){
 const B=$('sbody');
 for(const d of B.querySelectorAll('.dq')){const o=a.L.get(titre(d));if(!o)continue;const r=d.getBoundingClientRect(),dy=o.y-r.top,neuf=d.classList.contains('done')&&!o.fait;
  if(Math.abs(dy)>1&&(vu(r)||vu({width:1,top:o.y,bottom:o.y+r.height})))bouge(d,[{transform:`translateY(${dy}px)`,zIndex:neuf?0:1},{transform:'none',zIndex:neuf?0:1}],220);
  if(neuf)bouge(d.querySelector('.dqt i'),[{opacity:0,transform:'scale(1.7) rotate(-9deg)'},{opacity:1,transform:'scale(.95) rotate(1deg)',offset:.7},{opacity:1,transform:'none'}],210,{delay:130,easing:'ease-in'})}
 if(!ic.length||!recu)return;const app=$('app'),z=recu.parentNode.getBoundingClientRect(),n=a.tout?5:3,x0=a.r.left+a.r.width/2,y0=a.r.top+a.r.height/2,x1=z.left+z.width/2,y1=z.top+z.height/2;
 for(let i=0;i<n;i++){const s=ic[i%ic.length],c=document.createElement('canvas');c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0);c.className='gst';const e=(i-(n-1)/2)*26,p=(x,y,k)=>`translate(-50%,-50%) translate(${x}px,${y}px) scale(${k})`;
  app.append(c);const m=bouge(c,[{transform:p(x0+e*.4,y0,.6),opacity:0,easing:'cubic-bezier(.2,.8,.5,1)'},{transform:p(x0+e,y0-26,1),opacity:1,offset:.32,easing:'cubic-bezier(.6,0,.9,.6)'},{transform:p(x1+e*.7,y1,.8),opacity:1,offset:.93},{transform:p(x1+e*.7,y1,.5),opacity:0}],420,{delay:i*35,fill:'both'}),fin=()=>c.remove();
  if(!m){fin();continue}m.onfinish=m.oncancel=fin;setTimeout(fin,900)}
 bouge(recu.parentNode,[{scale:1},{scale:1.045,offset:.4},{scale:1}],160,{delay:400})}

/* message : il monte d'un cran, ou fait non */
function message(el,non,deja){
 if(non)bouge(el,[{translate:'0 0'},{translate:'-5px 0'},{translate:'4px 0'},{translate:'-2px 0'},{translate:'0 0'}],220,{easing:'linear'});
 else bouge(el,deja?[{translate:'0 3px'},{translate:'0 0'}]:[{translate:'0 9px',opacity:0},{translate:'0 0',opacity:1}],deja?120:160)}

/* fenêtre fermée : son image s'efface pendant que le jeu a déjà repris la main */
function efface(el){if(!el||el.hidden||!el.firstChild)return;const g=el.cloneNode(false);g.removeAttribute('role');g.setAttribute('aria-hidden','true');g.classList.add('rm');g.inert=true;g.style.pointerEvents='none';const y=el.firstElementChild.scrollTop;g.append(...el.childNodes);el.after(g);g.firstElementChild.scrollTop=y;
 const m=bouge(g,[{opacity:1},{opacity:0}],150,{easing:'ease-in',fill:'both'}),c=g.querySelector('.lvc,.dad,.dgr');bouge(c,[{transform:'none'},{transform:'translateY(10px)'}],150,{easing:'ease-in'});
 const fin=()=>g.remove();if(m)m.onfinish=m.oncancel=fin;setTimeout(fin,400)}
return{avant,apres,prise,gain,message,efface}
})();
