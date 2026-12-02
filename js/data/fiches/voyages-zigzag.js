/** Fiche complète : Voyages en zigzag (Rodolphe Töpffer). */
LettresBank.fiche('voyages-zigzag', {
  auteur: [
    'Rodolphe Töpffer naît à Genève en 1799. Son père est un peintre connu, et l\'enfant rêve de devenir peintre à son tour. Mais une maladie des yeux l\'oblige à renoncer. Il se tourne alors vers l\'enseignement.',
    'Il ouvre à Genève une pension, une école où les élèves vivent avec le maître et sa famille. Chaque année, pendant les vacances, il part avec ses pensionnaires faire de longues excursions à pied dans les Alpes. Il raconte ensuite chaque voyage dans un cahier illustré.',
    'Ces récits circulent d\'abord entre les élèves et les familles. En 1844, ils sont réunis en un beau livre, Voyages en zigzag, illustré de nombreux dessins de l\'auteur. Le public découvre avec plaisir ce mélange de paysages, d\'aventures et d\'humour.',
    'Töpffer est aussi connu pour autre chose : il a inventé des « histoires en estampes », des récits en images avec du texte sous chaque dessin. Le grand écrivain allemand Goethe les admirait. On le considère souvent comme l\'un des pères de la bande dessinée.'
  ],
  avant: {
    resume: 'C\'est l\'été à Genève. Un maître de pension, sa femme et une bande d\'élèves chargent leurs sacs et partent à pied vers les montagnes. Au programme : des cols, des lacs, des auberges plus ou moins accueillantes et beaucoup de bonne humeur.',
    conseils: [
      'Chaque excursion forme un récit complet. Tu peux lire les voyages dans le désordre, selon les lieux qui t\'attirent.',
      'Regarde bien les dessins : Töpffer y montre ses élèves, les paysages et les petits incidents de la route.',
      'Garde une carte de la Suisse et de la Savoie à portée de main pour suivre les itinéraires.',
      'L\'auteur raconte souvent avec ironie. Quand il dit qu\'une auberge est excellente, vérifie la suite !'
    ],
    personnages: [
      { nom: 'Monsieur Töpffer', alias: 'le maître de pension, qui raconte', role: 'Organisateur des voyages, bon marcheur et bon dessinateur, il observe sa troupe avec humour.', emoji: '🎒' },
      { nom: 'Madame Töpffer', alias: 'sa femme', role: 'Elle accompagne parfois l\'expédition et veille au bien-être de chacun.', emoji: '🧺' },
      { nom: 'Les pensionnaires', alias: 'les élèves de la pension', role: 'Des garçons gais, affamés et parfois fatigués, qui forment une joyeuse caravane.', emoji: '🥾' },
      { nom: 'Les aubergistes', alias: 'ceux qui accueillent la troupe', role: 'Chaque soir, il faut trouver un toit et un repas. Certains accueils sont mémorables.', emoji: '🏠' }
    ],
    glossaire: [
      { mot: 'pension', def: 'école où les élèves sont logés et nourris chez le maître' },
      { mot: 'col', def: 'passage entre deux sommets, par lequel on franchit une montagne' },
      { mot: 'zigzag', def: 'chemin qui tourne d\'un côté puis de l\'autre ; ici, un voyage qui ne va pas en ligne droite' },
      { mot: 'excursion', def: 'promenade ou voyage de quelques jours pour découvrir une région' },
      { mot: 'estampe', def: 'image imprimée à partir d\'un dessin gravé' }
    ]
  },
  pendant: [
    { partie: 'Un premier voyage en entier', reperes: 'Choisis une excursion et lis-la du départ de Genève jusqu\'au retour. Observe comment la petite troupe s\'organise : qui marche devant, qui traîne, qui porte quoi. Regarde les dessins de l\'auteur.' },
    { partie: 'Les voyages en haute montagne', reperes: 'Les excursions vers les cols et les glaciers. Note les moments où la nature impressionne les voyageurs, et ceux où une petite mésaventure les fait rire.' },
    { partie: 'Les voyages vers l\'Italie', reperes: 'Certaines excursions franchissent les Alpes vers le versant italien. Paysages, langue et cuisine changent : relève les différences que remarque l\'auteur.' }
  ],
  apres: {
    questions: [
      'Aimerais-tu partir ainsi à pied avec ta classe ? Qu\'est-ce qui te plairait, et qu\'est-ce qui te semblerait difficile ?',
      'Töpffer raconte aussi les petits ennuis du voyage. Pourquoi ces moments sont-ils souvent les plus drôles à raconter ?',
      'Si tu tenais le carnet illustré d\'un de tes voyages, quels dessins y mettrais-tu ?'
    ],
    aime: [
      { id: 'voyage-ane', pourquoi: 'Un autre voyage à pied à travers les montagnes, raconté avec humour, avec une ânesse têtue pour compagne.' },
      { id: 'trois-hommes-bateau', pourquoi: 'Trois amis en vacances sur la Tamise : catastrophes, fous rires et paysages anglais.' }
    ],
    pasaime: [
      { id: 'tour-du-monde', pourquoi: 'Trop de flânerie ? Une course autour du monde, chronomètre en main.' },
      { id: 'heidi', pourquoi: 'Envie d\'une histoire suivie ? Les mêmes montagnes, avec une petite fille qui découvre la vie dans les alpages.' }
    ]
  },
  quiz: [
    { q: 'De quelle ville partent les voyageurs ?', choix: ['Genève', 'Lausanne', 'Berne', 'Zurich'], ok: 0 },
    { q: 'Comment la troupe voyage-t-elle le plus souvent ?', choix: ['à pied', 'en train', 'en bateau', 'à cheval'], ok: 0 },
    { q: 'Qui a fait les dessins qui illustrent le livre ?', choix: ['l\'auteur lui-même', 'un des élèves', 'un peintre italien', 'un photographe'], ok: 0 }
  ],
  carte: { nom: 'Rodolphe Töpffer', dates: '1799-1846', fait: 'Avec ses « histoires en estampes », admirées par Goethe, il est considéré comme l\'un des inventeurs de la bande dessinée.' }
});
