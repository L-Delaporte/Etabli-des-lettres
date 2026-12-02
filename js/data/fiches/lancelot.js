/** Fiche complète : Lancelot ou le Chevalier de la charrette (Chrétien de Troyes). */
LettresBank.fiche('lancelot', {
  auteur: [
    'Chrétien de Troyes vit au XIIe siècle, en Champagne. On sait très peu de choses de sa vie : il signe ses romans de son nom, et c\'est presque tout ce qu\'il nous a laissé de lui-même.',
    'Il écrit ce roman pour Marie de Champagne, fille du roi de France Louis VII, qui tient une cour brillante à Troyes. Dans les premiers vers, il explique que c\'est elle qui lui a donné le sujet et l\'idée du livre.',
    'Le roman est écrit en vers de huit syllabes, en ancien français, pour être lu à voix haute devant un public. Chrétien ne l\'a pas terminé lui-même : la dernière partie a été écrite par un autre clerc, Godefroi de Lagny, avec son accord.',
    'Avant ce livre, Lancelot n\'était qu\'un nom parmi les chevaliers du roi Arthur. Chrétien en fait un héros. Après lui, des dizaines de récits raconteront la vie de Lancelot du Lac.'
  ],
  avant: {
    resume: 'Le jour de l\'Ascension, à la cour du roi Arthur, un chevalier arrogant vient lancer un défi. Peu après, la reine Guenièvre est emmenée hors de la cour. Gauvain et un mystérieux chevalier partent sur ses traces. Le chemin sera long, et chaque pas coûtera cher.',
    conseils: [
      'Lis une traduction en français moderne : l\'ancien français est très difficile. Une édition bilingue te permet de jeter un œil au texte d\'origine.',
      'Le récit avance par épisodes : une rencontre, une épreuve, un combat. Fais une pause entre deux épisodes, comme les auditeurs du Moyen Âge.',
      'Le narrateur intervient souvent pour commenter. Ne saute pas ces passages : c\'est là qu\'il te parle directement.',
      'Si tu as aimé Yvain, lis Lancelot juste après : Chrétien a écrit les deux romans à la même époque, et ils se font des clins d\'œil.'
    ],
    personnages: [
      { nom: 'Lancelot', alias: 'longtemps appelé « le chevalier de la charrette »', role: 'Un chevalier silencieux et déterminé, prêt à tout pour servir la reine. Les autres ne savent pas qui il est.', emoji: '🛡️' },
      { nom: 'La reine Guenièvre', alias: 'l\'épouse du roi Arthur', role: 'Reine de Logres, admirée de tous les chevaliers de la cour.', emoji: '👑' },
      { nom: 'Gauvain', alias: 'le neveu du roi Arthur', role: 'Le plus courtois des chevaliers de la Table ronde. Il part lui aussi à la recherche de la reine.', emoji: '⚔️' },
      { nom: 'Keu', alias: 'le sénéchal, souvent moqueur', role: 'Un chevalier de la cour, fier et vantard, qui réclame au roi une faveur.', emoji: '😤' },
      { nom: 'Méléagant', alias: 'le fils du roi Baudemagu', role: 'Un chevalier orgueilleux venu d\'un royaume lointain pour défier Arthur.', emoji: '🐺' },
      { nom: 'Le roi Arthur', alias: 'roi de Logres', role: 'Le roi de la Table ronde. Il a promis d\'accorder une faveur, et doit tenir parole.', emoji: '🏰' }
    ],
    glossaire: [
      { mot: 'charrette', def: 'au Moyen Âge, voiture où l\'on exposait les condamnés aux yeux de tous : y monter était une honte' },
      { mot: 'sénéchal', def: 'officier chargé de diriger la maison et le service du roi' },
      { mot: 'courtoisie', def: 'politesse, générosité et respect des dames, les qualités du parfait chevalier' },
      { mot: 'Logres', def: 'nom du royaume du roi Arthur dans les romans de chevalerie' },
      { mot: 'gué', def: 'endroit d\'une rivière où l\'eau est assez basse pour la traverser à pied ou à cheval' }
    ]
  },
  pendant: [
    { partie: 'À la cour d\'Arthur', reperes: 'Le défi, le départ de la reine et le choix qui donne son titre au roman. Observe l\'hésitation du chevalier devant la charrette : deux pas seulement, mais Chrétien y attache une grande importance.' },
    { partie: 'Sur la route', reperes: 'Un lit interdit, un gué gardé, des demoiselles qui demandent de l\'aide. Chaque étape est une épreuve. Note comment les gens regardent le chevalier de la charrette, et comment il répond.' },
    { partie: 'Au royaume de Gorre', reperes: 'Le pays d\'où l\'on ne revient pas, gardé par deux ponts terribles. Compare le roi Baudemagu et son fils : deux façons très différentes d\'être un seigneur.' },
    { partie: 'La dernière partie', reperes: 'Ces pages ont été écrites par Godefroi de Lagny. Essaie de deviner si le style change, et lis la courte note où il explique ce qu\'il a fait.' }
  ],
  apres: {
    questions: [
      'Le chevalier accepte de perdre son honneur aux yeux des autres pour atteindre son but. Que penses-tu de ce choix ?',
      'Lancelot et Gauvain prennent deux chemins différents. Lequel des deux préfères-tu, et pourquoi ?',
      'Chrétien parle souvent à son lecteur. Qu\'est-ce que cela change dans ta façon de lire l\'histoire ?'
    ],
    aime: [
      { id: 'yvain', pourquoi: 'Écrit en même temps que Lancelot : un chevalier, un lion fidèle, et Gauvain qui passe d\'un roman à l\'autre.' },
      { id: 'roi-arthur', pourquoi: 'Pour retrouver toute la cour de la Table ronde dans un récit en prose plus facile à lire.' }
    ],
    pasaime: [
      { id: 'trois-mousquetaires', pourquoi: 'Trop ancien ? Des épées, de l\'honneur et des chevauchées, mais dans un roman au rythme très rapide.' },
      { id: 'robin-hood', pourquoi: 'Trop sérieux ? Des aventures dans la forêt de Sherwood, pleines de bonne humeur.' }
    ]
  },
  quiz: [
    { q: 'Dans quoi le chevalier accepte-t-il de monter pour suivre la reine ?', choix: ['une charrette', 'une barque', 'un carrosse', 'un char de guerre'], ok: 0 },
    { q: 'Comment s\'appelle le pont tranchant qui mène au royaume de Gorre ?', choix: ['le pont de l\'Épée', 'le pont des Soupirs', 'le pont du Dragon', 'le pont de la Lune'], ok: 0 },
    { q: 'Quel chevalier, neveu du roi Arthur, part lui aussi à la recherche de la reine ?', choix: ['Gauvain', 'Perceval', 'Yvain', 'Érec'], ok: 0 }
  ],
  carte: { nom: 'Chrétien de Troyes', dates: 'XIIe siècle', fait: 'C\'est lui qui a fait de Lancelot un grand héros, et le premier à parler du Graal dans un roman, avec Perceval.' }
});
