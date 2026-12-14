/** Fiche complète : L'Île mystérieuse (Jules Verne). */
LettresBank.fiche('ile-mysterieuse', {
  auteur: [
    'Depuis l\'enfance, Jules Verne adore les histoires de naufragés sur une île déserte, comme Robinson Crusoé ou Le Robinson suisse. Il rêve d\'écrire sa propre histoire d\'île.',
    'Une première version ne plaît pas à son éditeur, Pierre-Jules Hetzel. Verne reprend tout : ses naufragés ne seront pas démunis, car ils auront le savoir. Un ingénieur, son fidèle serviteur, un journaliste, un marin, un jeune garçon : ensemble, ils vont tout reconstruire.',
    'Le roman paraît par épisodes de 1874 à 1875 dans le Magasin d\'éducation et de récréation, la revue pour la jeunesse de Hetzel, puis en trois volumes. C\'est l\'un des plus longs des « Voyages extraordinaires ».',
    'Verne aime expliquer la science par l\'action : faire du feu sans allumettes, fabriquer des briques, du verre ou du fer. Beaucoup de lecteurs ont découvert la chimie et la physique grâce à ce livre.'
  ],
  avant: {
    resume: 'Mars 1865. Cinq naufragés et un chien s\'échappent d\'une ville en guerre à bord d\'un ballon. Une tempête les emporte pendant des jours au-dessus de l\'océan, puis les jette sur une terre inconnue. Ils n\'ont presque rien. Il va falloir tout inventer.',
    conseils: [
      'Le début est très rapide : la chute du ballon et l\'arrivée sur l\'île se lisent d\'une traite.',
      'Les explications scientifiques sont nombreuses. Si une étape te semble longue, survole-la : l\'important est de voir ce que les colons réussissent à fabriquer.',
      'Dessine la carte de l\'île au fil de ta lecture et note les noms que les naufragés donnent aux lieux.',
      'Le roman est long : lis-le partie par partie, et fais une pause entre chacune pour imaginer la suite.'
    ],
    personnages: [
      { nom: 'Cyrus Smith', alias: 'l\'ingénieur, chef du groupe', role: 'Savant, calme et courageux. Il connaît la chimie, la physique et la mécanique, et sait tirer parti de tout.', emoji: '🧑‍🔧' },
      { nom: 'Gédéon Spilett', alias: 'le reporter', role: 'Journaliste intrépide, il note tout dans son carnet. C\'est aussi un excellent tireur.', emoji: '📝' },
      { nom: 'Pencroff', alias: 'le marin', role: 'Un marin débrouillard et plein d\'entrain, qui ne tient pas en place. Il a toujours une idée pour améliorer leur vie.', emoji: '⚓' },
      { nom: 'Harbert', alias: 'le plus jeune, protégé de Pencroff', role: 'Un adolescent passionné d\'histoire naturelle. Il reconnaît les plantes et les animaux de l\'île.', emoji: '🌿' },
      { nom: 'Nab', alias: 'le fidèle compagnon de Cyrus Smith', role: 'Dévoué à l\'ingénieur, il s\'occupe en particulier de la cuisine du groupe.', emoji: '🍳' },
      { nom: 'Top', alias: 'le chien de Cyrus Smith', role: 'Un chien intelligent et courageux, toujours le premier à explorer.', emoji: '🐕' }
    ],
    glossaire: [
      { mot: 'aérostat', def: 'appareil plus léger que l\'air, comme un ballon, qui s\'élève dans le ciel' },
      { mot: 'ingénieur', def: 'personne qui conçoit et construit des machines, des ponts ou des installations grâce aux sciences' },
      { mot: 'colon', def: 'personne qui s\'installe sur une terre nouvelle pour y vivre et la cultiver' },
      { mot: 'silex', def: 'pierre très dure qui fait des étincelles quand on la frappe' }
    ]
  },
  pendant: [
    { partie: 'Première partie', reperes: 'La chute du ballon, puis les premiers jours sur l\'île. Les naufragés explorent, s\'abritent et cherchent à faire du feu. Note chaque problème et la solution trouvée par le groupe.' },
    { partie: 'Deuxième partie', reperes: 'La petite colonie s\'organise : outils, maison, cultures, élevage. Observe comment chacun apporte ses talents. Et garde l\'œil ouvert : certains faits restent inexpliqués.' },
    { partie: 'Troisième partie', reperes: 'Les questions s\'accumulent sur l\'île. Avant de lire, fais la liste des mystères rencontrés et écris ton hypothèse : la tienne était-elle la bonne ?' }
  ],
  apres: {
    questions: [
      'Si tu étais naufragé avec ce groupe, quel rôle aimerais-tu jouer ? Quel savoir apporterais-tu ?',
      'Les colons réussissent grâce aux sciences, mais aussi grâce à leur entente. Lequel de ces deux atouts te paraît le plus important ?',
      'Quelle fabrication ou quelle découverte t\'a le plus impressionné ? Pourrais-tu la refaire aujourd\'hui ?'
    ],
    aime: [
      { id: 'deux-ans-vacances', pourquoi: 'Même auteur, encore une île déserte : cette fois, ce sont des enfants qui doivent s\'organiser seuls.' },
      { id: 'kensuke', pourquoi: 'Un garçon échoué sur une île du Pacifique, et une amitié inattendue.' }
    ],
    pasaime: [
      { id: 'micromegas', pourquoi: 'Trop long ? Un conte court et drôle sur un géant venu des étoiles, plein de science aussi.' },
      { id: 'munchhausen', pourquoi: 'Trop sérieux ? Les aventures impossibles d\'un baron qui raconte n\'importe quoi avec aplomb.' }
    ]
  },
  quiz: [
    { q: 'Comment les colons appellent-ils leur demeure creusée dans la falaise ?', choix: ['Granite-House', 'Rock-Castle', 'Stone-Hall', 'Cliff-House'], ok: 0 },
    { q: 'Quel nom les colons donnent-ils à leur île ?', choix: ['l\'île Lincoln', 'l\'île Robinson', 'l\'île Washington', 'l\'île Liberté'], ok: 0 },
    { q: 'Quel est le métier de Cyrus Smith ?', choix: ['ingénieur', 'médecin', 'capitaine de navire', 'journaliste'], ok: 0 }
  ],
  carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Passionné de mer, il a possédé trois bateaux successifs, tous baptisés Saint-Michel.' }
});
