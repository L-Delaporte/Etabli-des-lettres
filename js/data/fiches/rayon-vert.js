/** Fiche complète : Le Rayon vert (Jules Verne). */
LettresBank.fiche('rayon-vert', {
  auteur: [
    'En 1882, Jules Verne est déjà célèbre pour ses voyages au fond des mers, sous la terre ou autour du monde. Avec Le Rayon vert, il change de ton : pas de machine extraordinaire, mais une histoire tendre et souriante, au bord de la mer.',
    'Verne aime l\'Écosse depuis 1859. Cette année-là, il y fait l\'un de ses tout premiers voyages à l\'étranger, avec son ami musicien Aristide Hignard. Les lacs, les châteaux et les îles l\'ont ébloui : il y place plusieurs de ses romans.',
    'Le roman paraît d\'abord par épisodes dans un journal, puis en livre en 1882, dans la série des « Voyages extraordinaires » publiée par son éditeur, Hetzel.',
    'Le rayon vert existe vraiment. Au moment exact où le soleil disparaît sous un horizon de mer très pur, un éclair vert peut briller une ou deux secondes. Verne fait d\'un phénomène de lumière le moteur de tout un roman.'
  ],
  avant: {
    resume: 'Écosse. La jeune Helena Campbell vit chez ses deux vieux oncles, qui l\'adorent et ont déjà choisi pour elle un fiancé. Mais un article de journal sur le rayon vert a frappé Helena. Elle l\'annonce : elle ne se mariera pas avant de l\'avoir vu de ses propres yeux.',
    conseils: [
      'Ici, pas de course contre la montre : le roman prend son temps, comme ses personnages qui guettent le soleil.',
      'Les deux oncles, presque identiques, sont très drôles. Amuse-toi à repérer leurs gestes et leurs mots en double.',
      'Garde une carte de l\'Écosse sous la main : tous les lieux du voyage existent, du fleuve Clyde aux îles de l\'ouest.',
      'Choisis une édition illustrée : les gravures d\'origine rendent bien les ciels et les rivages.'
    ],
    personnages: [
      { nom: 'Helena Campbell', alias: 'miss Campbell', role: 'Une jeune Écossaise rêveuse et décidée, élevée par ses oncles. Elle veut voir le rayon vert avant tout.', emoji: '🌅' },
      { nom: 'Sam et Sib Melvill', alias: 'les deux oncles d\'Helena', role: 'Deux frères âgés, inséparables et si semblables qu\'on les confond. Ils ne savent rien refuser à leur nièce.', emoji: '👴' },
      { nom: 'Aristobulus Ursiclos', alias: 'le fiancé choisi par les oncles', role: 'Un jeune savant très sûr de lui, qui explique tout et ne s\'émerveille de rien.', emoji: '🔬' },
      { nom: 'Le rayon vert', alias: 'le vrai héros du titre', role: 'Un éclair de lumière verte, rare et très bref, au coucher du soleil sur la mer.', emoji: '💚' }
    ],
    glossaire: [
      { mot: 'rayon vert', def: 'brève lueur verte que l\'on peut voir, rarement, à l\'instant où le soleil disparaît sous l\'horizon de la mer' },
      { mot: 'clan', def: 'en Écosse, grande famille dont tous les membres portent le même nom' },
      { mot: 'Hébrides', def: 'archipel d\'îles situé au large de la côte ouest de l\'Écosse' },
      { mot: 'basalte', def: 'roche volcanique sombre, qui forme parfois de hautes colonnes régulières' },
      { mot: 'station balnéaire', def: 'ville au bord de la mer où l\'on vient passer des vacances et prendre des bains' }
    ]
  },
  pendant: [
    { partie: 'Au bord de la Clyde', reperes: 'La maison des Melvill, près de Glasgow. On découvre Helena, ses oncles et leurs projets pour elle. Observe comment une simple lecture de journal suffit à lancer tout le voyage.' },
    { partie: 'Oban', reperes: 'Une petite ville de bord de mer, pleine de vacanciers. Chaque soir, on guette le coucher du soleil. Note tout ce qui vient se mettre entre Helena et l\'horizon : nuages, brumes… et bavards.' },
    { partie: 'Les îles', reperes: 'Le voyage continue vers les îles de l\'ouest, avec leurs ruines anciennes et leurs falaises de basalte. Lis lentement les descriptions de la mer et du ciel : Verne s\'y montre peintre.' }
  ],
  apres: {
    questions: [
      'Helena refuse qu\'on décide à sa place. Que penses-tu de sa façon de s\'y prendre ?',
      'Aristobulus Ursiclos explique tout par la science. Savoir comment fonctionne un phénomène enlève-t-il quelque chose à sa beauté ?',
      'As-tu déjà attendu longtemps pour voir quelque chose dans la nature, un coucher de soleil, une étoile filante, un animal ? Raconte.'
    ],
    aime: [
      { id: 'enleve', pourquoi: 'Encore l\'Écosse, ses landes et ses îles, mais cette fois dans une grande aventure de Stevenson.' },
      { id: 'trois-hommes-bateau', pourquoi: 'Si c\'est l\'humour du voyage qui t\'a plu : trois amis et un chien, en barque sur la Tamise.' }
    ],
    pasaime: [
      { id: 'cinq-semaines', pourquoi: 'Trop tranquille ? Le même Verne, mais en ballon au-dessus de l\'Afrique, avec des aventures à chaque page.' },
      { id: 'chambre-jaune', pourquoi: 'Envie de suspense ? Une énigme de chambre fermée, menée par un jeune reporter très malin.' }
    ]
  },
  quiz: [
    { q: 'Quel est le métier d\'Olivier Sinclair, le jeune homme que rencontre Helena ?', choix: ['peintre', 'médecin', 'avocat', 'banquier'], ok: 0 },
    { q: 'Comment s\'appellent les oncles d\'Helena ?', choix: ['Sam et Sib Melvill', 'Tom et Tim Campbell', 'Ned et Ted Mac Gregor', 'Bob et Bill Mac Leod'], ok: 0 },
    { q: 'Dans quelle petite ville de bord de mer le groupe guette-t-il d\'abord le rayon vert ?', choix: ['Oban', 'Édimbourg', 'Aberdeen', 'Inverness'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Grand amoureux de la mer, il a possédé plusieurs bateaux, tous appelés Saint-Michel, à bord desquels il a navigué et écrit.' }
});
