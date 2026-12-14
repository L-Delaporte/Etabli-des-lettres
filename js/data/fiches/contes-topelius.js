/** Fiche complète : Lectures pour les enfants (Zacharias Topelius). */
LettresBank.fiche('contes-topelius', {
  auteur: [
    'Zacharias Topelius naît en 1818 en Finlande, dans une petite ville au bord du golfe de Botnie. Son père, médecin, recueille des chansons populaires finlandaises : l\'enfant grandit au milieu des vieux chants et des histoires.',
    'À son époque, la Finlande est un grand-duché rattaché à l\'Empire russe, et les gens instruits y parlent surtout suédois. C\'est en suédois que Topelius écrit, mais toujours pour parler de son pays, de ses forêts et de ses lacs.',
    'Journaliste, poète, romancier, puis professeur d\'histoire à l\'université d\'Helsinki, il n\'oublie jamais les enfants. De 1865 à 1896, il publie huit volumes de Lectures pour les enfants : contes, poèmes et petites pièces de théâtre.',
    'Ces histoires ont été lues dans les écoles et les familles de Finlande et de Suède pendant des générations. Plusieurs d\'entre elles sont devenues des classiques que les parents finlandais racontent encore.'
  ],
  avant: {
    resume: 'Un petit garçon du Grand Nord veut voir de ses propres yeux le roi de la montagne. Une princesse reçoit, toute petite, une perle magique. Deux enfants, loin de chez eux, gardent en mémoire un bouleau et une étoile. Des contes d\'hiver, de neige et de lumière.',
    conseils: [
      'Lis ces contes le soir, en hiver si possible : ils sont faits pour les longues nuits du Nord.',
      'Chaque histoire est courte et indépendante. Tu peux aussi lire les poèmes qui les accompagnent.',
      'Cherche sur une carte la Laponie et les lacs de Finlande : plusieurs contes s\'y déroulent.',
      'Lis-les à voix haute à un plus jeune : Topelius les a écrits pour être partagés en famille.'
    ],
    personnages: [
      { nom: 'Sampo Lappelill', alias: 'le petit Sami, « Sampo le petit Lapon »', role: 'Un petit garçon de Laponie, curieux et têtu, qui rêve de voir le roi de la montagne.', emoji: '🦌' },
      { nom: 'Adalmina', alias: 'la princesse à la perle', role: 'Une princesse qui reçoit, toute petite, une perle aux pouvoirs merveilleux.', emoji: '🦪' },
      { nom: 'Les deux enfants', alias: 'le frère et la sœur du conte du bouleau', role: 'Loin de leur maison, ils se souviennent d\'un bouleau et d\'une étoile au-dessus de chez eux.', emoji: '🌳' }
    ],
    glossaire: [
      { mot: 'Laponie', def: 'région tout au nord de l\'Europe, où vivent les Samis, éleveurs de rennes' },
      { mot: 'renne', def: 'grand cerf du Grand Nord, qui tire les traîneaux dans la neige' },
      { mot: 'aurore boréale', def: 'lumières colorées qui dansent la nuit dans le ciel des régions du Nord' },
      { mot: 'bouleau', def: 'arbre du Nord à l\'écorce blanche, très répandu en Finlande' }
    ]
  },
  pendant: [
    { partie: 'Contes de Laponie', reperes: 'Avec Sampo Lappelill, tu pars dans le grand froid du Nord. Observe la nuit d\'hiver, la neige et le renne qui court. Qu\'est-ce qui pousse Sampo à partir ?' },
    { partie: 'Princesses et merveilles', reperes: 'La perle d\'Adalmina et d\'autres cadeaux magiques qui changent une vie. Demande-toi à chaque fois si le don est une chance ou une épreuve.' },
    { partie: 'Poèmes et petites pièces', reperes: 'Entre les contes, Topelius glisse des poèmes et de petites pièces de théâtre. Lis un poème à voix haute, ou joue une scène avec des amis : ces textes ont été écrits pour cela.' },
    { partie: 'Le bouleau et l\'étoile', reperes: 'Deux enfants cherchent le chemin de leur maison. Repère les souvenirs qui les guident. C\'est un conte doux et émouvant, à lire tranquillement.' }
  ],
  apres: {
    questions: [
      'Quel conte t\'a donné le plus froid, ou le plus envie de voir le Grand Nord ?',
      'Si tu devais garder en mémoire deux repères pour retrouver ta maison, lesquels choisirais-tu ?',
      'Les cadeaux magiques de ces contes rendent-ils toujours heureux ? Qu\'en penses-tu ?'
    ],
    aime: [
      { id: 'nils', pourquoi: 'Un autre voyage dans le Nord : un garçon minuscule survole toute la Suède sur le dos d\'une oie.' },
      { id: 'moumines', pourquoi: 'Encore la Finlande : la famille Moumine, ses amis étranges et leur vallée pleine de surprises.' }
    ],
    pasaime: [
      { id: 'winnie', pourquoi: 'Trop de neige et de mélancolie ? Un ours gourmand et ses amis, dans une forêt pleine d\'humour.' },
      { id: 'fifi-brindacier', pourquoi: 'Envie de plus de bruit ? La petite fille la plus forte du monde, qui n\'obéit qu\'à elle-même.' }
    ]
  },
  quiz: [
    { q: 'De quelle région du Grand Nord vient Sampo Lappelill ?', choix: ['la Laponie', 'l\'Islande', 'le Groenland', 'l\'Écosse'], ok: 0 },
    { q: 'Où la princesse Adalmina perd-elle sa perle, quand elle s\'échappe du palais ?', choix: ['dans un ruisseau', 'dans la neige', 'au bal du château', 'dans un champ de blé'], ok: 0 },
    { q: 'Que se passe-t-il pour Sampo pendant sa course de nuit vers la montagne du roi ?', choix: ['il tombe de son traîneau', 'il casse un de ses skis', 'il s\'endort en chemin', 'son renne refuse d\'avancer'], ok: 0 }
  ],
  carte: { nom: 'Zacharias Topelius', dates: '1818-1898', fait: 'Il écrivait en suédois, mais ses contes ont fait aimer à des générations d\'enfants les forêts, les lacs et la neige de la Finlande.' }
});
