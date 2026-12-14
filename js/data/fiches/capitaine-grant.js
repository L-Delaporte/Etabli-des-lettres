/** Fiche complète : Les Enfants du capitaine Grant (Jules Verne). */
LettresBank.fiche('capitaine-grant', {
  auteur: [
    'Jules Verne a trente-sept ans quand il commence à publier ce roman. Il vient d\'envoyer ses héros au centre de la Terre, puis vers la Lune. Cette fois, il reste à la surface du globe, mais il en fait le tour !',
    'L\'histoire paraît par épisodes dans le Magasin d\'éducation et de récréation, la revue pour la jeunesse de son éditeur Hetzel. Les lecteurs la suivent pendant près de deux ans, de décembre 1865 à décembre 1867. Le livre sort en trois volumes en 1868.',
    'Verne lit beaucoup de récits d\'explorateurs. Il glisse leurs découvertes dans l\'histoire grâce à un personnage de géographe, savant, bavard… et très distrait.',
    'En 1878, le roman devient une pièce de théâtre, jouée à Paris. Verne l\'écrit avec Adolphe d\'Ennery. Elle a moins de succès que celle tirée du Tour du monde en quatre-vingts jours.'
  ],
  avant: {
    resume: 'En 1864, au large de l\'Écosse, l\'équipage du Duncan découvre une bouteille. Elle contient un appel au secours du capitaine Grant, naufragé. L\'eau a effacé une partie du texte : on connaît la latitude, pas la longitude. Ses enfants, Mary et Robert, embarquent avec lord et lady Glenarvan pour le retrouver.',
    conseils: [
      'Garde un planisphère à côté de toi et suis du doigt le 37e parallèle sud : c\'est le fil de toute l\'histoire.',
      'Le roman est long, mais il a trois parties bien séparées. Fais une pause entre deux, comme entre les saisons d\'une série.',
      'Quand le géographe Paganel se lance dans une longue leçon, tu peux la survoler et retrouver l\'action un peu plus loin.',
      'Le livre date des années 1860. Ses descriptions des peuples d\'Australie et de Nouvelle-Zélande sont souvent injustes et blessantes : parles-en avec un adulte.'
    ],
    personnages: [
      { nom: 'Mary Grant', alias: 'la fille du capitaine', role: 'Elle a seize ans. Courageuse et réfléchie, elle veille sur son petit frère.', emoji: '👧' },
      { nom: 'Robert Grant', alias: 'le fils du capitaine', role: 'Il a douze ans. Vif et décidé, il veut absolument participer aux recherches.', emoji: '👦' },
      { nom: 'Lord Edward Glenarvan', alias: 'le propriétaire du Duncan', role: 'Un Écossais généreux, qui met son bateau au service des enfants Grant.', emoji: '⚓' },
      { nom: 'Lady Helena', alias: 'la femme de lord Glenarvan', role: 'Elle accueille Mary et Robert avec beaucoup de bonté.', emoji: '🌸' },
      { nom: 'Jacques Paganel', alias: 'le géographe français', role: 'Un grand savant, bavard, joyeux et terriblement distrait.', emoji: '🔭' },
      { nom: 'Le major Mac Nabbs', alias: 'le cousin de lord Glenarvan', role: 'Un homme calme, que rien ne semble pouvoir étonner.', emoji: '🧣' }
    ],
    glossaire: [
      { mot: 'latitude', def: 'position d\'un lieu entre l\'équateur et l\'un des pôles' },
      { mot: 'longitude', def: 'position d\'un lieu vers l\'est ou vers l\'ouest, par rapport à une ligne de départ' },
      { mot: 'parallèle', def: 'cercle imaginaire autour de la Terre, qui relie les lieux de même latitude' },
      { mot: 'yacht', def: 'bateau privé, fait pour voyager par plaisir' },
      { mot: 'pampa', def: 'immense plaine couverte d\'herbe, en Amérique du Sud' }
    ]
  },
  pendant: [
    { partie: 'Première partie', reperes: 'De l\'Écosse à l\'Amérique du Sud. Relis bien le message abîmé au début : que peut-on compléter ? Observe ensuite comment le paysage change, des montagnes aux grandes plaines.' },
    { partie: 'Deuxième partie', reperes: 'Cap sur l\'océan Indien et l\'Australie. Le groupe voyage autrement que dans la première partie. Note les animaux et les plantes qui étonnent les voyageurs.' },
    { partie: 'Troisième partie', reperes: 'Le voyage continue en Nouvelle-Zélande. Quelques chapitres sont durs, surtout le douzième : tu peux les survoler. Regarde comment le groupe reste uni.' }
  ],
  apres: {
    questions: [
      'Un même message peut se lire de plusieurs façons. As-tu déjà mal compris un texte ou une consigne ? Que s\'est-il passé ?',
      'Paganel se trompe souvent, et pourtant tout le monde l\'aime. Pourquoi, à ton avis ?',
      'Quel pays traversé aimerais-tu voir en vrai ? Qu\'est-ce qui a changé depuis l\'époque du roman ?'
    ],
    aime: [
      { id: 'michel-strogoff', pourquoi: 'Encore un grand trajet à suivre sur la carte, cette fois à travers toute la Russie.' },
      { id: 'enleve', pourquoi: 'Un jeune Écossais, un navire et une longue marche dans les montagnes : l\'aventure est au rendez-vous.' }
    ],
    pasaime: [
      { id: 'riviere-envers', pourquoi: 'Trop long ? Voici une quête plus courte, pleine de pays inventés et de rencontres tendres.' },
      { id: 'saga-erik', pourquoi: 'Trop de leçons de géographie ? Des Vikings partent vers des terres inconnues, en quelques pages.' }
    ]
  },
  quiz: [
    { q: 'Où se trouve la bouteille qui contient le message ?', choix: ['dans le ventre d\'un requin', 'sur une plage', 'dans une grotte', 'au fond d\'un coffre'], ok: 0 },
    { q: 'Quelle langue Paganel a-t-il apprise par erreur, en croyant étudier l\'espagnol ?', choix: ['le portugais', 'l\'italien', 'le latin', 'l\'anglais'], ok: 0 },
    { q: 'Quel est le métier de Jacques Paganel ?', choix: ['géographe', 'médecin', 'cuisinier', 'peintre'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Son père voulait qu\'il prenne sa place comme homme de loi à Nantes. Après ses études de droit, il a préféré écrire.' }
});
