/** Fiche complète : L'Oiseau bleu (Maurice Maeterlinck). */
LettresBank.fiche('oiseau-bleu', {
  auteur: [
    'Maurice Maeterlinck naît à Gand, en Belgique, en 1862. Il étudie le droit, mais se tourne vite vers l\'écriture, en français. Ses pièces de théâtre pleines de mystère, comme Pelléas et Mélisande, le rendent célèbre.',
    'Avec L\'Oiseau bleu, il écrit une « féerie » : une pièce à grand spectacle, avec des décors magiques qui changent d\'un tableau à l\'autre, des objets qui parlent et des voyages merveilleux.',
    'La pièce est créée en 1908 à Moscou, au Théâtre d\'Art, par le grand metteur en scène Constantin Stanislavski. C\'est un triomphe. Elle est ensuite jouée dans de nombreux pays, puis à Paris en 1911.',
    'La même année, Maeterlinck reçoit le prix Nobel de littérature. Passionné de nature, il a aussi écrit un livre célèbre sur la vie des abeilles.'
  ],
  avant: {
    resume: 'C\'est la veille de Noël, dans la pauvre maison d\'un bûcheron. Tyltyl et sa petite sœur Mytyl regardent par la fenêtre la fête des enfants riches d\'en face. Soudain, une vieille fée frappe à la porte : elle cherche l\'Oiseau bleu, et elle a besoin d\'eux.',
    conseils: [
      'C\'est une pièce de théâtre : lis aussi les indications de mise en scène, elles décrivent les décors magiques.',
      'Les scènes sont courtes. Lis-la à plusieurs, en distribuant les rôles : chaque objet a sa voix et son caractère.',
      'Chaque tableau se passe dans un lieu différent : imagine-le comme un décor de théâtre, avec ses lumières.',
      'Tout n\'est pas à prendre au pied de la lettre : derrière le conte, Maeterlinck parle du bonheur.'
    ],
    personnages: [
      { nom: 'Tyltyl', alias: 'le grand frère', role: 'Le fils du bûcheron. Courageux et un peu fier, c\'est lui qui reçoit un chapeau magique.', emoji: '👦' },
      { nom: 'Mytyl', alias: 'la petite sœur', role: 'Elle suit son frère partout, avec ses questions et ses peurs de petite fille.', emoji: '👧' },
      { nom: 'La fée Bérylune', alias: 'la vieille fée', role: 'Une fée bossue qui envoie les enfants à la recherche de l\'Oiseau bleu.', emoji: '🧙' },
      { nom: 'La Lumière', alias: 'le guide des enfants', role: 'L\'âme de la lampe, devenue une dame lumineuse et bienveillante.', emoji: '💡' },
      { nom: 'Le Chien', alias: 'Tylô', role: 'Le chien de la maison, qui peut enfin dire tout l\'amour qu\'il porte à ses petits maîtres.', emoji: '🐕' },
      { nom: 'La Chatte', alias: 'Tylette', role: 'La chatte de la maison, souple, élégante et pleine de manières.', emoji: '🐈' }
    ],
    glossaire: [
      { mot: 'féerie', def: 'pièce de théâtre à grand spectacle, avec du merveilleux, des fées et des changements de décor' },
      { mot: 'tableau', def: 'partie d\'une pièce qui se déroule dans un même décor' },
      { mot: 'didascalie', def: 'indication de mise en scène écrite par l\'auteur (décor, gestes, ton)' },
      { mot: 'bûcheron', def: 'homme dont le métier est d\'abattre les arbres dans la forêt' }
    ]
  },
  pendant: [
    { partie: 'La maison du bûcheron', reperes: 'La veille de Noël, la visite de la fée et le diamant magique. Observe ce qui arrive aux objets de la maison quand ils prennent vie : chacun garde un trait de caractère de ce qu\'il était.' },
    { partie: 'Le voyage', reperes: 'Les enfants et leurs compagnons visitent des lieux étranges, comme le Palais de la Nuit ou la Forêt. Chaque lieu est un monde à part : note ce que chacun t\'apprend sur les peurs et les rêves des hommes.' },
    { partie: 'Les derniers tableaux', reperes: 'Le voyage mène vers des lieux toujours plus merveilleux, comme le Royaume de l\'Avenir. Prends ton temps : c\'est là que la pièce dit le plus clairement ce qu\'elle pense du bonheur.' }
  ],
  apres: {
    questions: [
      'Pour toi, qu\'est-ce que l\'Oiseau bleu représente ? Que chercherais-tu, toi, si tu partais en voyage avec Tyltyl et Mytyl ?',
      'Si tes objets de tous les jours prenaient vie, lequel serait ton compagnon de voyage, et quel serait son caractère ?',
      'Quel tableau aimerais-tu voir sur une scène de théâtre ? Comment imaginerais-tu son décor ?'
    ],
    aime: [
      { id: 'casse-noisette', pourquoi: 'Une autre nuit de Noël où les jouets s\'animent et entraînent une enfant dans un monde merveilleux.' },
      { id: 'contes-aulnoy', pourquoi: 'Un autre « Oiseau bleu », conte de fées du XVIIe siècle, plein de palais enchantés et de métamorphoses.' }
    ],
    pasaime: [
      { id: 'fourberies-scapin', pourquoi: 'Le théâtre féerique t\'a semblé trop grave ? Une comédie de Molière pleine de ruses, de quiproquos et d\'éclats de rire.' },
      { id: 'magicien-oz', pourquoi: 'Trop de symboles ? Un voyage merveilleux raconté en roman, avec des compagnons inoubliables.' }
    ]
  },
  quiz: [
    { q: 'Qui la Chatte va-t-elle prévenir en secret pour gêner la quête des enfants ?', choix: ['la Nuit', 'le Temps', 'la fée Bérylune', 'la mère Tyl'], ok: 0 },
    { q: 'Que permet de voir le diamant du chapeau de Tyltyl ?', choix: ['l\'âme des choses', 'l\'avenir', 'les trésors cachés', 'les pensées des gens'], ok: 0 },
    { q: 'Que doit faire Tyltyl pour que le diamant agisse ?', choix: ['le tourner', 'le frotter', 'souffler dessus', 'le lancer en l\'air'], ok: 0 }
  ],
  carte: { nom: 'Maurice Maeterlinck', dates: '1862-1949', fait: 'Né à Gand, en Belgique, il a reçu le prix Nobel de littérature en 1911. Il écrivait en français.' }
});
