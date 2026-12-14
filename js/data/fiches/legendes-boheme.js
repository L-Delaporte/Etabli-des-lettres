/** Fiche complète : Les Vieilles Légendes tchèques (Alois Jirásek). */
LettresBank.fiche('legendes-boheme', {
  auteur: [
    'Alois Jirásek naît en 1851 en Bohême, dans une famille de tisserands et de boulangers de la petite ville de Hronov. Il devient professeur d\'histoire et de géographie, d\'abord dans la ville de Litomyšl, puis à Prague.',
    'À son époque, la Bohême fait partie de l\'empire d\'Autriche-Hongrie. Beaucoup de Tchèques veulent faire vivre leur langue et leur histoire. Jirásek écrit de grands romans historiques pour raconter le passé de son peuple.',
    'En 1894, il publie ces Vieilles Légendes tchèques. Il y reprend les récits transmis par les anciennes chroniques et par la tradition orale, et les réécrit dans une langue vivante et claire, pour tous les lecteurs.',
    'Le livre devient une lecture d\'école pour des générations d\'enfants tchèques. Le grand animateur Jiří Trnka en a tiré un célèbre film de marionnettes.'
  ],
  avant: {
    resume: 'Il y a très longtemps, un peuple fatigué d\'errer cherche une terre où s\'installer. Son chef, l\'ancêtre Čech, grimpe au sommet d\'une colline et découvre un pays de forêts, de prairies et de rivières. C\'est le début de l\'histoire de la Bohême.',
    conseils: [
      'Chaque légende peut se lire seule : commence par celles de Čech et de Libuše, au début du livre.',
      'Les noms tchèques ont des accents particuliers : « Libuše » se prononce à peu près « Li-bou-ché ».',
      'Garde une carte de la République tchèque à portée de main : beaucoup de lieux des légendes existent vraiment.',
      'Certaines légendes parlent de luttes anciennes : tu peux les survoler et revenir aux récits merveilleux.'
    ],
    personnages: [
      { nom: 'Čech', alias: 'l\'ancêtre Čech, « praotec Čech »', role: 'Le chef qui conduit son peuple jusqu\'à la terre de Bohême.', emoji: '⛰️' },
      { nom: 'Krok', alias: 'le sage juge', role: 'Un chef respecté pour sa sagesse, père de trois filles très savantes.', emoji: '⚖️' },
      { nom: 'Kazi', alias: 'l\'aînée des filles de Krok', role: 'Elle connaît les plantes et sait soigner les malades.', emoji: '🌿' },
      { nom: 'Teta', alias: 'la deuxième fille de Krok', role: 'Elle connaît les esprits et les anciennes croyances de son peuple.', emoji: '🔥' },
      { nom: 'Libuše', alias: 'Libussa, la plus jeune', role: 'Sage et juste, elle a le don de voir l\'avenir.', emoji: '🔮' }
    ],
    glossaire: [
      { mot: 'Bohême', def: 'région historique qui forme aujourd\'hui l\'ouest de la République tchèque, avec Prague pour capitale' },
      { mot: 'Vyšehrad', def: 'rocher fortifié au bord de la Vltava, à Prague, où la légende place la cour de Libuše' },
      { mot: 'Vltava', def: 'la grande rivière qui traverse la Bohême et Prague' },
      { mot: 'chronique', def: 'livre ancien qui raconte, année après année, les événements d\'un pays' }
    ]
  },
  pendant: [
    { partie: 'L\'arrivée en Bohême', reperes: 'Čech découvre la terre où son peuple va vivre. Observe comment le paysage est décrit : c\'est une promesse de paix et d\'abondance.' },
    { partie: 'Krok et ses filles', reperes: 'Après Čech vient le temps de Krok et de ses trois filles. Note les dons de chacune et la façon dont Libuše rend la justice.' },
    { partie: 'Les légendes suivantes', reperes: 'Le livre continue avec d\'autres héros, des sages, des chevaliers et des lieux mystérieux comme la montagne de Blaník. Choisis les légendes qui t\'attirent et cherche les lieux sur une carte.' }
  ],
  apres: {
    questions: [
      'Libuše voit dans une vision une ville glorieuse. Si tu devais imaginer l\'avenir de ta ville, que verrais-tu ?',
      'Ces légendes ont aidé les Tchèques à se sentir un peuple. À quoi servent, selon toi, les légendes d\'un pays ?',
      'Quelle légende aimerais-tu voir dessinée ou filmée, et comment la montrerais-tu ?'
    ],
    aime: [
      { id: 'contes-nemcova', pourquoi: 'Retour en Bohême avec les contes merveilleux recueillis par la grande conteuse tchèque.' },
      { id: 'roi-arthur', pourquoi: 'D\'autres légendes de rois et de chevaliers, cette fois en Grande-Bretagne.' }
    ],
    pasaime: [
      { id: 'contes-slovaques', pourquoi: 'Trop d\'histoire ? Des contes populaires voisins, plus merveilleux et plus légers.' },
      { id: 'histoires-comme-ca', pourquoi: 'Envie de rire ? Des récits d\'origines inventés avec beaucoup d\'humour.' }
    ]
  },
  quiz: [
    { q: 'Quelle ville Libuše voit-elle dans sa vision ?', choix: ['Prague', 'Vienne', 'Brno', 'Budapest'], ok: 0 },
    { q: 'Que fait Přemysl quand les envoyés de Libuše viennent le chercher ?', choix: ['il laboure son champ', 'il pêche dans la rivière', 'il garde ses moutons', 'il coupe du bois'], ok: 0 },
    { q: 'Combien de filles a le sage Krok ?', choix: ['trois', 'deux', 'quatre', 'sept'], ok: 0 }
  ],
  carte: { nom: 'Alois Jirásek', dates: '1851-1930', fait: 'Professeur d\'histoire, il a écrit de nombreux romans pour faire connaître aux Tchèques le passé de leur pays.' }
});
