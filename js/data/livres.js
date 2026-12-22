/**
 * La librairie : catalogue des œuvres recommandées et fiches de lecture.
 * Charte : qualité d'écriture reconnue, contenu positif (ni violence, ni peur, ni récit déprimant),
 * chaque œuvre validée par le propriétaire avant publication. Résumés rédigés par nous, sans rien
 * dévoiler avant la lecture ; aucune couverture ni extrait long d'une œuvre protégée.
 *
 * Champs : id, titre, auteur, annee (première parution, telle qu'affichée), date (année en nombre, négative
 * avant notre ère ; par défaut, celle de annee), pays (de l'auteur ou de la tradition), rayon (voir
 * LETTRES_RAYONS_LIVRES), age (âge conseillé, à partir de), niveau (facile | intermediaire | ambitieux),
 * heures (durée de lecture approximative), genres (voir LETTRES_GENRES), droits (public | protege),
 * couleur (1 à 8, couverture dessinée en attendant l'illustration), emoji, pitch (pourquoi le lire, sans
 * rien dévoiler), img (illustration de couverture img/livres/<id>, quand elle existe), fiche (fiche
 * complète, ou absente si elle est en préparation).
 */
window.LETTRES_RAYONS_LIVRES = [
  { id: 'francais', label: 'Littérature française', emoji: '🖋️' },
  { id: 'mythes', label: 'Mythes et épopées', emoji: '🏛️' },
  { id: 'contes', label: 'Contes, fables et légendes', emoji: '🧚' },
  { id: 'monde', label: 'Romans du monde', emoji: '🌍' }
];

