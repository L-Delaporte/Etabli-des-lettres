/** Fiche complète : Contes et légendes magyars (Elek Benedek). */
LettresBank.fiche('contes-magyars', {
  auteur: [
    'Elek Benedek naît en 1859 à Kisbacon, un village de Transylvanie, une région de montagnes et de forêts habitée par de nombreux Hongrois, aujourd\'hui en Roumanie. Enfant, il entend les contes que l\'on se raconte au village pendant les longues soirées.',
    'Il devient journaliste à Budapest, puis député. Mais sa grande passion reste les enfants et les histoires : il écrit pour eux, dirige des journaux pour la jeunesse et recueille les contes et les légendes du peuple hongrois.',
    'Son grand recueil, Le Monde des contes et légendes magyars, paraît en cinq volumes de 1894 à 1896. Il paraît au moment où la Hongrie fête, en 1896, les mille ans de l\'arrivée des Hongrois dans leur pays. Benedek y réécrit les contes dans une langue simple et vivante.',
    'En Hongrie, on l\'appelle affectueusement « Elek apó », c\'est-à-dire « grand-père Elek ». En hongrois, le nom de famille se place avant le prénom : là-bas, il est donc Benedek Elek.'
  ],
  avant: {
    resume: 'Un arbre extraordinaire, des frères lancés sur la trace d\'un cerf merveilleux… Les contes et légendes hongrois mêlent la magie, la ruse et les vieux récits du peuple magyar.',
    conseils: [
      'Les contes sont indépendants les uns des autres : lis-les dans l\'ordre que tu veux, un ou deux par soir.',
      'Selon les traductions, le choix des contes et leurs titres changent. Cherche ceux que l\'on te conseille plus bas.',
      'Certains contes anciens sont rudes. Commence par les deux récits que l\'on te conseille plus bas.',
      'Lis-les à voix haute : Benedek les a écrits comme on les raconte, avec des formules qui reviennent.'
    ],
    personnages: [
      { nom: 'Le héros pauvre', alias: 'berger, porcher ou garçon de ferme', role: 'Dans beaucoup de contes hongrois, un garçon modeste qui ose tenter ce que les puissants n\'osent pas.', emoji: '🐑' },
      { nom: 'Le roi', alias: 'un personnage fréquent des contes', role: 'Dans bien des contes, un roi puissant mais pas toujours très sage, qui lance des défis à ceux qui veulent épouser sa fille.', emoji: '👑' },
      { nom: 'Le plus jeune fils', alias: 'le cadet dont on se moque', role: 'Dans beaucoup de contes, le benjamin de trois frères, que tout le monde croit incapable de réussir.', emoji: '🧒' },
      { nom: 'Les deux frères', alias: 'Hunor et Magor (ou Magyar) selon les versions', role: 'Deux frères chasseurs qui partent à la poursuite d\'un cerf extraordinaire.', emoji: '🦌' }
    ],
    glossaire: [
      { mot: 'magyar', def: 'le nom que les Hongrois se donnent à eux-mêmes et à leur langue' },
      { mot: 'táltos', def: 'dans les traditions hongroises, être doué de pouvoirs magiques ; se dit aussi d\'un cheval enchanté' },
      { mot: 'légende', def: 'récit ancien qui mêle l\'histoire d\'un peuple et le merveilleux' },
      { mot: 'Transylvanie', def: 'région de montagnes et de forêts, aujourd\'hui en Roumanie' }
    ]
  },
  pendant: [
    { partie: 'Petits héros malins', reperes: 'Dans beaucoup de contes hongrois, un garçon pauvre ou un cadet affronte plus puissant que lui. Quand tu en rencontres un, observe comment la parole et la ruse remplacent la force.' },
    { partie: 'L\'arbre qui monte au ciel', reperes: 'L\'un des contes les plus célèbres de Hongrie. Un héros entreprend une ascension que personne n\'a jamais réussie. Note tout ce qu\'il découvre à mesure qu\'il monte.' },
    { partie: 'Le cerf merveilleux', reperes: 'Une des grandes légendes sur l\'origine des Hongrois. Deux frères suivent un cerf à travers des terres inconnues. Repère ce que la légende veut expliquer.' }
  ],
  apres: {
    questions: [
      'Dans ces contes, les plus petits et les plus pauvres réussissent souvent. Pourquoi, à ton avis, aimait-on tant ces histoires ?',
      'Quel conte hongrois ressemble à un conte que tu connaissais déjà ? Qu\'est-ce qui change ?',
      'Si un animal merveilleux pouvait te parler et te conseiller, lequel choisirais-tu, et que lui demanderais-tu ?'
    ],
    aime: [
      { id: 'contes-slovaques', pourquoi: 'Des contes d\'un pays voisin de la Hongrie, avec des héros courageux et des montagnes enchantées.' },
      { id: 'contes-nemcova', pourquoi: 'Les contes d\'Europe centrale réunis par une grande conteuse tchèque, pleins de magie et de bon sens.' }
    ],
    pasaime: [
      { id: 'fables-krylov', pourquoi: 'Trop longs ? Des fables russes très courtes, drôles et pleines d\'animaux.' },
      { id: 'munchhausen', pourquoi: 'Envie de rire davantage ? Les exploits incroyables d\'un baron qui ne recule devant aucun mensonge.' }
    ]
  },
  quiz: [
    { q: 'Jusqu\'où monte l\'arbre extraordinaire d\'un conte célèbre du recueil ?', choix: ['jusqu\'au ciel', 'jusqu\'au toit du château', 'jusqu\'à la cime d\'une montagne', 'jusqu\'à la fenêtre d\'une tour'], ok: 0 },
    { q: 'Combien de frères partent à la poursuite du cerf merveilleux ?', choix: ['deux', 'trois', 'sept', 'douze'], ok: 0 },
    { q: 'Selon la légende du cerf merveilleux, de quels peuples ces frères chasseurs sont-ils les ancêtres ?', choix: ['les Huns et les Magyars', 'les Francs et les Gaulois', 'les Grecs et les Romains', 'les Vikings et les Saxons'], ok: 0 }
  ],
  carte: { nom: 'Elek Benedek', dates: '1859-1929', fait: 'Les Hongrois l\'appellent « Elek apó », grand-père Elek : il a passé sa vie à raconter et à écrire des contes pour les enfants.' }
});
