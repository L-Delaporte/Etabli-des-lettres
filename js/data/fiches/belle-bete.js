/** Fiche complète : La Belle et la Bête (Jeanne-Marie Leprince de Beaumont). */
LettresBank.fiche('belle-bete', {
  auteur: [
    'Jeanne-Marie Leprince de Beaumont naît à Rouen en 1711. Elle devient enseignante, puis part vivre à Londres, où elle travaille comme gouvernante : elle fait l\'éducation des enfants de familles anglaises.',
    'En 1756, elle publie à Londres Le Magasin des enfants. Le livre imagine des conversations entre une gouvernante et ses jeunes élèves. On y parle d\'histoire, de géographie, de morale, et on s\'y raconte des contes. La Belle et la Bête en fait partie.',
    'L\'histoire n\'est pas tout à fait nouvelle : une autre femme de lettres, Madame de Villeneuve, en avait écrit une version très longue en 1740. Madame Leprince de Beaumont la raccourcit et la simplifie pour ses jeunes lecteurs.',
    'C\'est sa version, courte et claire, qui est devenue la plus célèbre. Elle a inspiré de nombreux artistes, dont le poète Jean Cocteau, qui en a tiré un film en 1946.'
  ],
  avant: {
    resume: 'Un riche marchand a six enfants. La plus jeune de ses filles est si jolie qu\'on l\'appelle la Belle. Un jour, le marchand perd toute sa fortune, et la famille doit partir vivre à la campagne. Quand il reprend la route pour la ville, Belle ne lui demande qu\'un cadeau : une rose.',
    conseils: [
      'Le conte est court : tu peux le lire en une seule fois, ou en deux soirs.',
      'Lis-le à voix haute : il a été écrit pour être raconté par une gouvernante à ses élèves.',
      'Fais attention aux dialogues entre Belle et la Bête : tout se joue dans ces conversations.',
      'Si tu en as l\'occasion, lis ensuite une autre version du conte, ou regarde le film de Jean Cocteau, et compare.'
    ],
    personnages: [
      { nom: 'Belle', alias: 'la plus jeune fille du marchand', role: 'Douce, travailleuse et généreuse. Elle aime lire et ne se plaint jamais.', emoji: '🌹' },
      { nom: 'Le marchand', alias: 'le père de Belle', role: 'Un homme bon, ruiné du jour au lendemain, qui fait tout pour ses enfants.', emoji: '🧳' },
      { nom: 'Les deux sœurs', alias: 'les aînées de Belle', role: 'Fières et jalouses, elles ne pensent qu\'aux fêtes et aux beaux mariages.', emoji: '💅' },
      { nom: 'Les trois frères', alias: 'les fils du marchand', role: 'Ils aiment leur sœur Belle et travaillent avec leur père à la campagne.', emoji: '🌾' },
      { nom: 'La Bête', alias: 'le maître d\'un palais mystérieux', role: 'Une créature effrayante en apparence, qui vit seule dans un grand palais.', emoji: '🏰' }
    ],
    glossaire: [
      { mot: 'gouvernante', def: 'femme chargée de l\'éducation des enfants dans une famille riche' },
      { mot: 'magasin', def: 'au XVIIIe siècle, endroit où l\'on rassemble des choses utiles ; ici, un recueil de leçons et d\'histoires' },
      { mot: 'ruiné', def: 'qui a perdu toute sa fortune' },
      { mot: 'vertu', def: 'qualité morale, comme la bonté, le courage ou l\'honnêteté' }
    ]
  },
  pendant: [
    { partie: 'La ruine du marchand', reperes: 'La famille quitte la ville pour la campagne. Compare la façon dont Belle et ses sœurs vivent ce changement. Que nous apprend la demande de la rose sur le caractère de Belle ?' },
    { partie: 'Au palais de la Bête', reperes: 'Un palais où tout semble prévu pour celle qui l\'habite. Observe les conversations du soir entre Belle et la Bête, et note comment le regard de Belle évolue au fil des jours.' }
  ],
  apres: {
    questions: [
      'Ce conte dit qu\'il faut voir au-delà des apparences. As-tu déjà changé d\'avis sur quelqu\'un en le connaissant mieux ?',
      'Que penses-tu des deux sœurs de Belle ? Les trouves-tu seulement méchantes, ou les comprends-tu un peu ?',
      'Pourquoi, à ton avis, l\'autrice a-t-elle choisi une rose comme cadeau, et pas un bijou ?'
    ],
    aime: [
      { id: 'contes-aulnoy', pourquoi: 'D\'autres contes de fées français, écrits par une femme, pleins de palais enchantés et d\'animaux qui parlent.' },
      { id: 'contes-andersen', pourquoi: 'Des contes tendres et poétiques, où la bonté du cœur compte plus que tout.' }
    ],
    pasaime: [
      { id: 'chat-perche', pourquoi: 'Trop sérieux ? Deux petites filles et des animaux qui parlent dans une ferme, avec beaucoup d\'humour.' },
      { id: 'pinocchio', pourquoi: 'Envie de plus d\'aventures ? Une marionnette qui fait bêtise sur bêtise et parcourt le pays.' }
    ]
  },
  quiz: [
    { q: 'Quelle question la Bête pose-t-elle à Belle chaque soir ?', choix: ['si elle veut être sa femme', 'si elle aime les roses', 'si elle veut visiter le palais', 'si elle connaît son nom'], ok: 0 },
    { q: 'Au palais, grâce à quel objet Belle peut-elle voir son père ?', choix: ['un grand miroir', 'une boule de cristal', 'une fenêtre magique', 'un tableau animé'], ok: 0 },
    { q: 'Que doit faire Belle pour revenir au palais depuis la maison de son père ?', choix: ['poser sa bague sur la table', 'cueillir une rose', 'frapper trois fois des mains', 'dire le nom de la Bête'], ok: 0 }
  ],
  carte: { nom: 'Jeanne-Marie Leprince de Beaumont', dates: '1711-1780', fait: 'Gouvernante à Londres, elle a écrit de nombreux livres pour instruire les enfants, et surtout les jeunes filles.' }
});
