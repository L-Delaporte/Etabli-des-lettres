/**
 * La librairie : catalogue des œuvres recommandées et fiches de lecture.
 * Charte : qualité d'écriture reconnue, contenu positif (ni violence, ni peur, ni récit déprimant),
 * chaque œuvre validée par le propriétaire avant publication. Résumés rédigés par nous, sans rien
 * dévoiler avant la lecture ; aucune couverture ni extrait long d'une œuvre protégée.
 *
 * Champs : id, titre, auteur, annee (première parution), pays, age (âge conseillé, à partir de),
 * niveau (facile | intermediaire | ambitieux), heures (durée de lecture approximative), genres (voir
 * LETTRES_GENRES), droits (public | protege), couleur (1 à 8, couverture dessinée), emoji, pitch
 * (pourquoi le lire, sans rien dévoiler), fiche (fiche complète, ou absente si elle est en préparation).
 */
window.LETTRES_GENRES = [
  { id: 'aventure', label: 'Aventure', emoji: '🧭' },
  { id: 'voyages', label: 'Voyages', emoji: '🌍' },
  { id: 'mystere', label: 'Enquête', emoji: '🔎' },
  { id: 'imaginaire', label: 'Imaginaire', emoji: '✨' },
  { id: 'humour', label: 'Humour', emoji: '😄' },
  { id: 'nature', label: 'Nature et animaux', emoji: '🦊' },
  { id: 'sciences', label: 'Sciences', emoji: '🔭' },
  { id: 'amitie', label: 'Amitié', emoji: '🤝' },
  { id: 'poesie', label: 'Poésie', emoji: '🪶' },
  { id: 'theatre', label: 'Théâtre', emoji: '🎭' }
];

window.LETTRES_NIVEAUX = [
  { id: 'facile', label: 'Facile' },
  { id: 'intermediaire', label: 'Intermédiaire' },
  { id: 'ambitieux', label: 'Ambitieux' }
];

