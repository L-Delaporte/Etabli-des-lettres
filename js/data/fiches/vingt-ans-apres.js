/** Fiche complète : Vingt Ans après (Alexandre Dumas). */
LettresBank.fiche('vingt-ans-apres', {
  auteur: [
    'En 1844, Les Trois Mousquetaires enthousiasment la France. Alexandre Dumas ne laisse pas attendre ses lecteurs : dès janvier 1845, la suite commence dans le même journal, Le Siècle.',
    'Les épisodes paraissent jusqu\'au mois d\'août. Comme pour le premier roman, Dumas travaille avec Auguste Maquet. Ils puisent dans des mémoires du XVIIe siècle et dans des livres d\'histoire.',
    'Dumas a une belle idée : au lieu de garder ses héros toujours jeunes, il les fait vieillir pour de bon. Ils ont pris des habitudes, des regrets et des opinions différentes.',
    'L\'histoire se passe pendant la Fronde, une période où Paris se révolte contre le ministre Mazarin. Un troisième roman, Le Vicomte de Bragelonne, viendra compléter l\'aventure.'
  ],
  avant: {
    resume: 'Louis XIV est encore un enfant. Le cardinal Mazarin gouverne avec la reine, et Paris gronde contre lui. Il lui faut des hommes sûrs. Il charge donc d\'Artagnan de retrouver Athos, Porthos et Aramis, perdus de vue depuis des années. Mais voudront-ils tous servir le cardinal ?',
    conseils: [
      'Lis d\'abord Les Trois Mousquetaires : ce roman en raconte la suite et parle souvent de ce qui s\'est passé avant.',
      'Le livre est très long : plus de quatre-vingt-dix chapitres. Fixe-toi un petit nombre de chapitres par jour.',
      'Les premiers chapitres parlent de politique. Retiens l\'essentiel : beaucoup de gens détestent Mazarin, et la ville est agitée.',
      'Note le camp de chaque personnage sur un marque-page : c\'est la clé de l\'histoire. Quelques passages sont durs, tu peux les survoler.'
    ],
    personnages: [
      { nom: 'D\'Artagnan', alias: 'lieutenant des mousquetaires', role: 'Toujours aussi vif, mais un peu déçu : il est resté lieutenant, et il n\'est pas riche.', emoji: '🤺' },
      { nom: 'Athos', alias: 'le comte de La Fère', role: 'Il vit près de Blois, dans une belle maison, et s\'occupe de l\'éducation du jeune Raoul.', emoji: '🍂' },
      { nom: 'Porthos', alias: 'M. du Vallon', role: 'Très riche et toujours très fort, il s\'ennuie dans son château.', emoji: '💪' },
      { nom: 'Aramis', alias: 'l\'abbé d\'Herblay', role: 'Devenu homme d\'Église, il n\'a pourtant pas perdu le goût des secrets.', emoji: '📿' },
      { nom: 'Le cardinal Mazarin', alias: 'le ministre de la reine', role: 'Venu d\'Italie, rusé et très économe, il a pris la place de Richelieu.', emoji: '🎩' },
      { nom: 'Raoul de Bragelonne', alias: 'le jeune vicomte', role: 'Un garçon de quinze ans, loyal et courageux, élevé par Athos.', emoji: '🐎' }
    ],
    glossaire: [
      { mot: 'Fronde', def: 'révolte de magistrats et de grands seigneurs contre Mazarin, de 1648 à 1653' },
      { mot: 'parlement', def: 'à cette époque, grand tribunal qui enregistre aussi les décisions du roi' },
      { mot: 'régente', def: 'reine qui gouverne en attendant que le roi soit assez grand' },
      { mot: 'abbé', def: 'ici, titre donné à un homme d\'Église' },
      { mot: 'donjon', def: 'tour principale d\'un château fort, qui pouvait servir de prison' }
    ]
  },
  pendant: [
    { partie: 'Les retrouvailles', reperes: 'D\'Artagnan part à la recherche de ses trois amis. Pour chacun, demande-toi ce qui a changé et ce qui est resté pareil depuis leur jeunesse.' },
    { partie: 'Paris en révolte', reperes: 'La ville se soulève contre Mazarin. Observe la foule et la cour. Quels arguments chaque camp met-il en avant ?' },
    { partie: 'L\'Angleterre', reperes: 'Le roman traverse la Manche : là-bas aussi, un pays est divisé. Regarde comment chacun des quatre amis comprend le mot « honneur ».' },
    { partie: 'Le retour en France', reperes: 'Les discussions comptent maintenant autant que les épées. Repère les ruses de d\'Artagnan et les coups de force de Porthos.' }
  ],
  apres: {
    questions: [
      'Peut-on rester ami avec quelqu\'un qui n\'a pas du tout les mêmes idées que soi ? Que répond le roman, et toi ?',
      'Lequel des quatre amis a le mieux vieilli, selon toi ?',
      'Imagine-toi dans vingt ans : qu\'est-ce qui aura changé chez toi, et qu\'est-ce qui restera pareil ?'
    ],
    aime: [
      { id: 'monte-cristo', pourquoi: 'Un autre grand roman de Dumas, avec une prison, des déguisements et des secrets.' },
      { id: 'cyrano', pourquoi: 'Même siècle, même panache : un autre Gascon, aussi adroit avec les mots qu\'avec l\'épée.' }
    ],
    pasaime: [
      { id: 'tulipe-noire', pourquoi: 'Trop long ? Dumas a aussi écrit ce roman beaucoup plus court, autour d\'une fleur.' },
      { id: 'lettre-roi', pourquoi: 'Trop de politique ? Un futur chevalier doit porter une lettre à un roi : la mission est claire.' }
    ]
  },
  quiz: [
    { q: 'Quel métier exerce Planchet, l\'ancien valet de d\'Artagnan, au début du roman ?', choix: ['confiseur', 'aubergiste', 'boulanger', 'cordonnier'], ok: 0 },
    { q: 'Quel titre Porthos rêve-t-il d\'obtenir ?', choix: ['baron', 'cardinal', 'amiral', 'ambassadeur'], ok: 0 },
    { q: 'Où cache-t-on le matériel d\'évasion du duc de Beaufort ?', choix: ['dans un pâté', 'dans un livre', 'dans une guitare', 'dans une botte'], ok: 0 }
  ],
  carte: { nom: 'Alexandre Dumas', dates: '1802-1870', fait: 'En 1853, il a fondé son propre journal. Son nom ? Le Mousquetaire, bien sûr !' }
});
