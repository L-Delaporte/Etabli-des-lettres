/** Fiche complète : Les Mémoires d'un âne (Comtesse de Ségur). */
LettresBank.fiche('memoires-ane', {
  auteur: [
    'La comtesse de Ségur s\'appelait d\'abord Sophie Rostopchine. Elle naît en Russie en 1799. Son père est un grand personnage de la cour du tsar, gouverneur de Moscou. La famille s\'installe en France quand Sophie est jeune fille.',
    'Elle épouse le comte Eugène de Ségur et vit souvent à la campagne, en Normandie, dans son château des Nouettes. Elle y élève ses enfants, puis accueille ses nombreux petits-enfants, entourée d\'animaux.',
    'Elle commence à écrire tard, à près de soixante ans, pour amuser ses petits-enfants. Ses livres paraissent dans une collection pour la jeunesse, la Bibliothèque rose, et connaissent tout de suite un grand succès.',
    'Les Mémoires d\'un âne paraissent en 1860. Le livre est dédié à son petit-fils Henri de Ségur : c\'est l\'âne lui-même qui s\'adresse à son « petit maître » au début du livre.'
  ],
  avant: {
    resume: 'Cadichon est un âne. Il a entendu dire que les ânes sont bêtes, et cela l\'agace beaucoup ! Alors il prend la plume pour raconter lui-même sa vie : ses maîtres, ses voyages, ses tours et ses amis. À toi de juger s\'il est aussi bête qu\'on le dit.',
    conseils: [
      'Chaque chapitre raconte un épisode presque complet : tu peux lire un ou deux chapitres par soir.',
      'Regarde le monde avec les yeux de Cadichon : il remarque tout ce que font les humains, le bon comme le moins bon.',
      'Le français date de 1860 : quelques mots sont anciens, mais les phrases sont simples et vivantes.',
      'Cherche une édition illustrée : les gravures d\'origine rendent Cadichon encore plus attachant.'
    ],
    personnages: [
      { nom: 'Cadichon', alias: 'l\'âne, c\'est lui qui raconte', role: 'Un âne malin, fier et têtu, qui veut prouver que les ânes ont de l\'esprit.', emoji: '🫏' },
      { nom: 'Ses premiers maîtres', alias: 'des fermiers', role: 'Ils emmènent Cadichon au marché, chargé de légumes et d\'œufs. Ils ne sont pas toujours tendres avec lui.', emoji: '🧺' },
      { nom: 'Les enfants', alias: 'les jeunes maîtres de Cadichon', role: 'Une joyeuse troupe de cousins et de cousines, qui jouent avec Cadichon et partent en promenade sur son dos.', emoji: '🧒' },
      { nom: 'La grand-mère', alias: 'la maîtresse de maison', role: 'Une dame bonne et sage, qui veille sur les enfants et sur les animaux de la maison.', emoji: '👵' }
    ],
    glossaire: [
      { mot: 'mémoires', def: 'récit qu\'une personne écrit sur sa propre vie' },
      { mot: 'bât', def: 'sorte de selle sur laquelle on attache les charges d\'un âne ou d\'un mulet' },
      { mot: 'fermière', def: 'femme qui dirige une ferme ou y travaille' },
      { mot: 'rancune', def: 'souvenir d\'une offense, qu\'on garde en voulant se venger' }
    ]
  },
  pendant: [
    { partie: 'Les premiers chapitres', reperes: 'Cadichon raconte sa jeunesse, ses premiers maîtres et le chemin du marché. Remarque qu\'il n\'est pas un ange : il réfléchit beaucoup, mais il sait aussi être rusé et têtu.' },
    { partie: 'Le milieu du livre', reperes: 'Cadichon change de vie et rencontre de nouveaux humains. Note ses tours les plus drôles et ce qu\'il pense de chacun : il juge les gens selon leur bonté.' },
    { partie: 'Les derniers chapitres', reperes: 'Cadichon se raconte avec un peu plus de recul. Observe comment il parle de ses erreurs passées : qu\'a-t-il compris en grandissant ?' }
  ],
  apres: {
    questions: [
      'Cadichon voulait prouver que les ânes ne sont pas bêtes. A-t-il réussi à te convaincre ?',
      'Quel tour de Cadichon t\'a le plus amusé ? Lequel t\'a semblé injuste ?',
      'Si ton animal préféré écrivait ses mémoires, que raconterait-il sur toi ?'
    ],
    aime: [
      { id: 'kachtanka', pourquoi: 'Une petite chienne perdue découvre le monde des humains et d\'étonnants compagnons : un autre animal attachant.' },
      { id: 'chat-perche', pourquoi: 'Des animaux qui parlent, des enfants à la ferme et beaucoup d\'humour : la campagne en fête.' }
    ],
    pasaime: [
      { id: 'pinocchio', pourquoi: 'Envie de plus de fantaisie ? Un pantin de bois fait bêtise sur bêtise dans un monde plein de surprises.' },
      { id: 'enfants-chemin-fer', pourquoi: 'Envie d\'aventures vécues par des enfants ? Trois frères et sœurs veillent sur une petite gare de campagne.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le chien, grand ami de Cadichon ?', choix: ['Médor', 'Pataud', 'Azor', 'Finaud'], ok: 0 },
    { q: 'Comment s\'appelle le petit garçon qui recueille Cadichon chez sa grand-mère ?', choix: ['Jacques', 'Gaston', 'Hector', 'Bertrand'], ok: 0 },
    { q: 'Quel prix Cadichon remporte-t-il à la course d\'ânes ?', choix: ['une montre en argent', 'une médaille en or', 'une couronne de fleurs', 'un collier à grelots'], ok: 0 }
  ],
  carte: { nom: 'Comtesse de Ségur', dates: '1799-1874', fait: 'Née Sophie Rostopchine en Russie, elle a écrit ses premiers livres à près de soixante ans, pour ses petits-enfants.' }
});
