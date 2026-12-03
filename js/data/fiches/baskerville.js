/** Fiche complète : Le Chien des Baskerville (Arthur Conan Doyle). */
LettresBank.fiche('baskerville', {
  auteur: [
    'En 1901, Arthur Conan Doyle n\'a plus écrit d\'enquête de Sherlock Holmes depuis huit ans. Il pensait en avoir fini avec son détective.',
    'Un ami journaliste, Bertram Fletcher Robinson, lui fait connaître de vieilles légendes de chiens fantômes. Ensemble, ils explorent le Dartmoor, une grande lande sauvage du sud-ouest de l\'Angleterre.',
    'Le roman paraît en feuilleton dans un magazine de Londres, The Strand, d\'août 1901 à avril 1902. Chaque épisode s\'arrête au moment où l\'on veut savoir la suite.',
    'Holmes apparaît dans quatre romans et de nombreuses nouvelles. Parmi les romans, celui-ci est souvent le préféré des passionnés.'
  ],
  avant: {
    resume: 'Un médecin de campagne vient consulter Sherlock Holmes à Londres. Une vieille légende parle d\'un chien monstrueux qui poursuit la famille Baskerville. Or Sir Henry, le dernier héritier, arrive d\'Amérique pour habiter le château familial, au bord de la lande. Y est-il en sécurité ?',
    conseils: [
      'L\'ambiance est mystérieuse. Si tu es sensible, lis-le plutôt en plein jour, ou commence par Les Aventures de Sherlock Holmes.',
      'Le chapitre 2 raconte la légende, dans un style ancien et assez sombre. Tu peux le lire vite : seule l\'idée du chien compte.',
      'Tiens un carnet d\'enquêteur : note les indices, les suspects et tes hypothèses à la fin de chaque chapitre.',
      'Selon les traductions, la demeure s\'appelle le château, le manoir ou Baskerville Hall : c\'est le même endroit.'
    ],
    personnages: [
      { nom: 'Sherlock Holmes', alias: 'le détective de Baker Street', role: 'Il ne croit pas aux fantômes et cherche une explication à tout.', emoji: '🔍' },
      { nom: 'Le docteur Watson', alias: 'son ami, qui raconte l\'histoire', role: 'Loyal et courageux, il observe tout et note ce qu\'il voit.', emoji: '🩺' },
      { nom: 'Le docteur Mortimer', alias: 'James Mortimer, médecin de campagne', role: 'Un homme aimable et distrait, qui vient demander conseil à Holmes.', emoji: '🦯' },
      { nom: 'Sir Henry Baskerville', alias: 'le dernier héritier', role: 'Il a surtout vécu en Amérique. Franc et décidé, il veut s\'installer chez ses ancêtres.', emoji: '🏰' },
      { nom: 'Barrymore', alias: 'le domestique du château', role: 'Un grand homme à la barbe noire, qui s\'occupe de la demeure avec sa femme.', emoji: '🕯️' }
    ],
    glossaire: [
      { mot: 'lande', def: 'grande étendue sauvage, couverte de bruyères et d\'herbes, presque sans arbres' },
      { mot: 'héritier', def: 'personne qui reçoit les biens d\'un parent disparu' },
      { mot: 'malédiction', def: 'malheur qui, d\'après une légende, doit frapper quelqu\'un ou sa famille' },
      { mot: 'feuilleton', def: 'histoire publiée par morceaux, dans un journal ou un magazine' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 5', reperes: 'À Londres. Holmes écoute, observe et se pose des questions sur de petits événements bizarres. Note-les tous, même ceux qui paraissent sans importance.' },
    { partie: 'Chapitres 6 à 9', reperes: 'Watson découvre le château, la lande et les voisins. Il écrit à Holmes pour tout lui raconter. Sépare bien ce qu\'il voit de ce qu\'il imagine.' },
    { partie: 'Chapitres 10 à 15', reperes: 'L\'enquête s\'accélère. Avant le dernier chapitre, qui explique tout, relis ton carnet : quels indices avais-tu bien compris ?' }
  ],
  apres: {
    questions: [
      'À quel moment as-tu eu des soupçons, et sur qui ?',
      'La lande est presque un personnage du livre. Quel lieu que tu connais ferait un bon décor de mystère ?',
      'Pourquoi aime-t-on croire aux légendes, même quand on sait qu\'elles sont inventées ?'
    ],
    aime: [
      { id: 'aiguille-creuse', pourquoi: 'Une énigme venue du passé, un message à déchiffrer et un lycéen qui tient tête à Arsène Lupin.' },
      { id: 'sherlock-holmes', pourquoi: 'Douze enquêtes courtes, pour retrouver Holmes et Watson quand tu veux.' }
    ],
    pasaime: [
      { id: 'famille-animaux', pourquoi: 'Trop inquiétant ? Une famille anglaise très drôle, une île grecque au soleil et un chien adorable.' },
      { id: 'michel-strogoff', pourquoi: 'Trop d\'indices à suivre ? Une grande course à travers la Russie, avec une mission à accomplir.' }
    ]
  },
  quiz: [
    { q: 'Quel objet le docteur Mortimer a-t-il oublié chez Holmes ?', choix: ['sa canne', 'son chapeau', 'sa montre', 'son parapluie'], ok: 0 },
    { q: 'Avec quoi la lettre anonyme reçue par Sir Henry est-elle fabriquée ?', choix: ['des mots découpés dans un journal', 'des lettres brodées', 'des dessins', 'des pages de livre'], ok: 0 },
    { q: 'Qui accompagne Sir Henry et le docteur Mortimer au château ?', choix: ['Watson', 'Sherlock Holmes', 'l\'inspecteur Lestrade', 'le jeune Cartwright'], ok: 0 }
  ],
  carte: { nom: 'Arthur Conan Doyle', dates: '1859-1930', fait: 'En 1894, il raconta dans un magazine sa traversée d\'un col suisse à skis. Son article aida à faire connaître ce sport.' }
});
