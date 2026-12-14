/** Fiche complète : L'Année du jardinier (Karel Čapek). */
LettresBank.fiche('annee-jardinier', {
  auteur: [
    'Dans les années 1920, l\'écrivain tchèque Karel Čapek s\'installe à Prague dans une maison double, construite pour lui et son frère Josef. Le jardin, lui, est entièrement à créer.',
    'Čapek se prend de passion pour les plantes, surtout celles des montagnes. Il est aussi journaliste : il raconte les joies et les malheurs des jardiniers dans des chroniques pour un journal.',
    'Ces textes sont réunis dans un livre en 1929, avec d\'autres pages sur le même sujet. Josef, qui est peintre, ajoute des dessins humoristiques.',
    'Ce n\'est pas un manuel : tu n\'y apprendras pas vraiment à jardiner. Čapek se moque surtout, avec tendresse, de tous les passionnés, et d\'abord de lui-même.'
  ],
  avant: {
    resume: 'Le jardinage, un loisir tranquille ? Pas du tout ! De janvier à décembre, Karel Čapek suit un jardinier amateur qui surveille le ciel, lutte avec son tuyau d\'arrosage et rêve déjà de la saison suivante. Chaque mois apporte ses joies et ses petites catastrophes.',
    conseils: [
      'Le texte tchèque de Karel Čapek est libre de droits, mais on le lit en français dans une traduction qui peut être encore protégée : cherche-le en bibliothèque.',
      'Lis un chapitre par mois, au bon moment de l\'année, ou tout le livre en quelques soirées : les deux marchent très bien.',
      'Ne te laisse pas arrêter par les noms de plantes. Tu peux les survoler sans rien perdre de l\'humour.',
      'Pas besoin d\'avoir un jardin : remplace les plantes par ta propre passion, et tu te reconnaîtras sûrement.',
      'Prends le temps de regarder les dessins de Josef Čapek. Choisis si possible une édition qui les garde.'
    ],
    personnages: [
      { nom: 'Le jardinier amateur', alias: 'le héros du livre, qui ressemble à l\'auteur', role: 'Un passionné impatient, jamais content du temps qu\'il fait et toujours prêt à recommencer.', emoji: '🧑‍🌾' },
      { nom: 'L\'ami du mois d\'août', alias: 'celui qui garde le jardin', role: 'Il a gentiment accepté de rendre service, sans savoir tout ce qui l\'attendait.', emoji: '💌' },
      { nom: 'Les amateurs de cactus', alias: 'des passionnés pas comme les autres', role: 'Chacun est persuadé de connaître la seule bonne façon de soigner ses plantes.', emoji: '🌵' }
    ],
    glossaire: [
      { mot: 'chronique', def: 'article régulier où un auteur donne son regard personnel sur un sujet' },
      { mot: 'amateur', def: 'personne qui pratique une activité par plaisir, sans que ce soit son métier' },
      { mot: 'rocaille', def: 'partie d\'un jardin faite de pierres, où poussent des plantes de montagne' },
      { mot: 'terreau', def: 'terre noire et riche, formée de végétaux décomposés, qui nourrit les plantes' }
    ]
  },
  pendant: [
    { partie: 'Le début et l\'hiver', reperes: 'Comment devient-on jardinier ? Puis viennent les mois froids, où il faut surtout attendre. Observe comme l\'auteur transforme de petits soucis en grandes aventures.' },
    { partie: 'Le printemps', reperes: 'Les bourgeons s\'ouvrent et le jardinier ne tient plus en place. Cherche les passages où l\'humour laisse la place à l\'émerveillement.' },
    { partie: 'L\'été', reperes: 'Il faut arroser, espérer la pluie, et même oser partir en vacances. Amuse-toi à repérer toutes les exagérations.' },
    { partie: 'L\'automne et décembre', reperes: 'Le jardin se prépare à se reposer, le jardinier beaucoup moins. Demande-toi ce que l\'auteur dit du temps qui passe.' }
  ],
  apres: {
    questions: [
      'Quelle est ta passion à toi ? Qu\'est-ce qu\'elle te fait faire de drôle ou d\'un peu fou ?',
      'Que peut-on apprendre en s\'occupant d\'une plante, même sur un balcon ?',
      'Quel petit événement de ta journée pourrais-tu raconter comme une grande aventure ?'
    ],
    aime: [
      { id: 'marcovaldo', pourquoi: 'Un rêveur cherche la nature en pleine ville, saison après saison. Drôle et poétique, lui aussi.' },
      { id: 'souvenirs-entomologiques', pourquoi: 'Un savant passionné observe les insectes et les raconte comme des héros.' }
    ],
    pasaime: [
      { id: 'don-camillo', pourquoi: 'Tu veux une vraie galerie de personnages ? Un curé et un maire se chamaillent dans un village italien.' },
      { id: 'voyage-ane', pourquoi: 'Envie de bouger ? Un écrivain traverse les Cévennes à pied, avec une ânesse têtue.' }
    ]
  },
  quiz: [
    { q: 'Qui a dessiné les illustrations du livre ?', choix: ['Josef, le frère de l\'auteur', 'un voisin de l\'auteur', 'la mère de l\'auteur', 'un jardinier de Prague'], ok: 0 },
    { q: 'Selon l\'auteur, que voit-on surtout d\'un jardinier au travail ?', choix: ['son derrière', 'son chapeau', 'ses mains', 'ses bottes'], ok: 0 },
    { q: 'Que fait le jardinier au mois d\'août ?', choix: ['il part en vacances', 'il vend son jardin', 'il plante un sapin', 'il construit une serre'], ok: 0 }
  ],
  carte: { nom: 'Karel Čapek', dates: '1890-1938', fait: 'De tous ses loisirs, le jardinage est celui qu\'il a gardé jusqu\'à la fin de sa vie, dans sa maison de Prague.' }
});
