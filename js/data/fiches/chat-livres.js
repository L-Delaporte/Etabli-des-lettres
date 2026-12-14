/** Fiche complète : Le Chat qui voulait sauver les livres (Sōsuke Natsukawa). */
LettresBank.fiche('chat-livres', {
  auteur: [
    'Sōsuke Natsukawa est né en 1978 dans la région d\'Osaka, au Japon. Il est médecin et exerce dans la région de Nagano, au milieu des montagnes. Il écrit ses romans à côté de son métier.',
    'Son premier roman, publié en 2009, suit un jeune médecin passionné de littérature. Il devient un grand succès au Japon et il est adapté au cinéma.',
    'Le Chat qui voulait sauver les livres paraît en 2017. Natsukawa y parle de ce qu\'il aime : les livres et la façon dont on les lit. Il s\'inquiète de voir les gens lire trop vite, se contenter de résumés, ou ne plus lire du tout.',
    'Le roman a été traduit dans de nombreux pays. Des lecteurs du monde entier se sont attachés à cette petite librairie et à son étrange visiteur.'
  ],
  avant: {
    resume: 'Rintarō Natsuki est un lycéen discret qui passe son temps dans la vieille librairie de son grand-père, au fond d\'une ruelle. La boutique doit bientôt fermer. Un jour, un chat qui parle apparaît entre les rayonnages et lui demande son aide.',
    conseils: [
      'Les chapitres sont des épisodes assez courts : un par soir, c\'est parfait.',
      'Le roman cite beaucoup de grands livres. Note les titres qui t\'intriguent : c\'est une liste de lecture toute prête.',
      'C\'est une fable : accepte qu\'un chat parle sans chercher d\'explication, et laisse-toi porter.'
    ],
    personnages: [
      { nom: 'Rintarō Natsuki', alias: 'le lycéen, héros du roman', role: 'Timide et solitaire, il a lu presque tous les livres de la librairie familiale.', emoji: '📖' },
      { nom: 'Le chat', alias: 'un visiteur qui parle', role: 'Il surgit dans la librairie avec une mission. D\'où vient-il ? À toi de le découvrir.', emoji: '🐱' },
      { nom: 'Sayo Yuzuki', alias: 'la déléguée de classe', role: 'Une camarade énergique qui s\'inquiète de voir Rintarō manquer les cours.', emoji: '🎒' },
      { nom: 'Le grand-père', alias: 'le libraire', role: 'C\'est lui qui a transmis à Rintarō son amour des livres et de la lecture.', emoji: '👴' }
    ],
    glossaire: [
      { mot: 'librairie d\'occasion', def: 'boutique qui vend des livres ayant déjà appartenu à d\'autres lecteurs' },
      { mot: 'labyrinthe', def: 'lieu fait de chemins qui se croisent, où il est facile de se perdre' },
      { mot: 'délégué de classe', def: 'élève choisi par ses camarades pour les représenter' },
      { mot: 'classique', def: 'œuvre ancienne que l\'on continue de lire et d\'admirer aujourd\'hui' }
    ]
  },
  pendant: [
    { partie: 'La librairie', reperes: 'Rintarō, la boutique de son grand-père et l\'arrivée du chat. Observe les lieux : quels livres y trouve-t-on, et comment Rintarō en parle-t-il ?' },
    { partie: 'Les missions', reperes: 'Chaque mission emmène Rintarō dans un monde étrange. À chaque fois, demande-toi quelle façon de traiter les livres est critiquée, et si tu la reconnais autour de toi.' }
  ],
  apres: {
    questions: [
      'Pourquoi lis-tu : pour te distraire, apprendre, rêver ? Ta réponse a-t-elle changé après ce livre ?',
      'Vaut-il mieux lire beaucoup de livres, ou relire ceux qu\'on aime ? Qu\'en penses-tu ?',
      'Si tu ne pouvais sauver qu\'un seul livre, lequel choisirais-tu, et pourquoi ?'
    ],
    aime: [
      { id: 'momo', pourquoi: 'Une autre fable sur ce que notre monde pressé oublie : une fillette qui sait écouter résiste à des voleurs de temps.' },
      { id: 'histoire-sans-fin', pourquoi: 'Un garçon qui aime les livres plus que tout et se retrouve lui-même pris dans une histoire.' }
    ],
    pasaime: [
      { id: 'totto-chan', pourquoi: 'Envie d\'un Japon plus réel ? Les souvenirs joyeux d\'une petite fille dans une école pas comme les autres.' },
      { id: 'emile-detectives', pourquoi: 'Trop de réflexion ? Une enquête rapide et pleine d\'humour menée par une bande d\'enfants.' }
    ]
  },
  quiz: [
    { q: 'À quoi ressemble le chat qui surgit dans la librairie ?', choix: ['un chat tigré', 'un chat tout noir', 'un chat blanc', 'un chat siamois'], ok: 0 },
    { q: 'Que fait aux livres le professeur rencontré dans l\'un des labyrinthes ?', choix: ['il les réduit à de courts résumés', 'il les recopie à la main', 'il les traduit dans une langue inventée', 'il les cache au fond d\'un puits'], ok: 0 },
    { q: 'Qui est Sayo Yuzuki pour Rintarō ?', choix: ['la déléguée de sa classe', 'sa cousine', 'sa voisine de palier', 'une cliente de la librairie'], ok: 0 }
  ],
  carte: { nom: 'Sōsuke Natsukawa', dates: 'né en 1978', fait: 'Médecin dans la région de Nagano, au Japon, il écrit ses romans à côté de son métier.' }
});
