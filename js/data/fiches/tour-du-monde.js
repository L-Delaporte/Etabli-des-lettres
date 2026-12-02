/** Fiche complète : Le Tour du monde en quatre-vingts jours (Jules Verne). */
LettresBank.fiche('tour-du-monde', {
  auteur: [
    'Jules Verne a un peu plus de quarante ans quand il écrit ce roman. Il vient de s\'installer à Amiens, et il est déjà célèbre grâce à ses « Voyages extraordinaires ».',
    'Le monde vient de rétrécir : en 1869, on ouvre le canal de Suez et on achève le premier chemin de fer qui traverse les États-Unis. Verne se demande alors : avec les trains et les bateaux à vapeur, combien de temps faut-il pour faire le tour de la Terre ?',
    'Le roman paraît d\'abord par épisodes dans le journal Le Temps, à la fin de 1872, puis en livre chez son éditeur Hetzel. C\'est un immense succès. Verne en tire aussi une pièce de théâtre, jouée en 1874, qui triomphe.',
    'Une journaliste américaine, Nellie Bly, partie en 1889, relève le défi pour de vrai : elle boucle son tour du monde en 72 jours, plus vite que les quatre-vingts jours du roman.'
  ],
  avant: {
    resume: 'Londres, 1872. Phileas Fogg, un gentleman réglé comme une horloge, parie avec les membres de son club qu\'il peut faire le tour du monde en quatre-vingts jours. Le soir même, il part avec Passepartout, son nouveau domestique. Pas une minute à perdre !',
    conseils: [
      'Garde une carte du monde près de toi et suis le trajet ville par ville : Londres, Suez, Bombay, Calcutta, Hong Kong, Yokohama, San Francisco, New York…',
      'Note la date à chaque étape, comme un carnet de bord : tu verras si Fogg est en avance ou en retard sur son plan.',
      'Le roman est court et rythmé : les chapitres s\'enchaînent vite. Lis-en deux ou trois par jour pour suivre la course.',
      'Fogg parle peu, Passepartout parle beaucoup : amuse-toi à lire leurs répliques à voix haute avec deux voix différentes.'
    ],
    personnages: [
      { nom: 'Phileas Fogg', alias: 'le gentleman anglais', role: 'Riche, calme et très précis, il fait tout à la minute près. Personne ne sait grand-chose de lui.', emoji: '🎩' },
      { nom: 'Passepartout', alias: 'son domestique français', role: 'Il cherchait une place tranquille… et se retrouve embarqué autour du monde. Débrouillard, curieux et plein de bonne humeur.', emoji: '🧳' },
      { nom: 'Fix', alias: 'un inspecteur de police', role: 'Un policier anglais qui croise la route des voyageurs à Suez. Il s\'intéresse de très près à Phileas Fogg.', emoji: '🕵️' },
      { nom: 'Les membres du Reform Club', alias: 'les adversaires du pari', role: 'Les partenaires de jeu de Fogg à Londres. Ils pensent que son pari est impossible à gagner.', emoji: '🃏' }
    ],
    glossaire: [
      { mot: 'gentleman', def: 'en Angleterre, homme bien élevé et distingué, souvent riche' },
      { mot: 'paquebot', def: 'grand navire qui transporte des voyageurs et le courrier' },
      { mot: 'whist', def: 'jeu de cartes anglais qui se joue à quatre, ancêtre du bridge' },
      { mot: 'livre sterling', def: 'la monnaie du Royaume-Uni' }
    ]
  },
  pendant: [
    { partie: 'Londres et le pari', reperes: 'Les premiers chapitres présentent Fogg, ses habitudes réglées et son club. Observe comment Verne s\'amuse de sa précision : tout est calculé, même la température de l\'eau pour se raser.' },
    { partie: 'De Suez à l\'Inde', reperes: 'Le voyage commence par la mer, puis l\'Inde en train. Passepartout découvre des pays qu\'il ne connaissait pas : regarde comme il s\'émerveille, et comme il se met parfois dans l\'embarras.' },
    { partie: 'L\'Asie', reperes: 'Hong Kong, puis le Japon. Les correspondances entre bateaux se jouent à quelques heures près. Compte les jours qui restent : la tension monte à chaque escale.' },
    { partie: 'L\'Amérique et au-delà', reperes: 'La traversée des États-Unis en chemin de fer, de l\'océan Pacifique à l\'Atlantique. Pense aux inventions de l\'époque qui rendent ce voyage possible.' }
  ],
  apres: {
    questions: [
      'Phileas Fogg change-t-il au cours du voyage ? Qu\'est-ce qui te fait dire cela ?',
      'Si tu devais faire le tour du monde aujourd\'hui, combien de temps cela prendrait-il ? Quelles étapes choisirais-tu ?',
      'Préfères-tu voyager comme Fogg, sans regarder le paysage, ou comme Passepartout, en découvrant tout ? Pourquoi ?'
    ],
    aime: [
      { id: 'cinq-semaines', pourquoi: 'Même auteur, autre grand voyage : la traversée de l\'Afrique à bord d\'un ballon.' },
      { id: 'gulliver', pourquoi: 'Encore un voyageur qui découvre des pays étonnants, avec beaucoup d\'humour.' }
    ],
    pasaime: [
      { id: 'nils', pourquoi: 'Trop pressé ? Un voyage plus lent, à dos d\'oie, au-dessus des paysages de la Suède.' },
      { id: 'sherlock-holmes', pourquoi: 'Plus envie d\'énigmes que de trajets ? Les enquêtes d\'un détective génial à Londres.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le club de Phileas Fogg, à Londres ?', choix: ['le Reform Club', 'le Gun-Club', 'le Jockey Club', 'le Travellers Club'], ok: 0 },
    { q: 'De quel pays vient Passepartout ?', choix: ['la France', 'l\'Angleterre', 'l\'Inde', 'les États-Unis'], ok: 0 },
    { q: 'À quel jeu de cartes Phileas Fogg joue-t-il ?', choix: ['le whist', 'la belote', 'le poker', 'la bataille'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Il a vécu à Amiens pendant plus de trente ans et y a été conseiller municipal.' }
});
