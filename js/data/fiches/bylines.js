/** Fiche complète : Les Bylines (chants anonymes recueillis par Pavel Rybnikov). */
LettresBank.fiche('bylines', {
  auteur: [
    'Les bylines sont de longs chants héroïques russes. Personne ne sait qui les a inventés. Pendant des siècles, des chanteurs paysans les ont transmises de mémoire, sans les écrire. Eux les appelaient des « starines », des « choses d\'autrefois ».',
    'Pavel Rybnikov naît à Moscou en 1831. Jeune homme, il est envoyé en exil à Petrozavodsk, dans le Nord de la Russie, près du lac Onega, pour ses idées politiques. Il y devient fonctionnaire et parcourt la région.',
    'Un jour de mauvais temps, bloqué sur une île du lac, il entend pour la première fois un paysan chanter une byline au coin du feu. Émerveillé, il se met à noter les chants des conteurs du pays, dont le célèbre Trofim Riabinine.',
    'Ses recueils paraissent à partir de 1861. Les savants découvrent avec stupeur que ces chants, qu\'on croyait disparus, sont encore bien vivants. Quelques années plus tard, Alexandre Hilferding vient à son tour les écouter dans la même région.'
  ],
  avant: {
    resume: 'Dans le village de Karatcharovo, près de la ville de Mourom, vit un fils de paysans qui ne peut pas marcher. Depuis plus de trente ans, Ilia reste assis sur le poêle de l\'isba. Un jour, pendant que ses parents travaillent aux champs, des pèlerins de passage frappent à la porte.',
    conseils: [
      'Les bylines étaient chantées. Lis-les à voix haute pour retrouver leur rythme lent et régulier.',
      'Repère les formules qui reviennent, comme les descriptions d\'un festin chez le prince ou d\'un cheval qu\'on selle. Elles aidaient les chanteurs à se souvenir.',
      'Les noms russes changent selon les traductions : Ilia ou Ilya, Mouromets ou Muromets, c\'est le même héros.',
      'Chaque byline est un chant complet. Lis-en une à la fois, comme une histoire du soir.'
    ],
    personnages: [
      { nom: 'Ilia de Mourom', alias: 'Ilia Mouromets, Ilya Muromets, le vieux cosaque', role: 'Un fils de paysans immobile depuis son enfance, au cœur simple et généreux.', emoji: '🐎' },
      { nom: 'Le prince Vladimir', alias: 'Vladimir « Beau Soleil », Vladimir Krasno Solnychko', role: 'Le prince de Kiev, qui reçoit les preux à sa table pour de grands festins.', emoji: '👑' },
      { nom: 'Dobrynia Nikititch', alias: 'Dobrynia, Dobrynya Nikitich', role: 'Un preux de Kiev, instruit, courtois et habile à manier les mots.', emoji: '🛡️' },
      { nom: 'Aliocha Popovitch', alias: 'Aliocha, Alyosha Popovich, le fils du pope', role: 'Le plus jeune des preux, rusé et vantard, qui aime plaisanter.', emoji: '😏' },
      { nom: 'Mikoula Sélianinovitch', alias: 'Mikula Selianinovitch, Mikula Selyaninovich, « fils du village »', role: 'Un laboureur que l\'on croise dans les champs, avec sa charrue. Il est bien plus étonnant qu\'il n\'en a l\'air.', emoji: '🌾' }
    ],
    glossaire: [
      { mot: 'byline', def: 'long chant héroïque russe, transmis de mémoire par des chanteurs de village' },
      { mot: 'preux', def: 'chevalier courageux ; en russe, « bogatyr », un héros d\'une force extraordinaire' },
      { mot: 'isba', def: 'maison de paysan russe, construite en rondins de bois' },
      { mot: 'poêle', def: 'grand fourneau de brique qui chauffe l\'isba ; on peut s\'asseoir et dormir dessus' },
      { mot: 'pèlerin', def: 'voyageur qui marche de lieu saint en lieu saint, souvent en demandant l\'hospitalité' }
    ]
  },
  pendant: [
    { partie: 'Ilia de Mourom', reperes: 'Commence par les chants consacrés à Ilia, le héros le plus aimé des conteurs. Observe comment un paysan devient un preux, et ce qu\'il garde de ses origines.' },
    { partie: 'Volga et Mikoula', reperes: 'Un jeune prince puissant et sa troupe rencontrent un simple laboureur dans les champs. Une byline courte et pleine d\'humour : observe ce que chacun pense de l\'autre au moment de la rencontre.' },
    { partie: 'À la cour de Kiev', reperes: 'Les festins du prince Vladimir, et les aventures de Dobrynia et d\'Aliocha. Compare les preux entre eux : chacun a ses qualités et ses défauts.' }
  ],
  apres: {
    questions: [
      'Ilia vient d\'une famille de paysans. Pourquoi, selon toi, les conteurs aimaient-ils tant ce héros ?',
      'Les bylines ont traversé des siècles sans être écrites. Quelle chanson ou quelle histoire connais-tu par cœur ?',
      'Quel preux préfères-tu : Ilia, Dobrynia ou Aliocha ? Qu\'est-ce qui te plaît chez lui ?'
    ],
    aime: [
      { id: 'contes-russes', pourquoi: 'La même Russie des isbas et des forêts, avec Baba Yaga, l\'Oiseau de feu et Ivan Tsarévitch.' },
      { id: 'kalevala', pourquoi: 'Un autre grand chant du Nord, recueilli lui aussi auprès de chanteurs de village, en Finlande.' }
    ],
    pasaime: [
      { id: 'contes-pouchkine', pourquoi: 'Trop long ? Des contes russes en vers, plus courts et pleins de merveilleux.' },
      { id: 'fables-krylov', pourquoi: 'Envie de rire ? Les fables russes de Krylov : des animaux malins et des leçons en quelques vers.' }
    ]
  },
  quiz: [
    { q: 'Que demandent les pèlerins à Ilia quand ils arrivent à l\'isba ?', choix: ['à boire', 'du pain', 'un lit pour la nuit', 'le chemin de Kiev'], ok: 0 },
    { q: 'Combien de jours Volga chevauche-t-il avant de rejoindre le laboureur qu\'il entend au loin ?', choix: ['trois jours', 'un seul jour', 'sept jours', 'dix jours'], ok: 0 },
    { q: 'Quel est le métier de Mikoula Sélianinovitch ?', choix: ['laboureur', 'forgeron', 'pêcheur', 'marchand'], ok: 0 }
  ],
  carte: { nom: 'Pavel Rybnikov', dates: '1831-1885', fait: 'Exilé près du lac Onega, il y a découvert que les vieux chants héroïques russes étaient encore chantés par les paysans.' }
});
