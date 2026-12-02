/** Fiche complète : Le Popol Vuh (auteurs anonymes). */
LettresBank.fiche('popol-vuh', {
  auteur: [
    'Le Popol Vuh est le livre sacré des K\'iche\', un peuple maya des montagnes du Guatemala. Son nom veut à peu près dire « le livre du conseil » ou « le livre de la communauté ». Ses récits sont bien plus anciens que le texte écrit : ils se transmettaient par la parole, les chants et les images.',
    'Au milieu du XVIe siècle, une trentaine d\'années après l\'arrivée des Espagnols, des nobles k\'iche\' dont on ignore les noms décident de mettre ces récits par écrit, dans leur propre langue mais avec l\'alphabet latin. Ils voulaient sauver la mémoire de leur peuple à une époque où tout changeait.',
    'Ce manuscrit est perdu. Nous le connaissons grâce à un religieux espagnol, le dominicain Francisco Ximénez, qui l\'a recopié et traduit en espagnol au début du XVIIIe siècle, à Chichicastenango. Sa copie est aujourd\'hui conservée à Chicago.',
    'Au XIXe siècle, le texte est publié en Europe et traduit en français. Aujourd\'hui, le Popol Vuh est l\'un des trésors du Guatemala, et des Mayas k\'iche\' le lisent et le transmettent toujours.'
  ],
  avant: {
    resume: 'Au commencement, il n\'y a que le ciel immobile et la mer silencieuse. Les dieux créateurs se réunissent et décident de faire naître la terre, les montagnes, les animaux. Puis ils veulent créer des êtres capables de leur parler. Ce sera plus difficile que prévu…',
    conseils: [
      'Le début, sur la création du monde, est le plus facile d\'accès : commence par là, sans te presser.',
      'Les noms mayas sont longs et nombreux. Ne cherche pas à tout retenir : suis surtout les créateurs et les jumeaux.',
      'Lis l\'histoire des jumeaux comme une suite d\'épreuves : à chaque fois, demande-toi quelle ruse ils vont trouver.',
      'La dernière partie raconte l\'histoire des familles k\'iche\'. Tu peux la survoler à la première lecture.'
    ],
    personnages: [
      { nom: 'Tepeu et Gucumatz', alias: 'les créateurs ; Gucumatz est le Serpent à plumes', role: 'Deux des dieux qui réfléchissent ensemble à la façon de créer le monde et les êtres vivants.', emoji: '🐍' },
      { nom: 'Cœur du Ciel', alias: 'appelé aussi Huracán', role: 'Le dieu du ciel et de l\'orage, qui participe à la création aux côtés des autres créateurs.', emoji: '⚡' },
      { nom: 'Vucub Caquix', alias: 'Sept-Ara, l\'oiseau orgueilleux', role: 'Un grand oiseau tout brillant qui se vante d\'être le soleil et la lune du monde.', emoji: '🦜' },
      { nom: 'Hunahpu', alias: 'Hunahpú, l\'un des jumeaux', role: 'Un jeune héros plein de ruse et d\'adresse, toujours avec son frère.', emoji: '🏐' },
      { nom: 'Xbalanque', alias: 'Ixbalanqué, l\'autre jumeau', role: 'Le frère de Hunahpu. À deux, ils déjouent les pièges des puissants.', emoji: '🏐' }
    ],
    glossaire: [
      { mot: 'K\'iche\'', def: 'peuple maya des hautes terres du Guatemala, qui parle une langue du même nom' },
      { mot: 'Xibalba', def: 'le monde souterrain des récits mayas, gouverné par des seigneurs redoutables' },
      { mot: 'jeu de balle', def: 'sport sacré des Mayas, où l\'on renvoie une lourde balle de caoutchouc sans utiliser les mains' },
      { mot: 'maïs', def: 'céréale venue d\'Amérique, nourriture principale des Mayas depuis des milliers d\'années' }
    ]
  },
  pendant: [
    { partie: 'La création du monde', reperes: 'Les dieux font naître la terre et les animaux, puis tentent de créer des êtres qui sauront les honorer. Compare chaque essai : de quelle matière est-il fait, et qu\'est-ce qui lui manque ?' },
    { partie: 'L\'oiseau orgueilleux', reperes: 'Les jumeaux entrent en scène face à Vucub Caquix, qui se croit le maître du monde. Observe comment l\'orgueil est puni par la ruse plutôt que par la force.' },
    { partie: 'Les jumeaux et Xibalba', reperes: 'L\'histoire remonte aux parents des jumeaux, puis suit les deux frères jusqu\'au jeu de balle contre les seigneurs du monde souterrain. Chaque épreuve est une énigme : cherche la ruse avant de la lire.' },
    { partie: 'Les hommes de maïs', reperes: 'Les créateurs reprennent leur travail. Puis le livre raconte l\'histoire des premiers ancêtres des K\'iche\' et de leurs familles. Remarque le lien entre le maïs et la vie des hommes.' }
  ],
  apres: {
    questions: [
      'Les dieux se trompent et recommencent plusieurs fois. Que penses-tu de dieux qui doivent faire des essais, comme un artisan ?',
      'Pourquoi, selon toi, le maïs tient-il une place si importante dans ce livre ?',
      'Des nobles k\'iche\' ont écrit ce livre pour sauver la mémoire de leur peuple. Quelle histoire de ta famille ou de ta région aimerais-tu sauver de l\'oubli ?'
    ],
    aime: [
      { id: 'kojiki', pourquoi: 'Un autre livre très ancien qui raconte la naissance du monde et des dieux, cette fois au Japon.' },
      { id: 'metamorphoses', pourquoi: 'Si les créations et les transformations t\'ont plu : Ovide raconte comment le monde ne cesse de changer.' }
    ],
    pasaime: [
      { id: 'legendes-australie', pourquoi: 'Trop de noms difficiles ? Des récits courts et simples sur l\'origine des animaux.' },
      { id: 'contes-tanglewood', pourquoi: 'Envie de mythes racontés plus simplement ? Des légendes grecques contées à des enfants, avec humour.' }
    ]
  },
  quiz: [
    { q: 'De quoi sont faits les humains que les dieux réussissent enfin à créer ?', choix: ['de maïs', 'de bois', 'de boue', 'de pierre'], ok: 0 },
    { q: 'Comment s\'appelle le monde souterrain ?', choix: ['Xibalba', 'Tulan', 'Huracán', 'Gucumatz'], ok: 0 },
    { q: 'À quel jeu les jumeaux sont-ils si habiles ?', choix: ['le jeu de balle', 'les échecs', 'la course de canots', 'le tir à l\'arc'], ok: 0 }
  ],
  carte: { nom: 'Les auteurs du Popol Vuh', dates: 'vers 1550', fait: 'Des nobles mayas k\'iche\' restés anonymes ont écrit ce livre dans leur langue, avec l\'alphabet latin, pour préserver la mémoire de leur peuple.' }
});
