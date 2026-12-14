/** Fiche complète : Le Temps des secrets (Marcel Pagnol). */
LettresBank.fiche('temps-secrets', {
  auteur: [
    'Marcel Pagnol est déjà un auteur de théâtre et un cinéaste célèbre quand il se met à raconter son enfance. Les deux premiers livres de ses souvenirs plaisent beaucoup, et il continue.',
    'Le Temps des secrets paraît en 1960. Pagnol y parle d\'un âge particulier : celui où l\'on n\'est plus tout à fait un enfant, et où l\'on commence à garder des choses pour soi.',
    'Il s\'inspire de sa propre vie. En 1905, après avoir réussi l\'examen des bourses, ce fils d\'instituteur entre en sixième dans un grand lycée de Marseille.',
    'Pagnol voulait encore écrire la suite. Il ne l\'a jamais terminée, mais elle a été publiée en 1977, après sa mort, sous le titre Le Temps des amours.'
  ],
  avant: {
    resume: 'Les grandes vacances commencent enfin, et Marcel retrouve les collines. Mais son ami Lili doit aider son père aux champs. Un jour, Marcel rencontre Isabelle, une petite fille perdue dans la garrigue, qui se prend pour une reine. Et à la rentrée, le lycée l\'attend.',
    conseils: [
      'C\'est le troisième livre des souvenirs de Pagnol. Commence plutôt par La Gloire de mon père et Le Château de ma mère.',
      'Le livre a deux visages : d\'abord les collines, ensuite le lycée. Fais une pause entre les deux si tu en as envie.',
      'Marcel adulte raconte et sourit du garçon qu\'il était. Repère les moments où il se moque de lui-même.'
    ],
    personnages: [
      { nom: 'Marcel', alias: 'c\'est lui qui raconte', role: 'Un garçon qui grandit, partagé entre ses habitudes et tout ce qu\'il découvre.', emoji: '👦' },
      { nom: 'Lili des Bellons', alias: 'l\'ami des collines', role: 'Fidèle et travailleur, il a moins de temps pour jouer cet été-là.', emoji: '🌿' },
      { nom: 'Isabelle', alias: 'la petite fille de la garrigue', role: 'Fille d\'un poète, elle aime inventer des jeux où elle commande.', emoji: '👑' },
      { nom: 'Joseph', alias: 'le père de Marcel, instituteur', role: 'Il tient à ce que son fils soit bien préparé pour le lycée.', emoji: '📚' },
      { nom: 'Augustine', alias: 'la mère de Marcel', role: 'Douce et attentive, elle veille sur toute la famille.', emoji: '💐' }
    ],
    glossaire: [
      { mot: 'boursier', def: 'élève qui reçoit de l\'argent de l\'État pour pouvoir étudier' },
      { mot: 'demi-pensionnaire', def: 'élève qui déjeune à l\'école et rentre dormir chez lui' },
      { mot: 'étude', def: 'ici, heures où les élèves font leurs devoirs sous la surveillance d\'un adulte' },
      { mot: 'cancre', def: 'mot familier pour un élève qui ne travaille pas et a de mauvaises notes' }
    ]
  },
  pendant: [
    { partie: 'Le retour dans les collines', reperes: 'Marcel retrouve les lieux qu\'il aime. Observe ce qui est resté pareil, et ce qui a changé depuis les vacances d\'avant.' },
    { partie: 'La rencontre d\'Isabelle', reperes: 'Compare la façon dont Marcel la voit et ce que tu comprends, toi, en lisant entre les lignes. C\'est là que se cache l\'humour.' },
    { partie: 'L\'entrée au lycée', reperes: 'Marcel découvre des bâtiments immenses et un professeur par matière. Note ce qui ressemble à ta propre entrée en sixième, et ce qui t\'étonne.' }
  ],
  apres: {
    questions: [
      'Par amitié, jusqu\'où peut-on accepter les caprices de quelqu\'un ? Où placerais-tu la limite ?',
      'Que penses-tu de la façon dont Marcel se conduit avec Lili ?',
      'Quelles différences vois-tu entre le lycée de Marcel et ton collège ?'
    ],
    aime: [
      { id: 'classe-volante', pourquoi: 'Des élèves, des professeurs et de solides amitiés, dans un internat allemand.' },
      { id: 'livre-ami', pourquoi: 'Un autre écrivain se souvient avec malice du petit garçon qu\'il était, à Paris cette fois.' }
    ],
    pasaime: [
      { id: 'ile-tresor', pourquoi: 'Besoin de mouvement ? Jim découvre une carte et part en mer chercher un trésor.' },
      { id: 'perrichon', pourquoi: 'Trop long ? Une pièce de théâtre courte, où un voyage à la montagne tourne à la comédie.' }
    ]
  },
  quiz: [
    { q: 'Sous quel nom le père d\'Isabelle signe-t-il ses poèmes ?', choix: ['Loïs de Montmajour', 'Edmond de Valbonne', 'Jules de Ferrières', 'Victor de Lauris'], ok: 0 },
    { q: 'Dans quel lycée de Marseille Marcel fait-il son entrée ?', choix: ['le lycée Thiers', 'le lycée Mistral', 'le lycée Victor-Hugo', 'le lycée Pasteur'], ok: 0 },
    { q: 'Dans quelle classe Marcel entre-t-il au lycée ?', choix: ['en sixième', 'en troisième', 'en seconde', 'en terminale'], ok: 0 }
  ],
  carte: { nom: 'Marcel Pagnol', dates: '1895-1974', fait: 'À dix-huit ans, il fonde avec des camarades une revue littéraire appelée Fortunio.' }
});
