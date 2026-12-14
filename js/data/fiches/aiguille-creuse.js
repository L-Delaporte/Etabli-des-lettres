/** Fiche complète : L'Aiguille creuse (Maurice Leblanc). */
LettresBank.fiche('aiguille-creuse', {
  auteur: [
    'Le père de Maurice Leblanc voulait le voir travailler dans une usine. Lui rêve d\'écrire : il part pour Paris en 1888. Le grand succès n\'arrive que bien plus tard, avec Arsène Lupin.',
    'Après plusieurs nouvelles, Leblanc imagine une énigme assez grande pour remplir tout un roman. L\'Aiguille creuse paraît par épisodes dans le magazine Je sais tout, de novembre 1908 à mai 1909, puis en livre.',
    'Leblanc est né en Normandie. Il y place le début de l\'histoire et mêle de vrais lieux, des rois de France et des secrets inventés. On finit par ne plus savoir où s\'arrête l\'Histoire.',
    'Face à Lupin, il invente un adversaire inattendu : un élève de dix-sept ans, qui doit résoudre le mystère sans rater son baccalauréat !'
  ],
  avant: {
    resume: 'Une nuit, près de Dieppe, des cambrioleurs entrent dans le château d\'Ambrumésy. Au matin, surprise : rien ne semble avoir disparu ! La police s\'y perd. Un lycéen en vacances, Isidore Beautrelet, observe, réfléchit et affirme qu\'il a compris. Son adversaire pourrait bien être Arsène Lupin.',
    conseils: [
      'Tu peux lire ce roman sans connaître Lupin, mais ses premières aventures te présenteront bien le personnage.',
      'Prends un carnet : note les indices, les lieux et les mots du message codé. Le livre devient un jeu de piste.',
      'Évite de chercher le titre sur Internet avant la fin : on y dévoile partout la solution !',
      'Beaucoup de dates et de rois défilent : retiens seulement l\'idée d\'un très vieux secret. Quelques scènes sont graves, prends ton temps.'
    ],
    personnages: [
      { nom: 'Isidore Beautrelet', alias: 'le lycéen détective', role: 'Dix-sept ans, modeste et très observateur. Il raisonne à partir de détails minuscules.', emoji: '🎒' },
      { nom: 'Arsène Lupin', alias: 'le gentleman cambrioleur', role: 'Un voleur audacieux et moqueur, qui aime avoir un coup d\'avance.', emoji: '🎩' },
      { nom: 'Raymonde de Saint-Véran', alias: 'la nièce du comte', role: 'Une jeune femme au grand sang-froid, qui vit au château.', emoji: '🌙' },
      { nom: 'Le comte de Gesvres', alias: 'le propriétaire du château', role: 'Il vit à Ambrumésy avec sa fille Suzanne et sa nièce.', emoji: '🏰' },
      { nom: 'M. Filleul', alias: 'le juge d\'instruction', role: 'Il dirige l\'enquête et se laisse vite étonner par Beautrelet.', emoji: '🔎' }
    ],
    glossaire: [
      { mot: 'classe de rhétorique', def: 'ancien nom de la classe de première, au lycée' },
      { mot: 'juge d\'instruction', def: 'magistrat qui rassemble les preuves avant un procès' },
      { mot: 'cryptogramme', def: 'message écrit avec un code secret' },
      { mot: 'cloître', def: 'galerie couverte qui entoure la cour d\'un monastère' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 3', reperes: 'Le mystère du château. Relève ce que chaque témoin a vu et entendu. Que cherchaient les voleurs, si rien ne manque ?' },
    { partie: 'Chapitres 4 et 5', reperes: 'Le duel devient plus personnel. Compare les deux adversaires : qui garde son calme, qui surprend l\'autre, et comment ?' },
    { partie: 'Chapitres 6 à 8', reperes: 'L\'énigme plonge dans l\'histoire de France. Reprends le message codé et demande-toi si les mots ont bien le sens que l\'on croit.' },
    { partie: 'Chapitres 9 et 10', reperes: 'Relis tes notes avant de commencer : as-tu déjà ta propre solution ? Compare-la, pas à pas, avec celle de Beautrelet.' }
  ],
  apres: {
    questions: [
      'Beautrelet ou Lupin : lequel est le plus fort, selon toi ? Sur quels moments t\'appuies-tu ?',
      'Quel indice t\'a mis sur la bonne voie, ou sur une fausse piste ?',
      'Que penses-tu de la fin ? Change-t-elle ton regard sur Arsène Lupin ?'
    ],
    aime: [
      { id: 'chambre-jaune', pourquoi: 'Un autre enquêteur très jeune, le reporter Rouletabille, face à un mystère dans un château.' },
      { id: 'baskerville', pourquoi: 'Un manoir, une lande et une vieille légende de famille : à Sherlock Holmes de jouer.' }
    ],
    pasaime: [
      { id: 'arsene-lupin', pourquoi: 'Trop long ? Retrouve Lupin dans des nouvelles courtes, plus légères et pleines d\'humour.' },
      { id: 'histoire-embrouillee', pourquoi: 'Tu aimes surtout les énigmes ? Celles-ci sont courtes, drôles et mathématiques.' }
    ]
  },
  quiz: [
    { q: 'Dans quel lycée de Paris Isidore Beautrelet fait-il ses études ?', choix: ['Janson-de-Sailly', 'Louis-le-Grand', 'Henri-IV', 'Condorcet'], ok: 0 },
    { q: 'Quel policier, vieil adversaire de Lupin, apparaît dans ce roman ?', choix: ['Ganimard', 'Javert', 'Maigret', 'Lecoq'], ok: 0 },
    { q: 'De quel peintre sont les tableaux du salon ?', choix: ['Rubens', 'Monet', 'Léonard de Vinci', 'Van Gogh'], ok: 0 }
  ],
  carte: { nom: 'Maurice Leblanc', dates: '1864-1941', fait: 'Sa sœur Georgette, chanteuse, fut longtemps la compagne de Maurice Maeterlinck, l\'auteur de L\'Oiseau bleu.' }
});
