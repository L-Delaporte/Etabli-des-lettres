/** Fiche complète : Le Livre de mon ami (Anatole France). */
LettresBank.fiche('livre-ami', {
  auteur: [
    'Anatole France s\'appelle en réalité Anatole Thibault. Il naît à Paris en 1844. Son père tient une librairie sur les quais de la Seine, face au Louvre. L\'enfant grandit au milieu des livres anciens et des savants qui viennent les feuilleter.',
    'Son nom de plume vient de son père, que l\'on appelait familièrement « France », diminutif de François. Le jeune Anatole travaille d\'abord pour des éditeurs, puis comme bibliothécaire au Sénat, tout en écrivant des poèmes, des articles et des romans.',
    'En 1885, il publie Le Livre de mon ami. Il y prête ses propres souvenirs d\'enfance à un personnage, Pierre Nozière, et y ajoute des pages sur une petite fille, Suzanne. Le livre est bien accueilli : on y aime la tendresse et l\'humour discret de l\'auteur.',
    'Anatole France reviendra souvent à Pierre Nozière, dans d\'autres livres de souvenirs comme Le Petit Pierre. Devenu l\'un des écrivains les plus célèbres de son temps, il reçoit le prix Nobel de littérature en 1921.'
  ],
  avant: {
    resume: 'Pierre Nozière, devenu adulte, ouvre le livre de ses souvenirs. Il revoit l\'appartement de ses parents à Paris, les rues autour de la Seine, les personnes qui l\'émerveillaient et les grands projets d\'un petit garçon très rêveur.',
    conseils: [
      'Chaque chapitre est presque une histoire complète. Tu peux lire le livre par petits morceaux, un souvenir à la fois.',
      'Le narrateur adulte sourit souvent du petit garçon qu\'il a été. Guette ces clins d\'œil : c\'est là que se cache l\'humour.',
      'La deuxième partie parle d\'une petite fille, Suzanne. Le ton change un peu : on passe du souvenir à l\'observation.',
      'Lis quelques paragraphes à voix haute : la phrase d\'Anatole France est simple, claire et musicale.'
    ],
    personnages: [
      { nom: 'Pierre Nozière', alias: 'l\'« ami » du titre, qui raconte', role: 'Un adulte qui se souvient de son enfance à Paris. Il ressemble beaucoup à l\'auteur.', emoji: '📚' },
      { nom: 'Le petit Pierre', alias: 'le même, enfant', role: 'Un garçon curieux, rêveur, plein d\'imagination et parfois de projets un peu fous.', emoji: '👦' },
      { nom: 'La mère de Pierre', alias: 'maman', role: 'Douce et attentive, elle tient une grande place dans les souvenirs de son fils.', emoji: '🤍' },
      { nom: 'La dame en blanc', alias: 'une dame de son enfance', role: 'Une apparition gracieuse que le petit Pierre n\'a jamais oubliée.', emoji: '🌸' },
      { nom: 'Suzanne', alias: 'la petite fille du « Livre de Suzanne »', role: 'Une toute petite fille que le narrateur observe avec tendresse et amusement.', emoji: '👧' }
    ],
    glossaire: [
      { mot: 'ermite', def: 'personne qui vit seule, loin du monde, souvent pour prier ou méditer' },
      { mot: 'quai', def: 'rue aménagée le long d\'un fleuve, comme les quais de la Seine à Paris' },
      { mot: 'nom de plume', def: 'nom choisi par un écrivain pour signer ses livres à la place de son vrai nom' },
      { mot: 'souvenirs d\'enfance', def: 'récit où un adulte raconte les moments de sa vie d\'enfant' }
    ]
  },
  pendant: [
    { partie: 'Le Livre de Pierre', reperes: 'Les souvenirs d\'enfance. Note les lieux de Paris que Pierre évoque et les personnes qui l\'ont marqué. Repère aussi les moments où l\'adulte commente ce que pensait l\'enfant.' },
    { partie: 'Le Livre de Suzanne', reperes: 'Le narrateur regarde maintenant une petite fille découvrir le monde. Compare ce regard avec celui qu\'il portait sur sa propre enfance dans la première partie.' }
  ],
  apres: {
    questions: [
      'Quel souvenir de Pierre t\'a fait sourire ? As-tu un souvenir d\'enfance qui lui ressemble ?',
      'Pierre rêvait de grands projets impossibles. Quel était ton rêve le plus fou quand tu étais plus jeune ?',
      'Pourquoi, à ton avis, un adulte a-t-il envie d\'écrire ses souvenirs d\'enfance ?'
    ],
    aime: [
      { id: 'souvenirs-creanga', pourquoi: 'D\'autres souvenirs d\'enfance, cette fois dans un village de Roumanie : bêtises, école et tendresse.' },
      { id: 'maison-claudine', pourquoi: 'Colette se souvient de sa maison d\'enfance et de sa mère, avec la même délicatesse.' }
    ],
    pasaime: [
      { id: 'guerre-boutons', pourquoi: 'Trop calme ? Deux bandes de garçons de village s\'affrontent dans une guerre pleine de ruses et de rires.' },
      { id: 'chambre-jaune', pourquoi: 'Envie de suspense ? Un jeune reporter mène l\'enquête sur un mystère qui semble impossible.' }
    ]
  },
  quiz: [
    { q: 'Quand il veut devenir un saint, sur quoi le petit Pierre grimpe-t-il dans la cuisine ?', choix: ['sur la fontaine', 'sur le buffet', 'sur la table', 'sur une échelle'], ok: 0 },
    { q: 'Quel objet de son camarade Fontanet le petit Pierre maltraite-t-il sans cesse ?', choix: ['sa casquette', 'son cartable', 'son écharpe', 'sa toupie'], ok: 0 },
    { q: 'Comment s\'appelle la petite fille de la deuxième partie ?', choix: ['Suzanne', 'Marcelle', 'Claudine', 'Henriette'], ok: 0 }
  ],
  carte: { nom: 'Anatole France', dates: '1844-1924', fait: 'Fils d\'un libraire des quais de la Seine, il a grandi parmi les livres et a reçu le prix Nobel de littérature en 1921.' }
});
