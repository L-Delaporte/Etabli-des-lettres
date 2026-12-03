/** Fiche complète : L'École des Robinsons (Jules Verne). */
LettresBank.fiche('ecole-robinsons', {
  auteur: [
    'En 1882, les histoires de naufragés sur une île déserte sont si nombreuses qu\'elles ont un nom : les robinsonnades. Jules Verne en a déjà écrit une, L\'Île mystérieuse.',
    'Cette fois, il décide de s\'en amuser. Que se passerait-il si un jeune homme riche, qui n\'a jamais rien fait de ses mains, se retrouvait dans la peau de Robinson Crusoé ?',
    'Le roman paraît en 1882, par épisodes, dans le Magasin d\'éducation et de récréation, la revue pour la jeunesse de Hetzel, puis en livre avec des dessins de Léon Benett. La même année, Verne publie aussi Le Rayon vert.',
    'Les titres des chapitres sont déjà des clins d\'œil : « Où il est démontré que tout n\'est pas rose dans le métier de Robinson », par exemple.'
  ],
  avant: {
    resume: 'À San Francisco, Godfrey Morgan, vingt-deux ans, a tout pour être heureux, et il s\'ennuie. Avant d\'épouser Phina, il veut voir le monde. Son oncle, très riche, le fait embarquer sur l\'un de ses navires, avec son professeur de danse pour compagnon. Mais le voyage se termine par un naufrage…',
    conseils: [
      'Lis les titres des chapitres avec attention : Verne s\'y moque des histoires de naufragés et s\'adresse à toi.',
      'Le début se passe en ville. L\'île arrive un peu plus tard : savoure d\'abord les personnages, ils sont très drôles.',
      'Ouvre l\'œil : des détails surprenants apparaissent en chemin. Note-les, tu pourras mener ta petite enquête.',
      'Le livre date de 1882. Plusieurs mots et idées sur les personnes noires y sont racistes : si un passage te choque, parles-en avec un adulte.'
    ],
    personnages: [
      { nom: 'Godfrey Morgan', alias: 'le neveu qui rêve d\'aventures', role: 'Un jeune homme gâté par la vie, qui a lu beaucoup de récits de voyage et n\'est jamais parti.', emoji: '🧳' },
      { nom: 'T. Artelett', alias: 'dit Tartelett, le professeur de danse', role: 'Élégant, craintif et un peu vaniteux, il se passerait bien de ce voyage.', emoji: '🎻' },
      { nom: 'William W. Kolderup', alias: 'l\'oncle de Godfrey', role: 'Un homme d\'affaires immensément riche, qui a élevé Godfrey et Phina.', emoji: '💰' },
      { nom: 'Phina Hollaney', alias: 'la fiancée de Godfrey', role: 'Une jeune fille de seize ans, filleule de l\'oncle Kolderup. Elle accepte d\'attendre le retour du voyageur.', emoji: '🎹' }
    ],
    glossaire: [
      { mot: 'robinsonnade', def: 'histoire de naufragés qui doivent survivre, imitée de Robinson Crusoé' },
      { mot: 'pochette', def: 'ici, tout petit violon que les maîtres de danse glissaient dans leur poche' },
      { mot: 'maintien', def: 'manière de se tenir, de marcher et de saluer avec élégance' },
      { mot: 'séquoia', def: 'arbre géant de Californie, l\'un des plus hauts du monde' }
    ]
  },
  pendant: [
    { partie: 'À San Francisco', reperes: 'Une vente étonnante, un oncle richissime, un neveu qui s\'ennuie. Observe ce que Godfrey sait faire, et surtout ce qu\'il ne sait pas faire.' },
    { partie: 'Le voyage et l\'arrivée sur l\'île', reperes: 'Adieu le confort. Compare les réactions de Godfrey et de Tartelett : qui se plaint, qui cherche des solutions ?' },
    { partie: 'La vie de Robinson', reperes: 'Il faut se loger, manger, s\'occuper. Repère les moments où Verne imite les histoires de naufragés, et ceux où il s\'en amuse.' }
  ],
  apres: {
    questions: [
      'Que sait faire Godfrey à la fin, qu\'il ne savait pas faire au début ? Qu\'est-ce qui l\'a fait changer ?',
      'À quel moment as-tu commencé à trouver l\'île bizarre ? Quels indices avais-tu repérés ?',
      'Si tu devais passer un mois sur une île, quel professeur emmènerais-tu ?'
    ],
    aime: [
      { id: 'robinson-suisse', pourquoi: 'Le livre que Verne admirait tant : toute une famille s\'installe sur une île.' },
      { id: 'perrichon', pourquoi: 'Un autre voyageur très content de lui, dans une pièce de théâtre où l\'on rit beaucoup.' }
    ],
    pasaime: [
      { id: 'ile-mysterieuse', pourquoi: 'Tu voulais une vraie aventure plutôt qu\'une parodie ? Des naufragés très débrouillards t\'attendent.' },
      { id: 'vacances-nicolas', pourquoi: 'Envie de rire sans naufrage ? Nicolas raconte ses vacances, en histoires très courtes.' }
    ]
  },
  quiz: [
    { q: 'Quel est le métier de Tartelett ?', choix: ['professeur de danse', 'cuisinier', 'médecin', 'capitaine'], ok: 0 },
    { q: 'Dans quelle ville l\'histoire commence-t-elle ?', choix: ['San Francisco', 'New York', 'Londres', 'Nantes'], ok: 0 },
    { q: 'Où les deux naufragés installent-ils leur logement ?', choix: ['dans un séquoia géant', 'dans une grotte', 'dans une épave', 'au sommet d\'une falaise'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Il aimait tant Le Robinson suisse qu\'il en a écrit lui-même une suite, Seconde Patrie, publiée en 1900.' }
});
