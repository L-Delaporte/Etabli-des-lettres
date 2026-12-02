/** Fiche complète : La Tempête (William Shakespeare). */
LettresBank.fiche('tempete', {
  auteur: [
    'William Shakespeare a environ quarante-sept ans quand il écrit La Tempête, vers 1610-1611. Il a déjà derrière lui une longue carrière d\'acteur et d\'auteur à Londres, et c\'est l\'une des dernières pièces qu\'il écrit seul.',
    'À cette époque, toute l\'Angleterre parle d\'un navire anglais qui a fait naufrage en 1609 près des Bermudes : son équipage a survécu sur une île que l\'on croyait hantée. Ces récits ont sans doute nourri l\'imagination de Shakespeare.',
    'La pièce est jouée devant le roi Jacques Ier, au palais de Whitehall, le 1er novembre 1611. Elle est jouée de nouveau à la cour pendant les fêtes du mariage de la princesse Élisabeth, la fille du roi.',
    'Après la mort de Shakespeare, deux acteurs de sa troupe rassemblent ses pièces dans un grand recueil, en 1623. C\'est La Tempête qu\'ils choisissent de placer en tout premier.'
  ],
  avant: {
    resume: 'Une tempête terrible frappe un navire qui transporte le roi de Naples et sa suite. Sur une île toute proche, le magicien Prospero et sa fille Miranda regardent la scène. Prospero décide alors de raconter à Miranda qui ils sont vraiment, et pourquoi ils vivent sur cette île.',
    conseils: [
      'La première scène est très courte et très agitée. Ne t\'inquiète pas si tu t\'y perds : la deuxième scène explique tout.',
      'Note le nom des naufragés et le groupe auquel chacun appartient : la pièce les disperse sur l\'île.',
      'Choisis une traduction avec des notes. Certains passages sont en vers, d\'autres en prose : remarque qui parle de quelle façon.',
      'La pièce est courte. Tu peux la lire en deux ou trois soirées, ou l\'écouter dans une version enregistrée pour la radio.'
    ],
    personnages: [
      { nom: 'Prospero', alias: 'le duc de Milan, devenu magicien', role: 'Chassé de son duché il y a douze ans, il vit sur l\'île avec sa fille. Ses livres lui donnent de grands pouvoirs.', emoji: '🪄' },
      { nom: 'Miranda', alias: 'la fille de Prospero', role: 'Elle a grandi sur l\'île et ne connaît presque rien du monde. Elle a le cœur tendre.', emoji: '🌺' },
      { nom: 'Ariel', alias: 'l\'esprit de l\'air', role: 'Un esprit léger et rapide qui sert Prospero, et qui rêve de liberté.', emoji: '🌬️' },
      { nom: 'Caliban', alias: 'l\'habitant de l\'île', role: 'Il vivait sur l\'île avant l\'arrivée de Prospero, qui l\'oblige à le servir. Il ne l\'accepte pas.', emoji: '🪨' },
      { nom: 'Ferdinand', alias: 'le fils du roi de Naples', role: 'Un jeune prince qui a survécu au naufrage et se retrouve seul sur l\'île.', emoji: '🤴' },
      { nom: 'Gonzalo', alias: 'le vieux conseiller', role: 'Un conseiller honnête et bavard du roi de Naples, toujours plein d\'espoir.', emoji: '🧓' }
    ],
    glossaire: [
      { mot: 'duc', def: 'noble qui gouverne une région ou une ville, comme Milan' },
      { mot: 'usurpateur', def: 'personne qui s\'empare d\'un pouvoir ou d\'un titre qui ne lui revient pas' },
      { mot: 'naufrage', def: 'perte d\'un navire qui coule ou se brise en mer' },
      { mot: 'esprit', def: 'ici, être surnaturel sans corps, capable de voler et de changer d\'apparence' }
    ]
  },
  pendant: [
    { partie: 'Acte I', reperes: 'La tempête, puis le long récit de Prospero à Miranda. Écoute bien son histoire : elle explique tout ce qui va suivre. Observe aussi comment Prospero parle à Ariel et à Caliban.' },
    { partie: 'Actes II et III', reperes: 'Les naufragés errent sur l\'île en trois groupes : le roi et ses seigneurs, le prince Ferdinand, et deux serviteurs comiques qui rencontrent Caliban. Chaque groupe a ses projets : note-les.' },
    { partie: 'Actes IV et V', reperes: 'Prospero offre un spectacle d\'esprits, puis tous les fils de l\'intrigue se rejoignent. Regarde attentivement ce que Prospero choisit de faire de son pouvoir.' }
  ],
  apres: {
    questions: [
      'Prospero a-t-il eu raison d\'utiliser sa magie comme il l\'a fait ? Qu\'aurais-tu fait à sa place ?',
      'Ariel et Caliban servent tous deux Prospero, mais de façon très différente. Lequel te touche le plus, et pourquoi ?',
      'On dit souvent que Prospero ressemble à Shakespeare lui-même, qui crée des mondes avec des mots. Qu\'en penses-tu ?'
    ],
    aime: [
      { id: 'songe-ete', pourquoi: 'Le même auteur, plus jeune et plus joyeux : une forêt enchantée, des fées et un lutin farceur.' },
      { id: 'chant-noel', pourquoi: 'Des esprits, un vieil homme et une seule nuit pour changer de regard sur sa vie.' }
    ],
    pasaime: [
      { id: 'mariage-figaro', pourquoi: 'Trop de magie et de poésie ? Une comédie en prose au rythme endiablé, où un valet rusé tient tête à son maître.' },
      { id: 'ile-tresor', pourquoi: 'Tu préfères l\'aventure au théâtre ? Une île, des pirates et une carte, dans un grand roman.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle la fille de Prospero ?', choix: ['Miranda', 'Hermia', 'Ophélie', 'Juliette'], ok: 0 },
    { q: 'De quelle ville Prospero était-il le duc ?', choix: ['Milan', 'Naples', 'Venise', 'Vérone'], ok: 0 },
    { q: 'Quel esprit de l\'air sert Prospero ?', choix: ['Ariel', 'Puck', 'Obéron', 'Titania'], ok: 0 }
  ],
  carte: { nom: 'William Shakespeare', dates: '1564-1616', fait: 'Il a écrit pour le théâtre du Globe, à Londres, une salle ronde en bois et à ciel ouvert, où le public debout était tout près des acteurs.' }
});
