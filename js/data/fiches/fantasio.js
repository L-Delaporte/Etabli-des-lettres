/** Fiche complète : Fantasio (Alfred de Musset). */
LettresBank.fiche('fantasio', {
  auteur: [
    'Alfred de Musset naît à Paris en 1810, dans une famille cultivée. Très jeune, il fréquente les écrivains romantiques et publie ses premiers poèmes à dix-neuf ans. On admire son talent, sa fantaisie et son insolence.',
    'En 1830, sa première pièce jouée, La Nuit vénitienne, est un échec. Blessé, Musset décide de ne plus écrire pour la scène, mais pour la lecture. Il appelle ce théâtre libre « Un spectacle dans un fauteuil » : le lecteur imagine les décors chez lui, sans contrainte.',
    'Fantasio paraît en 1834 dans une revue, la Revue des Deux Mondes. Musset y met beaucoup de lui-même : comme son héros, il est jeune, brillant, rêveur, et s\'ennuie souvent dans le monde qui l\'entoure.',
    'La pièce n\'est jouée sur scène qu\'en 1866, à la Comédie-Française, après la mort de l\'auteur. Elle fait aujourd\'hui partie de ses comédies les plus aimées, avec On ne badine pas avec l\'amour et Les Caprices de Marianne.'
  ],
  avant: {
    resume: 'À Munich, on prépare le mariage de la princesse Elsbeth, fille du roi de Bavière, avec le prince de Mantoue, qu\'elle n\'a jamais vu. Pendant ce temps, Fantasio, un jeune homme couvert de dettes, s\'ennuie avec ses amis. Une idée folle lui vient : prendre la place du bouffon de la cour.',
    conseils: [
      'La pièce est courte : deux actes seulement. Tu peux la lire en une soirée.',
      'Musset l\'a écrite pour être lue plus que jouée. Laisse-toi porter par les images et les rêveries des personnages.',
      'Fantasio parle souvent par jeux de mots et comparaisons étonnantes. Relis ses répliques à voix haute pour en goûter la musique.',
      'Lis la pièce à plusieurs, en te partageant les rôles : les scènes de la cour deviennent très drôles.'
    ],
    personnages: [
      { nom: 'Fantasio', alias: 'un jeune homme de Munich', role: 'Rêveur, spirituel et sans le sou, il trouve la vie bien monotone et cherche à s\'en échapper.', emoji: '🃏' },
      { nom: 'Spark', alias: 'son ami', role: 'Un jeune homme plus tranquille, qui écoute Fantasio et essaie de suivre ses idées.', emoji: '🤝' },
      { nom: 'Elsbeth', alias: 'la princesse de Bavière', role: 'Une jeune fille sensible, qui doit épouser un prince pour assurer la paix entre deux pays.', emoji: '👑' },
      { nom: 'Le roi de Bavière', alias: 'le père d\'Elsbeth', role: 'Un roi qui aime sa fille et voudrait la voir heureuse, tout en servant son royaume.', emoji: '🤴' },
      { nom: 'Le prince de Mantoue', alias: 'le fiancé attendu', role: 'Un prince étranger qui arrive à Munich pour le mariage. Il se croit très habile.', emoji: '🎩' },
      { nom: 'La gouvernante', alias: 'la confidente d\'Elsbeth', role: 'Une dame de compagnie qui veille sur la princesse et l\'écoute.', emoji: '👵' }
    ],
    glossaire: [
      { mot: 'bouffon', def: 'personne chargée d\'amuser un roi et sa cour par ses plaisanteries et ses grimaces' },
      { mot: 'créancier', def: 'personne à qui l\'on doit de l\'argent' },
      { mot: 'comédie romantique', def: 'pièce drôle et poétique de l\'époque romantique, où le rire se mêle à la mélancolie' },
      { mot: 'mélancolie', def: 'tristesse douce et rêveuse, sans cause précise' }
    ]
  },
  pendant: [
    { partie: 'Acte I', reperes: 'La ville est en fête pour le mariage. On passe des rues de Munich au palais. Compare l\'ennui de Fantasio et la tristesse d\'Elsbeth : qu\'ont-ils en commun ?' },
    { partie: 'Acte II', reperes: 'Fantasio est entré au palais sous son nouveau costume. Observe comment le bouffon peut dire aux puissants ce que personne d\'autre n\'ose leur dire, et note ses répliques les plus fantaisistes.' }
  ],
  apres: {
    questions: [
      'Fantasio voudrait être quelqu\'un d\'autre. As-tu déjà eu envie de changer de vie, ne serait-ce qu\'un jour ?',
      'Un costume peut-il donner plus de liberté que la vraie vie ? Pourquoi, d\'après toi ?',
      'La pièce est-elle plutôt drôle ou plutôt triste ? Qu\'est-ce qui l\'emporte pour toi ?'
    ],
    aime: [
      { id: 'jeu-amour-hasard', pourquoi: 'Encore des déguisements et des cœurs qui hésitent : une comédie légère et fine de Marivaux.' },
      { id: 'songe-ete', pourquoi: 'Si la fantaisie t\'a plu : une forêt enchantée, des amoureux perdus et des lutins farceurs, chez Shakespeare.' }
    ],
    pasaime: [
      { id: 'fourberies-scapin', pourquoi: 'Trop rêveur ? Une farce de Molière où les ruses s\'enchaînent à toute allure.' },
      { id: 'importance-constant', pourquoi: 'Tu préfères les répliques qui claquent ? Une comédie anglaise pleine de quiproquos et d\'esprit.' }
    ]
  },
  quiz: [
    { q: 'Avec qui le prince de Mantoue échange-t-il ses habits ?', choix: ['son aide de camp', 'son cuisinier', 'un valet de chambre', 'un musicien'], ok: 0 },
    { q: 'Qu\'est-ce que Fantasio pêche au bout d\'un hameçon ?', choix: ['la perruque du prince', 'la couronne du roi', 'le chapeau de Spark', 'le voile de la princesse'], ok: 0 },
    { q: 'Avec Spark, que dit Fantasio qu\'il aimerait être ?', choix: ['ce monsieur qui passe', 'le roi de Bavière', 'un grand général', 'un capitaine de navire'], ok: 0 }
  ],
  carte: { nom: 'Alfred de Musset', dates: '1810-1857', fait: 'Après l\'échec de sa première pièce, il a écrit un théâtre à lire, qu\'il appelait « Un spectacle dans un fauteuil ». Ces pièces sont pourtant devenues des classiques de la scène.' }
});
