/** Fiche complète : Contes de fées anglais (Joseph Jacobs). */
LettresBank.fiche('contes-anglais', {
  auteur: [
    'Joseph Jacobs naît en 1854 à Sydney, en Australie. Jeune homme, il part étudier en Angleterre, à l\'université de Cambridge. Il devient historien et grand spécialiste des contes et des traditions populaires.',
    'À son époque, les enfants anglais connaissent surtout les contes de Perrault ou des frères Grimm. Jacobs veut leur rendre leurs propres contes. Il les cherche dans de vieux livres, dans des revues savantes, et auprès de gens qui se souviennent des histoires de leur enfance.',
    'Il récrit chaque conte pour les enfants, dans une langue simple et vive, comme on raconte à voix haute. Le recueil paraît à Londres en 1890, avec des illustrations de John D. Batten. Le succès est tel que Jacobs publie ensuite d\'autres recueils, dont des contes celtes.',
    'À la fin du livre, Jacobs a ajouté des notes pour les adultes : il y explique d\'où vient chaque conte et à quels contes d\'autres pays il ressemble.'
  ],
  avant: {
    resume: 'Un garçon pauvre part vendre la vache de sa mère. Trois petits cochons quittent la maison pour construire chacun la sienne. Une drôle de visite se prépare chez trois ours. Bienvenue dans les contes anglais, pleins de géants, de héros malins et de formules à répéter.',
    conseils: [
      'Les contes sont courts : un ou deux par soir, c\'est parfait. Lis-les à voix haute, surtout les refrains.',
      'Les titres changent selon les traductions. Certains contes, comme Tom Tit Tot ou Henny-Penny, gardent souvent leur nom anglais.',
      'Quelques contes sont plus sombres que les autres : tu peux les laisser de côté et piocher dans les plus joyeux.',
      'Choisis une traduction complète du recueil de Jacobs, plutôt qu\'un album qui ne garde que deux ou trois contes.'
    ],
    personnages: [
      { nom: 'Jack', alias: 'le garçon du haricot magique', role: 'Un garçon pauvre qui vit seul avec sa mère. Ce n\'est pas le plus raisonnable, mais il a du courage à revendre.', emoji: '🫘' },
      { nom: 'Les trois petits cochons', alias: 'trois frères qui quittent leur mère', role: 'Chacun doit bâtir sa propre maison. Ils ne choisissent pas tous le même matériau.', emoji: '🐷' },
      { nom: 'Les trois ours', alias: 'un grand, un moyen et un tout petit', role: 'Trois ours qui vivent dans une maison au milieu des bois, avec chacun son bol, sa chaise et son lit.', emoji: '🐻' },
      { nom: 'Molly Whuppie', alias: 'la plus jeune de trois sœurs', role: 'Une petite fille débrouillarde qui n\'a pas peur des géants.', emoji: '👧' },
      { nom: 'Dick Whittington', alias: 'le garçon de « Whittington et son chat »', role: 'Un orphelin pauvre qui part pour Londres, où l\'on dit que les rues sont pavées d\'or.', emoji: '🐈' }
    ],
    glossaire: [
      { mot: 'géant', def: 'personnage de conte immense et très fort, souvent gourmand et pas très malin' },
      { mot: 'porridge', def: 'bouillie de flocons d\'avoine cuits dans de l\'eau ou du lait, que l\'on mange chaude' },
      { mot: 'ajonc', def: 'arbuste épineux à fleurs jaunes qui pousse sur les landes' }
    ]
  },
  pendant: [
    { partie: 'Les contes de la petite enfance', reperes: 'Les Trois Petits Cochons, Les Trois Ours, Henny-Penny, Johnny-Cake, La Vieille et son cochon. Des contes qui avancent par répétitions et par refrains. Amuse-toi à les apprendre et à les raconter à ton tour.' },
    { partie: 'Jack et les géants', reperes: 'Jack et le haricot magique, Molly Whuppie. Des héros petits et pauvres face à des géants énormes. Observe comment ils s\'en sortent : par la force, ou par la ruse ?' },
    { partie: 'Contes pour rire', reperes: 'Les Trois Benêts, Jack le paresseux, Mr Vinegar, Master of all Masters. Des personnages qui font tout de travers. Lis-les en mettant le ton, comme un conteur.' },
    { partie: 'Contes merveilleux', reperes: 'Tom Tit Tot, Cap o\' Rushes, Whittington et son chat, Le Puits du bout du monde, Kate Crackernuts. Des contes un peu plus longs, avec de la magie et de grands changements de vie. Note ce que chaque héros doit trouver ou deviner.' }
  ],
  apres: {
    questions: [
      'Beaucoup de héros de ces contes sont petits, pauvres ou pris pour des sots. Pourquoi, à ton avis, les conteurs aiment-ils tant ce genre de héros ?',
      'Quel refrain ou quelle formule t\'est resté en tête ? Pourrais-tu raconter le conte en entier à quelqu\'un ?',
      'Ces contes ressemblent-ils à ceux que tu connaissais déjà ? Qu\'est-ce qui les rend anglais, selon toi ?'
    ],
    aime: [
      { id: 'contes-norvegiens', pourquoi: 'D\'autres contes populaires venus du Nord, avec un jeune frère malin et des trolls à berner.' },
      { id: 'robin-hood', pourquoi: 'Toujours l\'Angleterre d\'autrefois : un héros joyeux et rusé qui vit dans la forêt avec ses compagnons.' }
    ],
    pasaime: [
      { id: 'histoires-comme-ca', pourquoi: 'Trop de géants ? Des histoires drôles qui expliquent comment les animaux sont devenus ce qu\'ils sont.' },
      { id: 'alice', pourquoi: 'Envie d\'une seule longue histoire ? Une fillette tombe dans un pays où rien ne se passe comme prévu.' }
    ]
  },
  quiz: [
    { q: 'Que reçoit Jack en échange de la vache ?', choix: ['des haricots', 'une poule', 'une pièce d\'or', 'un sac de blé'], ok: 0 },
    { q: 'En quoi le troisième petit cochon construit-il sa maison ?', choix: ['en briques', 'en paille', 'en ajonc', 'en bois'], ok: 0 },
    { q: 'Quel animal accompagne Dick Whittington dans son conte ?', choix: ['un chat', 'un chien', 'un âne', 'un corbeau'], ok: 0 }
  ],
  carte: { nom: 'Joseph Jacobs', dates: '1854-1916', fait: 'Né en Australie, il a vécu en Angleterre puis aux États-Unis. Historien et folkloriste, il a aussi publié des contes celtes et des fables.' }
});
