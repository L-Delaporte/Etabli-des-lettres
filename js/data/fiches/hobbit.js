/** Fiche complète : Le Hobbit (J. R. R. Tolkien). */
LettresBank.fiche('hobbit', {
  auteur: [
    'John Ronald Reuel Tolkien naît en 1892 en Afrique du Sud, puis grandit en Angleterre. Passionné par les langues anciennes et les vieilles légendes du Nord, il devient professeur à l\'université d\'Oxford.',
    'Un jour, en corrigeant des copies d\'examen, il tombe sur une page restée blanche. Il y écrit, presque sans y penser, une phrase sur un hobbit qui vit dans un trou. Il a ensuite voulu savoir qui était ce hobbit.',
    'Il raconte d\'abord l\'histoire à ses enfants. Le livre paraît en 1937, avec des cartes et des illustrations dessinées par Tolkien lui-même.',
    'Avant d\'accepter le manuscrit, l\'éditeur le fait lire à son fils de dix ans, qui le trouve excellent. Le succès est tel qu\'on demande une suite à Tolkien : ce sera Le Seigneur des anneaux.'
  ],
  avant: {
    resume: 'Bilbo Sacquet est un hobbit qui aime le calme, les bons repas et sa maison creusée sous une colline. Un matin, un magicien nommé Gandalf s\'arrête devant sa porte. Le lendemain, treize nains viennent prendre le thé chez lui… et parler d\'un long voyage.',
    conseils: [
      'Le narrateur s\'adresse souvent au lecteur, avec humour, comme quelqu\'un qui raconte une histoire au coin du feu. Laisse-toi porter.',
      'Les chansons des nains et des elfes sont nombreuses : lis-les à voix haute, elles ont du rythme.',
      'Il existe deux traductions françaises complètes : celle de Francis Ledoux (1969) et celle de Daniel Lauzon (2012). Certains noms changent de l\'une à l\'autre, mais les deux se lisent bien.',
      'Garde un œil sur la carte du début du livre : elle montre le chemin vers la montagne.'
    ],
    personnages: [
      { nom: 'Bilbo Sacquet', alias: 'le hobbit ; Bilbo Baggins en anglais', role: 'Un hobbit respectable qui n\'a jamais vécu d\'aventure. Il aime son fauteuil, son jardin et ses goûters.', emoji: '🏡' },
      { nom: 'Gandalf', alias: 'le magicien', role: 'Un vieux magicien connu pour ses feux d\'artifice. Il semble avoir une idée derrière la tête.', emoji: '🧙' },
      { nom: 'Thorin Écu-de-Chêne', alias: 'le chef des nains', role: 'Un nain fier et solennel, qui veut retrouver la montagne de ses ancêtres.', emoji: '👑' },
      { nom: 'Les douze autres nains', alias: 'Balin, Dwalin, Fili, Kili, Bombur et les autres', role: 'Les compagnons de Thorin. Ils arrivent un par un chez Bilbo, et ils ont bon appétit.', emoji: '⛏️' },
      { nom: 'Smaug', alias: 'le dragon de la Montagne Solitaire', role: 'Il s\'est emparé du trésor des nains il y a bien longtemps. Les nains en parlent dès le premier soir.', emoji: '🐉' }
    ],
    glossaire: [
      { mot: 'hobbit', def: 'petit peuple inventé par Tolkien, paisible et ami du confort, qui vit dans des maisons creusées sous terre' },
      { mot: 'cambrioleur', def: 'voleur qui entre en secret dans une maison ; c\'est le rôle qu\'on propose à Bilbo' },
      { mot: 'rune', def: 'lettre d\'un ancien alphabet du Nord, souvent gravée dans la pierre ou le bois' },
      { mot: 'nain', def: 'dans le livre, peuple de mineurs et de forgerons qui aime l\'or et les belles choses' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 3', reperes: 'Tout commence dans la maison de Bilbo. Observe comment il hésite entre son goût du confort et une petite envie d\'aventure. Puis la compagnie se met en route : note les paysages et les premières rencontres.' },
    { partie: 'Chapitres 4 à 8', reperes: 'Montagnes, cavernes et forêts : le voyage devient difficile. Observe Bilbo chapitre après chapitre. Que devient le hobbit qui ne voulait pas partir ?' },
    { partie: 'Chapitres 9 à 19', reperes: 'Le voyage approche de son but. Le récit pose alors de grandes questions : à qui appartient un trésor ? Que vaut l\'amitié ? Garde-les en tête jusqu\'à la dernière page.' }
  ],
  apres: {
    questions: [
      'À la place de Bilbo, aurais-tu suivi les nains, ou serais-tu resté chez toi au coin du feu ?',
      'Bilbo change beaucoup au cours du voyage. À quel moment as-tu senti qu\'il n\'était plus le même ?',
      'Quel personnage aimerais-tu rencontrer, et que lui demanderais-tu ?'
    ],
    aime: [
      { id: 'edda', pourquoi: 'Tolkien aimait ces légendes du Nord : on y trouve des nains, des dragons… et même les noms de Thorin et de Gandalf.' },
      { id: 'narnia', pourquoi: 'Un autre monde merveilleux, écrit par un ami de Tolkien, où des enfants ordinaires deviennent des héros.' }
    ],
    pasaime: [
      { id: 'magicien-oz', pourquoi: 'Trop long ? Un voyage merveilleux plus court, sur une route de briques jaunes, avec des compagnons attachants.' },
      { id: 'ile-tresor', pourquoi: 'Pas assez réaliste pour toi ? Une vraie chasse au trésor, sans magie, entre la mer et une île.' }
    ]
  },
  quiz: [
    { q: 'Dans la forêt, quel nain tombe dans la rivière enchantée et s\'endort ?', choix: ['Bombur', 'Balin', 'Fili', 'Thorin'], ok: 0 },
    { q: 'Comment Gandalf fait-il accepter les nains chez Beorn ?', choix: ['il les fait entrer deux par deux', 'il les déguise en marchands', 'il les présente comme des elfes', 'il les cache dans une charrette'], ok: 0 },
    { q: 'Comment s\'appelle le dragon de la Montagne Solitaire ?', choix: ['Smaug', 'Fafnir', 'Glaurung', 'Thror'], ok: 0 }
  ],
  carte: { nom: 'J. R. R. Tolkien', dates: '1892-1973', fait: 'Professeur à Oxford, il a inventé des langues entières, comme celles des elfes, avant même d\'écrire ses histoires.' }
});
