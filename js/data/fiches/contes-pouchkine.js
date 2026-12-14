/** Fiche complète : Contes (Alexandre Pouchkine). */
LettresBank.fiche('contes-pouchkine', {
  auteur: [
    'Alexandre Pouchkine naît à Moscou en 1799. Son arrière-grand-père, Abraham Hannibal, était né en Afrique et avait été élevé à la cour du tsar Pierre le Grand.',
    'Enfant, il écoute les contes de sa nourrice, Arina Rodionovna. Plus tard, quand il doit vivre éloigné de la capitale, sur le domaine familial de Mikhaïlovskoïe, il passe de longues soirées avec elle et note ses récits.',
    'Entre 1830 et 1834, déjà poète célèbre, il écrit des contes en vers, nourris des récits de sa nourrice mais aussi de contes venus d\'autres pays. Il garde le ton des conteurs populaires, mais avec des rimes et un rythme qui donnent envie de les dire à voix haute.',
    'Ces contes sont connus de tous les enfants russes. Le compositeur Nikolaï Rimski-Korsakov en a tiré deux opéras, Le Conte du tsar Saltane et Le Coq d\'or.'
  ],
  avant: {
    resume: 'Un vieux pêcheur ramène dans son filet un petit poisson d\'or qui parle. Trois sœurs bavardent en filant, un soir, sans savoir que le tsar les écoute. Un vieux tsar reçoit d\'un sage un coq d\'or qui doit veiller sur son royaume. Chaque conte commence comme un conte populaire, mais il est écrit en vers.',
    conseils: [
      'Lis ces contes à voix haute : leur musique fait partie du plaisir.',
      'Chaque conte se lit en une soirée. Le Conte du tsar Saltane est le plus long : prends ton temps.',
      'Une traduction en vers garde la musique, une traduction en prose est plus facile. Les deux se valent pour découvrir l\'histoire.',
      'Si tu as lu les contes populaires russes, compare : tu y retrouveras des tsars, des princes et des animaux magiques.'
    ],
    personnages: [
      { nom: 'Le vieux pêcheur', alias: 'il vit au bord de la mer avec sa vieille femme', role: 'Un homme pauvre et doux, qui jette son filet dans la mer depuis des années.', emoji: '🎣' },
      { nom: 'Le petit poisson d\'or', alias: 'un poisson qui parle', role: 'Pris dans le filet du pêcheur, il lui demande de le rendre à la mer.', emoji: '🐟' },
      { nom: 'Le tsar Saltane', alias: 'Saltan, selon les traductions', role: 'Un tsar qui, un soir, entend par hasard trois sœurs parler de leurs rêves en filant.', emoji: '🤴' },
      { nom: 'Le tsar Dadon', alias: 'le vieux tsar du « Coq d\'or »', role: 'Un roi qui veut vivre en paix sans avoir à défendre lui-même ses frontières.', emoji: '👑' },
      { nom: 'Balda', alias: 'l\'ouvrier du pope', role: 'Un travailleur costaud et malin, embauché par un pope qui ne veut pas trop le payer.', emoji: '🧑‍🌾' }
    ],
    glossaire: [
      { mot: 'tsar', def: 'nom donné autrefois à l\'empereur de Russie ; tsarine : son épouse' },
      { mot: 'pope', def: 'prêtre de l\'Église orthodoxe russe' },
      { mot: 'auge', def: 'long bac de bois qui sert à laver le linge ou à nourrir les bêtes' },
      { mot: 'astrologue', def: 'personne qui prétend lire l\'avenir dans les étoiles' }
    ]
  },
  pendant: [
    { partie: 'Le Pêcheur et le Poisson', reperes: 'Un conte court, et le plus connu de tous. Le vieux pêcheur retourne plusieurs fois au bord de l\'eau. À chaque visite, regarde bien la mer : elle ne reste pas la même.' },
    { partie: 'Le Tsar Saltane', reperes: 'Le plus long et le plus merveilleux des contes, plein de voyages en mer, d\'îles et de prodiges. Note les marchands qui passent et ce qu\'ils racontent au tsar.' },
    { partie: 'Le Pope et Balda', reperes: 'Un conte comique, à la manière des farces populaires. Un pope cherche un ouvrier qui travaille beaucoup pour pas cher. Observe qui se montre le plus malin des deux.' },
    { partie: 'Le Coq d\'or', reperes: 'Le dernier conte, plus mystérieux. Un tsar fait une promesse un peu vite à un vieux sage. Garde cette promesse en tête pendant ta lecture.' }
  ],
  apres: {
    questions: [
      'Si tu rencontrais le petit poisson d\'or, que lui demanderais-tu ? Et que ne lui demanderais-tu jamais ?',
      'Ces contes sont en vers. Est-ce que cela change ta façon de les lire, ou le plaisir que tu y prends ?',
      'Quel personnage t\'a semblé le plus sage, et lequel le moins ? Pourquoi ?'
    ],
    aime: [
      { id: 'contes-russes', pourquoi: 'Les contes populaires, comme ceux des nourrices : Baba Yaga, l\'Oiseau de feu, Ivan Tsarévitch, racontés en prose.' },
      { id: 'boite-malachite', pourquoi: 'Des contes de l\'Oural, en Russie, où une mystérieuse Maîtresse de la Montagne de cuivre veille sur les pierres.' }
    ],
    pasaime: [
      { id: 'contes-grimm', pourquoi: 'Les vers t\'ont gêné ? Des contes en prose, courts et faciles à suivre, recueillis en Allemagne.' },
      { id: 'contes-norvegiens', pourquoi: 'Envie de contes plus drôles et plus rapides ? Des trolls et des héros malins dans les montagnes de Norvège.' }
    ]
  },
  quiz: [
    { q: 'Que demande le vieux pêcheur au petit poisson, en échange de sa liberté ?', choix: ['rien du tout', 'un filet neuf', 'une bourse d\'or', 'une barque neuve'], ok: 0 },
    { q: 'Que demande d\'abord la vieille femme au petit poisson ?', choix: ['une auge neuve', 'un palais', 'un manteau de fourrure', 'un coffre d\'or'], ok: 0 },
    { q: 'Dans « Le Coq d\'or », à quoi sert le coq offert au tsar ?', choix: ['à l\'avertir d\'un danger', 'à le réveiller le matin', 'à trouver des trésors', 'à pondre des œufs d\'or'], ok: 0 }
  ],
  carte: { nom: 'Alexandre Pouchkine', dates: '1799-1837', fait: 'On le considère comme le père de la littérature russe moderne. Ses poèmes et ses contes sont appris par cœur dans toute la Russie.' }
});
