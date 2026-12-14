/** Fiche complète : Jim Bouton et Lucas le chauffeur de locomotive (Michael Ende). */
LettresBank.fiche('jim-bouton', {
  auteur: [
    'Dans les années 1950, Michael Ende est un jeune Allemand qui écrit des textes pour la scène et pour la radio. Il n\'a encore publié aucun livre.',
    'Un jour, il écrit une première phrase, sans plan et sans savoir comment sera la deuxième. Il continue ainsi, curieux de découvrir la suite de sa propre histoire !',
    'Le livre paraît en 1960 et reçoit un grand prix allemand de littérature pour la jeunesse. Des marionnettes jouent ensuite l\'histoire à la télévision.',
    'L\'auteur écrit aussi une suite, Jim Bouton et les terribles 13. Bien plus tard viendront Momo et L\'Histoire sans fin.'
  ],
  avant: {
    resume: 'Lummerland est une île minuscule. Il y a tout juste la place pour un roi, quelques habitants et une locomotive. Un jour, le facteur y apporte un colis : dedans, il y a un bébé ! On l\'appelle Jim Bouton. Mais Jim grandit, et l\'île, elle, ne grandit pas. Bientôt, la place manque.',
    conseils: [
      'Le livre est assez long, mais plein de surprises. C\'est parfait pour une lecture du soir, par petits morceaux.',
      'Dessine une carte au fil du voyage : chaque pays a ses paysages étonnants.',
      'Le livre date de 1960 et imagine les pays lointains de façon fantaisiste. Ne les prends pas pour de vrais pays !',
      'Les noms changent selon les éditions : ne t\'étonne pas s\'ils sont un peu différents dans la tienne.'
    ],
    personnages: [
      { nom: 'Jim Bouton', alias: 'le héros, arrivé dans un colis', role: 'Un garçon curieux et courageux, qui voudrait devenir chauffeur de locomotive.', emoji: '🔘' },
      { nom: 'Lucas', alias: 'le meilleur ami de Jim', role: 'Le chauffeur de locomotive de l\'île. Il a de l\'expérience et le sens pratique.', emoji: '🧑‍🔧' },
      { nom: 'Emma', alias: 'la locomotive de Lucas', role: 'Une petite locomotive que son chauffeur traite comme une amie.', emoji: '🚂' },
      { nom: 'Madame Comment', alias: 'la marchande de l\'île', role: 'Elle tient la boutique et élève Jim comme son fils.', emoji: '🛍️' },
      { nom: 'Le roi Alphonse', alias: 'Alphonse Midi-Moins-le-Quart', role: 'Le roi de la minuscule île. Il s\'inquiète du manque de place.', emoji: '👑' }
    ],
    glossaire: [
      { mot: 'locomotive à vapeur', def: 'machine qui tire un train grâce à de l\'eau chauffée par un feu de charbon' },
      { mot: 'chauffeur', def: 'ici, celui qui s\'occupe du feu de la locomotive et qui la conduit' },
      { mot: 'sujet', def: 'personne qui vit sous l\'autorité d\'un roi' }
    ]
  },
  pendant: [
    { partie: 'La petite île', reperes: 'Fais connaissance avec les habitants. Réfléchis au problème du roi : quelle solution aurais-tu proposée ?' },
    { partie: 'Le grand départ', reperes: 'Jim et Lucas découvrent un pays inconnu. Remarque comment ils se font des amis.' },
    { partie: 'Vers la ville des dragons', reperes: 'Le chemin est plein d\'obstacles. Méfie-toi des apparences, et prends le temps de connaître chaque personnage, comme le font Jim et Lucas.' }
  ],
  apres: {
    questions: [
      'Quel pays du voyage t\'a le plus étonné ? Dessine-le.',
      'As-tu déjà eu peur de quelqu\'un avant de le connaître, puis changé d\'avis ?',
      'Qu\'est-ce qui fait de Jim et Lucas une si bonne équipe ?'
    ],
    aime: [
      { id: 'magicien-oz', pourquoi: 'Un autre voyage dans un pays merveilleux, avec des compagnons inattendus à chaque étape.' },
      { id: 'histoire-sans-fin', pourquoi: 'Du même auteur, pour quand tu seras un peu plus grand : un livre qui ouvre sur un monde entier.' }
    ],
    pasaime: [
      { id: 'histoires-telephone', pourquoi: 'Trop long ? Des histoires minuscules et drôles, qui tiennent dans un coup de téléphone.' },
      { id: 'deux-lotte', pourquoi: 'Pas envie de dragons ? Deux filles qui se ressemblent comme deux gouttes d\'eau préparent un plan secret.' }
    ]
  },
  quiz: [
    { q: 'Qu\'a de particulier Monsieur Tur Tur, rencontré dans le désert ?', choix: ['il paraît plus grand de loin', 'il devient invisible la nuit', 'il ne parle qu\'en chantant', 'il ne dort jamais'], ok: 0 },
    { q: 'Comment s\'appelle la locomotive de Lucas ?', choix: ['Emma', 'Lili', 'Berta', 'Clara'], ok: 0 },
    { q: 'Quelle princesse Jim et Lucas veulent-ils aider ?', choix: ['Li Si', 'Aurore', 'Mina', 'Isabelle'], ok: 0 }
  ],
  carte: { nom: 'Michael Ende', dates: '1929-1995', fait: 'Plus de dix éditeurs ont refusé Jim Bouton, son premier livre, qui est ensuite devenu un immense succès.' }
});
