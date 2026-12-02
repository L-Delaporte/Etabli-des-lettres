/** Fiche complète : Le Pañchatantra (attribué à Vishnu Sharma). */
LettresBank.fiche('panchatantra', {
  auteur: [
    'Le Pañchatantra a été composé en sanskrit, la langue savante de l\'Inde ancienne, il y a très longtemps : sans doute au début de notre ère, mais on ne connaît pas sa date exacte. Le livre lui-même dit qu\'il a été raconté par un vieux sage, Vishnu Sharma.',
    'C\'est un livre pour apprendre à bien se conduire et à bien gouverner. Son nom veut dire « les cinq livres » : il est divisé en cinq parties, chacune construite autour d\'une grande leçon.',
    'Ces fables ont fait un immense voyage. Au VIe siècle, elles sont traduites en persan, puis en arabe sous le titre Kalila et Dimna, du nom de deux chacals du premier livre. De là, elles gagnent l\'Europe.',
    'En France, on les a connues sous le nom de « fables de Pilpay ». Jean de La Fontaine les a lues et dit lui-même qu\'il doit beaucoup à ce sage indien pour son second recueil de fables.'
  ],
  avant: {
    resume: 'Un roi désespère : ses trois fils refusent d\'apprendre quoi que ce soit. Un vieux sage relève le défi et promet de les rendre sages en six mois. Sa méthode ? Leur raconter des histoires où les animaux parlent, se disputent et se tendent des pièges.',
    conseils: [
      'Les histoires sont « à tiroirs » : un personnage raconte une fable, dans laquelle un autre en raconte une autre. Garde en tête qui parle.',
      'Les fables sont semées de petites maximes. Note celles qui te plaisent : elles résument une leçon en une phrase.',
      'Lis une ou deux fables par jour, comme les princes qui écoutaient leur maître.',
      'Choisis une version pour la jeunesse : le texte complet est très long et plein de citations savantes.'
    ],
    personnages: [
      { nom: 'Vishnu Sharma', alias: 'le vieux sage, le brahmane', role: 'Un maître très âgé qui sait que les histoires enseignent mieux que les leçons.', emoji: '🧓' },
      { nom: 'Les trois princes', alias: 'les fils du roi', role: 'Trois garçons qui n\'aiment pas étudier. Ce sont les premiers auditeurs des fables.', emoji: '👑' },
      { nom: 'Pingalaka', alias: 'le roi lion', role: 'Le roi de la forêt. Un bruit inconnu, au bord de la rivière, l\'inquiète beaucoup.', emoji: '🦁' },
      { nom: 'Sanjivaka', alias: 'le taureau', role: 'Un taureau laissé par son maître au bord de la forêt, où il se refait une santé.', emoji: '🐂' },
      { nom: 'Karataka et Damanaka', alias: 'Kalila et Dimna dans la version arabe', role: 'Deux chacals de la cour du lion. L\'un est prudent, l\'autre très ambitieux. Ils parlent beaucoup… en fables.', emoji: '🦊' }
    ],
    glossaire: [
      { mot: 'sanskrit', def: 'langue ancienne de l\'Inde, utilisée par les savants et pour les textes sacrés' },
      { mot: 'brahmane', def: 'en Inde ancienne, membre du groupe des prêtres et des savants' },
      { mot: 'chacal', def: 'animal sauvage proche du chien et du renard, qui vit en Asie et en Afrique' },
      { mot: 'maxime', def: 'phrase courte qui exprime une règle de conduite ou une vérité générale' }
    ]
  },
  pendant: [
    { partie: 'Livre I', reperes: 'À la cour du roi lion. Le premier livre parle de l\'amitié et de ceux qui veulent la briser. Observe les deux chacals : chaque argument est appuyé par une fable.' },
    { partie: 'Livre II', reperes: 'Un corbeau, une souris, une tortue et une gazelle. Ce livre parle de la façon de se faire des amis et de s\'entraider. C\'est le plus joyeux du recueil.' },
    { partie: 'Livre III', reperes: 'La longue querelle des corbeaux et des hiboux. Ici, on réfléchit à la ruse et à la prudence face à un adversaire.' },
    { partie: 'Livres IV et V', reperes: 'Un singe, un crocodile et bien d\'autres. Ces fables plus courtes montrent comment on perd ce qu\'on a et pourquoi il faut réfléchir avant d\'agir.' }
  ],
  apres: {
    questions: [
      'Quelle fable t\'a semblé la plus utile pour la vie de tous les jours ? Pourquoi ?',
      'Pourquoi, d\'après toi, le sage choisit-il des animaux plutôt que des humains pour instruire les princes ?',
      'Retrouves-tu certaines de ces histoires chez La Fontaine ou dans d\'autres fables que tu connais ?'
    ],
    aime: [
      { id: 'fables', pourquoi: 'La Fontaine s\'est inspiré des fables de « Pilpay » : compare les deux et savoure ses vers.' },
      { id: 'jataka', pourquoi: 'Encore des contes de l\'Inde ancienne où les animaux sont pleins de sagesse et de générosité.' }
    ],
    pasaime: [
      { id: 'livre-jungle', pourquoi: 'Trop de morales ? Des récits d\'animaux en Inde où l\'aventure passe avant la leçon.' },
      { id: 'memoires-ane', pourquoi: 'Des fables trop courtes ? Un vrai roman, raconté par un âne très malin.' }
    ]
  },
  quiz: [
    { q: 'Que veut dire « Pañchatantra » ?', choix: ['les cinq livres', 'les mille contes', 'le roi des animaux', 'la sagesse du lion'], ok: 0 },
    { q: 'À qui le sage raconte-t-il ces fables ?', choix: ['à trois princes', 'à un roi malade', 'à ses propres enfants', 'à une armée'], ok: 0 },
    { q: 'Quels animaux deviennent amis dans le deuxième livre ?', choix: ['un corbeau, une souris, une tortue et une gazelle', 'un lion, un taureau, un chacal et un loup', 'un singe, un crocodile, un ours et un lapin', 'un éléphant, un tigre, un paon et un cobra'], ok: 0 }
  ],
  carte: { nom: 'Vishnu Sharma', dates: 'entre 200 av. J.-C. et 300', fait: 'On ne sait presque rien de lui : c\'est le livre lui-même qui le présente comme un vieux sage chargé d\'instruire trois princes.' }
});
