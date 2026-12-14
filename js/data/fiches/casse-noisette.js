/** Fiche complète : Casse-Noisette et le Roi des souris (E. T. A. Hoffmann). */
LettresBank.fiche('casse-noisette', {
  auteur: [
    'Ernst Theodor Amadeus Hoffmann naît en 1776 à Königsberg, en Prusse. Il est juge, mais aussi musicien, chef d\'orchestre, compositeur et dessinateur. Par admiration pour Mozart, il a remplacé l\'un de ses prénoms, Wilhelm, par Amadeus.',
    'À Berlin, Hoffmann est l\'ami de Julius Eduard Hitzig, dont il connaît bien les enfants. Il écrit ce conte en pensant à eux : les deux héros, Marie et Fritz, portent d\'ailleurs les prénoms de deux enfants de son ami.',
    'Le conte paraît en 1816 dans un recueil de contes pour enfants écrit avec deux autres auteurs. Certains adultes le trouvent trop compliqué pour les jeunes lecteurs. Hoffmann le reprend plus tard dans un autre livre, où des amis discutent justement de cette question.',
    'En 1844, Alexandre Dumas en écrit une version française plus simple. C\'est elle qui inspire, bien plus tard, le célèbre ballet de Tchaïkovski. Mais le conte d\'Hoffmann est plus étrange et plus riche que le spectacle.'
  ],
  avant: {
    resume: 'C\'est le soir de Noël chez le docteur Stahlbaum. Marie et son frère Fritz attendent les cadeaux devant la porte du salon. Au milieu des jouets, Marie remarque un petit bonhomme de bois, un casse-noisette. Elle s\'attache tout de suite à lui. La nuit venue, d\'étranges choses se passent dans l\'armoire à jouets.',
    conseils: [
      'Ce n\'est pas le ballet : oublie ce que tu en sais et découvre le conte tel qu\'Hoffmann l\'a écrit.',
      'Choisis une traduction complète du conte d\'Hoffmann, et non l\'adaptation d\'Alexandre Dumas, plus courte et plus sage.',
      'Hoffmann aime les noms compliqués et les descriptions pleines de détails. Lis lentement, comme on regarde une vitrine de Noël.',
      'Le récit hésite sans cesse entre rêve et réalité. Garde les deux idées en tête, et ne décide pas trop vite.'
    ],
    personnages: [
      { nom: 'Marie Stahlbaum', alias: 'la petite fille de la maison', role: 'Douce, rêveuse et très attentive. Elle prend aussitôt sous sa protection le petit casse-noisette.', emoji: '👧' },
      { nom: 'Fritz', alias: 'le frère de Marie', role: 'Un garçon vif et bruyant, qui adore ses soldats et ses hussards.', emoji: '🪖' },
      { nom: 'Le parrain Drosselmeier', alias: 'le conseiller Drosselmeier, parrain des enfants', role: 'Un homme étrange et très habile, qui fabrique des horloges et des jouets mécaniques.', emoji: '🕰️' },
      { nom: 'Casse-Noisette', alias: 'un petit bonhomme de bois qui casse les noix', role: 'Un jouet un peu raide, à l\'air bon et gentil. Marie le trouve aussitôt très attachant.', emoji: '🥜' },
      { nom: 'Le Roi des souris', alias: 'le chef du peuple des souris', role: 'Le chef des souris qui vivent sous le plancher. Il ne se montre que la nuit.', emoji: '🐭' }
    ],
    glossaire: [
      { mot: 'casse-noisette', def: 'outil ou figurine dont la mâchoire sert à briser la coquille des noix' },
      { mot: 'hussard', def: 'soldat d\'autrefois qui combattait à cheval, avec un uniforme très coloré' },
      { mot: 'parrain', def: 'homme choisi à la naissance d\'un enfant pour veiller sur lui toute sa vie' },
      { mot: 'massepain', def: 'pâte sucrée aux amandes dont on fait des friandises et des petites figurines' },
      { mot: 'automate', def: 'machine qui imite tout seule les mouvements d\'un être vivant' }
    ]
  },
  pendant: [
    { partie: 'Le soir de Noël', reperes: 'Les premiers chapitres : l\'attente, les cadeaux, le jouet merveilleux du parrain. Observe ce que chaque enfant préfère, et comment Marie regarde Casse-Noisette.' },
    { partie: 'Minuit dans le salon', reperes: 'Quand la maison dort, l\'armoire à jouets s\'anime. Hoffmann décrit tout à travers les yeux de Marie. Demande-toi ce que les adultes en pensent, le lendemain.' },
    { partie: 'Le conte de la noix dure', reperes: 'Le parrain raconte une histoire en plusieurs soirées : une princesse, un roi, une noix très dure. C\'est un conte dans le conte. Écoute-le comme Marie et Fritz, assis près de leur parrain.' },
    { partie: 'Les derniers chapitres', reperes: 'Hoffmann multiplie les couleurs, les parfums et les noms amusants. Lis-les sans te presser, et laisse-toi surprendre.' }
  ],
  apres: {
    questions: [
      'Ce que vit Marie, est-ce un rêve ou est-ce vrai ? Quels indices t\'aident à te faire une idée ?',
      'Marie croit à ce qu\'elle voit, même quand les adultes ne la croient pas. Que ferais-tu à sa place ?',
      'Si tes jouets s\'animaient une nuit, lequel prendrait la tête de la troupe ? Pourquoi ?'
    ],
    aime: [
      { id: 'coeur-froid', pourquoi: 'Un autre conte romantique allemand, où un monde magique se cache derrière la vie de tous les jours.' },
      { id: 'narnia', pourquoi: 'Des enfants passent par une armoire dans un royaume enneigé, plein de créatures magiques.' }
    ],
    pasaime: [
      { id: 'pinocchio', pourquoi: 'Trop étrange ? Un autre personnage de bois, dans une histoire plus simple et pleine d\'humour.' },
      { id: 'mary-poppins', pourquoi: 'Trop de descriptions ? Une nounou magique, et des aventures courtes et légères, chapitre après chapitre.' }
    ]
  },
  quiz: [
    { q: 'Qu\'arrive-t-il à Casse-Noisette quand on lui fait casser des noix trop dures ?', choix: ['il perd des dents', 'il perd un bras', 'sa tête se décolle', 'son manteau se déchire'], ok: 0 },
    { q: 'Comment s\'appelle le parrain des enfants ?', choix: ['Drosselmeier', 'Stahlbaum', 'Hitzig', 'Pirlipat'], ok: 0 },
    { q: 'Quel jouet mécanique le parrain Drosselmeier offre-t-il aux enfants ?', choix: ['un château', 'un moulin à eau', 'un bateau à voiles', 'un cirque de bois'], ok: 0 }
  ],
  carte: { nom: 'E. T. A. Hoffmann', dates: '1776-1822', fait: 'Juge, compositeur et dessinateur, il a changé son prénom Wilhelm en Amadeus par amour pour la musique de Mozart.' }
});
