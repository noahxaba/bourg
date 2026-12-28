/* Le film du rêve (reve.js du jeu) : seulement les deux plans du teaser 1 où le bourg grandit, tournés plus lentement, sans titre ni logo ni musique (demande de Noah).
   Tournage et montage : LISEZMOI.md, « Le film dans le jeu ». */
const { depart, plans: { jardins, large } } = require('./teaser-1');
exports.depart = depart;
exports.plans = {
  jardins: { ...jardins, ralenti: 1.7 },
  /* la caméra recule de là où le premier plan s'arrête (même cadrage, même heure) : revenir au manoir donnait l'impression que le film recommençait */
  large: {
    ...large, fin: large.debut + 3.3, ralenti: 1.5, apres: null, texte: null,
    image: ({ t, dt }) => {
      F.heure(17.6 + F.ease(t / 3.3) * 2.7); P.idleT = 1; F.pas(dt, 1); P.x = 30; P.z = 31.4; P.dir = 'down';
      const e = Math.exp(Math.log(3) * (1 - F.ease((t - .3) / 2.6))), r = (1 - 1 / e) * 1.5; F.cadre(960 + 330 * r, 960 - 440 * r, e < 1.004 ? 1 : e);
    },
  },
};
