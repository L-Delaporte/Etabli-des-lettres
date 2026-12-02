/** Fiche complète : Les Aventures de Pinocchio (Carlo Collodi). */
LettresBank.fiche('pinocchio', {
  auteur: [
    'Carlo Lorenzini naît à Florence, en Italie, en 1826. Il prend pour nom de plume Collodi, le nom du village de Toscane d\'où vient sa mère. Journaliste, il fonde des journaux satiriques et s\'engage comme volontaire pour l\'unité de l\'Italie.',
    'Il se tourne vers les enfants assez tard : il traduit en italien les contes de Charles Perrault, puis écrit des livres pour l\'école.',
    'En 1881, il envoie à un journal pour enfants, le Giornale per i bambini, les premiers épisodes de l\'« Histoire d\'un pantin ». Il pensait s\'arrêter vite, mais les jeunes lecteurs réclament la suite. Le livre complet paraît en 1883.',
    'Pinocchio est devenu l\'un des livres italiens les plus traduits au monde. Le roman est plus surprenant que ses adaptations : le pantin y est à la fois insupportable, drôle et touchant.'
  ],
  avant: {
    resume: 'Maître Cerise, un menuisier, trouve un morceau de bois qui pleure et qui rit. Stupéfait, il le donne à son ami Geppetto, qui rêve de se fabriquer un pantin pour gagner sa vie. À peine taillé, le pantin commence déjà à faire des bêtises.',
    conseils: [
      'Les chapitres sont courts et commencent par un petit résumé : parfait pour lire un chapitre par soir.',
      'Oublie le dessin animé : le Pinocchio du livre est plus espiègle, et les surprises sont différentes.',
      'Comme dans les vieux contes, certains épisodes sont un peu sombres, mais l\'humour n\'est jamais loin.',
      'Le livre se lit très bien à voix haute, en famille ou en classe.'
    ],
    personnages: [
      { nom: 'Pinocchio', alias: 'le pantin de bois', role: 'Vif, curieux et désobéissant, il préfère s\'amuser plutôt qu\'aller à l\'école.', emoji: '🪵' },
      { nom: 'Geppetto', alias: 'un vieil homme surnommé Polendina', role: 'Pauvre mais généreux, il taille le pantin et l\'aime aussitôt comme un fils.', emoji: '👴' },
      { nom: 'Maître Cerise', alias: 'le menuisier, de son vrai nom Antonio', role: 'Il découvre le morceau de bois qui parle, et la voix qui en sort lui fait très peur.', emoji: '🍒' },
      { nom: 'Le Grillon-qui-parle', alias: 'un grillon qui vit dans la maison', role: 'Il donne de sages conseils à Pinocchio… qui n\'a aucune envie de les écouter.', emoji: '🦗' }
    ],
    glossaire: [
      { mot: 'pantin', def: 'marionnette de bois aux bras et aux jambes articulés' },
      { mot: 'menuisier', def: 'artisan qui fabrique des meubles et des objets en bois' },
      { mot: 'polenta', def: 'bouillie épaisse de farine de maïs, plat simple d\'Italie du Nord' },
      { mot: 'sou', def: 'pièce de monnaie de très petite valeur' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 15', reperes: 'Les débuts de Pinocchio dans la maison de Geppetto, puis ses premiers pas dans le monde. Compte les bons conseils qu\'il reçoit… et ceux qu\'il suit vraiment !' },
    { partie: 'Chapitres 16 à 36', reperes: 'Les aventures s\'enchaînent, avec de nouveaux personnages et de nouveaux lieux. Observe comment Pinocchio change, petit à petit, au fil de ses erreurs.' }
  ],
  apres: {
    questions: [
      'Pinocchio sait souvent ce qu\'il faudrait faire, mais il fait le contraire. Pourquoi, d\'après toi ?',
      'Quel épisode t\'a le plus surpris, par rapport aux adaptations que tu connaissais ?',
      'Qu\'est-ce qui fait grandir quelqu\'un, selon toi : les conseils, les erreurs ou les rencontres ?'
    ],
    passage: { texte: 'C\'era una volta un pezzo di legno.', sens: 'Le début du roman, en italien : « Il était une fois un morceau de bois. » Collodi s\'amuse : le lecteur attend un roi, comme dans les contes, et c\'est une simple bûche.' },
    aime: [
      { id: 'munchhausen', pourquoi: 'Des aventures impossibles qui s\'enchaînent, racontées par un baron qui ment avec un aplomb incroyable.' },
      { id: 'casse-noisette', pourquoi: 'Un jouet de bois qui prend vie, une nuit de Noël : un conte merveilleux et plein de surprises.' }
    ],
    pasaime: [
      { id: 'petit-nicolas', pourquoi: 'Envie de bêtises plus réalistes ? Un écolier et sa bande, drôles à chaque page.' },
      { id: 'heidi', pourquoi: 'Trop agité ? Un roman calme et lumineux, dans les montagnes suisses.' }
    ]
  },
  quiz: [
    { q: 'Qui fabrique Pinocchio ?', choix: ['Geppetto', 'maître Cerise', 'Mangefeu', 'le Grillon-qui-parle'], ok: 0 },
    { q: 'Que se passe-t-il quand Pinocchio ment ?', choix: ['son nez s\'allonge', 'ses cheveux poussent', 'il devient tout rouge', 'il perd sa voix'], ok: 0 },
    { q: 'Quel animal donne des conseils à Pinocchio dans la maison de Geppetto ?', choix: ['un grillon', 'un chat', 'un merle', 'un renard'], ok: 0 }
  ],
  carte: { nom: 'Carlo Collodi', dates: '1826-1890', fait: 'Son vrai nom était Carlo Lorenzini ; il prit pour nom de plume celui du village toscan de sa mère.' }
});
