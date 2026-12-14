/** Fiche complète : Légendes des Trois Royaumes (Il-yeon). */
LettresBank.fiche('samguk-yusa', {
  auteur: [
    'Il-yeon est un moine bouddhiste coréen né en 1206, à l\'époque du royaume de Goryeo, qui a donné son nom à la Corée. Grand lettré, il devient l\'un des maîtres les plus respectés du bouddhisme de son pays.',
    'À la fin de sa vie, vers 1281, il rassemble les récits anciens des « Trois Royaumes » qui se partageaient autrefois la Corée : Goguryeo, Baekje et Silla. Son titre, Samguk yusa, veut dire « Faits oubliés des Trois Royaumes ».',
    'Il existait déjà une histoire officielle de ces royaumes, écrite par des savants de la cour. Il-yeon, lui, garde ce qu\'elle avait laissé de côté : les mythes de fondation, les légendes, les miracles, les histoires de moines et même d\'anciens chants.',
    'La Corée sortait alors de longues années d\'invasions mongoles. Ce recueil a aidé les Coréens à garder la mémoire de leurs origines. C\'est le plus ancien livre conservé qui raconte le mythe de Dangun, le fondateur légendaire du pays.'
  ],
  avant: {
    resume: 'Hwanung, fils du Seigneur du Ciel, descend sur une montagne pour gouverner les hommes. Une ourse et un tigre viennent le supplier : ils voudraient devenir humains. Hwanung leur propose une épreuve de patience. Qui saura la réussir ?',
    conseils: [
      'Le livre est fait de récits courts et indépendants : lis-en quelques-uns à la fois, comme on pioche dans une boîte à trésors.',
      'Commence par les mythes de fondation, au début du recueil : ce sont les plus étonnants.',
      'Les passages sur les listes de rois et l\'histoire des temples peuvent être survolés.',
      'Garde une carte de la Corée près de toi pour situer les trois royaumes.'
    ],
    personnages: [
      { nom: 'Hwanung', alias: 'le fils du Seigneur du Ciel', role: 'Il descend sur terre avec les maîtres du Vent, de la Pluie et des Nuages pour apprendre aux hommes à vivre ensemble.', emoji: '☁️' },
      { nom: 'L\'ourse', alias: 'une ourse de la forêt', role: 'Elle rêve de devenir humaine et accepte une longue épreuve dans une grotte.', emoji: '🐻' },
      { nom: 'Le tigre', alias: 'le compagnon de l\'ourse', role: 'Il partage le même souhait que l\'ourse et tente la même épreuve.', emoji: '🐯' },
      { nom: 'Dangun', alias: 'Dangun Wanggeom, le premier roi', role: 'Le fondateur légendaire du premier royaume coréen.', emoji: '👑' }
    ],
    glossaire: [
      { mot: 'Trois Royaumes', def: 'Goguryeo, Baekje et Silla, les royaumes qui se partageaient la Corée il y a plus de mille ans' },
      { mot: 'Goryeo', def: 'le royaume coréen où vivait Il-yeon ; c\'est de son nom que vient le mot « Corée »' },
      { mot: 'armoise', def: 'plante sauvage au parfum fort, utilisée en cuisine et comme remède en Corée' },
      { mot: 'moine bouddhiste', def: 'homme qui consacre sa vie à suivre l\'enseignement du Bouddha, souvent dans un monastère' }
    ]
  },
  pendant: [
    { partie: 'Les mythes de fondation', reperes: 'Le recueil s\'ouvre sur les origines : Hwanung, l\'ourse et le tigre, puis Dangun. Observe la place de la patience et de la nature dans ces premiers récits.' },
    { partie: 'Les rois nés d\'un œuf', reperes: 'Plusieurs fondateurs de royaumes ont une naissance merveilleuse. Compare ces récits entre eux : quels signes annoncent qu\'un enfant deviendra roi ?' },
    { partie: 'Légendes et merveilles', reperes: 'Viennent ensuite des récits plus variés : rois, sages, objets merveilleux et moines bouddhistes. Choisis ceux qui t\'intriguent, et note les plus étranges.' }
  ],
  apres: {
    questions: [
      'L\'ourse réussit grâce à sa patience. As-tu déjà réussi quelque chose seulement parce que tu as su attendre ?',
      'Pourquoi tant de peuples racontent-ils que leurs premiers rois sont nés d\'une façon merveilleuse ?',
      'Il-yeon a sauvé des histoires que d\'autres jugeaient sans importance. Quelle petite histoire mériterait, selon toi, d\'être gardée ?'
    ],
    aime: [
      { id: 'monts-mers', pourquoi: 'Un autre livre ancien d\'Asie, plein d\'animaux étranges et de lieux merveilleux, venu de Chine.' },
      { id: 'kojiki', pourquoi: 'Les origines du Japon voisin : des dieux, des héros et la naissance d\'un pays.' }
    ],
    pasaime: [
      { id: 'coupeur-bambous', pourquoi: 'Trop morcelé ? Un seul conte, suivi du début à la fin : une princesse trouvée dans un bambou.' },
      { id: 'voyage-ouest', pourquoi: 'Envie de plus d\'aventure ? Le roi des singes accompagne un moine bouddhiste sur une route pleine de surprises.' }
    ]
  },
  quiz: [
    { q: 'Quel animal, agenouillé près d\'un puits, signale l\'œuf d\'où naît le premier roi de Silla ?', choix: ['un cheval blanc', 'un cerf blanc', 'une grue blanche', 'un tigre blanc'], ok: 0 },
    { q: 'Que mangent-ils dans la grotte pendant l\'épreuve ?', choix: ['de l\'armoise et de l\'ail', 'du riz et du thé', 'des châtaignes et du miel', 'des poissons et des algues'], ok: 0 },
    { q: 'Qui est le fondateur légendaire du premier royaume coréen ?', choix: ['Dangun', 'Hwanung', 'Il-yeon', 'Jumong'], ok: 0 }
  ],
  carte: { nom: 'Il-yeon', dates: '1206-1289', fait: 'Ce moine bouddhiste a sauvé de l\'oubli les mythes coréens, et aussi quelques-uns des plus anciens poèmes en langue coréenne.' }
});
