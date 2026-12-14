/** Fiche complète : Le Cœur froid (Wilhelm Hauff). */
LettresBank.fiche('coeur-froid', {
  auteur: [
    'Wilhelm Hauff naît en 1802 à Stuttgart, dans le sud-ouest de l\'Allemagne. Il étudie la théologie à Tübingen, puis devient précepteur dans une famille de Stuttgart : il fait la classe aux enfants de la maison.',
    'Pour ces enfants, il invente et raconte des contes. Il les publie ensuite dans des « almanachs de contes », de petits livres qui paraissent chaque année. Le Cœur froid appartient au dernier, celui de 1828.',
    'Le conte est raconté à l\'intérieur d\'une autre histoire, L\'Auberge du Spessart : des voyageurs, bloqués pour la nuit dans une auberge perdue en forêt, se racontent des histoires pour ne pas s\'endormir.',
    'Hauff connaît très vite le succès, aussi avec un roman historique, Lichtenstein. Mais il meurt à 24 ans, en 1827. Ses contes, eux, sont toujours lus en Allemagne et Le Cœur froid a été adapté plusieurs fois au cinéma.'
  ],
  avant: {
    resume: 'Peter Munk est charbonnier dans la Forêt-Noire, comme son père avant lui. Il passe ses journées seul près de sa meule fumante et rêve d\'être riche et respecté. On dit que deux esprits habitent la forêt : Peter décide d\'aller trouver l\'un d\'eux.',
    conseils: [
      'Le conte est court : deux parties, que tu peux lire en deux soirées.',
      'Le début décrit les habitants de la Forêt-Noire et leurs métiers. Ne le survole pas : tout le conte en dépend.',
      'Choisis une traduction complète, et si possible illustrée : la forêt de sapins y devient un vrai personnage.',
      'Lis à voix haute les petits vers que Peter doit réciter : ils sonnent comme une formule magique.'
    ],
    personnages: [
      { nom: 'Peter Munk', alias: 'Peter le charbonnier', role: 'Jeune charbonnier de la Forêt-Noire. Il trouve son métier sale et solitaire, et envie ceux qui ont de l\'argent.', emoji: '🪵' },
      { nom: 'La mère de Peter', alias: 'veuve du vieux charbonnier', role: 'Elle vit avec son fils dans leur petite maison de la forêt et compte sur lui.', emoji: '🏡' },
      { nom: 'Le petit Homme de verre', alias: 'l\'esprit des sapins, gardien des trésors', role: 'Un tout petit esprit de la forêt. Il ne se montre qu\'à certaines personnes, et il faut connaître sa formule.', emoji: '🔮' },
      { nom: 'Michel le Hollandais', alias: 'le géant de la forêt', role: 'Un géant des bois dont on parle à voix basse. Les gens de la forêt s\'en méfient.', emoji: '🌲' }
    ],
    glossaire: [
      { mot: 'charbonnier', def: 'homme qui fabrique du charbon de bois en faisant brûler lentement du bois sous un tas de terre' },
      { mot: 'meule', def: 'ici, le grand tas de bois recouvert de terre que le charbonnier surveille jour et nuit' },
      { mot: 'flotteur de bois', def: 'homme qui assemble des troncs en radeaux et les conduit sur les rivières pour les vendre au loin' },
      { mot: 'Forêt-Noire', def: 'région de montagnes couvertes de sapins sombres, dans le sud-ouest de l\'Allemagne' },
      { mot: 'conte romantique', def: 'conte écrit au début du XIXe siècle, où la nature, le rêve et le mystère tiennent une grande place' }
    ]
  },
  pendant: [
    { partie: 'Première partie', reperes: 'On découvre la Forêt-Noire, ses deux sortes d\'habitants et ses deux esprits. Observe comment Peter regarde les autres : qui admire-t-il, et pourquoi ? Note ce qu\'il souhaite, mot pour mot.' },
    { partie: 'Seconde partie', reperes: 'Le conte continue dans la même forêt. Suis les choix de Peter un à un, et note ce qu\'en pensent sa mère et les gens d\'alentour. Demande-toi ce que veut dire, pour toi, avoir bon cœur.' }
  ],
  apres: {
    questions: [
      'Peter veut être riche et admiré. Que faudrait-il, selon toi, pour être vraiment heureux ?',
      'Pourquoi, à ton avis, Hauff a-t-il choisi un cœur « froid » pour son titre ? Que représente le cœur dans ce conte ?',
      'Si tu rencontrais un esprit de la forêt prêt à exaucer tes vœux, que lui demanderais-tu, et que te garderais-tu de lui demander ?'
    ],
    aime: [
      { id: 'casse-noisette', pourquoi: 'Un autre conte romantique allemand, où le monde ordinaire s\'ouvre sur un royaume étrange.' },
      { id: 'cristal-roche', pourquoi: 'Si la forêt et la montagne t\'ont envoûté : deux enfants face à la nature immense, dans un récit tout en finesse.' }
    ],
    pasaime: [
      { id: 'contes-bechstein', pourquoi: 'Trop sombre ? Des contes allemands plus légers, pleins de tailleurs malins et d\'objets magiques.' },
      { id: 'histoires-comme-ca', pourquoi: 'Envie de sourire ? Des histoires drôles qui expliquent comment les animaux sont devenus ce qu\'ils sont.' }
    ]
  },
  quiz: [
    { q: 'Quel jour de la semaine faut-il être né pour voir le petit Homme de verre ?', choix: ['un dimanche', 'un lundi', 'un jeudi', 'un vendredi'], ok: 0 },
    { q: 'Quelle fabrique Peter demande-t-il au petit Homme de verre ?', choix: ['une verrerie', 'un moulin', 'une scierie', 'une brasserie'], ok: 0 },
    { q: 'Comment s\'appelle le petit esprit des sapins que Peter va trouver ?', choix: ['le petit Homme de verre', 'le Roi des aulnes', 'le Nain de pierre', 'l\'Esprit du vent'], ok: 0 }
  ],
  carte: { nom: 'Wilhelm Hauff', dates: '1802-1827', fait: 'Mort à 24 ans, il a eu le temps d\'écrire trois almanachs de contes, toujours lus et adaptés en Allemagne deux siècles plus tard.' }
});
