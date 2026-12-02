/** Fiche complète : Contes (Hans Christian Andersen). */
LettresBank.fiche('contes-andersen', {
  auteur: [
    'Hans Christian Andersen naît en 1805 à Odense, au Danemark. Son père est cordonnier, sa famille est très pauvre. À quatorze ans, il part seul pour Copenhague : il rêve de devenir chanteur, danseur ou comédien.',
    'Après des débuts difficiles, il écrit des poèmes, des pièces et des romans. En 1835, il publie un petit cahier de contes racontés pour les enfants. Les premiers reprennent des histoires entendues quand il était petit ; ensuite, il invente lui-même la plupart de ses contes.',
    'Il en écrit plus de cent cinquante, jusqu\'à la fin de sa vie. Grand voyageur, il parcourt l\'Europe et devient célèbre bien au-delà du Danemark.',
    'Aujourd\'hui, une statue de la Petite Sirène, posée sur un rocher du port de Copenhague, attire des visiteurs du monde entier.'
  ],
  avant: {
    resume: 'Un soldat de plomb qui n\'a qu\'une jambe, un petit canard pas comme les autres, un empereur qui adore les beaux habits, une fillette pas plus haute qu\'un pouce… Chez Andersen, les jouets, les fleurs et les objets ont une âme, et le merveilleux se cache dans la vie de tous les jours.',
    conseils: [
      'Commence par les contes courts et malicieux avant de lire les plus longs.',
      'Certains contes sont graves et émouvants. Garde-les pour un moment calme, et parles-en si tu veux.',
      'La Reine des neiges est un long conte en sept histoires : lis-en une par soir.',
      'Choisis une traduction complète faite depuis le danois : Andersen écrit avec beaucoup de poésie.'
    ],
    personnages: [
      { nom: 'Le vilain petit canard', alias: 'le dernier sorti de l\'œuf', role: 'Il ne ressemble pas à ses frères et sœurs. Dans la basse-cour, on se moque de lui.', emoji: '🦢' },
      { nom: 'Le soldat de plomb', alias: 'l\'intrépide soldat sur une jambe', role: 'Un jouet fondu dans une vieille cuillère. Il admire une petite danseuse de papier.', emoji: '💂' },
      { nom: 'L\'empereur', alias: 'le héros des « Habits neufs »', role: 'Il passe son temps à changer de vêtements. Deux étrangers lui promettent un tissu extraordinaire.', emoji: '👑' },
      { nom: 'Poucette', alias: 'pas plus grande qu\'un pouce', role: 'Une toute petite fille née dans une fleur, qui dort dans une coquille de noix.', emoji: '🌷' },
      { nom: 'Gerda et Kay', alias: 'Kay s\'écrit aussi Kai selon les traductions', role: 'Deux enfants voisins et inséparables, qui cultivent des roses entre leurs fenêtres.', emoji: '🌹' }
    ],
    glossaire: [
      { mot: 'intrépide', def: 'qui n\'a peur de rien et ne recule devant aucun danger' },
      { mot: 'tisserand', def: 'artisan qui fabrique du tissu en croisant des fils sur un métier' },
      { mot: 'rossignol', def: 'petit oiseau brun dont le chant, très beau, s\'entend souvent la nuit' },
      { mot: 'ramoneur', def: 'personne qui nettoie l\'intérieur des cheminées' }
    ]
  },
  pendant: [
    { partie: 'Contes malicieux', reperes: 'La Princesse au petit pois, Les Habits neufs de l\'empereur, Ce que fait le vieux est toujours bien fait. Des contes courts qui font sourire. Repère de qui Andersen se moque gentiment.' },
    { partie: 'Les objets vivants', reperes: 'L\'Intrépide Soldat de plomb, La Bergère et le Ramoneur, La Théière. Les jouets et les objets de la maison pensent et rêvent. Regarde autour de toi : quel objet aurait une histoire à raconter ?' },
    { partie: 'Bêtes et fleurs', reperes: 'Le Vilain Petit Canard, Poucette, Le Rossignol. La nature est au cœur de ces contes. Observe les saisons qui passent, et ce que les héros apprennent en chemin.' },
    { partie: 'La Reine des neiges', reperes: 'Le plus long conte du recueil, en sept histoires, comme un petit roman. Note les personnes et les animaux que l\'on croise, histoire après histoire.' }
  ],
  apres: {
    questions: [
      'Quel objet de ta maison aimerais-tu entendre parler ? Que raconterait-il ?',
      'Plusieurs héros d\'Andersen sont différents des autres. Que penses-tu de la façon dont on les traite ?',
      'Ces contes te semblent-ils plutôt gais ou plutôt tristes ? Lequel t\'a le plus touché ?'
    ],
    aime: [
      { id: 'casse-noisette', pourquoi: 'Encore des jouets qui s\'animent : une nuit de Noël, des poupées et des soldats prennent vie.' },
      { id: 'roi-riviere-or', pourquoi: 'Un conte de fées anglais du XIXe siècle, avec un jeune héros au grand cœur et ses deux frères aînés, très avares.' }
    ],
    pasaime: [
      { id: 'chat-perche', pourquoi: 'Trop mélancolique ? Des contes drôles et lumineux dans une ferme où les animaux parlent.' },
      { id: 'munchhausen', pourquoi: 'Envie de rire franchement ? Un baron raconte des exploits si exagérés que personne ne peut les croire.' }
    ]
  },
  quiz: [
    { q: 'Dans quoi dort la petite Poucette ?', choix: ['une coquille de noix', 'une boîte d\'allumettes', 'un dé à coudre', 'une tasse de thé'], ok: 0 },
    { q: 'Combien de jambes a l\'intrépide soldat de plomb ?', choix: ['une seule', 'deux', 'trois', 'aucune'], ok: 0 },
    { q: 'Dans « La Reine des neiges », comment s\'appelle l\'amie de Kay ?', choix: ['Gerda', 'Poucette', 'Greta', 'Karen'], ok: 0 }
  ],
  carte: { nom: 'Hans Christian Andersen', dates: '1805-1875', fait: 'Le jour de sa naissance, le 2 avril, est devenu la Journée internationale du livre pour enfants.' }
});
