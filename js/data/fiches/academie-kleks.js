/** Fiche complète : L'Académie de M. Kleks (Jan Brzechwa). */
LettresBank.fiche('academie-kleks', {
  auteur: [
    'Jan Brzechwa, de son vrai nom Jan Lesman, naît en 1898 dans une famille polonaise. Avocat de métier, spécialiste des droits d\'auteur, il est aussi poète, et devient l\'un des auteurs préférés des enfants polonais.',
    'Ses poèmes pour la jeunesse sont pleins de jeux de mots et d\'animaux farfelus. Beaucoup d\'enfants polonais les apprennent par cœur, et certains vers servent même d\'exercices de prononciation tant ils sont difficiles à dire.',
    'L\'Académie de M. Kleks paraît en 1946, juste après la Seconde Guerre mondiale. Brzechwa offre aux enfants un monde de fantaisie où l\'imagination règne en maître.',
    'Le succès est immense. Brzechwa écrit deux suites, Les Voyages de M. Kleks et Le Triomphe de M. Kleks, et l\'histoire est adaptée au cinéma en Pologne en 1983.'
  ],
  avant: {
    resume: 'Adaś Niezgódka, un garçon de douze ans, entre dans une école extraordinaire : l\'académie de M. Kleks, au fond d\'un grand parc entouré de murs. Ici, les leçons ne ressemblent à aucune autre.',
    conseils: [
      'C\'est Adaś lui-même qui raconte ce qu\'il a vécu à l\'académie, chapitre après chapitre.',
      'Chaque leçon est une petite merveille : lis lentement pour savourer les inventions de M. Kleks.',
      'Les rêves tiennent une grande place dans le livre : observe comment ils se mêlent à la vie de l\'académie.',
      'Tu peux lire un chapitre par soir, comme une série d\'aventures à l\'école.'
    ],
    personnages: [
      { nom: 'Adaś Niezgódka', alias: 'c\'est lui qui raconte (« Adaś » se dit « Adach »)', role: 'Un garçon rêveur, qui arrive à l\'académie pour y apprendre autrement.', emoji: '👦' },
      { nom: 'Ambroise Kleks', alias: '« M. Kleks », Ambroży en polonais', role: 'Le directeur de l\'académie, un savant fantasque aux pouvoirs étonnants.', emoji: '🎩' },
      { nom: 'Mateusz', alias: 'l\'étourneau de M. Kleks', role: 'Un oiseau qui parle et aide M. Kleks à faire la classe. Il a une façon de parler bien à lui.', emoji: '🐦' },
      { nom: 'Les élèves', alias: 'les camarades d\'Adaś', role: 'Des garçons venus de partout, qui ont tous un point commun dans leur prénom.', emoji: '🧒' }
    ],
    glossaire: [
      { mot: 'académie', def: 'au sens ancien, une école ou un lieu où l\'on se réunit pour apprendre' },
      { mot: 'fantasque', def: 'qui agit selon ses idées du moment, de façon bizarre et imprévisible' },
      { mot: 'étourneau', def: 'petit oiseau au plumage sombre tacheté de clair, capable d\'imiter les sons' }
    ]
  },
  pendant: [
    { partie: 'L\'arrivée à l\'académie', reperes: 'Adaś découvre le parc, les élèves et les règles de l\'école. Note les leçons les plus étranges et imagine celle que tu aimerais suivre.' },
    { partie: 'La vie à l\'académie', reperes: 'Les journées et les rêves se suivent, pleins de surprises. Observe ce que M. Kleks cherche vraiment à apprendre à ses élèves.' },
    { partie: 'Les derniers chapitres', reperes: 'Des événements inattendus bousculent la vie de l\'académie. Demande-toi ce qu\'Adaś a appris depuis son arrivée.' }
  ],
  apres: {
    questions: [
      'Quelle leçon de M. Kleks aurais-tu aimé suivre ? Laquelle inventerais-tu pour ton école ?',
      'M. Kleks est-il un bon professeur, selon toi ? Pourquoi ?',
      'Adaś change pendant son séjour à l\'académie. Qu\'est-ce qui l\'a aidé à grandir ?'
    ],
    aime: [
      { id: 'harry-potter', pourquoi: 'Une autre école extraordinaire, avec ses leçons magiques, ses mystères et ses amitiés.' },
      { id: 'mary-poppins', pourquoi: 'Une grande personne fantasque et magique qui transforme la vie des enfants dont elle s\'occupe.' }
    ],
    pasaime: [
      { id: 'petit-nicolas', pourquoi: 'Trop de magie ? L\'école de tous les jours, mais racontée avec beaucoup d\'humour.' },
      { id: 'emile-detectives', pourquoi: 'Envie d\'une histoire plus réaliste ? Une enquête menée par des enfants dans une grande ville.' }
    ]
  },
  quiz: [
    { q: 'Qui raconte l\'histoire ?', choix: ['Adaś Niezgódka', 'M. Kleks', 'l\'étourneau Mateusz', 'un ancien élève devenu professeur'], ok: 0 },
    { q: 'Quel animal aide M. Kleks à faire la classe ?', choix: ['un étourneau', 'un chat', 'un hibou', 'un perroquet'], ok: 0 },
    { q: 'Par quelle lettre commence le prénom de tous les élèves ?', choix: ['A', 'K', 'M', 'Z'], ok: 0 }
  ],
  carte: { nom: 'Jan Brzechwa', dates: '1898-1966', fait: 'Ce poète polonais était aussi avocat, spécialiste des droits d\'auteur ; ses poèmes pour enfants sont appris par cœur dans toute la Pologne.' }
});
