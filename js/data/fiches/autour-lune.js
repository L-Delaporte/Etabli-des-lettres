/** Fiche complète : Autour de la Lune (Jules Verne). */
LettresBank.fiche('autour-lune', {
  auteur: [
    'En 1865, Jules Verne publie De la Terre à la Lune. Le roman se termine au moment où l\'on voudrait en savoir plus. Les lecteurs vont attendre la suite pendant quatre ans !',
    'Autour de la Lune paraît enfin à la fin de l\'année 1869, par épisodes, dans un quotidien, le Journal des débats. Le livre sort au tout début de 1870, chez son éditeur Hetzel.',
    'À l\'époque, personne n\'a jamais quitté la Terre. Verne s\'appuie sur les travaux des astronomes et sur leurs cartes de la Lune. Certaines de ses idées sont fausses, d\'autres étonnamment justes.',
    'Pour le plus drôle des voyageurs, Michel Ardan, il pense à un vrai Parisien : le photographe Nadar. Mélange les lettres de « Nadar », et tu trouveras « Ardan ».'
  ],
  avant: {
    resume: 'Trois hommes sont enfermés dans un obus géant, lancé par un canon depuis la Floride. Leur but : la Lune. Le voyage doit durer un peu plus de quatre jours. Ils ont des vivres, des instruments, deux chiens et beaucoup de questions. Que vont-ils voir par les hublots ?',
    conseils: [
      'C\'est une suite : lis d\'abord De la Terre à la Lune. Sinon, le chapitre préliminaire résume ce qu\'il faut savoir.',
      'Le chapitre 4 s\'appelle « Un peu d\'algèbre ». Si les formules te font peur, passe au suivant : l\'histoire reste claire.',
      'Regarde une photo ou une carte de la Lune pendant ta lecture : tu retrouveras les mers et les cratères cités.',
      'Certaines idées sont fausses, car personne n\'était encore allé dans l\'espace. Amuse-toi à jouer les correcteurs.'
    ],
    personnages: [
      { nom: 'Impey Barbicane', alias: 'le président du Gun-Club', role: 'Calme et méthodique, il mesure, calcule et garde la tête froide.', emoji: '🎩' },
      { nom: 'Le capitaine Nicholl', alias: 'l\'ancien rival de Barbicane', role: 'Un homme précis, qui aime les chiffres et les paris.', emoji: '📐' },
      { nom: 'Michel Ardan', alias: 'le Français du voyage', role: 'Un artiste joyeux, plein d\'idées folles et de bons mots.', emoji: '😄' },
      { nom: 'Diane et Satellite', alias: 'les deux chiens', role: 'Ils sont du voyage, eux aussi.', emoji: '🐕' }
    ],
    glossaire: [
      { mot: 'hublot', def: 'petite fenêtre ronde et très solide d\'un bateau ou d\'un engin' },
      { mot: 'orbite', def: 'chemin que suit un astre ou un objet qui tourne autour d\'un autre' },
      { mot: 'Sélénite', def: 'habitant imaginaire de la Lune, que les Grecs appelaient Séléné' },
      { mot: 'lieue', def: 'ancienne mesure de distance, qui vaut environ quatre kilomètres' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 8', reperes: 'La vie s\'organise dans l\'obus. Comment mange-t-on, comment respire-t-on ? Compare le caractère des trois voyageurs face à chaque problème.' },
    { partie: 'Chapitres 9 à 17', reperes: 'La Lune occupe toutes les conversations. Remarque que Barbicane et Nicholl observent en savants, et Michel Ardan en poète.' },
    { partie: 'Chapitres 18 à 23', reperes: 'Les voyageurs discutent de grandes questions et doivent faire des choix. Note les solutions qu\'ils imaginent avec ce qu\'ils ont sous la main.' }
  ],
  apres: {
    questions: [
      'Avec quel voyageur aimerais-tu partager un si petit espace pendant plusieurs jours ? Pourquoi ?',
      'Cherche ce que les astronautes ont vraiment vu de la Lune. En quoi Verne avait-il raison, en quoi s\'était-il trompé ?',
      'Si tu n\'emportais que trois objets dans l\'obus, lesquels choisirais-tu ?'
    ],
    aime: [
      { id: 'terre-lune', pourquoi: 'Si tu as commencé par la suite, découvre comment ce projet fou est né, au Gun-Club de Baltimore.' },
      { id: 'oreille-cassee', pourquoi: 'Une autre expérience scientifique impossible, racontée avec sérieux et beaucoup d\'humour.' }
    ],
    pasaime: [
      { id: 'roverandom', pourquoi: 'Trop de calculs ? Un petit chien changé en jouet part lui aussi sur la Lune, mais par magie.' },
      { id: 'train-voie-lactee', pourquoi: 'Tu préfères la poésie à la science ? Monte dans un train qui traverse les étoiles.' }
    ]
  },
  quiz: [
    { q: 'Qu\'arrive-t-il aux voyageurs quand trop d\'oxygène se répand dans l\'obus ?', choix: ['ils deviennent très excités', 'ils s\'endorment d\'un coup', 'ils perdent la voix', 'ils grelottent de froid'], ok: 0 },
    { q: 'Comment s\'appellent les deux chiens du voyage ?', choix: ['Diane et Satellite', 'Comète et Étoile', 'Vénus et Mars', 'Fusée et Boulet'], ok: 0 },
    { q: 'Qui se charge de la cuisine à bord ?', choix: ['Michel Ardan', 'Impey Barbicane', 'le capitaine Nicholl', 'J.-T. Maston'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Un cratère de la Lune porte son nom depuis 1961. Il se trouve sur la face cachée, celle qu\'on ne voit jamais depuis la Terre.' }
});