window.LETTRES_GENRES = [
  { id: 'contes', label: 'Contes et légendes', emoji: '🧚' },
  { id: 'mythes', label: 'Mythologie', emoji: '🏛️' },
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
    pitch: 'Un médecin de marine fait naufrage chez des gens hauts de quinze centimètres, puis chez des géants. Un récit de voyage drôle qui se moque avec malice des humains.'
  },
  {
    id: 'art-grand-pere', titre: 'L\'Art d\'être grand-père', auteur: 'Victor Hugo', annee: '1877', pays: 'France',
    age: 11, niveau: 'intermediaire', heures: 3, genres: ['poesie'], droits: 'public', couleur: 8, emoji: '🪶',
    pitch: 'Le plus célèbre des écrivains français écrit pour ses petits-enfants, Georges et Jeanne. Des poèmes tendres et drôles sur les enfants, les jeux et les animaux du jardin des Plantes.'
  },
  {
    id: 'chat-perche', titre: 'Les Contes du chat perché', auteur: 'Marcel Aymé', annee: '1934', pays: 'France',
    age: 9, niveau: 'facile', heures: 3, genres: ['humour', 'nature', 'imaginaire'], droits: 'protege', couleur: 6, emoji: '🐈',
    pitch: 'Delphine et Marinette vivent dans une ferme où les animaux parlent. Les bêtes les aident, les grondent ou les font rire. Des contes malicieux à lire et à relire.'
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

// Rayon des premières œuvres du catalogue
(function () {
  const RAYON = {
    francais: ['vingt-mille-lieues', 'tour-du-monde', 'ile-mysterieuse', 'centre-terre', 'petit-nicolas', 'bourgeois', 'enfant-riviere', 'art-grand-pere', 'riviere-envers'],
    contes: ['fables', 'chat-perche'],
    monde: ['ile-tresor', 'hobbit', 'alice', 'livre-jungle', 'nils', 'emile-detectives', 'momo', 'gulliver', 'kensuke', 'famille-animaux', 'chat-livres']
  };
  Object.entries(RAYON).forEach(([r, ids]) => ids.forEach(id => {
    const b = window.LETTRES_LIVRES.find(x => x.id === id);
    if (b) b.rayon = r;
  }));
})();

// Catalogue élargi (demande du 30/11) : classiques français, mythes, contes et folklore d'Europe et d'Asie
(function () {
  const add = (rayon, list) => list.forEach(b => window.LETTRES_LIVRES.push(Object.assign({ rayon }, b)));

  add('francais', [
    { id: 'fourberies-scapin', titre: 'Les Fourberies de Scapin', auteur: 'Molière', annee: '1671', pays: 'France', age: 11, niveau: 'intermediaire', heures: 2, genres: ['theatre', 'humour'], droits: 'public', couleur: 2, emoji: '🎭',
      pitch: 'Deux fils de famille ont besoin d\'argent et d\'astuce. Scapin, valet plein de ruses, mène tout le monde par le bout du nez. Une comédie vive, faite pour être jouée à voix haute.' },
    { id: 'malade-imaginaire', titre: 'Le Malade imaginaire', auteur: 'Molière', annee: '1673', pays: 'France', age: 12, niveau: 'intermediaire', heures: 2, genres: ['theatre', 'humour'], droits: 'public', couleur: 6, emoji: '💊',
      pitch: 'Argan se croit malade de tout et veut marier sa fille à un médecin. Sa servante Toinette a d\'autres idées. La dernière comédie de Molière, où l\'on rit des faux savants.' },
    { id: 'micromegas', titre: 'Micromégas', auteur: 'Voltaire', annee: '1752', pays: 'France', age: 12, niveau: 'intermediaire', heures: 1, genres: ['sciences', 'humour', 'voyages'], droits: 'public', couleur: 7, emoji: '🪐',
      pitch: 'Un géant venu d\'une étoile lointaine voyage de planète en planète et finit par découvrir la Terre… et ses minuscules habitants. Un conte philosophique court et malicieux.' },
    { id: 'cinq-semaines', titre: 'Cinq semaines en ballon', auteur: 'Jules Verne', annee: '1863', pays: 'France', age: 11, niveau: 'intermediaire', heures: 6, genres: ['aventure', 'voyages', 'sciences'], droits: 'public', couleur: 6, emoji: '🎈',
      pitch: 'Le premier des « Voyages extraordinaires » : un savant et ses deux compagnons traversent un continent en ballon. Vents, tempêtes et ingéniosité à chaque page.' },
    { id: 'terre-lune', titre: 'De la Terre à la Lune', auteur: 'Jules Verne', annee: '1865', pays: 'France', age: 11, niveau: 'intermediaire', heures: 5, genres: ['sciences', 'aventure', 'humour'], droits: 'public', couleur: 1, emoji: '🌕',
      pitch: 'Un club d\'inventeurs américains se lance un défi : envoyer un projectile jusqu\'à la Lune. Calculs, rivalités et humour, un siècle avant les premiers pas sur la Lune.' },
    { id: 'deux-ans-vacances', titre: 'Deux ans de vacances', auteur: 'Jules Verne', annee: '1888', pays: 'France', age: 10, niveau: 'intermediaire', heures: 8, genres: ['aventure', 'amitie'], droits: 'public', couleur: 3, emoji: '⛵',
      pitch: 'Une quinzaine d\'écoliers se retrouvent seuls sur une île après une tempête. Il faut s\'organiser, explorer, choisir un chef et apprendre à vivre ensemble.' },
    { id: 'tartarin', titre: 'Tartarin de Tarascon', auteur: 'Alphonse Daudet', annee: '1872', pays: 'France', age: 12, niveau: 'intermediaire', heures: 3, genres: ['humour', 'voyages'], droits: 'public', couleur: 4, emoji: '☀️',
      pitch: 'Tartarin raconte de si grandes aventures qu\'on finit par lui demander de les vivre pour de bon. Le portrait tendre et moqueur d\'un vantard du Midi.' },
    { id: 'memoires-ane', titre: 'Les Mémoires d\'un âne', auteur: 'Comtesse de Ségur', annee: '1860', pays: 'France', age: 9, niveau: 'facile', heures: 4, genres: ['nature', 'humour'], droits: 'public', couleur: 5, emoji: '🫏',
      pitch: 'Cadichon, un âne très malin, raconte lui-même sa vie et ses tours. Un regard d\'animal plein d\'esprit sur les enfants et les adultes.' },
    { id: 'guerre-boutons', titre: 'La Guerre des boutons', auteur: 'Louis Pergaud', annee: '1912', pays: 'France', age: 11, niveau: 'intermediaire', heures: 5, genres: ['humour', 'amitie'], droits: 'public', couleur: 3, emoji: '🧵',
      pitch: 'Les enfants de deux villages voisins se défient dans les bois et se volent leurs boutons comme trophées. Une bande, une cabane, un trésor de guerre : l\'enfance à la campagne.' },
    { id: 'maison-claudine', titre: 'La Maison de Claudine', auteur: 'Colette', annee: '1922', pays: 'France', age: 12, niveau: 'intermediaire', heures: 3, genres: ['nature', 'poesie'], droits: 'public', couleur: 5, emoji: '🏡',
      pitch: 'Colette se souvient de sa maison d\'enfance en Bourgogne, de sa mère Sido, des chats et du jardin. De courts récits lumineux, écrits dans une langue gourmande.' },
    { id: 'gloire-pere', titre: 'La Gloire de mon père', auteur: 'Marcel Pagnol', annee: '1957', pays: 'France', age: 11, niveau: 'intermediaire', heures: 4, genres: ['humour', 'nature'], droits: 'protege', couleur: 4, emoji: '🌿',
      pitch: 'Le petit Marcel découvre les collines de Provence pendant les grandes vacances. Souvenirs d\'enfance, garrigue, cigales et famille : drôle et plein de soleil.' },
    { id: 'trois-mousquetaires', titre: 'Les Trois Mousquetaires', auteur: 'Alexandre Dumas', annee: '1844', pays: 'France', age: 13, niveau: 'ambitieux', heures: 20, genres: ['aventure', 'amitie'], droits: 'public', couleur: 2, emoji: '⚔️',
      pitch: 'Le jeune d\'Artagnan arrive à Paris et se lie à Athos, Porthos et Aramis. Chevauchées, complots et fidélité : « Un pour tous, tous pour un ! »' },
    { id: 'arsene-lupin', titre: 'Arsène Lupin, gentleman cambrioleur', auteur: 'Maurice Leblanc', annee: '1907', pays: 'France', age: 12, niveau: 'intermediaire', heures: 5, genres: ['mystere', 'humour'], droits: 'public', couleur: 8, emoji: '🎩',
      pitch: 'Élégant, insaisissable et toujours un coup d\'avance, Arsène Lupin vole les riches avec panache. Des nouvelles à énigmes où l\'on cherche le tour de passe-passe.' },
    { id: 'petit-prince', titre: 'Le Petit Prince', auteur: 'Antoine de Saint-Exupéry', annee: '1943', pays: 'France', age: 10, niveau: 'facile', heures: 2, genres: ['imaginaire', 'amitie', 'poesie'], droits: 'protege', couleur: 1, emoji: '🌹',
      pitch: 'Un aviateur tombé en panne dans le désert rencontre un petit garçon venu d\'une autre planète. Un conte sur l\'amitié et sur ce qui compte vraiment, qu\'on relit à tout âge.' },
    { id: 'homme-arbres', titre: 'L\'Homme qui plantait des arbres', auteur: 'Jean Giono', annee: '1953', pays: 'France', age: 10, niveau: 'facile', heures: 1, genres: ['nature'], droits: 'protege', couleur: 3, emoji: '🌳',
      pitch: 'Dans une région désolée de Provence, un berger plante des glands, un à un, pendant des années. Un court récit sur la patience et la nature qui renaît.' },
    { id: 'sorciere-mouffetard', titre: 'La Sorcière de la rue Mouffetard', auteur: 'Pierre Gripari', annee: '1967', pays: 'France', age: 9, niveau: 'facile', heures: 2, genres: ['contes', 'humour'], droits: 'protege', couleur: 7, emoji: '🧙',
      pitch: 'Des contes inventés dans un quartier de Paris, où une sorcière fait ses courses et où les objets parlent. Drôles, absurdes et pleins de jeux de langue.' },
    { id: 'roman-renart', titre: 'Le Roman de Renart', auteur: 'Auteurs anonymes', annee: 'XIIe-XIIIe siècle', date: 1175, pays: 'France', age: 10, niveau: 'intermediaire', heures: 4, genres: ['humour', 'nature', 'contes'], droits: 'public', couleur: 4, emoji: '🦊',
      pitch: 'Renart le goupil joue des tours à Ysengrin le loup, à Chantecler le coq et même au roi Noble le lion. Ce goupil a eu tant de succès que son nom a remplacé le mot « goupil ».' },
    { id: 'yvain', titre: 'Yvain ou le Chevalier au lion', auteur: 'Chrétien de Troyes', annee: 'vers 1177', date: 1177, pays: 'France', age: 12, niveau: 'ambitieux', heures: 4, genres: ['aventure', 'mythes'], droits: 'public', couleur: 6, emoji: '🦁',
      pitch: 'Un chevalier de la Table ronde part à l\'aventure, sauve un lion qui devient son fidèle compagnon et apprend ce que veut dire tenir parole. Un roman de chevalerie du Moyen Âge.' },
    { id: 'perceval', titre: 'Perceval ou le Conte du Graal', auteur: 'Chrétien de Troyes', annee: 'vers 1181', date: 1181, pays: 'France', age: 12, niveau: 'ambitieux', heures: 5, genres: ['aventure', 'mythes'], droits: 'public', couleur: 3, emoji: '🏆',
      pitch: 'Un jeune garçon élevé au fond des bois découvre des chevaliers et rêve de les rejoindre. De maladresses en apprentissages, il arrive au château du mystérieux Graal. Le premier récit de la quête du Graal.' },
    { id: 'erec-enide', titre: 'Érec et Énide', auteur: 'Chrétien de Troyes', annee: 'vers 1170', date: 1170, pays: 'France', age: 15, niveau: 'ambitieux', heures: 4, genres: ['aventure', 'mythes'], droits: 'public', couleur: 8, emoji: '💍',
      pitch: 'Le chevalier Érec et Énide, son épouse, partent ensemble sur les routes et apprennent à se faire confiance. Le plus ancien roman de la Table ronde en français, plein de tournois et de cours royales.' },
    { id: 'lancelot', titre: 'Lancelot ou le Chevalier de la charrette', auteur: 'Chrétien de Troyes', annee: 'vers 1177', date: 1178, pays: 'France', age: 15, niveau: 'ambitieux', heures: 4, genres: ['aventure', 'mythes'], droits: 'public', couleur: 1, emoji: '🌉',
      pitch: 'La reine Guenièvre a été enlevée. Pour la délivrer, Lancelot accepte tout, même de monter dans une charrette, puis de franchir un pont aussi tranchant qu\'une épée. Le roman qui a fait de Lancelot le plus célèbre des chevaliers.' },
    { id: 'cliges', titre: 'Cligès', auteur: 'Chrétien de Troyes', annee: 'vers 1176', date: 1176, pays: 'France', age: 15, niveau: 'ambitieux', heures: 4, genres: ['aventure', 'mythes'], droits: 'public', couleur: 5, emoji: '🗼',
      pitch: 'De Constantinople à la cour du roi Arthur, le jeune Cligès, neveu de l\'empereur, aime la belle Fénice. Ruses, tournois et tour secrète : un roman d\'aventure et d\'amour entre l\'Orient et la Bretagne.' },
    { id: 'contes-perrault', titre: 'Contes', auteur: 'Charles Perrault', annee: '1697', pays: 'France', age: 9, niveau: 'facile', heures: 2, genres: ['contes'], droits: 'public', couleur: 2, emoji: '🐈‍⬛',
      pitch: 'Cendrillon, le Chat botté, la Belle au bois dormant, Riquet à la houppe : des contes de nourrice, mis à la mode dans les salons du temps de Louis XIV, chacun suivi de sa morale en vers.' },
    { id: 'belle-bete', titre: 'La Belle et la Bête', auteur: 'Jeanne-Marie Leprince de Beaumont', annee: '1756', pays: 'France', age: 9, niveau: 'facile', heures: 1, genres: ['contes'], droits: 'public', couleur: 7, emoji: '🌹',
      pitch: 'Pour sauver son père, Belle part vivre dans le château d\'une Bête. Elle apprend à voir au-delà des apparences. La version courte et célèbre de ce conte.' },
    { id: 'contes-aulnoy', titre: 'Contes de fées', auteur: 'Madame d\'Aulnoy', annee: '1697', pays: 'France', age: 10, niveau: 'intermediaire', heures: 4, genres: ['contes', 'imaginaire'], droits: 'public', couleur: 5, emoji: '🧚',
      pitch: 'C\'est elle qui a fait connaître l\'expression « contes de fées ». L\'Oiseau bleu, la Chatte blanche, la Biche au bois : des contes riches en métamorphoses et en palais enchantés.' }
  ]);

  add('mythes', [
    { id: 'odyssee', titre: 'L\'Odyssée', auteur: 'Homère', annee: 'VIIIe siècle av. J.-C.', date: -750, pays: 'Grèce', age: 11, niveau: 'intermediaire', heures: 8, genres: ['mythes', 'aventure', 'voyages'], droits: 'public', couleur: 1, emoji: '🌊',
      pitch: 'Après la guerre de Troie, Ulysse met dix ans à rentrer chez lui : sirènes, magicienne, géant à un œil, dieux capricieux. Le grand récit de voyage de la Grèce antique. Commence par une adaptation pour la jeunesse.' },
    { id: 'metamorphoses', titre: 'Les Métamorphoses', auteur: 'Ovide', annee: 'vers l\'an 8', date: 8, pays: 'Rome antique', age: 12, niveau: 'ambitieux', heures: 10, genres: ['mythes', 'poesie'], droits: 'public', couleur: 5, emoji: '🦋',
      pitch: 'Narcisse, Écho, Midas, Icare, Pygmalion : les mythes grecs et romains où des humains se changent en fleur, en arbre ou en étoile. La source de mille tableaux et de mille mots.' },
    { id: 'fables-esope', titre: 'Fables', auteur: 'Ésope', annee: 'VIe siècle av. J.-C.', date: -550, pays: 'Grèce', age: 9, niveau: 'facile', heures: 2, genres: ['contes', 'nature'], droits: 'public', couleur: 6, emoji: '🐢',
      pitch: 'Le lièvre et la tortue, le corbeau et le renard : les fables de la Grèce antique dont La Fontaine s\'est inspiré. Très courtes, avec une leçon à la fin.' },
    { id: 'edda', titre: 'L\'Edda', auteur: 'Snorri Sturluson', annee: 'vers 1220', date: 1220, pays: 'Islande', age: 12, niveau: 'intermediaire', heures: 4, genres: ['mythes', 'imaginaire'], droits: 'public', couleur: 8, emoji: '⚡',
      pitch: 'Odin, Thor et son marteau, le rusé Loki, l\'arbre-monde Yggdrasil : les mythes des peuples du Nord, mis par écrit en Islande au Moyen Âge.' },
    { id: 'kalevala', titre: 'Le Kalevala', auteur: 'Elias Lönnrot', annee: '1835', pays: 'Finlande', age: 13, niveau: 'ambitieux', heures: 12, genres: ['mythes', 'poesie'], droits: 'public', couleur: 1, emoji: '🎻',
      pitch: 'Un médecin a parcouru les campagnes pour recueillir les chants anciens de son peuple. Il en a fait cette épopée où un vieux barde enchante le monde avec son kantele.' },
    { id: 'mabinogion', titre: 'Les Mabinogion', auteur: 'Auteurs anonymes', annee: 'XIe-XIIIe siècle', date: 1200, pays: 'Pays de Galles', age: 13, niveau: 'ambitieux', heures: 8, genres: ['mythes', 'contes'], droits: 'public', couleur: 3, emoji: '🐉',
      pitch: 'Les récits merveilleux du pays de Galles : rois, enchanteurs, chaudron magique et premières aventures du roi Arthur. Une porte vers les légendes celtes.' },
    { id: 'ramayana', titre: 'Le Ramayana', auteur: 'Valmiki', annee: 'Antiquité', date: -300, pays: 'Inde', age: 12, niveau: 'intermediaire', heures: 6, genres: ['mythes', 'aventure'], droits: 'public', couleur: 4, emoji: '🐒',
      pitch: 'Le prince Rama part retrouver Sita, aidé du dieu-singe Hanuman et de toute une armée d\'animaux. L\'une des grandes épopées de l\'Inde, à découvrir dans une version pour la jeunesse.' },
    { id: 'voyage-ouest', titre: 'Le Voyage vers l\'Ouest', auteur: 'Wu Cheng\'en', annee: 'vers 1592', date: 1592, pays: 'Chine', age: 11, niveau: 'intermediaire', heures: 8, genres: ['mythes', 'aventure', 'humour'], droits: 'public', couleur: 2, emoji: '🐵',
      pitch: 'Sun Wukong, le Roi des singes, insolent et invincible, escorte un moine jusqu\'en Inde. Nuages volants, bâton magique et soixante-douze métamorphoses : l\'aventure la plus célèbre de Chine.' },
    { id: 'lusiades', titre: 'Les Lusiades', auteur: 'Luís de Camões', annee: '1572', pays: 'Portugal', age: 13, niveau: 'ambitieux', heures: 8, genres: ['mythes', 'voyages', 'poesie'], droits: 'public', couleur: 1, emoji: '⛵',
      pitch: 'L\'épopée du Portugal : Vasco de Gama ouvre la route des Indes par la mer, sous le regard des dieux de l\'Olympe qui se disputent son sort. Le grand poème des navigateurs.' }
  ]);

  add('contes', [
    { id: 'contes-grimm', titre: 'Contes', auteur: 'Jacob et Wilhelm Grimm', annee: '1812', pays: 'Allemagne', age: 9, niveau: 'facile', heures: 4, genres: ['contes'], droits: 'public', couleur: 3, emoji: '🌲',
      pitch: 'Hänsel et Gretel, Blanche-Neige, les Musiciens de Brême : deux frères savants ont recueilli les contes que l\'on racontait dans les villages d\'Allemagne.' },
    { id: 'contes-andersen', titre: 'Contes', auteur: 'Hans Christian Andersen', annee: '1835', pays: 'Danemark', age: 9, niveau: 'facile', heures: 4, genres: ['contes', 'poesie'], droits: 'public', couleur: 1, emoji: '🦢',
      pitch: 'Le vilain petit canard, la Reine des neiges, la Princesse au petit pois : les contes du grand conteur danois, poétiques et pleins de tendresse.' },
    { id: 'contes-russes', titre: 'Contes populaires russes', auteur: 'Alexandre Afanassiev', annee: '1855', pays: 'Russie', age: 9, niveau: 'facile', heures: 5, genres: ['contes', 'imaginaire'], droits: 'public', couleur: 2, emoji: '🪆',
      pitch: 'Baba Yaga et sa maison sur pattes de poule, l\'Oiseau de feu, Vassilissa la très belle : les contes recueillis dans toute la Russie au XIXe siècle.' },
    { id: 'contes-pouchkine', titre: 'Contes', auteur: 'Alexandre Pouchkine', annee: '1831', pays: 'Russie', age: 9, niveau: 'intermediaire', heures: 2, genres: ['contes', 'poesie'], droits: 'public', couleur: 6, emoji: '🐟',
      pitch: 'Le pêcheur et le petit poisson d\'or, le tsar Saltane, le coq d\'or : le plus grand poète russe a mis en vers des contes, dont ceux que lui racontait sa nourrice.' },
    { id: 'contes-norvegiens', titre: 'Contes norvégiens', auteur: 'Peter Christen Asbjørnsen et Jørgen Moe', annee: '1841', pays: 'Norvège', age: 9, niveau: 'facile', heures: 4, genres: ['contes', 'nature'], droits: 'public', couleur: 8, emoji: '🏔️',
      pitch: 'Trolls des montagnes, trois boucs malins sur un pont, un ours blanc qui frappe à la porte : les contes du grand Nord, recueillis dans les fermes de Norvège.' },
    { id: 'contes-irlande', titre: 'Contes de fées et contes populaires d\'Irlande', auteur: 'William Butler Yeats', annee: '1888', pays: 'Irlande', age: 11, niveau: 'intermediaire', heures: 4, genres: ['contes', 'imaginaire'], droits: 'public', couleur: 3, emoji: '🍀',
      pitch: 'Lutins cordonniers, peuple des fées et géants des collines : un grand poète irlandais a rassemblé les histoires que l\'on se racontait au coin du feu.' },
    { id: 'panchatantra', titre: 'Le Pañchatantra', auteur: 'Attribué à Vishnu Sharma', annee: 'Antiquité', date: -200, pays: 'Inde', age: 9, niveau: 'facile', heures: 3, genres: ['contes', 'nature', 'humour'], droits: 'public', couleur: 4, emoji: '🐘',
      pitch: 'Un sage enseigne à trois princes à l\'aide de fables où les animaux parlent. Ces histoires venues de l\'Inde ont voyagé dans le monde entier, jusqu\'à La Fontaine.' },
    { id: 'coupeur-bambous', titre: 'Le Conte du coupeur de bambous', auteur: 'Auteur anonyme', annee: 'Xe siècle', date: 950, pays: 'Japon', age: 10, niveau: 'facile', heures: 1, genres: ['contes', 'imaginaire'], droits: 'public', couleur: 7, emoji: '🎋',
      pitch: 'Un vieux coupeur de bambous trouve une minuscule princesse dans une tige lumineuse. Le plus ancien conte du Japon, où la Lune joue un grand rôle.' },
    { id: 'sente-etroite', titre: 'La Sente étroite du Bout-du-Monde', auteur: 'Matsuo Bashō', annee: '1702', pays: 'Japon', age: 12, niveau: 'intermediaire', heures: 2, genres: ['poesie', 'voyages', 'nature'], droits: 'public', couleur: 5, emoji: '🍃',
      pitch: 'Le grand maître du haïku part à pied vers le nord du Japon. Son carnet de voyage mêle récit et poèmes de trois vers qui saisissent un instant de nature.' },
    { id: 'histoires-comme-ca', titre: 'Histoires comme ça', auteur: 'Rudyard Kipling', annee: '1902', pays: 'Angleterre', age: 9, niveau: 'facile', heures: 2, genres: ['contes', 'humour', 'nature'], droits: 'public', couleur: 6, emoji: '🐫',
      pitch: 'Pourquoi le chameau a-t-il une bosse ? Comment l\'éléphant a-t-il eu sa trompe ? Des contes farfelus, écrits pour être lus à voix haute à des enfants.' },
    { id: 'munchhausen', titre: 'Les Aventures du baron de Münchhausen', auteur: 'Rudolf Erich Raspe et Gottfried August Bürger', annee: '1785', pays: 'Allemagne', age: 10, niveau: 'facile', heures: 3, genres: ['humour', 'aventure', 'imaginaire'], droits: 'public', couleur: 4, emoji: '🐎',
      pitch: 'Le baron voyage sur un boulet de canon, se sort d\'un marais en se tirant par les cheveux et visite la Lune. Les plus énormes vantardises de la littérature, racontées avec le plus grand sérieux.' },
    { id: 'oiseau-bleu', titre: 'L\'Oiseau bleu', auteur: 'Maurice Maeterlinck', annee: '1908', pays: 'Belgique', age: 10, niveau: 'intermediaire', heures: 2, genres: ['theatre', 'imaginaire', 'contes'], droits: 'public', couleur: 1, emoji: '🐦',
      pitch: 'La veille de Noël, deux enfants partent chercher l\'oiseau bleu du bonheur, accompagnés du Chien, du Chat, du Pain et de la Lumière. Une pièce-conte de l\'écrivain belge, prix Nobel.' },
    { id: 'kachtanka', titre: 'Kachtanka', auteur: 'Anton Tchekhov', annee: '1887', pays: 'Russie', age: 9, niveau: 'facile', heures: 1, genres: ['nature', 'amitie'], droits: 'public', couleur: 5, emoji: '🐕',
      pitch: 'Une petite chienne perdue dans les rues enneigées est recueillie par un clown, qui lui apprend des tours avec un jars, un chat et un cochon. Une nouvelle pleine de tendresse.' },
    { id: 'contes-magyars', titre: 'Contes et légendes magyars', auteur: 'Elek Benedek', annee: '1894', pays: 'Hongrie', age: 9, niveau: 'facile', heures: 4, genres: ['contes', 'imaginaire'], droits: 'public', couleur: 2, emoji: '🐎',
      pitch: 'Un arbre extraordinaire, le cerf merveilleux, des cadets courageux et des rois mis à l\'épreuve : les contes du peuple hongrois, réunis par le grand conteur de la Hongrie.' },
    { id: 'plus-grande-fleur', titre: 'La Plus Grande Fleur du monde', auteur: 'José Saramago', annee: '2001', pays: 'Portugal', age: 9, niveau: 'facile', heures: 1, genres: ['contes', 'nature'], droits: 'protege', couleur: 3, emoji: '🌻',
      pitch: 'Un petit garçon part au-delà de son village et trouve une fleur qui se fane. Il va chercher de l\'eau, très loin. Un conte du prix Nobel portugais sur le courage des petits gestes.' }
  ]);

  add('monde', [
    { id: 'don-quichotte', titre: 'Don Quichotte', auteur: 'Miguel de Cervantès', annee: '1605', pays: 'Espagne', age: 13, niveau: 'ambitieux', heures: 20, genres: ['humour', 'aventure', 'voyages'], droits: 'public', couleur: 4, emoji: '🛡️',
      pitch: 'Un gentilhomme a lu tant de romans de chevalerie qu\'il part lui-même en chevalier, avec Sancho Panza pour écuyer. Il prend les moulins pour des géants. L\'un des premiers grands romans d\'Europe.' },
    { id: 'pinocchio', titre: 'Les Aventures de Pinocchio', auteur: 'Carlo Collodi', annee: '1883', pays: 'Italie', age: 9, niveau: 'facile', heures: 4, genres: ['imaginaire', 'aventure'], droits: 'public', couleur: 2, emoji: '🪵',
      pitch: 'Un pantin de bois taillé par le vieux Geppetto veut vivre sa vie et enchaîne les bêtises. Le roman italien d\'origine est plus riche et plus drôle que les dessins animés.' },
    { id: 'heidi', titre: 'Heidi', auteur: 'Johanna Spyri', annee: '1880', pays: 'Suisse', age: 9, niveau: 'facile', heures: 6, genres: ['nature', 'amitie'], droits: 'public', couleur: 3, emoji: '🏔️',
      pitch: 'Heidi part vivre chez son grand-père dans un chalet des Alpes suisses. Chèvres, alpages et amitié : un roman lumineux sur la montagne et la joie de vivre.' },
    { id: 'vent-saules', titre: 'Le Vent dans les saules', auteur: 'Kenneth Grahame', annee: '1908', pays: 'Angleterre', age: 10, niveau: 'intermediaire', heures: 6, genres: ['nature', 'amitie', 'humour'], droits: 'public', couleur: 3, emoji: '🐸',
      pitch: 'La Taupe, le Rat d\'eau, le Blaireau et l\'incorrigible Crapaud vivent au bord d\'une rivière anglaise. Pique-niques, balades en barque et folies automobiles.' },
    { id: 'peter-pan', titre: 'Peter Pan', auteur: 'James Matthew Barrie', annee: '1911', pays: 'Angleterre', age: 9, niveau: 'facile', heures: 4, genres: ['imaginaire', 'aventure'], droits: 'public', couleur: 7, emoji: '🧚',
      pitch: 'Un garçon qui refuse de grandir emmène Wendy et ses frères au Pays imaginaire, avec la fée Clochette, les enfants perdus et le capitaine Crochet.' },
    { id: 'chant-noel', titre: 'Un chant de Noël', auteur: 'Charles Dickens', annee: '1843', pays: 'Angleterre', age: 11, niveau: 'intermediaire', heures: 2, genres: ['imaginaire', 'amitie'], droits: 'public', couleur: 8, emoji: '🕯️',
      pitch: 'Le vieux Scrooge déteste Noël et la générosité. Trois esprits lui rendent visite pendant la nuit. Un conte de Noël sur le pouvoir de changer.' },
    { id: 'fantome-canterville', titre: 'Le Fantôme de Canterville', auteur: 'Oscar Wilde', annee: '1887', pays: 'Angleterre', age: 11, niveau: 'facile', heures: 1, genres: ['humour', 'imaginaire'], droits: 'public', couleur: 6, emoji: '👻',
      pitch: 'Une famille américaine s\'installe dans un vieux château anglais hanté. Le fantôme fait de son mieux pour l\'effrayer… sans le moindre succès. Une nouvelle très drôle.' },
    { id: 'jardin-secret', titre: 'Le Jardin secret', auteur: 'Frances Hodgson Burnett', annee: '1911', pays: 'Angleterre', age: 10, niveau: 'intermediaire', heures: 6, genres: ['nature', 'amitie'], droits: 'public', couleur: 3, emoji: '🗝️',
      pitch: 'Mary, une fillette grognon, découvre dans un manoir du Yorkshire un jardin fermé à clé depuis dix ans. En le soignant, elle va elle-même s\'épanouir.' },
    { id: 'sherlock-holmes', titre: 'Les Aventures de Sherlock Holmes', auteur: 'Arthur Conan Doyle', annee: '1892', pays: 'Angleterre', age: 12, niveau: 'intermediaire', heures: 6, genres: ['mystere'], droits: 'public', couleur: 8, emoji: '🔍',
      pitch: 'Douze enquêtes du plus célèbre détective, racontées par son ami le docteur Watson. Observer, déduire, surprendre : chaque nouvelle est un défi pour le lecteur.' },
    { id: 'mary-poppins', titre: 'Mary Poppins', auteur: 'Pamela Lyndon Travers', annee: '1934', pays: 'Angleterre', age: 9, niveau: 'facile', heures: 3, genres: ['imaginaire', 'humour'], droits: 'protege', couleur: 1, emoji: '☂️',
      pitch: 'Une nourrice arrive avec le vent d\'est, son parapluie et son sac sans fond. Avec elle, les enfants Banks prennent le thé au plafond et voyagent autour du monde.' },
    { id: 'narnia', titre: 'Le Lion, la Sorcière blanche et l\'Armoire magique', auteur: 'C. S. Lewis', annee: '1950', pays: 'Angleterre', age: 9, niveau: 'facile', heures: 4, genres: ['imaginaire', 'aventure'], droits: 'protege', couleur: 5, emoji: '🦁',
      pitch: 'Quatre enfants passent à travers une armoire et découvrent Narnia, un pays sous la neige où les animaux parlent. Le premier voyage d\'une série célèbre.' },
    { id: 'harry-potter', titre: 'Harry Potter à l\'école des sorciers', auteur: 'J. K. Rowling', annee: '1997', pays: 'Angleterre', age: 9, niveau: 'facile', heures: 7, genres: ['imaginaire', 'amitie', 'aventure'], droits: 'protege', couleur: 7, emoji: '🦉',
      pitch: 'Le jour de ses onze ans, Harry apprend qu\'il est sorcier et part pour une école de magie cachée dans un château. Le début d\'une série qui a donné le goût de lire à des millions d\'enfants.' },
    { id: 'charlie-chocolaterie', titre: 'Charlie et la chocolaterie', auteur: 'Roald Dahl', annee: '1964', pays: 'Angleterre', age: 9, niveau: 'facile', heures: 3, genres: ['humour', 'imaginaire'], droits: 'protege', couleur: 4, emoji: '🍫',
      pitch: 'Cinq tickets d\'or ouvrent les portes de la mystérieuse chocolaterie de Willy Wonka. Rivières de chocolat, ascenseur de verre et enfants trop gâtés : drôle et inventif.' },
    { id: 'histoire-sans-fin', titre: 'L\'Histoire sans fin', auteur: 'Michael Ende', annee: '1979', pays: 'Allemagne', age: 11, niveau: 'intermediaire', heures: 10, genres: ['imaginaire', 'aventure'], droits: 'protege', couleur: 2, emoji: '📕',
      pitch: 'Bastien emprunte en cachette un livre étrange et plonge dans le Pays fantastique, qui a besoin de lui. Un roman sur le pouvoir de l\'imagination et de la lecture.' },
    { id: 'fifi-brindacier', titre: 'Fifi Brindacier', auteur: 'Astrid Lindgren', annee: '1945', pays: 'Suède', age: 9, niveau: 'facile', heures: 3, genres: ['humour', 'amitie'], droits: 'protege', couleur: 2, emoji: '🐴',
      pitch: 'Fifi vit seule avec un cheval et un singe, soulève son cheval à bout de bras et ne va pas à l\'école. La petite fille la plus forte du monde, et la plus libre.' },
    { id: 'moumines', titre: 'Moumine le troll', auteur: 'Tove Jansson', annee: '1948', pays: 'Finlande', age: 9, niveau: 'facile', heures: 3, genres: ['imaginaire', 'nature', 'amitie'], droits: 'protege', couleur: 5, emoji: '🌼',
      pitch: 'Dans leur vallée, Moumine et ses amis trouvent un chapeau magique qui transforme tout ce qu\'on y met. Douceur, fantaisie et aventures au fil des saisons.' },
    { id: 'magicien-oz', titre: 'Le Magicien d\'Oz', auteur: 'L. Frank Baum', annee: '1900', pays: 'États-Unis', age: 9, niveau: 'facile', heures: 3, genres: ['imaginaire', 'amitie', 'voyages'], droits: 'public', couleur: 3, emoji: '👠',
      pitch: 'Une tornade emporte Dorothée au pays d\'Oz. Avec un épouvantail, un bûcheron de fer blanc et un lion peureux, elle suit la route de briques jaunes.' },
    { id: 'quatre-filles', titre: 'Les Quatre Filles du docteur March', auteur: 'Louisa May Alcott', annee: '1868', pays: 'États-Unis', age: 11, niveau: 'intermediaire', heures: 9, genres: ['amitie'], droits: 'public', couleur: 6, emoji: '🎀',
      pitch: 'Meg, Jo, Beth et Amy grandissent ensemble pendant que leur père est loin. Théâtre au grenier, rêves d\'écrivain et entraide : un roman sur la famille et sur la vocation.' },
    { id: 'anne-pignons', titre: 'Anne… la maison aux pignons verts', auteur: 'Lucy Maud Montgomery', annee: '1908', pays: 'Canada', age: 10, niveau: 'intermediaire', heures: 8, genres: ['amitie', 'nature', 'humour'], droits: 'public', couleur: 3, emoji: '🍎',
      pitch: 'Un frère et une sœur attendaient un garçon pour la ferme : c\'est Anne, rousse, bavarde et rêveuse, qui arrive. Elle va transformer la vie de tout le village.' },
    { id: 'totto-chan', titre: 'Totto-chan, la petite fille à la fenêtre', auteur: 'Tetsuko Kuroyanagi', annee: '1981', pays: 'Japon', age: 10, niveau: 'facile', heures: 4, genres: ['amitie', 'humour'], droits: 'protege', couleur: 1, emoji: '🚃',
      pitch: 'Renvoyée de sa première école, Totto-chan rejoint une école installée dans de vieux wagons de train, où l\'on apprend autrement. Un souvenir d\'enfance vrai et joyeux.' },
    { id: 'lune-nouvelle', titre: 'La Jeune Lune', auteur: 'Rabindranath Tagore', annee: '1913', pays: 'Inde', age: 10, niveau: 'facile', heures: 1, genres: ['poesie'], droits: 'public', couleur: 7, emoji: '🌙',
      pitch: 'Des poèmes en prose sur l\'enfance, les jeux et la tendresse entre une mère et son enfant, par le poète indien qui fut le premier prix Nobel de littérature venu d\'Asie.' },
    { id: 'poemes-li-bai', titre: 'Poèmes', auteur: 'Li Bai', annee: 'VIIIe siècle', date: 740, pays: 'Chine', age: 11, niveau: 'intermediaire', heures: 1, genres: ['poesie', 'nature'], droits: 'public', couleur: 8, emoji: '🌕',
      pitch: 'Le clair de lune sur le lit, les montagnes dans la brume, l\'amitié et les voyages : les poèmes courts du plus célèbre poète de la Chine ancienne, que les enfants chinois apprennent encore par cœur.' },
    { id: 'histoires-telephone', titre: 'Histoires au téléphone', auteur: 'Gianni Rodari', annee: '1962', pays: 'Italie', age: 9, niveau: 'facile', heures: 2, genres: ['contes', 'humour', 'imaginaire'], droits: 'protege', couleur: 6, emoji: '☎️',
      pitch: 'Un papa toujours en voyage raconte chaque soir une histoire à sa fille par téléphone, et il doit faire court car l\'appel coûte cher. Des contes minuscules, drôles et pleins d\'invention.' },
    { id: 'grand-mere', titre: 'Grand-mère', auteur: 'Božena Němcová', annee: '1855', pays: 'Tchéquie', age: 11, niveau: 'intermediaire', heures: 6, genres: ['nature', 'contes'], droits: 'public', couleur: 5, emoji: '👵',
      pitch: 'Une grand-mère vient vivre avec ses petits-enfants dans une vallée de Bohême. Fêtes, saisons, légendes et sagesse paysanne : le livre le plus aimé de la littérature tchèque.' },
    { id: 'souvenirs-creanga', titre: 'Souvenirs d\'enfance', auteur: 'Ion Creangă', annee: '1881', pays: 'Roumanie', age: 11, niveau: 'intermediaire', heures: 3, genres: ['humour', 'nature'], droits: 'public', couleur: 4, emoji: '🍒',
      pitch: 'Le petit Nică grandit dans un village de Moldavie : cerises chapardées, bains dans la rivière, école buissonnière. Des souvenirs savoureux, racontés avec l\'humour des conteurs de village.' },
    { id: 'roi-concombres', titre: 'Le Roi des concombres', auteur: 'Christine Nöstlinger', annee: '1972', pays: 'Autriche', age: 10, niveau: 'facile', heures: 3, genres: ['humour', 'imaginaire'], droits: 'protege', couleur: 3, emoji: '🥒',
      pitch: 'Un matin, un drôle de roi en forme de concombre s\'installe dans une famille viennoise et exige d\'être servi. Une comédie familiale pleine de fantaisie.' },
    { id: 'garcons-rue-paul', titre: 'Les Garçons de la rue Paul', auteur: 'Ferenc Molnár', annee: '1906', pays: 'Hongrie', age: 11, niveau: 'intermediaire', heures: 4, genres: ['amitie', 'aventure'], droits: 'public', couleur: 8, emoji: '🪵',
      pitch: 'À Budapest, une bande de garçons défend son terrain de jeu, un chantier de bois, contre la bande rivale du jardin botanique. Le grand roman de l\'amitié et du courage en Hongrie. Attention : la fin est émouvante.' },
    { id: 'fille-de-la-mer', titre: 'La Petite Fille de la mer', auteur: 'Sophia de Mello Breyner Andresen', annee: '1958', pays: 'Portugal', age: 9, niveau: 'facile', heures: 1, genres: ['contes', 'nature', 'amitie'], droits: 'protege', couleur: 1, emoji: '🐚',
      pitch: 'Un garçon qui vit au bord de l\'océan rencontre une petite fille qui vit dans la mer avec ses amis des profondeurs. Un conte poétique de la grande poétesse portugaise.' },
    { id: 'academie-kleks', titre: 'L\'Académie de M. Kleks', auteur: 'Jan Brzechwa', annee: '1946', pays: 'Pologne', age: 9, niveau: 'facile', heures: 4, genres: ['imaginaire', 'humour'], droits: 'protege', couleur: 7, emoji: '🖋️',
      pitch: 'Dans l\'académie du fantasque M. Kleks, au cœur d\'un parc enchanté, les leçons ne ressemblent à aucune autre. Un classique de la jeunesse polonaise, plein de fantaisie.' }
  ]);

  // Grands lecteurs (15 ans, 18 ans et plus), mêmes critères : qualité reconnue, contenu positif
  add('francais', [
    { id: 'gargantua', titre: 'Gargantua', auteur: 'François Rabelais', annee: '1534', pays: 'France', age: 16, niveau: 'ambitieux', heures: 6, genres: ['humour', 'imaginaire'], droits: 'public', couleur: 4, emoji: '🍷',
      pitch: 'La naissance, l\'éducation et les exploits d\'un géant joyeux, jusqu\'à l\'abbaye de Thélème où la devise est « Fais ce que voudras ». Le grand rire de la Renaissance, à lire en français modernisé.' },
    { id: 'amours-ronsard', titre: 'Odes et Amours', auteur: 'Pierre de Ronsard', annee: '1550-1552', pays: 'France', age: 15, niveau: 'intermediaire', heures: 2, genres: ['poesie'], droits: 'public', couleur: 6, emoji: '🌹',
      pitch: '« Mignonne, allons voir si la rose… » Les odes et les sonnets du prince des poètes de la Renaissance : la beauté des roses, du printemps et du temps qu\'il faut cueillir.' },
    { id: 'essais-montaigne', titre: 'Essais', auteur: 'Michel de Montaigne', annee: '1580', pays: 'France', age: 18, niveau: 'ambitieux', heures: 30, genres: ['amitie'], droits: 'public', couleur: 5, emoji: '🧭',
      pitch: 'Montaigne se prend lui-même pour sujet et parle de tout : l\'amitié, l\'éducation, les voyages, la peur, le bonheur. « Que sais-je ? » Un compagnon pour toute une vie, à picorer chapitre par chapitre.' },
    { id: 'tartuffe', titre: 'Le Tartuffe', auteur: 'Molière', annee: '1664', pays: 'France', age: 14, niveau: 'intermediaire', heures: 2, genres: ['theatre', 'humour'], droits: 'public', couleur: 8, emoji: '🎭',
      pitch: 'Orgon a recueilli chez lui un faux dévot qui le mène par le bout du nez. Toute la famille s\'unit pour ouvrir les yeux du maître de maison. La comédie qui a fait scandale.' },
    { id: 'misanthrope', titre: 'Le Misanthrope', auteur: 'Molière', annee: '1666', pays: 'France', age: 15, niveau: 'ambitieux', heures: 2, genres: ['theatre', 'humour'], droits: 'public', couleur: 1, emoji: '🎭',
      pitch: 'Alceste ne supporte pas les politesses hypocrites du monde… et il est amoureux de Célimène, qui les adore. Une comédie brillante sur la sincérité.' },
    { id: 'caracteres', titre: 'Les Caractères', auteur: 'Jean de La Bruyère', annee: '1688', pays: 'France', age: 16, niveau: 'ambitieux', heures: 6, genres: ['humour'], droits: 'public', couleur: 7, emoji: '🪞',
      pitch: 'Le distrait, le bavard, le vaniteux : de courts portraits qui croquent les travers humains avec une précision redoutable. On s\'y reconnaît, et on reconnaît ses voisins.' },
    { id: 'jeu-amour-hasard', titre: 'Le Jeu de l\'amour et du hasard', auteur: 'Marivaux', annee: '1730', pays: 'France', age: 14, niveau: 'intermediaire', heures: 2, genres: ['theatre', 'humour'], droits: 'public', couleur: 6, emoji: '💌',
      pitch: 'Pour observer celui qu\'on veut lui faire épouser, Silvia échange son rôle avec sa servante. Mais le prétendant a eu exactement la même idée. Une comédie vive et pleine d\'esprit.' },
    { id: 'zadig', titre: 'Zadig', auteur: 'Voltaire', annee: '1748', pays: 'France', age: 14, niveau: 'intermediaire', heures: 2, genres: ['humour', 'voyages'], droits: 'public', couleur: 4, emoji: '🐎',
      pitch: 'Dans l\'ancienne Babylone, le jeune et sage Zadig va de surprise en surprise. Ses déductions sur un cheval et une chienne qu\'il n\'a jamais vus inspireront même les détectives.' },
    { id: 'mariage-figaro', titre: 'Le Mariage de Figaro', auteur: 'Beaumarchais', annee: '1784', pays: 'France', age: 15, niveau: 'intermediaire', heures: 3, genres: ['theatre', 'humour'], droits: 'public', couleur: 2, emoji: '💍',
      pitch: 'Figaro veut épouser Suzanne, mais son maître le comte a d\'autres projets. Une « folle journée » de quiproquos, de déguisements et de répliques étincelantes.' },
    { id: 'jacques-fataliste', titre: 'Jacques le fataliste et son maître', auteur: 'Denis Diderot', annee: '1796', pays: 'France', age: 18, niveau: 'ambitieux', heures: 8, genres: ['humour', 'voyages'], droits: 'public', couleur: 3, emoji: '🐴',
      pitch: 'Un valet et son maître voyagent à cheval. Jacques promet de raconter ses amours, mais tout l\'interrompt, à commencer par le narrateur qui s\'amuse avec le lecteur. Un roman d\'une liberté folle.' },
    { id: 'histoires-naturelles', titre: 'Histoires naturelles', auteur: 'Jules Renard', annee: '1896', pays: 'France', age: 12, niveau: 'facile', heures: 2, genres: ['nature', 'humour', 'poesie'], droits: 'public', couleur: 3, emoji: '🐌',
      pitch: '« Le papillon : ce billet doux plié en deux cherche une adresse de fleur. » Des portraits d\'animaux en quelques lignes, drôles et justes comme des petits tableaux.' },
    { id: 'chez-swann', titre: 'Du côté de chez Swann', auteur: 'Marcel Proust', annee: '1913', pays: 'France', age: 18, niveau: 'ambitieux', heures: 20, genres: ['nature'], droits: 'public', couleur: 7, emoji: '☕',
      pitch: 'Une madeleine trempée dans le thé, et toute une enfance à Combray remonte : la chambre, les promenades, les aubépines. Le premier volume d\'À la recherche du temps perdu, pour lecteurs patients et curieux.' },
    { id: 'knock', titre: 'Knock ou le Triomphe de la médecine', auteur: 'Jules Romains', annee: '1923', pays: 'France', age: 14, niveau: 'facile', heures: 1, genres: ['theatre', 'humour'], droits: 'protege', couleur: 1, emoji: '🩺',
      pitch: 'Un nouveau médecin arrive dans un village où personne n\'est jamais malade. Il va vite y remédier… « Ça vous chatouille ou ça vous gratouille ? » Une comédie redoutablement drôle.' },
    { id: 'regain', titre: 'Regain', auteur: 'Jean Giono', annee: '1930', pays: 'France', age: 15, niveau: 'intermediaire', heures: 3, genres: ['nature'], droits: 'protege', couleur: 4, emoji: '🌾',
      pitch: 'Dans un village de Haute-Provence presque abandonné, le dernier habitant, Panturle, rencontre Arsule. Ensemble, ils font revivre la terre. Un roman solaire sur le renouveau.' },
    { id: 'terre-hommes', titre: 'Terre des hommes', auteur: 'Antoine de Saint-Exupéry', annee: '1939', pays: 'France', age: 15, niveau: 'intermediaire', heures: 4, genres: ['aventure', 'voyages'], droits: 'protege', couleur: 1, emoji: '✈️',
      pitch: 'Les pilotes de l\'Aéropostale ouvrent des lignes au-dessus des Andes et du désert. Saint-Exupéry raconte le métier, la camaraderie et la beauté de la Terre vue d\'en haut.' },
    { id: 'reveries', titre: 'Les Rêveries du promeneur solitaire', auteur: 'Jean-Jacques Rousseau', annee: '1782', pays: 'France', age: 18, niveau: 'ambitieux', heures: 4, genres: ['nature', 'poesie'], droits: 'public', couleur: 3, emoji: '🍂',
      pitch: 'Au fil de dix promenades, Rousseau herborise, rêve au bord du lac de Bienne et cherche ce qu\'est le bonheur simple. Une prose musicale qui a inventé une nouvelle façon de parler de soi et de la nature.' },
    { id: 'memoires-hadrien', titre: 'Mémoires d\'Hadrien', auteur: 'Marguerite Yourcenar', annee: '1951', pays: 'France', age: 18, niveau: 'ambitieux', heures: 10, genres: ['voyages'], droits: 'protege', couleur: 4, emoji: '🏛️',
      pitch: 'L\'empereur romain Hadrien écrit au jeune Marc Aurèle pour lui transmettre ce qu\'il a appris : voyager, gouverner, bâtir, aimer les arts et la paix. Un chef-d\'œuvre de la langue française, par la première femme élue à l\'Académie française.' }
  ]);

  add('mythes', [
    { id: 'argonautiques', titre: 'Les Argonautiques', auteur: 'Apollonios de Rhodes', annee: 'IIIe siècle av. J.-C.', date: -250, pays: 'Grèce', age: 15, niveau: 'ambitieux', heures: 6, genres: ['mythes', 'aventure', 'voyages'], droits: 'public', couleur: 6, emoji: '🐏',
      pitch: 'Jason réunit sur le navire Argo les plus grands héros de Grèce pour aller chercher la Toison d\'or. Le voyage qui a inspiré toutes les grandes quêtes en mer.' }
  ]);

  add('monde', [
    { id: 'songe-ete', titre: 'Le Songe d\'une nuit d\'été', auteur: 'William Shakespeare', annee: 'vers 1595', date: 1595, pays: 'Angleterre', age: 14, niveau: 'intermediaire', heures: 2, genres: ['theatre', 'humour', 'imaginaire'], droits: 'public', couleur: 3, emoji: '🌙',
      pitch: 'Une nuit dans une forêt enchantée près d\'Athènes : des amoureux qui s\'égarent, des artisans qui répètent une pièce et le lutin Puck qui sème la pagaille. La plus féerique des comédies.' },
    { id: 'tempete', titre: 'La Tempête', auteur: 'William Shakespeare', annee: '1611', pays: 'Angleterre', age: 15, niveau: 'ambitieux', heures: 2, genres: ['theatre', 'imaginaire'], droits: 'public', couleur: 1, emoji: '🌊',
      pitch: 'Sur une île, le magicien Prospero et l\'esprit Ariel font échouer un navire pour régler de vieux comptes… par le pardon. La dernière grande pièce de Shakespeare.' },
    { id: 'orgueil-prejuges', titre: 'Orgueil et Préjugés', auteur: 'Jane Austen', annee: '1813', pays: 'Angleterre', age: 15, niveau: 'intermediaire', heures: 12, genres: ['humour', 'amitie'], droits: 'public', couleur: 6, emoji: '🎀',
      pitch: 'Elizabeth Bennet a de l\'esprit et le jugement vif ; Mr Darcy est fier et distant. Une comédie de mœurs pétillante, où il faut apprendre à se tromper sur les autres… et sur soi.' },
    { id: 'walden', titre: 'Walden ou la Vie dans les bois', auteur: 'Henry David Thoreau', annee: '1854', pays: 'États-Unis', age: 16, niveau: 'ambitieux', heures: 9, genres: ['nature'], droits: 'public', couleur: 3, emoji: '🌲',
      pitch: 'Thoreau construit une cabane au bord d\'un étang et y vit deux ans, simplement. Il observe les saisons, les animaux et se demande ce qui rend une vie riche.' },
    { id: 'oblomov', titre: 'Oblomov', auteur: 'Ivan Gontcharov', annee: '1859', pays: 'Russie', age: 16, niveau: 'ambitieux', heures: 14, genres: ['humour'], droits: 'public', couleur: 8, emoji: '🛋️',
      pitch: 'Oblomov, aristocrate rêveur de Saint-Pétersbourg, passe ses journées en robe de chambre sur son divan. Son ami Stolz veut le remettre en mouvement. Un roman drôle et tendre sur la paresse.' },
    { id: 'voyage-ane', titre: 'Voyage avec un âne dans les Cévennes', auteur: 'Robert Louis Stevenson', annee: '1879', pays: 'Écosse', age: 14, niveau: 'intermediaire', heures: 3, genres: ['voyages', 'nature', 'humour'], droits: 'public', couleur: 5, emoji: '🫏',
      pitch: 'L\'auteur de L\'Île au trésor traverse les Cévennes à pied avec Modestine, une ânesse têtue. Douze jours de marche, de nuits à la belle étoile et de rencontres.' },
    { id: 'trois-hommes-bateau', titre: 'Trois hommes dans un bateau', auteur: 'Jerome K. Jerome', annee: '1889', pays: 'Angleterre', age: 14, niveau: 'intermediaire', heures: 5, genres: ['humour', 'voyages'], droits: 'public', couleur: 2, emoji: '🛶',
      pitch: 'Trois amis un peu hypocondriaques et leur chien Montmorency partent en barque sur la Tamise pour se reposer. Rien ne se passe comme prévu. L\'un des livres les plus drôles de la littérature anglaise.' },
    { id: 'importance-constant', titre: 'De l\'importance d\'être constant', auteur: 'Oscar Wilde', annee: '1895', pays: 'Angleterre', age: 15, niveau: 'intermediaire', heures: 2, genres: ['theatre', 'humour'], droits: 'public', couleur: 7, emoji: '🫖',
      pitch: 'Deux jeunes gentlemen s\'inventent une double vie sous le prénom d\'Ernest. Sandwichs au concombre, sacs de voyage oubliés et répliques ciselées : une comédie parfaite.' },
    { id: 'botchan', titre: 'Botchan', auteur: 'Natsume Sōseki', annee: '1906', pays: 'Japon', age: 14, niveau: 'intermediaire', heures: 4, genres: ['humour'], droits: 'public', couleur: 2, emoji: '🏫',
      pitch: 'Un jeune professeur de Tokyo, franc et têtu, est nommé dans un collège de province. Les élèves farceurs et les collègues hypocrites n\'ont qu\'à bien se tenir. Un classique de l\'humour japonais.' },
    { id: 'notes-chevet', titre: 'Notes de chevet', auteur: 'Sei Shōnagon', annee: 'vers l\'an 1000', date: 1000, pays: 'Japon', age: 16, niveau: 'intermediaire', heures: 4, genres: ['poesie', 'nature'], droits: 'public', couleur: 5, emoji: '🌸',
      pitch: 'Une dame de la cour impériale du Japon note ce qu\'elle aime, ce qui l\'agace, les saisons et les petits instants : « Au printemps, l\'aube… » Des listes et des fragments d\'une modernité étonnante.' },
    { id: 'tchouang-tseu', titre: 'Les Œuvres de Tchouang-tseu', auteur: 'Tchouang-tseu (Zhuangzi)', annee: 'IVe siècle av. J.-C.', date: -320, pays: 'Chine', age: 18, niveau: 'ambitieux', heures: 6, genres: ['contes', 'humour'], droits: 'public', couleur: 4, emoji: '🦋',
      pitch: 'Un sage rêve qu\'il est un papillon, puis se demande s\'il n\'est pas un papillon qui rêve d\'être un homme. Des fables philosophiques pleines d\'humour, venues de la Chine ancienne.' },
    { id: 'gitanjali', titre: 'L\'Offrande lyrique', auteur: 'Rabindranath Tagore', annee: '1910', pays: 'Inde', age: 15, niveau: 'intermediaire', heures: 1, genres: ['poesie'], droits: 'public', couleur: 6, emoji: '🪔',
      pitch: 'Les poèmes qui ont valu le prix Nobel à Tagore, traduits en français par André Gide : une méditation lumineuse sur la nature, la joie et la beauté du monde.' },
    { id: 'siddhartha', titre: 'Siddhartha', auteur: 'Hermann Hesse', annee: '1922', pays: 'Allemagne', age: 15, niveau: 'intermediaire', heures: 4, genres: ['voyages', 'nature'], droits: 'protege', couleur: 5, emoji: '🪷',
      pitch: 'Dans l\'Inde ancienne, un jeune homme quitte sa famille pour chercher la sagesse. Il deviendra passeur sur un fleuve qui a beaucoup à lui apprendre. Un court roman à méditer.' },
    { id: 'voyage-italie', titre: 'Voyage en Italie', auteur: 'Johann Wolfgang von Goethe', annee: '1816', pays: 'Allemagne', age: 16, niveau: 'ambitieux', heures: 10, genres: ['voyages'], droits: 'public', couleur: 4, emoji: '🏛️',
      pitch: 'Le plus grand écrivain allemand part incognito vers le soleil : Venise, Rome, Naples, le Vésuve, la Sicile. Le journal d\'un voyage qui l\'a transformé.' },
    { id: 'don-camillo', titre: 'Le Petit Monde de don Camillo', auteur: 'Giovannino Guareschi', annee: '1948', pays: 'Italie', age: 14, niveau: 'facile', heures: 5, genres: ['humour'], droits: 'protege', couleur: 3, emoji: '🔔',
      pitch: 'Dans un village de la plaine du Pô, le curé don Camillo et le maire Peppone se disputent tout, mais s\'entraident quand il le faut. Des nouvelles drôles et pleines de cœur.' },
    { id: 'baron-perche', titre: 'Le Baron perché', auteur: 'Italo Calvino', annee: '1957', pays: 'Italie', age: 13, niveau: 'intermediaire', heures: 6, genres: ['imaginaire', 'aventure', 'humour'], droits: 'protege', couleur: 3, emoji: '🌳',
      pitch: 'À douze ans, Côme refuse un plat d\'escargots, grimpe dans un arbre et décide de ne plus jamais redescendre. Tiendra-t-il parole ? De là-haut, rien ne lui échappe.' },
    { id: 'tao-te-king', titre: 'Le Livre de la Voie et de la Vertu (Tao-tö-king)', auteur: 'Lao-tseu', annee: 'Antiquité', date: -400, pays: 'Chine', age: 18, niveau: 'ambitieux', heures: 2, genres: ['poesie', 'nature'], droits: 'public', couleur: 8, emoji: '☯️',
      pitch: 'Quatre-vingt-un courts chapitres sur la Voie : l\'eau qui l\'emporte par sa douceur, le vide qui rend le vase utile. L\'un des livres les plus traduits au monde, à lire lentement.' },
    { id: 'marc-aurele', titre: 'Pensées pour moi-même', auteur: 'Marc Aurèle', annee: 'IIe siècle', date: 170, pays: 'Rome antique', age: 18, niveau: 'ambitieux', heures: 4, genres: ['nature'], droits: 'public', couleur: 6, emoji: '🏺',
      pitch: 'Un empereur romain note pour lui seul, le soir, comment rester calme, juste et bienveillant. Des conseils de sagesse stoïcienne étonnamment actuels.' },
    { id: 'eloge-folie', titre: 'Éloge de la folie', auteur: 'Érasme', annee: '1511', pays: 'Pays-Bas', age: 18, niveau: 'ambitieux', heures: 3, genres: ['humour'], droits: 'public', couleur: 7, emoji: '🃏',
      pitch: 'La Folie en personne monte à la tribune et fait son propre éloge, en se moquant des savants, des puissants et des vaniteux. La grande satire joyeuse de l\'humaniste de Rotterdam.' },
    { id: 'jeune-poete', titre: 'Lettres à un jeune poète', auteur: 'Rainer Maria Rilke', annee: '1929', pays: 'Autriche', age: 16, niveau: 'intermediaire', heures: 1, genres: ['poesie'], droits: 'public', couleur: 1, emoji: '✉️',
      pitch: 'Un jeune homme envoie ses poèmes à Rilke et lui demande s\'il doit devenir poète. Les réponses parlent de solitude féconde, de patience et de confiance en soi. Dix lettres qu\'on garde longtemps.' },
    { id: 'livre-the', titre: 'Le Livre du thé', auteur: 'Okakura Kakuzō', annee: '1906', pays: 'Japon', age: 16, niveau: 'intermediaire', heures: 2, genres: ['voyages', 'nature'], droits: 'public', couleur: 5, emoji: '🍵',
      pitch: 'À travers la cérémonie du thé, un penseur japonais explique aux lecteurs d\'Occident l\'art de la simplicité, des fleurs et de l\'instant. Un petit livre élégant sur la beauté du quotidien.' }
  ]);
})();

// Couvertures illustrées (lot 1 du 30/11, toutes à refaire plus tard ou à remplacer par les vraies couvertures).
// Ces livres n'ont pas d'image : leur couverture générée contenait un faux texte lisible. Ils gardent la couverture dessinée.
(function () {
  // (botchan, charlie-chocolaterie, contes-irlande, importance-constant et livre-the ont été refaits dans le lot du 02/12)
  const SANS_IMAGE = ['memoires-ane', 'histoires-naturelles', 'mariage-figaro', 'contes-grimm'];
  window.LETTRES_LIVRES.forEach(function (b) {
    if (!b.img && SANS_IMAGE.indexOf(b.id) < 0) b.img = 'img/livres/' + b.id;
  });
})();

// Lot du 01/12/2026 : 78 livres de plus, même charte.
(function () {
  window.LETTRES_LIVRES.push(
    {"id":"rayon-vert","titre":"Le Rayon vert","auteur":"Jules Verne","annee":"1882","date":1882,"pays":"France","rayon":"francais","age":12,"niveau":"intermediaire","heures":5,"genres":["voyages","humour","nature"],"droits":"public","couleur":1,"emoji":"🌅","pitch":"Helena Campbell refuse de se marier avant d'avoir vu le rayon vert, l'éclair fugace du soleil couchant sur la mer. Ses deux oncles l'emmènent alors d'île en île sur les côtes d'Écosse. Un Verne tendre et souriant."},
    {"id":"lettres-moulin","titre":"Lettres de mon moulin","auteur":"Alphonse Daudet","annee":"1869","date":1869,"pays":"France","rayon":"francais","age":12,"niveau":"intermediaire","heures":5,"genres":["contes","humour","nature"],"droits":"public","couleur":6,"emoji":"🌾","pitch":"Installé dans un vieux moulin de Provence, le narrateur raconte ce qu'il voit et ce qu'on lui conte : le curé de Cucugnan, le secret de maître Cornille, les étoiles d'un berger. Des récits pleins de soleil et de mistral."},
    {"id":"petite-fadette","titre":"La Petite Fadette","auteur":"George Sand","annee":"1849","date":1849,"pays":"France","rayon":"francais","age":13,"niveau":"intermediaire","heures":5,"genres":["amitie","nature"],"droits":"public","couleur":3,"emoji":"🍃","pitch":"Dans un village du Berry, on se moque de Fanchon Fadet, la petite sauvageonne qu'on dit un peu sorcière. Landry, l'un des jumeaux de la Bessonnière, va apprendre à la regarder autrement. Un roman champêtre lumineux."},
    {"id":"mare-au-diable","titre":"La Mare au diable","auteur":"George Sand","annee":"1846","date":1846,"pays":"France","rayon":"francais","age":13,"niveau":"intermediaire","heures":3,"genres":["nature","amitie"],"droits":"public","couleur":2,"emoji":"🌙","pitch":"Germain, jeune laboureur veuf, part demander la main d'une veuve dans un village voisin. Il emmène la jeune Marie et son propre fils, le petit Pierre. Une nuit de brouillard près d'une mare mystérieuse va tout changer. Court et tendre."},
    {"id":"cyrano","titre":"Cyrano de Bergerac","auteur":"Edmond Rostand","annee":"1897","date":1897,"pays":"France","rayon":"francais","age":14,"niveau":"intermediaire","heures":4,"genres":["theatre","aventure","poesie"],"droits":"public","couleur":5,"emoji":"🪶","pitch":"Poète, bretteur et cœur immense, Cyrano a tout pour lui, sauf un nez démesuré. Il prête ses mots à un autre pour parler à Roxane. Des vers étincelants, des duels d'esprit et une générosité qui emporte le spectateur."},
    {"id":"capitaine-fracasse","titre":"Le Capitaine Fracasse","auteur":"Théophile Gautier","annee":"1863","date":1863,"pays":"France","rayon":"francais","age":14,"niveau":"ambitieux","heures":12,"genres":["aventure","theatre","amitie"],"droits":"public","couleur":7,"emoji":"🎭","pitch":"Le jeune baron de Sigognac s'ennuie dans son château en ruine. Une troupe de comédiens frappe à sa porte : il part avec eux sur les routes de France sous Louis XIII, masque au visage et épée au côté. Un grand roman de cape."},
    {"id":"le-cid","titre":"Le Cid","auteur":"Pierre Corneille","annee":"1637","date":1637,"pays":"France","rayon":"francais","age":14,"niveau":"ambitieux","heures":3,"genres":["theatre","poesie"],"droits":"public","couleur":8,"emoji":"⚔️","pitch":"Dans l'Espagne des chevaliers, Rodrigue et Chimène s'aiment, mais une querelle entre leurs pères les oblige à choisir entre l'amour et l'honneur. Des alexandrins devenus célèbres et un héros qui découvre son courage."},
    {"id":"barbier-seville","titre":"Le Barbier de Séville","auteur":"Beaumarchais","annee":"1775","date":1775,"pays":"France","rayon":"francais","age":13,"niveau":"intermediaire","heures":3,"genres":["theatre","humour"],"droits":"public","couleur":2,"emoji":"💈","pitch":"Le vieux Bartholo garde sa pupille Rosine sous clé. Le comte Almaviva, déguisé tour à tour en bachelier, en soldat et en maître de musique, compte sur Figaro, barbier aux mille ruses, pour l'approcher. Une comédie pétillante."},
    {"id":"derborence","titre":"Derborence","auteur":"Charles-Ferdinand Ramuz","annee":"1934","date":1934,"pays":"Suisse","rayon":"francais","age":15,"niveau":"ambitieux","heures":4,"genres":["nature","aventure"],"droits":"public","couleur":3,"emoji":"🏔️","pitch":"Dans les alpages du Valais, un éboulement immense recouvre un pâturage. Des semaines plus tard, un homme redescend de la montagne. Une langue rythmée comme un chant, et toute la force des montagnes suisses."},
    {"id":"ami-fritz","titre":"L'Ami Fritz","auteur":"Erckmann-Chatrian","annee":"1864","date":1864,"pays":"France","rayon":"francais","age":14,"niveau":"intermediaire","heures":5,"genres":["humour","amitie","nature"],"droits":"public","couleur":6,"emoji":"🍒","pitch":"Fritz Kobus, bon vivant d'une petite ville d'Alsace, aime les bons repas, ses amis et sa tranquillité. Le vieux rabbin David parie qu'il se mariera un jour. Fritz en rit… jusqu'à une saison de cerises à la ferme."},
    {"id":"oreille-cassee","titre":"L'Homme à l'oreille cassée","auteur":"Edmond About","annee":"1862","date":1862,"pays":"France","rayon":"francais","age":13,"niveau":"intermediaire","heures":4,"genres":["humour","sciences","imaginaire"],"droits":"public","couleur":4,"emoji":"🧪","pitch":"Un savant a desséché un colonel de Napoléon pour le conserver. Près d'un demi-siècle plus tard, un jeune chercheur tente de le ranimer. Le colonel s'éveille dans un monde qui a bien changé. Une fantaisie scientifique pleine d'humour."},
    {"id":"chambre-jaune","titre":"Le Mystère de la chambre jaune","auteur":"Gaston Leroux","annee":"1907","date":1907,"pays":"France","rayon":"francais","age":13,"niveau":"intermediaire","heures":7,"genres":["mystere"],"droits":"public","couleur":5,"emoji":"🔑","pitch":"Un cri dans une chambre fermée de l'intérieur, et personne quand on enfonce la porte. Le jeune reporter Joseph Rouletabille, dix-huit ans, relève le défi de l'énigme impossible. Un grand classique du roman d'enquête."},
    {"id":"regrets","titre":"Les Regrets","auteur":"Joachim du Bellay","annee":"1558","date":1558,"pays":"France","rayon":"francais","age":16,"niveau":"ambitieux","heures":4,"genres":["poesie","voyages"],"droits":"public","couleur":8,"emoji":"🏛️","pitch":"Parti à Rome plein d'espoir, le poète découvre une ville où l'on intrigue plus qu'on ne rêve, et se prend à songer à son petit Liré natal. Des sonnets ciselés, entre nostalgie, satire et sourire."},
    {"id":"telemaque","titre":"Les Aventures de Télémaque","auteur":"Fénelon","annee":"1699","date":1699,"pays":"France","rayon":"francais","age":16,"niveau":"ambitieux","heures":10,"genres":["mythes","aventure","voyages"],"droits":"public","couleur":1,"emoji":"⛵","pitch":"Le fils d'Ulysse parcourt la Méditerranée à la recherche de son père, guidé par le sage Mentor. Îles enchantées, royaumes à gouverner, épreuves à surmonter : un voyage mythologique qui apprend à devenir juste."},
    {"id":"discours-methode","titre":"Discours de la méthode","auteur":"René Descartes","annee":"1637","date":1637,"pays":"France","rayon":"francais","age":18,"niveau":"ambitieux","heures":3,"genres":["sciences","voyages"],"droits":"public","couleur":2,"emoji":"💡","pitch":"Un jeune homme a tout étudié et doute de tout. Il voyage, observe le monde, puis s'enferme dans un poêle d'Allemagne pour penser par lui-même. Le récit clair et vivant de la naissance d'une manière nouvelle de raisonner."},
    {"id":"livre-ami","titre":"Le Livre de mon ami","auteur":"Anatole France","annee":"1885","date":1885,"pays":"France","rayon":"francais","age":13,"niveau":"intermediaire","heures":4,"genres":["amitie","humour"],"droits":"public","couleur":3,"emoji":"📚","pitch":"Pierre Nozière se souvient de son enfance à Paris : la dame en blanc, les rêves d'ermite, les premiers livres, les rues autour des quais de la Seine. Des souvenirs délicats et souriants, écrits d'une plume limpide."},
    {"id":"fantasio","titre":"Fantasio","auteur":"Alfred de Musset","annee":"1834","date":1834,"pays":"France","rayon":"francais","age":15,"niveau":"intermediaire","heures":2,"genres":["theatre","humour"],"droits":"public","couleur":4,"emoji":"🃏","pitch":"À Munich, la princesse Elsbeth doit épouser un prince ridicule pour sceller la paix. Fantasio, jeune homme rêveur et criblé de dettes, enfile le costume du bouffon du roi pour approcher la cour. Une comédie fantasque et poétique."},
    {"id":"voyages-zigzag","titre":"Voyages en zigzag","auteur":"Rodolphe Töpffer","annee":"1844","date":1844,"pays":"Suisse","rayon":"francais","age":12,"niveau":"intermediaire","heures":6,"genres":["voyages","humour","nature"],"droits":"public","couleur":6,"emoji":"🎒","pitch":"Chaque été, un maître de pension genevois emmène ses élèves à pied à travers les Alpes. Cols, auberges, orages et fous rires : le récit, illustré par l'auteur, invente le carnet de randonnée."},
    {"id":"perrichon","titre":"Le Voyage de monsieur Perrichon","auteur":"Eugène Labiche et Édouard Martin","annee":"1860","date":1860,"pays":"France","rayon":"francais","age":12,"niveau":"facile","heures":2,"genres":["theatre","humour","voyages"],"droits":"public","couleur":5,"emoji":"🗻","pitch":"Le carrossier Perrichon part pour la première fois en voyage vers les Alpes, avec sa femme et sa fille. Deux jeunes prétendants le suivent et rivalisent d'attentions. Une comédie vive sur la vanité, toujours irrésistible."},
    {"id":"livre-merveilles","titre":"Le Livre des merveilles","auteur":"Nathaniel Hawthorne","annee":"1851","pays":"États-Unis","rayon":"mythes","age":9,"niveau":"facile","heures":4,"genres":["mythes","contes"],"droits":"public","couleur":5,"emoji":"🍎","pitch":"Un étudiant raconte à une bande d'enfants Pandore et sa boîte, Midas et son toucher d'or, Persée ou Pégase. Les mythes grecs comme des contes au coin du feu, pleins de malice et de fraîcheur."},
    {"id":"contes-tanglewood","titre":"Les Contes de Tanglewood","auteur":"Nathaniel Hawthorne","annee":"1853","pays":"États-Unis","rayon":"mythes","age":9,"niveau":"facile","heures":4,"genres":["mythes","contes"],"droits":"public","couleur":3,"emoji":"🧶","pitch":"La suite du Livre des merveilles : Thésée et le Minotaure, Jason et la Toison d'or, Proserpine et les grains de grenade. Hawthorne raconte encore les héros grecs avec humour et tendresse."},
    {"id":"heros-kingsley","titre":"Les Héros","auteur":"Charles Kingsley","annee":"1856","pays":"Angleterre","rayon":"mythes","age":10,"niveau":"intermediaire","heures":4,"genres":["mythes","aventure"],"droits":"public","couleur":7,"emoji":"🛡️","pitch":"Un pasteur anglais écrit pour ses propres enfants les aventures de Persée, des Argonautes et de Thésée. Sandales ailées, navire qui parle, labyrinthe : trois grands récits de courage."},
    {"id":"legendes-schwab","titre":"Les Plus Belles Légendes de l'Antiquité","auteur":"Gustav Schwab","annee":"1838","pays":"Allemagne","rayon":"mythes","age":11,"niveau":"intermediaire","heures":12,"genres":["mythes","aventure"],"droits":"public","couleur":1,"emoji":"🏺","pitch":"Prométhée, Héraclès, Orphée et le cheval de Troie : un poète souabe a rassemblé toute la mythologie grecque en récits clairs. Le livre où des générations d'Allemands ont découvert l'Olympe."},
    {"id":"dieux-irlande","titre":"Dieux et Guerriers d'Irlande","auteur":"Lady Augusta Gregory","annee":"1904","pays":"Irlande","rayon":"mythes","age":12,"niveau":"intermediaire","heures":6,"genres":["mythes","imaginaire"],"droits":"public","couleur":6,"emoji":"☘️","pitch":"Le peuple des fées venu dans un nuage, le héros Finn et sa troupe de chasseurs, le saumon de la sagesse : Lady Gregory a recueilli les vieux récits gaéliques au fil des villages d'Irlande."},
    {"id":"kojiki","titre":"Le Kojiki","auteur":"Ō no Yasumaro","annee":"en 712","date":712,"pays":"Japon","rayon":"mythes","age":13,"niveau":"ambitieux","heures":5,"genres":["mythes","imaginaire"],"droits":"public","couleur":2,"emoji":"🌅","pitch":"Deux dieux agitent l'océan d'une lance et font naître les îles du Japon ; la déesse du Soleil se cache dans une grotte et le monde plonge dans la nuit. Le plus ancien livre japonais."},
    {"id":"roi-arthur","titre":"Le Roi Arthur et ses chevaliers","auteur":"Howard Pyle","annee":"1903","pays":"États-Unis","rayon":"mythes","age":10,"niveau":"intermediaire","heures":6,"genres":["mythes","aventure"],"droits":"public","couleur":3,"emoji":"⚔️","pitch":"L'épée dans la pierre, Merlin l'enchanteur, la Dame du Lac et la Table ronde : un illustrateur américain raconte la jeunesse du roi Arthur dans une langue à l'ancienne, avec ses propres gravures."},
    {"id":"robin-hood","titre":"Les Joyeuses Aventures de Robin des Bois","auteur":"Howard Pyle","annee":"1883","pays":"États-Unis","rayon":"mythes","age":9,"niveau":"facile","heures":5,"genres":["aventure","humour"],"droits":"public","couleur":6,"emoji":"🏹","pitch":"Dans la forêt de Sherwood, Robin et ses compagnons, Petit Jean et frère Tuck, jouent des tours au shérif de Nottingham, gagnent des concours de tir à l'arc et partagent leurs festins avec les pauvres."},
    {"id":"saga-erik","titre":"La Saga d'Érik le Rouge","auteur":"Auteur anonyme","annee":"XIIIe siècle","date":1250,"pays":"Islande","rayon":"mythes","age":12,"niveau":"intermediaire","heures":2,"genres":["voyages","aventure"],"droits":"public","couleur":1,"emoji":"⛵","pitch":"Des Islandais s'installent au Groenland, puis leurs bateaux poussent encore vers l'ouest jusqu'à une terre de vignes et de forêts : le Vinland. Le récit des Vikings arrivés en Amérique cinq siècles avant Colomb."},
    {"id":"monts-mers","titre":"Le Classique des monts et des mers","auteur":"Auteurs anonymes","annee":"Antiquité","date":-300,"pays":"Chine","rayon":"mythes","age":10,"niveau":"intermediaire","heures":3,"genres":["mythes","imaginaire","nature"],"droits":"public","couleur":5,"emoji":"🦊","pitch":"Renard à neuf queues, oiseaux et poissons fabuleux : un très vieux guide de voyage chinois décrit, montagne après montagne et fleuve après fleuve, les créatures merveilleuses qui y vivent."},
    {"id":"bylines","titre":"Les Bylines","auteur":"Chants anonymes recueillis par Pavel Rybnikov","annee":"1861","pays":"Russie","rayon":"mythes","age":11,"niveau":"intermediaire","heures":4,"genres":["mythes","aventure","poesie"],"droits":"public","couleur":7,"emoji":"🐎","pitch":"Ilia de Mourom, paysan resté immobile plus de trente ans sur son poêle, devient le plus fort des preux de Kiev. Les chants héroïques que les conteurs du Nord russe récitaient encore au XIXe siècle."},
    {"id":"hiawatha","titre":"Le Chant de Hiawatha","auteur":"Henry Wadsworth Longfellow","annee":"1855","pays":"États-Unis","rayon":"mythes","age":11,"niveau":"intermediaire","heures":4,"genres":["mythes","poesie","nature"],"droits":"public","couleur":4,"emoji":"🛶","pitch":"Au bord du grand lac, le jeune Hiawatha apprend le langage des oiseaux, construit son canot d'écorce de bouleau et offre le maïs à son peuple. Un long poème au rythme de tambour, inspiré des légendes ojibwées."},
    {"id":"popol-vuh","titre":"Le Popol Vuh","auteur":"Auteurs anonymes","annee":"vers 1550","date":1550,"pays":"Guatemala","rayon":"mythes","age":13,"niveau":"ambitieux","heures":4,"genres":["mythes","imaginaire"],"droits":"public","couleur":2,"emoji":"🌽","pitch":"Les dieux essaient de façonner les humains en boue, puis en bois, puis en maïs ; deux jumeaux malins jouent à la balle contre les seigneurs du monde souterrain. Le livre sacré des Mayas."},
    {"id":"samguk-yusa","titre":"Légendes des Trois Royaumes","auteur":"Il-yeon","annee":"vers 1281","date":1281,"pays":"Corée","rayon":"mythes","age":13,"niveau":"ambitieux","heures":5,"genres":["mythes","contes"],"droits":"public","couleur":3,"emoji":"🥚","pitch":"Une ourse qui reste patiemment dans une grotte, à l'abri du soleil, pour devenir femme, des rois nés d'un œuf : un moine bouddhiste a recueilli les légendes anciennes de la Corée."},
    {"id":"legendes-boheme","titre":"Les Vieilles Légendes tchèques","auteur":"Alois Jirásek","annee":"1894","pays":"Tchéquie","rayon":"mythes","age":11,"niveau":"intermediaire","heures":5,"genres":["mythes","contes"],"droits":"public","couleur":6,"emoji":"🏰","pitch":"La princesse Libuše voit en rêve une ville dont la gloire touchera les étoiles : Prague. Chevaliers endormis sous la montagne de Blaník, héros et sages d'autrefois : les légendes de Bohême racontées par un grand romancier."},
    {"id":"legendes-sioux","titre":"Vieilles Légendes indiennes","auteur":"Zitkala-Ša","annee":"1901","pays":"États-Unis","rayon":"mythes","age":9,"niveau":"facile","heures":2,"genres":["mythes","contes","humour"],"droits":"public","couleur":1,"emoji":"🦬","pitch":"Iktomi l'araignée rusée se fait souvent prendre à ses propres tours. Une écrivaine dakota transcrit les histoires que lui racontait sa mère sous le tipi, dans les grandes plaines."},
    {"id":"legendes-australie","titre":"Légendes d'Australie","auteur":"Katie Langloh Parker","annee":"1896","pays":"Australie","rayon":"mythes","age":9,"niveau":"facile","heures":2,"genres":["mythes","nature","contes"],"droits":"public","couleur":5,"emoji":"🦘","pitch":"Pourquoi l'émeu ne vole pas, comment les oiseaux saluent le soleil : une fermière du bush recueille les histoires des Aborigènes de sa région. Le temps du Rêve raconté aux enfants."},
    {"id":"mythes-maoris","titre":"Mythologie polynésienne","auteur":"George Grey","annee":"1855","pays":"Nouvelle-Zélande","rayon":"mythes","age":11,"niveau":"intermediaire","heures":4,"genres":["mythes","voyages"],"droits":"public","couleur":7,"emoji":"🐟","pitch":"Le Ciel et la Terre séparés par leurs enfants, Maui qui ralentit le soleil et pêche une île entière avec son hameçon magique : les grands mythes maoris, recueillis en Nouvelle-Zélande."},
    {"id":"coeur-froid","titre":"Le Cœur froid","auteur":"Wilhelm Hauff","annee":"1827","date":1827,"pays":"Allemagne","rayon":"contes","age":11,"niveau":"intermediaire","heures":2,"genres":["contes","imaginaire","mystere"],"droits":"public","couleur":6,"emoji":"🌲","pitch":"Au cœur de la Forêt-Noire, le jeune charbonnier Peter rêve d'être riche. Il va trouver le petit Homme de verre, esprit des sapins, puis un géant bien plus inquiétant. Un conte romantique envoûtant."},
    {"id":"contes-bechstein","titre":"Le Livre des contes allemands","auteur":"Ludwig Bechstein","annee":"1845","date":1845,"pays":"Allemagne","rayon":"contes","age":9,"niveau":"facile","heures":4,"genres":["contes","imaginaire","humour"],"droits":"public","couleur":3,"emoji":"🍄","pitch":"Le recueil de contes le plus lu en Allemagne au XIXe siècle : des tailleurs malins, des nains serviables, des ânes qui crachent de l'or et des forêts pleines de surprises."},
    {"id":"contes-nemcova","titre":"Contes et légendes tchèques","auteur":"Božena Němcová","annee":"1845","date":1845,"pays":"Tchéquie","rayon":"contes","age":9,"niveau":"facile","heures":4,"genres":["contes","imaginaire"],"droits":"public","couleur":2,"emoji":"👑","pitch":"Une paysanne qui n'a pas sa langue dans sa poche, une jeune fille qui répond à toutes les énigmes, des princesses ensorcelées, des bergers courageux : les contes de Bohême recueillis par la grande conteuse tchèque."},
    {"id":"contes-slovaques","titre":"Contes populaires slovaques","auteur":"Pavol Dobšinský","annee":"1880","date":1880,"pays":"Slovaquie","rayon":"contes","age":9,"niveau":"facile","heures":4,"genres":["contes","imaginaire","aventure"],"droits":"public","couleur":5,"emoji":"⛰️","pitch":"Dans les montagnes des Tatras, des garçons partent au bout du monde, des jeunes filles déjouent les sortilèges, des chevaux magiques galopent plus vite que le vent. Le grand trésor des contes slovaques."},
    {"id":"contes-italiens","titre":"Contes italiens","auteur":"Italo Calvino","annee":"1956","date":1956,"pays":"Italie","rayon":"contes","age":10,"niveau":"intermediaire","heures":12,"genres":["contes","imaginaire","humour"],"droits":"protege","couleur":4,"emoji":"🍋","pitch":"De la Sicile aux Alpes, Calvino a choisi et réécrit deux cents contes de toutes les régions d'Italie. Rois distraits, paysans rusés, objets enchantés : un voyage joyeux d'une ville à l'autre."},
    {"id":"contes-topelius","titre":"Lectures pour les enfants","auteur":"Zacharias Topelius","annee":"1865","date":1865,"pays":"Finlande","rayon":"contes","age":9,"niveau":"facile","heures":4,"genres":["contes","nature"],"droits":"public","couleur":7,"emoji":"❄️","pitch":"Des contes d'hiver, des forêts enneigées, des enfants courageux et des bêtes du Grand Nord : les contes que les familles finlandaises lisent depuis plus de cent cinquante ans."},
    {"id":"fables-krylov","titre":"Fables","auteur":"Ivan Krylov","annee":"1809","date":1809,"pays":"Russie","rayon":"contes","age":9,"niveau":"facile","heures":3,"genres":["contes","humour","poesie"],"droits":"public","couleur":8,"emoji":"🦢","pitch":"Le cygne, l'écrevisse et le brochet tirent une charrette chacun de son côté : le « La Fontaine russe » croque les travers humains en vers vifs et drôles, devenus proverbes en Russie."},
    {"id":"fables-florian","titre":"Fables","auteur":"Jean-Pierre Claris de Florian","annee":"1792","date":1792,"pays":"France","rayon":"contes","age":9,"niveau":"facile","heures":3,"genres":["contes","poesie","humour"],"droits":"public","couleur":1,"emoji":"🦗","pitch":"Le singe qui montre la lanterne magique, le grillon heureux de vivre caché : des fables tendres et malicieuses, par l'auteur de la célèbre formule « Pour vivre heureux, vivons caché »."},
    {"id":"jataka","titre":"Contes des vies antérieures du Bouddha (Jātaka)","auteur":"Auteurs anonymes","annee":"vers le IIIe siècle av. J.-C.","date":-300,"pays":"Inde","rayon":"contes","age":9,"niveau":"intermediaire","heures":5,"genres":["contes","nature","amitie"],"droits":"public","couleur":3,"emoji":"🐘","pitch":"Un lièvre généreux, un roi des singes qui fait de son corps un pont pour sauver sa troupe, un éléphant sage : les plus anciens contes d'animaux de l'Inde, où la bonté finit toujours par compter."},
    {"id":"restaurant-commandes","titre":"Le Restaurant aux nombreuses commandes","auteur":"Kenji Miyazawa","annee":"1924","date":1924,"pays":"Japon","rayon":"contes","age":9,"niveau":"facile","heures":2,"genres":["contes","nature","humour"],"droits":"public","couleur":5,"emoji":"🌾","pitch":"Deux chasseurs égarés dans la montagne trouvent un restaurant chic qui leur demande de bien curieuses préparations. Des contes poétiques et drôles où la nature japonaise a toujours son mot à dire."},
    {"id":"contes-estoniens","titre":"Contes anciens du peuple estonien","auteur":"Friedrich Reinhold Kreutzwald","annee":"1866","date":1866,"pays":"Estonie","rayon":"contes","age":9,"niveau":"facile","heures":4,"genres":["contes","imaginaire","nature"],"droits":"public","couleur":2,"emoji":"🌊","pitch":"Au bord de la Baltique, des orphelins aidés par les esprits de la forêt, des géants et des fées des eaux. Les contes d'Estonie réunis par l'auteur de la grande épopée nationale estonienne."},
    {"id":"spriditis","titre":"Sprīdītis","auteur":"Anna Brigadere","annee":"1903","date":1903,"pays":"Lettonie","rayon":"contes","age":9,"niveau":"facile","heures":2,"genres":["contes","theatre","aventure"],"droits":"public","couleur":7,"emoji":"🥾","pitch":"Sprīdītis, un garçon pas plus grand qu'un empan, quitte la maison pour chercher le bonheur à travers le vaste monde. Il y croise un géant, une princesse et la Mère des forêts. La pièce-conte préférée des Lettons."},
    {"id":"contes-bretons","titre":"Contes populaires de Basse-Bretagne","auteur":"François-Marie Luzel","annee":"1887","date":1887,"pays":"France","rayon":"contes","age":10,"niveau":"intermediaire","heures":6,"genres":["contes","imaginaire","aventure"],"droits":"public","couleur":4,"emoji":"⚓","pitch":"Recueillis à la veillée auprès des fileuses, des paysans et des marins, ces contes bretons mènent vers des châteaux enchantés, des princesses captives et des héros plus fins que le diable."},
    {"id":"contes-grand-mere","titre":"Contes d'une grand-mère","auteur":"George Sand","annee":"1873","date":1873,"pays":"France","rayon":"contes","age":10,"niveau":"intermediaire","heures":5,"genres":["contes","imaginaire","nature"],"droits":"public","couleur":1,"emoji":"🌸","pitch":"Écrits pour ses petites-filles, ces contes font rencontrer un nuage rose qu'une fillette apprend à filer, des fleurs qui bavardent et un château plein de mystères. Le merveilleux du Berry."},
    {"id":"contes-anglais","titre":"Contes de fées anglais","auteur":"Joseph Jacobs","annee":"1890","date":1890,"pays":"Angleterre","rayon":"contes","age":9,"niveau":"facile","heures":3,"genres":["contes","humour","aventure"],"droits":"public","couleur":6,"emoji":"🫘","pitch":"Jack et le haricot magique, les trois petits cochons, les trois ours : les contes anglais racontés comme au coin du feu, avec malice et des formules à retenir par cœur."},
    {"id":"casse-noisette","titre":"Casse-Noisette et le Roi des souris","auteur":"E. T. A. Hoffmann","annee":"1816","date":1816,"pays":"Allemagne","rayon":"contes","age":10,"niveau":"intermediaire","heures":3,"genres":["contes","imaginaire"],"droits":"public","couleur":3,"emoji":"🎄","pitch":"La nuit de Noël, Marie voit ses jouets s'animer et un petit casse-noisette de bois prendre la tête de l'armée des poupées. Le conte à l'origine du ballet de Tchaïkovski, plus étrange et plus riche encore."},
    {"id":"boite-malachite","titre":"La Boîte de malachite","auteur":"Pavel Bajov","annee":"1939","date":1939,"pays":"Russie","rayon":"contes","age":11,"niveau":"intermediaire","heures":6,"genres":["contes","imaginaire","nature"],"droits":"public","couleur":5,"emoji":"💎","pitch":"Dans les mines de l'Oural, la Maîtresse de la Montagne de cuivre veille sur les pierres. Un jeune tailleur rêve de créer la fleur de pierre parfaite. Des contes scintillants comme des gemmes."},
    {"id":"roi-riviere-or","titre":"Le Roi de la Rivière d'or","auteur":"John Ruskin","annee":"1851","date":1851,"pays":"Angleterre","rayon":"contes","age":9,"niveau":"facile","heures":1,"genres":["contes","nature"],"droits":"public","couleur":7,"emoji":"🏔️","pitch":"Dans une vallée des Alpes, le petit Gluck vit avec deux frères avares. Un drôle de visiteur et une rivière qui brille comme de l'or vont tout changer. Un conte alpin plein de lumière."},
    {"id":"contes-islandais","titre":"Contes et légendes d'Islande","auteur":"Jón Árnason","annee":"1862","date":1862,"pays":"Islande","rayon":"contes","age":10,"niveau":"intermediaire","heures":5,"genres":["contes","imaginaire","nature"],"droits":"public","couleur":2,"emoji":"🌋","pitch":"Sur l'île des volcans et des glaciers vivent les elfes cachés dans les rochers, des trolls maladroits et des phoques qui deviennent humains. Les contes islandais recueillis ferme après ferme."},
    {"id":"winnie","titre":"Winnie l'ourson","auteur":"A. A. Milne","annee":"1926","date":1926,"pays":"Angleterre","rayon":"monde","age":9,"niveau":"facile","heures":2,"genres":["humour","amitie","nature"],"droits":"protege","couleur":4,"emoji":"🍯","pitch":"Un ours de peu de cervelle mais de grand cœur vit dans la Forêt des Cent Acres avec Porcinet, Coco Lapin, Bourriquet et le petit Christophe Robin. Des histoires tendres et drôles, bien plus fines que les dessins animés."},
    {"id":"dachenka","titre":"Dachenka ou la Vie d'un chiot","auteur":"Karel Čapek","annee":"1933","date":1933,"pays":"Tchéquie","rayon":"monde","age":9,"niveau":"facile","heures":1,"genres":["nature","humour","contes"],"droits":"public","couleur":3,"emoji":"🐶","pitch":"Une petite chienne fox-terrier grandit chez l'écrivain tchèque, qui la dessine, la photographie et lui invente des contes pour qu'elle reste sage. Un petit livre plein de malice et de tendresse."},
    {"id":"deux-lotte","titre":"Deux pour une (Les Deux Lotte)","auteur":"Erich Kästner","annee":"1949","date":1949,"pays":"Allemagne","rayon":"monde","age":9,"niveau":"facile","heures":3,"genres":["humour","amitie"],"droits":"protege","couleur":1,"emoji":"👯","pitch":"Dans une colonie de vacances au bord d'un lac, Luise et Lotte se rencontrent et découvrent qu'elles se ressemblent trait pour trait. Elles inventent alors un plan audacieux. Une comédie pleine d'esprit."},
    {"id":"ronya","titre":"Ronya, fille de brigand","auteur":"Astrid Lindgren","annee":"1981","date":1981,"pays":"Suède","rayon":"monde","age":9,"niveau":"facile","heures":5,"genres":["aventure","nature","amitie"],"droits":"protege","couleur":3,"emoji":"🌲","pitch":"Ronya grandit dans un château fendu en deux par la foudre, au cœur d'une forêt peuplée de lutins et de harpies. Un jour, elle rencontre Birk, le fils de la bande rivale. Un roman de liberté et d'amitié."},
    {"id":"enfants-chemin-fer","titre":"Les Enfants du chemin de fer","auteur":"Edith Nesbit","annee":"1906","date":1906,"pays":"Angleterre","rayon":"monde","age":9,"niveau":"facile","heures":5,"genres":["aventure","amitie"],"droits":"public","couleur":2,"emoji":"🚂","pitch":"Roberta, Peter et Phyllis quittent Londres pour une maison de campagne près d'une voie ferrée. Chaque jour, ils saluent le train de 9 h 15 et vivent de petites aventures qui les rendent utiles à tous."},
    {"id":"pollyanna","titre":"Pollyanna","auteur":"Eleanor H. Porter","annee":"1913","date":1913,"pays":"États-Unis","rayon":"monde","age":9,"niveau":"facile","heures":5,"genres":["amitie","humour"],"droits":"public","couleur":6,"emoji":"🌞","pitch":"Recueillie par une tante sévère dans une petite ville du Vermont, Pollyanna joue au « jeu du contentement » : trouver dans chaque chose une raison de se réjouir. Peu à peu, toute la ville s'y met."},
    {"id":"patins-argent","titre":"Les Patins d'argent","auteur":"Mary Mapes Dodge","annee":"1865","date":1865,"pays":"États-Unis","rayon":"monde","age":10,"niveau":"facile","heures":6,"genres":["voyages","amitie","aventure"],"droits":"public","couleur":1,"emoji":"⛸️","pitch":"En Hollande, l'hiver gèle les canaux. Hans Brinker et sa sœur Gretel, pauvres mais courageux, rêvent de la grande course dont le prix est une paire de patins d'argent. Un voyage au pays des moulins et des digues."},
    {"id":"robinson-suisse","titre":"Le Robinson suisse","auteur":"Johann David Wyss","annee":"1812","date":1812,"pays":"Suisse","rayon":"monde","age":10,"niveau":"intermediaire","heures":10,"genres":["aventure","nature","sciences"],"droits":"public","couleur":5,"emoji":"🏝️","pitch":"Après un naufrage, un pasteur suisse, sa femme et leurs quatre fils s'installent sur une île inconnue. Ils construisent une maison dans un arbre géant et apprennent tout ce qu'il faut pour vivre en liberté."},
    {"id":"miroir","titre":"De l'autre côté du miroir","auteur":"Lewis Carroll","annee":"1871","date":1871,"pays":"Angleterre","rayon":"monde","age":10,"niveau":"intermediaire","heures":3,"genres":["imaginaire","humour","poesie"],"droits":"public","couleur":7,"emoji":"♟️","pitch":"Alice traverse le miroir du salon et entre dans un pays où tout va à l'envers, découpé comme un immense échiquier. Elle y devient un pion et rencontre Tweedledum, Tweedledee et le Gros Coco. La suite d'Alice, plus folle encore."},
    {"id":"swami","titre":"Swami et ses amis","auteur":"R. K. Narayan","annee":"1935","date":1935,"pays":"Inde","rayon":"monde","age":10,"niveau":"facile","heures":4,"genres":["humour","amitie"],"droits":"protege","couleur":4,"emoji":"🏏","pitch":"Dans la petite ville imaginaire de Malgudi, en Inde du Sud, Swaminathan, dix ans, fait l'école buissonnière, se dispute avec ses amis et fonde un club de cricket. Le premier roman d'un grand conteur indien."},
    {"id":"emilie-nouvelle-lune","titre":"Émilie de la Nouvelle Lune","auteur":"Lucy Maud Montgomery","annee":"1923","date":1923,"pays":"Canada","rayon":"monde","age":11,"niveau":"intermediaire","heures":7,"genres":["amitie","nature","poesie"],"droits":"public","couleur":8,"emoji":"🌙","pitch":"Émilie arrive à la ferme de la Nouvelle Lune, sur l'Île-du-Prince-Édouard, chez des tantes très strictes. Elle a un don, l'écriture, et elle note tout ce qu'elle voit. Par l'autrice d'Anne."},
    {"id":"cristal-roche","titre":"Cristal de roche","auteur":"Adalbert Stifter","annee":"1853","date":1853,"pays":"Autriche","rayon":"monde","age":11,"niveau":"intermediaire","heures":2,"genres":["nature","aventure"],"droits":"public","couleur":1,"emoji":"🏔️","pitch":"La veille de Noël, deux enfants d'un village des Alpes passent le col pour aller voir leurs grands-parents. Au retour, la neige se met à tomber. Un récit lumineux sur la montagne, le silence et le courage."},
    {"id":"lettre-roi","titre":"La Lettre pour le roi","auteur":"Tonke Dragt","annee":"1962","date":1962,"pays":"Pays-Bas","rayon":"monde","age":11,"niveau":"intermediaire","heures":9,"genres":["aventure","voyages","amitie"],"droits":"protege","couleur":2,"emoji":"✉️","pitch":"La nuit avant d'être fait chevalier, le jeune Tiuri entend un appel à l'aide. Il quitte la chapelle et se retrouve chargé d'une lettre secrète à porter au roi, de l'autre côté des montagnes. Un grand roman de chevalerie."},
    {"id":"prince-pauvre","titre":"Le Prince et le Pauvre","auteur":"Mark Twain","annee":"1881","date":1881,"pays":"États-Unis","rayon":"monde","age":11,"niveau":"intermediaire","heures":7,"genres":["aventure","humour"],"droits":"public","couleur":6,"emoji":"👑","pitch":"Londres, au XVIe siècle. Tom, un garçon des rues, et le prince Édouard se ressemblent comme deux gouttes d'eau. Ils échangent leurs habits pour s'amuser… et chacun découvre la vie de l'autre."},
    {"id":"enleve","titre":"Enlevé !","auteur":"Robert Louis Stevenson","annee":"1886","date":1886,"pays":"Écosse","rayon":"monde","age":12,"niveau":"intermediaire","heures":7,"genres":["aventure","voyages","amitie"],"droits":"public","couleur":5,"emoji":"⛵","pitch":"En 1751, le jeune David Balfour part réclamer son héritage et se retrouve sur un navire qui l'emporte loin de chez lui. Avec Alan Breck, un fier montagnard, il traverse les Highlands écossaises."},
    {"id":"soirees-dikanka","titre":"Les Soirées du hameau","auteur":"Nicolas Gogol","annee":"1831","date":1831,"pays":"Ukraine","rayon":"monde","age":13,"niveau":"intermediaire","heures":6,"genres":["contes","humour","imaginaire"],"droits":"public","couleur":7,"emoji":"🌾","pitch":"Un vieil apiculteur raconte les veillées de son village ukrainien : foires, sorcières, diables farceurs et un forgeron qui part chercher des souliers pour sa belle. Des récits pleins de rires et de neige."},
    {"id":"enfance-tolstoi","titre":"Enfance","auteur":"Léon Tolstoï","annee":"1852","date":1852,"pays":"Russie","rayon":"monde","age":14,"niveau":"intermediaire","heures":3,"genres":["amitie","nature"],"droits":"public","couleur":2,"emoji":"🪁","pitch":"Nikolenka a dix ans et vit dans un domaine de la campagne russe : le vieux précepteur allemand, la chasse, les jeux avec ses frères, le départ pour Moscou. Le tout premier livre de Tolstoï."},
    {"id":"wang-wei","titre":"Poèmes","auteur":"Wang Wei","annee":"VIIIe siècle","date":750,"pays":"Chine","rayon":"monde","age":14,"niveau":"intermediaire","heures":2,"genres":["poesie","nature"],"droits":"public","couleur":5,"emoji":"🎋","pitch":"Une montagne déserte, une voix au loin, un rayon de soleil sur la mousse. Peintre et poète, Wang Wei dit en quelques vers la paix des montagnes et des rivières. Un des plus grands poètes de la Chine des Tang."},
    {"id":"recits-chasseur","titre":"Mémoires d'un chasseur","auteur":"Ivan Tourgueniev","annee":"1852","date":1852,"pays":"Russie","rayon":"monde","age":15,"niveau":"ambitieux","heures":9,"genres":["nature","voyages"],"droits":"public","couleur":4,"emoji":"🌅","pitch":"Un chasseur parcourt les forêts et les prairies de la Russie centrale. Il rencontre des paysans, des chanteurs, des enfants qui se racontent des histoires de lutins autour d'un feu. Des récits pleins de grand air."},
    {"id":"je-suis-chat","titre":"Je suis un chat","auteur":"Natsume Sōseki","annee":"1905","date":1905,"pays":"Japon","rayon":"monde","age":15,"niveau":"ambitieux","heures":12,"genres":["humour"],"droits":"public","couleur":6,"emoji":"🐈","pitch":"Un chat sans nom s'installe chez un professeur grincheux de Tokyo et observe les humains : leurs manies, leurs discussions savantes, leurs vanités. Un roman satirique et très drôle, par le maître du roman japonais."},
    {"id":"festin-babette","titre":"Le Festin de Babette","auteur":"Karen Blixen","annee":"1950","date":1950,"pays":"Danemark","rayon":"monde","age":16,"niveau":"intermediaire","heures":2,"genres":["amitie","voyages"],"droits":"protege","couleur":8,"emoji":"🍷","pitch":"Dans un village de pêcheurs au fond d'un fjord norvégien, deux vieilles demoiselles accueillent une Française venue de Paris. Des années plus tard, elle leur demande la permission de préparer un dîner."},
    {"id":"messire-thadee","titre":"Messire Thadée","auteur":"Adam Mickiewicz","annee":"1834","date":1834,"pays":"Pologne","rayon":"monde","age":16,"niveau":"ambitieux","heures":12,"genres":["poesie","nature","humour"],"droits":"public","couleur":3,"emoji":"🍂","pitch":"En 1811, dans un manoir de Lituanie, on chasse l'ours, on cueille des champignons, on se querelle pour un vieux château. La grande épopée en vers de la Pologne, pleine de forêts, de festins et de malice."}
  );
})();

// Lot du 03/12/2026 : 18 livres validés par le propriétaire (Verne, Pagnol, Dumas et Tolkien en tête), même charte.
(function () {
  const add = (rayon, list) => list.forEach(b => window.LETTRES_LIVRES.push(Object.assign({ rayon }, b)));
  add('francais', [
    { id: 'chateau-mere', titre: 'Le Château de ma mère', auteur: 'Marcel Pagnol', annee: '1957', pays: 'France', age: 11, niveau: 'intermediaire', heures: 4, genres: ['humour', 'nature', 'amitie'], droits: 'protege', couleur: 6, emoji: '🏰',
      pitch: 'Le petit Marcel retrouve les collines de Provence et s\'y fait un ami pour la vie, Lili des Bellons. Chasse, garrigue et longues marches en famille : la suite de La Gloire de mon père, avec la même lumière.' },
    { id: 'sans-famille', titre: 'Sans famille', auteur: 'Hector Malot', annee: '1878', pays: 'France', age: 11, niveau: 'intermediaire', heures: 12, genres: ['aventure', 'voyages', 'amitie'], droits: 'public', couleur: 2, emoji: '🎻',
      pitch: 'Rémi, huit ans, part sur les routes de France avec un vieux musicien ambulant, un singe et trois chiens savants. De ville en ville, il apprend à lire, à jouer de la harpe et à ne jamais baisser les bras. Un grand roman d\'amitié et de courage.' },
    { id: 'vendredi', titre: 'Vendredi ou la Vie sauvage', auteur: 'Michel Tournier', annee: '1971', pays: 'France', age: 11, niveau: 'facile', heures: 3, genres: ['aventure', 'nature', 'amitie'], droits: 'protege', couleur: 3, emoji: '🏝️',
      pitch: 'Robinson, naufragé sur une île déserte, s\'efforce d\'y recréer la vie bien rangée qu\'il a laissée en Angleterre. L\'arrivée de Vendredi va tout bousculer. Une robinsonnade joyeuse où c\'est le « sauvage » qui donne des leçons.' },
    { id: 'michel-strogoff', titre: 'Michel Strogoff', auteur: 'Jules Verne', annee: '1876', pays: 'France', age: 12, niveau: 'intermediaire', heures: 10, genres: ['aventure', 'voyages'], droits: 'public', couleur: 5, emoji: '🗺️',
      pitch: 'Courrier du tsar, Michel Strogoff doit porter un message secret de Moscou jusqu\'au fond de la Sibérie, à travers steppes, fleuves et forêts. Un voyage de plusieurs milliers de kilomètres, l\'un des Verne les plus palpitants.' },
    { id: 'chantefables', titre: 'Chantefables et Chantefleurs', auteur: 'Robert Desnos', annee: '1944-1952', pays: 'France', age: 9, niveau: 'facile', heures: 1, genres: ['poesie', 'humour', 'nature'], droits: 'protege', couleur: 8, emoji: '🐜',
      pitch: 'Une fourmi géante, un pélican, un brochet, des fleurs qui parlent : de petits poèmes à dire et à chanter, pleins de jeux de mots et de fantaisie. La poésie la plus joyeuse qui soit.' },
    { id: 'souvenirs-entomologiques', titre: 'Souvenirs entomologiques', auteur: 'Jean-Henri Fabre', annee: '1879-1907', date: 1879, pays: 'France', age: 13, niveau: 'intermediaire', heures: 6, genres: ['sciences', 'nature'], droits: 'public', couleur: 4, emoji: '🪲',
      pitch: 'Dans son jardin de Provence, un savant observe pendant des heures le scarabée sacré, la mante religieuse ou la cigale, et raconte ce qu\'il voit comme une aventure. La science des insectes, écrite comme un roman.' },
    { id: 'monte-cristo', titre: 'Le Comte de Monte-Cristo', auteur: 'Alexandre Dumas', annee: '1844', pays: 'France', age: 14, niveau: 'ambitieux', heures: 30, genres: ['aventure', 'mystere'], droits: 'public', couleur: 1, emoji: '💎',
      pitch: 'Le jeune marin Edmond Dantès est enfermé à tort au château d\'If, au large de Marseille. Un vieux prisonnier va lui ouvrir l\'esprit et lui confier un secret. Amitié, injustice, évasion et trésor : l\'un des plus grands romans d\'aventure jamais écrits.' }
  ]);
  add('monde', [
    { id: 'tom-sawyer', titre: 'Les Aventures de Tom Sawyer', auteur: 'Mark Twain', annee: '1876', pays: 'États-Unis', age: 11, niveau: 'intermediaire', heures: 6, genres: ['aventure', 'humour', 'amitie'], droits: 'public', couleur: 7, emoji: '🛶',
      pitch: 'Tom Sawyer préfère l\'école buissonnière, les radeaux et les jeux de pirates aux leçons de sa tante Polly. Avec son ami Huckleberry Finn, il passe un été d\'aventures au bord du Mississippi. Drôle, malicieux et plein de soleil.' },
    { id: 'matilda', titre: 'Matilda', auteur: 'Roald Dahl', annee: '1988', pays: 'Angleterre', age: 9, niveau: 'facile', heures: 3, genres: ['humour', 'imaginaire'], droits: 'protege', couleur: 5, emoji: '📚',
      pitch: 'Matilda lit des livres entiers à quatre ans, mais ses parents ne s\'en aperçoivent même pas. À l\'école, elle trouve une institutrice qui la comprend et découvre un don étonnant. Un hommage drôle et tendre à la lecture.' },
    { id: 'bon-gros-geant', titre: 'Le Bon Gros Géant', auteur: 'Roald Dahl', annee: '1982', pays: 'Angleterre', age: 9, niveau: 'facile', heures: 3, genres: ['imaginaire', 'humour', 'amitie'], droits: 'protege', couleur: 2, emoji: '🌙',
      pitch: 'Une nuit, la petite Sophie est emportée par un géant. Mais celui-ci est doux, végétarien et souffle de beaux rêves dans les chambres des enfants. Une amitié improbable et une langue inventée irrésistible.' },
    { id: 'charlotte', titre: 'Le Petit Monde de Charlotte', auteur: 'E. B. White', annee: '1952', pays: 'États-Unis', age: 9, niveau: 'facile', heures: 3, genres: ['nature', 'amitie'], droits: 'protege', couleur: 3, emoji: '🕸️',
      pitch: 'Dans une ferme américaine, Wilbur le petit cochon se lie d\'amitié avec Charlotte, une araignée très savante qui tisse sa toile au-dessus de lui. Un classique sur l\'amitié, la ferme et le fil des saisons.' },
    { id: 'black-beauty', titre: 'Black Beauty', auteur: 'Anna Sewell', annee: '1877', pays: 'Angleterre', age: 10, niveau: 'intermediaire', heures: 5, genres: ['nature', 'amitie'], droits: 'public', couleur: 8, emoji: '🐎',
      pitch: 'Un beau cheval noir raconte lui-même sa vie dans l\'Angleterre du XIXe siècle, de la prairie de son enfance aux rues de Londres. Un roman qui a appris à des générations de lecteurs à respecter les animaux.' },
    { id: 'petite-princesse', titre: 'La Petite Princesse', auteur: 'Frances Hodgson Burnett', annee: '1905', pays: 'Angleterre', age: 10, niveau: 'intermediaire', heures: 5, genres: ['amitie', 'imaginaire'], droits: 'public', couleur: 6, emoji: '👑',
      pitch: 'Sara Crewe arrive des Indes dans un pensionnat de Londres. Elle a une imagination sans limites et se promet de rester une princesse dans son cœur, quoi qu\'il arrive. Par l\'autrice du Jardin secret.' },
    { id: 'marcovaldo', titre: 'Marcovaldo ou les Saisons en ville', auteur: 'Italo Calvino', annee: '1963', pays: 'Italie', age: 11, niveau: 'facile', heures: 3, genres: ['humour', 'nature', 'poesie'], droits: 'protege', couleur: 4, emoji: '🍄',
      pitch: 'Marcovaldo, ouvrier dans une grande ville italienne, guette la nature partout : des champignons près d\'un arrêt de tram, un lapin, la neige. Vingt petites histoires drôles et poétiques, au fil des saisons.' },
    { id: 'platero', titre: 'Platero et moi', auteur: 'Juan Ramón Jiménez', annee: '1914', pays: 'Espagne', age: 12, niveau: 'intermediaire', heures: 3, genres: ['poesie', 'nature'], droits: 'protege', couleur: 7, emoji: '🌼',
      pitch: 'Dans un village blanc d\'Andalousie, un poète se promène avec Platero, son petit âne doux comme du coton. De courts chapitres en prose poétique, pleins de lumière, de fleurs et de tendresse.' },
    { id: 'train-voie-lactee', titre: 'Train de nuit dans la Voie lactée', auteur: 'Kenji Miyazawa', annee: '1934', pays: 'Japon', age: 12, niveau: 'intermediaire', heures: 2, genres: ['imaginaire', 'poesie', 'amitie'], droits: 'public', couleur: 1, emoji: '🚂',
      pitch: 'Le soir de la fête des étoiles, le jeune Giovanni monte avec son ami Campanella dans un train qui file à travers la Voie lactée. Un voyage onirique entre gares de cristal et champs d\'étoiles, par l\'auteur du Restaurant aux nombreuses commandes.' },
    { id: 'seigneur-anneaux', titre: 'Le Seigneur des anneaux', auteur: 'J. R. R. Tolkien', annee: '1954-1955', date: 1954, pays: 'Angleterre', age: 13, niveau: 'ambitieux', heures: 40, genres: ['imaginaire', 'aventure', 'amitie'], droits: 'protege', couleur: 5, emoji: '🗡️',
      pitch: 'Le hobbit Frodon hérite de l\'anneau magique que Bilbon avait rapporté de son voyage. Avec ses amis de la Comté, il quitte sa maison pour un long voyage à travers la Terre du Milieu. La grande épopée qui fait suite au Hobbit.' }
  ]);
  add('contes', [
    { id: 'petit-cheval-bossu', titre: 'Le Petit Cheval bossu', auteur: 'Piotr Erchov', annee: '1834', pays: 'Russie', age: 10, niveau: 'facile', heures: 2, genres: ['contes', 'poesie', 'humour'], droits: 'public', couleur: 2, emoji: '🐴',
      pitch: 'Ivan, le cadet qu\'on prend pour un nigaud, capture une jument magique qui lui donne un petit cheval bossu aux grandes oreilles. Ce compagnon malin l\'aide à accomplir les missions impossibles du tsar. Un conte russe en vers, plein d\'entrain.' }
  ]);
})();

// Couvertures illustrées du lot du 02/12/2026 pour les livres du 01/12 (les autres recevront une vraie couverture ancienne).
(function () {
  const AVEC_IMAGE = ['derborence', 'regrets', 'livre-ami', 'voyages-zigzag', 'perrichon', 'contes-tanglewood',
    'dieux-irlande', 'kojiki', 'saga-erik', 'popol-vuh', 'samguk-yusa', 'legendes-sioux', 'mythes-maoris',
    'contes-nemcova', 'contes-slovaques', 'contes-italiens', 'restaurant-commandes', 'contes-estoniens', 'spriditis',
    'contes-bretons', 'contes-grand-mere', 'boite-malachite', 'contes-islandais', 'winnie', 'deux-lotte', 'ronya',
    'swami', 'lettre-roi', 'soirees-dikanka', 'enfance-tolstoi', 'wang-wei', 'festin-babette', 'messire-thadee'];
  window.LETTRES_LIVRES.forEach(function (b) {
    if (!b.img && AVEC_IMAGE.indexOf(b.id) >= 0) b.img = 'img/livres/' + b.id;
  });
})();

// Vraies couvertures (décision du 02/12/2026) : couvertures, pages de titre, frontispices et illustrations d'éditions
// anciennes, trouvés sur Wikimedia Commons. Elles remplacent l'illustration générée du même livre (img/livres/<id>).
// [type (c couverture, t page de titre, f frontispice, i illustration), année (0 si inconnue), licence (dp domaine public,
//  cc0, ou CC BY…), fichier sur Commons, auteur de la photo pour les licences CC BY]
(function () {
  const COUV = {
    "centre-terre": ["c",1874,"dp","A_Journey_to_the_Centre_of_the_Earth-1874.jpg"],
    "ile-tresor": ["c",1911,"dp","Treasure_Island-Scribner%27s-1911.jpg"],
    "alice": ["c",1907,"dp","%22Alice%27s_Adventures_in_Wonderland%22_by_Lewis_Carroll,_1907_book_cover_(cropped).jpg"],
    "livre-jungle": ["t",1920,"dp","Dorothy_C_Smyth,_The_First_Jungle_Book_(1920).jpg"],
    "nils": ["c",0,"dp","The_The_Wonderful_Adventures_of_Nils_-_cover_by_Mary_Hamilton_Frye.jpg"],
    "fables": ["i",0,"dp","Grandville_-_Fables_de_La_Fontaine_-_03-10_._Le_Lion_abattu_par_l%27Homme.jpg"],
    "gulliver": ["i",1875,"dp","Le_cour_de_Lilliput_assiste_%C3%A1_la_prise_de_la_flotte_..._par_Gulliver_LCCN2003662175.jpg"],
    "malade-imaginaire": ["f",0,"cc0","Le_Malade_imaginaire._Gravure_de_Sauv%C3%A9.jpg"],
    "cinq-semaines": ["c",0,"CC BY 4.0","Cinq_Semaines_en_ballon.jpg","Jean Engel"],
    "terre-lune": ["c",0,"CC BY 4.0","De_la_Terre_%C3%A0_la_Lune_et_autour_de_la_Lune.jpg","Jean Engel"],
    "tartarin": ["c",1899,"dp","Tartarin_(%C3%A9d._populaire_Fayard_-_couverture).jpg"],
    "memoires-ane": ["i",1869,"dp","S%C3%A9gur_M%C3%A9moires-d-un-ane_Castelli_p3.jpg"],
    "arsene-lupin": ["c",1907,"dp","Arsene_Lupin_1907_French_edition.jpg"],
    "contes-perrault": ["i",1697,"dp","Antoine_Clouzier_-_Riquet_%C3%A0_la_houppe_(Charles_Perrault,_Barbin,_1697).png"],
    "contes-aulnoy": ["i",1856,"dp","Madame_d%27Aulnoy_-_John_Gilbert_-_The_White_Cat.jpg"],
    "odyssee": ["i",1805,"cc0","Ulysses_at_the_Table_of_Circe_(The_Odyssey_of_Homer)_MET_DP104992.jpg"],
    "fables-esope": ["i",0,"dp","Fables_of_Aesop_and_other_eminent_mythologists-026.jpg"],
    "edda": ["t",0,"dp","Edda.jpg"],
    "mabinogion": ["i",1877,"dp","The_Mabinogion_page_328.png"],
    "ramayana": ["i",0,"dp","Hanuman_finds_sita_in_Ashoka_vana_A_painting_from_Akbar_Ramayana.jpg"],
    "voyage-ouest": ["i",1592,"dp","The_Journey_to_the_West,_Shidetang_Hall_of_Jinling_in_1592.jpg"],
    "lusiades": ["t",0,"dp","Os_Lus%C3%ADadas.jpg"],
    "contes-grimm": ["f",1819,"dp","Kinder-_und_Hausm%C3%A4rchen_Titel_2te_Ausgabe_Frontispiz.jpg"],
    "contes-andersen": ["i",1916,"dp","MU_KPB_035_Fairy_Tales_by_Hans_Christian_Andersen_25.jpg"],
    "contes-pouchkine": ["c",1913,"dp","V.N._Kurdyumov_-_Tale_of_Tsar_Saltan_(1913)_00_cover.jpg"],
    "contes-norvegiens": ["c",1874,"dp","Asbjornsen_and_Moe%27s_Norske_folkeeventyr_1874_book_cover.png"],
    "coupeur-bambous": ["i",0,"dp","The_Tale_of_the_Bamboo_Cutter_-_Discovery_of_Princess_Kaguya.jpg"],
    "histoires-comme-ca": ["c",1912,"dp","Illustration_at_title_(a)_in_Just_So_Stories_(c1912).jpg"],
    "munchhausen": ["i",1862,"dp","Gustave_Dor%C3%A9_-_Baron_von_M%C3%BCnchhausen_-_059.jpg"],
    "oiseau-bleu": ["c",1911,"dp","MAETERLICK(1911)_The_blue_bird_(15628449898).jpg"],
    "kachtanka": ["i",1903,"dp","%D0%9A%D0%B0%D1%80%D0%B4%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%94._%D0%9D.,_%D0%B8%D0%BB%D0%BB%D1%8E%D1%81%D1%82%D1%80%D0%B0%D1%86%D0%B8%D1%8F_%D0%BA_%D1%80%D0%B0%D1%81%D1%81%D0%BA%D0%B0%D0%B7%D1%83_%D0%90._%D0%9F._%D0%A7%D0%B5%D1%85%D0%BE%D0%B2%D0%B0_%22%D0%9A%D0%B0%D1%88%D1%82%D0%B0%D0%BD%D0%BA%D0%B0%22_(1903%D0%B3.)_25.jpg"],
    "contes-magyars": ["c",1894,"dp","Meseels%C5%91.png"],
    "don-quichotte": ["i",1863,"dp","Gustave_Dor%C3%A9_-_Miguel_de_Cervantes_-_Don_Quixote_-_Part_1_-_Chapter_1_-_Plate_1_%22A_world_of_disorderly_notions,_picked_out_of_his_books,_crowded_into_his_imagination%22.jpg"],
    "pinocchio": ["t",1902,"dp","Le_avventure_di_Pinocchio-pag007.jpg"],
    "heidi": ["c",1887,"dp","Spyri_Heidi_Cover_1887.jpg"],
    "vent-saules": ["c",1908,"dp","The_Wind_in_the_Willows_cover.jpg"],
    "peter-pan": ["t",1911,"dp","Peter_and_Wendy_(1911),_title_page.jpg"],
    "chant-noel": ["c",1843,"dp","Charles_Dickens-A_Christmas_Carol-Cloth-First_Edition_1843.jpg"],
    "fantome-canterville": ["c",1906,"dp","CantervilleCover.jpg"],
    "jardin-secret": ["c",1911,"dp","Houghton_AC85_B9345_911s_-_Secret_Garden,_1911_-_cover.jpg"],
    "sherlock-holmes": ["i",1891,"dp","Sherlock_Holmes_-_The_Man_with_the_Twisted_Lip.jpg"],
    "magicien-oz": ["c",1900,"dp","The_Wonderful_Wizard_of_Oz_first_edition_cover.jpg"],
    "quatre-filles": ["f",1869,"dp","Houghton_AC85.A%E2%84%93194L.1869_pt.2aa_-_Little_Women,_illustration_116.jpg"],
    "anne-pignons": ["f",1908,"dp","Anne_of_Green_Gables_-_frontispiece.jpg"],
    "lune-nouvelle": ["i",1914,"dp","The_Fairyland_(Crescent_Moon,_RT).jpg"],
    "grand-mere": ["i",1924,"dp","Babicka-19.jpg"],
    "garcons-rue-paul": ["c",1907,"dp","PaulStreetBoysBookCover.jpg"],
    "gargantua": ["t",1537,"dp","Fran%C3%A7ois_Rabelais,_Gargantua,_Lyon,_Denis_de_Harsy,_1537.jpg"],
    "tartuffe": ["i",0,"dp","Tartuffe_Moli%C3%A8re_02.jpg"],
    "misanthrope": ["i",1719,"dp","LeMisanthrope.jpg"],
    "caracteres": ["t",1699,"dp","Les_Caract%C3%A8res_10e_ed_1699.jpg"],
    "zadig": ["i",0,"dp","Voltaire_-_Zadig_-_Duclos_-_Moreau.jpg"],
    "mariage-figaro": ["i",1876,"dp","%C3%89mile_Bayard_Figaro_Le_mariage_de_Figaro_Beaumarchais_1876.jpg"],
    "histoires-naturelles": ["i",1909,"dp","Jules_Renard,_Histoires_naturelles,_Le_lapin.jpg"],
    "chez-swann": ["c",1913,"dp","Proust_1913.jpg"],
    "songe-ete": ["t",1600,"dp","Midsommer_nights_dreame_1600_Quarto_title_page.jpg"],
    "orgueil-prejuges": ["i",1894,"dp","Houghton_Typ_805.94.8320_-_Pride_and_Prejudice,_1894,_Hugh_Thomson_-_superior_dancing.jpg"],
    "walden": ["t",1854,"dp","Title_page_of_Henry_D._Thoreau,_Walden;_or_life_in_the_woods,_1854,_showing_Thoreau%27s_hut_at_Walden_Pond,_Massachusetts_LCCN96517797.jpg"],
    "oblomov": ["c",1936,"dp","Book_by_Ivan_Goncharov_-_Oblomov._img_05.jpg"],
    "voyage-ane": ["f",1879,"dp","Travels_with_a_Donkey_in_the_C%C3%A9vennes_-_frontispiece.jpg"],
    "trois-hommes-bateau": ["c",1889,"CC BY-SA 4.0","Cover_Jerome_Three_Men_in_a_Boat_First_edition_1889.jpg","ReijiYamashina777"],
    "notes-chevet": ["i",0,"dp","Sei_Shonagon3.jpg"],
    "marc-aurele": ["t",1697,"cc0","Minerva_en_Ceres_met_afbeelding_van_mensen_werkend_op_het_land_Titelpagina_voor_Thomas_Gataker,_Marci_Antonini_imperatoris_de_rebus_suis,_sive_de_eis_qae_ad_se_pertinere_censebat,_1697,_RP-P-1982-1171.jpg"],
    "eloge-folie": ["i",1516,"cc0","Scholasticus_overweegt_een_redenering,_RP-P-OB-21.912(V).jpg"],
    "rayon-vert": ["f",1882,"dp","Verne-Paprsek-fronti.jpg"],
    "lettres-moulin": ["t",1869,"dp","Lettres_de_mon_moulin_de_Daudet.jpg"],
    "petite-fadette": ["i",1851,"dp","La_Petite_Fadette_illustr%C3%A9e,_George_Sand,_Michel-L%C3%A9vy_fr%C3%A8res,_1851,_image_page_040.png"],
    "mare-au-diable": ["i",1889,"dp","Sand_-_La_Mare_au_Diable_Illustration17.jpg"],
    "cyrano": ["c",1897,"dp","Cyrano_de_Bergerac_d%27Edmond_Rostand_-_documents_iconographiques_-_btv1b84060213_(33_of_69).jpg"],
    "capitaine-fracasse": ["t",0,"dp","Le_Capitaine_Fracasse_Gustave_Dor%C3%A9.png"],
    "le-cid": ["t",1636,"dp","3402440-Le_Cid_performed_in_Paris_1637-Burgos.jpg"],
    "barbier-seville": ["i",1775,"dp","Mlle_Doligny_Rosine_Le_barbier_de_S%C3%A9ville_Beaumarchais_1775.jpg"],
    "ami-fritz": ["c",1908,"dp","Malassis_illustration_de_L_Ami_Fritz_couverture.jpeg"],
    "oreille-cassee": ["c",1917,"dp","L%27Homme_%C3%A0_l%27oreille_cass%C3%A9e_-_Pierre_Lafitte,_coll._Id%C3%A9al_Biblioth%C3%A8que.jpg"],
    "chambre-jaune": ["i",1932,"dp","Leroux_-_Le_myst%C3%A8re_de_la_chambre_jaune,_1932,_Partie_1_(page_5_crop).jpg"],
    "telemaque": ["t",0,"dp","T%C3%A9l%C3%A9maque_title_page_-_INHA.jpg"],
    "discours-methode": ["t",1637,"dp","Descartes_Discours_de_la_Methode.jpg"],
    "fantasio": ["i",0,"dp","La_nuit_v%C3%A9nitienne_Fantasio_Les_caprices_de_Marianne_-_Alfred_de_Musset_-Umberto_Brunelleschi_p96.jpg"],
    "livre-merveilles": ["i",1852,"dp","Wonder_-_book_for_Boys_and_Girls-1852-119.jpg"],
    "heros-kingsley": ["c",1901,"dp","The_Heroes,_Greek_Fairy_Tales_,_Charles_Kingsley,_1901.png"],
    "legendes-schwab": ["c",1882,"dp","Schwab_Sagen_des_klassischen_Altertums_1882_Einband.jpg"],
    "roi-arthur": ["i",1903,"dp","Arthur-Pyle_King_Arthur_of_Britain.JPG"],
    "robin-hood": ["t",0,"dp","The_Merry_Adventures_of_Robin_Hood-0013.jpg"],
    "monts-mers": ["i",1786,"dp","Wu-Renchen-Shanhai-jing-guangzhu-Kui.jpg"],
    "bylines": ["i",1940,"dp","Volga_bilibin03.jpg"],
    "hiawatha": ["t",1891,"cc0","The_song_of_Hiawatha_MET_DP-12259-003.jpg"],
    "legendes-boheme": ["c",0,"CC BY-SA 4.0","Star%C3%A9_pov%C4%9Bsti_%C4%8Desk%C3%A9_-_Alois_Jir%C3%A1sek_se%C5%A1it_%C4%8D.9.jpg"],
    "legendes-australie": ["c",1896,"dp","Australian-legendary-tales-cover.png"],
    "coeur-froid": ["i",0,"dp","Bertall_-_Das_kalte_Herz.jpg"],
    "contes-bechstein": ["f",1847,"dp","Ludwig_Richter_Maerchen-Erzaehlerin_(Titelbild_Ludwig_Bechsteins_Maerchenbuch).jpg"],
    "contes-topelius": ["i",1901,"dp","T%C3%B6rnrosa.png"],
    "fables-krylov": ["i",1938,"dp","Ivan_Krylov,_Fables_(%D4%BB%D5%BE%D5%A1%D5%B6_%D4%BF%D5%BC%D5%AB%D5%AC%D5%B8%D5%BE,_%D4%B1%D5%BC%D5%A1%D5%AF%D5%B6%D5%A5%D6%80)_(page_51_crop).jpg"],
    "fables-florian": ["i",1845,"dp","Fables_de_Florian_1845_(8324230).jpg"],
    "jataka": ["i",0,"dp","Bhutanese_painted_thanka_of_the_Jataka_Tales,_18th-19th_Century,_Phajoding_Gonpa,_Thimphu,_Bhutan.jpg"],
    "contes-anglais": ["f",1895,"dp","Frontispiece_in_English_Fairy_Tales.png"],
    "casse-noisette": ["i",1882,"dp","Makovsky_The_Nutcracker_and_the_Mouse_King_2.jpg"],
    "roi-riviere-or": ["t",0,"dp","King_of_the_Golden_River_-_Title_page.jpg"],
    "dachenka": ["i",1933,"dp","Dasenka-30.jpg"],
    "enfants-chemin-fer": ["c",1906,"dp","The_Railway_Children_(book).jpg"],
    "pollyanna": ["c",1913,"dp","Pollyanna_(Eleanor_Porter_book)_first_edition_cover.jpg"],
    "patins-argent": ["c",1913,"dp","Cover_Hans_Brinker,_or_The_silver_skates_by_Rudolph_Mencl,_1913.jpg"],
    "robinson-suisse": ["f",0,"CC BY-SA 3.0","Robinson_suisse.jpg","Morburre"],
    "miroir": ["i",1870,"dp","Alice_talks_to_the_Red_Queen_(Illustration_by_John_Tenniel).png"],
    "emilie-nouvelle-lune": ["c",1923,"dp","Emilyofnewmoon.png"],
    "cristal-roche": ["i",1853,"dp","Bergkristall_(Ludwig_Richter).jpg"],
    "prince-pauvre": ["c",1881,"dp","The_Prince_and_the_pauper_bookcover.jpg"],
    "enleve": ["c",1886,"dp","RLS_Kidnapped_1886_US.jpg"],
    "recits-chasseur": ["i",1908,"dp","Yakov_Turok_Is_Singing_by_B_Kustodiev_1908.jpg"],
    "je-suis-chat": ["c",1906,"dp","I_AM_A_CAT_by_K._Ando.jpg"]
  };
  const TYPES = { c: 'Couverture', t: 'Page de titre', f: 'Frontispice', i: 'Illustration' };
  window.LETTRES_LIVRES.forEach(function (b) {
    const c = COUV[b.id];
    if (!c) return;
    b.img = 'img/livres/' + b.id;
    b.couv = {
      texte: TYPES[c[0]] + (c[1] ? ' de ' + c[1] : ' d\'une édition ancienne') +
        (c[2] === 'dp' ? ', domaine public' : c[2] === 'cc0' ? ', domaine public (CC0)' : ', ' + (c[4] ? 'photo ' + c[4] + ', ' : '') + 'licence ' + c[2]),
      lien: 'https://commons.wikimedia.org/wiki/File:' + c[3]
    };
  });
})();

// Selma Lagerlöf (03/12/2026) : trois livres de plus, à la demande du propriétaire.
window.LETTRES_LIVRES.push(
  {"id":"gosta-berling","titre":"La Légende de Gösta Berling","auteur":"Selma Lagerlöf","annee":"1891","date":1891,"pays":"Suède","rayon":"monde","age":16,"niveau":"ambitieux","heures":12,"genres":["aventure","imaginaire"],"droits":"public","couleur":1,"emoji":"🛷","pitch":"Un pasteur déchu, douze Cavaliers fêtards et une maîtresse de forges au caractère de fer : au bord d'un lac suédois, une année de bals, de traîneaux et de légendes. Le premier roman, flamboyant, de l'autrice de Nils Holgersson."},
  {"id":"marbacka","titre":"Mårbacka : souvenirs d'enfance","auteur":"Selma Lagerlöf","annee":"1922","date":1922,"pays":"Suède","rayon":"monde","age":12,"niveau":"intermediaire","heures":6,"genres":["voyages","nature"],"droits":"protege","couleur":3,"emoji":"🏡","pitch":"Une ferme suédoise, une grand-mère conteuse, un voyage en bateau vers la mer : Selma Lagerlöf raconte la maison où elle a appris à aimer les histoires. Des souvenirs tendres et drôles, à lire par petits morceaux."},
  {"id":"trolls-hommes","titre":"Des trolls et des hommes","auteur":"Selma Lagerlöf","annee":"1915-1921","date":1915,"pays":"Suède","rayon":"contes","age":12,"niveau":"intermediaire","heures":4,"genres":["contes","imaginaire","nature"],"droits":"protege","couleur":5,"emoji":"🧌","pitch":"Une fermière élève un petit troll, un lutin veille sur un manoir, une vachère doit faire preuve de courage. Des légendes des forêts suédoises, qui parlent surtout de bonté et de ce qui nous rend humains."}
);

// Lewis Carroll (03/12/2026) : deux livres de plus, à la demande du propriétaire.
window.LETTRES_LIVRES.push(
  {"id":"snark","titre":"La Chasse au Snark","auteur":"Lewis Carroll","annee":"1876","date":1876,"pays":"Angleterre","rayon":"monde","age":12,"niveau":"intermediaire","heures":1,"genres":["poesie","humour","imaginaire"],"droits":"protege","couleur":5,"emoji":"🔔","pitch":"Un boulanger, un banquier, un castor et quelques autres partent chasser une créature que personne n'a jamais vue, avec une carte toute blanche. Un long poème absurde et très drôle, par l'auteur d'Alice."},
  {"id":"histoire-embrouillee","titre":"Une histoire embrouillée","auteur":"Lewis Carroll","annee":"1885","date":1885,"pays":"Angleterre","rayon":"monde","age":13,"niveau":"ambitieux","heures":3,"genres":["humour","mystere","sciences"],"droits":"protege","couleur":2,"emoji":"🪢","pitch":"Dix petites histoires pleines d'humour, et dans chacune une énigme à démêler. L'auteur d'Alice était professeur de mathématiques : ici, il joue avec les nombres comme avec les mots."}
);

// Lot du 03/12/2026 : 29 livres de plus d'auteurs déjà présents, liste validée par le propriétaire.
window.LETTRES_LIVRES.push(
  {"id":"capitaine-grant","titre":"Les Enfants du capitaine Grant","auteur":"Jules Verne","annee":"1865","date":1865,"pays":"France","rayon":"francais","age":12,"niveau":"intermediaire","heures":18,"genres":["aventure","voyages"],"droits":"public","couleur":6,"emoji":"🍾","pitch":"Une bouteille trouvée en mer contient un message à moitié effacé. Pour retrouver leur père naufragé, Mary et Robert Grant embarquent sur le Duncan, autour du monde, le long d'un même parallèle."},
  {"id":"autour-lune","titre":"Autour de la Lune","auteur":"Jules Verne","annee":"1869","date":1869,"pays":"France","rayon":"francais","age":12,"niveau":"intermediaire","heures":7,"genres":["sciences","aventure","humour"],"droits":"public","couleur":1,"emoji":"🌕","pitch":"La suite de De la Terre à la Lune : trois voyageurs sont dans l'obus, en plein espace. Que voit-on par le hublot ? Et comment rentrer ? De la science, du suspense et beaucoup d'humour."},
  {"id":"temps-secrets","titre":"Le Temps des secrets","auteur":"Marcel Pagnol","annee":"1960","date":1960,"pays":"France","rayon":"francais","age":12,"niveau":"intermediaire","heures":6,"genres":["humour","nature","amitie"],"droits":"protege","couleur":4,"emoji":"🦗","pitch":"Dans les collines de Provence, Marcel rencontre Isabelle, une petite fille qui se prend pour une reine. Puis vient l'entrée au lycée. La suite, tendre et drôle, du Château de ma mère."},
  {"id":"vingt-ans-apres","titre":"Vingt Ans après","auteur":"Alexandre Dumas","annee":"1845","date":1845,"pays":"France","rayon":"francais","age":14,"niveau":"ambitieux","heures":30,"genres":["aventure","amitie"],"droits":"public","couleur":8,"emoji":"⚔️","pitch":"Les quatre mousquetaires ont vieilli et ne servent plus le même camp. Leur amitié sera-t-elle plus forte que la politique ? Duels, complots et chevauchées, vingt ans après."},
  {"id":"tulipe-noire","titre":"La Tulipe noire","auteur":"Alexandre Dumas","annee":"1850","date":1850,"pays":"France","rayon":"francais","age":14,"niveau":"intermediaire","heures":8,"genres":["aventure","amitie"],"droits":"public","couleur":5,"emoji":"🌷","pitch":"En Hollande, au XVIIe siècle, une fortune est promise à qui fera pousser une tulipe noire. Un jardinier passionné, un voisin jaloux, une jeune fille courageuse : un Dumas court et plein de charme."},
  {"id":"lettres-pere-noel","titre":"Lettres du Père Noël","auteur":"J. R. R. Tolkien","annee":"1976","date":1976,"pays":"Angleterre","rayon":"monde","age":9,"niveau":"facile","heures":2,"genres":["imaginaire","humour"],"droits":"protege","couleur":2,"emoji":"🎅","pitch":"Pendant plus de vingt ans, les enfants de Tolkien ont reçu presque chaque hiver une lettre du pôle Nord. Le Père Noël y raconte ses ennuis et les bêtises de l'Ours polaire."},
  {"id":"roverandom","titre":"Roverandom","auteur":"J. R. R. Tolkien","annee":"1998","date":1998,"pays":"Angleterre","rayon":"monde","age":9,"niveau":"facile","heures":3,"genres":["imaginaire","aventure","humour"],"droits":"protege","couleur":1,"emoji":"🐕","pitch":"Pour avoir mordu un magicien, le petit chien Rover est changé en jouet. Il voyage alors jusqu'à la Lune et au fond de la mer. Un conte que Tolkien inventa pour consoler son fils."},
  {"id":"fermier-gilles","titre":"Le Fermier Gilles de Ham","auteur":"J. R. R. Tolkien","annee":"1949","date":1949,"pays":"Angleterre","rayon":"monde","age":10,"niveau":"intermediaire","heures":2,"genres":["imaginaire","humour","aventure"],"droits":"protege","couleur":3,"emoji":"🐲","pitch":"Gilles est un fermier tranquille. Un coup de chance le fait passer pour un héros, et voilà qu'un dragon arrive. Un conte malicieux où la ruse compte autant que l'épée."},
  {"id":"maison-winnie","titre":"La Maison d'un ours-comme-ça","auteur":"A. A. Milne","annee":"1928","date":1928,"pays":"Angleterre","rayon":"monde","age":9,"niveau":"facile","heures":3,"genres":["humour","amitie","nature"],"droits":"protege","couleur":6,"emoji":"🐯","pitch":"Winnie et ses amis construisent une maison pour leur ami l'âne et accueillent un nouveau venu très rebondissant. De nouvelles histoires douces et drôles dans la forêt."},
  {"id":"vacances-nicolas","titre":"Les Vacances du petit Nicolas","auteur":"René Goscinny et Jean-Jacques Sempé","annee":"1962","date":1962,"pays":"France","rayon":"francais","age":9,"niveau":"facile","heures":2,"genres":["humour","amitie"],"droits":"protege","couleur":7,"emoji":"🏖️","pitch":"La plage avec les parents, puis la colonie avec de nouveaux copains : le petit Nicolas raconte ses vacances à sa façon. Des chapitres très courts et très drôles."},
  {"id":"moumine-hiver","titre":"Un hiver dans la vallée de Moumine","auteur":"Tove Jansson","annee":"1957","date":1957,"pays":"Finlande","rayon":"monde","age":9,"niveau":"facile","heures":3,"genres":["imaginaire","nature","amitie"],"droits":"protege","couleur":1,"emoji":"❄️","pitch":"Les Moumines dorment tout l'hiver. Mais cette année, Moumine se réveille trop tôt, seul, dans un monde de neige qu'il n'a jamais vu. Un récit doux et courageux sur l'inconnu."},
  {"id":"village-boucan","titre":"Nous, les enfants du village Boucan","auteur":"Astrid Lindgren","annee":"1947","date":1947,"pays":"Suède","rayon":"monde","age":9,"niveau":"facile","heures":2,"genres":["humour","amitie","nature"],"droits":"protege","couleur":4,"emoji":"🏡","pitch":"Trois fermes, quelques enfants et mille idées par jour : cabanes, fêtes, jeux et bêtises. La vie joyeuse d'un tout petit village suédois, racontée par une petite fille."},
  {"id":"james-peche","titre":"James et la Grosse Pêche","auteur":"Roald Dahl","annee":"1961","date":1961,"pays":"Angleterre","rayon":"monde","age":9,"niveau":"facile","heures":3,"genres":["imaginaire","humour","aventure"],"droits":"protege","couleur":6,"emoji":"🍑","pitch":"James vit chez deux tantes odieuses. Un jour, une pêche du jardin devient grosse comme une maison. À l'intérieur l'attendent de petites bêtes devenues géantes et un voyage extraordinaire."},
  {"id":"jim-bouton","titre":"Jim Bouton et Lucas le chauffeur de locomotive","auteur":"Michael Ende","annee":"1960","date":1960,"pays":"Allemagne","rayon":"monde","age":9,"niveau":"facile","heures":5,"genres":["imaginaire","aventure","amitie"],"droits":"protege","couleur":5,"emoji":"🚂","pitch":"Sur une île minuscule, il n'y a plus assez de place pour tous. Jim et son ami Lucas partent avec leur locomotive Emma, vers des pays lointains, une princesse et de drôles de dragons."},
  {"id":"trompette-magique","titre":"La Trompette magique","auteur":"E. B. White","annee":"1970","date":1970,"pays":"États-Unis","rayon":"monde","age":9,"niveau":"facile","heures":4,"genres":["nature","amitie","humour"],"droits":"protege","couleur":2,"emoji":"🦢","pitch":"Louis est un jeune cygne trompette né sans voix. Son père lui rapporte une vraie trompette, et Louis apprend à en jouer. Une histoire pleine de nature, de musique et d'entraide."},
  {"id":"gauche-violoncelliste","titre":"Gauche le violoncelliste","auteur":"Kenji Miyazawa","annee":"1934","date":1934,"pays":"Japon","rayon":"contes","age":9,"niveau":"facile","heures":1,"genres":["contes","nature","humour"],"droits":"public","couleur":8,"emoji":"🎻","pitch":"Gauche joue mal, et son chef d'orchestre le lui dit. La nuit, des animaux viennent le voir l'un après l'autre avec d'étranges demandes. Un conte japonais court et lumineux sur la musique."},
  {"id":"prince-caspian","titre":"Le Prince Caspian","auteur":"C. S. Lewis","annee":"1951","date":1951,"pays":"Angleterre","rayon":"monde","age":10,"niveau":"facile","heures":5,"genres":["imaginaire","aventure"],"droits":"protege","couleur":3,"emoji":"🏰","pitch":"Un an après leur première aventure, les quatre enfants reviennent à Narnia. Là-bas, des siècles ont passé, et un jeune prince a besoin d'eux pour rendre leur pays aux animaux parlants."},
  {"id":"hp-chambre-secrets","titre":"Harry Potter et la Chambre des secrets","auteur":"J. K. Rowling","annee":"1998","date":1998,"pays":"Angleterre","rayon":"monde","age":10,"niveau":"facile","heures":8,"genres":["imaginaire","mystere","amitie"],"droits":"protege","couleur":2,"emoji":"🪄","pitch":"Deuxième année à Poudlard : une voix étrange court dans les murs, et une ancienne légende se réveille. Harry, Ron et Hermione mènent l'enquête."},
  {"id":"anne-avonlea","titre":"Anne d'Avonlea","auteur":"Lucy Maud Montgomery","annee":"1909","date":1909,"pays":"Canada","rayon":"monde","age":11,"niveau":"intermediaire","heures":8,"genres":["amitie","humour","nature"],"droits":"public","couleur":7,"emoji":"🍂","pitch":"Anne a seize ans et devient institutrice dans son propre village. Entre ses élèves, des jumeaux recueillis à la maison et ses grands projets, elle garde son imagination et son bon cœur."},
  {"id":"classe-volante","titre":"La Classe volante","auteur":"Erich Kästner","annee":"1933","date":1933,"pays":"Allemagne","rayon":"monde","age":10,"niveau":"facile","heures":4,"genres":["amitie","humour"],"droits":"protege","couleur":1,"emoji":"🎒","pitch":"Dans un internat allemand, cinq amis préparent une pièce de théâtre pour Noël. Mais des élèves d'une autre école ont enlevé un camarade. Une grande histoire de courage et d'amitié."},
  {"id":"petit-lord","titre":"Le Petit Lord Fauntleroy","auteur":"Frances Hodgson Burnett","annee":"1886","date":1886,"pays":"Angleterre","rayon":"monde","age":10,"niveau":"intermediaire","heures":6,"genres":["amitie","humour"],"droits":"public","couleur":4,"emoji":"🎩","pitch":"Cédric vit simplement à New York quand il apprend qu'il est l'héritier d'un comte anglais, vieux et grincheux. Sa gentillesse pourra-t-elle changer son grand-père ?"},
  {"id":"grillon-foyer","titre":"Le Grillon du foyer","auteur":"Charles Dickens","annee":"1845","date":1845,"pays":"Angleterre","rayon":"monde","age":12,"niveau":"intermediaire","heures":3,"genres":["imaginaire","amitie"],"droits":"public","couleur":8,"emoji":"🦗","pitch":"Dans la maison d'un brave voiturier, un grillon chante près du feu et porte bonheur. Un jour, un étranger arrive et le doute s'installe. Un conte chaleureux de Dickens, pour les soirs d'hiver."},
  {"id":"avare","titre":"L'Avare","auteur":"Molière","annee":"1668","date":1668,"pays":"France","rayon":"francais","age":12,"niveau":"intermediaire","heures":2,"genres":["theatre","humour"],"droits":"public","couleur":5,"emoji":"💰","pitch":"Harpagon n'aime que son argent. Il surveille tout le monde et veut marier ses enfants sans dépenser un sou. Une des comédies les plus drôles de Molière, à lire à voix haute."},
  {"id":"baskerville","titre":"Le Chien des Baskerville","auteur":"Arthur Conan Doyle","annee":"1902","date":1902,"pays":"Angleterre","rayon":"monde","age":13,"niveau":"intermediaire","heures":6,"genres":["mystere"],"droits":"public","couleur":3,"emoji":"🐾","pitch":"Sur la lande anglaise, on raconte qu'un chien monstrueux poursuit la famille Baskerville. Sherlock Holmes ne croit pas aux fantômes. L'enquête la plus célèbre du détective."},
  {"id":"aiguille-creuse","titre":"L'Aiguille creuse","auteur":"Maurice Leblanc","annee":"1909","date":1909,"pays":"France","rayon":"francais","age":13,"niveau":"intermediaire","heures":7,"genres":["mystere","aventure"],"droits":"public","couleur":1,"emoji":"🗝️","pitch":"Un lycéen génial se lance sur la piste d'Arsène Lupin. Entre eux, un message codé et un secret des rois de France. Un grand jeu de piste à travers la France."},
  {"id":"david-copperfield","titre":"David Copperfield","auteur":"Charles Dickens","annee":"1849-1850","date":1849,"pays":"Angleterre","rayon":"monde","age":14,"niveau":"ambitieux","heures":36,"genres":["amitie","humour"],"droits":"public","couleur":6,"emoji":"📖","pitch":"David raconte sa vie, de son enfance difficile à son métier d'écrivain. Autour de lui, une foule de personnages inoubliables. Le roman préféré de Dickens lui-même."},
  {"id":"nuit-rois","titre":"La Nuit des rois","auteur":"William Shakespeare","annee":"vers 1601","date":1601,"pays":"Angleterre","rayon":"monde","age":14,"niveau":"intermediaire","heures":3,"genres":["theatre","humour"],"droits":"public","couleur":7,"emoji":"🎭","pitch":"Après un naufrage, Viola se déguise en garçon et entre au service d'un duc. Les malentendus commencent aussitôt. Une comédie de Shakespeare pleine de musique et de quiproquos."},
  {"id":"raison-sentiments","titre":"Raison et Sentiments","auteur":"Jane Austen","annee":"1811","date":1811,"pays":"Angleterre","rayon":"monde","age":15,"niveau":"intermediaire","heures":12,"genres":["amitie","humour"],"droits":"public","couleur":2,"emoji":"🌿","pitch":"Elinor réfléchit, Marianne s'enflamme. Deux sœurs que tout oppose cherchent le bonheur dans l'Angleterre de 1800. Un roman fin et ironique sur les élans du cœur."},
  {"id":"annee-jardinier","titre":"L'Année du jardinier","auteur":"Karel Čapek","annee":"1929","date":1929,"pays":"Tchéquie","rayon":"monde","age":15,"niveau":"intermediaire","heures":4,"genres":["humour","nature"],"droits":"protege","couleur":3,"emoji":"🌱","pitch":"Mois après mois, un jardinier amateur se bat contre la sécheresse, les tuyaux d'arrosage et sa propre impatience. Un petit livre tchèque très drôle, même quand on n'a pas de jardin."}
);

// Couvertures illustrées du 22/12/2026 (Nano Banana 3, dans le style des images d'exercices) : elles remplacent toutes
// les illustrations précédentes, et les livres de cette liste, qui n'avaient pas d'image, en reçoivent une.
// Les vraies couvertures anciennes (couv) restent. Images d'origine et scènes : images-sources/couvertures-nb (non publié).
(function () {
  const NB = [
    'chateau-mere', 'sans-famille', 'vendredi', 'michel-strogoff', 'chantefables', 'souvenirs-entomologiques',
    'monte-cristo', 'tom-sawyer', 'matilda', 'bon-gros-geant', 'charlotte', 'black-beauty', 'petite-princesse',
    'marcovaldo', 'platero', 'train-voie-lactee', 'seigneur-anneaux', 'petit-cheval-bossu', 'gosta-berling',
    'marbacka', 'trolls-hommes', 'snark', 'histoire-embrouillee', 'capitaine-grant', 'autour-lune', 'temps-secrets',
    'vingt-ans-apres', 'tulipe-noire', 'lettres-pere-noel', 'roverandom', 'fermier-gilles', 'maison-winnie',
    'vacances-nicolas', 'moumine-hiver', 'village-boucan', 'james-peche', 'jim-bouton', 'trompette-magique',
    'gauche-violoncelliste', 'prince-caspian', 'hp-chambre-secrets', 'anne-avonlea', 'classe-volante', 'petit-lord',
    'grillon-foyer', 'avare', 'baskerville', 'aiguille-creuse', 'david-copperfield', 'nuit-rois',
    'raison-sentiments', 'annee-jardinier'
  ];
  window.LETTRES_LIVRES.forEach(function (b) {
    if (!b.img && NB.indexOf(b.id) >= 0) b.img = 'img/livres/' + b.id;
  });
})();
