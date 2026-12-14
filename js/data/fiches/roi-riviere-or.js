/** Fiche complète : Le Roi de la Rivière d'or (John Ruskin). */
LettresBank.fiche('roi-riviere-or', {
  auteur: [
    'John Ruskin naît à Londres en 1819. Ses parents l\'emmènent très jeune en voyage en Suisse et en Italie. Il tombe amoureux des Alpes, qu\'il dessine et décrit toute sa vie.',
    'Il devient le plus célèbre critique d\'art de l\'Angleterre de son temps. Il défend les peintres qui regardent vraiment la nature, comme William Turner, et il écrit beaucoup sur la beauté des montagnes et des vieux bâtiments.',
    'Il écrit ce conte en 1841, à vingt-deux ans, pour une très jeune fille, Effie Gray, qui lui avait demandé une histoire. Le conte ne paraît que dix ans plus tard, en 1851, illustré par Richard Doyle.',
    'C\'est le seul conte de fées de Ruskin. On y retrouve tout ce qu\'il aimait : les glaciers, les torrents, la lumière sur les sommets, et l\'idée que la générosité vaut plus que l\'or.'
  ],
  avant: {
    resume: 'Dans une vallée des Alpes si fertile qu\'on l\'appelle la Vallée du Trésor vivent trois frères. Les deux aînés, Schwartz et Hans, sont durs et avares. Le petit Gluck, lui, a bon cœur. Un jour de tempête, pendant que Gluck surveille le rôti, quelqu\'un frappe à la porte.',
    conseils: [
      'Le conte est court, en cinq chapitres : tu peux le lire en une ou deux soirées.',
      'Ruskin décrit les montagnes avec beaucoup de soin. Prends le temps d\'imaginer les couleurs du ciel et des glaciers.',
      'Lis à voix haute les répliques du visiteur : il parle d\'une drôle de façon, et c\'est très amusant.',
      'Choisis une édition illustrée : les dessins d\'origine de Richard Doyle sont pleins de fantaisie.'
    ],
    personnages: [
      { nom: 'Gluck', alias: 'le plus jeune des trois frères', role: 'Un garçon de douze ans, doux et généreux, à qui ses frères laissent tout le travail.', emoji: '🧒' },
      { nom: 'Schwartz', alias: 'le frère aîné', role: 'Un homme avare et dur, qui ne pense qu\'à gagner de l\'argent.', emoji: '💰' },
      { nom: 'Hans', alias: 'l\'autre frère aîné', role: 'Aussi avare que Schwartz, et tout aussi méchant avec le petit Gluck.', emoji: '🪙' },
      { nom: 'L\'étrange visiteur', alias: 'un petit vieux monsieur venu avec la tempête', role: 'Un personnage bizarre qui frappe à la porte un jour de pluie. Qui est-il ? À toi de le découvrir.', emoji: '🌬️' }
    ],
    glossaire: [
      { mot: 'avare', def: 'qui aime l\'argent au point de refuser de le dépenser ou de le partager' },
      { mot: 'Styrie', def: 'région montagneuse du sud-est de l\'Autriche' },
      { mot: 'glacier', def: 'grande masse de glace qui descend lentement le long d\'une montagne' },
      { mot: 'gigot', def: 'cuisse de mouton ou d\'agneau que l\'on fait rôtir' }
    ]
  },
  pendant: [
    { partie: 'Chapitre I', reperes: 'La Vallée du Trésor, les trois frères et une visite inattendue. Observe comment chacun reçoit le visiteur : cela en dit long sur leur caractère.' },
    { partie: 'Chapitre II', reperes: 'La vallée change, et les frères aussi. Gluck reçoit une surprise. Retiens bien ce qu\'on lui apprend sur la Rivière d\'or.' },
    { partie: 'Chapitres III à V', reperes: 'Le voyage dans la montagne. Suis les sentiers, les glaciers et les rochers comme sur une carte. Note les rencontres sur le chemin et la façon dont chaque voyageur y répond.' }
  ],
  apres: {
    questions: [
      'Gluck reste gentil alors que ses frères sont durs avec lui. Est-ce une force ou une faiblesse, à ton avis ?',
      'Quelle est la vraie richesse dans ce conte ? Es-tu d\'accord avec l\'idée de Ruskin ?',
      'Quelle image de la montagne t\'est restée en tête ? Essaie de la dessiner.'
    ],
    aime: [
      { id: 'chant-noel', pourquoi: 'Un autre conte anglais où un avare croise des visiteurs bien étranges, avec beaucoup de cœur.' },
      { id: 'cristal-roche', pourquoi: 'Deux enfants dans la haute montagne, au milieu des glaciers : un récit plein de lumière et de neige.' }
    ],
    pasaime: [
      { id: 'contes-anglais', pourquoi: 'Trop de descriptions ? Des contes anglais très courts et drôles, avec des héros malins et des géants.' },
      { id: 'heidi', pourquoi: 'Envie de rester dans les Alpes avec une vraie histoire d\'amitié ? Une petite fille chez son grand-père.' }
    ]
  },
  quiz: [
    { q: 'Quel objet précieux Gluck doit-il faire fondre pour ses frères ?', choix: ['sa chope en or', 'sa montre en or', 'sa bague en or', 'sa médaille en or'], ok: 0 },
    { q: 'Que faut-il jeter dans la source de la rivière pour la changer en or ?', choix: ['trois gouttes d\'eau bénite', 'trois pièces d\'or', 'trois grains de sel', 'trois pétales de rose'], ok: 0 },
    { q: 'Que fait rôtir Gluck quand le visiteur frappe à la porte ?', choix: ['un gigot de mouton', 'un poulet', 'des châtaignes', 'un jambon'], ok: 0 }
  ],
  carte: { nom: 'John Ruskin', dates: '1819-1900', fait: 'Grand critique d\'art, il dessinait lui-même très bien et a passé sa vie à défendre la beauté de la nature et des Alpes.' }
});
