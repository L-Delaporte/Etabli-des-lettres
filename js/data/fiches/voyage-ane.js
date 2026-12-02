/** Fiche complète : Voyage avec un âne dans les Cévennes (Robert Louis Stevenson). */
LettresBank.fiche('voyage-ane', {
  auteur: [
    'Robert Louis Stevenson naît à Édimbourg, en Écosse, en 1850. Enfant souvent malade, il passe de longues heures au lit à lire et à inventer des histoires. Il renonce au métier d\'ingénieur, celui de sa famille, pour devenir écrivain.',
    'À l\'automne 1878, il a vingt-sept ans et il séjourne en France. Il part du Monastier, en Haute-Loire, et marche jusqu\'à Saint-Jean-du-Gard en une douzaine de jours. Il tient un carnet de route qui deviendra ce livre, publié en 1879.',
    'Pour ce voyage, il se fait fabriquer un grand sac de couchage, qu\'il veut pouvoir installer n\'importe où pour dormir dehors. Comme le sac est lourd, il achète une ânesse pour le porter : Modestine.',
    'Quelques années plus tard, il écrit L\'Île au trésor, qui le rend célèbre. Aujourd\'hui, son itinéraire dans les Cévennes est devenu un sentier de randonnée, le « chemin de Stevenson », que des marcheurs parcourent chaque année, parfois avec un âne.'
  ],
  avant: {
    resume: 'Automne 1878. Un jeune écrivain écossais décide de traverser à pied les montagnes des Cévennes, dans le sud de la France. Pour porter ses bagages, il achète une petite ânesse. Il découvre vite qu\'elle a son caractère, et que le voyage ne se passera pas comme dans ses plans.',
    conseils: [
      'Le livre est court et suit le voyage jour après jour : c\'est un journal de marche. Lis une étape par soirée, comme si tu marchais avec lui.',
      'Garde une carte du Massif central à côté de toi et suis les villages traversés : la plupart existent toujours.',
      'Stevenson parle souvent de l\'histoire des Cévennes et des guerres de religion. Ces pages sont plus lentes : tu peux les lire plus vite, l\'aventure reprend ensuite.',
      'Savoure l\'humour : l\'auteur se moque surtout de lui-même, de ses maladresses et de ses bagages trop lourds.'
    ],
    personnages: [
      { nom: 'Stevenson', alias: 'le voyageur, c\'est lui qui raconte', role: 'Un jeune écrivain qui veut marcher seul, dormir à la belle étoile et réfléchir au calme.', emoji: '🥾' },
      { nom: 'Modestine', alias: 'l\'ânesse', role: 'Petite, grise et très têtue. Elle avance à son propre rythme, quoi que fasse son maître.', emoji: '🫏' },
      { nom: 'Les habitants', alias: 'paysans, aubergistes, moines', role: 'Les gens rencontrés en chemin, qui renseignent le voyageur, l\'accueillent ou se méfient de lui.', emoji: '🏘️' }
    ],
    glossaire: [
      { mot: 'Cévennes', def: 'région de montagnes au sud du Massif central, entre la Lozère et le Gard' },
      { mot: 'bât', def: 'selle de bois et de cuir posée sur le dos d\'un animal pour porter des charges' },
      { mot: 'aiguillon', def: 'bâton terminé par une petite pointe, qui servait à faire avancer les bêtes' },
      { mot: 'trappiste', def: 'moine d\'un ordre très strict, qui vit dans le silence, la prière et le travail' },
      { mot: 'camisards', def: 'protestants des Cévennes qui se sont révoltés au début du XVIIIe siècle' }
    ]
  },
  pendant: [
    { partie: 'Le départ et Modestine', reperes: 'Les premiers jours, au Monastier et dans le Velay. Le voyageur apprend à charger son ânesse et à la faire avancer. Observe comment il raconte ses propres erreurs avec humour.' },
    { partie: 'Le Gévaudan et le monastère', reperes: 'Des plateaux sauvages, la brume, puis une halte chez des moines trappistes. Note ce que Stevenson pense de cette vie de silence, si différente de la sienne.' },
    { partie: 'Le mont Lozère et les Cévennes', reperes: 'Le voyageur entre dans le pays des camisards. Il dort dehors et décrit la nuit, les étoiles et les bruits de la forêt. Repère les pages où il parle de la nature comme d\'une amie.' }
  ],
  apres: {
    questions: [
      'Stevenson aime marcher sans but précis, pour le plaisir d\'avancer. Et toi, quel voyage aimerais-tu faire à pied ?',
      'Comment la relation entre le voyageur et Modestine change-t-elle au fil des jours ?',
      'Dormir seul dans la nature : est-ce que cela te tenterait ? Qu\'est-ce qui te plairait ou te ferait hésiter ?'
    ],
    aime: [
      { id: 'sente-etroite', pourquoi: 'Un autre voyage à pied, au Japon cette fois : le poète Bashō marche des mois et note ses étapes en courts poèmes.' },
      { id: 'voyages-zigzag', pourquoi: 'Des randonnées à travers les Alpes avec une troupe d\'écoliers, racontées avec beaucoup d\'humour.' }
    ],
    pasaime: [
      { id: 'ile-tresor', pourquoi: 'Trop calme ? Le même auteur t\'embarque cette fois sur la mer, avec une carte au trésor et des pirates.' },
      { id: 'famille-animaux', pourquoi: 'Tu voulais rire davantage ? Une famille excentrique et des animaux partout, sur une île grecque.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle l\'ânesse de Stevenson ?', choix: ['Modestine', 'Cadichon', 'Marguerite', 'Grisette'], ok: 0 },
    { q: 'Dans quelle région de France se passe ce voyage ?', choix: ['les Cévennes', 'les Alpes', 'la Bretagne', 'les Pyrénées'], ok: 0 },
    { q: 'Où Stevenson dort-il souvent pendant son voyage ?', choix: ['dehors, dans un grand sac de couchage', 'dans des châteaux', 'dans une roulotte', 'sous une tente militaire'], ok: 0 }
  ],
  carte: { nom: 'Robert Louis Stevenson', dates: '1850-1894', fait: 'Grand voyageur malgré sa santé fragile, il a fini sa vie aux îles Samoa, dans le Pacifique, où les habitants l\'appelaient « le conteur d\'histoires ».' }
});
