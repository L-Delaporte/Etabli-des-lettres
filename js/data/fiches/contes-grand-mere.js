/** Fiche complète : Contes d'une grand-mère (George Sand). */
LettresBank.fiche('contes-grand-mere', {
  auteur: [
    'George Sand, de son vrai nom Aurore Dupin, naît à Paris en 1804 et grandit à Nohant, dans le Berry, chez sa grand-mère. Elle choisit un nom d\'homme pour signer ses livres et devient l\'une des écrivaines les plus célèbres de son siècle.',
    'À la fin de sa vie, elle vit à Nohant, entourée de sa famille. Son fils Maurice a deux petites filles, Aurore et Gabrielle, et Sand adore jouer avec elles et leur raconter des histoires.',
    'C\'est pour elles qu\'elle écrit ces contes, publiés en deux séries, en 1873 puis en 1876. Elle y mêle le merveilleux avec ce qu\'elle aime le plus : la nature, les plantes, les pierres et les nuages.',
    'Sand était passionnée de botanique et de sciences naturelles. Dans ces contes, les fleurs parlent et les nuages se filent, mais on y apprend aussi à regarder le monde avec attention.'
  ],
  avant: {
    resume: 'Une petite bergère trouve un nuage rose et apprend à le filer comme de la laine. Une fillette découvre un vieux château en ruine où rien n\'est tout à fait ce qu\'il paraît. Une enfant entend les fleurs bavarder dans le jardin. Des contes où le merveilleux surgit de la nature.',
    conseils: [
      'Les contes sont de longueurs très différentes : commence par un court, comme Ce que disent les fleurs.',
      'Le Château de Pictordu est plus long : lis-le en plusieurs soirées, comme un petit roman.',
      'Sand aime les descriptions de la nature. Prends le temps de les imaginer, ce sont des tableaux.',
      'Ces contes ont été écrits pour être lus en famille : partage-les à voix haute avec un plus jeune.'
    ],
    personnages: [
      { nom: 'Catherine', alias: 'la petite bergère du Nuage rose', role: 'Une fillette de la campagne qui découvre un nuage pas comme les autres.', emoji: '☁️' },
      { nom: 'Diane', alias: 'l\'héroïne du Château de Pictordu', role: 'La fille d\'un peintre. Elle a les yeux d\'une artiste et remarque ce que les autres ne voient pas.', emoji: '🎨' },
      { nom: 'Les fleurs', alias: 'les bavardes du jardin', role: 'La rose et ses voisines du jardin ont beaucoup de choses à se dire, pour qui sait les écouter.', emoji: '🌸' },
      { nom: 'La grand-mère', alias: 'celle qui raconte', role: 'La voix de Sand elle-même, qui s\'adresse à ses petites-filles avec tendresse et malice.', emoji: '👵' }
    ],
    glossaire: [
      { mot: 'filer', def: 'tordre des fibres de laine ou de lin pour en faire un long fil' },
      { mot: 'quenouille', def: 'bâton autour duquel on enroule la laine ou le lin avant de les filer' },
      { mot: 'Berry', def: 'région de campagne au centre de la France, où se trouve la maison de Sand, à Nohant' },
      { mot: 'botanique', def: 'science qui étudie les plantes' }
    ]
  },
  pendant: [
    { partie: 'Le Nuage rose', reperes: 'Un conte lumineux. Observe comment Sand transforme un geste de tous les jours, filer la laine, en une aventure magique. Que représente ce nuage, à ton avis ?' },
    { partie: 'Ce que disent les fleurs', reperes: 'Une enfant écoute les fleurs du jardin. Note ce que chaque fleur dit d\'elle-même. Après ta lecture, va regarder des fleurs de plus près : lesquelles reconnais-tu ?' },
    { partie: 'Le Château de Pictordu', reperes: 'Le plus long des trois. Suis Diane dans ce château en ruine et note tout ce qui te semble étrange. Le conte parle aussi de peinture : comment apprend-on à bien voir ?' }
  ],
  apres: {
    questions: [
      'Quel conte t\'a semblé le plus magique ? Et le plus proche de la vraie vie ?',
      'Sand écrit pour ses petites-filles. Si tu écrivais un conte pour quelqu\'un de ta famille, de quoi parlerait-il ?',
      'Après ces contes, regardes-tu les nuages ou les fleurs autrement ? Qu\'as-tu remarqué ?'
    ],
    aime: [
      { id: 'petite-fadette', pourquoi: 'Le même auteur et la même campagne du Berry, dans un roman plein de caractère, pour un peu plus tard.' },
      { id: 'contes-andersen', pourquoi: 'Lui aussi fait parler les fleurs, les jouets et les objets, avec poésie et émotion.' }
    ],
    pasaime: [
      { id: 'jardin-secret', pourquoi: 'Trop de merveilleux ? Un jardin abandonné, de vrais enfants et la nature qui renaît.' },
      { id: 'roi-riviere-or', pourquoi: 'Envie d\'une seule histoire bien rythmée ? Un conte court, avec trois frères et un étrange visiteur.' }
    ]
  },
  quiz: [
    { q: 'Que la petite bergère apprend-elle à filer ?', choix: ['un nuage rose', 'un rayon de soleil', 'une toile d\'araignée', 'des fils d\'or'], ok: 0 },
    { q: 'Pour qui George Sand a-t-elle écrit ces contes ?', choix: ['ses petites-filles', 'ses élèves', 'le roi', 'ses voisins'], ok: 0 },
    { q: 'Dans quelle région George Sand vivait-elle ?', choix: ['le Berry', 'la Bretagne', 'la Provence', 'l\'Alsace'], ok: 0 }
  ],
  carte: { nom: 'George Sand', dates: '1804-1876', fait: 'Née Aurore Dupin, elle a signé ses livres d\'un nom d\'homme et écrit plus de soixante-dix romans, dont plusieurs se passent dans son cher Berry.' }
});
