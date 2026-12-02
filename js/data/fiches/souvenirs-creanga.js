/** Fiche complète : Souvenirs d'enfance (Ion Creangă). */
LettresBank.fiche('souvenirs-creanga', {
  auteur: [
    'Ion Creangă naît en 1837 ou en 1839 (les documents ne s\'accordent pas) à Humulești, un village de paysans au pied des montagnes de Moldavie, dans l\'actuelle Roumanie. Ses parents sont des paysans, et sa mère rêve pour lui d\'une vie meilleure.',
    'Elle voudrait en faire un prêtre : il étudie dans plusieurs écoles, puis au séminaire de Iași. Il devient ensuite instituteur et écrit des livres de lecture pour apprendre aux enfants à lire.',
    'À Iași, il se lie d\'amitié avec le grand poète Mihai Eminescu, qui l\'encourage à écrire. Creangă lit ses contes à un cercle d\'écrivains, la société Junimea, qui les publie dans sa revue. Les Souvenirs d\'enfance y paraissent à partir de 1881.',
    'Ses Souvenirs d\'enfance, publiés en plusieurs parties, sont devenus l\'un des livres les plus aimés des Roumains. On admire sa langue savoureuse, pleine de dictons, comme celle des conteurs de village.'
  ],
  avant: {
    resume: 'Un homme se souvient de son enfance à Humulești, en Moldavie, au milieu du XIXe siècle. Le petit Nică, fils de paysans, découvre l\'école du village, les fêtes, la rivière et les mille tentations d\'un garçon qui préfère jouer plutôt qu\'obéir.',
    conseils: [
      'Le livre est court et se lit par épisodes : chaque souvenir forme une petite histoire avec son début et sa fin.',
      'Le narrateur adulte se moque gentiment de l\'enfant qu\'il était : cherche ce sourire derrière chaque bêtise.',
      'Les noms roumains et les dictons peuvent surprendre : une traduction avec des notes t\'aidera.',
      'Lis certains passages à voix haute : Creangă écrit comme on raconte au coin du feu.'
    ],
    personnages: [
      { nom: 'Nică', alias: 'Ion enfant, c\'est lui qui raconte', role: 'Un garçon espiègle et gourmand, toujours prêt à une bêtise, mais qui adore sa mère.', emoji: '👦' },
      { nom: 'Smaranda', alias: 'la mère de Nică', role: 'Une paysanne énergique, croyante, qui veut que son fils aille loin dans les études.', emoji: '👩' },
      { nom: 'Ștefan a Petrei', alias: 'le père de Nică (« Ștefan, fils de Petrea »)', role: 'Un paysan travailleur, moins pressé que sa femme de voir son fils devenir savant.', emoji: '👨‍🌾' },
      { nom: 'Le maître d\'école', alias: 'l\'instituteur du village', role: 'Il fait la classe aux garçons et aux filles de Humulești, dans l\'école près de l\'église.', emoji: '📖' }
    ],
    glossaire: [
      { mot: 'Moldavie', def: 'région du nord-est de la Roumanie, entre les Carpates et le fleuve Prut' },
      { mot: 'séminaire', def: 'école où l\'on forme les futurs prêtres' },
      { mot: 'chapardage', def: 'petit vol sans gravité, comme cueillir des fruits dans le jardin d\'un voisin' },
      { mot: 'huppe', def: 'oiseau au plumage roux qui porte sur la tête une crête de plumes en éventail' }
    ]
  },
  pendant: [
    { partie: 'Partie I', reperes: 'L\'école du village, le maître, les camarades, puis un premier séjour loin de la maison. Remarque comment le narrateur mêle les reproches et la tendresse.' },
    { partie: 'Partie II', reperes: 'Retour à la maison : la mère, les cerises, la rivière Ozana et la huppe du tilleul. Observe la place de la nature dans ces souvenirs : l\'eau, les arbres, les bêtes.' },
    { partie: 'Parties III et IV', reperes: 'Nică poursuit ses études loin de son village. Note ce qui lui manque de chez lui et ce qu\'il découvre de nouveau.' }
  ],
  apres: {
    questions: [
      'Quelle bêtise de Nică t\'a le plus amusé ? En as-tu fait une du même genre ?',
      'Le narrateur adulte regarde son enfance avec tendresse. Quel souvenir de ton enfance aimerais-tu raconter un jour ?',
      'Quelles différences vois-tu entre l\'école de Nică et la tienne ?'
    ],
    aime: [
      { id: 'gloire-pere', pourquoi: 'Des souvenirs d\'enfance pleins de soleil et d\'humour, cette fois dans les collines de Provence.' },
      { id: 'totto-chan', pourquoi: 'Une enfant espiègle et une école pas comme les autres, racontées par celle qui l\'a vécue.' }
    ],
    pasaime: [
      { id: 'petit-nicolas', pourquoi: 'Trop de mots anciens ? Des bêtises d\'écolier racontées dans une langue très simple et très drôle.' },
      { id: 'emile-detectives', pourquoi: 'Envie d\'une vraie intrigue ? Une bande d\'enfants mène l\'enquête dans les rues de Berlin.' }
    ]
  },
  quiz: [
    { q: 'Dans quel village Nică grandit-il ?', choix: ['Humulești', 'Iași', 'Bucarest', 'Brașov'], ok: 0 },
    { q: 'Comment s\'appelle la rivière où Nică aime se baigner ?', choix: ['l\'Ozana', 'le Danube', 'le Prut', 'l\'Olt'], ok: 0 },
    { q: 'Quel oiseau Nică attrape-t-il dans un tilleul ?', choix: ['une huppe', 'une cigogne', 'un corbeau', 'un rossignol'], ok: 0 }
  ],
  carte: { nom: 'Ion Creangă', dates: 'XIXe siècle (mort en 1889)', fait: 'Devenu instituteur, il a écrit des livres de lecture pour les écoliers, avant d\'être reconnu comme l\'un des plus grands conteurs roumains.' }
});
