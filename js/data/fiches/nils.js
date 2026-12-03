/** Fiche complète : Le Merveilleux Voyage de Nils Holgersson à travers la Suède (Selma Lagerlöf). */
LettresBank.fiche('nils', {
  auteur: [
    'Selma Lagerlöf naît en 1858 à Mårbacka, un domaine de la province du Värmland, en Suède. Enfant, elle écoute sa grand-mère raconter les légendes de la région. Plus tard, elle devient institutrice.',
    'En 1902, une association d\'instituteurs lui demande d\'écrire un livre de lecture pour les écoles. Il doit faire découvrir aux enfants la géographie, la nature et les traditions de tout leur pays.',
    'Elle se documente pendant plusieurs années et voyage à travers la Suède. Pour tout montrer, elle imagine un enfant qui survole le pays sur le dos d\'une oie. Le livre paraît en deux tomes, en 1906 et 1907.',
    'Le succès dépasse vite les écoles : le livre est traduit dans le monde entier. Pendant des années, Nils sur son oie a même figuré sur un billet de banque suédois.'
  ],
  avant: {
    resume: 'Dans le sud de la Suède, Nils, quatorze ans, est paresseux et pas très gentil avec les animaux. Un dimanche où il est seul à la ferme, il attrape un lutin dans un filet… et se retrouve aussi petit qu\'un pouce. Au même moment, des oies sauvages passent dans le ciel.',
    conseils: [
      'Le livre est long, mais chaque chapitre est presque une histoire à part. Tu peux le lire à ton rythme, par étapes.',
      'Il a été écrit pour apprendre la géographie de la Suède : garde une carte du pays à côté de toi, la lecture devient un vrai voyage.',
      'Certains passages décrivent longuement une région ou ses métiers. Si tu préfères l\'aventure, tu peux les survoler.',
      'Choisis une traduction complète : beaucoup d\'éditions ne gardent que quelques épisodes.'
    ],
    personnages: [
      { nom: 'Nils Holgersson', alias: 'un garçon devenu minuscule', role: 'Un garçon de quatorze ans qui n\'aime ni l\'école ni le travail. Devenu tout petit, il comprend la langue des animaux.', emoji: '👦' },
      { nom: 'Martin', alias: 'le jars blanc de la ferme', role: 'Un jars domestique qui rêve de partir avec les oies sauvages, même s\'il n\'a jamais volé loin.', emoji: '🪿' },
      { nom: 'Akka de Kebnekaise', alias: 'la vieille oie qui guide la troupe', role: 'Très âgée, sage et respectée. Elle connaît tous les chemins du ciel jusqu\'au nord du pays.', emoji: '🧭' },
      { nom: 'Smirre', alias: 'le renard', role: 'Un renard malin qui aimerait beaucoup attraper une oie sauvage.', emoji: '🦊' },
      { nom: 'Le lutin', alias: '« tomte » en suédois', role: 'Un petit être des légendes qui veille sur la ferme. Il n\'apprécie pas qu\'on se moque de lui.', emoji: '🧝' }
    ],
    glossaire: [
      { mot: 'jars', def: 'le mâle de l\'oie' },
      { mot: 'lutin', def: 'dans les légendes suédoises, petit être qui protège la ferme et ses animaux' },
      { mot: 'Laponie', def: 'grande région du nord de la Suède, froide et sauvage, où vit le peuple sami' },
      { mot: 'province', def: 'chacune des régions historiques de la Suède, comme la Scanie au sud ou le Värmland à l\'ouest' }
    ]
  },
  pendant: [
    { partie: 'Premier tome', reperes: 'Le voyage commence en Scanie, tout au sud, puis remonte vers le nord. Chaque chapitre fait découvrir une province : garde une carte sous les yeux et note les régions survolées. Observe aussi comment Nils se comporte avec ses nouveaux compagnons.' },
    { partie: 'Second tome', reperes: 'Le voyage continue à travers d\'autres provinces. Le livre mêle aventures, paysages et vieilles légendes du pays. Observe ce que Nils apprend au contact des animaux et des gens qu\'il croise.' }
  ],
  apres: {
    questions: [
      'Nils te plaît-il au début du livre ? Et ensuite ? Qu\'est-ce qui a changé pour toi ?',
      'Quelle région de la Suède aimerais-tu visiter après ta lecture, et pourquoi ?',
      'Si tu pouvais comprendre les animaux pendant une journée, à qui poserais-tu des questions ?'
    ],
    aime: [
      { id: 'livre-jungle', pourquoi: 'Des animaux qui parlent, qui ont leurs propres lois, et un enfant qui apprend à vivre parmi eux.' },
      { id: 'patins-argent', pourquoi: 'Un autre voyage à travers un pays du Nord, les Pays-Bas, au fil des canaux gelés.' },
      { id: 'trolls-hommes', pourquoi: 'Retrouve les lutins et les légendes suédoises de la même autrice.' }
    ],
    pasaime: [
      { id: 'kachtanka', pourquoi: 'Trop long ? Une histoire courte et tendre, celle d\'une petite chienne perdue dans une grande ville.' },
      { id: 'peter-pan', pourquoi: 'Trop de géographie ? Ici aussi on s\'envole, mais vers un pays imaginaire, sans carte ni leçon.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le jars qui emporte Nils ?', choix: ['Martin', 'Akka', 'Smirre', 'Holger'], ok: 0 },
    { q: 'Qui guide la troupe des oies sauvages ?', choix: ['Akka de Kebnekaise', 'Martin', 'Smirre', 'le lutin'], ok: 0 },
    { q: 'Quel animal est Smirre ?', choix: ['un renard', 'un loup', 'un lynx', 'un blaireau'], ok: 0 }
  ],
  carte: { nom: 'Selma Lagerlöf', dates: '1858-1940', fait: 'En 1909, elle devient la première femme à recevoir le prix Nobel de littérature.' }
});
