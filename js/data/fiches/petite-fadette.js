/** Fiche complète : La Petite Fadette (George Sand). */
LettresBank.fiche('petite-fadette', {
  auteur: [
    'George Sand est le nom de plume d\'Aurore Dupin, née à Paris en 1804. Elle grandit à Nohant, dans le Berry, chez sa grand-mère. Enfant, elle court les champs avec les petits paysans du village et apprend leur parler, leurs chansons et leurs légendes.',
    'En 1848, la France vit une révolution. Sand s\'engage avec passion pour la République, puis, déçue par la tournure des événements, elle rentre à Nohant. Elle a alors envie, dit-elle, d\'écrire des histoires simples et apaisantes.',
    'C\'est ainsi que naît La Petite Fadette. Le roman paraît d\'abord en feuilleton dans un journal, puis en livre en 1849. Sand y glisse de nombreux mots du Berry, qui donnent au récit la couleur de la campagne.',
    'Avec La Mare au diable, François le Champi et Les Maîtres sonneurs, ce livre fait partie de ce qu\'on appelle ses « romans champêtres » : des histoires de paysans, racontées avec respect et tendresse.'
  ],
  avant: {
    resume: 'Dans un village du Berry, le père Barbeau a deux fils jumeaux, Sylvinet et Landry, que tout le monde appelle « les bessons ». Ils sont inséparables. Non loin vit Fanchon Fadet, une fillette maigre et moqueuse, petite-fille d\'une vieille femme qu\'on dit un peu sorcière. Tout le village se méfie d\'elle.',
    conseils: [
      'Le début raconte l\'enfance des jumeaux : prends le temps de bien les connaître, tout le roman repose sur eux.',
      'Sand emploie des mots du Berry. Le sens se devine presque toujours ; sinon, une édition avec des notes t\'aidera.',
      'Lis les dialogues à voix haute : on entend la façon de parler des paysans d\'autrefois.',
      'Méfie-toi des rumeurs du village, comme le ferait un bon détective : ce qu\'on dit des gens n\'est pas toujours vrai.'
    ],
    personnages: [
      { nom: 'Landry', alias: 'l\'un des bessons', role: 'Un garçon solide, courageux et travailleur. Il aime tendrement son frère jumeau.', emoji: '🌾' },
      { nom: 'Sylvinet', alias: 'l\'autre besson', role: 'Le frère jumeau de Landry, plus fragile et plus inquiet. Il supporte mal d\'être séparé de lui.', emoji: '🍂' },
      { nom: 'Fanchon Fadet', alias: '« la petite Fadette », surnommée « le grelet »', role: 'Une fillette vive, sauvage et moqueuse, dont tout le monde se méfie au village.', emoji: '🦗' },
      { nom: 'La mère Fadet', alias: 'la grand-mère de Fanchon', role: 'Une vieille femme qui soigne avec des plantes. Les gens du village la disent un peu sorcière.', emoji: '🌿' },
      { nom: 'Le père Barbeau', alias: 'le père des jumeaux', role: 'Un paysan honnête et sage, qui veut le bien de ses enfants.', emoji: '👨‍🌾' }
    ],
    glossaire: [
      { mot: 'besson', def: 'mot du Berry pour dire jumeau' },
      { mot: 'fadet', def: 'petit lutin de la campagne ; un feu follet, dans les croyances d\'autrefois' },
      { mot: 'grelet', def: 'mot du Berry pour le grillon, petit insecte qui chante dans l\'herbe' },
      { mot: 'gué', def: 'endroit peu profond d\'une rivière, où l\'on peut traverser à pied' },
      { mot: 'feu follet', def: 'petite flamme qui flotte parfois la nuit au-dessus des marais, et qui effrayait les gens d\'autrefois' }
    ]
  },
  pendant: [
    { partie: 'Les bessons', reperes: 'L\'enfance des jumeaux, puis le jour où l\'un d\'eux doit partir travailler dans une ferme voisine. Observe comment chacun vit cette séparation à sa manière.' },
    { partie: 'La rencontre au bord de l\'eau', reperes: 'Landry a besoin d\'aide et croise la petite Fadette. Une promesse est faite. Puis vient une nuit près du gué. Note ce qui fait peur à Landry, et ce que Fadette pense de ces peurs.' },
    { partie: 'La fête au village', reperes: 'Une fête, des danses, et tout le village qui regarde. Observe les moqueries et les regards. Demande-toi qui, dans cette scène, montre le plus de courage.' },
    { partie: 'Les conversations', reperes: 'Le roman laisse alors une grande place aux paroles. Note ce que Fadette dit d\'elle-même, et compare-le à ce que les gens du village racontent sur elle.' }
  ],
  apres: {
    questions: [
      'Au début, presque tout le village se moque de Fadette. Pourquoi est-il si facile de juger quelqu\'un sur sa réputation ?',
      'Sylvinet et Landry s\'aiment beaucoup, mais pas de la même façon. Comprends-tu chacun des deux ?',
      'Quel lieu du roman aimerais-tu voir : le gué, les prés, la ferme, la maison de la mère Fadet ? Pourquoi ?'
    ],
    aime: [
      { id: 'mare-au-diable', pourquoi: 'Même auteur, même campagne du Berry : une courte histoire de voyage nocturne, tendre et pleine de bon sens.' },
      { id: 'anne-pignons', pourquoi: 'Encore une héroïne vive et différente, qui bouscule les idées toutes faites de son village.' }
    ],
    pasaime: [
      { id: 'capitaine-fracasse', pourquoi: 'Trop calme ? Une troupe de comédiens sur les routes, des duels et de grandes aventures.' },
      { id: 'fourberies-scapin', pourquoi: 'Envie de rire ? Une comédie de Molière où un valet malin mène tout le monde par le bout du nez.' }
    ]
  },
  quiz: [
    { q: 'Chez qui Landry part-il travailler, dans une ferme voisine ?', choix: ['le père Caillaud', 'le père Bastien', 'le père Maurice', 'le père Léonard'], ok: 0 },
    { q: 'Quel surnom donne-t-on à Fanchon Fadet ?', choix: ['le grelet', 'la pie', 'la belette', 'la fourmi'], ok: 0 },
    { q: 'Que demande Fadette à Landry pour le payer de son aide ?', choix: ['de danser avec elle à la fête', 'de lui offrir un ruban neuf', 'de l\'emmener au marché', 'de lui donner un agneau'], ok: 0 }
  ],
  carte: { nom: 'George Sand', dates: '1804-1876', fait: 'Pour circuler librement dans Paris, elle portait parfois des vêtements d\'homme, ce qui étonnait beaucoup à son époque.' }
});
