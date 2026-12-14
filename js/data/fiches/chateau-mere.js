/** Fiche complète : Le Château de ma mère (Marcel Pagnol). */
LettresBank.fiche('chateau-mere', {
  auteur: [
    'Marcel Pagnol naît en 1895 à Aubagne. Après une carrière de professeur, il devient l\'un des auteurs de théâtre les plus joués de son temps, puis un cinéaste qui tourne ses films en Provence, avec les gens et les paysages de son enfance.',
    'Passé la soixantaine, il décide de raconter ses souvenirs. Le Château de ma mère paraît en 1957, juste après La Gloire de mon père. Les deux livres forment le début de ses « Souvenirs d\'enfance », complétés plus tard par Le Temps des secrets.',
    'Pagnol écrit comme il parle : des phrases vives, des dialogues savoureux, un humour tendre. Il raconte l\'enfant qu\'il a été, mais avec le sourire de l\'homme qu\'il est devenu.',
    'Le livre devient un classique des écoles. En 1990, le cinéaste Yves Robert adapte les deux premiers volumes au cinéma, et les films font découvrir les collines du Garlaban à des millions de spectateurs.'
  ],
  avant: {
    resume: 'Les vacances dans les collines de Provence touchent à leur fin, et Marcel n\'a aucune envie de rentrer à Marseille. Dans la garrigue, il vient de rencontrer Lili, un petit paysan qui connaît tous les secrets des collines. Une amitié commence.',
    conseils: [
      'C\'est la suite directe de La Gloire de mon père. Si tu ne l\'as pas lu, tu peux commencer ici, mais les deux livres se répondent.',
      'Comme dans le premier volume, c\'est Marcel adulte qui raconte. Repère les moments où il se moque gentiment de l\'enfant qu\'il était.',
      'Lis certains dialogues à voix haute : la façon de parler de Lili et de l\'oncle Jules fait tout le charme du livre.',
      'Les chapitres sont courts. Tu peux en lire deux ou trois par soir, comme on écoute un conteur.'
    ],
    personnages: [
      { nom: 'Marcel', alias: 'c\'est lui qui raconte', role: 'Un garçon rêveur, qui ne vit plus que pour les collines et la liberté des vacances.', emoji: '👦' },
      { nom: 'Lili des Bellons', alias: 'le nouvel ami de Marcel', role: 'Un petit paysan des collines, malin et généreux, qui sait poser des pièges et trouver les sources.', emoji: '🌿' },
      { nom: 'Joseph', alias: 'le père de Marcel, instituteur', role: 'Un maître d\'école droit et sérieux, qui tient beaucoup aux règles et à l\'honnêteté.', emoji: '📚' },
      { nom: 'Augustine', alias: 'la mère de Marcel', role: 'Douce et attentive, elle veille sur ses enfants avec tendresse.', emoji: '💐' },
      { nom: 'Paul', alias: 'le petit frère de Marcel', role: 'Un petit garçon joyeux, qui suit son grand frère et Lili dans leurs expéditions.', emoji: '🧒' },
      { nom: 'L\'oncle Jules', alias: 'le mari de la tante Rose', role: 'Un compagnon de chasse jovial et bavard, toujours de bonne humeur.', emoji: '🎩' }
    ],
    glossaire: [
      { mot: 'bartavelle', def: 'grosse perdrix des montagnes et des collines du Midi, très recherchée par les chasseurs' },
      { mot: 'garrigue', def: 'terre sèche et pierreuse de Provence, couverte d\'arbustes et d\'herbes parfumées' },
      { mot: 'canal', def: 'cours d\'eau creusé par les hommes pour transporter l\'eau d\'un endroit à un autre' },
      { mot: 'garde', def: 'homme payé pour surveiller une propriété et empêcher les inconnus d\'y entrer' }
    ]
  },
  pendant: [
    { partie: 'La fin de l\'été', reperes: 'Marcel découvre les collines avec Lili : les pièges, les sources, les chemins secrets. Observe tout ce que Lili lui apprend, et ce que Marcel lui apporte en retour.' },
    { partie: 'Le retour en ville', reperes: 'Il faut rentrer à Marseille et retrouver l\'école. Note comment Marcel vit ce changement, et ce qu\'il garde en lui des collines.' },
    { partie: 'Les week-ends à la campagne', reperes: 'La famille trouve un moyen de revenir plus souvent dans les collines, mais le chemin est long. Repère les ruses, les peurs et les fous rires de ces grandes marches.' }
  ],
  apres: {
    questions: [
      'Lili et Marcel ne viennent pas du même monde, et pourtant ils deviennent inséparables. Qu\'est-ce qui les rapproche, selon toi ?',
      'Joseph tient beaucoup à l\'honnêteté. Comprends-tu ses hésitations pendant les marches vers les collines ?',
      'Quel souvenir de vacances aimerais-tu raconter comme le fait Pagnol, avec humour et tendresse ?'
    ],
    aime: [
      { id: 'gloire-pere', pourquoi: 'Le premier volume des souvenirs de Marcel : la famille, les collines et l\'admiration d\'un fils pour son père.' },
      { id: 'enfant-riviere', pourquoi: 'En Provence aussi, une grande amitié entre deux garçons, au bord d\'une rivière pleine de mystères.' }
    ],
    pasaime: [
      { id: 'tom-sawyer', pourquoi: 'Envie de plus d\'aventure ? Un garçon et son ami courent les bois et les rives du Mississippi.' },
      { id: 'petit-nicolas', pourquoi: 'Trop de descriptions ? Des histoires courtes et très drôles, racontées par un enfant et sa bande de copains.' }
    ]
  },
  quiz: [
    { q: 'Qui donne à Joseph la clé qui permet de longer le canal ?', choix: ['un de ses anciens élèves', 'le maire du village', 'l\'oncle Jules', 'un garde forestier'], ok: 0 },
    { q: 'Comment s\'appelle la mère de Marcel ?', choix: ['Augustine', 'Rose', 'Isabelle', 'Marie'], ok: 0 },
    { q: 'Que sait faire Lili mieux que personne ?', choix: ['poser des pièges dans les collines', 'jouer du violon', 'conduire une charrette', 'pêcher en mer'], ok: 0 }
  ],
  carte: { nom: 'Marcel Pagnol', dates: '1895-1974', fait: 'Il a tourné la plupart de ses films en Provence, et a même fait construire ses propres studios de cinéma à Marseille.' }
});
