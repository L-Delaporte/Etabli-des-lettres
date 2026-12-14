/** Fiche complète : Winnie l'ourson (A. A. Milne). */
LettresBank.fiche('winnie', {
  auteur: [
    'Alan Alexander Milne naît à Londres en 1882. Son père dirige une petite école. Il étudie les mathématiques à l\'université de Cambridge, puis devient journaliste dans un journal humoristique et auteur de pièces de théâtre.',
    'En 1920 naît son fils, Christopher Robin. L\'enfant a des animaux en peluche : un ours, un petit cochon, un vieil âne… Milne a l\'idée de les faire vivre dans des histoires, avec son fils comme héros.',
    'Le nom de l\'ours vient de Winnie, une vraie ourse du zoo de Londres que le petit garçon adorait. La forêt du livre s\'inspire d\'une vraie forêt du sud de l\'Angleterre, près de la maison de campagne de la famille.',
    'Le livre paraît en 1926 et connaît un immense succès. Une suite paraît deux ans plus tard. Winnie l\'ourson a été traduit dans des dizaines de langues, et même en latin.'
  ],
  avant: {
    resume: 'Au cœur de la Forêt des Cent Acres vit un ours qui adore le miel et invente de petites chansons. Il a beaucoup d\'amis : Porcinet, Coco Lapin, Bourriquet, Maître Hibou, et un petit garçon, Christopher Robin. Chaque chapitre raconte une nouvelle aventure.',
    conseils: [
      'Chaque chapitre est une histoire complète : un par soir, c\'est idéal.',
      'Le livre est parfait pour lire à voix haute. Change de voix pour chaque personnage, et chante les chansons de Winnie.',
      'Milne joue beaucoup avec les mots, les majuscules et les mots mal écrits. Ce n\'est pas une erreur : c\'est pour rire.',
      'Choisis une traduction complète du livre de Milne, plutôt qu\'une version raccourcie.'
    ],
    personnages: [
      { nom: 'Winnie l\'ourson', alias: 'Winnie-the-Pooh en anglais', role: 'Un ours gourmand et pas très malin, mais plein de bonne volonté. Il est toujours prêt à aider un ami.', emoji: '🐻' },
      { nom: 'Porcinet', alias: 'Piglet en anglais', role: 'Un tout petit cochon, souvent inquiet, qui trouve pourtant le courage d\'accompagner Winnie.', emoji: '🐷' },
      { nom: 'Coco Lapin', alias: 'Rabbit en anglais', role: 'Un lapin très occupé, qui aime organiser et donner des ordres.', emoji: '🐰' },
      { nom: 'Bourriquet', alias: 'Eeyore en anglais', role: 'Un vieil âne qui voit toujours tout en noir, ce qui le rend très drôle.', emoji: '🫏' },
      { nom: 'Maître Hibou', alias: 'Owl en anglais', role: 'Un hibou qui passe pour très savant dans la forêt.', emoji: '🦉' },
      { nom: 'Christopher Robin', alias: 'Jean-Christophe dans certaines traductions françaises', role: 'Le petit garçon de la forêt, l\'ami de tous. Les animaux viennent souvent lui demander conseil.', emoji: '🧒' }
    ],
    glossaire: [
      { mot: 'acre', def: 'ancienne mesure anglaise de surface, un peu moins d\'un demi-hectare' },
      { mot: 'ruche', def: 'abri où vivent les abeilles et où elles fabriquent le miel' },
      { mot: 'expédition', def: 'voyage organisé pour explorer un endroit lointain ou inconnu' },
      { mot: 'pôle Nord', def: 'point le plus au nord de la Terre, au milieu des glaces' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 3', reperes: 'Winnie cherche du miel, rend visite à un ami et suit des traces mystérieuses. Observe comment il réfléchit : ses idées sont souvent compliquées, et c\'est là tout le plaisir.' },
    { partie: 'Chapitres 4 à 6', reperes: 'Bourriquet a des soucis, et Porcinet fait une rencontre qu\'il redoute. Regarde comment chaque ami essaie d\'aider à sa façon, même maladroitement.' },
    { partie: 'Chapitres 7 à 10', reperes: 'De nouveaux habitants arrivent dans la forêt, une grande expédition se prépare, et la pluie tombe très fort. Note les moments où les amis se serrent les coudes.' }
  ],
  apres: {
    questions: [
      'Winnie n\'est pas le plus malin de la forêt, et pourtant tout le monde l\'aime. Pourquoi, à ton avis ?',
      'Quel personnage te ressemble le plus ? Et lequel aimerais-tu avoir pour ami ?',
      'Si tu inventais une histoire pour ta peluche préférée, que lui arriverait-il ?'
    ],
    aime: [
      { id: 'vent-saules', pourquoi: 'Une autre bande d\'animaux amis, au bord d\'une rivière anglaise, avec beaucoup d\'humour.' },
      { id: 'moumines', pourquoi: 'La même douceur : une famille et ses amis attachants dans une vallée pleine de surprises.' }
    ],
    pasaime: [
      { id: 'fifi-brindacier', pourquoi: 'Trop calme ? Une petite fille très forte, qui vit seule et fait tout ce qui lui plaît.' },
      { id: 'petit-nicolas', pourquoi: 'Envie d\'histoires d\'enfants plutôt que d\'animaux ? Un écolier et sa bande de copains très drôles.' }
    ]
  },
  quiz: [
    { q: 'À quoi Winnie s\'accroche-t-il pour monter jusqu\'au nid des abeilles ?', choix: ['à un ballon', 'à un cerf-volant', 'à une échelle', 'à un hibou'], ok: 0 },
    { q: 'Combien de temps Winnie reste-t-il coincé dans l\'entrée de chez Coco Lapin ?', choix: ['une semaine', 'une heure', 'une nuit', 'un mois'], ok: 0 },
    { q: 'Quel animal est Porcinet ?', choix: ['un petit cochon', 'un lapin', 'un hérisson', 'une souris'], ok: 0 }
  ],
  carte: { nom: 'A. A. Milne', dates: '1882-1956', fait: 'Enfant, il a eu pour professeur, dans l\'école de son père, le futur écrivain H. G. Wells, auteur de La Guerre des mondes.' }
});
