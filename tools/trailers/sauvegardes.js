/* Fabrique les parties de démonstration avec le vrai jeu et les écrit dans tools/trailers/sauvegardes/.
     node tools/trailers/sauvegardes.js [graine]
   Chaque objet, chemin, arbre et maison est soumis aux règles de pose du jeu ; la liste des refus s'affiche et arrête tout. */
const fs = require('fs'), path = require('path');
const { ouvrir } = require('./moteur');
const plan = require('./plan-du-bourg');
const GRAINE = +(process.argv[2] || 1408), ICI = path.join(__dirname, 'sauvegardes');

exports.fabrique = async (o, graine = GRAINE) => o.J(({ graine, plan }) => {
  const refus = [];
  /* une partie neuve sur l'île Chairman ; les deux premiers habitants sont deux de ceux du bourg final */
  const neuve = () => {
    const s = freshState('france');
    Object.assign(s, { seed: graine, isl: 'croissant', name: 'Noah', town: 'Bourg', intro: true, ha: [32, 30], wx: 'Soleil', since: Date.now(), dpref: { g: 1, fav: [] } });
    const ini = ['lilas', 'mozart'];
    s.hab = { v2: 1, got: { lilas: 1, mozart: 1 }, on: [...ini], ini: ini.map(k => plan.plots[k]), plot: Object.fromEntries(ini.map(k => [k, plan.plots[k]])) };
    s.vf = { ...s.vf, b: null }; s.habMig = 1; s.vr = { s: 9 }; s.tuto = 9;
    return s;
  };
  const monte = s => { S = s; P = null; TH = themeFor(S.ck, seasonOf(nowD(), S.ck)); syncClock(); buildWorld(); mode = 'play'; TFRESH = false; };
  const lire = () => { save(); return JSON.parse(localStorage.getItem(KEY)); };
  monte(neuve()); S.px = P.x = 30; S.pz = P.z = 31.2;
  const debut = lire();

  /* le bourg terminé : niveau 78 */
  const s = neuve(), H = s.hab;
  s.lv = s.lvrc = 78; s.xp = 0; s.coins = 4850000; s.stars = 640; s.bridge = s.logCut = true; s.slots = 3; s.days = 412;
  s.home = { lv: 7, pend: 0, ready: 0, wall: 6, roof: 1, floor: 6, wp: 4 };
  s.pst = PSTY.filter(p => p[2]).map(p => p[4]);
  for (const k in plan.plots) { H.got[k] = 1; if (!H.on.includes(k)) H.on.push(k); H.plot[k] = plan.plots[k]; }
  for (const h of HAB) if (!h.secret && !h.soon) H.got[h.id] = H.got[h.id] || 1;
  s.dex = {}; for (const f of FISH) if (f[0] !== 'requin') s.dex['f:' + f[0]] = { n: 9, max: f[6][1] }; for (const b of BUGS) s.dex['b:' + b[0]] = { n: 7, max: 0 };
  s.inv = { canne4: 1, hache4: 1, pelle4: 1, bois: 240, pierre: 180 };
  s.vf = { ...s.vf, b: null, got: Object.fromEntries(FRT.map(f => [f, 1])) };
  s.paths = {}; s.cut = [];
  /* 1er passage : la nature telle qu'elle est ; on coupe les arbres gênants (hache). Les rochers et buissons gênants sont dégagés comme le ferait un joueur :
     installer la maison d'un habitant dessus les retire (addHabHouse), puis on la déplace */
  const cases = new Map();
  for (const [k] of plan.chemins) cases.set(k, 'chemin');
  for (const d of plan.decos) { const [w, h] = decoFootOf(d.k, d.r, d.x); for (let z = d.z; z < d.z + h; z++) for (let x = d.x; x < d.x + w; x++) cases.set(x + ',' + z, d.k); }
  for (const k in plan.plots) { const [x, z] = plan.plots[k]; for (let b = 0; b < 3; b++) for (let a = 0; a < 2; a++) cases.set((x + a) + ',' + (z + b), 'maison'); }
  for (const a of plan.arbres) cases.set(a.x + ',' + a.z, 'arbre');
  monte(s); const nature = [];
  for (const [x, z] of plan.couper) { const ob = occ[ix(x, z)]; if (ob && ob.kind === 'tree') s.cut.push(ob.key); }
  for (const [k, q] of cases) { const [x, z] = k.split(',').map(Number), ob = occ[ix(x, z)]; if (ob && ob.kind === 'tree') s.cut.push(k); else if (ob && (ob.kind === 'rock' || ob.kind === 'bush') && q !== 'maison') nature.push([ob.kind, q, x, z]); }
  /* 2e passage : les chemins, puis chaque objet avec les règles du mode Modification */
  const deblaie = () => { for (const [k] of cases) { const [x, z] = k.split(',').map(Number), ob = occ[ix(x, z)]; if (ob && (ob.kind === 'rock' || ob.kind === 'bush')) { objs.delete(ob.key); occ[ix(x, z)] = null; } } };
  s.dc = []; monte(s); deblaie(); P.x = 30; P.z = 31.2;
  for (const [k, c] of plan.chemins) { const [x, z] = k.split(',').map(Number); const e = pathCan(x, z); if (e) { if (c) refus.push(['chemin', x, z, e]); } else s.paths[k] = c; }
  const occup = new Map();
  for (const a of plan.arbres) { const g = gnd0[ix(a.x, a.z)]; if (g !== GR || occ[ix(a.x, a.z)] && ['bld', 'rock', 'bush'].includes(occ[ix(a.x, a.z)].kind)) refus.push(['arbre', a.x, a.z]); else occup.set(a.x + ',' + a.z, 'arbre'); }
  s.dc = []; s.plant = plan.arbres.map(a => ({ x: a.x, z: a.z, a: a.a, f: a.f, d: S.day - 30, g: 3 }));
  monte(s); deblaie(); P.x = 30; P.z = 31.2;
  for (const d of plan.decos) {
    const [w, h] = decoFootOf(d.k, d.r, d.x); let e = null;
    for (let z = d.z; z < d.z + h && !e; z++) for (let x = d.x; x < d.x + w && !e; x++) { e = edCell(d.k, x, z); if (e) e += ` (${x},${z}${occ[ix(x, z)] ? ' ' + (occ[ix(x, z)].k || occ[ix(x, z)].type || occ[ix(x, z)].kind) : ''})`; }
    if (e) { refus.push([d.k, d.x, d.z, e]); continue; }
    const q = { ...d, id: 1000 + decos.length }; edOcc(q, 1); decos.push(q); placeDeco(q);
  }
  for (const id of H.on) { const [x, z] = H.plot[id], e = habPlotOk(x, z, id); if (e) refus.push([id, x, z, e]); }
  for (const v of vils) { v.met = true; v.fp = v.id === 'h_cleopatre' ? 895 : 640; v.talk = 60; }
  /* collection avancée */
  cos(); S.cos.own = COS.filter(c => !c.secret && !c.off && !/cosmos|noel|viking|sakura|opale/.test(c.id)).map(c => c.id);
  PS(); for (const p of PETS) if (!p.secret && !p.ev && !p.fi) S.pets.got[p.id] = 1;
  S.stats = { ...S.stats, poisson: 412, deco: 520, dex: 47 };
  P.x = 30; P.z = 31.2; S.min = 720;
  const bourg = lire();
  return { debut, bourg, refus, nature: nature.map(n => n.join(' ')), rang: RANKS[rankI()][0], note: noteBourg().n, objets: decos.length };
}, { graine, plan: { couper: plan.couper, chemins: [...plan.chemins], decos: plan.decos, arbres: plan.arbres, plots: plan.plots } });

if (require.main === module) (async () => {
  const o = await ouvrir({ echelle: 1 }), r = await exports.fabrique(o);
  await o.fermer();
  for (const x of r.refus) console.log('REFUS', x.join(' '));
  console.log(`graine ${GRAINE} · ${r.objets} objets · rang ${r.rang} · note ${r.note} · refus ${r.refus.length} · rochers ou buissons gênants ${r.nature.length}`, o.erreurs);
  if (process.argv[3] === 'essai') return;
  if (r.refus.length) process.exit(1);
  fs.mkdirSync(ICI, { recursive: true });
  for (const k of ['debut', 'bourg']) fs.writeFileSync(path.join(ICI, k + '.json'), JSON.stringify(r[k], null, 1) + '\n');
})().catch(e => { console.error(e); process.exit(1); });
