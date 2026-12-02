/** Fiche complète : Kachtanka (Anton Tchekhov). */
LettresBank.fiche('kachtanka', {
  auteur: [
    'Anton Tchekhov naît en 1860 à Taganrog, un port du sud de la Russie, au bord de la mer d\'Azov. Son grand-père était un serf, un paysan qui n\'était pas libre, et qui a racheté sa liberté.',
    'Étudiant en médecine à Moscou, il écrit de petites histoires drôles pour des journaux afin d\'aider sa famille. Il les signe de surnoms amusants, comme « Antocha Tchékhonté ». Il devient médecin, mais continue d\'écrire toute sa vie.',
    'Kachtanka paraît d\'abord dans un journal de Saint-Pétersbourg en 1887, puis en petit livre quelques années plus tard. Depuis, il est lu par les enfants comme par les adultes.',
    'Tchekhov aimait beaucoup les animaux. Il a eu deux teckels, à qui il avait donné, pour s\'amuser, des noms de médicaments : Brom et Khina, c\'est-à-dire « Brome » et « Quinine ».'
  ],
  avant: {
    resume: 'Kachtanka est une jeune chienne rousse qui ressemble un peu à un renard. Un soir d\'hiver, dans une grande ville russe, elle perd son maître au milieu de la foule. Seule dans la neige, elle ne sait plus où aller. Un inconnu s\'arrête devant elle.',
    conseils: [
      'La nouvelle est courte, en sept petits chapitres : tu peux la lire en une ou deux soirées.',
      'Tout est vu par les yeux de Kachtanka, qui ne comprend pas toujours ce que font les humains. Amuse-toi à deviner ce qu\'elle ne comprend pas.',
      'Les noms russes ont parfois plusieurs orthographes selon les traductions : ne t\'en inquiète pas.',
      'Choisis une traduction complète faite depuis le russe, plutôt qu\'une version raccourcie.'
    ],
    personnages: [
      { nom: 'Kachtanka', alias: 'Kashtanka, « Châtaigne » ; plus tard appelée « Tante »', role: 'Une jeune chienne rousse, curieuse et attachante, perdue dans la ville.', emoji: '🐕' },
      { nom: 'Louka Alexandrytch', alias: 'Luka Aleksandrovitch, le menuisier', role: 'Le premier maître de Kachtanka, un artisan qui fabrique des meubles.', emoji: '🪚' },
      { nom: 'L\'inconnu', alias: 'un clown de cirque', role: 'Un homme doux et patient, qui vit avec une drôle de compagnie d\'animaux.', emoji: '🤡' },
      { nom: 'Ivan Ivanytch', alias: 'Ivan Ivanovitch, le jars', role: 'Un grand jars très poli, qui fait de longs discours auxquels personne ne comprend rien.', emoji: '🪿' },
      { nom: 'Fiodor Timoféitch', alias: 'Fédor Timoféïévitch, le chat', role: 'Un vieux chat un peu grincheux, qui aime surtout dormir.', emoji: '🐈' },
      { nom: 'Havronia Ivanovna', alias: 'Khavronia Ivanovna, la truie', role: 'Une grosse truie, paisible et bonne camarade.', emoji: '🐖' }
    ],
    glossaire: [
      { mot: 'menuisier', def: 'artisan qui travaille le bois pour faire des meubles, des portes ou des fenêtres' },
      { mot: 'jars', def: 'le mâle de l\'oie' },
      { mot: 'dressage', def: 'apprentissage par lequel on enseigne à un animal à obéir ou à faire des tours' },
      { mot: 'piste', def: 'au cirque, l\'espace rond au centre où se donne le spectacle' }
    ]
  },
  pendant: [
    { partie: 'Perdue dans la ville', reperes: 'Les premiers chapitres : la vie avec le menuisier, puis la soirée où tout bascule. Observe comment Tchekhov nous fait sentir le froid, la peur et la faim à travers une chienne.' },
    { partie: 'Une drôle de maison', reperes: 'La découverte de la maison de l\'inconnu et de ses pensionnaires. Note les habitudes de chaque animal, et la façon dont Kachtanka apprend ses premiers tours.' },
    { partie: 'Les lumières du cirque', reperes: 'Les derniers chapitres approchent du grand soir. Laisse-toi guider par ce que Kachtanka ressent : les odeurs, les bruits, les lumières.' }
  ],
  apres: {
    questions: [
      'Kachtanka a vécu chez deux maîtres très différents. Qu\'est-ce qui compte le plus pour elle, à ton avis ?',
      'Raconter une histoire du point de vue d\'un animal, qu\'est-ce que cela change ? Essaie d\'imaginer une scène vue par ton animal préféré.',
      'Quel moment du récit t\'a le plus ému, ou le plus amusé ? Pourquoi ?'
    ],
    aime: [
      { id: 'dachenka', pourquoi: 'La vie d\'une petite chienne racontée avec tendresse et humour par un grand écrivain tchèque.' },
      { id: 'memoires-ane', pourquoi: 'Un âne raconte lui-même sa vie et ses maîtres successifs, avec beaucoup de malice.' }
    ],
    pasaime: [
      { id: 'winnie', pourquoi: 'Trop mélancolique ? Un ourson et ses amis de la forêt, dans des histoires pleines de fantaisie.' },
      { id: 'livre-jungle', pourquoi: 'Envie de plus d\'aventure ? Un petit d\'homme élevé par les loups, au cœur de la jungle indienne.' }
    ]
  },
  quiz: [
    { q: 'Quel est le métier du nouveau maître de Kachtanka ?', choix: ['clown de cirque', 'menuisier', 'cocher', 'boulanger'], ok: 0 },
    { q: 'Quel animal est Ivan Ivanytch ?', choix: ['un jars', 'un chat', 'un cochon', 'un chien'], ok: 0 },
    { q: 'Quel nom le nouveau maître donne-t-il à Kachtanka ?', choix: ['Tante', 'Rousse', 'Princesse', 'Moustache'], ok: 0 }
  ],
  carte: { nom: 'Anton Tchekhov', dates: '1860-1904', fait: 'Médecin de métier, il a écrit des centaines de nouvelles et de grandes pièces de théâtre, comme La Cerisaie.' }
});
