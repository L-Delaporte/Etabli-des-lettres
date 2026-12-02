/** Fiche complète : Contes (Jacob et Wilhelm Grimm). */
LettresBank.fiche('contes-grimm', {
  auteur: [
    'Jacob et Wilhelm Grimm naissent à Hanau, en Allemagne, en 1785 et 1786. Ils font des études de droit, mais leur vraie passion, c\'est la langue allemande et les vieilles histoires qu\'on se transmet de bouche à oreille.',
    'Pour sauver ces récits de l\'oubli, ils les recueillent auprès de gens de leur entourage, autour de la ville de Kassel. Parmi eux, une conteuse, Dorothea Viehmann, qui habitait un village voisin et connaissait des dizaines de contes.',
    'Le premier volume des Contes de l\'enfance et du foyer paraît en 1812, le second en 1815. Wilhelm les réécrit d\'édition en édition pour les rendre plus vivants. La dernière édition parue de leur vivant compte plus de deux cents contes.',
    'Les deux frères sont aussi de grands savants. Ils commencent un immense dictionnaire de la langue allemande, si long à écrire qu\'il n\'a été terminé qu\'en 1961.'
  ],
  avant: {
    resume: 'Une fillette au chaperon rouge, un frère et une sœur perdus dans la forêt, quatre animaux qui partent pour la ville de Brême, un tailleur qui se croit invincible… Chaque conte ouvre la porte d\'un monde de forêts, de moulins et de châteaux où tout peut arriver.',
    conseils: [
      'Les contes sont courts : lis-en un ou deux par soir, à voix haute si tu peux.',
      'Choisis une traduction complète faite depuis l\'allemand, plutôt qu\'une version raccourcie.',
      'Certains contes anciens sont rudes. Commence par ceux que l\'on te conseille plus bas.',
      'Compare avec les contes de Perrault : tu retrouveras Cendrillon et le Petit Chaperon rouge, racontés autrement.'
    ],
    personnages: [
      { nom: 'Hänsel et Gretel', alias: 'un frère et une sœur', role: 'Les enfants d\'un pauvre bûcheron, qui se retrouvent seuls au milieu de la forêt.', emoji: '🌲' },
      { nom: 'Le Petit Chaperon rouge', alias: 'la petite fille au bonnet rouge', role: 'Elle traverse la forêt pour porter à manger à sa grand-mère.', emoji: '🧺' },
      { nom: 'Les Musiciens de Brême', alias: 'un âne, un chien, un chat et un coq', role: 'Quatre vieux animaux dont les maîtres ne veulent plus. Ils décident de partir ensemble.', emoji: '🐓' },
      { nom: 'Le vaillant petit tailleur', alias: 'le héros de « Sept d\'un coup »', role: 'Un petit artisan très fier de lui, qui part sur les routes pour faire connaître son exploit.', emoji: '🧵' },
      { nom: 'Dame Holle', alias: 'la vieille femme sous le puits', role: 'Elle vit dans un monde mystérieux, de l\'autre côté d\'un puits, et cherche quelqu\'un pour l\'aider à tenir sa maison.', emoji: '❄️' }
    ],
    glossaire: [
      { mot: 'conte merveilleux', def: 'récit où la magie fait partie du monde : animaux qui parlent, fées, objets enchantés' },
      { mot: 'meunier', def: 'artisan qui fait tourner un moulin pour moudre le grain en farine' },
      { mot: 'rouet', def: 'petite machine à roue qui sert à filer la laine ou le lin' },
      { mot: 'bûcheron', def: 'homme dont le métier est d\'abattre les arbres dans la forêt' }
    ]
  },
  pendant: [
    { partie: 'Contes de la forêt', reperes: 'Hänsel et Gretel, Le Petit Chaperon rouge, Blanche-Neige. Dans les contes des Grimm, la forêt est le lieu des épreuves. Observe ce que les héros y rencontrent, et ce qui les aide à avancer.' },
    { partie: 'Animaux malins', reperes: 'Les Musiciens de Brême, Le Roi Grenouille, Le Lièvre et le Hérisson. Ici, les animaux parlent et réfléchissent. Repère qui est le plus rusé, et ce que chacun veut obtenir.' },
    { partie: 'Petits héros', reperes: 'Le Vaillant Petit Tailleur, Les Lutins et le Cordonnier, La Bouillie sucrée. Des gens modestes, un artisan ou une petite fille, vivent des aventures extraordinaires. Note ce qui les rend attachants.' },
    { partie: 'Patience et courage', reperes: 'Dame Holle et Blanche-Neige et Rose-Rouge. Deux contes où l\'on parle de patience, de travail et de bonté. Lis-les lentement et observe comment les héroïnes se comportent avec ceux qu\'elles rencontrent.' }
  ],
  apres: {
    questions: [
      'Quel conte aimerais-tu raconter à ton tour à un plus petit ? Que changerais-tu ?',
      'Les héros des contes sont souvent les plus jeunes ou les plus petits. Pourquoi, à ton avis ?',
      'Ces contes ont été racontés pendant des siècles avant d\'être écrits. Que perd-on, et que gagne-t-on, quand on les écrit ?'
    ],
    aime: [
      { id: 'contes-perrault', pourquoi: 'Les contes de fées français, plus anciens : compare Cendrillon et le Petit Chaperon rouge dans les deux recueils.' },
      { id: 'contes-bechstein', pourquoi: 'Un autre grand recueil de contes allemands, longtemps aussi lu que celui des Grimm.' }
    ],
    pasaime: [
      { id: 'contes-andersen', pourquoi: 'Envie d\'autre chose ? Des contes presque tous inventés par un poète, où les jouets et les objets parlent.' },
      { id: 'fables-florian', pourquoi: 'Trop longs ? Des fables très courtes et souriantes, avec une morale à la fin.' }
    ]
  },
  quiz: [
    { q: 'Vers quelle ville partent les quatre animaux musiciens ?', choix: ['Brême', 'Berlin', 'Hambourg', 'Vienne'], ok: 0 },
    { q: 'Comment s\'appelle le frère de Gretel ?', choix: ['Hänsel', 'Peter', 'Wilhelm', 'Karl'], ok: 0 },
    { q: 'Quels animaux font partie des musiciens de Brême ?', choix: ['un âne, un chien, un chat et un coq', 'un cheval, un loup, un chat et une poule', 'un âne, un renard, un lapin et un coq', 'un bœuf, un chien, une oie et un canard'], ok: 0 }
  ],
  carte: { nom: 'Jacob et Wilhelm Grimm', dates: 'XIXe siècle', fait: 'Jacob (1785-1863) et Wilhelm (1786-1859) ont aussi commencé un immense dictionnaire de l\'allemand, achevé seulement en 1961.' }
});
