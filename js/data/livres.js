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
    { id: 'sorciere-mouffetard', titre: 'La Sorcière de la rue Mouffetard', auteur: 'Pierre Gripari', annee: '1967', pays: 'France', age: 8, niveau: 'facile', heures: 2, genres: ['contes', 'humour'], droits: 'protege', couleur: 7, emoji: '🧙',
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
    { id: 'contes-perrault', titre: 'Contes', auteur: 'Charles Perrault', annee: '1697', pays: 'France', age: 8, niveau: 'facile', heures: 2, genres: ['contes'], droits: 'public', couleur: 2, emoji: '🐈‍⬛',
      pitch: 'Cendrillon, le Chat botté, la Belle au bois dormant, Riquet à la houppe : les contes tels qu\'on les racontait à la cour de Louis XIV, chacun suivi de sa morale en vers.' },
    { id: 'belle-bete', titre: 'La Belle et la Bête', auteur: 'Jeanne-Marie Leprince de Beaumont', annee: '1756', pays: 'France', age: 8, niveau: 'facile', heures: 1, genres: ['contes'], droits: 'public', couleur: 7, emoji: '🌹',
      pitch: 'Pour sauver son père, Belle part vivre dans le château d\'une Bête. Elle apprend à voir au-delà des apparences. La version courte et célèbre de ce conte.' },
    { id: 'contes-aulnoy', titre: 'Contes de fées', auteur: 'Madame d\'Aulnoy', annee: '1697', pays: 'France', age: 10, niveau: 'intermediaire', heures: 4, genres: ['contes', 'imaginaire'], droits: 'public', couleur: 5, emoji: '🧚',
      pitch: 'C\'est elle qui a fait connaître l\'expression « contes de fées ». L\'Oiseau bleu, la Chatte blanche, la Biche au bois : des contes riches en métamorphoses et en palais enchantés.' }
  ]);

  add('mythes', [
    { id: 'odyssee', titre: 'L\'Odyssée', auteur: 'Homère', annee: 'VIIIe siècle av. J.-C.', date: -750, pays: 'Grèce', age: 11, niveau: 'intermediaire', heures: 8, genres: ['mythes', 'aventure', 'voyages'], droits: 'public', couleur: 1, emoji: '🌊',
      pitch: 'Après la guerre de Troie, Ulysse met dix ans à rentrer chez lui : sirènes, magicienne, géant à un œil, dieux capricieux. Le grand récit de voyage de la Grèce antique. Commence par une adaptation pour la jeunesse.' },
    { id: 'metamorphoses', titre: 'Les Métamorphoses', auteur: 'Ovide', annee: 'vers l\'an 8', date: 8, pays: 'Rome antique', age: 12, niveau: 'ambitieux', heures: 10, genres: ['mythes', 'poesie'], droits: 'public', couleur: 5, emoji: '🦋',
      pitch: 'Narcisse, Écho, Midas, Icare, Pygmalion : les mythes grecs et romains où des humains se changent en fleur, en arbre ou en étoile. La source de mille tableaux et de mille mots.' },
    { id: 'fables-esope', titre: 'Fables', auteur: 'Ésope', annee: 'VIe siècle av. J.-C.', date: -550, pays: 'Grèce', age: 8, niveau: 'facile', heures: 2, genres: ['contes', 'nature'], droits: 'public', couleur: 6, emoji: '🐢',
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
    { id: 'contes-grimm', titre: 'Contes', auteur: 'Jacob et Wilhelm Grimm', annee: '1812', pays: 'Allemagne', age: 8, niveau: 'facile', heures: 4, genres: ['contes'], droits: 'public', couleur: 3, emoji: '🌲',
      pitch: 'Hänsel et Gretel, Blanche-Neige, les Musiciens de Brême : deux frères savants ont recueilli les contes que l\'on racontait dans les villages d\'Allemagne.' },
    { id: 'contes-andersen', titre: 'Contes', auteur: 'Hans Christian Andersen', annee: '1835', pays: 'Danemark', age: 8, niveau: 'facile', heures: 4, genres: ['contes', 'poesie'], droits: 'public', couleur: 1, emoji: '🦢',
      pitch: 'Le vilain petit canard, la Reine des neiges, la Princesse au petit pois : les contes du grand conteur danois, poétiques et pleins de tendresse.' },
    { id: 'contes-russes', titre: 'Contes populaires russes', auteur: 'Alexandre Afanassiev', annee: '1855', pays: 'Russie', age: 9, niveau: 'facile', heures: 5, genres: ['contes', 'imaginaire'], droits: 'public', couleur: 2, emoji: '🪆',
      pitch: 'Baba Yaga et sa maison sur pattes de poule, l\'Oiseau de feu, Vassilissa la très belle : les contes recueillis dans toute la Russie au XIXe siècle.' },
    { id: 'contes-pouchkine', titre: 'Contes', auteur: 'Alexandre Pouchkine', annee: '1831', pays: 'Russie', age: 9, niveau: 'intermediaire', heures: 2, genres: ['contes', 'poesie'], droits: 'public', couleur: 6, emoji: '🐟',
      pitch: 'Le pêcheur et le petit poisson d\'or, le tsar Saltane, le coq d\'or : le plus grand poète russe a mis en vers les contes que lui racontait sa nourrice.' },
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
    { id: 'histoires-comme-ca', titre: 'Histoires comme ça', auteur: 'Rudyard Kipling', annee: '1902', pays: 'Angleterre', age: 8, niveau: 'facile', heures: 2, genres: ['contes', 'humour', 'nature'], droits: 'public', couleur: 6, emoji: '🐫',
      pitch: 'Pourquoi le chameau a-t-il une bosse ? Comment l\'éléphant a-t-il eu sa trompe ? Des contes farfelus, écrits pour être lus à voix haute à des enfants.' },
    { id: 'munchhausen', titre: 'Les Aventures du baron de Münchhausen', auteur: 'Rudolf Erich Raspe et Gottfried August Bürger', annee: '1785', pays: 'Allemagne', age: 10, niveau: 'facile', heures: 3, genres: ['humour', 'aventure', 'imaginaire'], droits: 'public', couleur: 4, emoji: '🐎',
      pitch: 'Le baron voyage sur un boulet de canon, se sort d\'un marais en se tirant par les cheveux et visite la Lune. Les plus énormes vantardises de la littérature, racontées avec le plus grand sérieux.' },
    { id: 'oiseau-bleu', titre: 'L\'Oiseau bleu', auteur: 'Maurice Maeterlinck', annee: '1908', pays: 'Belgique', age: 10, niveau: 'intermediaire', heures: 2, genres: ['theatre', 'imaginaire', 'contes'], droits: 'public', couleur: 1, emoji: '🐦',
      pitch: 'La veille de Noël, deux enfants partent chercher l\'oiseau bleu du bonheur, accompagnés du Chien, du Chat, du Pain et de la Lumière. Une pièce-conte de l\'écrivain belge, prix Nobel.' },
    { id: 'kachtanka', titre: 'Kachtanka', auteur: 'Anton Tchekhov', annee: '1887', pays: 'Russie', age: 9, niveau: 'facile', heures: 1, genres: ['nature', 'amitie'], droits: 'public', couleur: 5, emoji: '🐕',
      pitch: 'Une petite chienne perdue dans les rues enneigées est recueillie par un clown, qui lui apprend des tours avec un jars, un chat et un cochon. Une nouvelle pleine de tendresse.' },
    { id: 'contes-magyars', titre: 'Contes et légendes magyars', auteur: 'Elek Benedek', annee: '1894', pays: 'Hongrie', age: 9, niveau: 'facile', heures: 4, genres: ['contes', 'imaginaire'], droits: 'public', couleur: 2, emoji: '🐎',
      pitch: 'Le cheval à cinq pattes, l\'arbre qui monte jusqu\'au ciel, le petit berger plus malin que le roi : les contes du peuple hongrois, réunis par le grand conteur de la Hongrie.' },
    { id: 'plus-grande-fleur', titre: 'La Plus Grande Fleur du monde', auteur: 'José Saramago', annee: '2001', pays: 'Portugal', age: 7, niveau: 'facile', heures: 1, genres: ['contes', 'nature'], droits: 'protege', couleur: 3, emoji: '🌻',
      pitch: 'Un petit garçon part au-delà de son village et trouve une fleur qui se fane. Il va chercher de l\'eau, très loin. Un conte du prix Nobel portugais sur le courage des petits gestes.' }
  ]);

  add('monde', [
    { id: 'don-quichotte', titre: 'Don Quichotte', auteur: 'Miguel de Cervantès', annee: '1605', pays: 'Espagne', age: 13, niveau: 'ambitieux', heures: 20, genres: ['humour', 'aventure', 'voyages'], droits: 'public', couleur: 4, emoji: '🛡️',
      pitch: 'Un gentilhomme a lu tant de romans de chevalerie qu\'il part lui-même en chevalier, avec Sancho Panza pour écuyer. Il prend les moulins pour des géants. L\'un des premiers grands romans d\'Europe.' },
    { id: 'pinocchio', titre: 'Les Aventures de Pinocchio', auteur: 'Carlo Collodi', annee: '1883', pays: 'Italie', age: 9, niveau: 'facile', heures: 4, genres: ['imaginaire', 'aventure'], droits: 'public', couleur: 2, emoji: '🪵',
      pitch: 'Un pantin de bois taillé par le vieux Geppetto veut vivre sa vie et enchaîne les bêtises. Le roman italien d\'origine est plus riche et plus drôle que les dessins animés.' },
    { id: 'heidi', titre: 'Heidi', auteur: 'Johanna Spyri', annee: '1880', pays: 'Suisse', age: 9, niveau: 'facile', heures: 6, genres: ['nature', 'amitie'], droits: 'public', couleur: 3, emoji: '🏔️',
      pitch: 'Heidi part vivre chez son grand-père dans un chalet des Alpes suisses. Chèvres, alpages et amitié : un roman lumineux sur la montagne et la joie de vivre.' },
    { id: 'vent-saules', titre: 'Le Vent dans les saules', auteur: 'Kenneth Grahame', annee: '1908', pays: 'Écosse', age: 10, niveau: 'intermediaire', heures: 6, genres: ['nature', 'amitie', 'humour'], droits: 'public', couleur: 3, emoji: '🐸',
      pitch: 'La Taupe, le Rat d\'eau, le Blaireau et l\'incorrigible Crapaud vivent au bord d\'une rivière anglaise. Pique-niques, balades en barque et folies automobiles.' },
    { id: 'peter-pan', titre: 'Peter Pan', auteur: 'James Matthew Barrie', annee: '1911', pays: 'Écosse', age: 9, niveau: 'facile', heures: 4, genres: ['imaginaire', 'aventure'], droits: 'public', couleur: 7, emoji: '🧚',
      pitch: 'Un garçon qui refuse de grandir emmène Wendy et ses frères au Pays imaginaire, avec la fée Clochette, les enfants perdus et le capitaine Crochet.' },
    { id: 'chant-noel', titre: 'Un chant de Noël', auteur: 'Charles Dickens', annee: '1843', pays: 'Angleterre', age: 11, niveau: 'intermediaire', heures: 2, genres: ['imaginaire', 'amitie'], droits: 'public', couleur: 8, emoji: '🕯️',
      pitch: 'Le vieux Scrooge déteste Noël et la générosité. Trois esprits lui rendent visite pendant la nuit. Un conte de Noël sur le pouvoir de changer.' },
    { id: 'fantome-canterville', titre: 'Le Fantôme de Canterville', auteur: 'Oscar Wilde', annee: '1887', pays: 'Irlande', age: 11, niveau: 'facile', heures: 1, genres: ['humour', 'imaginaire'], droits: 'public', couleur: 6, emoji: '👻',
      pitch: 'Une famille américaine s\'installe dans un vieux château anglais hanté. Le fantôme fait de son mieux pour l\'effrayer… sans le moindre succès. Une nouvelle très drôle.' },
    { id: 'jardin-secret', titre: 'Le Jardin secret', auteur: 'Frances Hodgson Burnett', annee: '1911', pays: 'Angleterre', age: 10, niveau: 'intermediaire', heures: 6, genres: ['nature', 'amitie'], droits: 'public', couleur: 3, emoji: '🗝️',
      pitch: 'Mary, une fillette grognon, découvre dans un manoir du Yorkshire un jardin fermé à clé depuis dix ans. En le soignant, elle va elle-même s\'épanouir.' },
    { id: 'sherlock-holmes', titre: 'Les Aventures de Sherlock Holmes', auteur: 'Arthur Conan Doyle', annee: '1892', pays: 'Écosse', age: 12, niveau: 'intermediaire', heures: 6, genres: ['mystere'], droits: 'public', couleur: 8, emoji: '🔍',
      pitch: 'Douze enquêtes du plus célèbre détective, racontées par son ami le docteur Watson. Observer, déduire, surprendre : chaque nouvelle est un défi pour le lecteur.' },
    { id: 'mary-poppins', titre: 'Mary Poppins', auteur: 'Pamela Lyndon Travers', annee: '1934', pays: 'Angleterre', age: 9, niveau: 'facile', heures: 3, genres: ['imaginaire', 'humour'], droits: 'protege', couleur: 1, emoji: '☂️',
      pitch: 'Une nourrice arrive avec le vent d\'est, son parapluie et son sac sans fond. Avec elle, les enfants Banks prennent le thé au plafond et voyagent autour du monde.' },
    { id: 'narnia', titre: 'Le Lion, la Sorcière blanche et l\'Armoire magique', auteur: 'C. S. Lewis', annee: '1950', pays: 'Irlande du Nord', age: 9, niveau: 'facile', heures: 4, genres: ['imaginaire', 'aventure'], droits: 'protege', couleur: 5, emoji: '🦁',
      pitch: 'Quatre enfants passent à travers une armoire et découvrent Narnia, un pays sous la neige où les animaux parlent. Le premier voyage d\'une série célèbre.' },
    { id: 'harry-potter', titre: 'Harry Potter à l\'école des sorciers', auteur: 'J. K. Rowling', annee: '1997', pays: 'Angleterre', age: 9, niveau: 'facile', heures: 7, genres: ['imaginaire', 'amitie', 'aventure'], droits: 'protege', couleur: 7, emoji: '🦉',
      pitch: 'Le jour de ses onze ans, Harry apprend qu\'il est sorcier et part pour une école de magie cachée dans un château. Le début d\'une série qui a donné le goût de lire à des millions d\'enfants.' },
    { id: 'charlie-chocolaterie', titre: 'Charlie et la chocolaterie', auteur: 'Roald Dahl', annee: '1964', pays: 'Pays de Galles', age: 8, niveau: 'facile', heures: 3, genres: ['humour', 'imaginaire'], droits: 'protege', couleur: 4, emoji: '🍫',
      pitch: 'Cinq tickets d\'or ouvrent les portes de la mystérieuse chocolaterie de Willy Wonka. Rivières de chocolat, ascenseur de verre et enfants trop gâtés : drôle et inventif.' },
    { id: 'histoire-sans-fin', titre: 'L\'Histoire sans fin', auteur: 'Michael Ende', annee: '1979', pays: 'Allemagne', age: 11, niveau: 'intermediaire', heures: 10, genres: ['imaginaire', 'aventure'], droits: 'protege', couleur: 2, emoji: '📕',
      pitch: 'Bastien emprunte en cachette un livre étrange et plonge dans le Pays fantastique, qui a besoin de lui. Un roman sur le pouvoir de l\'imagination et de la lecture.' },
    { id: 'fifi-brindacier', titre: 'Fifi Brindacier', auteur: 'Astrid Lindgren', annee: '1945', pays: 'Suède', age: 8, niveau: 'facile', heures: 3, genres: ['humour', 'amitie'], droits: 'protege', couleur: 2, emoji: '🐴',
      pitch: 'Fifi vit seule avec un cheval et un singe, soulève son cheval à bout de bras et ne va pas à l\'école. La petite fille la plus forte du monde, et la plus libre.' },
    { id: 'moumines', titre: 'La Famille Moumine', auteur: 'Tove Jansson', annee: '1948', pays: 'Finlande', age: 8, niveau: 'facile', heures: 3, genres: ['imaginaire', 'nature', 'amitie'], droits: 'protege', couleur: 5, emoji: '🌼',
      pitch: 'Dans leur vallée, Moumine et ses amis trouvent un chapeau magique qui transforme tout ce qu\'on y met. Douceur, fantaisie et aventures au fil des saisons.' },
    { id: 'magicien-oz', titre: 'Le Magicien d\'Oz', auteur: 'L. Frank Baum', annee: '1900', pays: 'États-Unis', age: 8, niveau: 'facile', heures: 3, genres: ['imaginaire', 'amitie', 'voyages'], droits: 'public', couleur: 3, emoji: '👠',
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
    { id: 'histoires-telephone', titre: 'Histoires au téléphone', auteur: 'Gianni Rodari', annee: '1962', pays: 'Italie', age: 7, niveau: 'facile', heures: 2, genres: ['contes', 'humour', 'imaginaire'], droits: 'protege', couleur: 6, emoji: '☎️',
      pitch: 'Un papa toujours en voyage raconte chaque soir une histoire à sa fille par téléphone, et il doit faire court car l\'appel coûte cher. Des contes minuscules, drôles et pleins d\'invention.' },
    { id: 'grand-mere', titre: 'Grand-mère', auteur: 'Božena Němcová', annee: '1855', pays: 'Tchéquie', age: 11, niveau: 'intermediaire', heures: 6, genres: ['nature', 'contes'], droits: 'public', couleur: 5, emoji: '👵',
      pitch: 'Une grand-mère vient vivre avec ses petits-enfants dans une vallée de Bohême. Fêtes, saisons, légendes et sagesse paysanne : le livre le plus aimé de la littérature tchèque.' },
    { id: 'souvenirs-creanga', titre: 'Souvenirs d\'enfance', auteur: 'Ion Creangă', annee: '1881', pays: 'Roumanie', age: 11, niveau: 'intermediaire', heures: 3, genres: ['humour', 'nature'], droits: 'public', couleur: 4, emoji: '🍒',
      pitch: 'Le petit Nică grandit dans un village de Moldavie : cerises chapardées, bains dans la rivière, école buissonnière. Des souvenirs savoureux, racontés avec l\'humour des conteurs de village.' },
    { id: 'roi-concombres', titre: 'Le Roi des concombres', auteur: 'Christine Nöstlinger', annee: '1972', pays: 'Autriche', age: 10, niveau: 'facile', heures: 3, genres: ['humour', 'imaginaire'], droits: 'protege', couleur: 3, emoji: '🥒',
      pitch: 'Un matin, un drôle de roi en forme de concombre s\'installe dans une famille viennoise et exige d\'être servi. Une comédie familiale pleine de fantaisie.' },
    { id: 'garcons-rue-paul', titre: 'Les Garçons de la rue Paul', auteur: 'Ferenc Molnár', annee: '1906', pays: 'Hongrie', age: 11, niveau: 'intermediaire', heures: 4, genres: ['amitie', 'aventure'], droits: 'public', couleur: 8, emoji: '🪵',
      pitch: 'À Budapest, une bande de garçons défend son terrain de jeu, un chantier de bois, contre la bande rivale du jardin botanique. Le grand roman de l\'amitié et du courage en Hongrie. Attention : la fin est émouvante.' },
    { id: 'fille-de-la-mer', titre: 'La Petite Fille de la mer', auteur: 'Sophia de Mello Breyner Andresen', annee: '1958', pays: 'Portugal', age: 8, niveau: 'facile', heures: 1, genres: ['contes', 'nature', 'amitie'], droits: 'protege', couleur: 1, emoji: '🐚',
      pitch: 'Un garçon qui vit au bord de l\'océan rencontre une toute petite fille qui vit dans la mer avec un poulpe, un crabe et un poisson. Un conte poétique de la grande poétesse portugaise.' },
    { id: 'academie-kleks', titre: 'L\'Académie de M. Kleks', auteur: 'Jan Brzechwa', annee: '1946', pays: 'Pologne', age: 9, niveau: 'facile', heures: 4, genres: ['imaginaire', 'humour'], droits: 'protege', couleur: 7, emoji: '🖋️',
      pitch: 'Dans l\'académie du fantasque M. Kleks, au cœur d\'un parc enchanté, les leçons ne ressemblent à aucune autre. Un classique de la jeunesse polonaise, plein de fantaisie.' }
  ]);

  // Grands lecteurs (15 ans, 18 ans et plus), mêmes critères : qualité reconnue, contenu positif
  add('francais', [
    { id: 'gargantua', titre: 'Gargantua', auteur: 'François Rabelais', annee: '1534', pays: 'France', age: 16, niveau: 'ambitieux', heures: 6, genres: ['humour', 'imaginaire'], droits: 'public', couleur: 4, emoji: '🍷',
      pitch: 'La naissance, l\'éducation et les exploits d\'un géant joyeux, jusqu\'à l\'abbaye de Thélème où la devise est « Fais ce que voudras ». Le grand rire de la Renaissance, à lire en français modernisé.' },
    { id: 'amours-ronsard', titre: 'Odes et Amours', auteur: 'Pierre de Ronsard', annee: '1550', pays: 'France', age: 15, niveau: 'intermediaire', heures: 2, genres: ['poesie'], droits: 'public', couleur: 6, emoji: '🌹',
      pitch: '« Mignonne, allons voir si la rose… » Les odes et les sonnets du prince des poètes de la Renaissance : la beauté des roses, du printemps et du temps qu\'il faut cueillir.' },
    { id: 'essais-montaigne', titre: 'Essais', auteur: 'Michel de Montaigne', annee: '1580', pays: 'France', age: 18, niveau: 'ambitieux', heures: 30, genres: ['sciences'], droits: 'public', couleur: 5, emoji: '🧭',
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
    { id: 'chez-swann', titre: 'Du côté de chez Swann', auteur: 'Marcel Proust', annee: '1913', pays: 'France', age: 18, niveau: 'ambitieux', heures: 20, genres: ['poesie'], droits: 'public', couleur: 7, emoji: '☕',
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
      pitch: 'Thoreau construit une cabane au bord d\'un lac et y vit deux ans, simplement. Il observe les saisons, les animaux et se demande ce qui rend une vie riche.' },
    { id: 'oblomov', titre: 'Oblomov', auteur: 'Ivan Gontcharov', annee: '1859', pays: 'Russie', age: 16, niveau: 'ambitieux', heures: 14, genres: ['humour'], droits: 'public', couleur: 8, emoji: '🛋️',
      pitch: 'Oblomov, aristocrate rêveur de Saint-Pétersbourg, passe ses journées en robe de chambre sur son divan. Son ami Stolz veut le remettre en mouvement. Un roman drôle et tendre sur la paresse.' },
    { id: 'voyage-ane', titre: 'Voyage avec un âne dans les Cévennes', auteur: 'Robert Louis Stevenson', annee: '1879', pays: 'Écosse', age: 14, niveau: 'intermediaire', heures: 3, genres: ['voyages', 'nature', 'humour'], droits: 'public', couleur: 5, emoji: '🫏',
      pitch: 'L\'auteur de L\'Île au trésor traverse les Cévennes à pied avec Modestine, une ânesse têtue. Douze jours de marche, de nuits à la belle étoile et de rencontres.' },
    { id: 'trois-hommes-bateau', titre: 'Trois hommes dans un bateau', auteur: 'Jerome K. Jerome', annee: '1889', pays: 'Angleterre', age: 14, niveau: 'intermediaire', heures: 5, genres: ['humour', 'voyages'], droits: 'public', couleur: 2, emoji: '🛶',
      pitch: 'Trois amis un peu hypocondriaques et leur chien Montmorency partent en barque sur la Tamise pour se reposer. Rien ne se passe comme prévu. L\'un des livres les plus drôles de la littérature anglaise.' },
    { id: 'importance-constant', titre: 'De l\'importance d\'être constant', auteur: 'Oscar Wilde', annee: '1895', pays: 'Irlande', age: 15, niveau: 'intermediaire', heures: 2, genres: ['theatre', 'humour'], droits: 'public', couleur: 7, emoji: '🫖',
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
      pitch: 'À douze ans, Côme refuse un plat d\'escargots, grimpe dans un arbre et décide de ne plus jamais redescendre. Il va vivre toute sa vie dans les arbres, et rien ne lui échappe.' },
    { id: 'tao-te-king', titre: 'Le Livre de la Voie et de la Vertu (Tao-tö-king)', auteur: 'Lao-tseu', annee: 'Antiquité', date: -400, pays: 'Chine', age: 18, niveau: 'ambitieux', heures: 2, genres: ['poesie', 'nature'], droits: 'public', couleur: 8, emoji: '☯️',
      pitch: 'Quatre-vingt-un courts chapitres sur la Voie : l\'eau qui l\'emporte par sa douceur, le vide qui rend le vase utile. L\'un des livres les plus traduits au monde, à lire lentement.' },
    { id: 'marc-aurele', titre: 'Pensées pour moi-même', auteur: 'Marc Aurèle', annee: 'IIe siècle', date: 170, pays: 'Rome antique', age: 18, niveau: 'ambitieux', heures: 4, genres: ['sciences'], droits: 'public', couleur: 6, emoji: '🏺',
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
  const SANS_IMAGE = ['botchan', 'charlie-chocolaterie', 'contes-irlande', 'memoires-ane', 'importance-constant',
    'livre-the', 'histoires-naturelles', 'mariage-figaro', 'contes-grimm'];
  window.LETTRES_LIVRES.forEach(function (b) {
    if (!b.img && SANS_IMAGE.indexOf(b.id) < 0) b.img = 'img/livres/' + b.id;
  });
})();
