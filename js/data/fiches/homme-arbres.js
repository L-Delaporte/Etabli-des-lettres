/** Fiche complète : L'Homme qui plantait des arbres (Jean Giono). */
LettresBank.fiche('homme-arbres', {
  auteur: [
    'Jean Giono naît en 1895 à Manosque, en Haute-Provence. Il quitte l\'école jeune pour travailler dans une banque, puis devient écrivain. Presque tous ses livres se passent dans les collines et les montagnes de sa région.',
    'En 1953, un magazine américain lui demande un texte sur le personnage le plus extraordinaire qu\'il ait rencontré. Giono invente alors Elzéard Bouffier, un berger qui plante des arbres.',
    'Le magazine découvre que ce berger n\'a jamais existé et refuse le texte. Giono le donne alors librement, sans demander d\'argent, pour qu\'il soit publié et traduit partout où l\'on voudrait.',
    'Le récit est devenu célèbre dans le monde entier. Un court métrage d\'animation canadien, tiré du texte, a reçu un Oscar. Beaucoup de lecteurs croient encore qu\'Elzéard Bouffier a vraiment vécu.'
  ],
  avant: {
    resume: 'Un jeune homme marche dans une région de haute Provence, aride et presque abandonnée. Il n\'y a plus d\'eau, plus d\'arbres, les villages sont en ruine. Il rencontre un berger silencieux qui l\'accueille chez lui. Le soir, cet homme trie des glands, un par un, avec un soin étonnant.',
    conseils: [
      'Le texte est très court : une petite heure de lecture suffit. Lis-le d\'une traite.',
      'C\'est un récit idéal à lire à voix haute, en famille ou en classe.',
      'Garde en tête les dates que donne le narrateur : elles t\'aident à mesurer le temps qui passe.',
      'Prends le temps d\'imaginer les paysages décrits : ils comptent autant que les personnages.'
    ],
    personnages: [
      { nom: 'Le narrateur', alias: 'c\'est lui qui raconte', role: 'Un jeune homme qui aime marcher dans les montagnes et découvrir des régions sauvages.', emoji: '🥾' },
      { nom: 'Elzéard Bouffier', alias: 'le berger', role: 'Un homme qui vit seul, parle peu et prend grand soin de tout ce qu\'il fait.', emoji: '🌰' },
      { nom: 'Le chien et le troupeau', alias: 'les compagnons du berger', role: 'Le chien est calme et discret comme son maître ; les moutons paissent sur la colline.', emoji: '🐑' }
    ],
    glossaire: [
      { mot: 'gland', def: 'fruit du chêne, qui contient la graine d\'un nouvel arbre' },
      { mot: 'berger', def: 'personne qui garde et conduit un troupeau de moutons' },
      { mot: 'lande', def: 'grande étendue de terre pauvre, où ne poussent que des herbes et des buissons' },
      { mot: 'charbonnier', def: 'autrefois, ouvrier qui fabriquait du charbon de bois dans la forêt' }
    ]
  },
  pendant: [
    { partie: 'La rencontre', reperes: 'Le narrateur traverse une région déserte et rencontre le berger. Observe sa maison, ses gestes, sa façon de trier les glands. Qu\'est-ce qui rend cet homme si différent des habitants des villages voisins ?' },
    { partie: 'Les retours', reperes: 'Le narrateur revient dans la région, des années plus tard. Compare à chaque fois le paysage avec celui du début : la nature, l\'eau, les villages. Note tout ce qui a changé.' }
  ],
  apres: {
    questions: [
      'Elzéard Bouffier agit seul, sans rien attendre en retour. Qu\'est-ce que cela t\'inspire ?',
      'Connais-tu des personnes qui ont changé leur entourage par de petits gestes répétés ?',
      'Après ta lecture, as-tu envie de planter quelque chose ? Que planterais-tu ?'
    ],
    aime: [
      { id: 'enfant-riviere', pourquoi: 'La Provence encore, ses collines et sa rivière, racontées par un enfant qui découvre la nature.' },
      { id: 'plus-grande-fleur', pourquoi: 'Un autre petit récit plein d\'espoir : un garçon prend soin d\'une fleur en train de faner.' }
    ],
    pasaime: [
      { id: 'ile-tresor', pourquoi: 'Trop calme ? Embarque pour une aventure pleine de pirates, de cartes et de rebondissements.' },
      { id: 'robin-hood', pourquoi: 'Envie de forêt, mais avec de l\'action ? Suis la joyeuse bande de Robin des Bois.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le berger ?', choix: ['Elzéard Bouffier', 'Bernard Fayol', 'Joseph Arnaud', 'Pierre Rambaud'], ok: 0 },
    { q: 'Avec quel outil le berger plante-t-il ses glands ?', choix: ['une tringle de fer', 'une pelle', 'une pioche', 'un bâton de buis'], ok: 0 },
    { q: 'Par quoi le berger remplace-t-il ses moutons, qui abîmaient les jeunes arbres ?', choix: ['des ruches', 'des chèvres', 'des poules', 'des vaches'], ok: 0 }
  ],
  carte: { nom: 'Jean Giono', dates: '1895-1970', fait: 'Il a vécu presque toute sa vie à Manosque, en Haute-Provence, le pays où se déroulent la plupart de ses récits.' }
});
