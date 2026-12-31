const V='bourg-v308';const F=['./','dialogues.js','index.html','Snowfall.mid','Galerie.mid','souvenirs.js','relations.js','quotidien.js','secrets.js','lettres.js','tente.js','iles.js','titre.js','vivant.js','joies.js','gestes.js','rencontre.js','reve.js','reve/debut.jpg','reve/film.jpg','reve/pas-1.jpg','reve/pas-2.jpg','reve/pas-3.jpg','reve/pas-4.jpg','reve/pas-5.jpg','reve/pas-6.jpg','reve/pas-7.jpg','reve/pas-8.jpg','reve/pas-9.jpg','reve/pas-10.jpg','manifest.webmanifest','logo.png','logo-lettres.png','logo-neige.png','icon.png','icon-192.png','icon-512.png','polices/tiny5.woff2','polices/tiny5-ext.woff2','polices/pixelify-sans.woff2','polices/signes.woff2','habillage.css'];
const files=new Set(F.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(V);
 await cache.addAll(F.map(path=>new Request(path,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // Le stockage peut être partagé avec d’autres applications du même domaine.
 const index=new URL('index.html',self.registration.scope).href;
 for(const name of await caches.keys()){
  if(name===V||!/^bourg-v\d+$/.test(name))continue;
  try{const old=await caches.open(name);if(await old.match(index))await caches.delete(name)}catch{}
 }
 await self.clients.claim()
})()));
// La copie installée reste cohérente. Aucune réponse d’erreur ne peut la remplacer.
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!=='GET')return;
 const url=new URL(q.url);url.search='';url.hash='';
 if(!files.has(url.href))return;
 const page=q.mode==='navigate';
 const local=()=>caches.open(V).then(c=>c.match(url.href)).catch(()=>null);
 const net=()=>fetch(page?new Request(q.url,{cache:'no-cache',credentials:'same-origin'}):new Request(q,{cache:'no-cache'}))
  // On attend le fichier entier : une connexion coupée en route ne doit jamais donner une page à moitié chargée.
  .then(async r=>r.ok?new Response(await r.blob(),{status:r.status,headers:{'content-type':r.headers.get('content-type')||''}}):r).catch(()=>null);
 // Polices, images et musiques : la copie installée, tout de suite (une nouvelle version remplace tout le cache).
 if(!page){e.respondWith(local().then(async r=>r||await net()||Response.error()));return}
 // La page : la plus récente si le réseau répond vite, sinon la copie installée.
 e.respondWith(new Promise(resolve=>{
  let done=false;
  const give=r=>{if(!done&&r){done=true;resolve(r)}};
  const timer=setTimeout(()=>local().then(give),900);
  net().then(async r=>{
   clearTimeout(timer);
   if(done)return;
   if(r&&r.ok)return give(r);
   give(await local()||r||Response.error())
  })
 }))
});
