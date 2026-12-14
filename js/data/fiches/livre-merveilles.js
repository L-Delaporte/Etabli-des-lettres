/** Fiche complète : Le Livre des merveilles (Nathaniel Hawthorne). */
LettresBank.fiche('livre-merveilles', {
  auteur: [
    'Nathaniel Hawthorne naît en 1804 à Salem, un port du Massachusetts, aux États-Unis. Il écrit longtemps dans l\'ombre avant de devenir célèbre en 1850 avec un roman pour adultes, La Lettre écarlate.',
    'En 1851, il vit avec sa femme Sophia et leurs jeunes enfants dans une petite maison rouge à Lenox, au milieu des collines du Massachusetts. C\'est là qu\'il écrit ce livre, en quelques semaines d\'été, en pensant à des enfants comme les siens.',
    'Son idée : raconter les mythes grecs non comme des leçons d\'école, mais comme des contes vivants, gais et tendres. Il le dit lui-même dans sa préface : il a pris des libertés avec les vieux récits pour les rendre plus proches des enfants de son temps.',
    'Il invente un conteur, Eustace Bright, un étudiant qui raconte les histoires à une bande de cousins dans une maison de campagne appelée Tanglewood. Le livre a tant de succès que Hawthorne en écrit une suite deux ans plus tard.'
  ],
  avant: {
    resume: 'À Tanglewood, une grande maison à la campagne, une joyeuse troupe d\'enfants réclame des histoires. Leur cousin Eustace, étudiant, en connaît de merveilleuses : celles des anciens Grecs, qu\'il raconte à sa façon, avec humour, au fil des saisons.',
    conseils: [
      'Le livre contient six contes, chacun encadré par une petite scène avec les enfants. Tu peux lire un conte par soir.',
      'Hawthorne donne souvent aux dieux leur nom latin, par exemple Jupiter plutôt que Zeus. Ne t\'inquiète pas, c\'est la même mythologie que chez les Grecs.',
      'Ne saute pas les passages entre les contes : les remarques des enfants sont souvent très drôles.',
      'Ces contes sont parfaits pour une lecture à voix haute, en famille ou entre amis.'
    ],
    personnages: [
      { nom: 'Eustace Bright', alias: 'le conteur, étudiant de dix-huit ans', role: 'Grand cousin plein d\'imagination, il adore raconter et se laisse volontiers interrompre.', emoji: '🎓' },
      { nom: 'Primrose', alias: '« Primevère », une fillette de douze ans', role: 'Une fillette moqueuse qui aime taquiner Eustace sur ses histoires.', emoji: '🌼' },
      { nom: 'Les enfants', alias: 'des surnoms de fleurs et de plantes', role: 'Periwinkle, Sweet Fern, Dandelion et les autres : un public attentif, bavard et exigeant.', emoji: '🧒' },
      { nom: 'Persée', alias: 'le héros du premier conte', role: 'Un jeune homme envoyé affronter une terrible Gorgone, aidé par un mystérieux compagnon.', emoji: '🛡️' },
      { nom: 'Le roi Midas', alias: 'roi qui aime l\'or plus que tout', role: 'Il possède déjà un trésor immense, mais il en rêve toujours davantage.', emoji: '👑' }
    ],
    glossaire: [
      { mot: 'Gorgone', def: 'monstre de la mythologie grecque à la chevelure de serpents, dont le regard change en pierre' },
      { mot: 'chimère', def: 'monstre fabuleux fait de plusieurs animaux ; aujourd\'hui, aussi un rêve impossible' },
      { mot: 'Vif-Argent', def: 'ancien nom du mercure, un métal liquide très mobile ; Hawthorne en fait le surnom d\'un personnage vif et malicieux' },
      { mot: 'Pégase', def: 'cheval ailé de la mythologie grecque, capable de voler jusqu\'au ciel' }
    ]
  },
  pendant: [
    { partie: 'Persée et Midas', reperes: 'La Tête de la Gorgone et Le Toucher d\'or. Observe comment Eustace rend les héros proches de toi : ils hésitent, ont faim, se trompent. Quel conte préfèrent les enfants ?' },
    { partie: 'Pandore et Hercule', reperes: 'Le Paradis des enfants et Les Trois Pommes d\'or. L\'hiver est arrivé à Tanglewood et l\'on raconte au coin du feu. Remarque comment Pandore est décrite : une enfant curieuse, comme toi peut-être.' },
    { partie: 'La cruche et Pégase', reperes: 'La Cruche miraculeuse et La Chimère. Deux contes sur la bonté et sur le courage. Compare les deux héros : qu\'est-ce qui les rend admirables ?' }
  ],
  apres: {
    questions: [
      'Quel conte du livre aimerais-tu raconter à ton tour, et à qui ?',
      'Eustace change les vieux mythes à sa façon. Penses-tu qu\'on a le droit de modifier une histoire très ancienne ?',
      'Plusieurs contes parlent de défauts comme la curiosité ou l\'avidité. Lequel te semble le plus pardonnable ?'
    ],
    aime: [
      { id: 'contes-tanglewood', pourquoi: 'La suite écrite par Hawthorne : six nouveaux mythes, avec Thésée, Cadmus et la Toison d\'or.' },
      { id: 'fables-esope', pourquoi: 'D\'autres récits grecs très anciens, courts et pleins de malice, avec une leçon à la clé.' }
    ],
    pasaime: [
      { id: 'histoires-comme-ca', pourquoi: 'Les dieux grecs t\'ont lassé ? Kipling invente avec humour pourquoi l\'éléphant a une trompe ou le chameau une bosse.' },
      { id: 'magicien-oz', pourquoi: 'Tu préfères une seule grande aventure ? Un voyage merveilleux sur une route de briques jaunes.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appellent les deux vieux époux de La Cruche miraculeuse ?', choix: ['Philémon et Baucis', 'Pyrame et Thisbé', 'Orphée et Eurydice', 'Deucalion et Pyrrha'], ok: 0 },
    { q: 'En quoi le roi Midas veut-il changer tout ce qu\'il touche ?', choix: ['en or', 'en argent', 'en pierre', 'en diamant'], ok: 0 },
    { q: 'Comment s\'appelle le cheval ailé du dernier conte ?', choix: ['Pégase', 'Bucéphale', 'Sleipnir', 'Rossinante'], ok: 0 }
  ],
  carte: { nom: 'Nathaniel Hawthorne', dates: '1804-1864', fait: 'Pendant qu\'il écrivait ce livre, il avait pour voisin et ami Herman Melville, qui lui a dédié son grand roman Moby Dick.' }
});
