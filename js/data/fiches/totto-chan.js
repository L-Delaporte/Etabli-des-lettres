/** Fiche complète : Totto-chan, la petite fille à la fenêtre (Tetsuko Kuroyanagi). */
LettresBank.fiche('totto-chan', {
  auteur: [
    'Tetsuko Kuroyanagi naît en 1933 à Tokyo, au Japon. Son père est violoniste. Petite fille, elle est si curieuse et si remuante que sa première école ne veut plus d\'elle.',
    'Sa mère lui trouve alors une école pas comme les autres, Tomoe, fondée par un directeur qui croit en chaque enfant : Sōsaku Kobayashi. C\'est cette école, et cet homme, que le livre raconte.',
    'Devenue adulte, Tetsuko Kuroyanagi est actrice, puis présentatrice de télévision, l\'une des plus célèbres du Japon. En 1981, elle publie ses souvenirs d\'enfance pour faire connaître les idées de son ancien directeur.',
    'Le livre devient l\'un des plus grands succès de librairie de l\'histoire du Japon, et il est traduit dans de nombreuses langues. Depuis 1984, l\'autrice est aussi ambassadrice de l\'UNICEF et voyage pour rencontrer des enfants du monde entier.'
  ],
  avant: {
    resume: 'Totto-chan est en première année d\'école, et elle vient d\'être renvoyée : elle passe trop de temps à la fenêtre et pose trop de questions. Sa maman l\'emmène dans une nouvelle école, où les classes sont installées dans de vieux wagons de train.',
    conseils: [
      'Les chapitres sont très courts : chacun raconte un souvenir. Tu peux en lire deux ou trois par soir.',
      'Tout est vrai : c\'est l\'autrice qui raconte sa propre enfance, dans le Japon des années 1940.',
      'Compare l\'école de Tomoe avec la tienne : qu\'est-ce qui te plairait, qu\'est-ce qui te surprendrait ?',
      'Garde la postface pour la fin : l\'autrice, adulte, y parle de l\'école et de ses souvenirs.'
    ],
    personnages: [
      { nom: 'Totto-chan', alias: 'Tetsuko, l\'autrice quand elle était petite', role: 'Une petite fille curieuse de tout, pleine d\'idées et incapable de rester tranquille.', emoji: '👧' },
      { nom: 'Maman', alias: 'la mère de Totto-chan', role: 'Patiente et pleine de confiance, elle cherche une école où sa fille sera heureuse.', emoji: '👩' },
      { nom: 'M. Kobayashi', alias: 'Sōsaku Kobayashi, le directeur de Tomoe', role: 'Un directeur qui écoute vraiment les enfants et invente une école à leur mesure.', emoji: '🚃' },
      { nom: 'Rocky', alias: 'le chien de Totto-chan', role: 'Un grand berger allemand, le compagnon de jeux de Totto-chan.', emoji: '🐕' },
      { nom: 'Papa', alias: 'le père de Totto-chan', role: 'Un violoniste d\'orchestre, que sa fille admire.', emoji: '🎻' }
    ],
    glossaire: [
      { mot: '-chan', def: 'petit mot que les Japonais ajoutent au prénom d\'un enfant ou d\'un proche, pour montrer leur affection' },
      { mot: 'Tomoe Gakuen', def: 'nom de l\'école de Totto-chan ; « gakuen » veut dire « école » en japonais' },
      { mot: 'eurythmie', def: 'méthode qui fait apprendre la musique en bougeant tout son corps au rythme des sons' },
      { mot: 'bentō', def: 'repas japonais préparé dans une boîte, qu\'on emporte à l\'école ou au travail' }
    ]
  },
  pendant: [
    { partie: 'Une nouvelle école', reperes: 'Le renvoi, puis l\'arrivée à Tomoe et la rencontre avec le directeur. Observe comment il accueille Totto-chan : qu\'est-ce qui change pour elle ce jour-là ?' },
    { partie: 'Les journées à Tomoe', reperes: 'Les leçons dans les wagons, les repas, les promenades. Note toutes les idées du directeur pour que les enfants aiment apprendre.' },
    { partie: 'Les grands moments', reperes: 'Fêtes, sorties et surprises au fil des saisons. Observe comment les enfants de Tomoe apprennent à s\'entraider et à accepter les différences de chacun.' },
    { partie: 'Les derniers chapitres', reperes: 'Les années passent et l\'époque devient plus difficile au Japon. Lis ces chapitres en te rappelant que ce sont de vrais souvenirs, puis la postface de l\'autrice.' }
  ],
  apres: {
    questions: [
      'Si tu pouvais emprunter une seule idée de l\'école de Tomoe pour ton école, laquelle choisirais-tu ?',
      'Totto-chan a été renvoyée de sa première école, puis elle s\'épanouit à Tomoe. Qu\'est-ce qui a changé, à ton avis : elle, ou la façon dont on la regarde ?',
      'Te souviens-tu d\'un adulte qui t\'a vraiment écouté ? Qu\'est-ce que cela t\'a fait ?'
    ],
    aime: [
      { id: 'petit-nicolas', pourquoi: 'Encore des souvenirs d\'école racontés par un enfant, avec beaucoup d\'humour.' },
      { id: 'swami', pourquoi: 'Un écolier, ses amis et sa ville, en Inde cette fois : une autre enfance vue de l\'intérieur.' }
    ],
    pasaime: [
      { id: 'harry-potter', pourquoi: 'Pas assez d\'aventure ? Une autre école pas comme les autres, mais magique cette fois.' },
      { id: 'ronya', pourquoi: 'Trop de souvenirs, pas assez d\'histoire ? Une vraie aventure, au cœur d\'une forêt pleine de dangers.' }
    ]
  },
  quiz: [
    { q: 'Que doit contenir le bentō de chaque élève, selon le directeur ?', choix: ['quelque chose de la mer et de la montagne', 'quelque chose de sucré et de salé', 'quelque chose de chaud et de froid', 'quelque chose de rouge et de vert'], ok: 0 },
    { q: 'Comment s\'appelle le directeur de l\'école de Tomoe ?', choix: ['M. Kobayashi', 'M. Tanaka', 'M. Watanabe', 'M. Sato'], ok: 0 },
    { q: 'Comment s\'appelle le chien de Totto-chan ?', choix: ['Rocky', 'Toto', 'Kachtanka', 'Hachi'], ok: 0 }
  ],
  carte: { nom: 'Tetsuko Kuroyanagi', dates: 'née en 1933', fait: 'Présentatrice vedette de la télévision japonaise, elle est aussi ambassadrice de l\'UNICEF depuis 1984.' }
});
