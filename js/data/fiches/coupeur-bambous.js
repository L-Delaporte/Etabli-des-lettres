/** Fiche complète : Le Conte du coupeur de bambous (auteur anonyme). */
LettresBank.fiche('coupeur-bambous', {
  auteur: [
    'Personne ne sait qui a écrit ce conte. Il a été composé au Japon vers la fin du IXe siècle ou au début du Xe, à l\'époque de Heian, quand la cour de l\'empereur vivait à Kyōto. Son auteur était sans doute un lettré qui connaissait bien les textes chinois et bouddhiques.',
    'C\'est le plus ancien récit en prose japonaise qui nous soit parvenu. Le texte qui nous est parvenu est écrit en japonais, et non en chinois, la langue savante de l\'époque.',
    'Un siècle plus tard, la romancière Murasaki Shikibu le cite dans son grand roman, le Dit du Genji, et l\'appelle l\'ancêtre de tous les récits.',
    'Le texte a été recopié à la main pendant des siècles. Aujourd\'hui encore, tous les enfants japonais connaissent la princesse Kaguya.'
  ],
  avant: {
    resume: 'Un vieil homme pauvre coupe des bambous dans la montagne. Un jour, une tige brille d\'une étrange lumière. À l\'intérieur, il découvre une toute petite fille, pas plus haute qu\'un pouce. Il la ramène chez lui pour l\'élever avec sa femme.',
    conseils: [
      'Le conte est court : tu peux le lire d\'une traite, en une soirée.',
      'Les personnages s\'écrivent de petits poèmes. À l\'époque, c\'était la façon élégante de parler de ses sentiments : lis-les lentement.',
      'Les épisodes des prétendants sont pleins d\'humour : le conteur se moque gentiment des puissants.',
      'Choisis une traduction avec des notes : elles expliquent les objets et les coutumes du Japon ancien.'
    ],
    personnages: [
      { nom: 'Le vieux coupeur de bambous', alias: 'Taketori no Okina, aussi appelé Sanuki no Miyatsuko', role: 'Un vieil homme pauvre qui vit de la vente des bambous qu\'il coupe dans la montagne.', emoji: '🎋' },
      { nom: 'Sa femme', alias: 'la vieille', role: 'Elle élève avec tendresse la petite fille trouvée dans le bambou.', emoji: '👵' },
      { nom: 'Kaguya-hime', alias: 'la princesse lumineuse, la princesse Kaguya', role: 'La petite fille trouvée dans le bambou. Elle grandit très vite et sa beauté illumine toute la maison.', emoji: '🌸' },
      { nom: 'Les prétendants', alias: 'cinq grands seigneurs de la cour', role: 'Des nobles qui veulent tous épouser la princesse et sont prêts à tout pour y arriver.', emoji: '🎎' }
    ],
    glossaire: [
      { mot: 'Heian', def: 'période de l\'histoire du Japon (794-1185), quand la capitale était l\'actuelle Kyōto' },
      { mot: 'prétendant', def: 'homme qui demande une femme en mariage' },
      { mot: 'cour impériale', def: 'l\'ensemble des nobles, des conseillers et des dames qui vivent auprès de l\'empereur' },
      { mot: 'monogatari', def: 'mot japonais qui désigne un récit ou un conte en prose' }
    ]
  },
  pendant: [
    { partie: 'Dans la tige de bambou', reperes: 'La découverte de la petite fille et les débuts de sa vie chez le vieil homme. Observe comment la vie du couple change, et tout ce qui rend l\'enfant différente des autres.' },
    { partie: 'Les cinq prétendants', reperes: 'Chaque seigneur reçoit une épreuve qui semble impossible. Compare leurs façons de s\'y prendre : certains sont courageux, d\'autres trichent. Plusieurs épisodes finissent par un jeu de mots qui explique une expression japonaise.' },
    { partie: 'L\'empereur et la fin', reperes: 'L\'empereur lui-même entend parler de la princesse. Le ton du conte change dans cette dernière partie : prends ton temps, et relis les poèmes échangés.' }
  ],
  apres: {
    questions: [
      'Pourquoi, à ton avis, la princesse demande-t-elle des choses si difficiles à ceux qui veulent l\'épouser ?',
      'Ce conte est-il plutôt joyeux ou plutôt mélancolique pour toi ? Qu\'est-ce qui te fait pencher d\'un côté ou de l\'autre ?',
      'Ce conte a plus de mille ans. Qu\'est-ce qui t\'a paru très ancien, et qu\'est-ce qui t\'a paru proche de toi ?'
    ],
    aime: [
      { id: 'kojiki', pourquoi: 'Remonte encore plus loin dans le Japon ancien : les dieux qui font naître les îles et la déesse du Soleil.' },
      { id: 'monts-mers', pourquoi: 'Les prétendants cherchent des trésors de pays lointains : ce vieux livre chinois décrit des montagnes et des créatures fabuleuses.' }
    ],
    pasaime: [
      { id: 'restaurant-commandes', pourquoi: 'Trop mélancolique ? Un conte japonais plus moderne, drôle et surprenant, dans la montagne.' },
      { id: 'contes-perrault', pourquoi: 'Envie de contes plus familiers ? Cendrillon et le Chat botté, écrits au temps de Louis XIV.' }
    ]
  },
  quiz: [
    { q: 'Où le vieil homme trouve-t-il la petite fille ?', choix: ['dans une tige de bambou lumineuse', 'dans une pêche flottant sur la rivière', 'au pied d\'un cerisier en fleurs', 'dans un nid de grue'], ok: 0 },
    { q: 'Combien de seigneurs demandent la princesse en mariage avant l\'empereur ?', choix: ['cinq', 'deux', 'sept', 'dix'], ok: 0 },
    { q: 'Que trouve ensuite le vieil homme dans les bambous qu\'il coupe ?', choix: ['de l\'or', 'des perles', 'du riz', 'des plumes'], ok: 0 }
  ],
  carte: { nom: 'Le conteur anonyme', dates: 'fin du IXe siècle', fait: 'On ignore son nom, mais son conte est le plus ancien récit en prose japonaise conservé, « l\'ancêtre de tous les récits ».' }
});
