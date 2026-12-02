/** Fiche complète : Un chant de Noël (Charles Dickens). */
LettresBank.fiche('chant-noel', {
  auteur: [
    'Charles Dickens naît en 1812 à Portsmouth, en Angleterre. Quand il a douze ans, sa famille connaît de graves difficultés d\'argent, et il doit travailler dans une fabrique. Il n\'oubliera jamais ce que vivent les enfants pauvres.',
    'Devenu journaliste, puis romancier, il est déjà très célèbre en 1843. Cette année-là, il est frappé par la misère qu\'il voit à Londres et veut écrire un livre qui touche le cœur des lecteurs, juste à temps pour les fêtes.',
    'Un chant de Noël paraît le 19 décembre 1843. Le petit livre se vend aussitôt très bien et devient une tradition : chaque année, on le relit, on le joue au théâtre et, plus tard, on l\'adapte au cinéma.',
    'Dickens aimait tant cette histoire qu\'il la lisait lui-même en public, devant des salles combles. Il prenait la voix de chaque personnage, comme un acteur.'
  ],
  avant: {
    resume: 'Londres, la veille de Noël. Ebenezer Scrooge, un vieil homme d\'affaires très riche et très avare, travaille dans son bureau glacé. Il refuse toutes les invitations et grogne contre la fête. Mais cette nuit, des visiteurs bien étranges l\'attendent chez lui.',
    conseils: [
      'Le livre est court : cinq parties, qu\'on peut lire en un ou deux soirs, idéalement pendant l\'Avent.',
      'Dickens a appelé chaque partie un « couplet » (ou une « strophe », selon les traductions), comme dans une chanson de Noël.',
      'Les premières pages décrivent longuement Scrooge et son associé : accroche-toi, l\'histoire décolle très vite.',
      'C\'est un texte merveilleux à lire à voix haute, en famille, en changeant de voix pour chaque personnage.'
    ],
    personnages: [
      { nom: 'Ebenezer Scrooge', alias: 'le vieil avare', role: 'Un homme d\'affaires riche, froid et grincheux, qui ne pense qu\'à l\'argent.', emoji: '🎩' },
      { nom: 'Bob Cratchit', alias: 'l\'employé de Scrooge', role: 'Un employé mal payé, qui travaille dans le froid mais garde sa bonne humeur.', emoji: '🖋️' },
      { nom: 'Fred', alias: 'le neveu de Scrooge', role: 'Un jeune homme joyeux qui invite chaque année son oncle à fêter Noël.', emoji: '🎄' },
      { nom: 'Jacob Marley', alias: 'l\'ancien associé de Scrooge', role: 'Disparu depuis sept ans, il revient voir Scrooge sous la forme d\'un esprit.', emoji: '👻' }
    ],
    glossaire: [
      { mot: 'avare', def: 'personne qui garde son argent pour elle et refuse de le dépenser ou de le partager' },
      { mot: 'associé', def: 'personne avec qui l\'on dirige une même affaire, une même entreprise' },
      { mot: 'spectre', def: 'fantôme, esprit qui apparaît aux vivants' },
      { mot: 'couplet', def: 'partie d\'une chanson ; ici, chacune des cinq parties du livre' }
    ]
  },
  pendant: [
    { partie: 'Premier couplet', reperes: 'Une journée au bureau de Scrooge, la veille de Noël, puis une nuit pas comme les autres. Observe comment Scrooge parle aux gens qui viennent le voir.' },
    { partie: 'Deuxième couplet', reperes: 'Un premier esprit emmène Scrooge dans son passé. Regarde l\'enfant et le jeune homme qu\'il a été : te paraissent-ils si différents du vieil avare ?' },
    { partie: 'Troisième couplet', reperes: 'Un deuxième esprit montre à Scrooge comment les autres fêtent Noël, riches ou pauvres. Observe ce que Scrooge ressent en regardant.' },
    { partie: 'Quatrième et cinquième', reperes: 'Le dernier esprit, puis le matin de Noël. Lis lentement et demande-toi, à chaque page, ce que Scrooge comprend.' }
  ],
  apres: {
    questions: [
      'Penses-tu qu\'une personne peut vraiment changer ? Qu\'est-ce qui, d\'après toi, peut aider à changer ?',
      'Quel esprit t\'a le plus marqué, et pourquoi ?',
      'Pour toi, que veut dire « l\'esprit de Noël » ?'
    ],
    aime: [
      { id: 'roi-riviere-or', pourquoi: 'Un autre conte anglais où l\'avarice et la générosité s\'affrontent, avec un peu de magie.' },
      { id: 'casse-noisette', pourquoi: 'Une autre histoire de Noël, où une nuit de fête ouvre la porte d\'un monde merveilleux.' }
    ],
    pasaime: [
      { id: 'prince-pauvre', pourquoi: 'Envie d\'aventure sans fantômes ? Deux garçons échangent leur vie dans le Londres d\'autrefois.' },
      { id: 'pollyanna', pourquoi: 'Trop sombre ? Une fillette qui trouve toujours une raison d\'être joyeuse.' }
    ]
  },
  quiz: [
    { q: 'Quel jour commence l\'histoire ?', choix: ['la veille de Noël', 'le jour de l\'An', 'le premier jour de l\'hiver', 'le jour de Pâques'], ok: 0 },
    { q: 'Comment s\'appelle l\'employé de Scrooge ?', choix: ['Bob Cratchit', 'Jacob Marley', 'Fred', 'Oliver Twist'], ok: 0 },
    { q: 'Qui est Jacob Marley ?', choix: ['l\'ancien associé de Scrooge', 'le neveu de Scrooge', 'le voisin de Scrooge', 'le banquier de Scrooge'], ok: 0 }
  ],
  carte: { nom: 'Charles Dickens', dates: '1812-1870', fait: 'Il lisait lui-même ses livres en public, devant des salles combles, en Angleterre et en Amérique.' }
});
