/** Fiche complète : Fables (Ésope). */
LettresBank.fiche('fables-esope', {
  auteur: [
    'Ésope aurait vécu en Grèce au VIe siècle av. J.-C. Selon la tradition, c\'était un esclave devenu célèbre pour son esprit, puis affranchi, c\'est-à-dire libéré. L\'historien grec Hérodote parle déjà de lui, un siècle plus tard.',
    'Ses fables ont d\'abord circulé de bouche à oreille : Ésope n\'a sans doute rien écrit lui-même. On les a rassemblées plus tard en recueils, puis mises en vers, en latin par Phèdre et en grec par Babrius.',
    'On a aussi raconté sa vie, avec beaucoup d\'anecdotes. Dans l\'une d\'elles, son maître lui demande d\'acheter au marché la meilleure chose qui soit : il rapporte des langues. Puis la pire : encore des langues ! La parole peut faire le meilleur comme le pire.',
    'Deux mille ans plus tard, La Fontaine reprend nombre de ses fables et ouvre son recueil de 1668 par une « Vie d\'Ésope le Phrygien ». Le Corbeau et le Renard vient d\'Ésope.'
  ],
  avant: {
    resume: 'Un lièvre se moque d\'une tortue trop lente. Un renard lorgne des raisins accrochés trop haut. Des fourmis travaillent pendant qu\'une cigale chante. Des centaines de petites histoires où les animaux parlent et agissent comme nous, chacune avec sa leçon.',
    conseils: [
      'Chaque fable tient en quelques lignes : lis-en trois ou quatre à la fois, pas plus, pour avoir le temps d\'y réfléchir.',
      'Avant de lire la morale, essaie de deviner toi-même la leçon de l\'histoire.',
      'Les titres changent d\'une traduction à l\'autre : ne t\'étonne pas si une fable porte un nom un peu différent.',
      'Lis-les à voix haute à quelqu\'un : elles étaient faites pour être racontées.'
    ],
    personnages: [
      { nom: 'Le renard', alias: 'le rusé', role: 'Malin et beau parleur, il sait flatter pour obtenir ce qu\'il veut.', emoji: '🦊' },
      { nom: 'Le lion', alias: 'le roi des animaux', role: 'Le plus fort de tous. Mais la force suffit-elle toujours ?', emoji: '🦁' },
      { nom: 'La tortue', alias: 'la lente', role: 'Elle avance doucement, mais elle ne renonce pas facilement.', emoji: '🐢' },
      { nom: 'La fourmi', alias: 'la travailleuse', role: 'Prévoyante, elle fait ses réserves pendant l\'été pour passer l\'hiver.', emoji: '🐜' },
      { nom: 'Le berger', alias: 'l\'un des humains des fables', role: 'Les humains aussi ont leurs fables : ils s\'y montrent parfois sages, parfois bien étourdis.', emoji: '🐑' }
    ],
    glossaire: [
      { mot: 'fable', def: 'court récit, souvent avec des animaux, qui sert à illustrer une leçon de vie' },
      { mot: 'morale', def: 'la leçon de conduite que l\'on tire de l\'histoire' },
      { mot: 'affranchi', def: 'ancien esclave à qui son maître a rendu la liberté' },
      { mot: 'prévoyant', def: 'qui pense à l\'avenir et se prépare à ce qui peut arriver' }
    ]
  },
  pendant: [
    { partie: 'Les tours du renard', reperes: 'Commence par Le Renard et les Raisins, Le Corbeau et le Renard, Le Renard et le Bouc. Observe comment le renard s\'y prend pour tromper les autres, et si ses ruses marchent à tous les coups.' },
    { partie: 'Les forts et les faibles', reperes: 'Lis ensuite Le Lion et le Rat, Le Lièvre et la Tortue, Borée et le Soleil. Toutes posent la même question : la force et la vitesse suffisent-elles ? Compare leurs morales.' },
    { partie: 'Patience et prévoyance', reperes: 'Termine par La Poule aux œufs d\'or, Le Berger qui criait au loup et La Cigale et les Fourmis. Ici, les leçons parlent de patience, de mensonge et de prévoyance : lesquelles te parlent le plus ?' }
  ],
  apres: {
    questions: [
      'Quelle morale te semble la plus juste ? Y en a-t-il une avec laquelle tu n\'es pas d\'accord ?',
      'Pourquoi, d\'après toi, Ésope fait-il parler des animaux plutôt que des humains ?',
      'Invente une fable avec deux animaux de ton choix : quelle serait sa morale ?'
    ],
    aime: [
      { id: 'fables', pourquoi: 'Les mêmes histoires, ou presque, réécrites en vers pleins d\'esprit par La Fontaine.' },
      { id: 'fables-krylov', pourquoi: 'Le grand fabuliste russe a lui aussi repris Ésope, avec des animaux et un humour bien à lui.' }
    ],
    pasaime: [
      { id: 'roman-renart', pourquoi: 'Trop court ? Les aventures d\'un renard farceur en longs épisodes, sans leçon à la fin.' },
      { id: 'kachtanka', pourquoi: 'Envie d\'une vraie histoire d\'animal ? Une petite chienne perdue et ses rencontres étonnantes.' }
    ]
  },
  quiz: [
    { q: 'Dans Borée et le Soleil, que veulent-ils faire ôter au voyageur ?', choix: ['son manteau', 'son chapeau', 'ses sandales', 'son sac'], ok: 0 },
    { q: 'Dans Le Renard et le Bouc, où les deux animaux se retrouvent-ils ?', choix: ['au fond d\'un puits', 'dans une cage', 'sur une île', 'dans un terrier'], ok: 0 },
    { q: 'Selon la tradition, qui était Ésope ?', choix: ['un esclave', 'un roi', 'un général', 'un prêtre'], ok: 0 }
  ],
  carte: { nom: 'Ésope', dates: 'VIe siècle av. J.-C.', fait: 'Selon la tradition, cet esclave célèbre pour son esprit est à l\'origine de centaines de fables, que l\'on raconte encore aujourd\'hui.' }
});
