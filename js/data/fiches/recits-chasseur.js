/** Fiche complète : Mémoires d'un chasseur (Ivan Tourgueniev). */
LettresBank.fiche('recits-chasseur', {
  auteur: [
    'Ivan Tourgueniev naît en 1818 à Orel, au cœur de la Russie. Il grandit dans le grand domaine de sa mère, Spasskoïe, entouré de forêts, de champs et de très nombreux paysans serfs, qui appartenaient alors aux propriétaires comme la terre.',
    'Grand marcheur, il parcourt la campagne pendant des journées entières avec son chien. Surtout, il écoute les paysans qu\'il croise. À partir de 1847, il publie ses récits un par un dans la revue Le Contemporain. Le premier s\'appelle « Khor et Kalinytch ».',
    'En 1852, les récits sont réunis en un livre. Les serfs y apparaissent comme des êtres pleins d\'intelligence, de talent et de poésie. Le livre a ému de nombreux lecteurs russes et a nourri le débat sur le servage, qui sera aboli en 1861.',
    'Tourgueniev a vécu une grande partie de sa vie en France, où il était l\'ami de Flaubert, de George Sand et de Zola. Il a beaucoup fait pour faire connaître la littérature russe en Europe.'
  ],
  avant: {
    resume: 'Un propriétaire amoureux du grand air parcourt à pied les forêts, les marais et les prairies de la Russie centrale. En chemin, il s\'arrête dans les fermes et les villages, partage un repas, passe une nuit près d\'un feu. Chaque récit est une rencontre.',
    conseils: [
      'Chaque récit se lit à part. Tu peux commencer par « Le Pré Béjine », puis choisir les autres au gré des titres.',
      'Les paysages sont décrits très lentement : lis ces pages comme on regarde un tableau, sans te presser.',
      'Les noms russes sont parfois longs. Repère surtout le surnom de chaque personnage, c\'est lui qu\'on retient.',
      'Certains récits montrent la vie dure des paysans au temps du servage. N\'hésite pas à en parler avec un adulte.'
    ],
    personnages: [
      { nom: 'Le narrateur', alias: 'le promeneur qui raconte', role: 'Un jeune propriétaire curieux et discret, qui écoute plus qu\'il ne parle.', emoji: '🚶' },
      { nom: 'Ermolaï', alias: 'Iermolaï, son compagnon de route', role: 'Un paysan insouciant et débrouillard, qui connaît tous les chemins et tous les marais.', emoji: '🐕' },
      { nom: 'Khor', alias: 'Khor veut dire « putois », le paysan avisé', role: 'Un vieux paysan sage et pratique, qui a bâti sa ferme au milieu des bois.', emoji: '🏡' },
      { nom: 'Kalinytch', alias: 'Kalinitch, son ami rêveur', role: 'Un homme doux, rêveur et enthousiaste, qui vit tout près de la nature.', emoji: '🌿' },
      { nom: 'Les garçons du pré', alias: 'Fédia, Pavloucha, Ilioucha, Kostia et Vania', role: 'Des enfants de paysans qui passent la nuit dehors, autour d\'un feu.', emoji: '🔥' }
    ],
    glossaire: [
      { mot: 'serf', def: 'paysan qui, en Russie avant 1861, appartenait au propriétaire du domaine et ne pouvait pas partir' },
      { mot: 'moujik', def: 'paysan russe' },
      { mot: 'isba', def: 'maison de paysan russe, construite en rondins de bois' },
      { mot: 'barine', def: 'nom que les paysans donnaient au seigneur, au maître du domaine' },
      { mot: 'domovoï', def: 'dans les croyances russes, petit esprit qui habite chaque maison' }
    ]
  },
  pendant: [
    { partie: 'Khor et Kalinytch', reperes: 'Le premier récit présente deux amis que tout oppose. Compare-les : lequel te ressemble le plus ? Observe comment le narrateur les admire tous les deux.' },
    { partie: 'Le Pré Béjine', reperes: 'Un soir d\'été, le promeneur s\'égare et trouve des garçons qui gardent les chevaux la nuit. Écoute leurs histoires d\'esprits et de lutins, et regarde le ciel changer jusqu\'à l\'aube.' },
    { partie: 'Portraits de village', reperes: 'Lis « Kassian » et « Les Chanteurs » : un petit vieillard qui aime les oiseaux et les herbes, puis un concours de chant. Note comment un talent caché peut bouleverser ceux qui l\'écoutent.' },
    { partie: 'Forêt et steppe', reperes: 'Le dernier texte est un grand poème en prose sur la campagne russe, au fil des saisons et des heures du jour. Lis-le à voix haute.' }
  ],
  apres: {
    questions: [
      'Quel personnage t\'a le plus marqué ? Qu\'avait-il de particulier ?',
      'Le narrateur écoute beaucoup et juge peu. Est-ce une bonne façon de connaître les autres ?',
      'Quel paysage du livre aimerais-tu voir en vrai ? Décris-le avec tes propres mots.'
    ],
    aime: [
      { id: 'walden', pourquoi: 'Un autre grand amoureux de la nature, qui vit seul au bord d\'un étang et observe les saisons.' },
      { id: 'soirees-dikanka', pourquoi: 'Les veillées d\'un village d\'Ukraine, ses légendes et ses personnages hauts en couleur, par Gogol.' }
    ],
    pasaime: [
      { id: 'oblomov', pourquoi: 'Envie d\'un seul long récit ? Un Russe si paresseux qu\'il a du mal à sortir de son lit : très drôle.' },
      { id: 'derborence', pourquoi: 'Trop de récits courts ? Un roman bref et intense dans les montagnes du Valais.' }
    ]
  },
  quiz: [
    { q: 'Dans « Le Pré Béjine », que gardent les garçons pendant la nuit ?', choix: ['des chevaux', 'des moutons', 'des vaches', 'des oies'], ok: 0 },
    { q: 'Que font les garçons autour du feu ?', choix: ['ils se racontent des histoires d\'esprits', 'ils chantent des chansons', 'ils jouent aux cartes', 'ils font cuire du pain'], ok: 0 },
    { q: 'Dans « Les Chanteurs », à quoi assiste le narrateur ?', choix: ['à un concours de chant', 'à une course de chevaux', 'à un bal', 'à une foire'], ok: 0 }
  ],
  carte: { nom: 'Ivan Tourgueniev', dates: '1818-1883', fait: 'Ami de Flaubert et de George Sand, il a longtemps vécu en France et a fait découvrir la littérature russe aux lecteurs européens.' }
});
