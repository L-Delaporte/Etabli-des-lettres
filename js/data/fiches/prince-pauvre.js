/** Fiche complète : Le Prince et le Pauvre (Mark Twain). */
LettresBank.fiche('prince-pauvre', {
  auteur: [
    'Mark Twain s\'appelle en réalité Samuel Clemens. Il naît en 1835 dans le Missouri et grandit à Hannibal, une petite ville au bord du Mississippi. Jeune homme, il devient pilote de bateau à vapeur sur le grand fleuve.',
    'Son nom de plume vient de ce métier : « mark twain » était le cri des mariniers pour annoncer que l\'eau était assez profonde pour naviguer sans danger. Il devient célèbre avec des récits drôles, puis avec Les Aventures de Tom Sawyer, en 1876.',
    'Passionné d\'histoire, il lit beaucoup sur l\'Angleterre du XVIe siècle et imagine ce qui arriverait si un prince et un pauvre échangeaient leurs vies. Il écrit le roman en partie pour ses filles, à qui il lit les chapitres au fur et à mesure.',
    'Le livre paraît en 1881. Il surprend ses lecteurs, habitués à ses histoires américaines, mais il connaît un grand succès et sera souvent adapté au théâtre et au cinéma.'
  ],
  avant: {
    resume: 'Londres, au XVIe siècle. Le même jour naissent deux garçons : Tom Canty, dans une ruelle misérable, et le prince Édouard, fils du roi Henri VIII. Des années plus tard, Tom se faufile jusqu\'aux grilles du palais. Les deux garçons se rencontrent et découvrent qu\'ils se ressemblent comme deux gouttes d\'eau.',
    conseils: [
      'Le début présente les deux mondes, la rue et le palais. Une fois l\'échange fait, l\'histoire suit tantôt l\'un, tantôt l\'autre : repère à chaque chapitre où tu te trouves.',
      'Twain imite parfois la langue ancienne des rois et des courtisans. Ne t\'arrête pas sur chaque mot : le sens se devine vite.',
      'Le roman est plein d\'humour, surtout quand un garçon se retrouve dans un monde dont il ne connaît pas les règles. Savoure ces scènes.',
      'Tu peux chercher un portrait d\'Henri VIII et de son fils Édouard : ce sont de vrais personnages de l\'histoire anglaise.'
    ],
    personnages: [
      { nom: 'Tom Canty', alias: 'le pauvre', role: 'Un garçon de Londres qui vit dans la misère, mais qui rêve de princes en lisant de vieux livres.', emoji: '🧒' },
      { nom: 'Le prince Édouard', alias: 'Édouard Tudor, le fils du roi', role: 'L\'héritier du trône d\'Angleterre. Il n\'a jamais vu la vie hors des murs du palais.', emoji: '🤴' },
      { nom: 'Le père André', alias: 'un vieux prêtre', role: 'Un homme bon qui a appris à Tom à lire et lui a enseigné un peu de latin.', emoji: '📖' },
      { nom: 'Le roi Henri VIII', alias: 'le père du prince', role: 'Le puissant roi d\'Angleterre, que toute la cour craint et respecte.', emoji: '👑' },
      { nom: 'Miles Hendon', alias: 'un soldat au grand cœur', role: 'Un ancien soldat qui revient en Angleterre après de longues années loin de chez lui.', emoji: '🗡️' }
    ],
    glossaire: [
      { mot: 'héritier du trône', def: 'celui qui deviendra roi quand le roi actuel ne régnera plus' },
      { mot: 'courtisan', def: 'noble qui vit à la cour du roi et cherche à lui plaire' },
      { mot: 'mendiant', def: 'personne si pauvre qu\'elle demande de l\'argent aux passants pour survivre' },
      { mot: 'étiquette', def: 'ensemble des règles très précises de politesse et de cérémonie à la cour' }
    ]
  },
  pendant: [
    { partie: 'Deux garçons, deux mondes', reperes: 'Les premiers chapitres racontent la naissance des deux garçons et la vie de Tom dans les rues de Londres. Compare tout ce qui sépare leurs deux vies, puis savoure leur rencontre.' },
    { partie: 'Tom au palais', reperes: 'Tom découvre les repas, les vêtements et les règles de la cour. Amuse-toi de ses erreurs, et observe comment les courtisans expliquent tout ce qui les étonne.' },
    { partie: 'Le prince dans la rue', reperes: 'Édouard découvre la vie des pauvres gens de son royaume. Note ce qu\'il voit, ce qui le choque et ce qu\'il apprend sur le pays qu\'il croyait connaître.' }
  ],
  apres: {
    questions: [
      'Si tu pouvais échanger ta vie avec quelqu\'un pendant une semaine, avec qui le ferais-tu ? Qu\'aimerais-tu découvrir ?',
      'Qu\'est-ce que chacun des deux garçons apprend en vivant la vie de l\'autre ? Lequel apprend le plus, selon toi ?',
      'Pour reconnaître quelqu\'un, les gens se fient souvent à ses habits. Est-ce encore vrai aujourd\'hui ?'
    ],
    aime: [
      { id: 'deux-lotte', pourquoi: 'Deux jumelles qui ne se connaissaient pas échangent leurs places : une autre histoire de ressemblance pleine d\'humour.' },
      { id: 'trois-mousquetaires', pourquoi: 'Si tu as aimé l\'histoire, les palais et les aventures : des amis prêts à tout dans la France du XVIIe siècle.' }
    ],
    pasaime: [
      { id: 'emile-detectives', pourquoi: 'Trop de rois et d\'histoire ? Une enquête rapide menée par une bande d\'enfants dans le Berlin des années 1920.' },
      { id: 'munchhausen', pourquoi: 'Envie de rire davantage ? Les exploits impossibles d\'un baron qui ne recule devant aucune vantardise.' }
    ]
  },
  quiz: [
    { q: 'À son premier dîner au palais, que fait Tom de l\'eau parfumée servie pour se rincer les doigts ?', choix: ['il la boit', 'il s\'en lave le visage', 'il la jette par la fenêtre', 'il la verse sur son pain'], ok: 0 },
    { q: 'Qui sont Nan et Bet ?', choix: ['les sœurs jumelles de Tom', 'deux servantes du palais', 'les cousines du prince', 'les filles du père André'], ok: 0 },
    { q: 'Qui a appris à lire à Tom Canty ?', choix: ['le père André, un vieux prêtre', 'sa mère', 'un maître d\'école du palais', 'Miles Hendon'], ok: 0 }
  ],
  carte: { nom: 'Mark Twain', dates: '1835-1910', fait: 'Né l\'année du passage de la comète de Halley, il avait annoncé qu\'il partirait avec elle : il s\'est éteint en 1910, l\'année de son retour.' }
});
