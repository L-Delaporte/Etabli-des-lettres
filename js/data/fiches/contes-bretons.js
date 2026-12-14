/** Fiche complète : Contes populaires de Basse-Bretagne (François-Marie Luzel). */
LettresBank.fiche('contes-bretons', {
  auteur: [
    'François-Marie Luzel naît en 1821 près de Plouaret, dans le Trégor, en Basse-Bretagne. Autour de lui, tout le monde parle breton : c\'est la langue de son enfance, celle des fermes, des foires et des veillées.',
    'Adulte, il exerce plusieurs métiers, et finit archiviste à Quimper. Mais sa grande passion est de recueillir, auprès des gens du peuple, les chansons et les contes bretons avant qu\'ils ne soient oubliés.',
    'Il écoute les conteurs et les conteuses à la veillée, note leurs récits en breton, mot à mot, puis les traduit en français sans les embellir. Ses Contes populaires de Basse-Bretagne paraissent en 1887, en trois volumes.',
    'Luzel tenait beaucoup à cette fidélité. Il a même critiqué un autre collecteur célèbre, La Villemarqué, auteur du Barzaz Breiz, à qui il reprochait d\'avoir arrangé et retouché les chants qu\'il publiait.'
  ],
  avant: {
    resume: 'Le soir, à la ferme, on se rassemble autour du feu. Une fileuse, un vieux paysan ou un marin commence : « Il y avait une fois… » Et voilà qu\'un garçon pauvre part sur les routes, qu\'un château enchanté se dresse au loin, et que le diable lui-même vient se mêler de l\'affaire.',
    conseils: [
      'Les contes sont longs et pleins de rebondissements : lis-en un seul à la fois, comme à la veillée.',
      'Luzel a gardé la façon de parler des conteurs. Lis certains passages à voix haute pour entendre leur voix.',
      'À la fin de nombreux contes, Luzel indique qui le lui a raconté, et où. Regarde ces notes : ce sont de vraies personnes.',
      'Commence par les contes merveilleux et les histoires de diable dupé : ce sont les plus amusants à lire et à raconter.'
    ],
    personnages: [
      { nom: 'Le conteur', alias: 'la fileuse, le paysan ou le marin', role: 'Celui ou celle qui raconte au coin du feu. Sa voix se fait entendre derrière chaque histoire.', emoji: '🔥' },
      { nom: 'Le héros', alias: 'souvent un garçon pauvre ou le cadet', role: 'Il n\'a ni argent ni pouvoir, mais il a du courage et de la ruse à revendre.', emoji: '🧑‍🌾' },
      { nom: 'La princesse captive', alias: 'prisonnière d\'un enchantement', role: 'Enfermée dans un château lointain, elle attend que quelqu\'un ose venir jusqu\'à elle.', emoji: '🏰' },
      { nom: 'Le diable', alias: 'le grand trompeur', role: 'Il croit pouvoir tromper tout le monde. Mais les héros bretons ont plus d\'un tour dans leur sac.', emoji: '😈' }
    ],
    glossaire: [
      { mot: 'veillée', def: 'soirée où voisins et familles se réunissaient pour travailler, chanter et se raconter des histoires' },
      { mot: 'fileuse', def: 'femme qui transformait la laine ou le lin en fil, avec un rouet ou une quenouille' },
      { mot: 'Basse-Bretagne', def: 'l\'ouest de la Bretagne, où l\'on parlait surtout breton' },
      { mot: 'collecteur', def: 'personne qui va écouter les gens et note leurs chansons et leurs contes pour les garder' }
    ]
  },
  pendant: [
    { partie: 'Châteaux et enchantements', reperes: 'Commence par les contes merveilleux, où un héros part délivrer une princesse ou trouver un château enchanté. Note les épreuves qu\'il doit traverser et les aides magiques qu\'il reçoit.' },
    { partie: 'Plus fins que le diable', reperes: 'Lis ensuite les contes où le diable est mis en échec. Observe les ruses du héros : comment un simple paysan peut-il tromper le grand trompeur ?' },
    { partie: 'Les voix des conteurs', reperes: 'Relis les notes de Luzel sur ses conteurs. Choisis un conte que tu aimerais raconter à ton tour, et entraîne-toi à le dire à voix haute.' }
  ],
  apres: {
    questions: [
      'Pourquoi, d\'après toi, les gens aimaient-ils tant se raconter des histoires à la veillée ?',
      'Quel héros de ces contes t\'a semblé le plus malin ? Raconte une de ses ruses.',
      'Luzel a voulu sauver des contes qui risquaient de disparaître. Y a-t-il des histoires de ta famille que tu aimerais garder ?'
    ],
    aime: [
      { id: 'contes-irlande', pourquoi: 'De l\'autre côté de la mer, des contes celtes cousins des contes bretons : fées, géants et héros rusés.' },
      { id: 'contes-perrault', pourquoi: 'Les contes de fées français les plus célèbres, eux aussi venus de la tradition orale.' }
    ],
    pasaime: [
      { id: 'roi-arthur', pourquoi: 'Trop décousu ? Une seule grande légende, venue elle aussi des Celtes : Arthur et les chevaliers de la Table ronde.' },
      { id: 'munchhausen', pourquoi: 'Envie de rire ? Les aventures impossibles d\'un baron menteur qui ne doute jamais de rien.' }
    ]
  },
  quiz: [
    { q: 'Dans quelle langue Luzel a-t-il entendu ces contes ?', choix: ['le breton', 'le latin', 'l\'occitan', 'le gallois'], ok: 0 },
    { q: 'Dans « N\'oun-Doaré », que veut dire en breton le nom du héros ?', choix: ['« je ne sais pas »', '« le petit roi »', '« né en mer »', '« fils du vent »'], ok: 0 },
    { q: 'Dans « N\'oun-Doaré », quelle arme le héros choisit-il à la foire ?', choix: ['une vieille épée rouillée', 'un arc de chasseur', 'une lance de chevalier', 'une hache de bûcheron'], ok: 0 }
  ],
  carte: { nom: 'François-Marie Luzel', dates: '1821-1895', fait: 'Il notait les contes et les chansons en breton, mot à mot, sous la dictée des conteurs, puis les traduisait fidèlement en français.' }
});
