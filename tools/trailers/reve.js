/* Le film du rêve (reve.js du jeu) : seulement les deux plans du teaser 1 où le bourg grandit, tournés plus lentement, sans titre ni logo ni musique (demande de Noah).
   Tournage et montage : LISEZMOI.md, « Le film dans le jeu ». */
const { depart, plans: { jardins, large } } = require('./teaser-1');
exports.depart = depart;
exports.plans = {
  jardins: { ...jardins, ralenti: 1.7 },
  large: { ...large, fin: large.debut + 3.3, ralenti: 1.5, apres: null, texte: null },
};
