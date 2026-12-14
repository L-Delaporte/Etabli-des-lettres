/** Fiche complète : Nous, les enfants du village Boucan (Astrid Lindgren). */
LettresBank.fiche('village-boucan', {
  auteur: [
    'Astrid Lindgren a grandi dans une ferme du sud de la Suède. Avec son frère et ses sœurs, elle jouait partout : dans le foin, dans les arbres, au milieu des champs.',
    'En 1947, deux ans après Fifi Brindacier, elle publie ce livre très différent. Ici, pas de fillette à la force incroyable : seulement de vrais jeux d\'enfants, qu\'elle connaissait bien.',
    'Le livre a eu plusieurs suites et des adaptations au cinéma. Il a été traduit dans des dizaines de langues.'
  ],
  avant: {
    resume: 'Lisa a sept ans, bientôt huit. Elle habite un village si petit qu\'il n\'a que trois fermes, toutes en rang. Heureusement, il y a des enfants dans chacune. Avec ses deux frères et ses voisins, Lisa ne s\'ennuie jamais, et c\'est elle qui te raconte tout.',
    conseils: [
      'Chaque chapitre est une petite histoire. Tu peux en lire un par jour, sans te presser.',
      'Il n\'y a ni méchant ni grand mystère : le plaisir vient des jeux, des fêtes et des disputes pour rire.',
      'C\'est un très bon livre à lire à voix haute à un plus petit que toi.',
      'Les prénoms et le nom du village changent selon les traductions. Dessine un plan des trois fermes pour t\'y retrouver.'
    ],
    personnages: [
      { nom: 'Lisa', alias: 'la narratrice', role: 'La plus jeune de sa famille. Elle observe tout et dit franchement ce qu\'elle pense.', emoji: '👧' },
      { nom: 'Lasse et Bosse', alias: 'les grands frères de Lisa', role: 'Ils ont neuf et huit ans, courent vite et adorent taquiner leur sœur.', emoji: '👦' },
      { nom: 'Britta et Anna', alias: 'deux sœurs, les voisines de Lisa', role: 'Les amies de Lisa, toujours partantes pour un nouveau jeu.', emoji: '👭' },
      { nom: 'Olle', alias: 'le voisin de l\'autre ferme', role: 'Un garçon du même âge que les autres, qui partage tous leurs jeux.', emoji: '🧒' },
      { nom: 'Le grand-père', alias: 'le grand-père de Britta et Anna', role: 'Si gentil que tous les enfants du village le considèrent comme leur grand-père.', emoji: '👴' }
    ],
    glossaire: [
      { mot: 'boucan', def: 'grand bruit, vacarme (mot familier)' },
      { mot: 'hameau', def: 'groupe de quelques maisons, plus petit qu\'un village' },
      { mot: 'grenier à foin', def: 'partie haute de la grange, où l\'on garde l\'herbe séchée pour les animaux' }
    ]
  },
  pendant: [
    { partie: 'Les premiers chapitres', reperes: 'Lisa présente son village, ses frères et ses voisins, puis te raconte son anniversaire. Remarque comme elle te parle, un peu comme à une amie.' },
    { partie: 'Au fil des jours', reperes: 'Jeux, école, travaux de la ferme et fêtes se succèdent. Cherche ce qui a changé depuis cette époque, et ce qui est resté pareil.' }
  ],
  apres: {
    questions: [
      'Quel jeu des enfants du village aimerais-tu essayer avec tes amis ?',
      'Préférerais-tu vivre dans un tout petit village ou dans une grande ville ? Pourquoi ?',
      'Raconte une journée de ta vie à la manière de Lisa.'
    ],
    aime: [
      { id: 'enfants-chemin-fer', pourquoi: 'Des frères et sœurs s\'installent à la campagne et inventent leurs journées près d\'une voie ferrée.' },
      { id: 'totto-chan', pourquoi: 'Une autre petite fille joyeuse et bavarde, au Japon, dans une école installée dans des wagons.' }
    ],
    pasaime: [
      { id: 'academie-kleks', pourquoi: 'Trop ordinaire ? Entre dans une école où les leçons sont toutes plus folles les unes que les autres.' },
      { id: 'jim-bouton', pourquoi: 'Pas assez d\'aventure ? Pars en mer avec une locomotive, vers des pays inconnus.' }
    ]
  },
  quiz: [
    { q: 'Quel cadeau d\'anniversaire Lisa trouve-t-elle le plus beau ?', choix: ['une chambre à elle', 'un petit chien', 'une bicyclette', 'une poupée'], ok: 0 },
    { q: 'Comment Lisa et ses voisines s\'envoient-elles des messages de leurs fenêtres ?', choix: ['avec une boîte sur une ficelle', 'avec un pigeon voyageur', 'par le facteur du village', 'avec des drapeaux colorés'], ok: 0 },
    { q: 'Où se trouve la ferme de Lisa ?', choix: ['entre les deux autres', 'au sommet d\'une colline', 'sur une île', 'de l\'autre côté de la forêt'], ok: 0 }
  ],
  carte: { nom: 'Astrid Lindgren', dates: '1907-2002', fait: 'Le village Boucan s\'inspire de Sevedstorp, le hameau suédois où son père a grandi. Ses trois maisons existent toujours.' }
});
