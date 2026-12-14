/** Fiche complète : Le Robinson suisse (Johann David Wyss). */
LettresBank.fiche('robinson-suisse', {
  auteur: [
    'Johann David Wyss naît à Berne, en Suisse, en 1743. Il est pasteur et père de quatre fils.',
    'À son époque, tout le monde lit Robinson Crusoé, le roman de Daniel Defoe paru en 1719. Le philosophe Rousseau le conseille même comme premier livre pour les enfants. Wyss invente alors, pour ses fils, l\'histoire d\'une famille naufragée.',
    'Son but est d\'apprendre à ses enfants la nature, les sciences et le goût du travail, en les faisant rêver. Il ne publie pas lui-même ce récit : c\'est son fils Johann Rudolf qui le met en forme et le fait paraître, à partir de 1812.',
    'En France, Isabelle de Montolieu le traduit dès 1814 et y ajoute ses propres épisodes. Jules Verne l\'aimait tant qu\'il en a écrit une suite, Seconde Patrie, en 1900.'
  ],
  avant: {
    resume: 'Une terrible tempête jette un navire sur des rochers, près d\'une côte inconnue. À bord, il reste un pasteur suisse, sa femme et leurs quatre fils. Il faut quitter l\'épave, gagner la terre et tout recommencer sur une île sauvage.',
    conseils: [
      'Le livre est long. Lis-le par petits morceaux, comme une série : chaque chapitre apporte une nouvelle découverte.',
      'Le père explique beaucoup de choses sur les plantes et les animaux. Si un passage te paraît trop savant, passe à la suite.',
      'Il existe beaucoup de versions différentes, plus ou moins longues. Une édition adaptée pour la jeunesse est un bon début.',
      'Note les inventions de la famille au fil de ta lecture : tu seras étonné de tout ce qu\'elle réussit à construire.'
    ],
    personnages: [
      { nom: 'Le père', alias: 'le pasteur, c\'est lui qui raconte', role: 'Calme et savant, il sait presque tout expliquer et guide sa famille.', emoji: '🧔' },
      { nom: 'La mère', alias: 'la femme du pasteur', role: 'Courageuse et prévoyante, elle a toujours ce qu\'il faut sous la main.', emoji: '👩' },
      { nom: 'Fritz', alias: 'l\'aîné des quatre fils', role: 'Hardi et adroit, il veut toujours être le premier à agir.', emoji: '🏹' },
      { nom: 'Ernest', alias: 'le deuxième fils', role: 'Réfléchi et savant, il aime les livres plus que les efforts.', emoji: '📖' },
      { nom: 'Jack', alias: 'ou Jacques, le troisième fils', role: 'Rieur et espiègle, il ne tient pas en place.', emoji: '😜' },
      { nom: 'Franz', alias: 'ou François, le plus jeune', role: 'Le petit dernier, curieux de tout, qui veut faire comme ses grands frères.', emoji: '🧒' }
    ],
    glossaire: [
      { mot: 'naufrage', def: 'accident d\'un navire qui coule ou se brise en mer' },
      { mot: 'épave', def: 'ce qui reste d\'un navire après un naufrage' },
      { mot: 'radeau', def: 'embarcation plate faite de morceaux de bois ou d\'objets flottants attachés ensemble' },
      { mot: 'pasteur', def: 'homme chargé de guider une communauté de protestants' }
    ]
  },
  pendant: [
    { partie: 'Le naufrage', reperes: 'La famille doit quitter le navire échoué. Observe tout ce qu\'elle décide d\'emporter, et comment elle s\'y prend pour rejoindre la terre.' },
    { partie: 'S\'installer sur l\'île', reperes: 'La famille explore l\'île et construit une maison dans un arbre géant. Remarque le talent de chacun des fils, et les leçons que le père tire de chaque découverte.' },
    { partie: 'Au fil des saisons', reperes: 'Les inventions se suivent. Observe comment les garçons grandissent. Amuse-toi aussi à repérer les animaux et les plantes : ils viennent de pays très différents, qui ne se trouvent jamais ensemble dans la réalité !' }
  ],
  apres: {
    questions: [
      'Si tu devais vivre sur une île avec ta famille, quel rôle aimerais-tu jouer ?',
      'Quelle invention de la famille t\'a le plus impressionné ?',
      'Aimerais-tu vivre loin de tout, comme cette famille ? Qu\'est-ce qui te plairait, et qu\'est-ce qui te manquerait ?'
    ],
    aime: [
      { id: 'ile-mysterieuse', pourquoi: 'Des naufragés reconstruisent toute une vie sur une île grâce aux sciences, par l\'auteur qui admirait ce livre.' },
      { id: 'deux-ans-vacances', pourquoi: 'Cette fois, ce sont des enfants seuls qui doivent s\'organiser sur une île inconnue.' }
    ],
    pasaime: [
      { id: 'kensuke', pourquoi: 'Trop long ? Un garçon échoue sur une île, dans un roman court et émouvant.' },
      { id: 'histoires-comme-ca', pourquoi: 'Trop de leçons ? Des histoires d\'animaux drôles et inventées, à lire à voix haute.' }
    ]
  },
  quiz: [
    { q: 'Avec quoi la famille fabrique-t-elle le bateau qui la mène de l\'épave à la terre ?', choix: ['des tonneaux coupés en deux', 'des portes du navire', 'des troncs de palmier', 'des voiles cousues'], ok: 0 },
    { q: 'Comment la famille monte-t-elle d\'abord dans sa maison de l\'arbre ?', choix: ['par une échelle de corde', 'par un pont de lianes', 'par un mât de navire', 'par une rampe de terre'], ok: 0 },
    { q: 'Dans quoi la famille taille-t-elle ses premières assiettes et ses bols ?', choix: ['des calebasses', 'des écorces d\'arbre', 'des feuilles roulées', 'de la pierre tendre'], ok: 0 }
  ],
  carte: { nom: 'Johann David Wyss', dates: '1743-1818', fait: 'Il a inventé ce récit pour ses quatre fils. C\'est l\'un d\'eux, Johann Rudolf, qui l\'a publié, et qui a aussi écrit les paroles d\'un ancien hymne suisse.' }
});
