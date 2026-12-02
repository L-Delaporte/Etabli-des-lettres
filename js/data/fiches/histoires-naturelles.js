/** Fiche complète : Histoires naturelles (Jules Renard). */
LettresBank.fiche('histoires-naturelles', {
  auteur: [
    'Jules Renard naît en 1864 en Mayenne, mais il grandit à Chitry, un village de la Nièvre. Il y revient toute sa vie, observe les bêtes, les champs et les paysans, et finira même par en devenir le maire.',
    'Il devient célèbre en 1894 avec Poil de Carotte, l\'histoire d\'un enfant mal aimé. Deux ans plus tard, en 1896, il publie les Histoires naturelles : de très courts portraits d\'animaux, écrits comme on prend des notes sur le vif.',
    'Renard aime la phrase juste et brève. Il cherche le mot exact, l\'image qui surprend, et n\'hésite pas à réduire un texte à une seule ligne. Il enrichit son recueil au fil des éditions, en ajoutant de nouvelles bêtes.',
    'Le livre a inspiré d\'autres artistes : le peintre Toulouse-Lautrec en a dessiné des illustrations, puis Pierre Bonnard. Le compositeur Maurice Ravel a mis cinq de ces textes en musique, pour voix et piano.'
  ],
  avant: {
    resume: 'Un promeneur se lève tôt et part dans la campagne. Il ne chasse pas avec un fusil, mais avec ses yeux : il « attrape » des images. Poule, escargot, paon, papillon… chaque animal a droit à son petit portrait, tendre, drôle ou malicieux.',
    conseils: [
      'Ne lis pas tout d\'un coup : quelques textes par jour suffisent, comme on picore. Certains ne font qu\'une ligne.',
      'Commence par le premier texte, Le Chasseur d\'images : il explique la façon de regarder de tout le livre.',
      'Après chaque portrait, demande-toi quelle image Renard a choisie et pourquoi elle tombe si juste.',
      'Essaie à ton tour : choisis un animal que tu connais bien et décris-le en une ou deux phrases seulement.'
    ],
    personnages: [
      { nom: 'Le chasseur d\'images', alias: 'le promeneur qui raconte', role: 'Il parcourt les prés et les bois au lever du jour et garde dans ses yeux tout ce qu\'il voit.', emoji: '👀' },
      { nom: 'Les bêtes de la ferme', alias: 'poule, coq, canards, dindon…', role: 'Toute une basse-cour croquée avec humour, avec ses manies et ses airs importants.', emoji: '🐔' },
      { nom: 'Le paon', alias: 'le plus vaniteux de tous', role: 'Il fait la roue et se pavane comme s\'il attendait une grande fête.', emoji: '🦚' },
      { nom: 'Les petites bêtes', alias: 'escargot, fourmis, lézard, papillon…', role: 'Les animaux minuscules du jardin, observés de très près, avec une loupe imaginaire.', emoji: '🐌' }
    ],
    glossaire: [
      { mot: 'basse-cour', def: 'partie de la ferme où l\'on élève les volailles et les lapins' },
      { mot: 'portrait', def: 'description d\'un être qui fait voir son apparence et son caractère' },
      { mot: 'image', def: 'en littérature, comparaison ou rapprochement inattendu qui fait voir une chose autrement' },
      { mot: 'recueil', def: 'livre qui rassemble plusieurs textes courts' }
    ]
  },
  pendant: [
    { partie: 'Le Chasseur d\'images', reperes: 'Le texte d\'ouverture. Note ce que le promeneur emporte chez lui le soir, et comment il compte s\'en servir.' },
    { partie: 'La basse-cour', reperes: 'Les volailles et les animaux de la ferme. Repère les moments où Renard leur prête des sentiments humains : orgueil, colère, coquetterie.' },
    { partie: 'Les petites bêtes', reperes: 'Insectes, escargot, lézard, ver de terre. Ici, les textes sont souvent les plus courts. Cherche la comparaison qui t\'a le plus fait sourire.' },
    { partie: 'Les prés et les bois', reperes: 'Les oiseaux, les grands animaux et les arbres. Le ton devient parfois plus rêveur : remarque quand l\'humour laisse place à la tendresse.' }
  ],
  apres: {
    questions: [
      'Quel portrait as-tu préféré ? Saurais-tu expliquer ce qui le rend si réussi ?',
      'Renard dit beaucoup en très peu de mots. Préfères-tu les textes très courts ou les longues descriptions ? Pourquoi ?',
      'Regardes-tu les animaux autrement après cette lecture ?'
    ],
    passage: { texte: 'Le serpent : Trop long.', sens: 'Le texte entier tient en deux mots. Renard s\'amuse : il refuse de décrire longuement un animal… qui est lui-même trop long. Une leçon de brièveté.' },
    aime: [
      { id: 'maison-claudine', pourquoi: 'Colette regarde elle aussi les chats, les chiens et le jardin de son enfance, avec des mots justes et beaucoup de tendresse.' },
      { id: 'famille-animaux', pourquoi: 'Un garçon passionné de bêtes observe insectes, oiseaux et lézards sur une île grecque, avec beaucoup d\'humour.' }
    ],
    pasaime: [
      { id: 'memoires-ane', pourquoi: 'Trop morcelé ? Ici, un âne raconte toute sa vie dans une vraie histoire suivie.' },
      { id: 'livre-jungle', pourquoi: 'Envie de bêtes plus sauvages ? Un petit d\'homme grandit parmi les loups de la jungle indienne.' }
    ]
  },
  quiz: [
    { q: 'Avec quoi le « chasseur d\'images » attrape-t-il les images ?', choix: ['avec ses yeux', 'avec un filet', 'avec un appareil photo', 'avec un fusil'], ok: 0 },
    { q: 'Combien de mots compte le portrait du serpent, sans son titre ?', choix: ['deux', 'dix', 'cent', 'mille'], ok: 0 },
    { q: 'À quoi Renard compare-t-il le papillon ?', choix: ['un billet doux plié en deux', 'une fleur qui vole', 'un éventail de dame', 'une feuille morte'], ok: 0 }
  ],
  carte: { nom: 'Jules Renard', dates: '1864-1910', fait: 'Il a tenu pendant plus de vingt ans un Journal plein de phrases courtes et piquantes, aujourd\'hui très souvent cité.' }
});
