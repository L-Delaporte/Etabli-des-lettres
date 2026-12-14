/** Fiche complète : Une histoire embrouillée (Lewis Carroll). */
LettresBank.fiche('histoire-embrouillee', {
  auteur: [
    'Sous le nom de Lewis Carroll, l\'auteur d\'Alice, se cache Charles Dodgson, professeur de mathématiques à Oxford. Il adore inventer des jeux, des énigmes et des devinettes.',
    'À partir de 1880, il publie dans un magazine de courtes histoires qui cachent chacune un problème. Les lecteurs envoient leurs réponses, et il les commente avec humour.',
    'En 1885, il réunit le tout dans un livre. Il appelle chaque chapitre un « nœud », puisqu\'il faut le démêler.',
    'Il compare ses problèmes aux médicaments que l\'on cache dans la confiture pour les faire avaler aux enfants.'
  ],
  avant: {
    resume: 'Deux voyageurs marchent dans la montagne, une tante passionnée de calculs défie sa nièce Clara, un professeur cherche un logement avec ses élèves… Chaque petite histoire est drôle, et chacune cache une énigme à résoudre.',
    conseils: [
      'Le texte anglais de Lewis Carroll est libre de droits, mais on le lit en français dans une traduction qui peut être encore protégée : cherche-le en bibliothèque.',
      'Lis d\'abord l\'histoire pour le plaisir, puis relis-la avec un papier et un crayon.',
      'Cherche l\'énigme avant de regarder les solutions, qui sont regroupées après les histoires.',
      'Certaines énigmes sont difficiles, même pour des adultes. Saute-les sans regret ou cherche à plusieurs.',
      'Ce livre est rare en librairie : demande-le en bibliothèque.'
    ],
    personnages: [
      { nom: 'Les deux voyageurs', alias: 'un jeune et un plus âgé', role: 'Ils marchent ensemble dans la montagne et se demandent quelle distance ils ont parcourue.', emoji: '🥾' },
      { nom: 'Clara', alias: 'la nièce', role: 'Une jeune fille entraînée par sa tante dans des défis et des calculs.', emoji: '👧' },
      { nom: 'La tante de Clara', alias: 'Mad Mathesis, en anglais', role: 'Une dame passionnée de mathématiques, toujours prête à lancer un pari.', emoji: '🧮' },
      { nom: 'Balbus', alias: 'le professeur', role: 'Il voyage avec ses élèves et transforme tout en problème à résoudre.', emoji: '🎓' }
    ],
    glossaire: [
      { mot: 'nœud', def: 'ici, nom donné par l\'auteur à chaque chapitre, parce qu\'il faut le démêler' },
      { mot: 'énigme', def: 'question difficile que l\'on résout en réfléchissant' },
      { mot: 'mile', def: 'mesure de distance anglaise, d\'environ 1 600 mètres' }
    ]
  },
  pendant: [
    { partie: 'Les dix nœuds', reperes: 'Dans chaque histoire, repère les nombres et les détails qui ont l\'air sans importance. Lesquels servent à l\'énigme ? Lesquels sont là pour t\'amuser ?' },
    { partie: 'Les solutions', reperes: 'Compare ta méthode avec celle de l\'auteur. Il répond aussi à ses lecteurs, qui ne trouvaient pas toujours : tu es en bonne compagnie.' }
  ],
  apres: {
    questions: [
      'Quelle énigme as-tu préférée ? Saurais-tu l\'expliquer à quelqu\'un ?',
      'Une histoire rend-elle un problème de maths plus facile ou plus difficile ?',
      'Invente à ton tour une petite histoire qui cache un calcul.'
    ],
    aime: [
      { id: 'miroir', pourquoi: 'Du même auteur : un monde organisé comme une partie d\'échecs.' },
      { id: 'chambre-jaune', pourquoi: 'Une énigme qui semble impossible, à résoudre uniquement en raisonnant.' }
    ],
    pasaime: [
      { id: 'alice', pourquoi: 'Trop de calculs ? Retrouve l\'humour de Lewis Carroll, sans un seul problème à résoudre.' },
      { id: 'petit-nicolas', pourquoi: 'Tu veux des histoires courtes et drôles, sans réfléchir ? Voici la récréation.' }
    ]
  },
  quiz: [
    { q: 'Comment Lewis Carroll appelle-t-il les chapitres de ce livre ?', choix: ['des nœuds', 'des chants', 'des tiroirs', 'des marches'], ok: 0 },
    { q: 'Dans une gare de Londres, qu\'observent Clara et sa tante ?', choix: ['des trains qui tournent en rond', 'des bateaux sur la Tamise', 'des chevaux de course', 'des oiseaux migrateurs'], ok: 0 },
    { q: 'D\'après la solution, quelle distance les deux voyageurs ont-ils parcourue ?', choix: ['vingt-quatre milles', 'dix milles', 'quarante milles', 'six milles'], ok: 0 }
  ],
  carte: { nom: 'Lewis Carroll', dates: '1832-1898', fait: 'Professeur de mathématiques, il inventait sans cesse des énigmes, des jeux de mots et des jeux de société.' }
});
