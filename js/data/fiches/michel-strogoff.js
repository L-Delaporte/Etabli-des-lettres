/** Fiche complète : Michel Strogoff (Jules Verne). */
LettresBank.fiche('michel-strogoff', {
  auteur: [
    'Jules Verne naît à Nantes en 1828. Quand il écrit Michel Strogoff, il a près de cinquante ans et vit à Amiens. Il est déjà célèbre dans le monde entier grâce à ses « Voyages extraordinaires ».',
    'Cette fois, pas de sous-marin ni de ballon : le héros voyage à cheval, en bateau et en voiture, à travers l\'immense Russie. Verne n\'est jamais allé en Sibérie. Il se documente dans les livres, les récits de voyageurs et les cartes.',
    'Le roman paraît en 1876, par épisodes, dans le Magasin d\'éducation et de récréation, la revue pour la jeunesse de son éditeur Pierre-Jules Hetzel. Son sous-titre annonce tout le trajet : « Moscou-Irkoutsk ».',
    'Le succès est immense. En 1880, Verne en tire, avec Adolphe d\'Ennery, une pièce de théâtre à grand spectacle, jouée à Paris au théâtre du Châtelet. Le livre a ensuite été adapté de très nombreuses fois au cinéma et à la télévision.'
  ],
  avant: {
    resume: 'Moscou, un soir de fête au palais. Le tsar apprend que des envahisseurs ont coupé le télégraphe vers la Sibérie. Il faut prévenir son frère, à Irkoutsk, à des milliers de kilomètres. Un seul homme peut porter ce message à temps : Michel Strogoff, courrier du tsar.',
    conseils: [
      'Garde une carte de la Russie près de toi : Moscou, la Volga, l\'Oural, Omsk, Irkoutsk. Suivre le trajet rend le voyage passionnant.',
      'Michel voyage sous un faux nom et ne doit jamais se trahir. Lis chaque rencontre en te demandant : qui sait vraiment qui il est ?',
      'Les deux journalistes apportent beaucoup d\'humour. Repère leurs disputes et leurs ruses pour envoyer leurs articles avant l\'autre.',
      'Certains chapitres décrivent longuement les paysages ou l\'histoire de la Sibérie : tu peux les lire plus vite sans perdre le fil.'
    ],
    personnages: [
      { nom: 'Michel Strogoff', alias: 'courrier du tsar, né à Omsk', role: 'Un homme de trente ans, robuste, calme et d\'une volonté de fer. Il a une mission et rien ne l\'arrêtera.', emoji: '🐎' },
      { nom: 'Nadia', alias: 'Nadia Fédor, une jeune fille de Riga', role: 'Elle voyage seule vers la Sibérie pour rejoindre son père. Courageuse et discrète.', emoji: '🧣' },
      { nom: 'Marfa Strogoff', alias: 'la mère de Michel', role: 'Une vieille femme de Sibérie, fière et forte, qui vit à Omsk.', emoji: '👵' },
      { nom: 'Harry Blount', alias: 'journaliste anglais', role: 'Un reporter froid et méthodique, toujours prêt à suivre la guerre pour son journal.', emoji: '📰' },
      { nom: 'Alcide Jolivet', alias: 'journaliste français', role: 'Un reporter joyeux et bavard, rival d\'Harry Blount dans la course aux nouvelles.', emoji: '✒️' }
    ],
    glossaire: [
      { mot: 'tsar', def: 'nom donné autrefois à l\'empereur de Russie' },
      { mot: 'verste', def: 'ancienne mesure russe de distance, un peu plus d\'un kilomètre' },
      { mot: 'tarentass', def: 'voiture de voyage russe à quatre roues, tirée par des chevaux' },
      { mot: 'steppe', def: 'immense plaine d\'herbe sans arbres, en Russie et en Asie' },
      { mot: 'télégraphe', def: 'appareil qui envoie des messages très vite par des fils électriques' }
    ]
  },
  pendant: [
    { partie: 'Première partie', reperes: 'De Moscou vers l\'est, en train, en bateau sur la Volga, puis en voiture à travers l\'Oural. Note tous les moyens de transport et les rencontres de Michel. Observe comment il garde son secret.' },
    { partie: 'Seconde partie', reperes: 'Le voyage continue à travers la Sibérie, entre fleuves, forêts et steppes. Suis le trajet sur ta carte et note les qualités qui permettent à Michel d\'avancer quand tout semble s\'y opposer.' }
  ],
  apres: {
    questions: [
      'Michel Strogoff place sa mission au-dessus de tout. Admires-tu ce choix, ou t\'a-t-il parfois semblé trop dur ?',
      'Nadia et Michel s\'entraident tout au long de la route. Qu\'est-ce qui fait, selon toi, un vrai compagnon de voyage ?',
      'Harry Blount et Alcide Jolivet sont rivaux, mais pas ennemis. Comment l\'auteur rend-il leur duo amusant ?'
    ],
    aime: [
      { id: 'lettre-roi', pourquoi: 'Une autre mission secrète : un jeune écuyer doit porter une lettre au roi, à travers un pays plein de dangers.' },
      { id: 'tour-du-monde', pourquoi: 'Même auteur, même course contre la montre, cette fois autour de la Terre et avec beaucoup d\'humour.' }
    ],
    pasaime: [
      { id: 'emile-detectives', pourquoi: 'Trop long ? Une poursuite plus courte et pleine d\'entrain, menée par une bande d\'enfants dans Berlin.' },
      { id: 'terre-lune', pourquoi: 'Trop sérieux ? Le même Verne en version comique, avec des savants qui rêvent d\'aller sur la Lune.' }
    ]
  },
  quiz: [
    { q: 'Sous quel faux nom Michel Strogoff voyage-t-il ?', choix: ['Nicolas Korpanoff', 'Pierre Alexeieff', 'Dimitri Sokoloff', 'Serge Wassilieff'], ok: 0 },
    { q: 'Comment s\'appelle la jeune fille qui voyage avec Michel ?', choix: ['Nadia', 'Marfa', 'Olga', 'Sonia'], ok: 0 },
    { q: 'Quel est le métier d\'Harry Blount et d\'Alcide Jolivet ?', choix: ['journalistes', 'médecins', 'marchands', 'soldats'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Il a adapté Michel Strogoff pour la scène en 1880, avec Adolphe d\'Ennery : la pièce, jouée au théâtre du Châtelet, a connu un immense succès.' }
});
