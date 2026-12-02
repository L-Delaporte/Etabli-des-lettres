/** Fiche complète : Ma famille et autres animaux (Gerald Durrell). */
LettresBank.fiche('famille-animaux', {
  auteur: [
    'Gerald Durrell naît en Inde en 1925. Il grandit ensuite en Angleterre avec sa mère, ses deux frères et sa sœur. En 1935, lassés de la pluie anglaise, les Durrell partent s\'installer sur l\'île grecque de Corfou.',
    'Gerry a dix ans. À Corfou, il passe ses journées dehors, à observer les insectes, les lézards et les oiseaux. C\'est là que naît sa passion pour les animaux, qui ne le quittera plus.',
    'Adulte, il part chercher des animaux pour les zoos, puis fonde son propre zoo sur l\'île de Jersey, en 1959, pour protéger les espèces menacées. Il écrit des livres drôles pour financer ses expéditions. Celui-ci, paru en 1956, connaît un immense succès.',
    'Dans sa préface, Durrell avoue qu\'il voulait écrire un livre sur les animaux de Corfou. Mais il a eu le tort de présenter sa famille dès les premières pages… et elle a pris toute la place !'
  ],
  avant: {
    resume: 'Angleterre, années 1930. Il pleut sans arrêt et chacun, dans la famille Durrell, a un rhume ou une plainte. Larry, le frère aîné, propose de tout quitter pour une île grecque : Corfou. La mère accepte. Pour le jeune Gerry, fou d\'animaux, une nouvelle vie commence.',
    conseils: [
      'Chaque chapitre ou presque raconte une scène complète : tu peux lire le livre par petits morceaux.',
      'Les descriptions d\'insectes et de paysages sont longues mais très précises. Savoure-les, ou survole-les si tu as hâte de retrouver la famille.',
      'Garde une encyclopédie à portée de main pour voir à quoi ressemblent les animaux dont parle Gerry.',
      'Les disputes de la famille sont très drôles à lire à voix haute.'
    ],
    personnages: [
      { nom: 'Gerry', alias: 'le plus jeune, c\'est lui qui raconte', role: 'Dix ans, passionné par toutes les bêtes, des plus petites aux plus étranges. Il en rapporte sans cesse à la maison.', emoji: '🦎' },
      { nom: 'La mère', alias: 'Mère, la maîtresse de maison', role: 'Douce et patiente, elle aime cuisiner et essaie de garder la paix dans sa famille agitée.', emoji: '👩‍🍳' },
      { nom: 'Larry', alias: 'le frère aîné, écrivain', role: 'Il a un avis sur tout et distribue ses conseils à tout le monde.', emoji: '✒️' },
      { nom: 'Margo', alias: 'la sœur', role: 'Romantique et enthousiaste, elle se passionne vite pour de nouvelles idées.', emoji: '🌸' },
      { nom: 'Roger', alias: 'le chien de Gerry', role: 'Fidèle compagnon de toutes les explorations de Gerry dans les collines.', emoji: '🐕' },
      { nom: 'Spiro', alias: 'le chauffeur de taxi', role: 'Un habitant de Corfou au grand cœur, qui parle anglais et prend aussitôt la famille sous son aile.', emoji: '🚕' }
    ],
    glossaire: [
      { mot: 'naturaliste', def: 'savant qui étudie les animaux et les plantes' },
      { mot: 'excentrique', def: 'qui se conduit d\'une manière originale, loin des habitudes des autres' },
      { mot: 'mer Ionienne', def: 'partie de la Méditerranée située entre la Grèce et le sud de l\'Italie' },
      { mot: 'villa', def: 'grande maison entourée d\'un jardin' }
    ]
  },
  pendant: [
    { partie: 'La villa rose', reperes: 'L\'arrivée à Corfou et l\'installation. Gerry explore le jardin et les collines avec Roger. Note les animaux qu\'il observe : tu peux en dresser la liste, comme un vrai naturaliste.' },
    { partie: 'La villa jaune', reperes: 'La famille change de maison. Observe les rencontres de Gerry et tout ce qu\'il apprend hors de l\'école, au contact de la nature et des habitants de l\'île.' },
    { partie: 'La villa blanche', reperes: 'Une nouvelle maison, de nouvelles découvertes. Remarque comment Gerry raconte les catastrophes de sa famille avec humour, sans jamais se moquer méchamment.' }
  ],
  apres: {
    questions: [
      'Gerry apprend surtout dehors, en observant. Quelle place donnerais-tu à la nature dans l\'école ?',
      'Quel membre de la famille Durrell préfères-tu, et pourquoi ?',
      'Pourrais-tu raconter ta propre famille avec autant d\'humour ? Quelle scène choisirais-tu ?'
    ],
    aime: [
      { id: 'gloire-pere', pourquoi: 'Une enfance ensoleillée en Provence, une famille aimante et les collines à explorer.' },
      { id: 'histoires-naturelles', pourquoi: 'Si tu as aimé les portraits d\'animaux : de courts textes drôles et précis sur les bêtes de la campagne.' }
    ],
    pasaime: [
      { id: 'enleve', pourquoi: 'Pas assez d\'action ? Une fuite à travers les montagnes d\'Écosse, pleine de rebondissements.' },
      { id: 'homme-arbres', pourquoi: 'Trop touffu ? Un récit très court et lumineux sur la nature : un berger qui plante des arbres sur des terres désertes de Haute-Provence.' }
    ]
  },
  quiz: [
    { q: 'Sur quelle île la famille Durrell s\'installe-t-elle ?', choix: ['Corfou', 'la Crète', 'Chypre', 'Malte'], ok: 0 },
    { q: 'Comment s\'appelle le chien de Gerry ?', choix: ['Roger', 'Médor', 'Rex', 'Toby'], ok: 0 },
    { q: 'Que fait Larry, le frère aîné ?', choix: ['il écrit', 'il soigne les malades', 'il navigue', 'il peint'], ok: 0 }
  ],
  carte: { nom: 'Gerald Durrell', dates: '1925-1995', fait: 'Il a fondé en 1959 un zoo sur l\'île de Jersey pour aider les espèces menacées à survivre.' }
});
