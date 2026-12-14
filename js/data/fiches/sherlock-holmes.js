/** Fiche complète : Les Aventures de Sherlock Holmes (Arthur Conan Doyle). */
LettresBank.fiche('sherlock-holmes', {
  auteur: [
    'Arthur Conan Doyle naît à Édimbourg, en Écosse, en 1859. Il fait des études de médecine dans sa ville natale. L\'un de ses professeurs, le docteur Joseph Bell, l\'impressionne : il devine la vie de ses patients en observant de petits détails.',
    'Devenu médecin, Doyle écrit à côté pour gagner un peu plus. En 1887, il invente Sherlock Holmes dans un premier roman, Une étude en rouge. Le succès reste d\'abord modeste.',
    'Tout change en 1891 : il publie chaque mois une enquête complète dans un magazine de Londres, The Strand. Les lecteurs se les arrachent. Les douze premières nouvelles sont réunies dans ce recueil en 1892.',
    'Les illustrations de Sidney Paget, dans le magazine, ont fixé pour longtemps l\'image de Holmes. Doyle a aussi écrit des romans historiques et d\'aventures, qu\'il préférait à son détective.'
  ],
  avant: {
    resume: 'Londres, à la fin du XIXe siècle. Au 221B Baker Street vit Sherlock Holmes, un détective privé qui remarque ce que tout le monde ignore. Son ami, le docteur Watson, raconte douze affaires où des visiteurs viennent soumettre à Holmes un problème étrange.',
    conseils: [
      'Chaque nouvelle est une enquête complète : lis-les dans l\'ordre que tu veux, une par soir.',
      'Joue le jeu : avant la solution, arrête-toi et essaie de deviner avec les indices que Watson te donne.',
      'Les titres changent un peu selon les traductions françaises : ne t\'étonne pas si tu trouves des variantes.',
      'Certaines enquêtes sont plus sombres que d\'autres. Commence par celles conseillées plus bas, plus légères.'
    ],
    personnages: [
      { nom: 'Sherlock Holmes', alias: 'le détective de Baker Street', role: 'Un enquêteur génial et un peu bizarre, qui tire des conclusions étonnantes des plus petits détails.', emoji: '🔍' },
      { nom: 'Le docteur Watson', alias: 'son ami, qui raconte les enquêtes', role: 'Un médecin loyal et courageux, qui admire Holmes sans toujours le comprendre.', emoji: '🩺' },
      { nom: 'L\'inspecteur Lestrade', alias: 'un policier de Scotland Yard', role: 'Un policier sérieux et têtu, qui croise parfois la route de Holmes.', emoji: '👮' },
      { nom: 'Les visiteurs', alias: 'les clients de Holmes', role: 'Des gens de toutes sortes, riches ou modestes, qui viennent demander de l\'aide.', emoji: '🚪' }
    ],
    glossaire: [
      { mot: 'déduction', def: 'raisonnement qui part de faits observés pour arriver à une conclusion' },
      { mot: 'indice', def: 'petit détail qui aide à découvrir la vérité dans une enquête' },
      { mot: 'Scotland Yard', def: 'surnom de la police de Londres, d\'après le nom de la rue de ses bureaux' },
      { mot: 'fiacre', def: 'voiture à cheval que l\'on loue pour se déplacer en ville, comme un taxi' }
    ]
  },
  pendant: [
    { partie: 'Pour commencer', reperes: 'La Ligue des rouquins : un homme aux cheveux roux trouve un travail très bien payé et très étrange. L\'Escarboucle bleue : une enquête au moment de Noël, qui part d\'un chapeau perdu et d\'une oie. Observe comment Holmes examine les objets.' },
    { partie: 'Les grands classiques', reperes: 'Un scandale en Bohême : un visiteur masqué vient chez Holmes avec une demande très délicate. Une affaire d\'identité : une jeune femme cherche son fiancé. Note les questions que Holmes pose à chaque visiteur.' },
    { partie: 'Pour aller plus loin', reperes: 'Le Diadème de béryls, Un aristocrate célibataire, Les Hêtres rouges, puis les autres enquêtes, plus sombres, à garder pour plus tard. Compare les méthodes de Holmes et celles de la police.' }
  ],
  apres: {
    questions: [
      'Quelle enquête as-tu préférée ? As-tu réussi à deviner quelque chose avant Holmes ?',
      'Holmes peut être agaçant et orgueilleux. L\'aimes-tu quand même ? Pourquoi ?',
      'Pourquoi, d\'après toi, Doyle fait-il raconter les histoires par Watson plutôt que par Holmes ?'
    ],
    aime: [
      { id: 'arsene-lupin', pourquoi: 'Le grand rival français : un gentleman cambrioleur qui croise même, un jour, un célèbre détective anglais.' },
      { id: 'chambre-jaune', pourquoi: 'Une enquête sur une énigme réputée impossible, menée par un jeune reporter détective : un défi pour les fans de déduction.' }
    ],
    pasaime: [
      { id: 'emile-detectives', pourquoi: 'Trop compliqué ? Une enquête menée par une bande d\'enfants dans les rues de Berlin.' },
      { id: 'enleve', pourquoi: 'Trop de réflexion ? Une course-poursuite pleine d\'action à travers les montagnes d\'Écosse.' }
    ]
  },
  quiz: [
    { q: 'Dans « La Ligue des rouquins », quel travail confie-t-on au client aux cheveux roux ?', choix: ['recopier une encyclopédie', 'garder un entrepôt', 'compter des pièces d\'or', 'traduire des lettres'], ok: 0 },
    { q: 'Dans « Un scandale en Bohême », que le roi veut-il récupérer ?', choix: ['une photographie', 'une couronne', 'un testament', 'un collier'], ok: 0 },
    { q: 'Dans « Les Hêtres rouges », qu\'exige-t-on de la jeune gouvernante pour l\'engager ?', choix: ['se couper les cheveux courts', 'ne jamais sortir du parc', 'parler allemand aux enfants', 'jouer du piano le soir'], ok: 0 }
  ],
  carte: { nom: 'Arthur Conan Doyle', dates: '1859-1930', fait: 'Médecin de formation, il s\'inspira d\'un de ses professeurs d\'Édimbourg, le docteur Joseph Bell, pour créer Holmes.' }
});
