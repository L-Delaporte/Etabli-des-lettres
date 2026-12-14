/** Fiche complète : Mémoires d'Hadrien (Marguerite Yourcenar). */
LettresBank.fiche('memoires-hadrien', {
  auteur: [
    'Marguerite Yourcenar naît à Bruxelles en 1903. Elle grandit surtout en France, auprès de son père, qui lui apprend très tôt le latin et le grec. Son nom de plume est presque l\'anagramme de son vrai nom de famille, Crayencour.',
    'Elle a l\'idée de ce livre dans sa jeunesse, après avoir visité la villa d\'Hadrien, près de Rome. Elle écrit plusieurs débuts, puis les abandonne pendant de longues années.',
    'Installée aux États-Unis à partir de 1939, elle retrouve à la fin des années 1940 quelques pages d\'un ancien brouillon, dans des papiers envoyés d\'Europe. Elle se remet au travail avec passion, lit toutes les sources anciennes, et le livre paraît en 1951.',
    'Le succès est immense, en France puis dans le monde entier. En 1980, Marguerite Yourcenar devient la première femme élue à l\'Académie française.'
  ],
  avant: {
    resume: 'Rome, au IIe siècle. L\'empereur Hadrien, devenu vieux, écrit une longue lettre au jeune Marc Aurèle. Il veut lui transmettre ce que la vie lui a appris : sa jeunesse, ses voyages à travers l\'Empire, sa manière de gouverner, son amour de la Grèce et des arts.',
    conseils: [
      'Le livre est écrit comme une lettre : c\'est Hadrien qui parle, du début à la fin. Imagine que tu es Marc Aurèle et qu\'il s\'adresse à toi.',
      'Les phrases sont denses et belles. Lis lentement, quelques pages à la fois, et reviens en arrière si besoin.',
      'Garde une carte de l\'Empire romain à côté de toi : Hadrien a parcouru presque toutes ses provinces.',
      'À la fin du livre, Yourcenar a ajouté des notes sur son travail. Lis-les après le récit : elles racontent comment le livre est né.'
    ],
    personnages: [
      { nom: 'Hadrien', alias: 'l\'empereur, qui dit « je »', role: 'Un empereur romain voyageur, bâtisseur et lettré, qui regarde sa vie avec lucidité.', emoji: '🏛️' },
      { nom: 'Marc Aurèle', alias: 'le jeune destinataire de la lettre', role: 'Un adolescent sérieux et studieux, à qui Hadrien veut transmettre ce qu\'il sait.', emoji: '📜' },
      { nom: 'Trajan', alias: 'l\'empereur précédent', role: 'Un grand chef de guerre, qui a veillé sur la jeunesse d\'Hadrien.', emoji: '⚔️' },
      { nom: 'Plotine', alias: 'l\'épouse de Trajan', role: 'Une femme cultivée et sage, qui comprend et soutient le jeune Hadrien.', emoji: '🌿' },
      { nom: 'Hermogène', alias: 'le médecin de l\'empereur', role: 'Un médecin grec qui veille sur la santé d\'Hadrien dans ses vieux jours.', emoji: '⚕️' }
    ],
    glossaire: [
      { mot: 'mémoires', def: 'récit dans lequel une personne raconte sa propre vie et son époque' },
      { mot: 'province', def: 'territoire conquis par Rome et gouverné par un représentant de l\'empereur' },
      { mot: 'légion', def: 'grande unité de l\'armée romaine, formée de plusieurs milliers de soldats' },
      { mot: 'Sénat', def: 'assemblée de grands personnages de Rome, qui conseille l\'empereur' },
      { mot: 'philhellène', def: 'personne qui admire et aime la Grèce, sa langue et sa culture' }
    ]
  },
  pendant: [
    { partie: 'Le vieil empereur', reperes: 'Hadrien se présente et explique pourquoi il écrit. Observe le ton : calme, sincère, plein de recul. Que veut-il transmettre en priorité ?' },
    { partie: 'Les années de jeunesse', reperes: 'Ses études, son goût pour la Grèce, ses premières missions dans l\'armée et l\'administration. Note les qualités qu\'il se découvre peu à peu.' },
    { partie: 'Gouverner en paix', reperes: 'Hadrien devient empereur et choisit de consolider l\'Empire plutôt que de l\'agrandir. Suis ses voyages sur une carte, de la Bretagne romaine (l\'actuelle Grande-Bretagne) jusqu\'à l\'Orient.' },
    { partie: 'Bâtir et voyager', reperes: 'Villes, temples, bibliothèques : Hadrien bâtit partout. Il séjourne en Grèce et en Orient. Repère les monuments qui existent encore aujourd\'hui.' },
    { partie: 'Transmettre', reperes: 'Les dernières pages parlent de patience et de transmission. Demande-toi ce qu\'un dirigeant doit laisser à ceux qui viennent après lui.' }
  ],
  apres: {
    questions: [
      'Hadrien préfère la paix et la construction aux conquêtes. Qu\'est-ce qui fait, selon toi, un bon dirigeant ?',
      'Si tu écrivais une lettre à un plus jeune que toi pour lui transmettre ce que tu as appris, que lui dirais-tu ?',
      'Yourcenar fait parler un homme mort il y a près de deux mille ans. A-t-elle réussi à te le rendre proche ?'
    ],
    aime: [
      { id: 'marc-aurele', pourquoi: 'Les pensées du jeune homme à qui Hadrien écrit, devenu empereur à son tour : une rencontre émouvante.' },
      { id: 'voyage-italie', pourquoi: 'Goethe découvre Rome et ses ruines antiques, avec le même amour des arts et de la beauté.' }
    ],
    pasaime: [
      { id: 'zadig', pourquoi: 'Trop dense ? Un conte court et vif, en Orient, où un jeune sage affronte les caprices du pouvoir.' },
      { id: 'odyssee', pourquoi: 'Envie d\'aventure plutôt que de réflexion ? Le grand voyage d\'Ulysse en Méditerranée.' }
    ]
  },
  quiz: [
    { q: 'Par quel événement du jour Hadrien commence-t-il sa lettre ?', choix: ['une visite chez son médecin', 'une séance au Sénat', 'une fête donnée à Athènes', 'le départ d\'une légion'], ok: 0 },
    { q: 'Où Hadrien fait-il bâtir sa grande villa, non loin de Rome ?', choix: ['à Tibur', 'à Ostie', 'à Capri', 'à Naples'], ok: 0 },
    { q: 'Quel empereur règne avant Hadrien ?', choix: ['Trajan', 'Auguste', 'Néron', 'Vespasien'], ok: 0 }
  ],
  carte: { nom: 'Marguerite Yourcenar', dates: '1903-1987', fait: 'En 1980, elle est devenue la première femme élue à l\'Académie française.' }
});
