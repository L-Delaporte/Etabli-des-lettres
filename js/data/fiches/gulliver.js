/** Fiche complète : Les Voyages de Gulliver (Jonathan Swift). */
LettresBank.fiche('gulliver', {
  auteur: [
    'Jonathan Swift naît à Dublin, en Irlande, en 1667. Il devient pasteur, puis doyen de la cathédrale Saint-Patrick de Dublin. C\'est aussi l\'un des écrivains les plus mordants de son temps.',
    'Avec des amis écrivains, dont le poète Alexander Pope, il aime se moquer des savants prétentieux et des querelles politiques. Gulliver naît de ce goût pour la satire : derrière des pays imaginaires, Swift parle de l\'Angleterre de son époque.',
    'Le livre paraît à Londres en 1726, sans le nom de Swift : il se présente comme le vrai récit d\'un certain Lemuel Gulliver, médecin de marine. Le succès est immédiat, et une traduction française paraît dès l\'année suivante.',
    'Swift s\'amusait des réactions des lecteurs. Dans une lettre, il raconte qu\'un évêque irlandais aurait trouvé le livre plein de mensonges invraisemblables, au point de n\'en croire presque pas un mot !'
  ],
  avant: {
    resume: 'Lemuel Gulliver, médecin de marine anglais, a la passion des voyages. Lors d\'une traversée, son navire fait naufrage. Il nage jusqu\'à une côte inconnue, s\'endort dans l\'herbe… et se réveille attaché au sol par une foule de tout petits hommes.',
    conseils: [
      'Les deux premiers voyages, à Lilliput et chez les géants, sont les plus faciles et les plus célèbres. Commence par eux.',
      'Gulliver raconte tout très sérieusement, avec des mesures et des détails. C\'est là que se cache l\'humour : Swift fait semblant d\'écrire un vrai récit de voyage.',
      'Choisis une traduction intégrale si tu veux tout le livre : beaucoup d\'éditions pour enfants ne gardent que les premiers voyages.',
      'Les noms inventés (Lilliput, Brobdingnag…) sont difficiles à prononcer : amuse-toi à les lire à voix haute.'
    ],
    personnages: [
      { nom: 'Lemuel Gulliver', alias: 'médecin de marine, c\'est lui qui raconte', role: 'Un Anglais curieux et observateur, qui apprend vite la langue des pays où il arrive.', emoji: '🧭' },
      { nom: 'Les Lilliputiens', alias: 'le peuple de Lilliput', role: 'Des hommes et des femmes hauts de moins de six pouces, très fiers de leur pays et de leurs coutumes.', emoji: '🧍' },
      { nom: 'L\'empereur de Lilliput', alias: 'le souverain du pays', role: 'Il règne sur ce petit peuple et se demande quoi faire d\'un visiteur aussi encombrant.', emoji: '👑' }
    ],
    glossaire: [
      { mot: 'naufrage', def: 'accident d\'un navire qui coule ou se brise en mer' },
      { mot: 'pouce', def: 'ancienne mesure de longueur, d\'environ 2,5 cm' },
      { mot: 'satire', def: 'texte qui se moque des défauts d\'une société pour les critiquer' },
      { mot: 'cour', def: 'ensemble des nobles et des conseillers qui vivent auprès d\'un souverain' }
    ]
  },
  pendant: [
    { partie: 'Voyage à Lilliput', reperes: 'Gulliver découvre un peuple minuscule, son empereur et ses querelles, jusqu\'à la façon de casser les œufs ! Amuse-toi des calculs : Swift met tout à l\'échelle. Demande-toi de quoi il se moque derrière ces disputes.' },
    { partie: 'Voyage à Brobdingnag', reperes: 'Cette fois, tout est inversé. Observe comment Gulliver se voit lui-même quand il devient le plus petit, et comment les objets ordinaires se changent en obstacles géants.' },
    { partie: 'Laputa et autres îles', reperes: 'Le voyage le plus décousu : une île volante, des savants aux projets absurdes. Lis-le comme une suite de sketches qui se moquent des gens trop savants pour voir la vie réelle.' },
    { partie: 'Le pays des Houyhnhnms', reperes: 'Un pays étrange où les rôles des animaux et des hommes sont bouleversés. C\'est le voyage le plus sérieux : Swift y pose des questions sur la nature humaine. Prends ton temps.' }
  ],
  apres: {
    questions: [
      'Gulliver est tour à tour un géant et un minuscule. Dans quelle situation aurais-tu préféré être, et pourquoi ?',
      'Swift se moque des humains à travers des peuples imaginaires. Quel défaut de notre monde montrerais-tu si tu inventais ton propre pays ?',
      'Gulliver croit-il toujours ce qu\'il voit ? Te fies-tu à lui comme narrateur ?'
    ],
    aime: [
      { id: 'micromegas', pourquoi: 'Un géant venu d\'une autre planète regarde les humains de très haut : Voltaire admirait Swift.' },
      { id: 'alice', pourquoi: 'Si les changements de taille et les pays absurdes t\'ont plu : Alice grandit, rapetisse et discute avec des créatures folles.' }
    ],
    pasaime: [
      { id: 'trois-hommes-bateau', pourquoi: 'Trop de satire ? Ici, un humour tout simple, au fil d\'une balade en barque sur la Tamise.' },
      { id: 'ile-tresor', pourquoi: 'Envie d\'une vraie aventure sans moquerie ? Une carte, une île et un trésor.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le pays des tout petits hommes ?', choix: ['Lilliput', 'Brobdingnag', 'Laputa', 'Balnibarbi'], ok: 0 },
    { q: 'Combien de chevaux tirent le chariot qui emmène Gulliver à la capitale ?', choix: ['mille cinq cents', 'cinquante', 'deux cents', 'dix mille'], ok: 0 },
    { q: 'Chez les géants, qui apprend à Gulliver la langue du pays ?', choix: ['la fille du fermier', 'la reine', 'le cuisinier du roi', 'un vieux savant'], ok: 0 }
  ],
  carte: { nom: 'Jonathan Swift', dates: '1667-1745', fait: 'Son livre a donné un mot à la langue française : « lilliputien », qui veut dire « tout petit ».' }
});
