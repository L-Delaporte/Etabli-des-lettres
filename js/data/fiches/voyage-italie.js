/** Fiche complète : Voyage en Italie (Johann Wolfgang von Goethe). */
LettresBank.fiche('voyage-italie', {
  auteur: [
    'Johann Wolfgang von Goethe naît en 1749 à Francfort. Dans la maison familiale, son père avait accroché des gravures de Rome, souvenirs de son propre voyage en Italie. L\'enfant rêve de voir un jour ces monuments en vrai.',
    'À vingt-cinq ans, Goethe devient célèbre dans toute l\'Europe avec un roman, Les Souffrances du jeune Werther. Il s\'installe ensuite à Weimar, où le duc lui confie de lourdes charges de ministre. Au bout de dix ans, il est épuisé et n\'a presque plus de temps pour écrire.',
    'En septembre 1786, il quitte la ville d\'eaux de Carlsbad au petit matin, sans prévenir presque personne. Il voyage sous un faux nom, celui d\'un peintre nommé Möller. Il restera en Italie près de deux ans, jusqu\'au printemps 1788.',
    'Le livre n\'est pas écrit sur le moment. Trente ans plus tard, Goethe reprend ses lettres et son journal de voyage, les corrige et les publie en 1816 et 1817. Une dernière partie, sur son second séjour à Rome, paraît en 1829.'
  ],
  avant: {
    resume: 'Automne 1786. Un voyageur pressé franchit les Alpes en diligence. Personne ne doit savoir qui il est. Devant lui : les lacs, les vignes, les villes de marbre et, au bout de la route, Rome, la ville dont il rêve depuis l\'enfance.',
    conseils: [
      'C\'est un journal, pas un roman : tu peux le lire par étapes, ville après ville, et sauter une escale si elle t\'intéresse moins.',
      'Garde une carte de l\'Italie à côté de toi, et suis le trajet de Goethe du col du Brenner jusqu\'en Sicile.',
      'Cherche des images des lieux et des œuvres qu\'il décrit : temples, statues, tableaux. Le livre prend vie quand on voit ce qu\'il voit.',
      'Goethe parle beaucoup de pierres, de plantes et de nuages. Ces pages montrent un écrivain qui est aussi un vrai curieux de sciences.'
    ],
    personnages: [
      { nom: 'Goethe', alias: 'il dit « je » et se fait appeler Möller', role: 'Un écrivain célèbre qui voyage incognito pour tout regarder avec des yeux neufs.', emoji: '🧳' },
      { nom: 'Tischbein', alias: 'un peintre allemand installé à Rome', role: 'Il accueille Goethe, lui sert de guide et fait de lui un portrait devenu célèbre.', emoji: '🎨' },
      { nom: 'Angelika Kauffmann', alias: 'une peintre suisse vivant à Rome', role: 'Une artiste très admirée de son temps, que Goethe aime aller voir pour parler d\'art.', emoji: '🖌️' },
      { nom: 'Karl Philipp Moritz', alias: 'un écrivain allemand', role: 'Un compatriote rencontré à Rome, avec qui Goethe partage de longues discussions.', emoji: '📜' },
      { nom: 'Kniep', alias: 'le dessinateur du voyage en Sicile', role: 'Un jeune artiste qui accompagne Goethe et dessine les paysages qu\'ils découvrent.', emoji: '✏️' }
    ],
    glossaire: [
      { mot: 'incognito', def: 'en cachant sa véritable identité' },
      { mot: 'Grand Tour', def: 'long voyage à travers l\'Europe, surtout en Italie, que faisaient les jeunes gens riches pour compléter leur éducation' },
      { mot: 'Antiquité', def: 'époque très ancienne des Grecs et des Romains, dont on admire les ruines' },
      { mot: 'diligence', def: 'grande voiture tirée par des chevaux, qui transportait des voyageurs' },
      { mot: 'botanique', def: 'science qui étudie les plantes' }
    ]
  },
  pendant: [
    { partie: 'Des Alpes à Venise', reperes: 'Le col du Brenner, le lac de Garde, Vérone, Vicence, Venise. Goethe découvre le Sud avec émerveillement. Note ce qui le surprend le plus : la lumière, les gens, les bâtiments ?' },
    { partie: 'Premier séjour à Rome', reperes: 'Goethe arrive enfin dans la ville de ses rêves. Il visite, dessine, se fait des amis artistes. Observe comment il change de regard sur l\'art au fil des semaines.' },
    { partie: 'Naples et la Sicile', reperes: 'Le Vésuve, les ruines de Pompéi, puis la traversée vers Palerme. Le ton devient plus aventureux : volcans, temples grecs, routes de campagne. Suis l\'itinéraire sur une carte.' },
    { partie: 'Second séjour à Rome', reperes: 'Goethe s\'installe à Rome pour de longs mois. Moins de visites, plus de travail : il écrit, dessine, observe le carnaval. Qu\'est-ce que ce voyage lui a appris ?' }
  ],
  apres: {
    questions: [
      'Goethe part sans prévenir, sous un faux nom. Pourquoi a-t-on parfois besoin de partir pour se retrouver ?',
      'Quelle étape de son voyage aurais-tu le plus aimé partager avec lui ?',
      'Si tu tenais le journal d\'un grand voyage, que choisirais-tu de raconter : les lieux, les gens, ou ce que tu ressens ?'
    ],
    aime: [
      { id: 'memoires-hadrien', pourquoi: 'Un empereur romain raconte sa vie et ses voyages : une autre façon d\'entrer dans le monde antique.' },
      { id: 'sente-etroite', pourquoi: 'Un autre grand journal de voyage, au Japon : un poète marche et note ce qu\'il voit en prose et en haïkus.' }
    ],
    pasaime: [
      { id: 'voyage-ane', pourquoi: 'Trop de musées ? Un voyage à pied dans les Cévennes, plein d\'humour, avec une ânesse têtue.' },
      { id: 'baron-perche', pourquoi: 'Envie d\'une histoire ? Un roman italien plein de fantaisie, où un garçon décide de vivre dans les arbres.' }
    ]
  },
  quiz: [
    { q: 'Sous quel nom Goethe voyage-t-il en Italie ?', choix: ['Möller', 'Werther', 'Tischbein', 'Faust'], ok: 0 },
    { q: 'Quel volcan Goethe gravit-il près de Naples ?', choix: ['le Vésuve', 'le Stromboli', 'le mont Blanc', 'le Puy de Dôme'], ok: 0 },
    { q: 'Quelle grande île Goethe visite-t-il au cours de son voyage ?', choix: ['la Sicile', 'la Corse', 'la Crète', 'Malte'], ok: 0 }
  ],
  carte: { nom: 'Johann Wolfgang von Goethe', dates: '1749-1832', fait: 'L\'auteur de Faust était aussi un savant : il a étudié les plantes, les os du corps humain et les couleurs.' }
});
