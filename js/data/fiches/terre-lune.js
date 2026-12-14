/** Fiche complète : De la Terre à la Lune (Jules Verne). */
LettresBank.fiche('terre-lune', {
  auteur: [
    'Jules Verne a trente-sept ans quand paraît ce roman. Le succès de Cinq semaines en ballon, puis du Voyage au centre de la Terre, l\'a rendu célèbre : il se consacre désormais à ses « Voyages extraordinaires ».',
    'Le roman paraît d\'abord en feuilleton dans un grand journal, le Journal des débats, en 1865, puis en livre chez son éditeur Hetzel. Les lecteurs attendent chaque épisode avec impatience.',
    'Verne situe l\'histoire aux États-Unis, juste après la guerre de Sécession. Il imagine des artilleurs qui s\'ennuient en temps de paix et cherchent un nouveau défi. Il travaille ses calculs avec soin et s\'amuse aussi beaucoup de ses personnages.',
    'Un siècle plus tard, les missions Apollo partiront, elles aussi, de Floride vers la Lune. Verne a même écrit une suite, Autour de la Lune, publiée quelques années après.'
  ],
  avant: {
    resume: 'Baltimore, après la guerre de Sécession. Les membres du Gun-Club, des passionnés de canons, n\'ont plus rien à faire. Leur président, Impey Barbicane, leur propose alors un projet grandiose : envoyer un projectile jusqu\'à la Lune. Toute l\'Amérique s\'enthousiasme.',
    conseils: [
      'Les calculs et les explications techniques peuvent être survolés : retiens l\'idée générale et passe à la suite.',
      'Verne se moque gentiment de ses personnages : leurs exagérations sont faites pour te faire sourire.',
      'Les chapitres sont courts et rythmés : un ou deux par soir, comme les lecteurs du feuilleton de 1865.',
      'Choisis une édition illustrée : les gravures d\'origine montrent le canon, les foules et l\'ambiance du roman.'
    ],
    personnages: [
      { nom: 'Impey Barbicane', alias: 'le président du Gun-Club', role: 'Calme, sérieux et très décidé. C\'est lui qui lance le grand projet lunaire.', emoji: '🎩' },
      { nom: 'J.-T. Maston', alias: 'le secrétaire du Gun-Club', role: 'Le membre le plus enthousiaste du club, avec un crochet de fer à la place d\'une main. Toujours prêt à s\'emporter.', emoji: '🪝' },
      { nom: 'Le capitaine Nicholl', alias: 'le grand rival de Barbicane', role: 'Spécialiste des plaques de blindage. Il ne croit pas du tout au projet et le fait savoir.', emoji: '🛡️' },
      { nom: 'Les membres du Gun-Club', alias: 'les artilleurs de Baltimore', role: 'Des inventeurs de canons, passionnés et bruyants, qui s\'ennuient depuis la fin de la guerre.', emoji: '💥' }
    ],
    glossaire: [
      { mot: 'artilleur', def: 'soldat ou spécialiste chargé des canons' },
      { mot: 'projectile', def: 'objet lancé avec force, comme un boulet tiré par un canon' },
      { mot: 'fonte', def: 'métal à base de fer que l\'on fait fondre puis couler dans un moule' },
      { mot: 'observatoire', def: 'bâtiment équipé de télescopes pour étudier le ciel' },
      { mot: 'guerre de Sécession', def: 'guerre qui a opposé le Nord et le Sud des États-Unis de 1861 à 1865' }
    ]
  },
  pendant: [
    { partie: 'Le défi du Gun-Club', reperes: 'Barbicane présente son projet et les savants sont consultés. Observe l\'enthousiasme de la foule et la manière dont Verne s\'en amuse.' },
    { partie: 'Calculs et préparatifs', reperes: 'Il faut choisir le lieu, la taille du canon, le métal, la poudre. Note les problèmes à résoudre un par un : c\'est un vrai chantier d\'ingénieurs.' },
    { partie: 'L\'Amérique en ébullition', reperes: 'Le projet passionne le monde entier, et les rivalités s\'en mêlent. Observe comment chaque personnage réagit aux nouvelles qui arrivent.' }
  ],
  apres: {
    questions: [
      'Le projet du Gun-Club te paraît-il génial, fou, ou les deux à la fois ? Pourquoi ?',
      'Quelles idées de Verne se sont réalisées avec les vrais voyages vers la Lune ? Lesquelles restent impossibles ?',
      'Verne se moque gentiment des Américains enthousiastes. Quel personnage t\'a le plus fait rire ?'
    ],
    aime: [
      { id: 'centre-terre', pourquoi: 'Même auteur, autre direction : au lieu de monter vers la Lune, on descend au cœur de la Terre.' },
      { id: 'tour-du-monde', pourquoi: 'Encore Verne et son humour : un gentleman imperturbable parie qu\'il fera le tour du monde en quatre-vingts jours.' }
    ],
    pasaime: [
      { id: 'micromegas', pourquoi: 'Trop de calculs ? Un voyage dans l\'espace très court, plein d\'esprit, avec un géant venu de Sirius.' },
      { id: 'munchhausen', pourquoi: 'Envie de fantaisie pure ? Le baron, lui, raconte des voyages impossibles sans s\'embarrasser de chiffres.' }
    ]
  },
  quiz: [
    { q: 'Quel nom donne-t-on au canon géant ?', choix: ['la Columbiad', 'la Grosse Bertha', 'la Lunaire', 'l\'Américaine'], ok: 0 },
    { q: 'Dans quel État américain le canon est-il finalement construit ?', choix: ['la Floride', 'la Californie', 'le Maryland', 'la Virginie'], ok: 0 },
    { q: 'De quel pays vient Michel Ardan, qui veut voyager dans le projectile ?', choix: ['de France', 'd\'Angleterre', 'd\'Italie', 'd\'Allemagne'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Un siècle avant les missions Apollo, il imaginait déjà un départ vers la Lune depuis la Floride.' }
});
