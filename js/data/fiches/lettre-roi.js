/** Fiche complète : La Lettre pour le roi (Tonke Dragt). */
LettresBank.fiche('lettre-roi', {
  auteur: [
    'Tonke Dragt naît en 1930 à Batavia, l\'actuelle Jakarta, en Indonésie, qui était alors une colonie des Pays-Bas. Pendant la Seconde Guerre mondiale, encore enfant, elle est internée dans un camp, où elle commence déjà à inventer des histoires.',
    'Après la guerre, elle s\'installe aux Pays-Bas, étudie les beaux-arts et devient professeure de dessin. Elle illustre elle-même plusieurs de ses livres.',
    'La Lettre pour le roi paraît en 1962. C\'est un long roman de chevalerie, situé dans des royaumes imaginaires qui rappellent le Moyen Âge. Il est suivi quelques années plus tard d\'un autre roman qui se passe dans le même monde.',
    'Le livre devient un classique aux Pays-Bas, lu par plusieurs générations. Traduit en de nombreuses langues, il est redécouvert dans les années 2010 par une foule de nouveaux lecteurs.'
  ],
  avant: {
    resume: 'Tiuri, seize ans, passe la nuit dans une chapelle avant d\'être fait chevalier. Il ne doit parler à personne ni ouvrir la porte. Mais une voix l\'appelle à l\'aide… En ouvrant, il s\'engage dans une mission secrète : porter une lettre à un roi, de l\'autre côté des montagnes.',
    conseils: [
      'Le roman est long et découpé en grandes parties. Avance partie par partie, comme Tiuri avance étape par étape.',
      'Garde une carte imaginaire en tête, ou dessine-la : forêts, rivières, montagnes et royaumes. Le voyage est au cœur du livre.',
      'Les noms des lieux et des personnages peuvent varier selon les traductions. Ne t\'en inquiète pas, et note-les quand ils apparaissent.',
      'Tiuri se demande souvent à qui faire confiance. Fais comme lui : observe bien chaque personne qu\'il rencontre.'
    ],
    personnages: [
      { nom: 'Tiuri', alias: 'le jeune écuyer, le héros', role: 'Un garçon de seize ans, courageux et loyal, qui rêve de devenir chevalier comme son père.', emoji: '🛡️' },
      { nom: 'L\'inconnu à la porte', alias: 'celui qui appelle à l\'aide', role: 'Un homme qui frappe à la chapelle en pleine nuit et supplie qu\'on lui ouvre.', emoji: '🚪' },
      { nom: 'Le Chevalier noir au bouclier blanc', alias: 'un chevalier mystérieux', role: 'Un chevalier que l\'inconnu cherche à joindre de toute urgence.', emoji: '⚔️' },
      { nom: 'Le roi Unauwen', alias: 'le roi de l\'Ouest', role: 'Le souverain du royaume situé de l\'autre côté des montagnes, à qui la lettre est destinée.', emoji: '👑' },
      { nom: 'Le roi Dagonaut', alias: 'le roi du pays de Tiuri', role: 'Le roi au nom duquel les jeunes écuyers doivent être faits chevaliers.', emoji: '🏰' }
    ],
    glossaire: [
      { mot: 'écuyer', def: 'jeune homme au service d\'un chevalier, qui apprend auprès de lui le métier des armes' },
      { mot: 'adouber', def: 'faire de quelqu\'un un chevalier lors d\'une cérémonie' },
      { mot: 'veillée d\'armes', def: 'nuit passée à prier et à réfléchir, seul et en silence, avant de devenir chevalier' },
      { mot: 'sceau', def: 'cachet de cire qui ferme une lettre et montre qui l\'a envoyée' },
      { mot: 'ermite', def: 'personne qui vit seule, loin des autres, souvent pour prier ou méditer' }
    ]
  },
  pendant: [
    { partie: 'La nuit dans la chapelle', reperes: 'Tout commence par une nuit de silence et un choix difficile. Demande-toi ce que tu aurais fait à la place de Tiuri : rester ou ouvrir la porte ?' },
    { partie: 'La forêt', reperes: 'Tiuri part seul, avec une mission qu\'il comprend à peine. Observe comment il apprend à se débrouiller, à se cacher et à juger les gens qu\'il croise.' },
    { partie: 'Vers les montagnes', reperes: 'Le voyage continue vers l\'ouest. Les paysages changent, les rencontres aussi. Note les personnes qui l\'aident et ce qu\'elles lui apprennent.' }
  ],
  apres: {
    questions: [
      'Tiuri désobéit à une règle pour aider quelqu\'un. A-t-il eu raison, selon toi ? Une règle peut-elle passer après la bonté ?',
      'Garder un secret, même devant ses amis, est-ce difficile ? Qu\'est-ce que cela coûte à Tiuri ?',
      'Qu\'est-ce qui fait un vrai chevalier, d\'après ce livre ? Et toi, comment le définirais-tu ?'
    ],
    aime: [
      { id: 'hobbit', pourquoi: 'Un autre grand voyage à travers des forêts et des montagnes, avec un héros qui ne se croyait pas fait pour l\'aventure.' },
      { id: 'roi-arthur', pourquoi: 'Si tu as aimé les chevaliers : les aventures de la Table ronde, leurs quêtes et leurs serments.' }
    ],
    pasaime: [
      { id: 'robin-hood', pourquoi: 'Trop long ? Des aventures courtes et joyeuses dans la forêt de Sherwood, à lire épisode par épisode.' },
      { id: 'petit-prince', pourquoi: 'Envie d\'un voyage plus bref et plus rêveur ? Un petit prince venu d\'une autre planète.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le cheval noir qui porte Tiuri pendant sa mission ?', choix: ['Ardanwen', 'Tornade', 'Bayard', 'Éclair'], ok: 0 },
    { q: 'Qui guide Tiuri à travers les montagnes ?', choix: ['un garçon des montagnes', 'un vieux chevalier', 'un moine errant', 'un marchand ambulant'], ok: 0 },
    { q: 'Quel objet, remis par le Chevalier noir au bouclier blanc, aide Tiuri à se faire reconnaître ?', choix: ['une bague', 'une médaille', 'une ceinture', 'un cor d\'ivoire'], ok: 0 }
  ],
  carte: { nom: 'Tonke Dragt', dates: '1930-2024', fait: 'En 2004, La Lettre pour le roi a été élu aux Pays-Bas meilleur livre pour la jeunesse des cinquante dernières années.' }
});
