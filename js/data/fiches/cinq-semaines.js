/** Fiche complète : Cinq semaines en ballon (Jules Verne). */
LettresBank.fiche('cinq-semaines', {
  auteur: [
    'Jules Verne naît à Nantes en 1828. Il part à Paris étudier le droit, mais il rêve surtout d\'écrire : il compose des pièces de théâtre et des récits, sans grand succès pendant des années.',
    'Passionné de sciences et de géographie, il lit tous les récits d\'explorateurs. À son époque, l\'intérieur de l\'Afrique est encore mal connu des Européens, et les journaux suivent les expéditions qui cherchent les sources du Nil.',
    'Il est ami du photographe Nadar, grand amateur de ballons. Verne imagine alors un voyage en ballon au-dessus de l\'Afrique, avec une invention qui permet de monter et de descendre sans perdre de gaz.',
    'L\'éditeur Pierre-Jules Hetzel publie le roman au tout début de 1863. C\'est le premier roman publié de Verne et un grand succès : il marque le début des « Voyages extraordinaires ».'
  ],
  avant: {
    resume: 'Londres, 1862. Le docteur Samuel Fergusson annonce un projet fou : traverser l\'Afrique d\'est en ouest, en ballon. Les savants applaudissent, les journaux se moquent, son ami Kennedy tente de l\'en dissuader. Mais Fergusson a tout calculé, et rien ne l\'arrêtera.',
    conseils: [
      'Les premiers chapitres présentent le projet et préparent le ballon : un peu de patience, le voyage vaut l\'attente.',
      'Garde une carte de l\'Afrique à côté de toi et suis la route du ballon : lacs, fleuves, montagnes et déserts.',
      'Quand Fergusson explique son invention, ralentis un peu : c\'est elle qui rend le voyage possible.',
      'Le roman date de 1863 : certaines façons de parler des peuples d\'Afrique sont celles de l\'époque et nous choquent aujourd\'hui. Garde ton esprit critique.'
    ],
    personnages: [
      { nom: 'Samuel Fergusson', alias: '« le docteur », le chef de l\'expédition', role: 'Savant et grand voyageur, calme et méthodique. Il a tout prévu, ou presque.', emoji: '🧑‍🔬' },
      { nom: 'Dick Kennedy', alias: 'l\'ami écossais', role: 'Excellent chasseur et ami fidèle de Fergusson. Il trouve le projet beaucoup trop dangereux.', emoji: '🎯' },
      { nom: 'Joe', alias: 'le serviteur de Fergusson', role: 'Joyeux, débrouillard et entièrement dévoué à son maître. Il a une confiance totale en lui.', emoji: '😄' },
      { nom: 'Le Victoria', alias: 'le ballon de l\'expédition', role: 'Un ballon gonflé à l\'hydrogène, équipé d\'un système inventé par Fergusson.', emoji: '🎈' }
    ],
    glossaire: [
      { mot: 'aérostat', def: 'appareil qui s\'élève dans l\'air parce qu\'il est plus léger que lui, comme un ballon' },
      { mot: 'lest', def: 'charge, souvent du sable, que l\'on jette pour alléger le ballon et le faire monter' },
      { mot: 'nacelle', def: 'panier accroché sous le ballon, où voyagent les passagers' },
      { mot: 'hydrogène', def: 'gaz très léger qui sert à gonfler le ballon' },
      { mot: 'Société de géographie', def: 'association de savants qui finance et étudie les voyages d\'exploration' }
    ]
  },
  pendant: [
    { partie: 'Londres et les préparatifs', reperes: 'Fergusson présente son projet et prépare le ballon. Observe les réactions : savants, journalistes, Kennedy. Essaie de comprendre son invention.' },
    { partie: 'Le départ de Zanzibar', reperes: 'Le ballon s\'élève enfin au-dessus de la côte africaine. Note les premières sensations des voyageurs et ce qu\'ils voient d\'en haut.' },
    { partie: 'Au cœur du continent', reperes: 'Le voyage avance au gré des vents, au-dessus de régions que les Européens connaissaient mal. Repère chaque étape sur une carte et observe comment le trio se tire d\'affaire.' }
  ],
  apres: {
    questions: [
      'Qui préfères-tu des trois voyageurs : le savant, le chasseur ou le serviteur joyeux ? Pourquoi ?',
      'Aimerais-tu voir le monde depuis un ballon ? Quel paysage voudrais-tu survoler ?',
      'Ce roman parle de l\'Afrique telle que les Européens l\'imaginaient en 1863. Qu\'est-ce qui a changé dans notre regard depuis ?'
    ],
    aime: [
      { id: 'tour-du-monde', pourquoi: 'Encore Jules Verne et un voyage fou : cette fois, le tour de la Terre, en course contre la montre.' },
      { id: 'nils', pourquoi: 'Toi aussi tu as aimé voir le monde d\'en haut ? Un garçon traverse la Suède sur le dos d\'une oie.' }
    ],
    pasaime: [
      { id: 'kensuke', pourquoi: 'Trop de sciences et de calculs ? Une île, une rencontre et une belle amitié, racontées simplement.' },
      { id: 'tartarin', pourquoi: 'Trop sérieux ? Un vantard part chasser le lion en Algérie : on rit à chaque page.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le ballon du docteur Fergusson ?', choix: ['le Victoria', 'le Nautilus', 'le Géant', 'l\'Albatros'], ok: 0 },
    { q: 'D\'où part le ballon pour traverser l\'Afrique ?', choix: ['de l\'île de Zanzibar', 'du Caire', 'd\'Alger', 'de Dakar'], ok: 0 },
    { q: 'Quelle est la grande spécialité de Dick Kennedy ?', choix: ['la chasse', 'la cuisine', 'la peinture', 'la musique'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Cinq semaines en ballon est son premier roman publié. Son succès marque le début d\'une longue collaboration avec l\'éditeur Hetzel.' }
});
