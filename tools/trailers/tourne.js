/* Tourne les plans d'un teaser : une image toutes les 1/60 s, envoyée brute à ffmpeg, sans perte.
     node tools/trailers/tourne.js teaser-1 [plans séparés par des virgules] [--vue=0.5,1.2] [--dossier=/tmp/teasers]
   --vue : seulement quelques images fixes (PNG), aux instants donnés du plan, pour régler un cadrage. */
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const { ouvrir } = require('./moteur'), plateau = require('./plateau');
const args = process.argv.slice(2), opt = n => (args.find(a => a.startsWith('--' + n + '=')) || '').split('=')[1];
const [teaser, lesquels] = args.filter(a => !a.startsWith('--')), IPS = 60;
const DOSSIER = path.join(opt('dossier') || '/tmp/teasers', teaser), T = require('./' + teaser);
const sauvegarde = n => JSON.parse(fs.readFileSync(path.join(__dirname, 'sauvegardes', n + '.json')));

async function plan(nom) {
  const p = T.plans[nom], lent = p.ralenti || 1, PAS = 1 / IPS / lent/* `ralenti` : le plan est vraiment tourné plus lentement, sans image répétée */, n = Math.round((p.fin - p.debut) * IPS * lent), vues = opt('vue') && opt('vue').split(',').map(v => Math.round(v * IPS));
  const enc = {}, flux = k => enc[k] || (enc[k] = (() => {
    const f = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '1080x1920', '-r', IPS, '-i', '-', '-c:v', 'libx264rgb', '-qp', '0', '-preset', 'ultrafast', path.join(DOSSIER, `${nom}-${k}.mkv`)], { stdio: ['pipe', 'inherit', 'inherit'] });
    f.fini = new Promise(r => f.on('close', r)); return f; })());
  const surImage = async (u, b) => {
    const [k, i] = u.split('/');
    if (vues) return execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '1080x1920', '-i', '-', '-frames:v', '1', path.join(DOSSIER, `${nom}-${k}-${i}.png`)], { input: b });
    const f = flux(k); if (!f.stdin.write(b)) await new Promise(r => f.stdin.once('drain', r));
  };
  const o = await ouvrir({ largeur: 360, hauteur: 640, echelle: 3, depart: p.depart || T.depart, surImage });
  await o.J(plateau); await o.J(g => { __H.graine(g); }, 1000 + nom.length);
  await o.J(p.prepare, { ...Object.fromEntries((p.parties || []).map(k => [k, sauvegarde(k)])), ...(p.donnees || {}) });
  for (let i = 0; i < n; i++) {
    const voir = !vues || vues.includes(i); if (vues && i > Math.max(...vues)) break;
    await o.J(p.image, { t: i * PAS, dt: PAS, i });
    if (p.ecran) { if (voir) { const b = await o.page.screenshot({ type: 'png', animations: 'allow', caret: 'hide' }); await o.J(async u => { const im = new Image(); im.src = u; await im.decode(); F.so.drawImage(im, 0, 0, F.L, F.H); }, 'data:image/png;base64,' + b.toString('base64')); } }
    else if (voir) await o.J(() => F.compose());
    if (p.apres && voir) await o.J(p.apres, { t: i * PAS });
    if (!voir) continue;
    await o.J(i => F.envoie('image/' + i, F.sortie), i);
    if (p.texte) { await o.J(p.texte, { t: i * PAS }); await o.J(async i => { F.so.drawImage(F.texte, 0, 0); F.st.clearRect(0, 0, F.L, F.H); await F.envoie('texte/' + i, F.sortie); }, i); }
  }
  for (const f of Object.values(enc)) { f.stdin.end(); await f.fini; }
  if (o.erreurs.length) console.log(nom, 'erreurs', o.erreurs.slice(0, 5));
  await o.fermer(); console.log(nom, vues ? 'vues' : n + ' images');
}
(async () => {
  fs.mkdirSync(DOSSIER, { recursive: true });
  const L = lesquels ? lesquels.split(',') : Object.keys(T.plans);
  const suite = L.slice(); await Promise.all([1, 2, 3, 4].map(async () => { while (suite.length) await plan(suite.shift()); }));
})().catch(e => { console.error(e); process.exit(1); });
