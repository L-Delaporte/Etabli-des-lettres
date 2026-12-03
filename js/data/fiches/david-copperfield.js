/** Fiche complète : David Copperfield (Charles Dickens). */
LettresBank.fiche('david-copperfield', {
  auteur: [
    'Dans les années 1840, Charles Dickens écrit quelques pages de souvenirs d\'enfance, puis s\'arrête. Il préfère en faire un roman : il y mêle des choses qu\'il a vécues et d\'autres qu\'il invente.',
    'Comme son héros, Dickens a travaillé très jeune à Londres, puis il a rédigé des comptes rendus au Parlement avant de devenir romancier. Son père, souvent à court d\'argent, lui a inspiré l\'un des personnages les plus drôles du livre.',
    'Le roman paraît en épisodes mensuels, de mai 1849 à novembre 1850. Les lecteurs attendent chaque numéro, un peu comme on attend aujourd\'hui la suite d\'une série.',
    'Un ami lui fit remarquer que les initiales de David Copperfield, D. C., étaient les siennes à l\'envers. Dickens en fut très surpris : il ne l\'avait pas fait exprès !'
  ],
  avant: {
    resume: 'David grandit dans un village anglais, entre sa jeune maman et Peggotty, une servante au grand cœur. Un jour, Peggotty l\'emmène en vacances à Yarmouth, au bord de la mer, dans une maison extraordinaire. À son retour, sa mère s\'est remariée, et tout change pour lui.',
    conseils: [
      'C\'est un très long roman, écrit pour être lu par épisodes. Fais comme les premiers lecteurs : quelques chapitres à la fois, sans te presser.',
      'Le début de l\'enfance de David est parfois triste et injuste. Tiens bon : l\'humour et les gens généreux ne sont jamais loin.',
      'Tu peux commencer par une version abrégée, puis lire plus tard le texte complet.',
      'Les personnages sont très nombreux. Garde une liste, avec un détail amusant pour chacun : beaucoup ont une manie ou une phrase préférée.'
    ],
    personnages: [
      { nom: 'David Copperfield', alias: 'le héros, qui raconte sa vie', role: 'Un enfant sensible et observateur, qui adore les livres.', emoji: '📖' },
      { nom: 'Clara Copperfield', alias: 'la mère de David', role: 'Une jeune femme douce et tendre, qui manque parfois d\'assurance.', emoji: '🌼' },
      { nom: 'Peggotty', alias: 'la servante de la maison', role: 'Affectueuse et fidèle, elle aime David comme son propre enfant.', emoji: '🧵' },
      { nom: 'La petite Émilie', alias: 'Emily en anglais', role: 'Une fillette de Yarmouth, avec qui David joue pendant ses vacances.', emoji: '🐚' },
      { nom: 'M. Murdstone', alias: 'le beau-père de David', role: 'Un homme froid et sévère, qui veut que tout le monde lui obéisse.', emoji: '🎩' },
      { nom: 'Betsy Trotwood', alias: 'la grand-tante de David, Betsey en anglais', role: 'Une dame brusque et originale. Elle était sûre que David serait une fille !', emoji: '👒' }
    ],
    glossaire: [
      { mot: 'pension', def: 'école où les élèves dorment et prennent leurs repas' },
      { mot: 'grand-tante', def: 'tante du père ou de la mère' },
      { mot: 'créancier', def: 'personne à qui l\'on doit de l\'argent' },
      { mot: 'roman d\'apprentissage', def: 'roman qui suit un jeune héros pendant qu\'il grandit et découvre la vie' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 14', reperes: 'L\'enfance de David, entre son village, Yarmouth, la pension et Londres. Regarde comment les livres l\'aident à garder courage, et quelles personnes lui tendent la main.' },
    { partie: 'Chapitres 15 à 30', reperes: 'David étudie à Canterbury, puis cherche sa voie. Il rencontre beaucoup de monde. Juge-t-il toujours bien les gens ? Fais tes propres paris.' },
    { partie: 'Chapitres 31 à 64', reperes: 'David devient adulte. Les histoires commencées plus tôt se croisent et se répondent. Ta liste de personnages va te servir !' }
  ],
  apres: {
    questions: [
      'Quel personnage aimerais-tu avoir dans ta famille, et pourquoi ?',
      'David raconte son enfance bien des années plus tard. Se souvient-on toujours exactement de ce qu\'on a vécu ?',
      'Si tu écrivais l\'histoire de ta vie, par quel souvenir commencerais-tu ?'
    ],
    passage: { texte: 'Serai-je le héros de ma propre histoire ou quelque autre y prendra-t-il cette place ?', sens: 'C\'est la première phrase du roman. David se demande si c\'est lui qui tient le premier rôle dans sa vie, ou si une autre personne a compté davantage.' },
    aime: [
      { id: 'sans-famille', pourquoi: 'Un autre garçon courageux, lancé sur les routes, qui trouve des amis fidèles en chemin.' },
      { id: 'enfance-tolstoi', pourquoi: 'Un grand écrivain russe mêle lui aussi souvenirs et invention pour raconter l\'enfance.' }
    ],
    pasaime: [
      { id: 'chant-noel', pourquoi: 'Trop long ? Le même auteur, tout aussi drôle et généreux, dans un petit livre.' },
      { id: 'livre-ami', pourquoi: 'Trop triste par moments ? Des souvenirs d\'enfance à Paris, pleins de douceur et de malice.' }
    ]
  },
  quiz: [
    { q: 'En quoi est faite la maison de la famille Peggotty, à Yarmouth ?', choix: ['un vieux bateau', 'un ancien moulin', 'un phare', 'une grange'], ok: 0 },
    { q: 'Quels animaux Betsy Trotwood chasse-t-elle de sa pelouse ?', choix: ['des ânes', 'des chèvres', 'des oies', 'des lapins'], ok: 0 },
    { q: 'Que fabrique M. Dick, l\'ami de Betsy Trotwood ?', choix: ['un grand cerf-volant', 'un violon', 'une horloge', 'une cabane'], ok: 0 }
  ],
  carte: { nom: 'Charles Dickens', dates: '1812-1870', fait: 'Il comparait ses livres à des enfants et avouait avoir un préféré : David Copperfield.' }
});
