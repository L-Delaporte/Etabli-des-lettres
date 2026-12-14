/** Fiche complète : Fables (Jean-Pierre Claris de Florian). */
LettresBank.fiche('fables-florian', {
  auteur: [
    'Jean-Pierre Claris de Florian naît en 1755 dans le Gard, au château de Florian. Enfant, il rend visite à Voltaire, parent de sa famille par alliance, qui le surnomme affectueusement « Florianet ».',
    'Jeune homme, il entre au service du duc de Penthièvre, un grand seigneur connu pour sa bonté. Il écrit des romans, des comédies et des chansons, et il est élu à l\'Académie française en 1788.',
    'Ses Fables paraissent en 1792, en cinq livres. Il admire La Fontaine et sait qu\'on va le comparer à lui : il emprunte quelques sujets à d\'autres fabulistes, en invente beaucoup, et choisit un ton plus tendre, parfois mélancolique.',
    'Ses fables ont été apprises dans les écoles pendant des générations. Certains de ses vers sont devenus des proverbes que l\'on cite encore, souvent sans savoir qu\'ils viennent de lui.'
  ],
  avant: {
    resume: 'Un grillon regarde passer un papillon et rêve d\'être aussi admiré. Un singe veut montrer un spectacle de lanterne magique à ses amis. Un aveugle rencontre un paralysé. Des fables courtes, en vers, où les animaux et les humains apprennent à vivre ensemble.',
    conseils: [
      'Les fables sont courtes : lis-en trois ou quatre par jour, et prends le temps de relire celle qui t\'a plu.',
      'Ce sont des vers : lis-les à voix haute pour entendre les rimes et le rythme.',
      'Avant la morale, essaie de deviner la leçon toi-même. Florian aime surprendre.',
      'Compare une fable de Florian à une fable de La Fontaine : lequel des deux te fait le plus sourire ?'
    ],
    personnages: [
      { nom: 'Le grillon', alias: 'le petit chanteur de l\'herbe', role: 'Il vit caché dans l\'herbe d\'une prairie et se trouve bien modeste à côté des insectes brillants.', emoji: '🦗' },
      { nom: 'Le singe', alias: 'le montreur de lanterne magique', role: 'Il a vu son maître faire un spectacle d\'images et veut à son tour épater les autres animaux.', emoji: '🐒' },
      { nom: 'L\'aveugle', alias: 'il ne voit pas, mais il marche', role: 'Il ne voit pas son chemin. Il lui faudrait des yeux pour le guider.', emoji: '🦯' },
      { nom: 'Le paralytique', alias: 'il voit, mais ne peut pas marcher', role: 'Il ne peut pas bouger de sa place. Que peut-il apporter à quelqu\'un d\'autre ?', emoji: '👀' },
      { nom: 'Le lapin', alias: 'l\'ami fidèle', role: 'Un lapin qui a une amie bien différente de lui : une sarcelle, un oiseau d\'eau.', emoji: '🐇' }
    ],
    glossaire: [
      { mot: 'lanterne magique', def: 'ancien appareil qui projetait sur un mur des images peintes sur verre, grâce à une lampe' },
      { mot: 'sarcelle', def: 'petit canard sauvage qui vit près des étangs' },
      { mot: 'paralytique', def: 'personne qui ne peut plus bouger une partie de son corps, souvent les jambes' },
      { mot: 'fabuliste', def: 'écrivain qui compose des fables' }
    ]
  },
  pendant: [
    { partie: 'Les petits et les modestes', reperes: 'Commence par Le Grillon. Observe ce que le grillon envie, et ce qu\'il pense de sa propre vie. Florian aime les êtres discrets : cherche d\'autres fables où le plus petit a quelque chose à nous apprendre.' },
    { partie: 'S\'entraider', reperes: 'Lis L\'Aveugle et le Paralytique, puis Le Lapin et la Sarcelle. Deux histoires d\'amitié et d\'entraide : qu\'apporte chacun à l\'autre ? Note ce qui rend ces duos si forts.' },
    { partie: 'Les vaniteux et les distraits', reperes: 'Termine par Le Singe qui montre la lanterne magique et Le Vacher et le Garde-chasse. Ici, l\'humour domine : repère le moment où quelqu\'un se croit capable de tout.' }
  ],
  apres: {
    questions: [
      'Le grillon préfère vivre caché. Toi, aimerais-tu mieux être admiré de tous ou vivre tranquille ?',
      'Quelle fable de Florian t\'a le plus touché ? Est-ce l\'histoire, les personnages ou la morale ?',
      'Florian invente souvent des duos très différents. Invente à ton tour deux personnages qui ont besoin l\'un de l\'autre.'
    ],
    passage: { texte: 'Pour vivre heureux vivons caché.', sens: 'Le dernier vers du Grillon, devenu proverbe : le bonheur se trouve plus sûrement dans une vie simple et discrète que dans la gloire.' },
    aime: [
      { id: 'fables', pourquoi: 'Le grand modèle de Florian : La Fontaine et ses animaux pleins d\'esprit, en vers.' },
      { id: 'fables-krylov', pourquoi: 'Le grand fabuliste russe, avec un humour malicieux et des morales bien senties.' }
    ],
    pasaime: [
      { id: 'memoires-ane', pourquoi: 'Trop court ? Un âne raconte lui-même toute sa vie, avec ses bêtises et ses amitiés.' },
      { id: 'vent-saules', pourquoi: 'Envie d\'une vraie histoire d\'animaux, sans morale ? Taupe, Rat et Crapaud au fil de la rivière.' }
    ]
  },
  quiz: [
    { q: 'Dans Le Danseur de corde et le Balancier, que fait le danseur pour paraître plus habile ?', choix: ['il jette son balancier', 'il ferme les yeux', 'il danse sur un pied', 'il marche à reculons'], ok: 0 },
    { q: 'Qu\'a oublié le singe qui montre la lanterne magique à ses amis ?', choix: ['d\'allumer sa lanterne', 'de fermer les volets', 'de peindre ses images', 'd\'inviter le public'], ok: 0 },
    { q: 'Avec quel oiseau le lapin est-il ami ?', choix: ['une sarcelle', 'une pie', 'un corbeau', 'une cigogne'], ok: 0 }
  ],
  carte: { nom: 'Jean-Pierre Claris de Florian', dates: '1755-1794', fait: 'Enfant, il a été reçu par Voltaire, qui le surnommait « Florianet ». Il est entré à l\'Académie française à 33 ans.' }
});
