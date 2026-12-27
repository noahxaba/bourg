/* Le plateau de tournage : fonctions exécutées à l'intérieur du jeu (elles voient S, P, cam, draw…).
   Rien ici n'existe dans le jeu publié. Tout dépend seulement du temps `t` du plan : une image donnée est toujours la même. */
module.exports = () => {
  const L = 1080, H = 1920, [sortie, so] = mk(L, H), [texte, st] = mk(L, H);
  const F = window.F = { L, H, sortie, so, texte, st, voile: 0, blanc: 0, cad: { x: 0, y: 0, e: 4 } };
  /* le jeu ne fait plus rien tout seul : ni sa boucle, ni fenêtres, ni messages, ni bulles, ni sauvegarde */
  loop = () => {}; save = () => true; syncClock = () => {}; toast = () => {}; giftShow = adShow = tutoShow = checkAch = morning = joyTick = lvTick = () => {};
  guideMark = relBubble = vieBubble = drawGauge = mboxDraw = () => {}; skyNow = () => null; loginDue = () => false; shake = () => {};
  __H.avance(3200, true);/* les réglages de taille programmés au démarrage passent maintenant, pas pendant une prise */
  resize = () => {}; titleShow = () => {}; STD.cb = null; if (STD.el) { STD.el.remove(); STD.el = null; } app.classList.remove('tmode');
  for (const k of ['title', 'load']) $(k).style.display = 'none';
  F.hud = hudDraw; hudDraw = () => {}; F.dlg = dlgTick;
  camTarget = () => [cam.x, cam.y]; relPick = () => null; vieTick = () => {}; relTick = () => {}; mystMist = () => {};
  const ease = F.ease = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
  F.sort = v => 1 - Math.pow(1 - Math.max(0, Math.min(1, v)), 3);
  F.entre = (a, b, k) => a + (b - a) * k;
  /* rebond d'apparition : 0 → un peu trop grand → 1 */
  F.rebond = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.pow(2, -9 * u) * Math.sin((u * 9 - .75) * 2.0944) * -1 * -1;

  /* ---- monter une partie ---- */
  F.monte = s => {
    S = JSON.parse(JSON.stringify(s)); P = null; TH = themeFor(S.ck, seasonOf(nowD(), S.ck)); SKC = null; buildWorld(); mode = 'play'; TFRESH = false;
    for (const o of [...objs.values()]) if (o.kind === 'brokenbridge') { objs.delete(o.key); }
    $('title').hidden = $('load').hidden = true; AIR.t = -9; LUX.t = -9; LUX.k = '';
  };
  F.heure = h => { S.min = h * 60; };
  /* fenêtre du monde rendue par le jeu, en pixels du monde (fixe pendant tout un plan : pluie, pétales et teinte restent stables) */
  F.fenetre = (x, y, w, h) => { VW = w; VH = h; if (cv.width !== w) cv.width = w; if (cv.height !== h) cv.height = h; cx.imageSmoothingEnabled = false; cam.x = F.fx = Math.round(x); cam.y = F.fy = Math.round(y); F.fw = w; F.fh = h; };
  /* laisse vivre le décor avant la première image */
  F.chauffe = (n, vie) => { for (let i = 0; i < n; i++) F.pas(1 / 30, vie, true); };
  F.pas = (dt, vie, sans) => {
    __H.avance(dt * 1000, true); const t = __H.t / 1000;
    if (vie) { const x = cam.x, y = cam.y; update(dt, t); cam.x = x; cam.y = y; ctxT = null; } else { P.joyT = Math.max(0, (P.joyT || 0) - dt); P.actT = Math.max(0, (P.actT || 0) - dt); for (let i = fly.length - 1; i >= 0; i--) if ((fly[i].t += dt) >= 1) fly.splice(i, 1); }
    for (let i = dust.length - 1; i >= 0; i--) if (!vie && (dust[i].t += dt) > .45) dust.splice(i, 1);
    if (cine) { cine.flash = Math.max(0, cine.flash - dt * 3.2); for (const f of cine.fx) { f.t += dt; f.x += f.vx * dt; f.z += f.vz * dt; f.y += f.vy * dt; f.vy -= 9 * dt; } cine.fx = cine.fx.filter(f => f.t < f.l); }
    if (cv.width !== F.fw || cv.height !== F.fh || VW !== F.fw || VH !== F.fh) F.fenetre(F.fx, F.fy, F.fw, F.fh);
    if (F.seul !== undefined) for (const v of vils) v.out = v === F.seul;/* seul en scène (null : personne) */
    cam.x = F.fx; cam.y = F.fy; draw(t, dt);
  };
  /* cadre : centre (en pixels du monde) et échelle. Échelle entière = pixels exacts ; entre deux, agrandissement net puis réduction douce, jamais de pixels de tailles inégales */
  let [gr, gg] = mk(8, 8);
  F.cadre = (x, y, e) => { F.cad = { x, y, e }; };
  F.compose = () => {
    const { x, y, e } = F.cad, w = L / e, h = H / e; let sx = x - w / 2 - F.fx, sy = y - h / 2 - F.fy;
    sx = Math.max(0, Math.min(VW - w, sx)); sy = Math.max(0, Math.min(VH - h, sy));
    const k = Math.ceil(e - 1e-6);
    if (Math.abs(e - k) < 1e-6) { so.imageSmoothingEnabled = false; const px = Math.round(sx * e), py = Math.round(sy * e); so.drawImage(cv, -px, -py, VW * e, VH * e); }
    else {
      const x0 = Math.floor(sx), y0 = Math.floor(sy), W = Math.min(VW - x0, Math.ceil(w) + 2), Q = Math.min(VH - y0, Math.ceil(h) + 2);
      if (gr.width < W * k || gr.height < Q * k) [gr, gg] = mk(Math.max(gr.width, W * k), Math.max(gr.height, Q * k));
      gg.imageSmoothingEnabled = false; gg.drawImage(cv, x0, y0, W, Q, 0, 0, W * k, Q * k);
      so.imageSmoothingEnabled = true; so.imageSmoothingQuality = 'high'; so.drawImage(gr, (sx - x0) * k, (sy - y0) * k, w * k, h * k, 0, 0, L, H);
    }
    if (F.blanc > 0) { so.fillStyle = `rgba(255,246,226,${F.blanc})`; so.fillRect(0, 0, L, H); }
    if (F.voile > 0) { so.fillStyle = `rgba(58,44,92,${F.voile})`; so.fillRect(0, 0, L, H); }
  };
  F.envoie = async (nom, c) => { const d = c.getContext('2d').getImageData(0, 0, L, H).data; await fetch('/' + nom, { method: 'POST', body: d }); };

  /* ---- apparitions : chaque objet de `F.quand` (Map objet → instant) grandit d'un coup avec un petit rebond ---- */
  F.quand = new Map(); F.t = 0;
  const pop = (d, s) => {
    const q = F.quand.get(d); if (q === undefined || !s || !s.c) return s; const u = (F.t - q) / .3; if (u >= 1) return s; if (u <= 0) return { ...VIDE };
    const k = u < .45 ? .25 + 1.0 * F.sort(u / .45) : 1 + .25 * Math.cos((u - .45) / .55 * Math.PI * 1.5) * (1 - (u - .45) / .55), kx = Math.min(1.25, 2 - k > .75 ? 2 - Math.min(k, 1.2) : 1) * Math.min(1, u * 4), w = Math.max(1, Math.round(s.w * kx)), h = Math.max(1, Math.round(s.h * k));
    const [c, g] = mk(w, h); g.drawImage(s.c, 0, 0, w, h); return { c, w, h, ax: Math.round(s.ax * kx), ay: Math.round(s.ay * k), sh: u > .4 ? s.sh : null, mask: null };
  };
  F.pop = pop;
  const VIDE = { c: mk(1, 1)[0], w: 1, h: 1, ax: 0, ay: 0, sh: null, mask: null };
  { const g0 = grdNow, d0 = decoNow; grdNow = (d, t) => pop(d, g0(d, t)); decoNow = (d, t) => grdOf(d) ? grdNow(d, t) : pop(d, d0(d, t)); }

  /* ---- titres : Tiny5, crème, contour prune et ombre plate, comme les panneaux du jeu ---- */
  F.titre = (lignes, y, taille, a = 1, dy = 0) => {
    st.save(); st.globalAlpha = a; st.textAlign = 'center'; st.textBaseline = 'middle'; st.lineJoin = 'round';
    lignes.forEach((l, i) => { const Y = y + i * taille * 1.12 + dy; st.font = `${taille}px Tiny5`; const p = taille / 8;
      st.fillStyle = st.strokeStyle = '#4a2e3a'; st.lineWidth = p * 3; st.strokeText(l, L / 2, Y + p); st.strokeText(l, L / 2, Y); st.fillStyle = '#fff6e2'; st.fillText(l, L / 2, Y); });
    st.restore();
  };
};
