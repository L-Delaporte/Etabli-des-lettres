/** Fiche complète : Contes norvégiens (Peter Christen Asbjørnsen et Jørgen Moe). */
LettresBank.fiche('contes-norvegiens', {
  auteur: [
    'Peter Christen Asbjørnsen et Jørgen Moe se rencontrent adolescents, sur les bancs de l\'école, et deviennent amis pour la vie. Asbjørnsen sera naturaliste, passionné de forêts et de bêtes. Moe sera poète, puis pasteur.',
    'Ils admirent le travail des frères Grimm en Allemagne et veulent faire la même chose pour leur pays. Pendant des années, chacun de son côté, ils parcourent les campagnes de Norvège et notent les contes qu\'on leur raconte dans les fermes et les vallées.',
    'Les premiers Contes populaires norvégiens paraissent en petits cahiers à partir de 1841. Les deux amis écrivent dans une langue simple et vivante, proche du parler des conteurs : leur style a beaucoup compté pour la langue norvégienne écrite.',
    'Plus tard, les peintres Theodor Kittelsen et Erik Werenskiold ont illustré leurs contes. Leurs trolls, immenses et un peu bêtes, sont restés célèbres en Norvège.'
  ],
  avant: {
    resume: 'Dans les montagnes et les forêts de Norvège, trois boucs veulent traverser un pont pour aller brouter l\'herbe de l\'autre côté. Un garçon que tout le monde prend pour un rêveur part chercher fortune. Un soir d\'automne, un grand ours blanc frappe à la porte d\'une famille pauvre.',
    conseils: [
      'Les contes sont courts et vont droit au but : parfait pour lire à voix haute.',
      'Les répétitions par trois sont fréquentes : trois frères, trois épreuves, trois boucs. Amuse-toi à deviner la suite.',
      'Garde pour la fin À l\'est du soleil et à l\'ouest de la lune : c\'est l\'un des contes les plus longs.',
      'Cherche des tableaux de Theodor Kittelsen : ses trolls t\'aideront à imaginer les contes.'
    ],
    personnages: [
      { nom: 'Askeladden', alias: 'le « garçon aux cendres », le plus jeune de trois frères', role: 'Il reste assis près du feu à fouiller les cendres, et ses frères se moquent de lui. Il ramasse tout ce qu\'il trouve en chemin.', emoji: '🔥' },
      { nom: 'Les trois boucs', alias: 'les boucs « Bruse », du plus petit au plus gros', role: 'Trois frères boucs qui veulent aller manger l\'herbe de la montagne.', emoji: '🐐' },
      { nom: 'Le troll', alias: 'géant des montagnes et des forêts', role: 'Énorme, fort et souvent gourmand. Mais il est rarement aussi malin qu\'il le croit.', emoji: '👹' },
      { nom: 'L\'ours blanc', alias: 'le visiteur du conte « À l\'est du soleil »', role: 'Un grand ours qui frappe un soir à la porte d\'un pauvre paysan, avec une étrange proposition.', emoji: '🐻‍❄️' },
      { nom: 'Le roi', alias: 'un roi de conte, souvent pressé', role: 'Il promet souvent sa fille et la moitié de son royaume à qui réussira une épreuve difficile.', emoji: '👑' }
    ],
    glossaire: [
      { mot: 'troll', def: 'créature des contes nordiques, souvent géante, qui vit dans les montagnes ou sous les ponts' },
      { mot: 'fjord', def: 'longue avancée de la mer entre des montagnes escarpées' },
      { mot: 'alpage', def: 'prairie de montagne où l\'on mène les bêtes brouter l\'été' },
      { mot: 'âtre', def: 'partie de la cheminée où l\'on fait le feu' }
    ]
  },
  pendant: [
    { partie: 'Pour commencer', reperes: 'Les Trois Boucs bourrus, Le Garçon qui alla trouver le Vent du Nord, Pourquoi la mer est salée. Des contes très courts, à lire d\'une traite. Observe comme les choses arrivent par trois.' },
    { partie: 'Les tours d\'Askeladden', reperes: 'Askeladden qui mangea autant que le troll, La Princesse qu\'on ne pouvait faire taire. Le plus jeune des frères ne paie pas de mine. Regarde ce qu\'il garde dans ses poches, et pourquoi.' },
    { partie: 'Contes pour rire', reperes: 'Le Mari qui devait garder la maison, Pourquoi l\'ours a la queue courte. Des histoires drôles, faites pour être racontées à la veillée. Lis-les en mettant le ton.' },
    { partie: 'Un grand voyage', reperes: 'À l\'est du soleil et à l\'ouest de la lune. Un long conte merveilleux, qui emmène son héroïne très loin de chez elle. Note qui l\'aide en chemin et ce que chacun lui donne.' }
  ],
  apres: {
    questions: [
      'Askeladden passe pour un bon à rien, et pourtant… Que penses-tu de la façon dont on juge les gens au premier regard ?',
      'Les trolls font-ils vraiment peur, ou sont-ils plutôt drôles ? Comment imagines-tu le tien ?',
      'Quel paysage de Norvège as-tu le plus imaginé en lisant ? Aimerais-tu le voir en vrai ?'
    ],
    aime: [
      { id: 'contes-islandais', pourquoi: 'Plus au nord encore : des contes d\'elfes, de trolls et de volcans venus de l\'île d\'Islande.' },
      { id: 'nils', pourquoi: 'Un voyage à travers la Suède, pays voisin de la Norvège, sur le dos d\'une oie, avec des forêts et des lacs à perte de vue.' }
    ],
    pasaime: [
      { id: 'vent-saules', pourquoi: 'Trop de trolls et de rois ? Des amis animaux au bord d\'une rivière anglaise, dans une ambiance douce.' },
      { id: 'petit-prince', pourquoi: 'Envie d\'un conte plus rêveur ? Un petit prince venu d\'une autre planète parle d\'amitié.' }
    ]
  },
  quiz: [
    { q: 'Quel premier cadeau le Vent du Nord donne-t-il au garçon pour sa farine ?', choix: ['une nappe magique', 'une bourse sans fond', 'une flûte enchantée', 'une poule aux œufs d\'or'], ok: 0 },
    { q: 'Qui vit sous le pont que les boucs doivent traverser ?', choix: ['un troll', 'un dragon', 'une sorcière', 'un loup'], ok: 0 },
    { q: 'Dans Le Mari qui devait garder la maison, où le mari fait-il monter la vache ?', choix: ['sur le toit', 'dans le grenier', 'dans la cuisine', 'sur la charrette'], ok: 0 }
  ],
  carte: { nom: 'Asbjørnsen et Moe', dates: 'XIXe siècle', fait: 'Peter Christen Asbjørnsen (1812-1885) et Jørgen Moe (1813-1882) étaient amis depuis l\'école. Le premier était naturaliste, le second devint évêque.' }
});
