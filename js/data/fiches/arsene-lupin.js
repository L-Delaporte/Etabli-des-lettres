/** Fiche complète : Arsène Lupin, gentleman cambrioleur (Maurice Leblanc). */
LettresBank.fiche('arsene-lupin', {
  auteur: [
    'Maurice Leblanc naît à Rouen, en Normandie, en 1864. Il devient journaliste à Paris et écrit des romans, sans grand succès. Il admire les grands écrivains normands, Flaubert et Maupassant.',
    'En 1905, Pierre Lafitte, qui dirige un nouveau magazine, Je sais tout, lui commande une histoire d\'aventures. Leblanc invente alors un voleur pas comme les autres : élégant, drôle et insaisissable.',
    'Les lecteurs adorent. Leblanc écrit d\'autres nouvelles, réunies en 1907 dans Arsène Lupin, gentleman cambrioleur. Il fera vivre son héros pendant plus de trente ans, dans une vingtaine de livres.',
    'Dans la dernière nouvelle, Lupin croise un célèbre détective anglais. Arthur Conan Doyle, le créateur de Sherlock Holmes, n\'apprécie pas l\'emprunt : dans les éditions suivantes, le détective devient « Herlock Sholmès » !'
  ],
  avant: {
    resume: 'Arsène Lupin vole les bijoux, les tableaux et les trésors des gens riches. Mais il le fait avec élégance, sans brutalité et toujours avec humour. La police le traque, les journaux parlent de lui, et personne ne sait jamais où il frappera.',
    conseils: [
      'Le livre réunit neuf nouvelles. Chacune est une énigme : lis-la jusqu\'au bout d\'une traite pour ne pas perdre le fil.',
      'Les premières nouvelles se suivent : lis-les dans l\'ordre. Les suivantes peuvent se lire séparément.',
      'Joue au détective : avant la fin de chaque histoire, note ta propre solution, puis compare avec celle de Leblanc.',
      'Fais attention à chaque détail, même minuscule : Leblanc aime cacher la clé du mystère sous tes yeux.'
    ],
    personnages: [
      { nom: 'Arsène Lupin', alias: 'le gentleman cambrioleur', role: 'Un voleur élégant et plein d\'esprit, que personne ne parvient à attraper. Il aime surprendre et faire rire.', emoji: '🎩' },
      { nom: 'Ganimard', alias: 'l\'inspecteur de police', role: 'Un policier tenace et expérimenté, qui rêve de mettre la main sur Lupin.', emoji: '🕵️' },
      { nom: 'Les victimes', alias: 'barons, comtesses et collectionneurs', role: 'De riches personnages fiers de leurs trésors… et persuadés qu\'ils sont bien gardés.', emoji: '💎' }
    ],
    glossaire: [
      { mot: 'cambrioleur', def: 'voleur qui entre dans une maison ou un bâtiment pour y dérober des objets' },
      { mot: 'gentleman', def: 'mot anglais : homme bien élevé, élégant et courtois' },
      { mot: 'paquebot', def: 'grand navire qui transporte des passagers sur les mers' },
      { mot: 'nouvelle', def: 'récit court, qui se lit en une seule fois' },
      { mot: 'énigme', def: 'question ou situation mystérieuse qu\'il faut résoudre' }
    ]
  },
  pendant: [
    { partie: 'Les premières nouvelles', reperes: 'Ces histoires se suivent et te font faire connaissance avec Lupin et avec Ganimard. Prends ton temps et savoure chaque rebondissement.' },
    { partie: 'Les nouvelles du milieu', reperes: 'Des énigmes indépendantes : un collier, une carte à jouer, un coffre-fort, une perle. Pour chacune, cherche qui pourrait être le coupable et comment le vol a pu avoir lieu.' },
    { partie: 'La dernière nouvelle', reperes: 'Lupin rencontre un adversaire de taille, un célèbre détective venu d\'Angleterre. Compare leurs façons de penser : qui te semble le plus fort ?' }
  ],
  apres: {
    questions: [
      'Arsène Lupin est un voleur, et pourtant on a envie qu\'il réussisse. Comment l\'auteur s\'y prend-il ? Qu\'en penses-tu ?',
      'Quelle nouvelle t\'a le plus surpris ? As-tu deviné la solution avant la fin ?',
      'Préfères-tu le personnage de Lupin ou celui des policiers qui le poursuivent ? Pourquoi ?'
    ],
    aime: [
      { id: 'sherlock-holmes', pourquoi: 'Passe de l\'autre côté : le grand détective anglais résout des énigmes avec sa logique implacable.' },
      { id: 'chambre-jaune', pourquoi: 'Un autre mystère français de la même année : une énigme impossible dans une chambre fermée à clé.' }
    ],
    pasaime: [
      { id: 'emile-detectives', pourquoi: 'Trop compliqué ? Ici, une bande d\'enfants mène l\'enquête à Berlin, simple et pleine d\'humour.' },
      { id: 'fantome-canterville', pourquoi: 'Envie de rire davantage ? Un fantôme tente d\'effrayer une famille qui ne le prend pas au sérieux.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle l\'inspecteur qui poursuit Arsène Lupin ?', choix: ['Ganimard', 'Maigret', 'Rouletabille', 'Javert'], ok: 0 },
    { q: 'Quelle carte à jouer donne son titre à l\'une des nouvelles ?', choix: ['le sept de cœur', 'l\'as de pique', 'le roi de trèfle', 'la dame de carreau'], ok: 0 },
    { q: 'Quel bijou célèbre donne son titre à l\'une des nouvelles ?', choix: ['le collier de la reine', 'la couronne du roi', 'la bague du pape', 'le diadème de l\'impératrice'], ok: 0 }
  ],
  carte: { nom: 'Maurice Leblanc', dates: '1864-1941', fait: 'Sa maison d\'Étretat, en Normandie, où il a écrit beaucoup d\'aventures de Lupin, est devenue un musée : le Clos Lupin.' }
});
