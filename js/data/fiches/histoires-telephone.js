/** Fiche complète : Histoires au téléphone (Gianni Rodari). */
LettresBank.fiche('histoires-telephone', {
  auteur: [
    'Gianni Rodari naît en 1920 à Omegna, une petite ville au bord d\'un lac du Piémont, dans le nord de l\'Italie. Il fait des études pour devenir instituteur et enseigne d\'abord dans des écoles de village.',
    'Après la Seconde Guerre mondiale, il devient journaliste. Il écrit pour les journaux des poèmes et des histoires destinés aux enfants, qui ont vite beaucoup de succès.',
    'Histoires au téléphone paraît en 1962. Rodari y rassemble des dizaines de contes très courts, pleins de jeux de mots et d\'idées absurdes. Il aimait aller dans les écoles pour inventer des histoires avec les élèves.',
    'En 1970, il reçoit le prix Hans-Christian-Andersen, la plus haute récompense de la littérature pour la jeunesse. Il a aussi écrit un livre pour apprendre à inventer des histoires, lu par des enseignants du monde entier.'
  ],
  avant: {
    resume: 'M. Bianchi, de Varèse, est représentant de commerce : il passe la semaine à voyager à travers l\'Italie. Chaque soir, il appelle sa petite fille pour lui raconter une histoire. Mais il paie l\'appel de sa poche, alors les histoires doivent être courtes.',
    conseils: [
      'Les histoires font souvent une ou deux pages : lis-en une par soir, comme la fille de M. Bianchi.',
      'Lis-les à voix haute à un plus petit que toi : elles sont faites pour être racontées.',
      'Tu n\'es pas obligé de les lire dans l\'ordre : pioche selon les titres qui t\'intriguent.',
      'Après chaque histoire, essaie d\'en inventer une à ton tour, qui tienne en moins d\'une minute.'
    ],
    personnages: [
      { nom: 'M. Bianchi', alias: 'le papa, représentant de commerce', role: 'Toujours en voyage, il invente chaque soir une histoire pour sa fille, au bout du fil.', emoji: '☎️' },
      { nom: 'Sa fille', alias: 'la petite fille qui attend à Varèse', role: 'Elle ne veut pas s\'endormir sans son histoire du soir.', emoji: '👧' },
      { nom: 'Giovannino Perdigiorno', alias: 'son nom varie selon les traductions', role: 'Un grand voyageur, héros de plusieurs histoires, qui visite des pays tous plus étranges les uns que les autres.', emoji: '🧭' },
      { nom: 'Alice Cascherina', alias: 'son nom varie selon les traductions', role: 'Une petite fille qui tombe partout, et toujours dans des endroits incroyables.', emoji: '🫧' }
    ],
    glossaire: [
      { mot: 'représentant de commerce', def: 'personne qui voyage pour présenter et vendre les produits d\'une entreprise' },
      { mot: 'standardiste', def: 'personne qui reliait autrefois les appels téléphoniques à la main, depuis un grand tableau' },
      { mot: 'Varèse', def: 'ville du nord de l\'Italie, près des lacs et de la Suisse' },
      { mot: 'absurde', def: 'qui va contre la logique et le bon sens, souvent pour faire rire' }
    ]
  },
  pendant: [
    { partie: 'Des villes extraordinaires', reperes: 'Un palais de crème glacée à Bologne, une route en chocolat à Barletta… Repère sur une carte les vraies villes d\'Italie où se passent ces histoires.' },
    { partie: 'Les grands voyageurs', reperes: 'Les histoires de Giovannino Perdigiorno et d\'autres voyageurs, qui visitent des pays aux règles bizarres. Pour chaque pays, demande-toi ce que l\'auteur veut nous faire remarquer sur notre monde.' },
    { partie: 'Les histoires qui jouent', reperes: 'Contes à l\'envers, mots qui se transforment, histoires célèbres mélangées. Repère les règles du jeu inventées par Rodari et essaie de les réutiliser.' }
  ],
  apres: {
    questions: [
      'Quelle histoire aimerais-tu raconter à quelqu\'un ce soir ? Pourquoi celle-là ?',
      'Si tu devais inventer une histoire en une minute, au téléphone, de quoi parlerait-elle ?',
      'Certaines histoires semblent absurdes, mais disent quelque chose de vrai. Laquelle t\'a fait réfléchir ?'
    ],
    aime: [
      { id: 'sorciere-mouffetard', pourquoi: 'Des contes modernes, drôles et pleins de fantaisie, qui se passent dans des rues de Paris.' },
      { id: 'histoires-comme-ca', pourquoi: 'Des histoires inventées pour être racontées à voix haute, avec plein d\'humour et de jeux de mots.' }
    ],
    pasaime: [
      { id: 'pinocchio', pourquoi: 'Trop court ? Une longue aventure italienne, avec un pantin de bois qui n\'en fait qu\'à sa tête.' },
      { id: 'winnie', pourquoi: 'Envie de retrouver les mêmes personnages ? Un ourson et ses amis, d\'une aventure à l\'autre.' }
    ]
  },
  quiz: [
    { q: 'Pourquoi les histoires de M. Bianchi doivent-elles être courtes ?', choix: ['parce que l\'appel coûte cher', 'parce que sa fille s\'endort vite', 'parce qu\'il est fatigué', 'parce que sa batterie est faible'], ok: 0 },
    { q: 'Quel est le métier de M. Bianchi ?', choix: ['représentant de commerce', 'conducteur de train', 'boulanger', 'facteur'], ok: 0 },
    { q: 'De quoi est fait le palais construit à Bologne ?', choix: ['de crème glacée', 'de chocolat', 'de sucre', 'de verre'], ok: 0 }
  ],
  carte: { nom: 'Gianni Rodari', dates: '1920-1980', fait: 'En 1970, il a reçu le prix Hans-Christian-Andersen, la plus haute récompense de la littérature pour la jeunesse.' }
});