window.LETTRES_LIVRES = [
  {
    id: 'vingt-mille-lieues', titre: 'Vingt mille lieues sous les mers', auteur: 'Jules Verne', annee: '1869', pays: 'France',
    age: 12, niveau: 'intermediaire', heures: 10, genres: ['aventure', 'sciences', 'voyages'], droits: 'public', couleur: 1, emoji: '🌊',
    pitch: 'Partir à la recherche d\'un « monstre marin » et découvrir un monde que personne n\'a jamais vu : forêts sous-marines, épaves, créatures géantes, et un capitaine que nul ne connaît.',
    fiche: {
      auteur: [
        'Jules Verne naît à Nantes en 1828, une ville de port où l\'on voit partir les navires vers le monde entier. Il a une quarantaine d\'années quand il écrit ce roman, en partie à bord de son propre bateau, le Saint-Michel.',
        'Son éditeur, Pierre-Jules Hetzel, publie le récit par épisodes dans le Magasin d\'éducation et de récréation, une revue pour la jeunesse, de 1869 à 1870. Le livre fait partie des « Voyages extraordinaires », la grande série de romans de Verne.',
        'Verne lit beaucoup de revues scientifiques. Il imagine un navire sous-marin électrique, à une époque où les vrais sous-marins ne sont que de petits engins d\'essai.',
        'Le titre parle de la distance parcourue sous l\'eau, pas de la profondeur : une lieue mesure environ 4 km, donc vingt mille lieues font environ 80 000 km, deux fois le tour de la Terre.'
      ],
      avant: {
        resume: '1866. Des navires croisent en mer une chose immense, lumineuse et très rapide. Un monstre marin ? Le professeur Pierre Aronnax embarque sur une frégate américaine pour le trouver. Ce qu\'il va découvrir dépasse tout ce qu\'il imaginait.',
        conseils: [
          'Les premiers chapitres racontent la chasse au « monstre » : l\'aventure démarre vite.',
          'Aronnax et Conseil adorent nommer les poissons et les coquillages. Tu peux survoler ces listes sans rien perdre de l\'histoire.',
          'Choisis une édition illustrée : les gravures d\'origine, d\'Alphonse de Neuville et d\'Édouard Riou, sont superbes.',
          'Le roman a deux parties. Lis-le par épisodes, comme ses premiers lecteurs.'
        ],
        personnages: [
          { nom: 'Pierre Aronnax', alias: '« le professeur », c\'est lui qui raconte', role: 'Savant du Muséum de Paris, spécialiste de la vie sous la mer. Curieux de tout.', emoji: '🧑‍🔬' },
          { nom: 'Conseil', alias: 'son fidèle domestique', role: 'Calme et dévoué, il connaît par cœur la classification des animaux.', emoji: '📚' },
          { nom: 'Ned Land', alias: 'le harponneur canadien', role: 'Le meilleur harponneur de son temps. Costaud, impatient, il aime le grand air.', emoji: '🔱' },
          { nom: 'Le capitaine Nemo', alias: '« Nemo » veut dire « personne » en latin', role: 'Le maître d\'un navire extraordinaire. Qui est-il ? À toi de le découvrir.', emoji: '❓' }
        ],
        glossaire: [
          { mot: 'lieue', def: 'ancienne mesure de distance, environ 4 km' },
          { mot: 'frégate', def: 'grand navire rapide de la marine' },
          { mot: 'harponneur', def: 'marin chargé de lancer le harpon' },
          { mot: 'naturaliste', def: 'savant qui étudie les animaux et les plantes' }
        ]
      },
      pendant: [
        { partie: 'Première partie', reperes: 'La chasse au « monstre » à bord de la frégate Abraham Lincoln, puis un long voyage à travers l\'océan Pacifique. Suis le trajet sur une carte : îles, détroits et récifs de corail.' },
        { partie: 'Seconde partie', reperes: 'Le voyage continue de l\'océan Indien vers d\'autres mers. Chaque chapitre est une escale : note celles que tu préfères, et cherche si les lieux existent vraiment.' }
      ],
      apres: {
        questions: [
          'Le capitaine Nemo a choisi de vivre loin du monde. Comprends-tu son choix ? Aurais-tu aimé rester à bord ?',
          'Aronnax, Conseil et Ned Land ne vivent pas le voyage de la même façon. Duquel te sens-tu le plus proche, et pourquoi ?',
          'Quelles inventions du roman existent aujourd\'hui ? Lesquelles restent un rêve ?'
        ],
        passage: { texte: 'Mobilis in mobili', sens: 'La devise du Nautilus, en latin : « mobile dans l\'élément mobile ». Le navire est aussi libre que l\'eau qui l\'entoure.' },
        aime: [
          { id: 'ile-mysterieuse', pourquoi: 'Même auteur, même goût des inventions : des naufragés reconstruisent tout grâce aux sciences.' },
          { id: 'ile-tresor', pourquoi: 'Si c\'est la mer et l\'aventure qui t\'ont plu : une carte, une île et un trésor.' }
        ],
        pasaime: [
          { id: 'tour-du-monde', pourquoi: 'Trop de descriptions ? Ici, une course contre la montre rythmée de bout en bout.' },
          { id: 'hobbit', pourquoi: 'Envie de plus d\'imaginaire ? Un voyage plein d\'humour vers la montagne d\'un dragon.' }
        ]
      },
      quiz: [
        { q: 'Que veut dire « Nemo » en latin ?', choix: ['personne', 'capitaine', 'la mer', 'le secret'], ok: 0 },
        { q: 'Comment s\'appelle le navire du capitaine Nemo ?', choix: ['le Nautilus', 'l\'Abraham Lincoln', 'le Saint-Michel', 'l\'Hispaniola'], ok: 0 },
        { q: 'Quelle est la passion de Conseil ?', choix: ['classer les animaux', 'piloter le navire', 'dessiner des cartes', 'lancer le harpon'], ok: 0 }
      ],
      carte: { nom: 'Jules Verne', dates: '1828-1905', fait: 'Il a écrit une soixantaine de romans de « Voyages extraordinaires », sous la mer, dans les airs et jusque vers la Lune.' }
    }
  },
  {
    id: 'tour-du-monde', titre: 'Le Tour du monde en quatre-vingts jours', auteur: 'Jules Verne', annee: '1872', pays: 'France',
    age: 11, niveau: 'intermediaire', heures: 6, genres: ['aventure', 'voyages', 'humour'], droits: 'public', couleur: 6, emoji: '🎈',
    pitch: 'Un pari fou entre gentlemen : faire le tour de la Terre en quatre-vingts jours, en train et en bateau. Une course contre la montre pleine de rebondissements et d\'humour.'
  },
  {
    id: 'ile-mysterieuse', titre: 'L\'Île mystérieuse', auteur: 'Jules Verne', annee: '1874', pays: 'France',
    age: 12, niveau: 'intermediaire', heures: 12, genres: ['aventure', 'sciences'], droits: 'public', couleur: 3, emoji: '🏝️',
    pitch: 'Des naufragés tombés du ciel sur une île inconnue n\'ont presque rien. Grâce aux sciences et à leur entraide, ils vont tout reconstruire… et l\'île cache un secret.'
  },
  {
    id: 'centre-terre', titre: 'Voyage au centre de la Terre', auteur: 'Jules Verne', annee: '1864', pays: 'France',
    age: 11, niveau: 'intermediaire', heures: 6, genres: ['aventure', 'sciences'], droits: 'public', couleur: 4, emoji: '🌋',
    pitch: 'Un savant têtu, son neveu et un guide islandais descendent dans un volcan pour atteindre le cœur de la planète. Grottes immenses, mer souterraine et surprises à chaque étape.'
  },
  {
    id: 'ile-tresor', titre: 'L\'Île au trésor', auteur: 'Robert Louis Stevenson', annee: '1883', pays: 'Écosse',
    age: 11, niveau: 'intermediaire', heures: 6, genres: ['aventure', 'mystere'], droits: 'public', couleur: 2, emoji: '🗺️',
    pitch: 'Le jeune Jim Hawkins trouve la carte d\'une île où dort un trésor. Commence alors un voyage en mer où personne n\'est tout à fait ce qu\'il semble être.'
  },
  {
    id: 'hobbit', titre: 'Le Hobbit', auteur: 'J. R. R. Tolkien', annee: '1937', pays: 'Angleterre',
    age: 10, niveau: 'intermediaire', heures: 9, genres: ['imaginaire', 'aventure', 'humour'], droits: 'protege', couleur: 3, emoji: '🐉',
    pitch: 'Bilbon aime son fauteuil et ses goûters. Le voilà pourtant entraîné par un magicien et treize nains vers la montagne d\'un dragon. Le livre qui a ouvert la porte de la Terre du Milieu.'
  },
  {
    id: 'alice', titre: 'Alice au pays des merveilles', auteur: 'Lewis Carroll', annee: '1865', pays: 'Angleterre',
    age: 10, niveau: 'intermediaire', heures: 3, genres: ['imaginaire', 'humour'], droits: 'public', couleur: 7, emoji: '🐇',
    pitch: 'Alice suit un lapin pressé et tombe dans un monde où rien n\'obéit à la logique : un chat qui sourit, un thé qui ne finit jamais, des jeux de mots partout.'
  },
  {
    id: 'livre-jungle', titre: 'Le Livre de la jungle', auteur: 'Rudyard Kipling', annee: '1894', pays: 'Angleterre',
    age: 10, niveau: 'intermediaire', heures: 5, genres: ['nature', 'aventure'], droits: 'public', couleur: 3, emoji: '🐻',
    pitch: 'Mowgli, le petit d\'homme, grandit parmi les loups, apprend la loi de la jungle avec Baloo et Bagheera. Des récits pleins d\'animaux, de sagesse et de grands espaces.'
  },
  {
    id: 'nils', titre: 'Le Merveilleux Voyage de Nils Holgersson à travers la Suède', auteur: 'Selma Lagerlöf', annee: '1906', pays: 'Suède',
    age: 10, niveau: 'intermediaire', heures: 12, genres: ['voyages', 'nature', 'imaginaire'], droits: 'public', couleur: 5, emoji: '🪿',
    pitch: 'Devenu minuscule, Nils survole toute la Suède sur le dos d\'un jars, avec les oies sauvages. Un tour d\'un pays entier vu du ciel, écrit par la première femme prix Nobel de littérature.'
  },
  {
    id: 'emile-detectives', titre: 'Émile et les Détectives', auteur: 'Erich Kästner', annee: '1929', pays: 'Allemagne',
    age: 9, niveau: 'facile', heures: 3, genres: ['mystere', 'amitie', 'humour'], droits: 'protege', couleur: 8, emoji: '🔎',
    pitch: 'À Berlin, Émile se fait voler son argent dans le train. Avec une bande d\'enfants de la ville, il mène l\'enquête. Une course-poursuite joyeuse où l\'entraide gagne.'
  },
  {
    id: 'momo', titre: 'Momo', auteur: 'Michael Ende', annee: '1973', pays: 'Allemagne',
    age: 10, niveau: 'intermediaire', heures: 6, genres: ['imaginaire', 'amitie'], droits: 'protege', couleur: 7, emoji: '⏳',
    pitch: 'Momo sait écouter mieux que personne. Quand d\'étranges messieurs gris poussent les gens à « économiser leur temps », elle part le reprendre. Un conte sur le temps qu\'on prend pour vivre.'
  },
  {
    id: 'petit-nicolas', titre: 'Le Petit Nicolas', auteur: 'René Goscinny et Jean-Jacques Sempé', annee: '1960', pays: 'France',
    age: 9, niveau: 'facile', heures: 2, genres: ['humour', 'amitie'], droits: 'protege', couleur: 2, emoji: '🎒',
    pitch: 'Nicolas raconte l\'école, les copains et les bêtises avec ses mots d\'enfant. Des histoires courtes qui font rire aux éclats, illustrées par les dessins de Sempé.'
  },
  {
    id: 'fables', titre: 'Fables', auteur: 'Jean de La Fontaine', annee: '1668', pays: 'France',
    age: 10, niveau: 'intermediaire', heures: 4, genres: ['poesie', 'nature', 'humour'], droits: 'public', couleur: 6, emoji: '🦊',
    pitch: 'Des animaux qui parlent pour nous montrer comment vont les humains. Des vers vifs, des histoires courtes et des morales qu\'on cite encore aujourd\'hui.'
  },
  {
    id: 'bourgeois', titre: 'Le Bourgeois gentilhomme', auteur: 'Molière', annee: '1670', pays: 'France',
    age: 12, niveau: 'intermediaire', heures: 2, genres: ['theatre', 'humour'], droits: 'public', couleur: 4, emoji: '🎭',
    pitch: 'M. Jourdain veut à tout prix devenir un homme de qualité : leçons de danse, de musique, de philosophie… Une comédie à lire à voix haute, où l\'on découvre qu\'on fait de la prose sans le savoir.'
  },
  {
    id: 'enfant-riviere', titre: 'L\'Enfant et la Rivière', auteur: 'Henri Bosco', annee: '1945', pays: 'France',
    age: 10, niveau: 'intermediaire', heures: 3, genres: ['nature', 'aventure', 'amitie'], droits: 'protege', couleur: 5, emoji: '🛶',
    pitch: 'Pascalet n\'a pas le droit d\'aller à la rivière. Un jour, il y va. Une aventure en barque, entre roseaux et îles secrètes, et une amitié qui naît au fil de l\'eau.'
  },
  {
    id: 'gulliver', titre: 'Les Voyages de Gulliver', auteur: 'Jonathan Swift', annee: '1726', pays: 'Irlande',
    age: 12, niveau: 'ambitieux', heures: 8, genres: ['voyages', 'imaginaire', 'humour'], droits: 'public', couleur: 1, emoji: '🧭',
    pitch: 'Un médecin de marine fait naufrage chez des gens hauts de quinze centimètres, puis chez des géants. Un récit de voyage drôle qui se moque gentiment des humains.'
  },
  {
    id: 'art-grand-pere', titre: 'L\'Art d\'être grand-père', auteur: 'Victor Hugo', annee: '1877', pays: 'France',
    age: 11, niveau: 'intermediaire', heures: 3, genres: ['poesie'], droits: 'public', couleur: 8, emoji: '🪶',
    pitch: 'Le plus célèbre des écrivains français écrit pour ses petits-enfants, Georges et Jeanne. Des poèmes tendres et drôles sur les enfants, les jeux et les animaux du jardin des Plantes.'
  },
  {
    id: 'chat-perche', titre: 'Les Contes du chat perché', auteur: 'Marcel Aymé', annee: '1934', pays: 'France',
    age: 8, niveau: 'facile', heures: 3, genres: ['humour', 'nature', 'imaginaire'], droits: 'protege', couleur: 6, emoji: '🐈',
    pitch: 'Delphine et Marinette vivent dans une ferme où les animaux parlent. Ils les aident, les grondent ou les font rire. Des contes malicieux à lire et à relire.'
  },
  {
    id: 'kensuke', titre: 'Le Royaume de Kensuké', auteur: 'Michael Morpurgo', annee: '1999', pays: 'Angleterre',
    age: 10, niveau: 'facile', heures: 3, genres: ['aventure', 'amitie', 'nature'], droits: 'protege', couleur: 1, emoji: '🐒',
    pitch: 'Michael tombe du voilier familial et se réveille sur une île du Pacifique. Il n\'y est pas seul. Une aventure sur l\'amitié entre deux personnes que tout sépare.'
  },
  {
    id: 'riviere-envers', titre: 'La Rivière à l\'envers', auteur: 'Jean-Claude Mourlevat', annee: '2000', pays: 'France',
    age: 10, niveau: 'facile', heures: 3, genres: ['imaginaire', 'voyages'], droits: 'protege', couleur: 7, emoji: '🌊',
    pitch: 'Tomek tient une épicerie où l\'on trouve de tout. Une jeune fille lui demande de l\'eau de la rivière Qjar, qui coule à l\'envers. Un voyage-conte plein de poésie et de rencontres.'
  },
  {
    id: 'famille-animaux', titre: 'Ma famille et autres animaux', auteur: 'Gerald Durrell', annee: '1956', pays: 'Angleterre',
    age: 12, niveau: 'intermediaire', heures: 7, genres: ['humour', 'nature'], droits: 'protege', couleur: 5, emoji: '🦎',
    pitch: 'Le jeune Gerry passe son enfance sur l\'île de Corfou avec une famille excentrique et toutes les bêtes qu\'il rapporte à la maison. Drôle et ensoleillé.'
  },
  {
    id: 'chat-livres', titre: 'Le Chat qui voulait sauver les livres', auteur: 'Sōsuke Natsukawa', annee: '2017', pays: 'Japon',
    age: 12, niveau: 'facile', heures: 4, genres: ['imaginaire', 'amitie'], droits: 'protege', couleur: 8, emoji: '🐱',
    pitch: 'Rintarō veille sur la petite librairie de son grand-père. Un chat qui parle vient lui demander de l\'aide : des livres sont en danger. Une déclaration d\'amour à la lecture.'
  }
];
