const V='bourg-v102';const F=['./','index.html','Snowfall.mid','Galerie.mid','manifest.webmanifest','logo.png','logo-lettres.png','logo-neige.png','icon.png','icon-192.png','icon-512.png'];
// À chaque mise en ligne : incrémenter V. Le jeu détecte le nouveau service worker et se recharge tout seul.
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Réseau d'abord, sans passer par le cache HTTP (GitHub Pages met 10 min de cache).
// Si le réseau traîne plus de 2,5 s (ou est coupé) et qu'on a une copie locale, on la sert pour lancer le jeu vite.
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const same=new URL(q.url).origin===location.origin;
 const net=fetch(same?(q.mode==='navigate'?new Request(q.url,{cache:'no-cache',credentials:'same-origin'}):new Request(q,{cache:'no-cache'})):q).then(r=>{if(r.ok&&same){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}return r});
 const local=()=>caches.match(q,{ignoreSearch:q.mode==='navigate'});
 e.respondWith(new Promise(res=>{let done=false;const give=r=>{if(!done&&r){done=true;res(r)}};
  const t=setTimeout(()=>local().then(give),2500);
  net.then(r=>{clearTimeout(t);give(r)},()=>{clearTimeout(t);local().then(r=>r?give(r):give(Response.error()))})}))});
