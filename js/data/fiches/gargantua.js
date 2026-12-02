/** Fiche complète : Gargantua (François Rabelais). */
LettresBank.fiche('gargantua', {
  auteur: [
    'François Rabelais naît en Touraine, près de Chinon, vers 1483 ou 1494 : on ne sait pas exactement. Il devient moine, apprend le grec et le latin, puis étudie la médecine. En 1532, il est médecin à l\'hôpital de Lyon.',
    'Cette même année, il publie Pantagruel, l\'histoire d\'un géant, sous un nom inventé : Alcofribas Nasier, l\'anagramme de François Rabelais. Devant le succès, il raconte ensuite la vie du père de Pantagruel : c\'est Gargantua, paru vers 1534.',
    'Rabelais est un humaniste : il croit au savoir, à l\'étude des textes anciens et à une éducation qui forme tout l\'homme, le corps comme l\'esprit. Il se moque des maîtres qui font apprendre par cœur sans comprendre, et les théologiens de la Sorbonne condamnent ses livres.',
    'Ses géants sont passés dans la langue : on dit encore d\'un repas énorme qu\'il est « gargantuesque » ou « pantagruélique ».'
  ],
  avant: {
    resume: 'Au pays de Chinon, le bon roi Grandgousier et la reine Gargamelle attendent un enfant. Il naîtra géant, avec un appétit à sa mesure. Ses parents veulent en faire un prince savant : encore faut-il lui trouver les bons maîtres.',
    conseils: [
      'Lis le livre en français modernisé, ou dans une édition bilingue qui donne le texte de Rabelais en regard : tu pourras comparer les deux langues.',
      'Rabelais adore les listes interminables et les mots inventés. Tu peux les survoler, ou les lire à voix haute pour le plaisir des sons.',
      'Certains passages sont très crus, comme souvent au XVIe siècle. Une édition pour lycéens, avec des extraits choisis, permet de se concentrer sur l\'essentiel.',
      'Les chapitres sur l\'éducation et l\'abbaye de Thélème sont les plus célèbres : ne les manque pas.'
    ],
    personnages: [
      { nom: 'Gargantua', alias: 'le géant, fils de Grandgousier', role: 'Un enfant géant, joyeux et gourmand, que ses parents veulent rendre savant et sage.', emoji: '🧔' },
      { nom: 'Grandgousier', alias: 'le père, roi débonnaire', role: 'Un bon roi qui aime la paix, la bonne chère et son fils par-dessus tout.', emoji: '👑' },
      { nom: 'Gargamelle', alias: 'la mère de Gargantua', role: 'La reine, épouse de Grandgousier, aussi gourmande que son mari.', emoji: '👸' },
      { nom: 'Ponocrates', alias: 'le précepteur humaniste', role: 'Un maître savant qui veut former Gargantua en lui apprenant à bien employer chaque heure du jour.', emoji: '📚' }
    ],
    glossaire: [
      { mot: 'humaniste', def: 'savant de la Renaissance qui étudie les auteurs grecs et latins pour mieux comprendre l\'homme' },
      { mot: 'précepteur', def: 'professeur particulier chargé de toute l\'éducation d\'un enfant' },
      { mot: 'sophiste', def: 'ici, un faux savant qui fait apprendre des formules creuses sans rien faire comprendre' },
      { mot: 'abbaye', def: 'monastère où vivent des moines ou des religieuses sous l\'autorité d\'un abbé' },
      { mot: 'fouace', def: 'galette de pain cuite au four, spécialité de la région de Chinon' }
    ]
  },
  pendant: [
    { partie: 'La naissance et l\'enfance', reperes: 'Prologue, généalogie, naissance et premières années du géant. Repère les exagérations comiques : chiffres énormes, vêtements démesurés, jeux d\'enfant.' },
    { partie: 'Les deux éducations', reperes: 'D\'abord de vieux maîtres qui font tout réciter, puis Ponocrates et le voyage à Paris. Compare les deux méthodes : laquelle choisirais-tu ?' },
    { partie: 'La guerre picrocholine', reperes: 'Une querelle de fouaces entre bergers et boulangers déclenche une guerre. Observe comment Rabelais se moque des rois qui rêvent de conquérir le monde, et fais la connaissance de frère Jean.' },
    { partie: 'L\'abbaye de Thélème', reperes: 'Les derniers chapitres décrivent une abbaye pas comme les autres. Note tout ce qui la distingue d\'un vrai monastère, et demande-toi à quoi ressemblerait une société idéale pour toi.' }
  ],
  apres: {
    questions: [
      'Quelle éducation t\'a semblé la meilleure pour Gargantua ? Que garderais-tu de celle de Ponocrates pour ton école d\'aujourd\'hui ?',
      'À Thélème, la règle est « Fais ce que voudras ». Une telle règle te paraît-elle possible ? À quelles conditions ?',
      'Rabelais fait rire pour faire réfléchir. Quel passage t\'a fait rire, et qu\'y as-tu compris ?'
    ],
    passage: { texte: 'Mieulx est de ris que de larmes escrire, / Pour ce que rire est le propre de l\'homme.', sens: 'Les derniers vers du poème « Aux lecteurs », au seuil du livre (texte de 1535) : mieux vaut écrire pour faire rire que pour faire pleurer, car le rire est ce qui distingue l\'homme.' },
    aime: [
      { id: 'gulliver', pourquoi: 'Des géants et des nains, et une satire de la société pleine d\'humour et d\'imagination.' },
      { id: 'eloge-folie', pourquoi: 'Le livre d\'Érasme, le grand humaniste que Rabelais admirait : la folie y fait la leçon aux puissants.' }
    ],
    pasaime: [
      { id: 'micromegas', pourquoi: 'Trop long ou trop touffu ? Un géant venu des étoiles, en un conte philosophique court et limpide.' },
      { id: 'fourberies-scapin', pourquoi: 'Envie de rire sans les mots anciens ? Une comédie vive, pleine de ruses et de coups de théâtre.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le père de Gargantua ?', choix: ['Grandgousier', 'Pantagruel', 'Picrochole', 'Ponocrates'], ok: 0 },
    { q: 'Quelle est la règle de l\'abbaye de Thélème ?', choix: ['Fais ce que voudras', 'Prie et travaille', 'Silence et obéissance', 'Un pour tous, tous pour un'], ok: 0 },
    { q: 'Que Gargantua emporte-t-il de Notre-Dame, à Paris ?', choix: ['les cloches', 'la grande porte', 'une statue', 'les vitraux'], ok: 0 }
  ],
  carte: { nom: 'François Rabelais', dates: 'XVIe siècle (mort en 1553)', fait: 'Moine, médecin et humaniste, il a inventé des géants qui ont donné à la langue les adjectifs « gargantuesque » et « pantagruélique ».' }
});
