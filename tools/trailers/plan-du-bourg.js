/* Le plan du bourg de démonstration : île Chairman (croissant), le manoir au centre et la baie au sud.
   Tout est posé avec des objets, des chemins, des arbres et des maisons que le jeu propose vraiment ; `sauvegardes.js` vérifie chaque pose avec les règles du jeu.
   Repères : x de 0 à 59 vers la droite, z de 0 à 71 vers le bas. Le plan large du teaser montre x de 13 à 47. */
const TERRE = 3, SABLE = 1, PLANCHES = 13, PAVES = 14, BRIQUES = 12, HERBE = 0;
const chemins = new Map(), decos = [], arbres = [], couper = [[39, 18], [39, 19], [40, 19], [19, 27], [30, 19]];
const sol = (c, x0, z0, x1 = x0, z1 = z0) => { for (let z = Math.min(z0, z1); z <= Math.max(z0, z1); z++) for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) chemins.set(x + ',' + z, c); };
let quartier = ''; const pose = (k, x, z, r = 0) => decos.push({ k, x, z, r, q: quartier });
const lot = (k, L, r = 0) => L.forEach(([x, z, q]) => pose(k, x, z, q === undefined ? r : q));
const arbre = (L, a = 0) => L.forEach(([x, z, f]) => arbres.push({ x, z, a, f: f || 'pomme' }));

/* ---- on efface les sentiers de terre du départ ---- */
sol(HERBE, 28, 14, 28, 33); sol(HERBE, 30, 26, 30, 42); sol(HERBE, 9, 34, 48, 34);
for (let a = 0; a <= 60; a++) { const t = Math.PI * (1.06 + a / 60 * .88), x = Math.round(30 + 23.2 * Math.cos(t)), z = Math.round(70 + 29 * Math.sin(t)); sol(HERBE, x, z, x + 1, z); }

/* ---- 1. La promenade du port, en planches, le long de la baie (tracée en premier : les autres chemins passent par-dessus) ---- */
for (let a = 0; a <= 300; a++) { const t = Math.PI * (1.19 + a / 300 * .62), x = Math.round(29.5 + 23.2 * Math.cos(t) - .5), z = Math.round(70 + 24.6 * Math.sin(t)); sol(PLANCHES, x, z, x + 1, z + 1); }

/* ---- 2. La place centrale, ovale, devant le manoir ---- */
quartier = 'place';
for (let z = 32; z <= 43; z++) for (let x = 21; x <= 38; x++) { const d = Math.hypot((x + .5 - 30) / 7.6, (z + .5 - 38) / 5.1); if (d <= 1) sol(d > .82 ? BRIQUES : PAVES, x, z); }
sol(BRIQUES, 29, 30, 30, 33); sol(BRIQUES, 29, 43, 30, 45); sol(PAVES, 20, 31, 28, 31); sol(PAVES, 31, 31, 38, 31);
pose('fontaine', 29, 37); pose('kiosque', 34, 34); pose('statue', 24, 35); pose('beffroi', 21, 42);
lot('bac_fleurs', [[28, 36], [31, 36], [28, 39], [31, 39]]);
lot('reverbere', [[27, 33], [32, 33], [27, 42], [32, 42], [23, 39], [36, 39]]);
lot('banc_fer', [[26, 36], [33, 37], [26, 40], [33, 40]]);
lot('terrasse', [[25, 38], [25, 40], [34, 38], [34, 40]]);
pose('colonne', 28, 42); pose('horloge_rue', 31, 42); pose('glacier', 26, 38);
quartier = 'manoir';
lot('haie', [[26, 30], [25, 30], [33, 30], [34, 30], [26, 32], [33, 32]]);
lot('bac_fleurs', [[27, 30], [32, 30], [25, 32], [34, 32]]); lot('ch_banniere', [[28, 32], [31, 32]]); lot('pot', [[27, 28], [32, 28]]);
lot('haie', [[27, 27], [32, 27]]); pose('bassin', 24, 32 - 6 + 1); 

/* ---- 3. Le jardin japonais, autour de l'étang (nord-est) ---- */
quartier = 'japon';
sol(SABLE, 37, 23, 38, 30); sol(SABLE, 39, 23, 40, 23); sol(SABLE, 40, 20, 49, 20); sol(SABLE, 40, 21, 40, 28); sol(SABLE, 41, 28, 49, 28); sol(SABLE, 37, 20, 39, 20); sol(SABLE, 37, 21, 37, 22);
pose('j_portique', 36, 30); lot('j_shishi', [[35, 30], [40, 30]]);
pose('j_grand_sakura', 32, 18); pose('j_pagode', 37, 16); pose('j_pavillon_or', 43, 15); pose('j_chashitsu', 33, 24);
pose('j_cloche', 46, 30); pose('j_pont', 43, 28 + 1);
lot('j_toro', [[39, 19 + 2], [39, 25], [41, 27], [36, 26], [39, 29], [36, 23]]);
lot('j_sakura', [[35, 16], [48, 16], [48, 18], [42, 30], [45, 29], [41, 25], [48, 29], [36, 28], [31, 23]]);
lot('j_erable', [[41, 22], [39, 27], [44, 31], [34, 22], [48, 31]]);
lot('j_ratisse', [[33, 28], [34, 28], [35, 28]]); lot('j_bonsai', [[33, 29], [41, 31]]); pose('j_bambou', 41, 29);
lot('j_ombrelle', [[39, 24], [39, 22]]); lot('j_chochin', [[36, 24], [41, 21], [47, 21], [47, 27]]); pose('j_tambour', 41, 17); pose('j_tsukubai', 36, 25);

