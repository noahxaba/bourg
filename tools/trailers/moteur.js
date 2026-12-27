/* Ouvre le vrai jeu de Bourg dans un navigateur sans fenêtre, avec l'horloge de tournage et une partie de démonstration.
   Rien n'est écrit dans le dépôt : le navigateur est neuf à chaque fois et son stockage disparaît à la fermeture. */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const RACINE = path.join(__dirname, '..', '..');
const LANCEMENT = 'splash();requestAnimationFrame(loop);';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };

exports.ouvrir = async ({ largeur = 360, hauteur = 640, echelle = 3, depart = '2027-04-23T09:00:00', partie = null, surImage = () => {} } = {}) => {
  const erreurs = [];
  const srv = http.createServer((q, r) => {
    /* les images filmées arrivent ici, en RGBA brut */
    if (q.method === 'POST') { const L = []; q.on('data', d => L.push(d)); q.on('end', async () => { try { await surImage(q.url.slice(1), Buffer.concat(L)); } catch (e) { erreurs.push(String(e)); } r.end('ok'); }); return; }
    let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
    const f = path.join(RACINE, p);
    if (!f.startsWith(RACINE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    let b = fs.readFileSync(f);
    if (p === '/index.html') {
      /* le jeu vit dans une fonction fermée : la porte de service n'est ajoutée qu'à la copie servie ici, jamais au fichier du jeu */
      const s = b.toString(), i = s.lastIndexOf(LANCEMENT); if (i < 0) throw new Error('Lancement du jeu introuvable dans index.html');
      b = s.slice(0, i) + 'window.__J=s=>eval(s);' + s.slice(i);
      for (const k of ['decoNow', 'grdNow']) { if (!b.includes(`const ${k}=`)) throw new Error(k + ' introuvable dans index.html'); b = b.replace(`const ${k}=`, `let ${k}=`); };
    }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(b);
  });
  await new Promise(r => srv.listen(0, r));
  const nav = await chromium.launch();
  const ctx = await nav.newContext({ viewport: { width: largeur, height: hauteur }, deviceScaleFactor: echelle, hasTouch: true, isMobile: true, locale: 'fr-FR', timezoneId: 'Europe/Paris', reducedMotion: 'no-preference', serviceWorkers: 'block' });
  const page = await ctx.newPage();
  page.on('pageerror', e => erreurs.push(String(e.stack || e)));
  page.on('console', m => { if (m.type() === 'error') erreurs.push(m.text()); });
  await page.addInitScript(`window.__DEPART=${JSON.stringify(depart)};try{localStorage.setItem('bourg-inst','1');${partie ? `localStorage.setItem('bourg2d-v1',${JSON.stringify(JSON.stringify(partie))})` : ''}}catch(e){}`);
  await page.addInitScript({ path: path.join(__dirname, 'horloge.js') });
  await page.goto(`http://localhost:${srv.address().port}/?normal`);
  await page.evaluate(() => document.fonts.ready.then(() => 0));
  /* J(f, a) : exécute f(a) à l'intérieur du jeu, avec accès à S, P, cam, draw… */
  const J = (f, a) => page.evaluate(([s, a]) => __J(s)(a), [`(${typeof f === 'string' ? `()=>(${f})` : f})`, a]);
  /* laisse le jeu démarrer : le temps avance par petits pas, avec de vraies pauses pour les images à décoder */
  const attends = async (cond, max = 400) => { for (let i = 0; i < max; i++) { if (await J(cond)) return; await J(async () => { __H.avance(50); await __H.souffle(5); }); } throw new Error('Le jeu ne répond pas : ' + cond + '\n' + erreurs.join('\n')); };
  await attends('typeof S!=="undefined"&&!!S&&!!P&&(mode==="title"||mode==="play")');
  return { page, J, erreurs, attends, fermer: async () => { await nav.close(); srv.close(); } };
};
