/** Fiche complète : Mythologie polynésienne (George Grey). */
LettresBank.fiche('mythes-maoris', {
  auteur: [
    'Les Maoris sont le peuple polynésien qui s\'est installé en Nouvelle-Zélande, après de longs voyages en pirogue à travers le Pacifique. Leurs récits des origines, de leurs dieux et de leurs ancêtres se transmettaient par la parole, les chants et les généalogies.',
    'George Grey, né en 1812, est gouverneur britannique de la Nouvelle-Zélande au milieu du XIXe siècle. Pour comprendre les chefs maoris, il apprend leur langue et s\'intéresse à leurs traditions.',
    'Des Maoris instruits écrivent pour lui les récits de leur peuple, dans leur langue. Le plus important d\'entre eux est Wiremu Maihi Te Rangikāheke, du peuple te arawa. Grey publie ces textes en maori, puis une version anglaise en 1855.',
    'Le livre porte le nom de Grey, mais il doit beaucoup à ces auteurs maoris. Il a fait connaître au monde entier Tāne, Maui et bien d\'autres figures, et il reste une source importante pour les Maoris eux-mêmes.'
  ],
  avant: {
    resume: 'Au commencement, le Ciel et la Terre sont serrés l\'un contre l\'autre. Entre eux, leurs enfants vivent dans l\'obscurité, sans jamais voir la lumière. Un jour, ils se demandent s\'il faut séparer leurs parents.',
    conseils: [
      'Commence par le début : la séparation du Ciel et de la Terre, puis les exploits de Maui, sont les récits les plus célèbres.',
      'Les noms maoris se prononcent comme ils s\'écrivent, et chaque voyelle se fait entendre : Ta-né, Ma-ou-i.',
      'Garde une carte du Pacifique à côté de toi pour suivre les grands voyages des pirogues.',
      'Les longues listes d\'ancêtres et quelques récits de luttes entre tribus peuvent être survolés.'
    ],
    personnages: [
      { nom: 'Rangi', alias: 'Ranginui, le Ciel', role: 'Le père de tous les dieux, étendu au-dessus de la Terre.', emoji: '🌌' },
      { nom: 'Papa', alias: 'Papatūānuku, la Terre', role: 'La mère de tous les dieux, qui porte les forêts, les plantes et les êtres vivants.', emoji: '🌍' },
      { nom: 'Tāne', alias: 'Tāne-mahuta, dieu des forêts', role: 'L\'un des enfants du Ciel et de la Terre, protecteur des arbres et des oiseaux.', emoji: '🌳' },
      { nom: 'Maui', alias: 'Māui, le héros malin', role: 'Le plus jeune de ses frères, plein de tours et d\'audace, qui ne recule devant aucun défi.', emoji: '🪝' }
    ],
    glossaire: [
      { mot: 'Maoris', def: 'peuple polynésien, premiers habitants de la Nouvelle-Zélande, qu\'il appelle Aotearoa' },
      { mot: 'pirogue', def: 'long bateau étroit, creusé dans un tronc ; les grandes pirogues des Maoris traversaient l\'océan' },
      { mot: 'Hawaiki', def: 'la terre d\'origine des ancêtres des Maoris, d\'où sont parties les pirogues' },
      { mot: 'généalogie', def: 'liste des ancêtres d\'une personne ou d\'une famille, génération après génération' }
    ]
  },
  pendant: [
    { partie: 'Le Ciel et la Terre', reperes: 'Le livre s\'ouvre sur les origines : Rangi, Papa et leurs enfants. Observe comment chaque enfant devient le dieu d\'une partie du monde : la forêt, la mer, le vent.' },
    { partie: 'Les exploits de Maui', reperes: 'Maui entre en scène, malin et audacieux. À chaque aventure, demande-toi ce que ses tours changent pour les humains.' },
    { partie: 'Les ancêtres et les voyages', reperes: 'La suite raconte les ancêtres venus de Hawaiki en pirogue, et des histoires de familles et d\'amour. Cherche sur une carte les lieux de Nouvelle-Zélande qui sont cités.' }
  ],
  apres: {
    questions: [
      'Les enfants du Ciel et de la Terre ne sont pas d\'accord entre eux. Qui te semble avoir raison, et pourquoi ?',
      'Maui n\'obéit pas toujours, mais il rend service à tous. Peut-on être désobéissant et utile à la fois ?',
      'Ces récits ont été écrits par des Maoris, puis publiés sous le nom d\'un gouverneur anglais. Qui devrait, selon toi, être reconnu comme l\'auteur de ce livre ?'
    ],
    aime: [
      { id: 'legendes-australie', pourquoi: 'Un autre voyage au bout du monde, avec les récits des Aborigènes sur la naissance des animaux.' },
      { id: 'popol-vuh', pourquoi: 'Encore une création du monde racontée par un peuple autochtone, cette fois chez les Mayas.' }
    ],
    pasaime: [
      { id: 'kensuke', pourquoi: 'Envie d\'une vraie histoire suivie dans le Pacifique ? Un garçon naufragé sur une île.' },
      { id: 'heros-kingsley', pourquoi: 'Trop de noms nouveaux ? Les héros grecs, peut-être plus familiers, racontés aux enfants.' }
    ]
  },
  quiz: [
    { q: 'Qui sont Rangi et Papa ?', choix: ['le Ciel et la Terre', 'le Soleil et la Lune', 'la Mer et le Vent', 'le Jour et la Nuit'], ok: 0 },
    { q: 'Que pêche Maui avec son hameçon magique ?', choix: ['une île entière', 'une baleine géante', 'une étoile', 'un trésor'], ok: 0 },
    { q: 'De quoi Tāne est-il le dieu ?', choix: ['des forêts', 'de la mer', 'du vent', 'du feu'], ok: 0 }
  ],
  carte: { nom: 'George Grey', dates: '1812-1898', fait: 'Deux fois gouverneur de la Nouvelle-Zélande, il a appris le maori et fait publier les récits que des auteurs maoris écrivaient pour lui.' }
});
