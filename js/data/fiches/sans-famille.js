/** Fiche complète : Sans famille (Hector Malot). */
LettresBank.fiche('sans-famille', {
  auteur: [
    'Hector Malot naît en 1830 en Normandie. Il étudie le droit, puis choisit d\'écrire. Journaliste et critique, il publie de nombreux romans pour les adultes avant de se tourner vers la jeunesse.',
    'Sans famille paraît en 1878. Malot le dédie à sa fille Lucie : il a pensé à elle tout au long de l\'écriture. Il veut un livre où un enfant apprend la vie en voyageant.',
    'Pour écrire, il se documente sur les métiers et les régions de France : les villages, les routes, les grandes villes, les métiers d\'autrefois. Le roman est aussi un grand voyage à travers le pays.',
    'Le succès est immédiat et durable. Le livre est traduit dans de nombreuses langues, adapté au cinéma et en dessin animé. Plus tard, Malot écrit En famille, l\'histoire d\'une orpheline courageuse.'
  ],
  avant: {
    resume: 'Rémi a huit ans et vit heureux au village de Chavanon, auprès de mère Barberin qu\'il adore. Un jour, il apprend qu\'il a été trouvé tout bébé. Peu après, il doit partir sur les routes avec Vitalis, un vieux musicien ambulant, son singe et ses trois chiens.',
    conseils: [
      'C\'est Rémi qui raconte, des années plus tard. Ses mots sont simples et vrais : laisse-toi porter par sa voix.',
      'Le roman est long et se divise en deux parties. Lis-le par étapes, comme un voyage, en suivant les villes sur une carte de France.',
      'Certains passages sont tristes. Ne t\'arrête pas : Rémi trouve toujours de quoi repartir, et c\'est ce qui rend le livre si fort.',
      'Repère tout ce que Rémi apprend en chemin : lire, jouer de la musique, compter sur ses amis. C\'est lui qui grandit sous tes yeux.'
    ],
    personnages: [
      { nom: 'Rémi', alias: 'c\'est lui qui raconte', role: 'Un garçon de huit ans, sensible et courageux, qui découvre le monde sur les routes.', emoji: '👦' },
      { nom: 'Mère Barberin', alias: 'la femme qui a élevé Rémi', role: 'Une paysanne tendre et dévouée, qui aime Rémi comme son propre fils.', emoji: '💛' },
      { nom: 'Vitalis', alias: 'le vieux musicien ambulant', role: 'Un homme digne et savant, qui donne des spectacles de village en village et apprend à Rémi à lire.', emoji: '🎻' },
      { nom: 'Joli-Cœur', alias: 'le singe de la troupe', role: 'Un petit singe malicieux et gourmand, toujours prêt à faire des bêtises.', emoji: '🐒' },
      { nom: 'Capi', alias: 'le chien le plus savant de la troupe', role: 'Un caniche intelligent et fidèle, qui devient vite le meilleur ami de Rémi.', emoji: '🐕' },
      { nom: 'Zerbino et Dolce', alias: 'les deux autres chiens savants', role: 'Ils jouent la comédie avec Capi et Joli-Cœur pendant les spectacles.', emoji: '🐾' }
    ],
    glossaire: [
      { mot: 'ambulant', def: 'qui se déplace sans cesse d\'un lieu à un autre pour travailler' },
      { mot: 'enfant trouvé', def: 'bébé abandonné, recueilli puis élevé par d\'autres que ses parents' },
      { mot: 'harpe', def: 'instrument de musique à cordes tendues sur un cadre, que l\'on pince avec les doigts' },
      { mot: 'troupe', def: 'groupe d\'artistes qui jouent ensemble des spectacles' }
    ]
  },
  pendant: [
    { partie: 'Le départ de Chavanon', reperes: 'Le village, mère Barberin, puis le départ. Observe ce que Rémi ressent en quittant le seul foyer qu\'il connaît.' },
    { partie: 'Sur les routes avec Vitalis', reperes: 'Les spectacles, les leçons de lecture, la vie au grand air. Note tout ce que Vitalis enseigne à Rémi, et la façon dont il le traite.' },
    { partie: 'Seconde partie', reperes: 'Rémi poursuit sa route et fait de nouvelles rencontres. Suis ses étapes sur une carte et repère ce qui l\'aide à ne jamais renoncer.' }
  ],
  apres: {
    questions: [
      'Qu\'est-ce qui fait une famille, selon toi ? Rémi en a-t-il trouvé une en chemin ?',
      'Quelle leçon de Vitalis te semble la plus précieuse, et pourquoi ?',
      'Rémi ne baisse jamais les bras. Quel moment de son voyage t\'a le plus impressionné ?'
    ],
    passage: { texte: 'Je suis un enfant trouvé.', sens: 'La toute première phrase du roman. Dès la première ligne, on sait ce qui manque à Rémi, et tout le livre avance avec cette question.' },
    aime: [
      { id: 'kachtanka', pourquoi: 'Une petite chienne perdue devient artiste de cirque : la vie de saltimbanque, vue cette fois par un animal.' },
      { id: 'petite-princesse', pourquoi: 'Une autre enfant seule face au monde, qui garde courage et dignité dans les pires moments.' }
    ],
    pasaime: [
      { id: 'heidi', pourquoi: 'Trop long ? Une fillette élevée loin de ses parents, dans une histoire plus courte et lumineuse, au cœur des Alpes suisses.' },
      { id: 'fifi-brindacier', pourquoi: 'Trop triste ? Une fillette qui vit seule avec son cheval et son singe, et qui rit de tout.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le chien le plus savant de la troupe de Vitalis ?', choix: ['Capi', 'Zerbino', 'Pataud', 'Médor'], ok: 0 },
    { q: 'Quel animal est Joli-Cœur ?', choix: ['un singe', 'un perroquet', 'un chien', 'un ours'], ok: 0 },
    { q: 'Quel cadeau Rémi rêve-t-il d\'offrir à mère Barberin ?', choix: ['une vache', 'une chèvre', 'une horloge', 'un manteau'], ok: 0 }
  ],
  carte: { nom: 'Hector Malot', dates: '1830-1907', fait: 'Auteur de nombreux romans, il a aussi écrit En famille, en 1893, l\'histoire d\'une jeune orpheline pleine de courage.' }
});
