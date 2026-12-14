/** Fiche complète : Voyage au centre de la Terre (Jules Verne). */
LettresBank.fiche('centre-terre', {
  auteur: [
    'Jules Verne a trente-six ans quand paraît ce roman, en 1864. C\'est l\'un de ses tout premiers livres, juste après Cinq semaines en ballon, qui l\'a rendu célèbre l\'année précédente.',
    'Son éditeur, Pierre-Jules Hetzel, croit en lui et lui propose d\'écrire des romans d\'aventures qui font aussi découvrir les sciences. Après le ciel avec le ballon, Verne choisit de descendre sous la terre.',
    'À cette époque, les savants se disputent : le centre de la Terre est-il brûlant ou froid ? On découvre aussi des fossiles d\'animaux disparus. Verne se nourrit de ces débats et les fait vivre à ses personnages.',
    'Le dessinateur Édouard Riou illustre le roman. Ses gravures de grottes géantes et de paysages souterrains ont fait rêver des générations de lecteurs.'
  ],
  avant: {
    resume: 'Hambourg, 1863. Le professeur Lidenbrock découvre, glissé dans un vieux livre, un parchemin couvert de lettres mystérieuses. Son neveu Axel l\'aide à le déchiffrer. Le message parle d\'un volcan d\'Islande… et d\'un chemin qui mènerait jusqu\'au centre de la Terre.',
    conseils: [
      'Les premiers chapitres sont une vraie énigme : essaie de deviner avec Axel comment se lit le message codé.',
      'Axel raconte et il a souvent peur, au contraire de son oncle : son regard rend le récit drôle et vivant.',
      'Les discussions savantes sur les roches et la chaleur sont parfois longues. Survole-les si tu veux, l\'aventure reprend vite.',
      'Choisis une édition illustrée par Édouard Riou : ses gravures montrent très bien le monde souterrain.'
    ],
    personnages: [
      { nom: 'Otto Lidenbrock', alias: '« le professeur », l\'oncle d\'Axel', role: 'Savant de Hambourg, spécialiste des roches et des minéraux. Très impatient, colérique, mais passionné.', emoji: '🧑‍🏫' },
      { nom: 'Axel', alias: 'le neveu, c\'est lui qui raconte', role: 'Jeune homme prudent et plutôt casanier, entraîné malgré lui dans le projet fou de son oncle.', emoji: '🧭' },
      { nom: 'Hans', alias: 'le guide islandais', role: 'Chasseur d\'eiders en Islande. Silencieux, calme et d\'une force tranquille.', emoji: '🪨' },
      { nom: 'Graüben', alias: 'la pupille du professeur', role: 'Jeune fille qui vit chez Lidenbrock et qu\'Axel aime. Courageuse, elle l\'encourage à partir.', emoji: '💌' }
    ],
    glossaire: [
      { mot: 'cratère', def: 'ouverture en forme d\'entonnoir au sommet d\'un volcan' },
      { mot: 'minéralogie', def: 'science qui étudie les roches et les minéraux' },
      { mot: 'parchemin', def: 'peau d\'animal préparée sur laquelle on écrivait autrefois' },
      { mot: 'fossile', def: 'reste ou trace d\'un être vivant très ancien conservé dans la pierre' },
      { mot: 'eider', def: 'canard des pays froids dont le duvet très doux sert à faire des édredons' }
    ]
  },
  pendant: [
    { partie: 'Hambourg et le message', reperes: 'Tout commence dans la maison du professeur. Suis le déchiffrage du message et observe le caractère de l\'oncle et du neveu : ils ne se ressemblent pas du tout.' },
    { partie: 'En route vers l\'Islande', reperes: 'Le voyage jusqu\'au volcan. Verne décrit l\'Islande, ses paysages et ses habitants : cherche sur une carte les lieux traversés.' },
    { partie: 'Sous la terre', reperes: 'La descente commence. Note les difficultés qu\'ils rencontrent, et compare le courage d\'Axel, du professeur et de Hans. Que découvrent-ils à chaque étape ?' }
  ],
  apres: {
    questions: [
      'Axel a souvent peur, mais il continue. Est-ce que cela fait de lui quelqu\'un de courageux, selon toi ?',
      'Aujourd\'hui, on sait que personne ne peut descendre au centre de la Terre. Est-ce que cela gâche le plaisir de lire ce roman ?',
      'Quel paysage du livre aimerais-tu voir de tes propres yeux ? Décris-le.'
    ],
    aime: [
      { id: 'terre-lune', pourquoi: 'Même auteur, direction opposée : cette fois, on veut envoyer un obus jusqu\'à la Lune.' },
      { id: 'alice', pourquoi: 'Une autre chute sous terre, vers un monde où rien ne se passe comme prévu.' }
    ],
    pasaime: [
      { id: 'vent-saules', pourquoi: 'Trop de science ? Des aventures paisibles et drôles au bord d\'une rivière anglaise.' },
      { id: 'peter-pan', pourquoi: 'Envie de merveilleux plutôt que d\'explications ? Envole-toi pour le Pays imaginaire.' }
    ]
  },
  quiz: [
    { q: 'Qui a écrit, il y a des siècles, le message codé du parchemin ?', choix: ['un alchimiste islandais', 'un moine de Hambourg', 'un pirate norvégien', 'un roi du Danemark'], ok: 0 },
    { q: 'Par le cratère de quel volcan les voyageurs commencent-ils leur descente ?', choix: ['le Sneffels', 'le Vésuve', 'l\'Hekla', 'le Fuji-Yama'], ok: 0 },
    { q: 'Quel jour de la semaine Hans tient-il à recevoir son salaire ?', choix: ['le samedi', 'le dimanche', 'le lundi', 'le vendredi'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Il est l\'un des écrivains les plus traduits au monde : ses romans se lisent dans des dizaines de langues.' }
});
