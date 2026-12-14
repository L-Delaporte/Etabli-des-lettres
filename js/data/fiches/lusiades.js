/** Fiche complète : Les Lusiades (Luís de Camões). */
LettresBank.fiche('lusiades', {
  auteur: [
    'Luís de Camões naît vers 1524, sans doute à Lisbonne, dans une famille de petite noblesse. Jeune soldat, il combat en Afrique du Nord, à Ceuta, où il perd un œil.',
    'En 1553, il part pour l\'Inde, comme beaucoup de Portugais de son temps. Il passe de longues années en Asie. On raconte qu\'au cours d\'un naufrage, près de l\'embouchure du fleuve Mékong, il gagna la côte à la nage en tenant son manuscrit hors de l\'eau.',
    'Rentré à Lisbonne en 1570, il publie Les Lusiades en 1572 ; le jeune roi Sébastien lui accorde une petite pension. Le poème chante le voyage de Vasco de Gama, parti en 1497 et arrivé en Inde en 1498, le premier à atteindre l\'Inde par la mer en contournant l\'Afrique, et toute l\'histoire du Portugal.',
    'Le titre veut dire « les descendants de Lusus », un héros légendaire vu comme l\'ancêtre des Portugais. Aujourd\'hui encore, la fête nationale du Portugal, le 10 juin, tombe le jour anniversaire de la mort du poète.'
  ],
  avant: {
    resume: 'Des navires portugais commandés par Vasco de Gama longent la côte de l\'Afrique pour trouver une route maritime vers l\'Inde. Sur l\'Olympe, les dieux se réunissent : faut-il aider ces marins audacieux ou leur barrer la route ?',
    conseils: [
      'Le poème compte dix chants. Lis-en un à la fois. Si les vers te freinent, choisis une traduction en prose.',
      'Le récit commence au milieu du voyage, quand les navires longent déjà l\'Afrique de l\'Est. Le début du trajet sera raconté plus loin.',
      'Garde une carte de l\'Afrique et de l\'océan Indien à côté de toi : presque tous les lieux du poème existent.',
      'Les chants III et IV racontent l\'histoire des rois du Portugal. Tu peux les survoler si les noms te semblent trop nombreux.'
    ],
    personnages: [
      { nom: 'Vasco de Gama', alias: 'le capitaine de la flotte', role: 'Navigateur portugais, prudent et tenace, chargé par son roi d\'ouvrir la route des Indes.', emoji: '⛵' },
      { nom: 'Jupiter', alias: 'le roi des dieux', role: 'Il réunit les dieux de l\'Olympe pour décider du sort des marins portugais.', emoji: '⚡' },
      { nom: 'Vénus', alias: 'la déesse de l\'amour', role: 'Elle aime les Portugais, qui lui rappellent les anciens Romains, et veille sur eux.', emoji: '🌹' },
      { nom: 'Bacchus', alias: 'le dieu qui a conquis l\'Inde dans les légendes', role: 'Jaloux de sa gloire en Orient, il craint que ces navigateurs ne la lui fassent oublier.', emoji: '🌿' },
      { nom: 'Le narrateur', alias: 'le poète lui-même', role: 'Il raconte, mais prend parfois la parole pour s\'adresser au roi ou au lecteur.', emoji: '🪶' }
    ],
    glossaire: [
      { mot: 'chant', def: 'grande partie d\'un long poème, comme un chapitre dans un roman' },
      { mot: 'épopée', def: 'long poème qui raconte les exploits de héros, souvent mêlés aux dieux' },
      { mot: 'Lusitanie', def: 'nom que les Romains donnaient à une région qui correspond en grande partie au Portugal' },
      { mot: 'flotte', def: 'groupe de navires qui naviguent ensemble sous un même commandement' },
      { mot: 'cap', def: 'pointe de terre qui s\'avance dans la mer, souvent dangereuse à contourner' }
    ]
  },
  pendant: [
    { partie: 'Chants I et II', reperes: 'Le conseil des dieux sur l\'Olympe, puis les escales sur la côte de l\'Afrique de l\'Est. Observe comment les dieux agissent en secret pendant que les marins croient décider seuls.' },
    { partie: 'Chants III à V', reperes: 'Vasco de Gama raconte à un roi africain l\'histoire du Portugal, puis son propre voyage depuis Lisbonne. Ne manque pas le passage du cap des Tempêtes, l\'un des moments les plus célèbres du poème.' },
    { partie: 'Chants VI à X', reperes: 'La suite du voyage à travers l\'océan Indien. À la fin de plusieurs chants, le poète prend la parole pour parler de lui et de son pays : repère ces moments, ils disent beaucoup de sa vie.' }
  ],
  apres: {
    questions: [
      'Camões mêle les dieux de l\'Olympe à un voyage qui a vraiment eu lieu. Que t\'apporte ce mélange de légende et d\'histoire ?',
      'Les marins partent sans savoir ce qui les attend. Qu\'est-ce qui, selon toi, leur donnait ce courage ?',
      'Quel voyage, réel ou imaginaire, mériterait aujourd\'hui son épopée ? Qui en seraient les héros ?'
    ],
    aime: [
      { id: 'odyssee', pourquoi: 'Le grand modèle de Camões : un autre voyage en mer, des escales merveilleuses et des dieux qui se disputent le sort d\'un héros.' },
      { id: 'saga-erik', pourquoi: 'D\'autres navigateurs, venus du Nord, qui ont atteint l\'Amérique des siècles avant les grandes découvertes.' }
    ],
    pasaime: [
      { id: 'tour-du-monde', pourquoi: 'Les vers t\'ont freiné ? Un voyage autour du monde en prose, rapide et plein d\'humour.' },
      { id: 'deux-ans-vacances', pourquoi: 'Trop d\'histoire et de rois ? Des jeunes naufragés qui doivent tout organiser seuls sur une île.' }
    ]
  },
  quiz: [
    { q: 'Quelle déesse protège les marins portugais ?', choix: ['Vénus', 'Junon', 'Minerve', 'Diane'], ok: 0 },
    { q: 'Quel dieu cherche à barrer la route aux Portugais ?', choix: ['Bacchus', 'Mars', 'Apollon', 'Vulcain'], ok: 0 },
    { q: 'Combien de chants compte le poème des Lusiades ?', choix: ['dix', 'quatre', 'vingt-quatre', 'douze'], ok: 0 }
  ],
  carte: { nom: 'Luís de Camões', dates: 'vers 1524-1580', fait: 'Soldat et voyageur, il a passé de longues années en Asie. Le 10 juin, jour de sa mort, est devenu la fête nationale du Portugal.' }
});
