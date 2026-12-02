/** Fiche complète : Deux ans de vacances (Jules Verne). */
LettresBank.fiche('deux-ans-vacances', {
  auteur: [
    'En 1888, Jules Verne a soixante ans. Il vit à Amiens depuis longtemps et vient d\'y être élu conseiller municipal. Il a déjà écrit des dizaines de « Voyages extraordinaires ».',
    'Il aime les histoires de naufragés, comme Robinson Crusoé ou Le Robinson suisse. Dans sa préface, il explique qu\'il manquait encore un récit : des enfants seuls sur une terre inconnue, obligés de se débrouiller sans adultes.',
    'Le roman paraît par épisodes en 1888 dans le Magasin d\'éducation et de récréation, la revue pour la jeunesse de la maison Hetzel, puis en deux volumes illustrés.',
    'Verne y montre ce que peuvent le courage, l\'entraide et le travail. Le livre reste l\'un de ses romans les plus aimés des jeunes lecteurs.'
  ],
  avant: {
    resume: 'Une nuit de tempête, un voilier dérive sur l\'océan Pacifique. À bord, aucun adulte : seulement un jeune mousse et des écoliers d\'une pension d\'Auckland, en Nouvelle-Zélande. Même les plus grands ne sont encore que des adolescents. Au loin, une terre apparaît.',
    conseils: [
      'Le premier chapitre commence en pleine tempête : l\'aventure démarre tout de suite.',
      'Il y a beaucoup de garçons. Au début, retiens surtout Briant, Doniphan, Gordon et Moko : les autres se mettront en place peu à peu.',
      'Verne décrit en détail les outils, la chasse et l\'organisation du camp. Si tu trouves ça long, survole : l\'histoire reprend vite.',
      'Dessine une carte de cette terre inconnue au fil de ta lecture, comme le font les personnages.'
    ],
    personnages: [
      { nom: 'Briant', alias: 'le Français de la pension', role: 'Courageux, généreux, toujours prêt à agir. Il se sent responsable de son petit frère.', emoji: '🧭' },
      { nom: 'Doniphan', alias: 'l\'Anglais, excellent chasseur', role: 'Brillant élève et très fier. Il supporte mal que d\'autres prennent les décisions.', emoji: '🎯' },
      { nom: 'Gordon', alias: 'l\'Américain, le plus raisonnable', role: 'Sérieux et organisé, il cherche toujours à garder la paix dans le groupe.', emoji: '📒' },
      { nom: 'Moko', alias: 'le mousse du navire', role: 'Jeune apprenti marin, habile et dévoué. À bord, c\'est lui qui connaît le mieux le métier de la mer.', emoji: '⚓' },
      { nom: 'Jacques', alias: 'le petit frère de Briant', role: 'Un garçon autrefois joyeux et farceur, devenu étrangement silencieux.', emoji: '🤫' }
    ],
    glossaire: [
      { mot: 'schooner', def: 'mot anglais pour goélette : voilier à deux mâts' },
      { mot: 'mousse', def: 'jeune garçon qui apprend le métier de marin à bord d\'un navire' },
      { mot: 'pension', def: 'école où les élèves sont logés et nourris' },
      { mot: 'robinson', def: 'naufragé qui doit survivre seul sur une île, d\'après le héros de Daniel Defoe' },
      { mot: 'hiverner', def: 'passer l\'hiver à l\'abri, en attendant le retour des beaux jours' }
    ]
  },
  pendant: [
    { partie: 'Le naufrage', reperes: 'La tempête, la dérive, puis l\'arrivée sur une côte inconnue. Observe qui garde son calme, qui prend les décisions, et comment chacun réagit.' },
    { partie: 'L\'exploration', reperes: 'Les garçons découvrent peu à peu cette terre. Est-ce une île ou un continent ? Suis leurs expéditions et complète ta carte.' },
    { partie: 'La vie de la colonie', reperes: 'Il faut s\'organiser pour durer : un abri, des règles, des tâches, un chef. Observe comment le groupe vit les désaccords et les choix communs.' }
  ],
  apres: {
    questions: [
      'Si tu te retrouvais sur une île avec tes camarades de classe, quel rôle aimerais-tu jouer dans le groupe ?',
      'Briant et Doniphan ont du mal à s\'entendre. Comprends-tu les raisons de chacun ?',
      'Comment le groupe choisit-il son chef ? Trouves-tu cette méthode juste ?'
    ],
    aime: [
      { id: 'robinson-suisse', pourquoi: 'Le roman que Verne cite dans sa préface : toute une famille naufragée construit sa vie sur une île.' },
      { id: 'garcons-rue-paul', pourquoi: 'Une autre bande de garçons, des rivalités, de l\'honneur et une amitié très forte.' }
    ],
    pasaime: [
      { id: 'enfants-chemin-fer', pourquoi: 'Trop long ? Trois enfants se débrouillent aussi, mais au bord d\'une voie ferrée, dans un récit plus court.' },
      { id: 'fifi-brindacier', pourquoi: 'Trop sérieux ? Une petite fille qui vit seule, sans adultes, et en fait voir à tout le monde.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le voilier des enfants ?', choix: ['le Sloughi', 'le Victoria', 'le Duncan', 'le Nautilus'], ok: 0 },
    { q: 'De quelle ville partent les enfants ?', choix: ['Auckland', 'Sydney', 'Londres', 'Le Cap'], ok: 0 },
    { q: 'Quelle est la nationalité de Briant ?', choix: ['française', 'anglaise', 'américaine', 'allemande'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Il a vécu une grande partie de sa vie à Amiens, où il a même été conseiller municipal pendant de longues années.' }
});
