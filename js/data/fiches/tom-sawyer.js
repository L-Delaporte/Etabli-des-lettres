/** Fiche complète : Les Aventures de Tom Sawyer (Mark Twain). */
LettresBank.fiche('tom-sawyer', {
  auteur: [
    'Mark Twain, de son vrai nom Samuel Clemens, naît en 1835 dans le Missouri, aux États-Unis. Il grandit à Hannibal, une petite ville posée au bord du Mississippi, où passent les bateaux à vapeur.',
    'Avant d\'être écrivain, il est apprenti imprimeur, puis pilote de bateau à vapeur sur le grand fleuve. Il devient ensuite journaliste et se fait connaître par ses récits pleins d\'humour.',
    'Adulte, il se souvient de son enfance au bord de l\'eau. Il invente la petite ville de Saint-Pétersbourg, qui ressemble beaucoup à Hannibal. Dans sa préface, il explique que la plupart des aventures du livre sont vraiment arrivées, à lui ou à ses camarades d\'école.',
    'Le roman paraît en 1876. Il devient l\'un des romans américains les plus lus, par les enfants comme par les adultes. Quelques années plus tard, Twain donne la parole à l\'ami de Tom dans un autre livre célèbre : Les Aventures de Huckleberry Finn.'
  ],
  avant: {
    resume: 'Tom Sawyer vit chez sa tante Polly, dans une petite ville au bord du Mississippi. Il déteste l\'école, les bains du dimanche et les corvées, mais il adore les jeux de pirates, les trésors cachés et les plans compliqués. Un samedi d\'été, sa tante lui donne une palissade entière à repeindre.',
    conseils: [
      'Le premier chapitre est très drôle : observe comment Tom se tire d\'affaire, toujours avec une idée d\'avance.',
      'Chaque chapitre ou presque raconte une nouvelle bêtise. Tu peux en lire un ou deux par soir, comme des histoires presque indépendantes.',
      'Le narrateur se moque gentiment des adultes et des enfants. Cherche les phrases où il fait un clin d\'œil au lecteur.',
      'Huck parle comme un garçon qui n\'est jamais allé à l\'école. Lis ses répliques à voix haute pour mieux l\'entendre.'
    ],
    personnages: [
      { nom: 'Tom Sawyer', alias: 'le héros, un garçon malicieux', role: 'Un garçon plein d\'imagination, qui préfère l\'aventure aux leçons et trouve toujours une ruse.', emoji: '🧢' },
      { nom: 'Tante Polly', alias: 'la tante qui élève Tom', role: 'Une vieille dame au grand cœur, qui gronde Tom souvent mais l\'aime tendrement.', emoji: '👓' },
      { nom: 'Sid', alias: 'le demi-frère de Tom', role: 'Un garçon sage et un peu rapporteur, tout le contraire de Tom.', emoji: '📘' },
      { nom: 'Huckleberry Finn', alias: 'Huck, l\'ami de Tom', role: 'Un garçon qui vit libre, sans école ni maison bien à lui. Les enfants l\'admirent en secret.', emoji: '🎣' },
      { nom: 'Becky Thatcher', alias: 'la nouvelle venue', role: 'Une fillette blonde qui arrive en ville. Tom veut à tout prix l\'impressionner.', emoji: '🎀' },
      { nom: 'Joe Harper', alias: 'le compagnon de jeux', role: 'Un camarade de Tom, toujours prêt à jouer aux soldats ou aux brigands.', emoji: '🪵' }
    ],
    glossaire: [
      { mot: 'palissade', def: 'clôture faite de planches de bois posées côte à côte' },
      { mot: 'école buissonnière', def: 'faire l\'école buissonnière, c\'est aller se promener au lieu d\'aller en classe' },
      { mot: 'radeau', def: 'embarcation plate faite de troncs ou de planches attachés ensemble' },
      { mot: 'bateau à vapeur', def: 'navire poussé par une machine qui brûle du bois ou du charbon pour faire tourner de grandes roues' }
    ]
  },
  pendant: [
    { partie: 'Les premiers chapitres', reperes: 'Tom à la maison, à l\'école et à l\'église. Note toutes ses ruses pour échapper aux corvées, et regarde comment il essaie d\'attirer l\'attention de Becky.' },
    { partie: 'Le milieu du livre', reperes: 'Tom, Huck et Joe Harper rêvent de devenir pirates et de vivre libres, loin des adultes. Observe la vie au bord du fleuve : la baignade, la pêche, les nuits à la belle étoile.' },
    { partie: 'La fin de l\'été', reperes: 'Les jours de classe et de vacances se succèdent. Regarde comment Tom grandit un peu, sans perdre son goût pour le jeu et l\'imagination.' }
  ],
  apres: {
    questions: [
      'Tom ment, fait des bêtises et désobéit souvent. Pourquoi, malgré tout, est-il si attachant ?',
      'Aimerais-tu avoir la liberté de Huck ? Qu\'est-ce qui te plairait, et qu\'est-ce qui te manquerait ?',
      'Quelle bêtise de Tom t\'a fait le plus rire ? En as-tu déjà fait une du même genre ?'
    ],
    aime: [
      { id: 'prince-pauvre', pourquoi: 'Même auteur, même humour : un garçon pauvre et un prince échangent leurs vies dans le Londres d\'autrefois.' },
      { id: 'guerre-boutons', pourquoi: 'Une autre bande de garçons qui préfère la bagarre et les jeux dans les bois aux leçons de l\'école.' }
    ],
    pasaime: [
      { id: 'ile-tresor', pourquoi: 'Trop de bêtises et pas assez d\'action ? Un vrai voyage en mer, une carte et un trésor.' },
      { id: 'emile-detectives', pourquoi: 'Envie d\'une histoire plus resserrée ? Une bande d\'enfants mène l\'enquête dans les rues de Berlin.' }
    ]
  },
  quiz: [
    { q: 'Comment Tom évite-t-il de peindre lui-même presque toute la palissade ?', choix: ['il fait croire que c\'est un plaisir', 'il paie un ouvrier avec ses billes', 'il fait semblant d\'être malade', 'il oblige Sid à le faire'], ok: 0 },
    { q: 'Où Tom, Huck et Joe Harper partent-ils vivre comme des pirates ?', choix: ['sur une île du fleuve', 'dans le grenier de tante Polly', 'sur le toit de l\'école', 'dans un moulin abandonné'], ok: 0 },
    { q: 'Comment s\'appelle le grand ami de Tom, qui ne va pas à l\'école ?', choix: ['Huckleberry Finn', 'Joe Harper', 'Sid Sawyer', 'Ben Rogers'], ok: 0 }
  ],
  carte: { nom: 'Mark Twain', dates: '1835-1910', fait: 'Né l\'année du passage de la comète de Halley, il avait annoncé qu\'il partirait avec elle : il est mort en 1910, l\'année de son retour.' }
});
