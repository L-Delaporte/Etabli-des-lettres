/** Fiche complète : Harry Potter et la Chambre des secrets (J. K. Rowling). */
LettresBank.fiche('hp-chambre-secrets', {
  auteur: [
    'Quand J. K. Rowling écrit ce deuxième tome, elle se retrouve un moment bloquée : plus aucune idée ne vient. Elle a peur que ce livre soit moins bon que le premier.',
    'Elle rend son texte à la date prévue, puis elle le reprend ! Elle passe encore six semaines à le corriger.',
    'Le livre est dédié à Sean Harris, un ami de lycée. Il avait une voiture et l\'emmenait en balade quand elle était adolescente. Dans cette histoire aussi, une voiture joue un rôle… surprenant.',
    'Le roman paraît en 1998 au Royaume-Uni et prend la tête des ventes. Les lecteurs français le découvrent en 1999, traduit par Jean-François Ménard.'
  ],
  avant: {
    resume: 'Harry s\'ennuie chez les Dursley et compte les jours avant la rentrée. Un soir, une drôle de créature l\'attend dans sa chambre. C\'est Dobby, un elfe, venu lui dire de ne surtout pas retourner à Poudlard. Mais pour Harry, pas question de renoncer à son école !',
    conseils: [
      'Commence par Harry Potter à l\'école des sorciers : tu connaîtras déjà les amis, les professeurs et le château.',
      'C\'est une enquête. Note les indices et les détails bizarres dans un carnet, et compare à la fin.',
      'L\'histoire est plus mystérieuse que la première. Si un chapitre t\'impressionne, lis-le en plein jour ou à deux.',
      'Amuse-toi avec les noms : beaucoup cachent un jeu de mots du traducteur.'
    ],
    personnages: [
      { nom: 'Harry Potter', alias: 'élève de deuxième année', role: 'Il a douze ans et une seule envie : retrouver son école et ses amis.', emoji: '🧒' },
      { nom: 'Dobby', alias: 'un elfe de maison', role: 'Il veut protéger Harry, mais ses bonnes idées causent souvent des catastrophes.', emoji: '🍮' },
      { nom: 'Ron Weasley', alias: 'le meilleur ami de Harry', role: 'Fidèle et drôle, il vient d\'une grande famille où l\'on ne s\'ennuie jamais.', emoji: '🚗' },
      { nom: 'Hermione Granger', alias: 'l\'amie qui lit tout', role: 'Quand il y a une question, elle file à la bibliothèque.', emoji: '📚' },
      { nom: 'Ginny Weasley', alias: 'la petite sœur de Ron', role: 'Elle fait sa première rentrée à Poudlard et devient timide devant Harry.', emoji: '🎒' },
      { nom: 'Gilderoy Lockhart', alias: 'le nouveau professeur', role: 'Un auteur célèbre, qui adore surtout parler de lui-même.', emoji: '🪞' }
    ],
    glossaire: [
      { mot: 'elfe de maison', def: 'dans le roman, petite créature magique obligée de servir une famille de sorciers' },
      { mot: 'légende', def: 'très vieux récit qu\'on se transmet, sans savoir s\'il est vrai' },
      { mot: 'héritier', def: 'personne qui reçoit les biens ou la mission de quelqu\'un qui a vécu avant elle' },
      { mot: 'mandragore', def: 'vraie plante dont la racine rappelle un petit bonhomme ; les légendes lui prêtent des pouvoirs' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 6', reperes: 'Des vacances à la rentrée. Compare la maison des Dursley et celle des Weasley : où te sentirais-tu le mieux, et pourquoi ?' },
    { partie: 'Chapitres 7 à 12', reperes: 'Les rumeurs courent dans l\'école. Pour chaque information, demande-toi : qui l\'a vraiment vu, et qui le répète seulement ?' },
    { partie: 'Chapitres 13 à 18', reperes: 'Les indices s\'accumulent. Avant chaque chapitre, dis à voix haute ton hypothèse, puis vérifie si tu la gardes.' }
  ],
  apres: {
    questions: [
      'Une rumeur a-t-elle déjà circulé dans ton école ? Comment savoir si elle était vraie ?',
      'Dobby veut aider, mais il s\'y prend mal. Comment aider quelqu\'un sans décider à sa place ?',
      'Quel indice avais-tu remarqué avant les héros ? Lequel t\'a échappé ?'
    ],
    aime: [
      { id: 'histoire-sans-fin', pourquoi: 'Un garçon ouvre un livre étrange et découvre un monde magique qui a besoin d\'aide.' },
      { id: 'matilda', pourquoi: 'Une autre école pleine de surprises, où une élève passionnée de lecture affronte une terrible directrice.' }
    ],
    pasaime: [
      { id: 'trompette-magique', pourquoi: 'Trop inquiétant ? Un jeune cygne sans voix apprend à jouer de la trompette, dans une histoire toute douce.' },
      { id: 'swami', pourquoi: 'Trop de magie ? La vie d\'un écolier en Inde, avec ses copains, ses devoirs et ses bêtises.' }
    ]
  },
  quiz: [
    { q: 'Où Harry arrive-t-il par erreur, la première fois qu\'il voyage par la poudre de Cheminette ?', choix: ['dans l\'allée des Embrumes', 'au Chaudron Baveur', 'à la banque Gringotts', 'à la gare de King\'s Cross'], ok: 0 },
    { q: 'Comment Harry et Ron vont-ils à Poudlard cette année-là ?', choix: ['en voiture volante', 'en balai', 'en barque', 'à dos de dragon'], ok: 0 },
    { q: 'Quelle matière enseigne Gilderoy Lockhart ?', choix: ['la défense contre les forces du Mal', 'les potions', 'la botanique', 'l\'histoire de la magie'], ok: 0 }
  ],
  carte: { nom: 'J. K. Rowling', dates: 'née en 1965', fait: 'Elle avait déjà rendu La Chambre des secrets à son éditeur quand elle a repris son texte pour l\'améliorer pendant six semaines.' }
});
