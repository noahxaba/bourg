/* Planche de travail : le bourg de démonstration entier, avec une grille de repères.
     node tools/trailers/apercu.js sortie.png [graine] [heure] [sans-grille] */
const fs = require('fs'), { ouvrir } = require('./moteur'), { fabrique } = require('./sauvegardes');
(async () => {
  const [, , sortie = 'apercu.png', graine = '7', heure = '12', nu] = process.argv;
  const o = await ouvrir({ echelle: 1 }), r = await fabrique(o, +graine);
  for (const x of r.refus) console.log('REFUS', x.join(' '));
  const u = await o.J(({ heure, nu, s }) => {
    S = s; P = null; buildWorld(); mode = 'play'; syncClock = () => {}; S.min = heure * 60; S.wx = 'Soleil';
    VW = 1920; VH = 1560; cv.width = VW; cv.height = VH; camTarget = () => [0, -40]; cam.x = 0; cam.y = -40;
    for (let i = 0; i < 40; i++) draw(5 + i / 20, .05);
    if (!nu) { cx.font = '10px sans-serif'; for (let x = 0; x < 60; x += 2) { cx.fillStyle = x % 10 ? 'rgba(0,0,0,.13)' : 'rgba(180,0,0,.6)'; cx.fillRect(x * TW, 0, 1, VH); cx.fillStyle = '#800'; for (let z = 0; z < 72; z += 12) cx.fillText(x, x * TW + 2, z * TD + 50); } for (let z = 0; z < 72; z += 2) { cx.fillStyle = z % 10 ? 'rgba(0,0,0,.13)' : 'rgba(180,0,0,.6)'; cx.fillRect(0, z * TD + 40, VW, 1); cx.fillStyle = '#800'; for (let x = 0; x < 60; x += 12) cx.fillText(z, x * TW + 2, z * TD + 39); } }
    return cv.toDataURL('image/png');
  }, { heure: +heure, nu, s: r.bourg });
  fs.writeFileSync(sortie, Buffer.from(u.split(',')[1], 'base64')); console.log(r.objets, 'objets', r.refus.length, 'refus', o.erreurs); await o.fermer();
})().catch(e => { console.error(e); process.exit(1); });
