/** Fiche complète : Le Roman de Renart (auteurs anonymes). */
LettresBank.fiche('roman-renart', {
  auteur: [
    'Le Roman de Renart n\'a pas un seul auteur. Entre la fin du XIIe siècle et le milieu du XIIIe siècle, plusieurs écrivains, souvent des clercs restés anonymes, inventent chacun de nouvelles aventures du goupil.',
    'Ces récits s\'appellent des « branches », comme les branches d\'un arbre qui poussent les unes après les autres. Ils sont écrits en vers, en ancien français, et étaient lus ou récités devant un public.',
    'Les auteurs s\'inspirent des fables antiques et d\'un poème latin sur un loup. Mais ils font de ces animaux une société comme celle du Moyen Âge : un roi, des barons, une cour, des procès. C\'est une façon de se moquer des puissants.',
    'Le succès est immense. Le personnage devient si populaire que son nom, Renart, remplace peu à peu l\'ancien mot « goupil ». C\'est pour cela qu\'aujourd\'hui, on dit « un renard ».'
  ],
  avant: {
    resume: 'Renart le goupil a toujours faim et toujours une ruse en tête. Il vit dans son château de Maupertuis avec sa famille. Pour se nourrir ou simplement pour s\'amuser, il joue des tours aux autres animaux, à commencer par son oncle Ysengrin le loup.',
    conseils: [
      'Lis une adaptation en français moderne : le texte original est en ancien français et en vers.',
      'Chaque branche est une aventure à part. Tu peux les lire dans le désordre, une par soir.',
      'Fais la liste des animaux et de leurs noms : chacun a un nom propre et un caractère bien à lui.',
      'Demande-toi qui est vraiment visé derrière les animaux : souvent, ce sont les seigneurs et les puissants.'
    ],
    personnages: [
      { nom: 'Renart', alias: 'le goupil', role: 'Rusé, menteur et très drôle, il sait se tirer des pires situations.', emoji: '🦊' },
      { nom: 'Ysengrin', alias: 'le loup, oncle de Renart', role: 'Fort, gourmand et pas très malin : c\'est la victime préférée de Renart.', emoji: '🐺' },
      { nom: 'Noble', alias: 'le lion, roi des animaux', role: 'Il tient sa cour et rend la justice entre ses barons.', emoji: '🦁' },
      { nom: 'Chantecler', alias: 'le coq', role: 'Fier de sa belle voix, il règne sur la basse-cour d\'une ferme.', emoji: '🐓' },
      { nom: 'Tiécelin', alias: 'le corbeau', role: 'Perché dans son arbre, il croit pouvoir manger tranquillement.', emoji: '🐦' },
      { nom: 'Hermeline', alias: 'l\'épouse de Renart', role: 'Elle attend Renart au château de Maupertuis avec leurs enfants.', emoji: '🏰' }
    ],
    glossaire: [
      { mot: 'goupil', def: 'ancien nom du renard, avant le succès du personnage de Renart' },
      { mot: 'branche', def: 'chacun des récits du Roman de Renart, écrit souvent par un auteur différent' },
      { mot: 'baron', def: 'grand seigneur qui sert le roi et siège à sa cour' },
      { mot: 'clerc', def: 'au Moyen Âge, homme instruit qui sait lire et écrire, souvent lié à l\'Église' },
      { mot: 'vilain', def: 'au Moyen Âge, paysan libre qui travaille la terre' }
    ]
  },
  pendant: [
    { partie: 'Renart et les oiseaux', reperes: 'Les aventures avec Chantecler le coq et Tiécelin le corbeau. Repère comment Renart utilise la flatterie. Tu retrouveras cette ruse chez La Fontaine.' },
    { partie: 'Renart et Ysengrin', reperes: 'Les tours joués au loup : les anguilles, la pêche, le puits… Observe pourquoi Ysengrin se laisse toujours avoir. Qui est le plus coupable, le trompeur ou le gourmand ?' },
    { partie: 'Renart à la cour', reperes: 'Les animaux se plaignent de Renart devant le roi Noble. Observe comment la cour du lion ressemble à celle d\'un roi du Moyen Âge, avec ses messagers et ses procès.' }
  ],
  apres: {
    questions: [
      'Renart est un menteur et un voleur. Pourquoi est-il pourtant si sympathique au lecteur ?',
      'Quel tour de Renart t\'a le plus fait rire ? Lequel t\'a semblé aller trop loin ?',
      'Connais-tu aujourd\'hui des personnages de dessins animés ou de livres qui ressemblent à Renart ?'
    ],
    aime: [
      { id: 'fables', pourquoi: 'Le renard, le corbeau et le loup reviennent chez La Fontaine, en vers courts et pleins d\'esprit.' },
      { id: 'panchatantra', pourquoi: 'Des animaux rusés venus de l\'Inde ancienne, qui se racontent des histoires pour apprendre à vivre.' }
    ],
    pasaime: [
      { id: 'roi-arthur', pourquoi: 'Les tricheurs t\'agacent ? Découvre plutôt des chevaliers qui cherchent à être loyaux et braves.' },
      { id: 'munchhausen', pourquoi: 'Envie d\'un humour plus fou ? Un baron raconte des exploits impossibles avec un aplomb total.' }
    ]
  },
  quiz: [
    { q: 'Quel animal est Ysengrin ?', choix: ['un loup', 'un ours', 'un chien', 'un sanglier'], ok: 0 },
    { q: 'Comment s\'appelle le roi des animaux ?', choix: ['Noble le lion', 'Brun l\'ours', 'Tibert le chat', 'Grimbert le blaireau'], ok: 0 },
    { q: 'Quel animal est Chantecler ?', choix: ['un coq', 'un corbeau', 'un canard', 'un moineau'], ok: 0 }
  ],
  carte: { nom: 'Les auteurs du Roman de Renart', dates: 'XIIe-XIIIe siècle', fait: 'Le succès du personnage a été tel que son nom propre, Renart, a remplacé le mot « goupil » dans la langue française.' }
});
