/** Fiche complète : Le Comte de Monte-Cristo (Alexandre Dumas). */
LettresBank.fiche('monte-cristo', {
  auteur: [
    'Alexandre Dumas naît en 1802 à Villers-Cotterêts. Son père, un général né à Saint-Domingue, meurt alors qu\'il n\'a pas encore quatre ans. Le jeune Dumas monte à Paris sans argent et devient célèbre par le théâtre, puis par ses grands romans d\'aventure.',
    'Il écrit Le Comte de Monte-Cristo avec son collaborateur Auguste Maquet, juste après Les Trois Mousquetaires. L\'idée lui vient d\'une histoire vraie, lue dans les souvenirs d\'un ancien archiviste de la police de Paris.',
    'Le roman paraît en feuilleton dans le Journal des débats, de 1844 à 1846. Chaque épisode se termine sur un suspense, et les lecteurs de toute la France attendent la suite avec impatience.',
    'Le nom vient d\'une petite île bien réelle de la Méditerranée, près de l\'île d\'Elbe. Le roman connaît un succès mondial et reste l\'un des livres français les plus adaptés au cinéma et à la télévision.'
  ],
  avant: {
    resume: 'Marseille, 1815. Edmond Dantès, dix-neuf ans, rentre au port à bord du Pharaon. Il va devenir capitaine et épouser Mercédès : tout lui sourit. Mais certains envient son bonheur. Le jour de ses fiançailles, il est arrêté pour un crime qu\'il n\'a pas commis.',
    conseils: [
      'C\'est un très long roman, écrit en feuilleton. Lis-le par épisodes, un ou deux chapitres à la fois, comme ses premiers lecteurs.',
      'Pour un premier contact, une édition abrégée est une bonne idée. Tu pourras revenir plus tard au texte intégral.',
      'Note les personnages et leurs liens sur une feuille dès les premiers chapitres : beaucoup reviendront, parfois là où on ne les attend pas.',
      'Les premiers chapitres plantent le décor de Marseille et des intrigues autour de Dantès. Accroche-toi : ensuite, l\'aventure ne lâche plus.'
    ],
    personnages: [
      { nom: 'Edmond Dantès', alias: 'jeune marin du Pharaon', role: 'Honnête, joyeux et confiant. Il aime son père, sa fiancée et la mer.', emoji: '⚓' },
      { nom: 'Mercédès', alias: 'la fiancée d\'Edmond', role: 'Une jeune Catalane du village des pêcheurs, près de Marseille, qui aime Edmond.', emoji: '🌹' },
      { nom: 'Monsieur Morrel', alias: 'l\'armateur du Pharaon', role: 'Un homme bon et juste, qui fait confiance à Edmond et veut le nommer capitaine.', emoji: '🚢' },
      { nom: 'Danglars', alias: 'le comptable du Pharaon', role: 'Un homme envieux, qui supporte mal la réussite du jeune Dantès.', emoji: '📒' },
      { nom: 'Fernand', alias: 'un pêcheur catalan, cousin de Mercédès', role: 'Il est amoureux de Mercédès et voit en Edmond un rival.', emoji: '🎣' },
      { nom: 'Villefort', alias: 'un jeune magistrat de Marseille', role: 'Ambitieux et pressé de faire carrière, il est chargé d\'interroger Dantès.', emoji: '⚖️' }
    ],
    glossaire: [
      { mot: 'armateur', def: 'personne qui possède un navire et l\'équipe pour le commerce' },
      { mot: 'second', def: 'sur un navire, l\'officier qui vient juste après le capitaine' },
      { mot: 'bonapartiste', def: 'partisan de Napoléon Bonaparte, alors exilé sur l\'île d\'Elbe' },
      { mot: 'substitut du procureur', def: 'magistrat qui aide le procureur du roi à poursuivre les suspects devant la justice' },
      { mot: 'feuilleton', def: 'roman publié par petits morceaux dans un journal, jour après jour' }
    ]
  },
  pendant: [
    { partie: 'Marseille, 1815', reperes: 'Le retour du Pharaon, la joie d\'Edmond, puis l\'arrestation. Observe bien qui parle à qui, et pourquoi : chaque personnage a ses raisons d\'agir.' },
    { partie: 'Le château d\'If', reperes: 'Une forteresse sur un rocher au large de Marseille. Observe comment Edmond change, et ce qu\'une rencontre inattendue lui apporte.' },
    { partie: 'La suite du roman', reperes: 'Le roman change de rythme et de décors. Garde ta liste de personnages à jour et avance à ton rythme : chaque chapitre ajoute une pièce à un grand puzzle.' }
  ],
  apres: {
    questions: [
      'Edmond a subi une grande injustice. Peut-on réparer une injustice sans en commettre une autre ?',
      'Pardonner, est-ce une faiblesse ou une force ? Qu\'en penses-tu après ta lecture ?',
      'Quel personnage t\'a le plus surpris au fil du roman, et pourquoi ?'
    ],
    passage: { texte: 'Attendre et espérer !', sens: 'Les derniers mots du roman, en forme de conseil : la patience et l\'espoir aident à traverser les pires épreuves.' },
    aime: [
      { id: 'trois-mousquetaires', pourquoi: 'Même auteur, même souffle : duels, complots et amitiés à toute épreuve au temps de Louis XIII.' },
      { id: 'capitaine-fracasse', pourquoi: 'Un autre grand roman d\'aventure du XIXe siècle, avec un jeune baron ruiné qui part sur les routes avec une troupe de comédiens.' }
    ],
    pasaime: [
      { id: 'arsene-lupin', pourquoi: 'Trop long ? Des nouvelles courtes, pleines de déguisements et de coups de théâtre, avec un voleur au grand cœur.' },
      { id: 'ile-tresor', pourquoi: 'Envie d\'aller plus vite ? Un trésor, une île et des pirates, dans un roman bien plus court.' }
    ]
  },
  quiz: [
    { q: 'Comment Edmond fait-il la connaissance de l\'abbé Faria au château d\'If ?', choix: ['l\'abbé creuse un tunnel', 'on les enferme ensemble', 'ils se croisent dans la cour', 'un geôlier les présente'], ok: 0 },
    { q: 'Quel objet, rapporté par Edmond de son voyage, sert à l\'accuser ?', choix: ['une lettre', 'un coffret de bijoux', 'un sac de pièces d\'or', 'une carte marine'], ok: 0 },
    { q: 'Dans quelle prison Edmond est-il enfermé ?', choix: ['le château d\'If', 'la Bastille', 'la tour de Londres', 'le fort de Joux'], ok: 0 }
  ],
  carte: { nom: 'Alexandre Dumas', dates: '1802-1870', fait: 'Avec l\'argent de ses succès, il fit construire près de Paris un château qu\'il baptisa Monte-Cristo, comme son roman.' }
});
