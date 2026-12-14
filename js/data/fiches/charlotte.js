/** Fiche complète : Le Petit Monde de Charlotte (E. B. White). */
LettresBank.fiche('charlotte', {
  auteur: [
    'Elwyn Brooks White naît en 1899 près de New York. Il devient journaliste et écrit pendant des années pour un grand magazine new-yorkais, où l\'on admire ses textes courts, clairs et pleins d\'humour.',
    'En 1938, il s\'installe avec sa famille dans une ferme du Maine, au bord de la mer, dans le nord-est des États-Unis. Il y élève des cochons, des oies et des moutons, et il passe beaucoup de temps dans sa grange.',
    'Là, il observe longuement une araignée qui tisse sa toile. Curieux, il lit des livres de savants sur les araignées pour en savoir plus. De ces heures passées à la ferme naît son roman, publié en 1952.',
    'Il avait déjà écrit un premier livre pour enfants, Stuart Little, l\'histoire d\'une souris. Le Petit Monde de Charlotte devient l\'un des livres pour la jeunesse les plus lus aux États-Unis.'
  ],
  avant: {
    resume: 'Au printemps, dans une ferme américaine, naît un petit cochon plus faible que les autres. Fern, une fillette de huit ans, décide de s\'occuper de lui. Elle l\'appelle Wilbur. Bientôt, Wilbur part vivre dans la grange de l\'oncle de Fern, où il va faire la connaissance de bien des animaux.',
    conseils: [
      'Le livre est court et se lit facilement. Prends le temps de savourer les descriptions de la grange : les odeurs, les bruits, la lumière.',
      'Les animaux parlent entre eux, et Fern aime s\'asseoir dans la grange pour les écouter. Amuse-toi à repérer ce que les adultes en pensent.',
      'Le roman suit les saisons à la ferme. Note les changements de temps et de travaux au fil des chapitres.',
      'Templeton le rat est grognon et gourmand : ses répliques sont parmi les plus drôles, lis-les à voix haute.'
    ],
    personnages: [
      { nom: 'Wilbur', alias: 'le petit cochon', role: 'Un cochon tendre et un peu naïf, qui a besoin d\'amis et s\'inquiète facilement.', emoji: '🐷' },
      { nom: 'Fern Arable', alias: 'la fillette de la ferme', role: 'Une fillette de huit ans au grand cœur, qui adopte Wilbur et vient le voir chaque jour.', emoji: '👧' },
      { nom: 'Charlotte', alias: 'l\'araignée de la grange', role: 'Une araignée calme, savante et très habile, qui tisse sa toile au-dessus de Wilbur.', emoji: '🕸️' },
      { nom: 'Templeton', alias: 'le rat de la grange', role: 'Un rat égoïste et gourmand, qui ne pense qu\'à manger mais rend parfois service.', emoji: '🐀' },
      { nom: 'Homer Zuckerman', alias: 'l\'oncle de Fern', role: 'Un fermier qui accueille Wilbur dans sa grange, au milieu des vaches, des moutons et des oies.', emoji: '🧑‍🌾' }
    ],
    glossaire: [
      { mot: 'grange', def: 'grand bâtiment de ferme où l\'on range le foin et où logent les animaux' },
      { mot: 'porcelet', def: 'jeune cochon qui tète encore sa mère ou vient d\'être sevré' },
      { mot: 'portée', def: 'ensemble des petits nés en même temps d\'une même mère' },
      { mot: 'auge', def: 'récipient long et creux où l\'on verse la nourriture des cochons' }
    ]
  },
  pendant: [
    { partie: 'Les premiers chapitres', reperes: 'Wilbur grandit auprès de Fern, puis découvre la grange des Zuckerman. Observe comment il se sent dans ce nouveau monde, et ce qui lui manque.' },
    { partie: 'La vie dans la grange', reperes: 'Wilbur se fait des amis parmi les animaux. Écoute bien Charlotte : elle utilise des mots savants et explique beaucoup de choses sur la vie des araignées.' },
    { partie: 'L\'été à la ferme', reperes: 'Les jours passent, la ferme s\'anime. Note ce que font les humains et ce que font les animaux, et compare la façon dont les uns et les autres voient les choses.' }
  ],
  apres: {
    questions: [
      'Qu\'est-ce qu\'un vrai ami, d\'après ce livre ? Es-tu d\'accord avec cette idée ?',
      'Fern passe des heures à écouter les animaux. Aimerais-tu, toi aussi, comprendre ce qu\'ils se disent ?',
      'Quel animal de la grange te ressemble le plus, et pourquoi ?'
    ],
    aime: [
      { id: 'vent-saules', pourquoi: 'D\'autres animaux amis, la Taupe, le Rat et le Crapaud, au bord d\'une rivière anglaise.' },
      { id: 'winnie', pourquoi: 'La tendresse d\'un ours en peluche et de ses amis de la forêt, entre douceur et petites bêtises.' }
    ],
    pasaime: [
      { id: 'charlie-chocolaterie', pourquoi: 'Trop calme ? La visite folle et drôle d\'une chocolaterie pleine de surprises.' },
      { id: 'histoires-comme-ca', pourquoi: 'Envie de plus court ? Des histoires drôles qui expliquent comment les animaux sont devenus ce qu\'ils sont.' }
    ]
  },
  quiz: [
    { q: 'Pour quelle somme Wilbur est-il vendu à M. Zuckerman ?', choix: ['six dollars', 'un dollar', 'vingt dollars', 'cent dollars'], ok: 0 },
    { q: 'Quel animal est Templeton ?', choix: ['un rat', 'une oie', 'un mouton', 'un chat'], ok: 0 },
    { q: 'Où Templeton va-t-il chercher des mots imprimés pour Charlotte ?', choix: ['à la décharge', 'à l\'école du village', 'dans le grenier', 'dans la boîte aux lettres'], ok: 0 }
  ],
  carte: { nom: 'E. B. White', dates: '1899-1985', fait: 'Journaliste réputé pour sa langue claire, il a aussi revu et complété un petit guide de style que des générations d\'Américains ont utilisé pour apprendre à bien écrire.' }
});
