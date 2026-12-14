/** Fiche complète : Les Vacances du petit Nicolas (René Goscinny et Jean-Jacques Sempé). */
LettresBank.fiche('vacances-nicolas', {
  auteur: [
    'René Goscinny écrit, Jean-Jacques Sempé dessine : à eux deux, ils ont créé le petit Nicolas. Après ses aventures à l\'école, le voici en vacances.',
    'Les histoires paraissent d\'abord dans la presse, au début des années 1960. Elles sont réunies en livre en 1962.',
    'Goscinny est né à Paris, mais il a grandi en Argentine, à Buenos Aires, où il allait au lycée français. Le petit Nicolas est l\'œuvre qu\'il préférait parmi les siennes.',
    'Une histoire de colonie, La Veillée d\'adieu, n\'était pas dans le livre de 1962. Elle a été publiée en 2013, plus de cinquante ans après avoir été écrite.'
  ],
  avant: {
    resume: 'Où partir en vacances ? Chez Nicolas, c\'est papa qui décide… enfin, en principe. Nicolas raconte la plage, l\'hôtel et les nouveaux copains. Puis il va découvrir la colonie de vacances, sans ses parents.',
    conseils: [
      'Chaque histoire se lit en quelques minutes : parfait dans le train, sur la plage ou avant de dormir.',
      'Suis l\'ordre du livre : il raconte d\'abord les vacances en famille, puis la colonie.',
      'Lis à voix haute, presque sans reprendre ton souffle. Les longues phrases de Nicolas sont encore plus drôles.',
      'Regarde les dessins en détail, surtout quand il y a beaucoup de monde.'
    ],
    personnages: [
      { nom: 'Nicolas', alias: 'c\'est lui qui raconte', role: 'Il veut s\'amuser et faire plaisir à tout le monde. Ce n\'est pas toujours facile !', emoji: '🏖️' },
      { nom: 'Papa', alias: 'le père de Nicolas', role: 'Il rêve de vacances reposantes.', emoji: '⛱️' },
      { nom: 'Maman', alias: 'la mère de Nicolas', role: 'Elle a son idée sur les vacances, et elle sait la défendre.', emoji: '🧳' },
      { nom: 'Blaise, Fructueux et Mamert', alias: 'des copains de vacances', role: 'Nicolas les rencontre au bord de la mer. Avec eux, les jeux finissent souvent en dispute.', emoji: '⚽' }
    ],
    glossaire: [
      { mot: 'colonie de vacances', def: 'séjour où des enfants partent en groupe, sans leurs parents, avec des animateurs' },
      { mot: 'boute-en-train', def: 'personne joyeuse qui met de l\'ambiance dans un groupe' },
      { mot: 'fanion', def: 'petit drapeau, souvent utilisé dans les jeux d\'équipe' },
      { mot: 'veillée', def: 'soirée passée ensemble à chanter, jouer ou écouter des histoires' }
    ]
  },
  pendant: [
    { partie: 'À la mer, en famille', reperes: 'L\'hôtel, la plage, la pluie. Observe les adultes : ils voudraient se reposer, mais ils se conduisent parfois comme des enfants.' },
    { partie: 'À la colonie', reperes: 'Nicolas part sans ses parents. Repère les règles du camp, puis amuse-toi à voir combien de temps elles tiennent.' }
  ],
  apres: {
    questions: [
      'Préférerais-tu les vacances à l\'hôtel ou celles à la colonie ? Pourquoi ?',
      'Quel adulte du livre t\'a paru le plus drôle ?',
      'Raconte un de tes souvenirs de vacances à la manière de Nicolas.'
    ],
    aime: [
      { id: 'deux-lotte', pourquoi: 'Deux petites filles se rencontrent en colonie de vacances… et se ressemblent étrangement.' },
      { id: 'village-boucan', pourquoi: 'Des enfants, des jeux et des bêtises au fil des saisons, dans un petit village de Suède.' }
    ],
    pasaime: [
      { id: 'enfants-chemin-fer', pourquoi: 'Tu préfères une seule longue histoire ? Suis trois enfants qui vivent près d\'une gare.' },
      { id: 'trompette-magique', pourquoi: 'Trop de chahut ? Découvre un cygne qui apprend à jouer de la trompette.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle la colonie de vacances de Nicolas ?', choix: ['le Camp Bleu', 'le Camp Vert', 'le Camp du Soleil', 'le Camp des Pins'], ok: 0 },
    { q: 'Comment s\'appelle l\'équipe de Nicolas à la colonie ?', choix: ['Œil-de-Lynx', 'Patte-d\'Ours', 'Aile-d\'Aigle', 'Queue-de-Renard'], ok: 0 },
    { q: 'Comment s\'appelle l\'hôtel où Nicolas passe ses vacances avec ses parents ?', choix: ['le Beau-Rivage', 'le Grand Hôtel', 'le Bellevue', 'l\'Hôtel des Pins'], ok: 0 }
  ],
  carte: { nom: 'René Goscinny', dates: '1926-1977', fait: 'Iznogoud, son célèbre vizir de bande dessinée, est né d\'une histoire racontée aux enfants dans Les Vacances du petit Nicolas.' }
});
