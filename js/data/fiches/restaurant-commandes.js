/** Fiche complète : Le Restaurant aux nombreuses commandes (Kenji Miyazawa). */
LettresBank.fiche('restaurant-commandes', {
  auteur: [
    'Kenji Miyazawa naît en 1896 dans la région d\'Iwate, au nord du Japon, une terre de montagnes et de rizières aux hivers rudes. Il étudie l\'agriculture et devient professeur dans une école agricole.',
    'Il aime passionnément la nature : il marche dans la montagne, ramasse des pierres, observe les étoiles. Pour parler de sa région, il invente un nom de pays rêvé, « Ihatov », qu\'il donne comme sous-titre à ce livre.',
    'Ce recueil de contes paraît en 1924. C\'est le seul livre de contes qu\'il voit publié de son vivant, et il passe presque inaperçu. Miyazawa meurt en 1933, à 37 ans, sans être célèbre.',
    'Après sa mort, ses manuscrits sont publiés les uns après les autres. Aujourd\'hui, il est l\'un des écrivains les plus aimés du Japon, et ses contes sont lus par des générations d\'écoliers japonais.'
  ],
  avant: {
    resume: 'Deux jeunes chasseurs de la ville se sont perdus dans la montagne. Ils ont faim, ils sont fatigués, et soudain une belle maison apparaît : un restaurant ! À la porte, une pancarte les invite à entrer. Mais ce restaurant a beaucoup de demandes à faire à ses clients…',
    conseils: [
      'Le livre réunit plusieurs contes courts : lis-en un par soir, comme une histoire avant de dormir.',
      'Le conte qui donne son titre au livre est court : lis-le d\'une traite, sans t\'arrêter en chemin.',
      'Miyazawa adore les bruits de la nature. Lis à voix haute les mots qui imitent le vent, les feuilles ou les animaux.',
      'Les titres changent d\'une traduction à l\'autre : ne t\'étonne pas si un conte porte un nom un peu différent.'
    ],
    personnages: [
      { nom: 'Les deux chasseurs', alias: 'deux jeunes messieurs de la ville', role: 'Ils viennent chasser pour s\'amuser, avec des fusils tout neufs, et ne connaissent pas grand-chose à la montagne.', emoji: '🎯' },
      { nom: 'Le restaurant', alias: 'une maison bien accueillante', role: 'Une belle maison au milieu des bois, avec des portes, des couloirs et beaucoup de pancartes.', emoji: '🏠' },
      { nom: 'Ichirō', alias: 'un garçon de la campagne', role: 'Dans un autre conte, il reçoit une bien étrange carte postale, envoyée par un chat sauvage.', emoji: '✉️' },
      { nom: 'Le chat sauvage', alias: 'un juge de la forêt', role: 'Il a un problème à régler entre les glands de la forêt et demande de l\'aide à Ichirō.', emoji: '🐈' }
    ],
    glossaire: [
      { mot: 'Ihatov', def: 'nom de pays imaginaire inventé par Miyazawa pour parler de sa région d\'Iwate, vue comme une terre de rêve' },
      { mot: 'pancarte', def: 'panneau sur lequel on écrit un avis ou une information pour les passants' },
      { mot: 'gland', def: 'fruit du chêne, petite noix lisse coiffée d\'une sorte de chapeau' },
      { mot: 'chasseur', def: 'personne qui poursuit les animaux sauvages pour les capturer' }
    ]
  },
  pendant: [
    { partie: 'Le restaurant', reperes: 'Le conte qui donne son titre au livre. Suis les deux chasseurs porte après porte. Observe comment ils réagissent à chaque nouvelle consigne, et ce qu\'ils imaginent derrière chaque nouvelle porte.' },
    { partie: 'Le chat sauvage et les glands', reperes: 'Ichirō part dans la forêt pour répondre à une invitation. Un conte drôle et poétique : écoute comme les glands se disputent, et demande-toi ce que tu aurais conseillé à la place d\'Ichirō.' },
    { partie: 'Les autres contes', reperes: 'Le recueil compte d\'autres contes où les arbres, les animaux et même le vent ont leur mot à dire. Choisis ton préféré, et note comment Miyazawa fait parler la nature.' }
  ],
  apres: {
    questions: [
      'Dans ces contes, la nature parle et réagit. Comment, d\'après toi, Miyazawa voulait-il qu\'on la regarde ?',
      'Quel conte t\'a le plus fait sourire ? Lequel t\'a semblé le plus mystérieux ?',
      'Invente un restaurant, une école ou un magasin un peu magique : quelles consignes afficherait-il à sa porte ?'
    ],
    aime: [
      { id: 'coupeur-bambous', pourquoi: 'Un autre conte japonais, beaucoup plus ancien, où le merveilleux surgit au milieu d\'une forêt de bambous.' },
      { id: 'histoires-comme-ca', pourquoi: 'Des contes drôles et inventifs où les animaux ont, eux aussi, beaucoup à dire.' }
    ],
    pasaime: [
      { id: 'alice', pourquoi: 'Trop court ? Une longue aventure absurde, avec un lapin pressé et un thé complètement fou.' },
      { id: 'winnie', pourquoi: 'Envie de douceur ? Un ourson gourmand et ses amis dans une forêt où tout finit bien.' }
    ]
  },
  quiz: [
    { q: 'Au restaurant, que les chasseurs doivent-ils étaler sur leur visage et leurs mains ?', choix: ['de la crème', 'de l\'huile', 'du miel', 'de la farine'], ok: 0 },
    { q: 'Qui envoie une carte postale à Ichirō ?', choix: ['un chat sauvage', 'un renard', 'un corbeau', 'un ours'], ok: 0 },
    { q: 'Comment Miyazawa appelait-il le pays rêvé de ses contes ?', choix: ['Ihatov', 'Iwate', 'Hokkaidō', 'Edo'], ok: 0 }
  ],
  carte: { nom: 'Kenji Miyazawa', dates: '1896-1933', fait: 'Professeur d\'agriculture, il voulait aider les paysans de sa région. Presque inconnu de son vivant, il est devenu l\'un des écrivains préférés des Japonais.' }
});
