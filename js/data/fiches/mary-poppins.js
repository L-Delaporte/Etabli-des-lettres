/** Fiche complète : Mary Poppins (Pamela Lyndon Travers). */
LettresBank.fiche('mary-poppins', {
  auteur: [
    'Pamela Lyndon Travers s\'appelle en réalité Helen Lyndon Goff. Elle naît en 1899 en Australie. Jeune femme, elle est comédienne et écrit des poèmes. Elle prend alors le nom de scène de Pamela Travers, d\'après le prénom de son père.',
    'En 1924, elle part vivre en Angleterre. Elle y rencontre des poètes irlandais passionnés de mythes et de contes, comme George William Russell, qui signe ses poèmes « AE ». Ils l\'encouragent à écrire.',
    'Elle invente les histoires de Mary Poppins à la campagne, en Angleterre, pendant qu\'elle se remet d\'une maladie. Le livre paraît à Londres en 1934, illustré par Mary Shepard. Le succès est tel que plusieurs autres volumes suivent.',
    'En 1964, le roman est adapté au cinéma. Travers trouve le film trop sucré : dans ses livres, Mary Poppins est bien plus sévère, plus fière et plus mystérieuse.'
  ],
  avant: {
    resume: 'Londres, au numéro 17 de l\'allée des Cerisiers. Chez les Banks, la nourrice vient de partir et la maison est sens dessus dessous. Un soir, le vent d\'est se lève, et une jeune femme arrive, poussée par lui jusqu\'à la porte. Les enfants comprennent vite qu\'elle n\'est pas une nourrice comme les autres.',
    conseils: [
      'Chaque chapitre est presque une histoire complète. Tu peux lire un chapitre par soir, comme un conte avant de dormir.',
      'Mary Poppins ne s\'explique jamais. Ne cherche pas à tout comprendre : profite de la magie, comme Jane et Michael.',
      'Si tu as vu un film, oublie-le : le livre est différent, plus étrange et souvent plus drôle.',
      'Lis les dialogues à voix haute : les répliques sèches de Mary Poppins sont un régal.'
    ],
    personnages: [
      { nom: 'Mary Poppins', alias: 'la nouvelle nourrice des enfants Banks', role: 'Elle arrive avec le vent d\'est. Fière, sévère et pleine de secrets, elle rend chaque journée extraordinaire.', emoji: '☂️' },
      { nom: 'Jane Banks', alias: 'l\'aînée des enfants', role: 'Une fillette sérieuse et curieuse, qui veille sur son petit frère.', emoji: '👧' },
      { nom: 'Michael Banks', alias: 'le petit frère de Jane', role: 'Un garçon plein d\'énergie, qui pose beaucoup de questions et se fait parfois gronder.', emoji: '👦' },
      { nom: 'John et Barbara', alias: 'les jumeaux, encore bébés', role: 'Les plus petits de la famille. Ils comprennent des choses que les grands ont oubliées.', emoji: '👶' },
      { nom: 'Monsieur et Madame Banks', alias: 'les parents', role: 'Un père qui part chaque jour travailler à la City et une mère souvent débordée.', emoji: '🏠' },
      { nom: 'Bert', alias: 'le marchand d\'allumettes', role: 'Un ami de Mary Poppins. Certains jours, il dessine à la craie sur les trottoirs.', emoji: '🎨' }
    ],
    glossaire: [
      { mot: 'nourrice', def: 'femme payée pour s\'occuper des enfants d\'une famille et les élever au quotidien' },
      { mot: 'la City', def: 'quartier des affaires de Londres, plein de banques et de bureaux' },
      { mot: 'amiral', def: 'officier du plus haut grade dans la marine de guerre' },
      { mot: 'boussole', def: 'petit instrument dont l\'aiguille indique toujours le nord' }
    ]
  },
  pendant: [
    { partie: 'L\'arrivée', reperes: 'Le premier chapitre installe tout : la maison des Banks, le quartier, et une arrivée pas comme les autres. Observe le sac de Mary Poppins et la façon dont elle répond aux questions des enfants.' },
    { partie: 'Les sorties', reperes: 'Un jour de congé avec Bert, un thé chez un oncle très gai, une vache qui ne peut plus s\'arrêter de danser… Remarque comme la magie surgit au milieu des choses les plus ordinaires.' },
    { partie: 'Voyages et rencontres', reperes: 'Les aventures emmènent les enfants de plus en plus loin, jusqu\'au bout du monde ou au zoo en pleine nuit. Note les personnages étranges que connaît Mary Poppins : qui sont-ils vraiment ?' }
  ],
  apres: {
    questions: [
      'Mary Poppins est sévère et ne s\'explique jamais, et pourtant les enfants l\'adorent. Comment l\'expliques-tu ?',
      'Quelle aventure aurais-tu aimé vivre avec Jane et Michael ? Pourquoi celle-là ?',
      'Les grands, dans le livre, ne voient pas la magie. Penses-tu qu\'on la perd en grandissant ?'
    ],
    aime: [
      { id: 'peter-pan', pourquoi: 'Une autre famille de Londres, des enfants dans leur chambre et un visiteur magique qui les emmène très loin.' },
      { id: 'alice', pourquoi: 'Si tu as aimé l\'étrangeté et les personnages farfelus : un pays où rien ne se passe comme prévu.' }
    ],
    pasaime: [
      { id: 'emile-detectives', pourquoi: 'Trop d\'épisodes séparés ? Ici, une seule enquête suivie, à toute allure dans les rues de Berlin.' },
      { id: 'magicien-oz', pourquoi: 'Envie d\'une grande quête ? Dorothée et ses amis marchent ensemble vers un seul but.' }
    ]
  },
  quiz: [
    { q: 'Avec quel vent Mary Poppins arrive-t-elle chez les Banks ?', choix: ['le vent d\'est', 'le vent du nord', 'le vent d\'ouest', 'le vent du sud'], ok: 0 },
    { q: 'Comment s\'appelle l\'aînée des enfants Banks ?', choix: ['Jane', 'Wendy', 'Alice', 'Barbara'], ok: 0 },
    { q: 'Que fait Bert sur les trottoirs ?', choix: ['des dessins à la craie', 'des tours de magie', 'de la musique', 'des marionnettes'], ok: 0 }
  ],
  carte: { nom: 'Pamela Lyndon Travers', dates: '1899-1996', fait: 'Née en Australie sous le nom de Helen Lyndon Goff, elle a été comédienne et poétesse avant d\'inventer Mary Poppins en Angleterre.' }
});
