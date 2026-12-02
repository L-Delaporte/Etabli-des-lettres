/** Fiche complète : Contes (Charles Perrault). */
LettresBank.fiche('contes-perrault', {
  auteur: [
    'Charles Perrault naît à Paris en 1628, dans une famille aisée. Il travaille pendant de longues années pour Colbert, le grand ministre de Louis XIV, et entre à l\'Académie française en 1671.',
    'Il défend les « Modernes » contre les « Anciens » : pour lui, les auteurs de son temps valent bien ceux de l\'Antiquité. Les vieux contes que racontent les nourrices aux enfants lui semblent dignes d\'être écrits avec soin.',
    'Il publie d\'abord quelques contes en vers, puis, en 1697, Histoires ou contes du temps passé, avec des moralités. Le livre paraît sous le nom de son fils, Pierre Darmancour. Une image au début du livre montre une vieille femme qui conte au coin du feu : d\'où le nom resté célèbre de « Contes de ma mère l\'Oye ».',
    'Le succès est immédiat, et ne s\'est jamais arrêté. Une petite querelle continue pourtant : la pantoufle de Cendrillon est-elle de verre ou de vair, une fourrure ? Perrault a bien écrit « verre ».'
  ],
  avant: {
    resume: 'Un chat qui porte des bottes, une jeune fille qui s\'assoit dans les cendres, une princesse endormie dans un château oublié, un prince très laid mais plein d\'esprit… Chaque conte est court, et chacun se termine par une ou deux morales en vers, pleines d\'humour.',
    conseils: [
      'Chaque conte se lit en dix minutes. Lis-en un par soir, à voix haute si tu peux : ils ont été faits pour être racontés.',
      'Ne saute pas les morales en vers à la fin : elles sont souvent malicieuses, et parfois elles disent le contraire de ce qu\'on attendait.',
      'Certains contes anciens sont sombres. Commence par ceux que l\'on te conseille plus bas.',
      'Choisis le vrai texte de Perrault, avec ses morales en vers, plutôt qu\'une version raccourcie.'
    ],
    personnages: [
      { nom: 'Le Maître chat', alias: 'le Chat botté', role: 'Le seul héritage d\'un fils de meunier. Il réclame un sac et une paire de bottes, et promet des merveilles.', emoji: '🐈' },
      { nom: 'Cendrillon', alias: 'surnommée ainsi car elle s\'assoit dans les cendres', role: 'Une jeune fille douce et patiente, qui fait tout le travail de la maison.', emoji: '👠' },
      { nom: 'La Belle au bois dormant', alias: 'une princesse et ses marraines les fées', role: 'Une princesse qui reçoit à son baptême des dons de plusieurs fées.', emoji: '🌹' },
      { nom: 'Riquet à la houppe', alias: 'un prince à la houppe de cheveux', role: 'Un prince né très laid, mais si intelligent qu\'il charme tous ceux qui l\'écoutent.', emoji: '💡' },
      { nom: 'La fée de la fontaine', alias: 'dans le conte « Les Fées »', role: 'Elle prend l\'apparence d\'une pauvre femme pour voir qui saura être aimable avec elle.', emoji: '⛲' }
    ],
    glossaire: [
      { mot: 'moralité', def: 'leçon de conduite tirée d\'une histoire, ici écrite en vers à la fin de chaque conte' },
      { mot: 'marquis', def: 'titre de noblesse, au-dessous de duc et au-dessus de comte' },
      { mot: 'marraine', def: 'femme qui s\'engage à protéger un enfant lors de son baptême' },
      { mot: 'houppe', def: 'petite touffe de cheveux dressée sur la tête' },
      { mot: 'vair', def: 'fourrure d\'écureuil gris et blanc, très chère au Moyen Âge' }
    ]
  },
  pendant: [
    { partie: 'Des héros malins', reperes: 'Le Maître chat ou le Chat botté, Riquet à la houppe. Deux contes où l\'intelligence vaut plus que la richesse ou la beauté. Observe comment chacun se sert de la parole pour obtenir ce qu\'il veut.' },
    { partie: 'La bonté récompensée', reperes: 'Cendrillon et Les Fées. Deux jeunes filles douces face à des sœurs orgueilleuses. Compare les cadeaux des fées, et lis bien les deux morales de Cendrillon.' },
    { partie: 'Un sommeil de cent ans', reperes: 'La Belle au bois dormant, jusqu\'au réveil du château et au souper en musique : c\'est là que tu peux refermer le livre. Note tous les détails qui montrent que le temps s\'est arrêté.' },
    { partie: 'Pour rire', reperes: 'Les Souhaits ridicules, un petit conte en vers. Un bûcheron reçoit le droit de faire trois vœux. Avant de lire la suite, demande-toi ce que tu aurais choisi.' }
  ],
  apres: {
    questions: [
      'Le Chat botté réussit grâce à la ruse. Est-ce que tu trouves cela juste ? Pourquoi ?',
      'Quelle morale t\'a le plus surpris ? Es-tu d\'accord avec elle ?',
      'Si tu devais écrire un conte « du temps présent », quels personnages et quels objets magiques choisirais-tu ?'
    ],
    aime: [
      { id: 'contes-aulnoy', pourquoi: 'Publiés la même année, dans les mêmes salons parisiens : des contes plus longs, pleins de palais et de métamorphoses.' },
      { id: 'contes-grimm', pourquoi: 'Des contes populaires recueillis en Allemagne plus d\'un siècle plus tard, avec d\'autres princesses et d\'autres enchantements.' }
    ],
    pasaime: [
      { id: 'sorciere-mouffetard', pourquoi: 'Trop ancien ? Des contes d\'aujourd\'hui, drôles et malins, dans les rues de Paris.' },
      { id: 'histoires-comme-ca', pourquoi: 'Envie de rire davantage ? Des histoires farfelues sur l\'origine des animaux.' }
    ]
  },
  quiz: [
    { q: 'Que demande le chat à son maître au début du Chat botté ?', choix: ['un sac et une paire de bottes', 'un chapeau et une épée', 'un manteau et des gants', 'une cape et un bâton'], ok: 0 },
    { q: 'En quoi est la pantoufle de Cendrillon chez Perrault ?', choix: ['en verre', 'en or', 'en soie', 'en argent'], ok: 0 },
    { q: 'Combien de temps dure le sommeil de la Belle au bois dormant ?', choix: ['cent ans', 'sept ans', 'mille ans', 'un an et un jour'], ok: 0 }
  ],
  carte: { nom: 'Charles Perrault', dates: '1628-1703', fait: 'Avant d\'écrire ses contes, il a travaillé pour Colbert, ministre de Louis XIV, et il a été élu à l\'Académie française.' }
});
