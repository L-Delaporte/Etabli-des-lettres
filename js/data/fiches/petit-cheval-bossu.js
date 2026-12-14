/** Fiche complète : Le Petit Cheval bossu (Piotr Erchov). */
LettresBank.fiche('petit-cheval-bossu', {
  auteur: [
    'Piotr Erchov naît en 1815 en Sibérie, très loin de Moscou et de Saint-Pétersbourg. Enfant, il entend les contes que l\'on raconte dans les villages, au coin du poêle, pendant les longs hivers.',
    'Il écrit Le Petit Cheval bossu quand il est encore étudiant à l\'université de Saint-Pétersbourg, vers l\'âge de dix-neuf ans. Le début paraît dans une revue en 1834, puis le conte entier sort en livre la même année.',
    'Le conte est écrit en vers courts et rythmés, avec la langue vive des conteurs populaires. Le succès est immense. La censure du tsar fait pourtant couper certains vers, et le texte complet ne revient que des années plus tard.',
    'Erchov retourne ensuite dans sa Sibérie natale, où il devient professeur à Tobolsk. Il écrira d\'autres poèmes, mais c\'est ce conte de jeunesse que les enfants russes connaissent encore par cœur.'
  ],
  avant: {
    resume: 'Un vieux paysan a trois fils. Chaque nuit, quelqu\'un piétine son champ de blé. Les frères doivent monter la garde à tour de rôle. Quand vient le tour d\'Ivan, le cadet que tout le monde prend pour un nigaud, il découvre une jument blanche aux pouvoirs étonnants.',
    conseils: [
      'C\'est un conte en vers : lis-le à voix haute, le rythme t\'emportera comme une chanson.',
      'Le conte a trois parties. Lis-en une par jour, comme une veillée en trois soirs.',
      'Les vers courts vont vite. Si un mot ancien t\'arrête, continue : le sens revient avec la suite.',
      'Les traductions diffèrent beaucoup. Certaines gardent les rimes, d\'autres passent en prose : choisis celle qui te plaît à l\'oreille.'
    ],
    personnages: [
      { nom: 'Ivan', alias: 'Ivanouchka, le cadet, « Ivan le nigaud »', role: 'Le plus jeune des trois frères. On le croit sot, il aime dormir près du poêle, mais il a bon cœur et de la chance.', emoji: '🧑‍🌾' },
      { nom: 'Les deux frères aînés', alias: 'Danilo et Gavrilo', role: 'L\'un se croit malin, l\'autre fait comme lui. Ils se moquent volontiers de leur petit frère.', emoji: '👬' },
      { nom: 'La jument blanche', alias: 'la cavale magique', role: 'Une jument merveilleuse qui vient la nuit dans le champ du vieux paysan.', emoji: '🐎' },
      { nom: 'Le petit cheval bossu', alias: 'Koniok-gorbounok, le cheval aux longues oreilles', role: 'Tout petit, avec deux bosses et de très grandes oreilles. Il n\'est pas beau, mais il est fidèle et très malin.', emoji: '🐴' },
      { nom: 'Le tsar', alias: 'le souverain de la capitale', role: 'Un roi capricieux, qui aime ce qui brille et qui croit que tout lui est dû.', emoji: '👑' }
    ],
    glossaire: [
      { mot: 'tsar', def: 'titre de l\'empereur de Russie, souverain qui commande seul à tout le pays' },
      { mot: 'cadet', def: 'le plus jeune des enfants d\'une même famille' },
      { mot: 'oiseau de feu', def: 'oiseau des contes russes dont les plumes brillent comme des flammes, même dans la nuit' },
      { mot: 'écurie', def: 'bâtiment où l\'on loge et soigne les chevaux' },
      { mot: 'isba', def: 'maison de paysan russe, construite en rondins de bois' }
    ]
  },
  pendant: [
    { partie: 'Première partie', reperes: 'Au village, puis sur la route de la capitale. Observe comment chaque frère monte la garde, et ce que la jument laisse à Ivan. Note aussi ce qu\'Ivan trouve en chemin, et ce que lui conseille son petit cheval.' },
    { partie: 'Deuxième partie', reperes: 'Ivan vit maintenant au palais, et quelqu\'un le jalouse. Le tsar lui confie des missions qui semblent impossibles. Regarde comment le petit cheval l\'aide, et ce qu\'Ivan fait de lui-même, sans aide.' },
    { partie: 'Troisième partie', reperes: 'Le voyage le plus lointain, au-delà de la mer. Le conte devient plus merveilleux encore : savoure les images, les créatures géantes et les paysages venus tout droit des légendes russes.' }
  ],
  apres: {
    questions: [
      'Ivan passe pour un nigaud. L\'est-il vraiment, d\'après toi ? Qu\'est-ce qui fait sa force ?',
      'Le petit cheval bossu n\'a rien d\'un beau coursier. Pourquoi, à ton avis, le conteur a-t-il choisi un héros pareil ?',
      'Quelle mission du tsar t\'a semblé la plus folle ? Comment l\'aurais-tu accomplie à la place d\'Ivan ?'
    ],
    aime: [
      { id: 'contes-pouchkine', pourquoi: 'D\'autres contes russes en vers, écrits à la même époque : un tsar, un poisson d\'or et un coq qui veille.' },
      { id: 'contes-russes', pourquoi: 'Les contes du peuple russe, où l\'on retrouve des Ivan, des tsars et des animaux qui parlent.' }
    ],
    pasaime: [
      { id: 'munchhausen', pourquoi: 'Les vers t\'ont gêné ? Des exploits tout aussi impossibles, racontés en prose par un baron vantard.' },
      { id: 'hobbit', pourquoi: 'Trop court ? Un long voyage plein d\'humour, où un héros modeste se révèle bien plus courageux que prévu.' }
    ]
  },
  quiz: [
    { q: 'Comment Ivan s\'y prend-il pour attraper la jument ?', choix: ['il saute sur son dos, à l\'envers', 'il lui lance un lasso de corde', 'il l\'attire avec du pain', 'il l\'enferme dans la grange'], ok: 0 },
    { q: 'Que donne la jument à Ivan, en plus du petit cheval bossu ?', choix: ['deux chevaux noirs à crinière d\'or', 'un coffre rempli de pièces d\'or', 'une bride qui rend invisible', 'une selle brodée d\'argent'], ok: 0 },
    { q: 'Qu\'est-ce qu\'Ivan trouve en chemin et qui brille dans la nuit ?', choix: ['une plume de l\'oiseau de feu', 'une couronne d\'or', 'une lanterne magique', 'un anneau de diamant'], ok: 0 }
  ],
  carte: { nom: 'Piotr Erchov', dates: '1815-1869', fait: 'Il a écrit ce conte en vers à dix-neuf ans environ, alors qu\'il était encore étudiant. Ce fut le grand succès de sa vie.' }
});
