/** Fiche complète : Dachenka ou la Vie d'un chiot (Karel Čapek). */
LettresBank.fiche('dachenka', {
  auteur: [
    'Karel Čapek naît en 1890 en Bohême, une région qui fait aujourd\'hui partie de la Tchéquie. Fils de médecin, il devient journaliste à Prague, puis romancier et auteur de pièces de théâtre.',
    'Il est célèbre dans le monde entier pour une pièce de 1920 où apparaissent des êtres artificiels qu\'il appelle « robots ». C\'est son frère Josef, peintre, qui lui a soufflé ce mot.',
    'Čapek aime son jardin, les chats et les chiens. Quand sa chienne fox-terrier a des petits, il observe l\'une d\'eux, Dachenka, jour après jour. Il la dessine, la photographie et écrit sur elle. Le livre paraît en 1933.',
    'Le livre mélange un récit, des dessins de l\'auteur, des photos et des contes pour chiens. C\'est devenu l\'un des livres pour enfants les plus aimés en Tchéquie.'
  ],
  avant: {
    resume: 'Elle est née toute petite, et elle ne sait encore rien faire. Puis Dachenka ouvre les yeux, apprend à marcher, à jouer, à tout mordiller. Son maître, un écrivain, raconte comment elle grandit, avec humour et beaucoup de tendresse.',
    conseils: [
      'Le livre est court et se lit en une ou deux soirées. Tu peux aussi le lire par petits morceaux.',
      'Regarde bien les dessins et les photos : ils sont de Čapek lui-même et font partie du plaisir.',
      'Les contes pour Dachenka sont parfaits pour lire à voix haute, à un petit frère, à une petite sœur… ou à ton chien !',
      'Le nom s\'écrit Dášeňka en tchèque. Selon les traductions, tu trouveras Dachenka ou Dashenka.'
    ],
    personnages: [
      { nom: 'Dachenka', alias: 'Dášeňka en tchèque, une chienne fox-terrier', role: 'Une petite chienne curieuse, joueuse et pleine d\'énergie, qui découvre le monde.', emoji: '🐶' },
      { nom: 'Le maître', alias: 'l\'écrivain, qui raconte', role: 'Il observe Dachenka avec patience, la dessine et la photographie. Il s\'amuse de toutes ses bêtises.', emoji: '✍️' },
      { nom: 'La mère de Dachenka', alias: 'une chienne fox-terrier de la maison', role: 'Une maman attentive, qui veille sur ses chiots et leur apprend la vie de chien.', emoji: '🐕' },
      { nom: 'Les chiens des contes', alias: 'les héros des histoires pour Dachenka', role: 'Des chiens d\'autrefois, dans des contes inventés pour que Dachenka se tienne tranquille.', emoji: '📖' }
    ],
    glossaire: [
      { mot: 'fox-terrier', def: 'petit chien vif et courageux, au poil blanc taché, élevé autrefois pour chasser le renard' },
      { mot: 'chiot', def: 'jeune chien qui n\'a pas encore fini de grandir' },
      { mot: 'portée', def: 'ensemble des petits nés en même temps d\'une même mère' },
      { mot: 'Bohême', def: 'région d\'Europe centrale, autour de Prague, qui fait partie de la Tchéquie' }
    ]
  },
  pendant: [
    { partie: 'La vie d\'un chiot', reperes: 'Dachenka naît et grandit. Observe comment l\'auteur raconte chaque progrès, comme s\'il s\'agissait d\'un exploit. Regarde aussi les dessins : ils montrent ce que les mots disent.' },
    { partie: 'Les contes pour Dachenka', reperes: 'Pour qu\'elle reste sage, son maître lui invente des contes de chiens. Ils sont drôles et un peu farfelus. Amuse-toi à deviner pourquoi les chiens font ceci ou cela, d\'après ces histoires.' }
  ],
  apres: {
    questions: [
      'Quelle bêtise de Dachenka t\'a le plus fait rire ? En connais-tu d\'autres, faites par un animal ?',
      'L\'auteur regarde sa chienne avec beaucoup d\'attention. Qu\'as-tu appris sur la façon dont un chiot grandit ?',
      'Si tu devais inventer un conte pour faire tenir tranquille un animal, de quoi parlerait-il ?'
    ],
    aime: [
      { id: 'kachtanka', pourquoi: 'Une autre jeune chienne, perdue dans une grande ville russe, racontée avec tendresse par Tchekhov.' },
      { id: 'chat-perche', pourquoi: 'Des animaux de la ferme qui parlent et deux petites filles : des contes drôles et tendres.' }
    ],
    pasaime: [
      { id: 'winnie', pourquoi: 'Envie d\'aventures plutôt que d\'observations ? Un ourson et ses amis, dans une forêt anglaise.' },
      { id: 'contes-nemcova', pourquoi: 'Envie de vraie magie ? D\'autres contes venus de Tchéquie, avec des princesses et des sortilèges.' }
    ]
  },
  quiz: [
    { q: 'De quelle race est Dachenka ?', choix: ['fox-terrier', 'caniche', 'berger allemand', 'teckel'], ok: 0 },
    { q: 'Qui raconte la vie de Dachenka ?', choix: ['son maître, un écrivain', 'sa mère', 'un chat de la maison', 'Dachenka elle-même'], ok: 0 },
    { q: 'Pourquoi le maître raconte-t-il des contes à Dachenka ?', choix: ['pour qu\'elle reste sage', 'pour l\'endormir le soir', 'pour lui apprendre à lire', 'pour la consoler'], ok: 0 }
  ],
  carte: { nom: 'Karel Čapek', dates: '1890-1938', fait: 'Il a rendu célèbre le mot « robot », inventé par son frère Josef pour une pièce de théâtre de 1920.' }
});
