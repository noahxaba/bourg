/* Teaser 1 — « Tout commence par une tente. » 16 secondes, 120 battements par minute : un temps = 0,5 s, une mesure = 2 s.
   Chaque plan : `prepare` monte la scène, `image` avance d'une image, `texte` dessine les titres à part (la version sans texte ne les a pas). */
exports.depart = '2027-04-23T09:00:00';
const FRAPPES = [2, 2.5, 3, 3.5, 3.875, 4.25, 4.5];/* cabane, chaumière, maisonnette, colombages, grande maison, demeure, manoir */
exports.FRAPPES = FRAPPES;
exports.plans = {
  /* ------------------------------------------------ 0 à 5 s : la tente, puis les sept maisons ------------------------------------------------ */
  tente: {
    debut: 0, fin: 5, parties: ['debut'], donnees: { frappes: FRAPPES },
    prepare: ({ debut, frappes }) => {
      F.monte(debut); S.wx = 'Pétales'; F.frappes = frappes; F.niv = 0; F.heure(7.7);
      F.fenetre(960 - 170, 604 - 230, 340, 460);
      P.x = 31; P.z = 33.4; P.dir = 'up'; P.face = Math.PI; P.mv = false;
      const a = heroSet(ARTI_LOOK, null); artiS = a;
      /* le facteur Cheval, celui qui bâtit vraiment les maisons dans le jeu */
      F.maison = l => { const o = homeObj(); if (o) { objs.delete(o.key); for (let i = 0; i < occ.length; i++) if (occ[i] === o) occ[i] = null; } H().lv = l; if (l === 7) { H().wall = 6; H().roof = 1; } addHome(); mboxPut(); };
      F.chauffe(60);
    },
    image: ({ t, dt }) => {
      const n = F.frappes.filter(f => t >= f - 1e-6).length;
      /* le joueur remonte l'allée, regarde sa tente, se retourne */
      if (t < .75) { P.mv = true; P.dir = 'up'; P.z = 33.4 - 2.1 * F.sort(t / .75) ; P.ph += dt * 13 * (1.1 - t); }
      else { P.mv = false; const r = F.ease((t - 4.05) / .42); P.z = 31.3 + .85 * r; P.x = 31 - r;/* il s'écarte du perron juste avant le manoir */ P.dir = t < 1.2 ? 'up' : 'down'; P.face = t < 1.2 ? Math.PI : 0; }
      if (F.i !== 1 && t >= 1.5) { F.i = 1; P.joyT = .5; }
      if (n && !cine) cine = { t: 0, lv: 0, a: { x: 27.1, z: 30.9, face: 2.3, mv: 0, ph: 0, act: 0, joy: 0 }, q: [], st: 0, s: 0, fx: [], bub: null, flash: 0, shine: -1 };
      if (n > F.niv) {
        F.niv = n; F.maison(n); const [x, z, w, d] = homeFoot(), fin = n === 7;
        for (let i = 0; i < (fin ? 40 : 22); i++) dust.push({ x: x - .3 + Math.random() * (w + .6), z: z + d * .5 + Math.random() * d * .7, t: -Math.random() * .06, dx: Math.random() - .5 });
        for (let i = 0; i < (fin ? 44 : 14); i++) cineSpark(x + Math.random() * w, .6 + Math.random() * (1 + n * .35), z + d * .8, 1, ['#fff8dc', '#ffe27a', '#ffffff', '#ff9ab8']);
        cine.flash = fin ? .6 : .2; cine.shine = fin ? 0 : -1; F.coup = t; if (n % 2 || fin) P.joyT = .5; cine.a.act = .42;
      }
      if (cine) {
        const a = cine.a, large = homeFoot()[0]; a.x = large - .75; a.act = F.niv < 7 ? (a.act <= 0 ? .42 : a.act - dt * 1.6) : 0; if (F.niv === 7) { if (!F.j) { F.j = 1; a.joy = .9; } a.joy = Math.max(0, a.joy - dt); a.face = 0; }
        if (cine.shine >= 0) cine.shine = Math.min(.49, cine.shine + dt);
      }
      F.heure(7.7 + Math.max(0, t - 2) * 2.1);
      F.pas(dt);
      const c = F.coup === undefined ? 9 : t - F.coup, g = F.entre(6, 5, F.ease((t - 3.5) / .5)), e = g + (F.niv === 7 ? .5 : .28) * Math.exp(-c * 11) * (c < .5 ? 1 : 0), E = Math.abs(e - Math.round(e)) < .012 ? Math.round(e) : e;
      F.cadre(F.entre(988, 960, F.ease((t - 2) / 2.5)), F.entre(606, 596, F.ease((t - 3) / 1.5)) + Math.sin(c * 60) * Math.exp(-c * 14) * 3 * (c < .4 ? 1 : 0), E);
    },
    texte: ({ t }) => { if (t < .15 || t > 1.98) return; const k = (t - .15) / .3; F.titre(['Tout commence', 'par une tente.'], 430, 128, Math.min(1, k * 1.6) * Math.min(1, (1.98 - t) / .12), 40 * (1 - F.sort(k))); },
  },

  /* ------------------------------------------------ 5 à 8 s : les chemins, la place, le jardin japonais ------------------------------------------------ */
  jardins: {
    debut: 5, fin: 8, parties: ['bourg'],
    prepare: ({ bourg }) => {
      F.monte(bourg); S.wx = 'Pétales'; F.heure(14); F.fenetre(700, 40, 960, 1280);
      F.sols = [];
      const quand = (x, z, q) => {
        const dm = Math.hypot(x - 30, z - 30) , d2 = Math.hypot((x - 30) * .8, z - 38);
        if (z > 45.9) return 1.15 + Math.abs(x - 30) * .03;
        if (z >= 33.5 && x > 36.5) return 2.0 + (x - 37) * .06;
        if (z >= 33 || x > 28.5 && x < 30.6 && z >= 30) return z < 33 ? .1 + (z - 30) * .06 : .3 + (z - 33) * .055 + Math.abs(x - 30) * .035;
        if (x > 31.5) return 1.05 + (z > 30.5 ? (x - 31) * .05 : .22 + (30 - z) * .036 + Math.abs(x - 37.5) * .025);
        return .5 + dm * .05;
      };
      for (const k in S.paths) { const c = S.paths[k],  [x, z] = k.split(',').map(Number), i = ix(x, z); if (gnd0[i] === c) continue; F.sols.push([quand(x, z), x, z, c]); gnd[i] = gnd0[i]; }
      paintGround(); F.sols.sort((a, b) => a[0] - b[0]);
      const pas = v => Math.round(v * 16) / 16;/* sur les doubles croches */
      const L = [...decos, ...[...objs.values()].filter(o => o.kind === 'tree' && o.pd !== undefined || o.hid)];
      for (const d of L) { const [w, h] = d.kind === 'deco' || d.k ? decoFootOf(d.k, d.r || 0, d.x) : [d.w || 1, d.d || 1]; let q = quand(d.x + w / 2, d.z + h / 2) + .14 + (w > 2 ? .12 : 0) + vegR(d.x, d.z, 5) * .12; F.quand.set(d, Math.min(2.75, pas(q))); if (!d.k) { d._s = d.s; d.s = null; } }
      F.libres = L.filter(d => !d.k); F.seul = null; pet = null; P.x = 30; P.z = 32.15; P.dir = 'down'; P.face = 0; P.joyT = 0;
      F.pousse = new Set(); F.t = -1; F.chauffe(30);
    },
    image: ({ t, dt }) => {
      F.t = t;
      while (F.sols.length && F.sols[0][0] <= t) { const [, x, z, c] = F.sols.shift(); gnd[ix(x, z)] = c; repaintTile(x, z); }
      for (const [d, q] of F.quand) if (t >= q && !F.pousse.has(d)) { F.pousse.add(d); const [w, h] = d.k ? decoFootOf(d.k, d.r || 0, d.x) : [d.w || 1, d.d || 1]; for (let i = 0; i < 3 + w * 2; i++) dust.push({ x: d.x + Math.random() * w, z: d.z + h - .1, t: -Math.random() * .05, dx: Math.random() - .5 }); }
      for (const d of F.libres) if (t >= F.quand.get(d)) d.s = F.pop(d, d._s);
      F.heure(14 + t * 1.2);
      if (t < 1.1) { P.dir = 'down'; } else P.dir = 'right';
      F.pas(dt);
      /* du manoir à la place, puis vers le jardin : la caméra ne s'arrête jamais */
      const a = F.ease(t / 1.25), b = F.ease((t - 1.05) / 1.85);
      F.cadre(F.entre(F.entre(960, 960, a), 1290, b), F.entre(F.entre(596, 760, a), 520, b), t < 1.2 ? F.entre(5, 3, F.ease(t / 1.2)) : 3);
    },
  },

  /* ------------------------------------------------ 8 à 9 s : le grand requin blanc ------------------------------------------------ */
  requin: {
    debut: 8, fin: 9, parties: ['bourg'],
    prepare: ({ bourg }) => {
      F.monte(bourg); S.wx = 'Soleil'; F.heure(17.2); F.seul = null; pet = null;
      let o = null, b = 1e9; for (const q of objs.values()) if (q.kind === 'fish' && q.z > 46) { const d = Math.hypot(q.x - 31, q.z - 51); if (d < b) { b = d; o = q; } }
      F.o = o; delete S.cd[o.key]; o.pre = { s: FISH.find(f => f[0] === 'requin'), size: 520 };
      /* la case de sable la plus proche, au bord de l'eau */
      let p = null, m = 1e9; for (let z = o.z - 4; z <= o.z + 1; z++) for (let x = o.x - 3; x <= o.x + 3; x++) { if (solidAt(x, z)) continue; const d = Math.hypot(x - o.x, (z - o.z) * 1.1); if (d < m) { m = d; p = [x, z]; } }
      P.x = p[0] + .5; P.z = p[1] + .55; S.fst = 6; F.ici = [o.x, o.z, p[0], p[1]];
      F.fenetre(P.x * 32 - 160, P.z * 21 - 240, 320, 460);
      startFish(o); fsh.ph = 'wait'; fsh.wait = 9; for (let i = 0; i < 30; i++) { fishTick(1 / 60); F.pas(1 / 60); fsh.t = .5; }
      fsh.ph = 'bite'; fsh.t = 0; fsh.dip = 1;
    },
    image: ({ t, dt, i }) => {
      if (i === 9) { fishTap(); F.coup = t; }
      if (fsh) { fsh.perfect = false; S.fst = 0; }/* sans la petite ligne « PARFAIT ! », illisible sur les planches */
      if (fsh) fishTick(dt * (fsh.ph === 'got' && fsh.t < .45 ? 1.3 : 1)); F.pas(dt);
      const c = t - .5, z = c > 0 ? .35 * Math.exp(-c * 9) : 0, e = 6 + z;
      F.cadre(P.x * 32, P.z * 21 - 42 + (t < .5 ? 26 * (1 - F.ease(t / .5)) : 0), e < 6.01 ? 6 : e);
    },
  },

  /* ------------------------------------------------ 9 à 10 s : l'achat de la grande roue, 25 000 pièces ------------------------------------------------ */
  achat: {
    debut: 9, fin: 9.5, parties: ['bourg'], ecran: 1,
    prepare: ({ bourg }) => {
      F.monte(bourg); F.heure(17.2); S.coins = 4875000; F.fenetre(780, 420, 360, 640);
      $('hud').hidden = false; sync(); F.hud(); bricSel = 'grande_roue'; openSheet('bric'); for (let i = 0; i < 50; i++) { __H.avance(1000 / 60); F.pas(1 / 60); F.hud(); }
      const b = [...$('sbody').querySelectorAll('button')].find(b => /Acheter/.test(b.textContent)); b.scrollIntoView({ block: 'end' });
    },
    image: ({ dt, i }) => {
      const b = [...$('sbody').querySelectorAll('button')].find(b => /Acheter/.test(b.textContent));
      if (i === 5 && b) { F.b = b; b.style.transform = 'translateY(3px) scale(.96)'; b.style.filter = 'brightness(1.12)'; }
      if (i === 9) { S.coins -= 25000; }
      if (i === 13 && F.b) { F.b.style.transform = ''; F.b.style.filter = ''; }
      __H.avance(dt * 1000); F.pas(0); F.hud();
    },
  },
  roue: {
    debut: 9.5, fin: 10, parties: ['bourg'],
    prepare: ({ bourg }) => {
      F.monte(bourg); S.wx = 'Soleil'; F.heure(17.4); F.seul = null; pet = null; F.fenetre(21.5 * 32 - 200, 14 * 21 - 330, 400, 640);
      const d = decos.find(d => d.k === 'grande_roue'); F.quand.set(d, 0); F.t = -1; P.x = 21.5; P.z = 20.6; P.dir = 'up'; P.face = Math.PI; F.d = d; F.chauffe(30);
    },
    image: ({ t, dt, i }) => {
      F.t = t; if (!i) { for (let k = 0; k < 34; k++) dust.push({ x: F.d.x + Math.random() * 5, z: F.d.z + 2 + Math.random() * 1.2, t: -Math.random() * .08, dx: Math.random() - .5 }); feteQ.push({ who: { x: 21.5, z: 18.6 }, big: 1, cols: ['#ffd36b', '#ff9ab8', '#9ad8ff', '#fff4d6'] }); P.joyT = .6; }
      F.pas(dt); const e = 4 + .3 * Math.exp(-t * 11); F.cadre(21.5 * 32, 14.4 * 21, e < 4.01 ? 4 : e);
    },
  },

  /* ------------------------------------------------ 10 à 11 s : l'amitié monte ------------------------------------------------ */
  amitie: {
    debut: 10, fin: 11, parties: ['bourg'], ecran: 1,
    prepare: ({ bourg }) => {
      F.monte(bourg); S.wx = 'Soleil'; F.heure(18); pet = null; F.seul = null;
      const v = F.v = vils.find(v => v.id === 'h_cleopatre'); F.seul = v; v.gal = false; v.x = 29.05; v.z = 40.7; v.face = Math.PI / 2; v.wait = 99; P.x = 30.45; P.z = 40.7; P.dir = 'left'; P.face = -Math.PI / 2;
      F.fenetre(940 - 90, 40.2 * 21 - 130, 180, 320); $('hud').hidden = true; S.inv.lys = 1; $('app').insertAdjacentHTML('beforeend', '<style>#hud,#bar,#side,#lgrid,#nook,#clkw,#zone,#ctx,#wish{display:none!important}</style>'); F.chauffe(20);
      say(v, 'Oh, j’aime beaucoup ça. Merci !'); giftPortrait(); D.shown = 99; for (let i = 0; i < 30; i++) { __H.avance(1000 / 60); F.dlg(1 / 60); F.pas(1 / 60); }
    },
    image: ({ dt, i }) => {
      if (i === 15) { friend(F.v, 12); anReact(F.v, 'adore', null); P.joyT = .9; D.on = false; say(F.v, 'Oh, j’aime beaucoup ça. Merci !'); giftPortrait(); D.shown = 99; celebrate(F.v, ['#ff9ab8', '#fff4d6', '#ffd36b'], 1); }
      __H.avance(dt * 1000); F.dlg(dt); F.pas(dt);
    },
  },

  /* ------------------------------------------------ 11 à 16 s : le bourg entier au soleil couchant, puis le logo ------------------------------------------------ */
  large: {
    debut: 11, fin: 16, parties: ['bourg'],
    prepare: async ({ bourg }) => {
      F.monte(bourg); S.wx = 'Soleil'; F.heure(18.4); F.fenetre(420, 0, 1080, 1920);
      P.x = 30; P.z = 31.4; P.dir = 'down'; P.face = 0; F.chauffe(150, 1); F.lg = new Image(); F.lg.src = 'logo-lettres.png'; await F.lg.decode();
    },
    image: ({ t, dt }) => {
      F.heure(18.4 + F.ease(t / 3.3) * 1.9); P.idleT = 1; F.pas(dt, 1); P.x = 30; P.z = 31.4; P.dir = 'down';
      if (t > 2.98 && !F.f) { F.f = 1; P.joyT = .9; }
      const k = F.ease(t / 2.85), e = Math.exp(F.entre(Math.log(5), 0, k)); F.cadre(960, F.entre(596, 960, 1 - (e - 1) / 4), e < 1.004 ? 1 : e);
    },
    /* le logo fait partie des deux versions */
    apres: ({ t }) => {
      if (t < 3) return; const u = t - 3, k = u < .16 ? .4 + .75 * F.sort(u / .16) : 1 + .15 * Math.exp(-(u - .16) * 9) * Math.cos((u - .16) * 22);
      const v = F.so.createLinearGradient(0, 0, 0, F.H); v.addColorStop(0, `rgba(58,44,92,0)`); v.addColorStop(1, `rgba(58,44,92,${.42 * Math.min(1, u * 4)})`); F.so.fillStyle = v; F.so.fillRect(0, 0, F.L, F.H);
      const W = Math.round(944 * k), h = Math.round(400 * k); F.so.imageSmoothingEnabled = false; F.so.drawImage(F.lg, Math.round(540 - W / 2), Math.round(1290 - h / 2), W, h);
      if (u < .12) { F.so.fillStyle = `rgba(255,246,226,${.5 * (1 - u / .12)})`; F.so.fillRect(0, 0, F.L, F.H); }
    },
    texte: ({ t }) => { if (t < 3.5) return; const k = (t - 3.5) / .3; F.titre(['Jusqu’où iras-tu ?'], 1570, 112, Math.min(1, k * 1.6), 36 * (1 - F.sort(k))); },
  },
};
