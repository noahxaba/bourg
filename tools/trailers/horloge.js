/* Horloge de tournage, injectée avant le jeu : le temps, les minuteurs, les images et le hasard n'avancent que sur commande.
   Deux tournages avec les mêmes réglages donnent donc exactement les mêmes images. */
(() => {
  const VraiDate = Date, vraiTimeout = window.setTimeout.bind(window);
  let base = VraiDate.parse(window.__DEPART || '2027-04-23T09:00:00'), t = 0, n = 1, graine = 1;
  const minuteurs = new Map(), images = new Map();
  class D extends VraiDate { constructor(...a) { a.length ? super(...a) : super(base + t); } static now() { return base + t; } }
  window.Date = D;
  performance.now = () => t;
  Math.random = () => { graine = (graine + 0x6d2b79f5) | 0; let r = Math.imul(graine ^ (graine >>> 15), 1 | graine); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
  window.setTimeout = (f, d = 0, ...a) => { const i = n++; minuteurs.set(i, { f, a, at: t + Math.max(0, +d || 0) }); return i; };
  window.setInterval = (f, d = 0, ...a) => { const i = n++, e = Math.max(4, +d || 0); minuteurs.set(i, { f, a, at: t + e, e }); return i; };
  window.clearTimeout = window.clearInterval = i => { minuteurs.delete(i); };
  window.requestAnimationFrame = f => { const i = n++; images.set(i, f); return i; };
  window.cancelAnimationFrame = i => { images.delete(i); };
  const appel = (f, ...a) => { try { typeof f === 'function' ? f(...a) : (0, eval)(f); } catch (e) { console.error(e); } };
  window.__H = {
    get t() { return t; },
    graine(g) { graine = g | 0; },
    date(s) { base = VraiDate.parse(s) - t; },
    /* avance de `ms`, puis peint une image (sauf si `sans`) */
    avance(ms, sans) {
      const fin = t + ms;
      for (let k = 0; k < 2000; k++) {
        let i0 = null, m0 = null;
        for (const [i, m] of minuteurs) if (m.at <= fin && (!m0 || m.at < m0.at)) { i0 = i; m0 = m; }
        if (!m0) break;
        t = Math.max(t, m0.at);
        if (m0.e) m0.at = t + m0.e; else minuteurs.delete(i0);
        appel(m0.f, ...m0.a);
      }
      t = fin;
      if (!sans) { const L = [...images.values()]; images.clear(); for (const f of L) appel(f, t); }
      /* les animations et transitions CSS suivent la même horloge */
      for (const a of document.getAnimations()) { if (!a.__v) { a.__v = 1; a.pause(); a.currentTime = a.currentTime || 0; } else { const e = a.effect && a.effect.getComputedTiming().endTime; const c = a.currentTime + ms; if (Number.isFinite(e) && c >= e) a.finish(); else a.currentTime = c; } }
    },
    souffle: ms => new Promise(r => vraiTimeout(r, ms || 0)),
  };
})();
