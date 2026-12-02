/** Fiche complète : Contes italiens (Italo Calvino). */
LettresBank.fiche('contes-italiens', {
  auteur: [
    'Italo Calvino naît en 1923 à Cuba, où ses parents, deux savants spécialistes des plantes, travaillent alors. Il grandit ensuite à San Remo, sur la côte italienne, au milieu des jardins de son père.',
    'Dans les années 1950, il travaille pour une maison d\'édition de Turin. On lui confie une grande mission : offrir à l\'Italie un recueil de contes populaires, comme les frères Grimm l\'avaient fait pour l\'Allemagne.',
    'Calvino lit les recueils de nombreux savants du XIXe siècle, écrits dans les dialectes de chaque région. Il choisit deux cents contes, les traduit en italien et les réécrit d\'une plume légère. Le livre paraît en 1956.',
    'À la fin, il ajoute des notes pour dire d\'où vient chaque conte et ce qu\'il y a changé. Ce grand travail l\'a occupé pendant environ deux ans.'
  ],
  avant: {
    resume: 'Un voyage à travers toute l\'Italie, d\'une région à l\'autre. Des rois distraits, des paysans plus malins que les seigneurs, des princes changés en animaux, des objets qui obéissent à une formule magique, et des farceurs qui font rire toute la place du village.',
    conseils: [
      'Les contes sont classés par région : choisis une région que tu connais ou dont tu rêves, et commence par là.',
      'Le livre est épais, mais chaque conte se lit en quelques minutes. Pioche-les dans le désordre.',
      'Si ton édition contient les notes de Calvino, lis-les : elles racontent d\'où vient chaque histoire.',
      'Quelques contes anciens sont plus sombres. Si l\'un d\'eux te déplaît, passe au suivant : les contes drôles sont nombreux.'
    ],
    personnages: [
      { nom: 'Giufà', alias: 'le nigaud de Sicile', role: 'Un garçon naïf qui prend tout au pied de la lettre. Ses bêtises font rire depuis des siècles.', emoji: '🤪' },
      { nom: 'Le prince crabe', alias: 'un prince sous une carapace', role: 'Un prince transformé en crabe. Qui saura le reconnaître sous sa carapace ?', emoji: '🦀' },
      { nom: 'Le roi distrait', alias: 'un roi de bien des contes', role: 'Un roi qui a la tête ailleurs et se laisse facilement surprendre par plus malin que lui.', emoji: '👑' },
      { nom: 'Le paysan rusé', alias: 'un héros de bien des contes', role: 'Pauvre mais plein d\'esprit, il trouve toujours une réponse pour tenir tête aux puissants.', emoji: '🧑‍🌾' }
    ],
    glossaire: [
      { mot: 'dialecte', def: 'façon de parler propre à une région, avec ses mots et son accent' },
      { mot: 'conte populaire', def: 'histoire transmise de bouche à oreille par les gens, sans auteur connu' },
      { mot: 'nigaud', def: 'personne naïve et maladroite, qui comprend tout de travers' },
      { mot: 'folkloriste', def: 'savant qui recueille les contes, les chansons et les coutumes d\'un peuple' }
    ]
  },
  pendant: [
    { partie: 'Le Nord : Alpes et plaines', reperes: 'Commence par les contes du Nord. Observe les décors : montagnes, villes marchandes, lagunes. Cherche le conte du prince crabe et repère qui ose s\'approcher de lui.' },
    { partie: 'Le Centre : Toscane et Rome', reperes: 'Les contes du centre de l\'Italie sont souvent pleins de malice. Note les paysans rusés et les rois faciles à duper. Lequel te fait le plus rire ?' },
    { partie: 'Le Sud et la Sicile', reperes: 'Voici Giufà et ses bêtises, et des contes où la mer n\'est jamais loin. Lis quelques histoires de Giufà à la suite : comment s\'y prend-il, à chaque fois, pour tout comprendre de travers ?' }
  ],
  apres: {
    questions: [
      'Quelle région d\'Italie aimerais-tu visiter après ce voyage dans ses contes ? Pourquoi ?',
      'Calvino a réécrit des contes très anciens. À ton avis, a-t-on le droit de changer une histoire qu\'on raconte ?',
      'Giufà fait rire en se trompant tout le temps. Connais-tu d\'autres personnages qui font rire comme lui ?'
    ],
    aime: [
      { id: 'baron-perche', pourquoi: 'Un roman de Calvino lui-même : un jeune garçon grimpe un jour dans les arbres et décide d\'y vivre.' },
      { id: 'pinocchio', pourquoi: 'Toujours en Italie : la marionnette de bois la plus célèbre du monde, entre bêtises et aventures.' }
    ],
    pasaime: [
      { id: 'histoires-telephone', pourquoi: 'Trop long ? Un autre Italien, Gianni Rodari, et ses histoires très courtes, drôles et pleines d\'idées.' },
      { id: 'chat-perche', pourquoi: 'Envie d\'une ferme plutôt que de rois ? Deux fillettes et des animaux qui parlent, avec beaucoup d\'humour.' }
    ]
  },
  quiz: [
    { q: 'Comment Calvino a-t-il classé les contes de son recueil ?', choix: ['par région d\'Italie', 'par ordre alphabétique', 'du plus court au plus long', 'par date d\'écriture'], ok: 0 },
    { q: 'En quel animal le prince est-il changé, dans l\'un des contes ?', choix: ['en crabe', 'en grenouille', 'en serpent', 'en ours'], ok: 0 },
    { q: 'De quelle île vient Giufà, le célèbre nigaud ?', choix: ['la Sicile', 'la Sardaigne', 'la Corse', 'Malte'], ok: 0 }
  ],
  carte: { nom: 'Italo Calvino', dates: '1923-1985', fait: 'Né à Cuba, il a grandi en Italie et a donné à son pays un grand recueil de contes, comme les frères Grimm pour l\'Allemagne.' }
});
