/** Fiche complète : La Classe volante (Erich Kästner). */
LettresBank.fiche('classe-volante', {
  auteur: [
    'Erich Kästner se met lui-même en scène dans ce livre. Au début, il raconte qu\'il doit écrire une histoire de Noël… en plein été ! Il s\'installe alors face à la Zugspitze, la plus haute montagne d\'Allemagne.',
    'Il connaît bien l\'école. À quatorze ans, il entre dans un établissement de Dresde qui forme les futurs instituteurs. Il le quitte avant la fin et devient écrivain.',
    'Le livre paraît en 1933. Cette année-là, les nazis prennent le pouvoir en Allemagne et font brûler des livres de Kästner. Cette histoire d\'amitié, elle, trouve quand même ses lecteurs.',
    'Les dessins sont de Walter Trier, qui avait déjà illustré Émile et les Détectives. Le roman a ensuite été adapté plusieurs fois au cinéma.'
  ],
  avant: {
    resume: 'Noël approche dans un internat de garçons, en Allemagne. Cinq amis répètent une pièce écrite par l\'un d\'eux, La Classe volante. Mais une nouvelle incroyable arrive : des élèves d\'une école rivale ont capturé un de leurs camarades !',
    conseils: [
      'Ne saute pas le début : l\'auteur y parle avec humour de ses vacances, puis l\'histoire commence.',
      'Il y a beaucoup de prénoms dans les premières pages. Garde la liste des personnages près de toi.',
      'L\'histoire se passe juste avant Noël : c\'est une lecture idéale pour le mois de décembre.',
      'Selon les traductions, les noms et les surnoms peuvent changer un peu.'
    ],
    personnages: [
      { nom: 'Martin Thaler', alias: 'le premier de la classe', role: 'Il ne supporte pas l\'injustice. Sa famille a très peu d\'argent.', emoji: '⚖️' },
      { nom: 'Johnny Trotz', alias: 'Jonathan, l\'auteur de la pièce', role: 'Un garçon calme, qui aime la poésie et rêve de devenir écrivain.', emoji: '✍️' },
      { nom: 'Matthias Selbmann', alias: 'Matz, le costaud', role: 'Il a toujours faim, veut devenir boxeur et protège son ami Uli.', emoji: '🥐' },
      { nom: 'Uli von Simmern', alias: 'le plus petit du groupe', role: 'Sensible et gentil, il aimerait être moins peureux.', emoji: '🧣' },
      { nom: 'Sebastian Frank', alias: 'celui qui lit des livres savants', role: 'Très intelligent, il aime se moquer, mais il est plus seul qu\'il n\'en a l\'air.', emoji: '🔬' },
      { nom: 'Johann Bökh', alias: '« Justus », le Juste en latin', role: 'Le professeur préféré des internes, parce qu\'il les comprend.', emoji: '🎓' }
    ],
    glossaire: [
      { mot: 'internat', def: 'école où les élèves dorment et prennent leurs repas, loin de leur famille' },
      { mot: 'répétition', def: 'séance où les acteurs s\'entraînent avant de jouer devant le public' },
      { mot: 'rival', def: 'qui cherche à gagner contre quelqu\'un d\'autre' },
      { mot: 'dictée', def: 'exercice où l\'on écrit, sans faute si possible, un texte lu à voix haute' }
    ]
  },
  pendant: [
    { partie: 'L\'avant-propos', reperes: 'L\'auteur te parle directement de lui et de son travail. Quel effet cela te fait-il, avant d\'entrer dans l\'histoire ?' },
    { partie: 'Les cinq amis', reperes: 'Les cinq amis entrent en scène. Cherche la qualité de chacun, et ce qui le rend parfois triste.' },
    { partie: 'La dispute des deux écoles', reperes: 'Entre les deux écoles, le ton monte. Demande-toi à chaque étape : aurait-on pu régler la dispute en parlant ?' },
    { partie: 'Les jours avant Noël', reperes: 'Noël est tout proche. Observe les petits gestes : qui remarque qu\'un camarade ne va pas bien ?' }
  ],
  apres: {
    questions: [
      'Faut-il se mettre en danger pour prouver qu\'on est courageux ? Trouve trois autres façons d\'avoir du courage.',
      'Qu\'est-ce qui fait de Justus un bon professeur, selon toi ?',
      'Lequel des cinq amis te ressemble le plus ?'
    ],
    aime: [
      { id: 'garcons-rue-paul', pourquoi: 'À Budapest, deux bandes de garçons se disputent un terrain de jeu, avec un grand sens de l\'honneur.' },
      { id: 'vacances-nicolas', pourquoi: 'Encore une joyeuse bande de copains, cette fois pendant les grandes vacances.' }
    ],
    pasaime: [
      { id: 'lettres-pere-noel', pourquoi: 'Trop de bagarres ? Un Noël tout en lettres et en dessins, envoyé du pôle Nord.' },
      { id: 'jim-bouton', pourquoi: 'L\'école ne t\'a pas fait rêver ? Pars au bout du monde à bord d\'une locomotive.' }
    ]
  },
  quiz: [
    { q: 'Où habite le mystérieux ami adulte des cinq garçons, un ancien médecin ?', choix: ['dans un vieux wagon de train', 'dans une cabane au fond du bois', 'sur une péniche', 'dans un phare'], ok: 0 },
    { q: 'Que prennent les élèves rivaux, en plus de leur prisonnier ?', choix: ['des cahiers de dictée', 'des costumes', 'des gâteaux', 'des luges'], ok: 0 },
    { q: 'Que veut devenir Matthias ?', choix: ['boxeur', 'médecin', 'écrivain', 'capitaine'], ok: 0 }
  ],
  carte: { nom: 'Erich Kästner', dates: '1899-1974', fait: 'Dans La Classe volante, il raconte qu\'il écrit son histoire de Noël en plein été, face à une montagne.' }
});
