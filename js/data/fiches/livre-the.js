/** Fiche complète : Le Livre du thé (Okakura Kakuzō). */
LettresBank.fiche('livre-the', {
  auteur: [
    'Okakura Kakuzō naît en 1863 à Yokohama, un port japonais ouvert aux navires étrangers. Enfant, il y apprend l\'anglais, ce qui est encore rare au Japon. On le connaît aussi sous son nom de plume, Okakura Tenshin.',
    'Jeune homme, il travaille avec l\'Américain Ernest Fenollosa pour recenser et protéger les trésors d\'art anciens des temples japonais. Il participe ensuite à la création de l\'École des beaux-arts de Tokyo.',
    'Plus tard, il partage sa vie entre le Japon et les États-Unis, où il s\'occupe des collections d\'art chinois et japonais du Musée des beaux-arts de Boston. Il voit combien les Occidentaux connaissent mal l\'Asie.',
    'Il écrit Le Livre du thé directement en anglais, pour eux. Le livre paraît à New York en 1906. Traduit dans de nombreuses langues, il reste l\'une des portes d\'entrée les plus aimées vers la culture japonaise.'
  ],
  avant: {
    resume: 'Pourquoi tout un livre sur une tasse de thé ? Parce que, pour Okakura, la façon de préparer et de boire le thé contient une sagesse entière : l\'amour de la simplicité, de la nature et de l\'instant présent. En sept courts chapitres, il l\'explique aux lecteurs d\'Occident.',
    conseils: [
      'Ce n\'est pas un roman : c\'est un essai. Lis un chapitre à la fois, comme on boit une tasse, sans te presser.',
      'Okakura écrit avec humour, parfois avec malice, sur les Occidentaux. Repère ces petites piques : elles sont voulues.',
      'Choisis une traduction avec quelques notes : beaucoup de noms chinois et japonais y sont expliqués.',
      'Pourquoi ne pas lire un chapitre en buvant toi-même une tasse de thé, dans le calme ?'
    ],
    personnages: [
      { nom: 'Okakura Kakuzō', alias: 'l\'auteur, qui parle au lecteur', role: 'Un guide savant et souriant, qui sert de pont entre le Japon et l\'Occident.', emoji: '🍵' },
      { nom: 'Lu Yu', alias: 'poète chinois du VIIIe siècle', role: 'Il vit en Chine sous la dynastie Tang. Il est l\'auteur du premier grand livre consacré au thé.', emoji: '📜' },
      { nom: 'Lao-tseu', alias: 'aussi écrit Laozi', role: 'Le vieux sage chinois à l\'origine du taoïsme, une pensée qu\'Okakura relie à l\'esprit du thé.', emoji: '☯️' },
      { nom: 'Sen no Rikyū', alias: 'Rikyū, maître de thé du XVIe siècle', role: 'Le plus célèbre des maîtres de thé japonais. Plusieurs histoires du livre montrent son goût très sûr.', emoji: '🌸' }
    ],
    glossaire: [
      { mot: 'cérémonie du thé', def: 'rituel japonais où l\'on prépare et sert le thé selon des gestes précis, dans le calme et l\'attention' },
      { mot: 'teaïsme', def: 'nom qu\'Okakura donne à une manière de vivre qui cherche la beauté dans les choses simples du quotidien' },
      { mot: 'taoïsme', def: 'pensée chinoise venue de Lao-tseu, qui invite à suivre le cours naturel des choses' },
      { mot: 'zen', def: 'courant du bouddhisme qui met au centre la méditation et l\'attention au moment présent' },
      { mot: 'tokonoma', def: 'petite niche d\'une pièce japonaise où l\'on expose une fleur ou une peinture' }
    ]
  },
  pendant: [
    { partie: 'Une tasse pour tous', reperes: 'Le premier chapitre. Okakura explique pourquoi l\'Orient et l\'Occident se comprennent si mal, et ce que le thé pourrait changer. Note ce qu\'il appelle le culte de l\'imparfait.' },
    { partie: 'Histoire et pensées du thé', reperes: 'Le thé bouilli, puis battu, puis infusé : trois époques de la Chine. Ensuite, le taoïsme et le zen. Cherche les liens qu\'Okakura fait entre une manière de boire et une manière de penser.' },
    { partie: 'La chambre de thé et l\'art', reperes: 'Une petite pièce presque vide, où rien n\'est symétrique. Puis une réflexion sur la façon de regarder une œuvre d\'art. Ne manque pas l\'histoire de la harpe que personne ne savait faire chanter.' },
    { partie: 'Les fleurs et les maîtres', reperes: 'Un chapitre entier sur les fleurs, puis l\'influence des maîtres de thé sur la vie japonaise : jardins, maisons, céramique. Observe comment un seul art finit par toucher tous les autres.' }
  ],
  apres: {
    questions: [
      'Okakura trouve de la beauté dans ce qui est imparfait ou inachevé. Connais-tu un objet ou un lieu qui te plaît justement pour cela ?',
      'As-tu un petit rituel du quotidien, un repas, une boisson, un moment, qui compte pour toi ? Qu\'est-ce qui le rend précieux ?',
      'Okakura voulait que l\'Orient et l\'Occident se comprennent mieux. Une tasse de thé peut-elle vraiment rapprocher les gens ?'
    ],
    aime: [
      { id: 'sente-etroite', pourquoi: 'Encore le Japon de la simplicité : le poète Bashō marche sur les routes du Nord et note ce qu\'il voit en courts poèmes.' },
      { id: 'notes-chevet', pourquoi: 'Encore du Japon raffiné : une dame de la cour note les petites choses belles ou agaçantes de ses journées.' }
    ],
    pasaime: [
      { id: 'botchan', pourquoi: 'Trop d\'idées, pas assez d\'histoire ? Un roman japonais drôle et vif, sur un jeune professeur têtu.' },
      { id: 'festin-babette', pourquoi: 'Envie d\'un récit plutôt que d\'un essai ? Un repas inoubliable, raconté comme un conte.' }
    ]
  },
  quiz: [
    { q: 'Dans quelle langue Okakura a-t-il écrit Le Livre du thé ?', choix: ['en anglais', 'en japonais', 'en chinois', 'en français'], ok: 0 },
    { q: 'À quel art Okakura consacre-t-il tout un chapitre, en plus du thé ?', choix: ['l\'art des fleurs', 'le tir à l\'arc', 'la calligraphie', 'la cuisine'], ok: 0 },
    { q: 'Que fait Rikyū quand son fils a fini de balayer parfaitement l\'allée du jardin ?', choix: ['il secoue un arbre pour semer des feuilles', 'il ratisse le sable en grands cercles', 'il pose une lanterne près du chemin', 'il plante une fleur au bord de l\'allée'], ok: 0 }
  ],
  carte: { nom: 'Okakura Kakuzō', dates: '1863-1913', fait: 'Il a écrit en anglais pour faire comprendre l\'art et la pensée de l\'Asie aux lecteurs d\'Europe et d\'Amérique.' }
});
