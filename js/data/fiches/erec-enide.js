/** Fiche complète : Érec et Énide (Chrétien de Troyes). */
LettresBank.fiche('erec-enide', {
  auteur: [
    'Chrétien de Troyes écrit Érec et Énide vers 1170. C\'est le plus ancien de ses romans qui nous soient parvenus, et l\'un des tout premiers romans consacrés aux chevaliers du roi Arthur.',
    'Il se nomme lui-même au début du livre. En dehors de ses romans, on ne sait presque rien de sa vie : on suppose qu\'il était un clerc, un homme instruit, venu de Troyes en Champagne.',
    'Avant lui, les histoires du roi Arthur étaient surtout racontées par des conteurs, de cour en cour. Chrétien affirme vouloir en faire un récit bien construit. Avec ce roman, il invente une nouvelle façon de raconter la chevalerie.',
    'Le roman a une particularité rare pour l\'époque : il s\'intéresse à la vie d\'un couple marié. Ce que deviennent Érec et Énide après leur mariage compte autant que leur rencontre.'
  ],
  avant: {
    resume: 'C\'est Pâques à la cour du roi Arthur. Le roi part chasser le cerf blanc, selon une vieille coutume. Le jeune Érec reste auprès de la reine. Sur leur chemin, un chevalier inconnu et son nain les offensent. Érec, sans armes, décide de le suivre pour réparer cet affront.',
    conseils: [
      'Ce roman est exigeant : lis une traduction en français moderne, en prose, avec des notes.',
      'Le début ressemble à un conte, avec une chasse, un concours et une rencontre. Laisse-toi porter.',
      'Les descriptions de vêtements, de chevaux et de fêtes sont longues : tu peux les survoler.',
      'Suis Énide autant qu\'Érec : c\'est souvent à travers elle qu\'on comprend ce qui se joue.'
    ],
    personnages: [
      { nom: 'Érec', alias: 'fils du roi Lac, chevalier de la Table ronde', role: 'Jeune, beau et vaillant. Il ne supporte pas qu\'on fasse affront à la reine.', emoji: '🛡️' },
      { nom: 'Énide', alias: 'fille d\'un vavasseur', role: 'Une jeune fille d\'une grande beauté, vivant pauvrement avec ses parents.', emoji: '👸' },
      { nom: 'La reine Guenièvre', alias: 'l\'épouse du roi Arthur', role: 'Elle accompagne la chasse avec Érec à ses côtés.', emoji: '👑' },
      { nom: 'Le roi Arthur', alias: 'le roi de Bretagne', role: 'Il tient à respecter les coutumes de sa cour, même quand elles posent problème.', emoji: '🏰' },
      { nom: 'Gauvain', alias: 'neveu du roi Arthur', role: 'Sage chevalier, il conseille le roi au sujet de la chasse au cerf blanc.', emoji: '⚔️' }
    ],
    glossaire: [
      { mot: 'vavasseur', def: 'petit seigneur au service d\'un seigneur plus puissant, parfois sans fortune' },
      { mot: 'épervier', def: 'oiseau de proie qu\'on dressait pour la chasse' },
      { mot: 'affront', def: 'offense faite à quelqu\'un devant d\'autres, qui touche à son honneur' },
      { mot: 'coutume', def: 'règle ancienne que l\'on respecte parce qu\'on l\'a toujours suivie' },
      { mot: 'tournoi', def: 'grande fête où des chevaliers s\'affrontent pour montrer leur valeur' }
    ]
  },
  pendant: [
    { partie: 'Le cerf blanc et l\'épervier', reperes: 'La chasse du roi d\'un côté, la poursuite d\'Érec de l\'autre. Érec arrive dans une ville en fête et loge chez un vieil homme pauvre. Observe comment les deux récits finissent par se rejoindre.' },
    { partie: 'Les noces', reperes: 'Retour à la cour du roi Arthur, mariage et tournoi. Remarque la place que prend Énide dans cette cour et la manière dont on la regarde.' },
    { partie: 'Sur les routes', reperes: 'Érec et Énide partent seuls à l\'aventure. Le voyage est une épreuve pour le couple. Observe les silences, les choix d\'Énide, et ce que chacun apprend de l\'autre.' }
  ],
  apres: {
    questions: [
      'Qui est, selon toi, le vrai héros de ce roman : Érec, Énide, ou les deux ensemble ?',
      'Ce roman parle de confiance dans un couple. Qu\'est-ce que la confiance, pour toi ?',
      'Les coutumes de la cour te semblent-elles justes ? Lesquelles changerais-tu ?'
    ],
    aime: [
      { id: 'cliges', pourquoi: 'Un autre roman de Chrétien de Troyes, entre la cour d\'Arthur et Constantinople, sur l\'amour et la loyauté.' },
      { id: 'le-cid', pourquoi: 'L\'honneur et l\'amour s\'affrontent encore, dans une tragédie en vers bien plus tardive.' }
    ],
    pasaime: [
      { id: 'capitaine-fracasse', pourquoi: 'Trop de cérémonies ? Un roman de cape et d\'épée, avec une troupe de comédiens sur les routes.' },
      { id: 'orgueil-prejuges', pourquoi: 'Tu préfères les couples en prose moderne ? Deux caractères forts apprennent à se comprendre, avec humour.' }
    ]
  },
  quiz: [
    { q: 'Quel animal le roi Arthur chasse-t-il au début du roman ?', choix: ['un cerf blanc', 'un sanglier noir', 'un ours brun', 'un loup gris'], ok: 0 },
    { q: 'Quel oiseau est le prix du concours de beauté ?', choix: ['un épervier', 'un cygne', 'un paon', 'une colombe'], ok: 0 },
    { q: 'Qui est le père d\'Érec ?', choix: ['le roi Lac', 'le roi Arthur', 'le roi Urien', 'le roi Marc'], ok: 0 }
  ],
  carte: { nom: 'Chrétien de Troyes', dates: 'XIIe siècle', fait: 'Il a fréquenté la cour de Champagne, à Troyes, l\'une des plus brillantes du XIIe siècle, où l\'on aimait les récits de chevalerie.' }
});
