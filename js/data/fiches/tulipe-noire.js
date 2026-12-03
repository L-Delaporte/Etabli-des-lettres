/** Fiche complète : La Tulipe noire (Alexandre Dumas). */
LettresBank.fiche('tulipe-noire', {
  auteur: [
    'En 1850, Alexandre Dumas est célèbre, mais ses affaires vont mal. Le théâtre qu\'il a fait construire à Paris, le Théâtre-Historique, fait faillite à la fin de l\'année.',
    'Cet été-là, il publie La Tulipe noire dans le journal Le Siècle. Il l\'écrit avec Auguste Maquet, son fidèle collaborateur. Le roman est bien plus court que leurs grandes aventures de mousquetaires.',
    'Dumas part de faits réels. Les frères de Witt, deux hommes politiques hollandais, ont vraiment existé. Et au XVIIe siècle, leur pays s\'est vraiment passionné pour les tulipes.',
    'La fleur parfaitement noire, elle, reste un rêve de jardinier. Les tulipes que l\'on appelle « noires » aujourd\'hui sont en réalité d\'un violet ou d\'un rouge très foncé.'
  ],
  avant: {
    resume: 'Hollande, 1672. À Harlem, on promet cent mille florins à qui fera pousser une tulipe entièrement noire. À Dordrecht, le jeune et riche Cornélius van Baerle se met au travail. Il ne pense qu\'à ses fleurs. Il ne voit pas que, derrière le mur, un voisin l\'observe…',
    conseils: [
      'Les quatre premiers chapitres racontent des troubles politiques, avec des scènes très violentes. Tu peux les sauter : les tulipes arrivent au chapitre 5.',
      'Retiens seulement ceci du début : Cornélius van Baerle est le filleul d\'un homme politique, Corneille de Witt.',
      'Attention aux prénoms : Corneille est le parrain, Cornélius est le filleul.',
      'Le roman est court, avec peu de personnages : une fois au jardin de Cornélius, il se lit vite.'
    ],
    personnages: [
      { nom: 'Cornélius van Baerle', alias: 'le passionné de tulipes', role: 'Un jeune savant doux et généreux, qui préfère les fleurs à la politique.', emoji: '🌷' },
      { nom: 'Isaac Boxtel', alias: 'le voisin', role: 'Lui aussi cultive des tulipes. Il est dévoré par la jalousie.', emoji: '🔭' },
      { nom: 'Rosa', alias: 'une jeune fille venue de Frise', role: 'Courageuse, honnête et pleine de bon sens.', emoji: '🌹' },
      { nom: 'Corneille de Witt', alias: 'le parrain de Cornélius', role: 'Un homme politique important, dans un pays très agité.', emoji: '📜' }
    ],
    glossaire: [
      { mot: 'caïeu', def: 'petit bulbe qui pousse à côté du gros, et qui donnera une nouvelle plante' },
      { mot: 'florin', def: 'ancienne monnaie des Pays-Bas' },
      { mot: 'horticole', def: 'qui concerne la culture des jardins, des fleurs et des légumes' },
      { mot: 'Frise', def: 'région du nord des Pays-Bas' },
      { mot: 'filleul', def: 'garçon dont une personne a promis de s\'occuper, le jour de son baptême' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 4', reperes: 'La Haye, en pleine colère. Ce début historique est dur. Retiens seulement qui sont les frères de Witt, puis avance.' },
    { partie: 'Chapitres 5 à 9', reperes: 'Deux jardins, deux voisins. Compare leur façon d\'aimer les fleurs : l\'un pense à sa tulipe, l\'autre pense surtout à son rival.' },
    { partie: 'Chapitres 10 à 22', reperes: 'Suis les soins donnés aux caïeux comme dans un carnet de jardinier. Remarque aussi comment la confiance grandit entre les personnages.' },
    { partie: 'Chapitres 23 à la fin', reperes: 'Le rythme s\'accélère. Pour chaque personnage, demande-toi ce qu\'il est prêt à faire pour la tulipe noire.' }
  ],
  apres: {
    questions: [
      'Cornélius et Boxtel aiment tous deux les tulipes. Qu\'est-ce qui rend leur passion si différente ?',
      'As-tu une passion qui te fait oublier le reste ? Quels en sont les bons et les mauvais côtés ?',
      'À qui, selon toi, revient le mérite de la tulipe noire ?'
    ],
    passage: { texte: 'On a quelquefois assez souffert pour avoir le droit de ne jamais dire : Je suis trop heureux.', sens: 'Après de grandes peines, on peut goûter son bonheur tout entier, sans trouver qu\'on en a trop.' },
    aime: [
      { id: 'patins-argent', pourquoi: 'Reste en Hollande : des enfants, des canaux gelés et une course qui fait rêver tout le monde.' },
      { id: 'annee-jardinier', pourquoi: 'Tu as aimé la folie des fleurs ? Un jardinier raconte ses petites manies avec beaucoup d\'humour.' }
    ],
    pasaime: [
      { id: 'capitaine-fracasse', pourquoi: 'Pas assez d\'action ? Des comédiens sur les routes, des duels et du panache, au même siècle.' },
      { id: 'homme-arbres', pourquoi: 'Trop d\'intrigues ? Un berger plante des arbres, jour après jour. C\'est court, calme et beau.' }
    ]
  },
  quiz: [
    { q: 'Dans quelle ville promet-on un prix pour une tulipe noire ?', choix: ['Harlem', 'Dordrecht', 'Amsterdam', 'Rotterdam'], ok: 0 },
    { q: 'Comment s\'appelle le voisin jaloux de Cornélius ?', choix: ['Isaac Boxtel', 'Gryphus', 'Jean de Witt', 'van Systens'], ok: 0 },
    { q: 'Avec quel instrument ce voisin espionne-t-il le jardin ?', choix: ['un télescope', 'un miroir', 'une loupe', 'un périscope'], ok: 0 }
  ],
  carte: { nom: 'Alexandre Dumas', dates: '1802-1870', fait: 'Passionné de cuisine, il a écrit un grand dictionnaire sur le sujet, publié en 1873, après sa mort.' }
});
