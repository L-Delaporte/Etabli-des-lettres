/** Fiche complète : Contes anciens du peuple estonien (Friedrich Reinhold Kreutzwald). */
LettresBank.fiche('contes-estoniens', {
  auteur: [
    'Friedrich Reinhold Kreutzwald naît en 1803 en Estonie, dans une famille de paysans au service d\'un grand domaine. À cette époque, les savants et les seigneurs du pays parlent allemand, et l\'estonien est la langue des campagnes.',
    'Il devient médecin et s\'installe dans la petite ville de Võru, au sud du pays, où il soigne les habitants pendant des dizaines d\'années. Dans son temps libre, il recueille des chants, des légendes et des contes en estonien.',
    'Inspiré par le Kalevala finlandais, il compose le Kalevipoeg, « le fils de Kalev », qui devient l\'épopée nationale de l\'Estonie. Puis, en 1866, il publie ce recueil de contes populaires, qu\'il réécrit dans une langue vivante et soignée.',
    'Pour Kreutzwald, ces contes prouvaient que le peuple estonien avait sa propre mémoire et sa propre littérature. Ils sont devenus des classiques que les enfants d\'Estonie lisent encore.'
  ],
  avant: {
    resume: 'Au bord de la mer Baltique, entre forêts profondes, lacs et marais, vivent des paysans, des orphelins et des bergers. Mais la forêt a ses esprits, les eaux ont leurs fées, et des géants ne sont jamais bien loin. Ceux qui ont bon cœur y trouvent parfois une aide inattendue.',
    conseils: [
      'Les contes sont indépendants : lis-les dans l\'ordre que tu veux, un ou deux par soirée.',
      'Certains contes sont assez longs. Fais une pause au milieu et essaie de deviner la suite.',
      'Les noms estoniens peuvent sembler difficiles : lis-les une fois à voix haute, puis n\'y pense plus.',
      'Remarque la place de la nature : forêts, eaux et saisons sont presque des personnages.'
    ],
    personnages: [
      { nom: 'L\'orphelin', alias: 'l\'enfant sans parents', role: 'Seul au monde, il n\'a que son courage et sa bonté pour se tirer d\'affaire.', emoji: '🧒' },
      { nom: 'Les esprits de la forêt', alias: 'les habitants cachés des bois', role: 'Ils voient tout ce qui se passe sous les arbres et n\'aident pas n\'importe qui.', emoji: '🌲' },
      { nom: 'La fée des eaux', alias: 'la dame des lacs et de la mer', role: 'Elle vit sous l\'eau, belle et mystérieuse. Mieux vaut la respecter.', emoji: '🌊' },
      { nom: 'Le géant', alias: 'le colosse des vieux récits', role: 'Énorme et puissant, il n\'est pas toujours aussi malin qu\'il est fort.', emoji: '🗿' }
    ],
    glossaire: [
      { mot: 'Baltique', def: 'mer du nord de l\'Europe, bordée par l\'Estonie, la Finlande, la Suède et d\'autres pays' },
      { mot: 'épopée', def: 'long poème qui raconte les exploits de héros légendaires et l\'histoire d\'un peuple' },
      { mot: 'marais', def: 'terrain bas et humide, couvert d\'eau peu profonde, de mousses et de roseaux' },
      { mot: 'conte populaire', def: 'histoire transmise de bouche à oreille par les gens du peuple, avant d\'être écrite' }
    ]
  },
  pendant: [
    { partie: 'Orphelins et esprits', reperes: 'Commence par les contes où un enfant seul trouve de l\'aide dans la forêt. Observe ce qui lui vaut cette aide : sa politesse, sa générosité, son travail ?' },
    { partie: 'Fées des eaux', reperes: 'Lis ensuite les contes où la mer et les lacs cachent un monde merveilleux. Note comment les humains entrent en contact avec ce monde, et les règles qu\'ils doivent respecter.' },
    { partie: 'Géants et malins', reperes: 'Termine par les contes de géants. Compare la force et la ruse : qui l\'emporte, et comment ? Cherche les ressemblances avec des contes d\'autres pays que tu connais.' }
  ],
  apres: {
    questions: [
      'Dans ces contes, la nature récompense ceux qui la respectent. Que penses-tu de cette idée aujourd\'hui ?',
      'Quel personnage t\'a semblé le plus courageux ? Aurais-tu agi comme lui ?',
      'As-tu trouvé des ressemblances avec des contes de France ou d\'ailleurs ? Lesquelles t\'ont surpris ?'
    ],
    aime: [
      { id: 'kalevala', pourquoi: 'Pour plus tard, l\'épopée finlandaise qui a inspiré Kreutzwald : chants magiques, forgerons et héros du Nord.' },
      { id: 'contes-norvegiens', pourquoi: 'D\'autres contes du Nord, avec des trolls, des forêts sombres et des héros modestes mais rusés.' }
    ],
    pasaime: [
      { id: 'heidi', pourquoi: 'Trop de magie ? Une histoire sans magie, de montagne, de grand air et d\'amitié.' },
      { id: 'nils', pourquoi: 'Envie d\'une seule grande aventure ? Un garçon traverse la Suède sur le dos d\'une oie.' }
    ]
  },
  quiz: [
    { q: 'Au bord de quelle mer se trouve l\'Estonie ?', choix: ['la mer Baltique', 'la mer Noire', 'la Méditerranée', 'la mer du Nord'], ok: 0 },
    { q: 'Quel métier exerçait Kreutzwald ?', choix: ['médecin', 'pêcheur', 'soldat', 'boulanger'], ok: 0 },
    { q: 'Qui vit sous l\'eau dans ces contes ?', choix: ['les fées des eaux', 'les géants', 'les esprits de la forêt', 'les orphelins'], ok: 0 }
  ],
  carte: { nom: 'Friedrich Reinhold Kreutzwald', dates: '1803-1882', fait: 'Médecin de campagne, il a écrit le Kalevipoeg, l\'épopée nationale estonienne, et sauvé de l\'oubli de nombreux contes de son peuple.' }
});
