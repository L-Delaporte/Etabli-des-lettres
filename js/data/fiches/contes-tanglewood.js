/** Fiche complète : Les Contes de Tanglewood (Nathaniel Hawthorne). */
LettresBank.fiche('contes-tanglewood', {
  auteur: [
    'Après le succès du Livre des merveilles, Nathaniel Hawthorne écrit cette suite en 1853. Il vit alors avec sa famille à Concord, près de Boston, dans une maison qu\'il a baptisée « Wayside », « le bord du chemin ».',
    'Dans l\'introduction, il s\'amuse à faire croire que les contes ne sont pas de lui : le jeune Eustace Bright, le conteur du premier livre, serait venu le voir pour lui confier ses nouvelles histoires. Cette fois, les contes se suivent sans les scènes avec les enfants.',
    'La même année, son ami d\'université Franklin Pierce, devenu président des États-Unis, le nomme consul à Liverpool. Hawthorne part pour l\'Angleterre avec sa famille et y reste plusieurs années.',
    'Le nom de Tanglewood, inventé par Hawthorne, a été donné plus tard à un vrai domaine près de Lenox. Il est aujourd\'hui célèbre dans le monde entier pour son grand festival de musique d\'été.'
  ],
  avant: {
    resume: 'Six nouveaux mythes grecs racontés comme des contes : un jeune homme qui part chercher son père, des géants et des hommes minuscules, une mère qui cherche sa fille, un prince en route vers un trésor gardé. Chaque histoire est une aventure complète.',
    conseils: [
      'Chaque conte se lit seul : tu peux commencer par celui dont le titre te tente le plus.',
      'Si tu as aimé Le Livre des merveilles, lis d\'abord l\'introduction : tu y retrouveras Eustace Bright.',
      'Hawthorne utilise les noms latins des dieux : Cérès pour Déméter, Pluton pour Hadès. Ce sont les mêmes personnages.',
      'Les contes sont un peu plus longs que dans le premier livre. Lis-en un ou deux par soir, éventuellement à voix haute.'
    ],
    personnages: [
      { nom: 'Thésée', alias: 'le héros du premier conte', role: 'Un garçon élevé loin de son père, qui part le retrouver à Athènes, prêt à tout pour se montrer digne de lui.', emoji: '🗡️' },
      { nom: 'Cadmus', alias: 'un prince en quête', role: 'Il parcourt le monde avec ses frères à la recherche de leur sœur disparue.', emoji: '🐂' },
      { nom: 'Cérès', alias: 'Déméter chez les Grecs', role: 'La déesse des moissons, qui fait pousser le blé et les fruits sur toute la terre.', emoji: '🌾' },
      { nom: 'Proserpine', alias: 'la fille de Cérès', role: 'Une enfant gaie et confiante, qui aime cueillir des fleurs au bord de la mer.', emoji: '🌸' },
      { nom: 'Jason', alias: 'le héros du dernier conte', role: 'Un jeune prince élevé par un centaure, qui veut reprendre la place qui lui revient.', emoji: '🐏' }
    ],
    glossaire: [
      { mot: 'labyrinthe', def: 'bâtiment fait d\'un réseau compliqué de couloirs, où l\'on se perd facilement' },
      { mot: 'pygmée', def: 'dans les légendes grecques, homme minuscule d\'un peuple imaginaire' },
      { mot: 'grenade', def: 'gros fruit rouge à la peau dure, rempli de petits grains juteux' },
      { mot: 'centaure', def: 'créature de la mythologie grecque, moitié homme et moitié cheval' },
      { mot: 'consul', def: 'représentant d\'un pays dans une ville étrangère, qui aide ses compatriotes sur place' }
    ]
  },
  pendant: [
    { partie: 'Thésée et les Pygmées', reperes: 'Le Minotaure, puis Les Pygmées. Deux contes sur la force et le courage. Compare la manière dont Hawthorne présente les monstres et les géants : fait-il peur, ou fait-il sourire ?' },
    { partie: 'Cadmus et Circé', reperes: 'Les Dents du dragon et Le Palais de Circé. Deux histoires de voyages et d\'épreuves. Repère les animaux et les métamorphoses : ils jouent un grand rôle dans ces récits.' },
    { partie: 'Proserpine et Jason', reperes: 'Les Grains de grenade et La Toison d\'or. Le premier explique à sa façon le retour des saisons ; le second est une grande quête en mer. Observe ce que les héros apprennent en chemin.' }
  ],
  apres: {
    questions: [
      'Quel héros de ce livre t\'a semblé le plus courageux ? Et le plus humain ?',
      'Le conte de Proserpine explique le passage des saisons. Quelle autre explication imaginaire pourrais-tu inventer ?',
      'Hawthorne raconte des mythes vieux de milliers d\'années comme s\'ils étaient d\'hier. Qu\'est-ce qui les rend encore vivants pour toi ?'
    ],
    aime: [
      { id: 'heros-kingsley', pourquoi: 'Thésée et Jason racontés par un autre écrivain du XIXe siècle, plus proche des vieux récits grecs.' },
      { id: 'robin-hood', pourquoi: 'Un autre conteur américain du XIXe siècle qui fait revivre de vieilles légendes avec entrain.' }
    ],
    pasaime: [
      { id: 'contes-grimm', pourquoi: 'Les mythes grecs t\'ont semblé lointains ? Des contes de fées plus courts, venus des villages d\'Allemagne.' },
      { id: 'alice', pourquoi: 'Envie de fantaisie pure ? Une fillette tombe dans un monde absurde et drôle où rien n\'a de sens.' }
    ]
  },
  quiz: [
    { q: 'Quel monstre vit dans le labyrinthe du premier conte ?', choix: ['le Minotaure', 'la Chimère', 'le Cyclope', 'l\'Hydre'], ok: 0 },
    { q: 'Que sème Cadmus dans la terre ?', choix: ['des dents de dragon', 'des grains de blé', 'des pépins de pomme', 'des pièces d\'or'], ok: 0 },
    { q: 'Qui est la mère de Proserpine ?', choix: ['Cérès', 'Junon', 'Vénus', 'Minerve'], ok: 0 }
  ],
  carte: { nom: 'Nathaniel Hawthorne', dates: '1804-1864', fait: 'Son nom de famille s\'écrivait Hathorne : c\'est lui qui, jeune homme, y a ajouté un « w ». Ses livres l\'ont rendu célèbre sous ce nom.' }
});
