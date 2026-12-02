/** Fiche complète : Fables (Jean de La Fontaine). */
LettresBank.fiche('fables', {
  auteur: [
    'Jean de La Fontaine naît en 1621 à Château-Thierry, en Champagne. Comme son père, il devient maître des Eaux et Forêts : il connaît bien les bois, les champs et les bêtes qui y vivent.',
    'En 1668, il publie un premier recueil de Fables choisies mises en vers, dédié au Dauphin, le fils de Louis XIV, qui n\'a alors que six ans. D\'autres livres suivent jusqu\'en 1694 : douze livres en tout, environ 240 fables.',
    'La Fontaine invente rarement ses histoires. Il les emprunte au Grec Ésope, au poète latin Phèdre ou à des fables venues de l\'Inde. Son talent, c\'est de les raconter en vers vifs et variés, comme de petites pièces de théâtre.',
    'Le succès est immédiat. Il entre à l\'Académie française en 1684, et depuis plus de trois siècles, des générations d\'écoliers apprennent ses fables par cœur.'
  ],
  avant: {
    resume: 'Un corbeau perché sur un arbre, un renard qui a faim, une cigale qui a chanté tout l\'été, un lion et un tout petit rat… Dans chaque fable, des animaux parlent et agissent comme des humains. En quelques vers, une scène se joue, et une leçon apparaît.',
    conseils: [
      'Lis les fables à voix haute : elles sont écrites pour l\'oreille, avec des rimes et des vers de longueurs différentes.',
      'Ne lis pas tout d\'un coup. Une ou deux fables par jour suffisent pour les savourer.',
      'La langue date du XVIIe siècle : aide-toi des notes de ton édition pour les mots anciens.',
      'Cherche la morale : elle est parfois au début, parfois à la fin, et parfois elle n\'est pas écrite du tout.'
    ],
    personnages: [
      { nom: 'Le Renard', alias: 'beau parleur et malin', role: 'Il sait flatter et tromper. Mais trouve-t-il toujours plus malin que lui ?', emoji: '🦊' },
      { nom: 'Le Lion', alias: 'le roi des animaux', role: 'Puissant et fier, il règne sur les bêtes. La Fontaine s\'en sert pour parler des rois et des puissants.', emoji: '🦁' },
      { nom: 'Le Loup', alias: 'l\'affamé', role: 'Toujours à la recherche d\'un repas, il trouve sans cesse de bonnes raisons pour avoir ce qu\'il veut.', emoji: '🐺' },
      { nom: 'La Cigale et la Fourmi', alias: 'la chanteuse et la travailleuse', role: 'Deux voisines qui n\'ont pas du tout la même façon de passer l\'été.', emoji: '🐜' },
      { nom: 'Les humains', alias: 'laboureurs, laitière, savetier…', role: 'Les fables ne parlent pas que des animaux : des gens de tous les métiers y prennent aussi la parole.', emoji: '🧑‍🌾' }
    ],
    glossaire: [
      { mot: 'fable', def: 'court récit, souvent en vers, qui donne une leçon de vie' },
      { mot: 'morale', def: 'la leçon que l\'on tire d\'une histoire' },
      { mot: 'fabuliste', def: 'écrivain qui compose des fables' },
      { mot: 'ramage', def: 'le chant d\'un oiseau' },
      { mot: 'bise', def: 'vent froid et sec qui souffle du nord en hiver' }
    ]
  },
  pendant: [
    { partie: 'Les plus célèbres', reperes: 'La Cigale et la Fourmi, Le Corbeau et le Renard, La Grenouille qui se veut faire aussi grosse que le Bœuf, Le Rat de ville et le Rat des champs. Elles se trouvent toutes dans le premier livre. Repère qui parle, qui écoute, et ce que chacun veut obtenir.' },
    { partie: 'Petits et grands', reperes: 'Le Lion et le Rat, La Colombe et la Fourmi, Le Lièvre et la Tortue. Dans ces fables, un grand et un petit, un fort et un faible se rencontrent. Note ce qui compte vraiment pour chacun des personnages.' },
    { partie: 'Des humains en scène', reperes: 'Le Laboureur et ses Enfants, La Laitière et le Pot au lait, Le Savetier et le Financier. Ici, ce sont des gens ordinaires qui jouent la scène. Imagine-les comme des acteurs sur une petite scène de théâtre.' }
  ],
  apres: {
    questions: [
      'Quelle morale te semble la plus juste aujourd\'hui ? Y en a-t-il une avec laquelle tu n\'es pas d\'accord ?',
      'Pourquoi, selon toi, La Fontaine fait-il parler des animaux plutôt que des humains ?',
      'Quel personnage de fable ressemble à quelqu\'un que tu connais, sans le nommer ?'
    ],
    passage: { texte: 'On a souvent besoin d\'un plus petit que soi.', sens: 'La morale du Lion et du Rat : personne n\'est trop petit pour aider, même le plus puissant peut avoir besoin d\'un plus faible.' },
    aime: [
      { id: 'fables-esope', pourquoi: 'Remonte à la source : beaucoup de fables de La Fontaine viennent de ce conteur grec, en prose et en très peu de mots.' },
      { id: 'fables-krylov', pourquoi: 'Le « La Fontaine russe » : des fables en vers pleines d\'humour, avec parfois les mêmes animaux.' }
    ],
    pasaime: [
      { id: 'roman-renart', pourquoi: 'Les vers t\'ont gêné ? Suis les tours du goupil Renard dans de vraies aventures, souvent adaptées en prose.' },
      { id: 'histoires-comme-ca', pourquoi: 'Trop court, trop sérieux ? Des histoires d\'animaux drôles et fantaisistes, à lire à voix haute.' }
    ]
  },
  quiz: [
    { q: 'Dans « Le Corbeau et le Renard », que tient le corbeau dans son bec ?', choix: ['un fromage', 'un morceau de pain', 'une cerise', 'une noix'], ok: 0 },
    { q: 'Dans « La Cigale et la Fourmi », que fait la cigale pendant tout l\'été ?', choix: ['elle chante', 'elle danse', 'elle dort', 'elle fait des provisions'], ok: 0 },
    { q: 'Contre qui le lièvre fait-il la course ?', choix: ['une tortue', 'un escargot', 'un hérisson', 'une grenouille'], ok: 0 }
  ],
  carte: { nom: 'Jean de La Fontaine', dates: '1621-1695', fait: 'Il a écrit environ 240 fables en vers, réparties en douze livres publiés de 1668 à 1694.' }
});
