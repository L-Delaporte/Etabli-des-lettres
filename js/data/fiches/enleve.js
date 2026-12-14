/** Fiche complète : Enlevé ! (Robert Louis Stevenson). */
LettresBank.fiche('enleve', {
  auteur: [
    'Robert Louis Stevenson naît en 1850 à Édimbourg, en Écosse, dans une famille d\'ingénieurs qui construisent des phares. Enfant souvent malade, il passe de longues journées au lit à écouter les histoires de sa nourrice.',
    'Il étudie pour devenir ingénieur, puis avocat, mais il ne rêve que d\'écrire et de voyager. Il devient célèbre en 1883 avec L\'Île au trésor.',
    'Enlevé ! paraît en 1886, d\'abord en épisodes dans une revue pour la jeunesse, puis en livre. Stevenson y raconte l\'Écosse qu\'il aime, ses landes, ses îles et ses montagnes, quelques années après les grandes révoltes des Highlands.',
    'Alan Breck Stewart, l\'un des héros, a réellement existé. Stevenson s\'est appuyé sur des documents de l\'époque pour l\'imaginer. Quelques années plus tard, il écrit une suite qui reprend l\'histoire de David Balfour.'
  ],
  avant: {
    resume: 'Écosse, 1751. David Balfour, dix-sept ans, quitte son village avec une lettre qui doit le mener chez un oncle qu\'il n\'a jamais vu. Il espère y trouver une place et peut-être un héritage. Mais l\'accueil n\'a rien de celui qu\'il imaginait, et le voilà bientôt à bord d\'un navire, loin de chez lui.',
    conseils: [
      'C\'est David qui raconte, des années plus tard. Il dit franchement ses peurs et ses erreurs, ce qui le rend très attachant.',
      'Garde une carte de l\'Écosse près de toi : le roman suit un vrai trajet, des côtes de l\'ouest jusqu\'aux montagnes et aux landes.',
      'Les personnages parlent parfois à la manière écossaise, et l\'on croise des mots gaéliques. Le sens se comprend toujours grâce au contexte.',
      'Les chapitres sont courts et rythmés. Si une scène d\'action te paraît confuse, passe à la suite : l\'essentiel est l\'amitié entre David et Alan.'
    ],
    personnages: [
      { nom: 'David Balfour', alias: 'c\'est lui qui raconte', role: 'Un jeune homme des Lowlands, sérieux, honnête et un peu naïf, qui part chercher sa place dans le monde.', emoji: '🧑' },
      { nom: 'Ebenezer Balfour', alias: 'l\'oncle de David', role: 'Un vieil homme avare qui vit seul dans une grande maison à moitié construite, et qui se méfie de tout le monde.', emoji: '🏚️' },
      { nom: 'M. Campbell', alias: 'le pasteur du village', role: 'Un homme bon qui conseille David et lui confie la lettre qui le met en route.', emoji: '✉️' },
      { nom: 'Le capitaine Hoseason', alias: 'capitaine du brick le Covenant', role: 'Un marin dur et habile, dont on ne sait pas trop s\'il faut lui faire confiance.', emoji: '⚓' },
      { nom: 'Alan Breck Stewart', alias: 'le montagnard des Highlands', role: 'Un homme fier, brave et très soucieux de son honneur, fidèle à son clan et à son roi en exil.', emoji: '🗡️' }
    ],
    glossaire: [
      { mot: 'Highlands', def: 'les Hautes Terres, région montagneuse du nord et de l\'ouest de l\'Écosse, où vivaient les clans' },
      { mot: 'Lowlands', def: 'les Basses Terres, la région plus plate du sud de l\'Écosse, autour d\'Édimbourg' },
      { mot: 'clan', def: 'grande famille écossaise qui porte le même nom et obéit à un même chef' },
      { mot: 'jacobite', def: 'partisan des rois Stuart chassés du trône, que beaucoup de clans des Highlands voulaient voir revenir' },
      { mot: 'brick', def: 'navire à voiles à deux mâts' },
      { mot: 'lande', def: 'grande étendue sauvage couverte de bruyère, où poussent peu d\'arbres' }
    ]
  },
  pendant: [
    { partie: 'La maison de l\'oncle', reperes: 'David arrive chez son oncle et découvre une maison étrange et un accueil glacial. Observe tout ce qui lui semble bizarre : il aurait peut-être dû écouter ses doutes.' },
    { partie: 'À bord du Covenant', reperes: 'Le voyage en mer et la vie à bord d\'un brick, avec ses marins rudes. Repère la rencontre avec Alan : deux caractères opposés qui vont devoir s\'entendre.' },
    { partie: 'La traversée des Highlands', reperes: 'Le voyage continue à pied, à travers montagnes, landes et lochs. Suis le trajet sur une carte, et regarde comment l\'amitié entre David et Alan est mise à l\'épreuve.' }
  ],
  apres: {
    questions: [
      'David et Alan ne pensent pas la même chose sur bien des sujets. Peut-on être de vrais amis sans être d\'accord sur tout ?',
      'Quel moment du voyage aurais-tu aimé vivre ? Lequel aurais-tu préféré éviter ?',
      'David est honnête, Alan est fier. Quelle qualité admires-tu le plus chez chacun ? Quel défaut aussi ?'
    ],
    aime: [
      { id: 'ile-tresor', pourquoi: 'Le même auteur, un autre jeune héros qui raconte lui-même : une carte, un navire et une chasse au trésor.' },
      { id: 'voyage-ane', pourquoi: 'Stevenson lui-même, à pied dans les Cévennes avec une ânesse têtue : un vrai récit de marche et de paysages.' }
    ],
    pasaime: [
      { id: 'enfants-chemin-fer', pourquoi: 'Trop de fuites et de dangers ? Une aventure plus douce, en famille, au bord d\'une ligne de chemin de fer.' },
      { id: 'tour-du-monde', pourquoi: 'Trop de marche dans la bruyère ? Un voyage à toute vitesse en train, en bateau et même à dos d\'éléphant.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle l\'oncle de David ?', choix: ['Ebenezer', 'Alan', 'Hoseason', 'Archibald'], ok: 0 },
    { q: 'Comment s\'appelle le navire sur lequel David se retrouve ?', choix: ['le Covenant', 'l\'Hispaniola', 'le Nautilus', 'le Pélican'], ok: 0 },
    { q: 'Quel objet Alan donne-t-il à David pour qu\'il se fasse reconnaître de ses amis ?', choix: ['un bouton d\'argent', 'une bague en or', 'une plume d\'aigle', 'une broche de clan'], ok: 0 }
  ],
  carte: { nom: 'Robert Louis Stevenson', dates: '1850-1894', fait: 'Il a passé ses dernières années aux Samoa, dans le Pacifique, où les habitants l\'appelaient « Tusitala », le conteur d\'histoires.' }
});