/* ---- 4. La fête foraine (nord-ouest) ---- */
quartier = 'fete';
sol(PAVES, 20, 19, 22, 31); sol(PAVES, 14, 22, 26, 23); sol(BRIQUES, 21, 19, 21, 31);
pose('grande_roue', 19, 16); pose('ev_lampions', 20, 32);
pose('carrousel', 14, 26); pose('montgolfiere', 25, 17); pose('jo_gonflable', 24, 24 - 4 + 1 - 0);
pose('mu_scene', 16, 19); pose('ev_char', 13, 19 - 3 + 0); pose('ca_roulotte', 23, 25); pose('jo_bonbons', 17 + 1, 24);
lot('ballon', [[18, 18], [24, 18], [19, 21], [23, 21], [19, 30], [23, 30], [13, 25]]);
lot('ev_guirlande', [[19, 28], [23, 28], [19, 24 - 4], [23, 20]]); lot('lampe_etoile', [[19, 26 + 0], [23, 24]]);
pose('limonade', 18, 21); pose('ca_triporteur', 23, 27); pose('jo_toboggan', 17, 31 - 1); pose('balancoire', 14, 31); pose('jo_robot', 18, 28); pose('ev_canon', 24, 29);
lot('fanion', [[14, 21], [15, 21], [25, 24 - 0]]);

/* ---- 5. Le quartier résidentiel (sud-est) : six maisons, leurs jardins, deux rues ---- */
quartier = 'maisons';
sol(PAVES, 38, 37, 50, 38); sol(TERRE, 37, 43, 49, 43); sol(TERRE, 49, 39, 49, 42); sol(TERRE, 36, 42, 36, 43);
const plots = { vinci: [38, 34], cleopatre: [42, 34], mozart: [46, 34], einstein: [38, 40], lilas: [42, 40], chaplin: [46, 40] };
for (const k in plots) { const [x, z] = plots[k]; sol(TERRE, x, z + 2, x + 1, z + 2); }
lot('bac_fleurs', [[37, 36], [41, 36], [45, 36], [41, 42], [45, 42], [37, 42]]);
lot('haie', [[40, 36], [44, 36], [48, 36], [40, 42], [44, 42], [48, 42]]);
lot('reverbere', [[40, 39], [44, 39], [48, 39], [41, 44], [46, 44]]);
pose('puits', 41, 34); pose('velo', 45, 35); pose('nichoir', 40, 33); pose('banc', 41, 40); pose('boite_livres', 45, 41); pose('hamac', 39, 45); pose('brouette', 44, 45); pose('banc', 37, 39);
arbre([[40, 32 + 1 - 1, 'cerise'], [44, 33, 'pomme'], [49, 35, 'peche'], [51, 41, 'pomme'], [44, 40, 'poire'], [48, 45, 'cerise'], [40, 47, 'pomme']]);

/* ---- 6. La ferme et le verger (sud-ouest) ---- */
quartier = 'ferme';
sol(TERRE, 19, 38, 22, 38); sol(TERRE, 18, 38, 18, 47); sol(TERRE, 12, 41, 17, 41);
pose('fe_grange', 13, 36); pose('serre', 19, 35); pose('moulin', 12, 43);
lot('fe_foin', [[18, 37], [17 + 2, 37]]); pose('fe_charrette', 15, 42); pose('fe_poulailler', 17, 43); lot('fe_ruche', [[20, 45 + 1], [19, 46]]);
pose('fe_epouvantail', 16, 45); lot('fe_citrouilles', [[15, 46], [16, 46], [17, 46], [15, 45], [17, 45]]); lot('fe_bidon', [[12, 40]]);
arbre([[19, 40, 'pomme'], [19, 42, 'poire'], [19, 44, 'peche'], [24, 44, 'cerise'], [11, 38, 'pomme'], [10, 43, 'pomme'], [25, 45 - 1 - 2 + 3, 'orange']].filter(a => a[0] !== 25));

/* ---- 7. Le quartier maritime ---- */
quartier = 'port';
pose('ma_galion', 14, 52); pose('ma_voilier', 41, 52); pose('phare', 13, 58); pose('ma_ponton', 28, 48); pose('ma_barque', 23, 49); pose('ma_barque', 33, 48);
lot('ma_cabine', [[36, 49], [37, 49], [38, 50]]); lot('ev_parasol', [[25, 48], [36, 47], [21, 51]]); lot('ev_bouee', [[26, 48], [39, 51]]);
pose('ev_chateau', 31, 49 - 2); lot('ma_ancre', [[27, 47], [40, 52]]); lot('ma_casier', [[22, 50], [20, 52]]); lot('ma_filet', [[21, 50]]); lot('ma_coffre', [[14, 57]]); lot('ma_bouee', [[31, 48]]);
lot('lanterne', [[27, 44], [32, 44], [36, 46 - 1], [23, 45 + 1 - 1], [40, 46 + 1 - 1], [19, 48], [44, 49], [15, 50], [47, 52]]);

/* ---- 8. L'île du nord : l'observatoire dans les pins ---- */
quartier = 'nord';
pose('co_observatoire', 28, 5); pose('co_fusee', 24, 7); pose('co_telescope', 33, 8); pose('mo_chalet', 38, 5); 
module.exports = { couper, chemins, decos, arbres, plots };
