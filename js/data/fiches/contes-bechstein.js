/** Fiche complète : Le Livre des contes allemands (Ludwig Bechstein). */
LettresBank.fiche('contes-bechstein', {
  auteur: [
    'Ludwig Bechstein naît en 1801 à Weimar, en Allemagne. D\'abord apprenti pharmacien, il peut ensuite faire des études grâce à l\'aide du duc de Saxe-Meiningen. Il devient bibliothécaire du duc, à Meiningen, en Thuringe.',
    'Passionné par le passé de sa région, il recueille d\'abord les légendes de Thuringie : châteaux, forêts, sources et montagnes y ont chacun leur histoire.',
    'En 1845 paraît son Livre des contes allemands. Bechstein reprend des contes qui circulent dans les campagnes et dans les livres, et les réécrit à sa façon, avec humour et dans une langue facile à lire.',
    'Le succès est immense : au milieu du XIXe siècle, son recueil est plus lu en Allemagne que celui des frères Grimm. Une édition illustrée par le peintre Ludwig Richter le rend plus populaire encore.'
  ],
  avant: {
    resume: 'Des tailleurs malins, une petite table qui se couvre de bons plats, un âne qui donne de l\'or, des nains qui rendent service : bienvenue dans les contes que des générations d\'enfants allemands ont lus au coin du feu.',
    conseils: [
      'Les contes sont indépendants : pioche un ou deux contes par soir, dans l\'ordre que tu veux.',
      'Commence par les contes drôles et les contes d\'objets magiques. Certains contes anciens sont plus rudes : garde-les pour plus tard.',
      'Tu reconnaîtras des histoires proches de celles des Grimm. Amuse-toi à repérer ce que Bechstein change.',
      'Si tu peux, choisis une édition avec les gravures de Ludwig Richter : elles font partie du charme du livre.'
    ],
    personnages: [
      { nom: 'Le tailleur malin', alias: 'un héros fréquent du recueil', role: 'Petit, pauvre, mais jamais à court d\'idées. Avec son aiguille et sa langue bien pendue, il se tire de tout.', emoji: '🧵' },
      { nom: 'Le nain', alias: 'habitant des forêts et des montagnes', role: 'Dans bien des contes, un petit être qui aide ceux qui sont bons avec lui, et punit les grincheux.', emoji: '🍄' },
      { nom: 'L\'âne magique', alias: 'l\'âne qui donne de l\'or', role: 'Un cadeau extraordinaire, qu\'il vaut mieux ne pas laisser n\'importe où.', emoji: '🫏' },
      { nom: 'Le plus jeune fils', alias: 'le cadet dont on se moque', role: 'Le benjamin que tout le monde croit incapable de réussir. Méfie-toi des apparences.', emoji: '🧒' }
    ],
    glossaire: [
      { mot: 'tailleur', def: 'artisan qui coupe et coud les vêtements sur mesure' },
      { mot: 'compagnon', def: 'jeune artisan qui a fini son apprentissage et voyage de ville en ville pour travailler' },
      { mot: 'aubergiste', def: 'personne qui tient une auberge, où les voyageurs mangent et dorment' },
      { mot: 'Thuringe', def: 'région de collines et de forêts au centre de l\'Allemagne' }
    ]
  },
  pendant: [
    { partie: 'Objets magiques', reperes: 'Commence par « Petite table, couvre-toi » : une table qui se garnit toute seule, un âne qui fait pleuvoir l\'or… Observe à qui ces trésors sont donnés, et ce que chacun en fait.' },
    { partie: 'Les petits malins', reperes: 'Tailleurs, garçons de ferme, cadets moqués : cherche les contes où un personnage faible gagne grâce à son esprit. Note la meilleure ruse que tu rencontres.' },
    { partie: 'Nains et forêts', reperes: 'Dans les contes où l\'on s\'enfonce dans les bois, observe les petits êtres que l\'on croise. Qui reçoit leur aide, et pourquoi ?' }
  ],
  apres: {
    questions: [
      'Quel objet magique du recueil aimerais-tu posséder, et qu\'en ferais-tu ?',
      'Dans ces contes, la ruse l\'emporte souvent sur la force. Est-ce toujours juste, selon toi ?',
      'As-tu reconnu un conte que tu connaissais déjà ? Quelle version préfères-tu, et pourquoi ?'
    ],
    aime: [
      { id: 'contes-grimm', pourquoi: 'Les cousins les plus célèbres de ces contes : compare les versions et choisis ta préférée.' },
      { id: 'contes-anglais', pourquoi: 'Des contes populaires anglais tout aussi malins, avec des héros modestes et des géants à berner.' }
    ],
    pasaime: [
      { id: 'fables-florian', pourquoi: 'Envie de plus court ? Des fables en vers, vite lues et pleines d\'animaux.' },
      { id: 'pinocchio', pourquoi: 'Envie d\'une seule longue histoire ? Les aventures d\'une marionnette qui n\'en fait qu\'à sa tête.' }
    ]
  },
  quiz: [
    { q: 'Dans « Petite table, couvre-toi », qui donne aux trois frères leurs objets magiques ?', choix: ['un petit vieux de la forêt', 'une fée des eaux', 'un roi de passage', 'une vieille sorcière'], ok: 0 },
    { q: 'Dans « Petite table, couvre-toi », comment l\'aubergiste découvre-t-il le secret des deux premiers frères ?', choix: ['il les épie par la porte', 'il les fait trop boire', 'un oiseau le lui révèle', 'il lit leurs lettres'], ok: 0 },
    { q: 'Dans « Petite table, couvre-toi », quel troisième objet magique accompagne la table et l\'âne ?', choix: ['un bâton qui sort d\'un sac', 'une flûte enchantée', 'un miroir qui parle', 'des bottes de sept lieues'], ok: 0 }
  ],
  carte: { nom: 'Ludwig Bechstein', dates: '1801-1860', fait: 'Au milieu du XIXe siècle, son livre de contes était plus lu en Allemagne que celui des frères Grimm.' }
});
