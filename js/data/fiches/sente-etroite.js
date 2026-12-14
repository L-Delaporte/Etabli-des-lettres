/** Fiche complète : La Sente étroite du Bout-du-Monde (Matsuo Bashō). */
LettresBank.fiche('sente-etroite', {
  auteur: [
    'Matsuo Bashō naît en 1644 dans la province d\'Iga, au Japon, dans une famille de samouraïs modestes. Jeune homme, il sert un jeune seigneur avec qui il partage le goût de la poésie. Puis il s\'installe à Edo, l\'actuelle Tokyo, où il devient un maître respecté.',
    'Il vit simplement, dans une petite cabane au bord de la rivière. Un disciple y plante un bananier, en japonais « bashō » : le poète en fait son nom.',
    'Au printemps 1689, à 45 ans, il part à pied vers le nord du Japon avec son disciple Sora. Il veut voir les lieux chantés par les poètes d\'autrefois, surtout le moine-poète Saigyō, qu\'il admire. Le voyage dure environ cinq mois.',
    'Bashō retravaille son carnet pendant des années. Le livre ne paraît qu\'en 1702, après sa mort. Il est devenu l\'un des textes les plus aimés du Japon : le long de sa route, des pierres gravées rappellent ses poèmes.'
  ],
  avant: {
    resume: 'Un vieux poète laisse sa cabane à d\'autres, raccommode son pantalon et prend la route avec un ami. Devant lui, des centaines de kilomètres de chemins de montagne, de temples et de rivages, vers le nord lointain du Japon. À chaque étape, un poème.',
    conseils: [
      'Le livre est court, mais il ne se lit pas vite : une ou deux étapes à la fois suffisent.',
      'Lis chaque haïku deux fois, à voix haute, puis ferme les yeux pour voir l\'image.',
      'Suis le trajet sur une carte du Japon : tous les lieux existent, et beaucoup se visitent encore.',
      'Choisis une traduction qui donne quelques notes : Bashō fait souvent allusion à des poètes plus anciens.'
    ],
    personnages: [
      { nom: 'Bashō', alias: 'Matsuo Bashō, c\'est lui qui raconte', role: 'Un poète âgé et fragile, mais décidé à voir de ses yeux les lieux célèbres des poèmes anciens.', emoji: '🧳' },
      { nom: 'Sora', alias: 'Kawai Sora, son disciple', role: 'Son compagnon de route. Il s\'occupe du voyage et écrit lui aussi des haïkus.', emoji: '🎒' },
      { nom: 'Saigyō', alias: 'moine-poète du XIIe siècle', role: 'Il n\'est pas du voyage, mais Bashō marche sur ses traces et pense souvent à lui.', emoji: '📜' },
      { nom: 'Les hôtes', alias: 'amis, disciples et inconnus du chemin', role: 'Ceux qui accueillent les voyageurs pour une nuit ou plusieurs jours, et partagent avec eux des poèmes.', emoji: '🏮' }
    ],
    glossaire: [
      { mot: 'haïku', def: 'poème japonais très court, de trois vers (5, 7 et 5 syllabes), qui saisit un instant de nature' },
      { mot: 'haibun', def: 'texte japonais qui mêle récit en prose et haïkus' },
      { mot: 'mot de saison', def: 'mot qui indique à quelle saison se passe un haïku : cerisiers, cigales, neige…' },
      { mot: 'Edo', def: 'ancien nom de Tokyo, la ville d\'où part Bashō' }
    ]
  },
  pendant: [
    { partie: 'Le départ', reperes: 'Les adieux à Edo et les premières étapes vers le nord, jusqu\'à la barrière de Shirakawa, porte des provinces lointaines. Observe comment Bashō mêle ses impressions, ses souvenirs de lectures et ses poèmes.' },
    { partie: 'Matsushima et Hiraizumi', reperes: 'Une baie semée d\'îles couvertes de pins, puis les ruines d\'une ville jadis puissante. Ici, Bashō réfléchit au temps qui passe : note comment un paysage lui fait penser au passé.' },
    { partie: 'Les montagnes', reperes: 'Le temple de la montagne, le fleuve Mogami, les monts sacrés de Dewa. Cherche les haïkus où un seul son, comme le chant des cigales, suffit à dire tout un paysage.' },
    { partie: 'La côte de l\'ouest', reperes: 'La route longe la mer du Japon, vers le sud. Repère les poèmes de mer et de ciel nocturne, et la façon dont le récit change de rythme à l\'approche du but.' }
  ],
  apres: {
    questions: [
      'Quel haïku t\'est resté en tête ? Essaie d\'expliquer quelle image il fait naître chez toi.',
      'Bashō voyage pour voir des lieux décrits par d\'autres poètes. Quel lieu aimerais-tu voir de tes yeux, et pourquoi ?',
      'Essaie d\'écrire un haïku sur un instant de ta journée. Qu\'as-tu choisi de garder, et de laisser de côté ?'
    ],
    aime: [
      { id: 'poemes-li-bai', pourquoi: 'Bashō admirait les poètes chinois : Li Bai chante lui aussi la lune, les montagnes et les voyages.' },
      { id: 'voyage-ane', pourquoi: 'Un autre voyage à pied, à travers les Cévennes, avec des nuits à la belle étoile et une ânesse têtue.' }
    ],
    pasaime: [
      { id: 'tour-du-monde', pourquoi: 'Trop contemplatif ? Ici, un voyage à toute vitesse, avec un pari et une course contre la montre.' },
      { id: 'nils', pourquoi: 'Envie d\'une vraie histoire ? Un tour de la Suède vu du ciel, avec des personnages et des aventures.' }
    ]
  },
  quiz: [
    { q: 'D\'après le premier haïku du livre, que verra-t-on dans la cabane que Bashō a quittée ?', choix: ['des poupées', 'des livres', 'des lanternes', 'des pinceaux'], ok: 0 },
    { q: 'Comment s\'appelle le compagnon de route de Bashō ?', choix: ['Sora', 'Saigyō', 'Genji', 'Kaguya'], ok: 0 },
    { q: 'Vers quelle région du Japon Bashō part-il à pied ?', choix: ['le nord', 'le sud', 'les îles de l\'ouest', 'la capitale impériale'], ok: 0 }
  ],
  carte: { nom: 'Matsuo Bashō', dates: '1644-1694', fait: 'Son nom de poète vient d\'un bananier, « bashō » en japonais, planté par un disciple près de sa cabane.' }
});
