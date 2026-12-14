/** Fiche complète : Contes et légendes d'Islande (Jón Árnason). */
LettresBank.fiche('contes-islandais', {
  auteur: [
    'Jón Árnason naît en 1819 dans le nord de l\'Islande, une île de volcans et de glaciers perdue au milieu de l\'Atlantique Nord. Adulte, il devient bibliothécaire à Reykjavík, la capitale.',
    'Il admire le travail des frères Grimm, qui ont recueilli les contes d\'Allemagne. Avec son ami Magnús Grímsson, il décide de faire la même chose pour l\'Islande. Les deux amis publient un premier petit recueil en 1852.',
    'Pour aller plus loin, Jón Árnason écrit à des pasteurs, des fermiers et des étudiants de tout le pays. Il leur demande de noter les histoires qu\'on raconte chez eux. Les contes lui arrivent par lettres, de tout le pays.',
    'Un savant allemand, Konrad Maurer, l\'encourage et l\'aide à trouver un éditeur. Le grand recueil paraît en deux volumes, à Leipzig, en 1862 et 1864. Il est vite traduit en anglais et reste le trésor des contes islandais.'
  ],
  avant: {
    resume: 'En Islande, les longues nuits d\'hiver laissent beaucoup de temps pour raconter. On dit que des elfes invisibles vivent dans les rochers, que des trolls vivent dans les montagnes et que les phoques, au bord de la mer, ne sont pas toujours de simples phoques.',
    conseils: [
      'Les contes sont courts et ne se suivent pas : pioche selon ton humeur, elfes un jour, trolls le lendemain.',
      'Ces récits étaient souvent lus à voix haute pendant les veillées d\'hiver. Essaie de les lire ainsi, en famille.',
      'Les noms islandais ont des lettres étonnantes, comme þ ou ð. Lis-les à ta façon, sans t\'inquiéter.',
      'Garde une carte de l\'Islande près de toi : beaucoup de contes nomment des lieux réels, des fjords et des montagnes.'
    ],
    personnages: [
      { nom: 'Les elfes', alias: 'le « peuple caché » (huldufólk en islandais)', role: 'Des êtres qui vivent dans les rochers et les collines. Ils ressemblent aux humains, mais on ne les voit que s\'ils le veulent bien.', emoji: '🪨' },
      { nom: 'Les trolls', alias: 'géants des montagnes', role: 'Énormes et forts, ils vivent loin des fermes. Ils sont souvent plus bêtes que méchants.', emoji: '⛰️' },
      { nom: 'Le peuple de la mer', alias: 'phoques et créatures des rivages', role: 'Des animaux de la mer qui gardent plus d\'un secret. Observe-les bien quand ils viennent sur la plage.', emoji: '🦭' },
      { nom: 'Les gens des fermes', alias: 'fermiers, bergers, servantes et pasteurs', role: 'Les héros de tous les jours, qui croisent un jour, au détour d\'un rocher, quelqu\'un d\'un autre monde.', emoji: '🐑' }
    ],
    glossaire: [
      { mot: 'fjord', def: 'long bras de mer qui s\'enfonce dans les terres, entre de hautes montagnes' },
      { mot: 'veillée', def: 'soirée passée ensemble à travailler, à chanter ou à écouter des histoires' },
      { mot: 'phoque', def: 'mammifère marin qui nage très bien et vient se reposer sur les rochers du rivage' },
      { mot: 'lande', def: 'grande étendue sauvage, sans arbres, couverte d\'herbes et de mousses' },
      { mot: 'pasteur', def: 'homme chargé d\'une paroisse protestante, comme le prêtre chez les catholiques' }
    ]
  },
  pendant: [
    { partie: 'Le peuple caché', reperes: 'Les contes d\'elfes. Ils vivent tout près des humains, dans les rochers. Observe ce qui arrive à ceux qui les respectent et à ceux qui se moquent d\'eux.' },
    { partie: 'Trolls et géants', reperes: 'Les contes de trolls, dans les montagnes et sur les landes. Note les ruses des humains pour se tirer d\'affaire, et les moments où les trolls deviennent drôles.' },
    { partie: 'Contes de la mer', reperes: 'Les contes de pêcheurs, de rivages et de phoques. Écoute la mer qui revient sans cesse. Demande-toi pourquoi elle tient tant de place dans la vie des Islandais.' },
    { partie: 'Contes merveilleux', reperes: 'Des contes plus longs, avec des rois, des princesses et des épreuves, comme ailleurs en Europe. Cherche ce qui les rend malgré tout islandais.' }
  ],
  apres: {
    questions: [
      'Les elfes islandais vivent à côté des humains sans se montrer. Aimerais-tu croiser un être du peuple caché ? Que lui dirais-tu ?',
      'Les paysages de l\'Islande sont partout dans ces contes. Lequel t\'a le plus frappé ?',
      'Pourquoi, à ton avis, raconte-t-on autant d\'histoires dans un pays où l\'hiver est si long et si sombre ?'
    ],
    aime: [
      { id: 'saga-erik', pourquoi: 'Toujours l\'Islande, mais au temps des Vikings : des navigateurs partent vers des terres inconnues.' },
      { id: 'contes-irlande', pourquoi: 'Une autre île de l\'Atlantique, avec son peuple des fées, ses collines enchantées et ses gens de la mer.' }
    ],
    pasaime: [
      { id: 'moumines', pourquoi: 'Envie de trolls plus doux ? Une famille nordique très tendre, dans une vallée pleine d\'amis.' },
      { id: 'nils', pourquoi: 'Envie d\'une seule grande histoire ? Un garçon traverse toute la Suède sur le dos d\'une oie.' }
    ]
  },
  quiz: [
    { q: 'Comment appelle-t-on les elfes en Islande ?', choix: ['le peuple caché', 'le peuple des neiges', 'les petits voisins', 'les gens du volcan'], ok: 0 },
    { q: 'Où vivent les elfes, d\'après les contes ?', choix: ['dans les rochers', 'au fond des lacs', 'dans les nuages', 'dans les arbres'], ok: 0 },
    { q: 'Dans le conte de la peau de phoque, où l\'homme cache-t-il la peau qu\'il a trouvée ?', choix: ['dans un coffre fermé à clé', 'sous un tas de foin', 'au fond d\'une barque', 'sous une pierre plate'], ok: 0 }
  ],
  carte: { nom: 'Jón Árnason', dates: '1819-1888', fait: 'Bibliothécaire à Reykjavík, il a réuni les contes de toute l\'Islande grâce aux lettres envoyées par des gens de tout le pays.' }
});
