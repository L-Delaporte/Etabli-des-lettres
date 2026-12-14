/** Fiche complète : Perceval ou le Conte du Graal (Chrétien de Troyes). */
LettresBank.fiche('perceval', {
  auteur: [
    'Chrétien de Troyes est le grand romancier du XIIe siècle. Après plusieurs romans de chevalerie, il écrit Perceval vers 1181. C\'est son dernier roman.',
    'Il le dédie à Philippe d\'Alsace, comte de Flandre. Selon Chrétien, c\'est ce seigneur qui lui a confié le livre où il a trouvé l\'histoire.',
    'Chrétien n\'a pas terminé son roman. D\'autres auteurs ont écrit des suites, puis le Graal est devenu au fil des siècles l\'un des plus grands mystères des légendes arthuriennes.',
    'Chez Chrétien, le mot « graal » est un nom commun : il désigne un large plat. C\'est son roman qui en fait un objet merveilleux, que des générations de chevaliers chercheront.'
  ],
  avant: {
    resume: 'Un jeune garçon vit avec sa mère au fond d\'une forêt isolée, loin du monde. Elle ne lui a jamais parlé des chevaliers. Un jour, il en voit passer cinq dans les bois, avec leurs armures qui brillent. Il est ébloui : lui aussi veut devenir chevalier, à la cour du roi Arthur.',
    conseils: [
      'Lis une traduction en français moderne, en prose : le texte original est en ancien français et en vers.',
      'Les premières scènes sont très drôles : le garçon ne connaît rien au monde et prend tout au pied de la lettre.',
      'Observe ce que chaque personne lui conseille : sa mère, puis ceux qu\'il rencontre. Lesquels te paraissent sages ?',
      'Le roman est inachevé : ne t\'étonne pas s\'il s\'arrête en plein milieu d\'une aventure.'
    ],
    personnages: [
      { nom: 'Le jeune Gallois', alias: 'le héros, qu\'on appellera Perceval', role: 'Un garçon naïf et plein d\'élan, élevé loin de tout, qui rêve de chevalerie.', emoji: '🌲' },
      { nom: 'Sa mère', alias: 'la veuve dame', role: 'Elle a élevé son fils dans la forêt pour le tenir loin des armes.', emoji: '👩' },
      { nom: 'Le roi Arthur', alias: 'le roi de Bretagne', role: 'Le jeune homme veut être armé chevalier par lui.', emoji: '👑' },
      { nom: 'Keu', alias: 'le sénéchal du roi', role: 'Méchant et moqueur, il accueille le garçon par des railleries dès son arrivée à la cour.', emoji: '😏' },
      { nom: 'Gornemant de Goort', alias: 'un vieux chevalier, son maître', role: 'Il apprend au jeune homme à manier les armes et à se conduire en chevalier.', emoji: '🧓' }
    ],
    glossaire: [
      { mot: 'graal', def: 'au Moyen Âge, large plat creux dans lequel on servait des mets' },
      { mot: 'adouber', def: 'faire de quelqu\'un un chevalier, au cours d\'une cérémonie' },
      { mot: 'valet', def: 'ici, jeune homme qui n\'est pas encore chevalier' },
      { mot: 'haubert', def: 'longue tunique faite de petits anneaux de fer, qui protège le chevalier' },
      { mot: 'Gallois', def: 'habitant du pays de Galles, en Grande-Bretagne' }
    ]
  },
  pendant: [
    { partie: 'De la forêt à la cour', reperes: 'Le garçon quitte sa mère et arrive à la cour du roi Arthur. Ris de ses maladresses, mais remarque aussi son courage. Il ne sait rien, et pourtant il ose tout.' },
    { partie: 'L\'apprentissage', reperes: 'Un vieux chevalier lui apprend le métier des armes, puis le jeune homme vient en aide à un château en difficulté. Observe comment il change, et les conseils qu\'il choisit de suivre.' },
    { partie: 'Le château du Graal', reperes: 'Le jeune homme est reçu dans un château mystérieux. Lis la scène lentement : c\'est l\'une des plus célèbres de la littérature. Note tout ce qu\'il voit, et demande-toi ce que tu aurais fait à sa place.' },
    { partie: 'Les aventures de Gauvain', reperes: 'Le roman suit aussi Gauvain, le neveu du roi Arthur. Compare les deux chevaliers : leurs manières, leur façon d\'affronter les épreuves.' }
  ],
  apres: {
    questions: [
      'Le héros commence très naïf. Qu\'est-ce qui, selon toi, l\'aide le plus à grandir ?',
      'Faut-il toujours obéir aux conseils qu\'on nous donne ? Que t\'apprend ce roman sur ce point ?',
      'Le roman est inachevé. Comment aurais-tu aimé qu\'il continue ?'
    ],
    aime: [
      { id: 'mabinogion', pourquoi: 'Des légendes galloises, où l\'on retrouve un jeune héros naïf très proche de Perceval.' },
      { id: 'dieux-irlande', pourquoi: 'D\'autres légendes celtes, pleines de héros, de prodiges et d\'objets magiques.' }
    ],
    pasaime: [
      { id: 'narnia', pourquoi: 'Le Moyen Âge te paraît lointain ? Des enfants traversent une armoire et entrent dans un pays magique.' },
      { id: 'prince-pauvre', pourquoi: 'Envie d\'une histoire plus rythmée ? Deux garçons échangent leur vie, du palais à la rue.' }
    ]
  },
  quiz: [
    { q: 'Pour qui le garçon prend-il les chevaliers quand il les voit de près ?', choix: ['pour des anges', 'pour des marchands', 'pour des voleurs', 'pour des rois'], ok: 0 },
    { q: 'Comment s\'appelle la jeune dame du château en difficulté qu\'il vient aider ?', choix: ['Blanchefleur', 'Guenièvre', 'Iseut', 'Laudine'], ok: 0 },
    { q: 'Que fait l\'homme qu\'il aperçoit sur la rivière, juste avant le château du Graal ?', choix: ['il pêche dans une barque', 'il chasse au faucon', 'il fait boire son cheval', 'il lave du linge'], ok: 0 }
  ],
  carte: { nom: 'Chrétien de Troyes', dates: 'XIIe siècle', fait: 'Il est le premier écrivain à parler du Graal. Son dernier roman, resté inachevé, a inspiré des siècles de légendes.' }
});
