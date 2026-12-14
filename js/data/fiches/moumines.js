/** Fiche complète : Moumine le troll (Tove Jansson). */
LettresBank.fiche('moumines', {
  auteur: [
    'Tove Jansson naît en 1914 à Helsinki, en Finlande, dans une famille d\'artistes : son père est sculpteur et sa mère dessinatrice. Elle parle suédois, comme une partie des Finlandais, et elle écrit tous ses livres dans cette langue.',
    'Elle devient peintre et dessinatrice. Pendant les années sombres de la Seconde Guerre mondiale, elle commence à imaginer la vallée des Moumines, un monde paisible où l\'on peut se réfugier.',
    'Le premier livre des Moumines paraît en 1945. Moumine le troll, publié en 1948, est le troisième (son titre suédois veut dire « le chapeau du magicien »). C\'est lui qui rend ses personnages célèbres, d\'abord en Suède et en Finlande, puis dans le monde entier.',
    'Tove Jansson illustre elle-même ses livres. Elle aime passionnément la mer : pendant de nombreux étés, elle vit dans une petite cabane sur une île rocheuse du golfe de Finlande.'
  ],
  avant: {
    resume: 'Dans la vallée des Moumines, toute la famille dort pendant l\'hiver. Au printemps, Moumine se réveille avec ses amis. En se promenant au sommet d\'une montagne, ils trouvent un grand chapeau noir et le rapportent à la maison. Ils ne savent pas encore qu\'il a un pouvoir très étrange…',
    conseils: [
      'Le livre suit les saisons, du printemps à la fin de l\'été. Lis-le lentement, comme une promenade dans la vallée.',
      'Chaque chapitre raconte une petite aventure. Un ou deux chapitres par soir, c\'est parfait.',
      'Les personnages sont nombreux et ont des noms étonnants. Ne t\'inquiète pas : tu les reconnaîtras vite à leur caractère.',
      'Les noms changent parfois d\'une traduction à l\'autre. Si tu en croises un autre, c\'est sûrement le même personnage.'
    ],
    personnages: [
      { nom: 'Moumine', alias: 'le héros de la vallée', role: 'Un jeune troll curieux, gentil et rêveur, toujours prêt pour une nouvelle aventure.', emoji: '🌼' },
      { nom: 'Maman Moumine', alias: 'la mère de Moumine', role: 'Calme et accueillante, elle trouve toujours une place pour un invité de plus et une solution à chaque problème.', emoji: '🏡' },
      { nom: 'Papa Moumine', alias: 'le père de Moumine', role: 'Il aime les grandes idées, les récits d\'aventures et se sentir important.', emoji: '📜' },
      { nom: 'Le petit compagnon', alias: 'un ami de Moumine, au nom changeant selon les traductions', role: 'Un peu peureux et très attiré par tout ce qui brille.', emoji: '🐾' },
      { nom: 'Le vagabond', alias: 'le meilleur ami de Moumine', role: 'Un voyageur libre qui joue de l\'harmonica et ne possède presque rien.', emoji: '🎵' },
      { nom: 'Le collectionneur', alias: 'un personnage très sérieux', role: 'Il se passionne pour tout ce qui peut se ranger et se classer.', emoji: '🔍' }
    ],
    glossaire: [
      { mot: 'hiberner', def: 'passer l\'hiver endormi, comme le font la marmotte ou le hérisson' },
      { mot: 'troll', def: 'créature des légendes scandinaves ; ici, un être doux qui vit en famille' },
      { mot: 'vagabond', def: 'personne qui voyage sans cesse, sans maison fixe' },
      { mot: 'herbier', def: 'collection de plantes séchées, rangées et nommées dans un cahier' }
    ]
  },
  pendant: [
    { partie: 'Le printemps', reperes: 'Le réveil de la vallée après l\'hiver, puis la découverte du chapeau. Observe tout ce que le chapeau transforme et note les effets qui te font le plus rire.' },
    { partie: 'L\'été', reperes: 'Baignades, expéditions en mer, nouveaux venus dans la vallée. Remarque comme la maison des Moumines est toujours ouverte, et comment chacun y trouve sa place.' },
    { partie: 'La fin de l\'été', reperes: 'Les jours raccourcissent. Observe les paysages, la lumière et les couleurs : Tove Jansson était peintre, et cela se sent dans ses descriptions.' }
  ],
  apres: {
    questions: [
      'La famille Moumine accueille tout le monde, même les plus étranges. Est-ce facile, selon toi, de faire une place à quelqu\'un de différent ?',
      'Quel personnage de la vallée aimerais-tu avoir pour ami ? Pourquoi ?',
      'Si tu trouvais un chapeau magique comme celui-là, qu\'y mettrais-tu en premier ?'
    ],
    aime: [
      { id: 'vent-saules', pourquoi: 'Des amis animaux, une rivière, des pique-niques et des aventures au fil des saisons.' },
      { id: 'winnie', pourquoi: 'La même douceur : une bande d\'amis attachants qui vivent ensemble dans une forêt.' }
    ],
    pasaime: [
      { id: 'fifi-brindacier', pourquoi: 'Trop calme ? Une petite fille très forte qui met une joyeuse pagaille partout où elle passe.' },
      { id: 'charlie-chocolaterie', pourquoi: 'Envie d\'un humour plus mordant ? Une visite folle dans la chocolaterie de Willy Wonka.' }
    ]
  },
  quiz: [
    { q: 'Que deviennent les coquilles d\'œuf jetées dans le chapeau ?', choix: ['de petits nuages', 'des bulles de savon', 'des étoiles de mer', 'des flocons de neige'], ok: 0 },
    { q: 'Qui reconnaît Moumine quand le chapeau l\'a transformé ?', choix: ['sa mère', 'son père', 'le vagabond', 'le collectionneur'], ok: 0 },
    { q: 'De quel instrument joue le vagabond, meilleur ami de Moumine ?', choix: ['de l\'harmonica', 'du violon', 'du tambour', 'de la flûte'], ok: 0 }
  ],
  carte: { nom: 'Tove Jansson', dates: '1914-2001', fait: 'En 1966, elle a reçu le prix Hans-Christian-Andersen, la plus haute récompense de la littérature pour la jeunesse.' }
});
