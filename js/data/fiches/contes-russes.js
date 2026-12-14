/** Fiche complète : Contes populaires russes (Alexandre Afanassiev). */
LettresBank.fiche('contes-russes', {
  auteur: [
    'Alexandre Afanassiev naît en 1826 dans la région de Voronej, en Russie. Il devient historien et travaille aux archives, à Moscou. Il se passionne pour les vieilles croyances et les traditions des peuples slaves.',
    'Il note lui-même peu de contes. Il rassemble surtout ceux que d\'autres ont notés en écoutant les paysans, partout en Russie. L\'écrivain Vladimir Dal, par exemple, lui confie une grande partie de sa propre collection.',
    'Ses Contes populaires russes paraissent en huit fascicules, de 1855 à 1863 : environ six cents contes. Afanassiev garde la façon de parler des conteurs, avec leurs formules et leurs répétitions.',
    'Ces contes ont inspiré de nombreux artistes. Le compositeur Igor Stravinsky en a tiré le ballet L\'Oiseau de feu, en 1910, et le peintre Ivan Bilibine les a illustrés.'
  ],
  avant: {
    resume: 'Dans la Russie des isbas et des forêts de bouleaux, un tsar se demande qui vole les pommes d\'or de son jardin, une jeune fille est envoyée chercher du feu chez Baba Yaga, un paresseux attrape un drôle de poisson. Sur ces routes immenses, on croise des loups qui parlent et des objets magiques.',
    conseils: [
      'Les noms russes changent d\'une traduction à l\'autre : Vassilissa ou Vasilisa, c\'est la même héroïne.',
      'Repère les formules qui reviennent, comme « dans un certain royaume, dans un certain État ». Les conteurs s\'en servaient pour se souvenir.',
      'Beaucoup d\'épreuves arrivent par trois : essaie de deviner la troisième avant de la lire.',
      'Lis-les à voix haute : ces contes ont d\'abord été dits, à la veillée, par des conteurs de village.'
    ],
    personnages: [
      { nom: 'Baba Yaga', alias: 'la vieille de la forêt, « à la jambe d\'os »', role: 'Une sorcière qui vit dans une isba posée sur des pattes de poule, au fond de la forêt. Personne ne sait d\'avance comment elle va recevoir ses visiteurs.', emoji: '🧙‍♀️' },
      { nom: 'Ivan Tsarévitch', alias: 'Ivan, fils du tsar', role: 'Le plus jeune des fils d\'un tsar. Il part sur les routes, souvent sans savoir où il va.', emoji: '🤴' },
      { nom: 'Vassilissa', alias: 'Vasilisa, « la Très Belle »', role: 'Une jeune fille courageuse et pleine de ressources. Son prénom revient dans plusieurs contes.', emoji: '👸' },
      { nom: 'Émélia', alias: 'Iémélia, le nigaud qui dort sur le poêle', role: 'Un garçon paresseux qui n\'aime rien tant que dormir au chaud. Un jour, il va puiser de l\'eau au trou de la glace.', emoji: '🐟' },
      { nom: 'Le Loup gris', alias: 'le compagnon d\'Ivan Tsarévitch', role: 'Un loup qui parle et court plus vite que le vent.', emoji: '🐺' },
      { nom: 'L\'Oiseau de feu', alias: '« Jar-ptitsa » en russe', role: 'Un oiseau aux plumes si brillantes qu\'elles éclairent la nuit.', emoji: '🔥' }
    ],
    glossaire: [
      { mot: 'isba', def: 'maison de paysan russe, construite en rondins de bois' },
      { mot: 'tsar', def: 'nom donné autrefois à l\'empereur de Russie ; tsarévitch : son fils' },
      { mot: 'poêle', def: 'grand fourneau de brique qui chauffe l\'isba ; on dort parfois dessus' },
      { mot: 'verste', def: 'ancienne mesure russe de distance, d\'un peu plus d\'un kilomètre' }
    ]
  },
  pendant: [
    { partie: 'Chez Baba Yaga', reperes: 'Vassilissa la Très Belle et Baba Yaga. Une jeune fille doit entrer dans la forêt et frapper à la porte de la sorcière. Observe ce qui l\'aide, et comment elle se comporte face à la vieille.' },
    { partie: 'L\'Oiseau de feu', reperes: 'Ivan Tsarévitch, l\'Oiseau de feu et le Loup gris. Un long conte de route et d\'épreuves. Compte les fois où Ivan reçoit un conseil, et note s\'il l\'écoute ou non.' },
    { partie: 'Malins et nigauds', reperes: 'Émélia et le Brochet, La Princesse grenouille. Les héros n\'ont pas l\'air de grand-chose au départ. Demande-toi qui est vraiment malin dans ces histoires.' },
    { partie: 'Contes d\'animaux', reperes: 'Le Navet, Kolobok, Le Renard et le Loup. Des contes courts, avec des chansons et des répétitions, que l\'on raconte aux plus petits. Lis-les à voix haute en mettant le ton.' }
  ],
  apres: {
    questions: [
      'Baba Yaga t\'a-t-elle semblé méchante, juste, ou un peu des deux ? Pourquoi ?',
      'Quel objet magique des contes aimerais-tu posséder, et qu\'en ferais-tu ?',
      'Les contes russes ressemblent-ils à ceux que tu connaissais déjà ? Qu\'est-ce qui t\'a surpris ?'
    ],
    aime: [
      { id: 'contes-pouchkine', pourquoi: 'Le même monde de tsars et de poissons magiques, mis en vers par le plus grand poète russe.' },
      { id: 'bylines', pourquoi: 'Les chants héroïques de la vieille Russie : des chevaliers, les bogatyrs, aux exploits extraordinaires.' }
    ],
    pasaime: [
      { id: 'kachtanka', pourquoi: 'Trop de magie ? Une histoire russe sans merveilleux, celle d\'une petite chienne perdue en ville.' },
      { id: 'dachenka', pourquoi: 'Trop long ? Un petit livre tendre et drôle sur la vie d\'un chiot, avec des dessins.' }
    ]
  },
  quiz: [
    { q: 'Sur quoi est posée la maison de Baba Yaga ?', choix: ['des pattes de poule', 'un grand rocher', 'un nuage', 'un tronc d\'arbre'], ok: 0 },
    { q: 'Dans La Princesse grenouille, comment les fils du tsar trouvent-ils leur fiancée ?', choix: ['en tirant une flèche', 'en jetant une pomme', 'en lançant leur bonnet', 'en suivant un oiseau'], ok: 0 },
    { q: 'Grâce au brochet, que font les seaux d\'Émélia ?', choix: ['ils rentrent seuls à la maison', 'ils se remplissent d\'or', 'ils se changent en oiseaux', 'ils se mettent à chanter'], ok: 0 }
  ],
  carte: { nom: 'Alexandre Afanassiev', dates: '1826-1871', fait: 'Il a réuni environ six cents contes venus de toute la Russie, publiés en huit fascicules de 1855 à 1863.' }
});
