/** Fiche complète : La Chasse au Snark (Lewis Carroll). */
LettresBank.fiche('snark', {
  auteur: [
    'Lewis Carroll s\'appelle en réalité Charles Dodgson. Il enseigne les mathématiques à Oxford, en Angleterre, et il est déjà célèbre grâce à Alice.',
    'Un jour, en promenade, un vers lui vient à l\'esprit, sans aucune histoire autour. Ce sera le dernier vers du poème : il invente tout le reste à partir de la fin !',
    'Le livre paraît en 1876. Depuis, des lecteurs du monde entier cherchent ce que représente le Snark. L\'auteur, lui, répondait qu\'il n\'avait voulu donner aucun sens particulier à son poème.',
    'En France, des poètes comme Louis Aragon et Jacques Roubaud se sont amusés à le traduire, chacun à sa façon.'
  ],
  avant: {
    resume: 'Un équipage farfelu débarque sur une île pour chasser le Snark, une créature que personne n\'a jamais vue. À bord : un boulanger, un banquier, un boucher et même un castor. Pour se guider, leur chef a une carte très spéciale : elle est entièrement blanche.',
    conseils: [
      'Le poème anglais de Lewis Carroll est libre de droits, mais ses traductions françaises sont récentes et encore protégées : cherche-le en bibliothèque.',
      'C\'est un poème, mais il raconte une histoire. Lis-le à voix haute : le rythme fait la moitié du plaisir.',
      'Ne cherche pas à tout comprendre. C\'est du « nonsense », un humour anglais où l\'absurde a ses propres règles.',
      'Choisis si possible une édition bilingue, pour t\'amuser à comparer l\'anglais et le français.',
      'Les noms changent d\'une traduction à l\'autre : ne t\'étonne pas si ton livre n\'a pas les mêmes.'
    ],
    personnages: [
      { nom: 'L\'Homme à la cloche', alias: 'le chef de l\'expédition', role: 'Il commande le navire en agitant sa cloche. Tout l\'équipage lui fait confiance, à tort ou à raison.', emoji: '🔔' },
      { nom: 'Le boulanger', alias: 'un membre de l\'équipage', role: 'Son oncle lui a donné un avertissement au sujet de certains Snarks.', emoji: '🥖' },
      { nom: 'Le boucher', alias: 'un membre de l\'équipage', role: 'Il n\'a qu\'une spécialité, et elle inquiète beaucoup le castor.', emoji: '🧑‍🍳' },
      { nom: 'Le castor', alias: 'le seul animal à bord', role: 'Un compagnon sensible, qui garde ses distances avec le boucher.', emoji: '🦫' }
    ],
    glossaire: [
      { mot: 'nonsense', def: 'humour fondé sur l\'absurde, où des choses impossibles sont racontées très sérieusement' },
      { mot: 'chant', def: 'ici, chacune des parties d\'un long poème' },
      { mot: 'mot-valise', def: 'mot fabriqué en collant des morceaux de deux autres, comme « clavardage »' }
    ]
  },
  pendant: [
    { partie: 'Chants 1 à 3', reperes: 'L\'équipage débarque et le chef explique comment reconnaître un Snark. Amuse-toi à repérer ce qui n\'a aucun sens dans ses consignes.' },
    { partie: 'Chants 4 à 8', reperes: 'La chasse est lancée. Observe comment chaque membre de l\'équipage s\'y prend, et guette les mots inventés.' }
  ],
  apres: {
    questions: [
      'Et pour toi, qu\'est-ce qu\'un Snark ? Dessine-le ou décris-le.',
      'Que penses-tu de la fin ? Aurais-tu préféré une explication ?',
      'Invente un mot-valise et sa définition.'
    ],
    aime: [
      { id: 'miroir', pourquoi: 'Alice y découvre un autre poème célèbre de Carroll, plein des mêmes mots inventés.' },
      { id: 'munchhausen', pourquoi: 'Un baron raconte, très sérieusement, des aventures tout aussi impossibles.' }
    ],
    pasaime: [
      { id: 'ile-tresor', pourquoi: 'Trop absurde ? Voici une vraie expédition, avec un navire, des pirates et une carte qui sert à quelque chose.' },
      { id: 'fables', pourquoi: 'Tu préfères les vers qui ont un sens clair ? Ici, chaque histoire a sa morale.' }
    ]
  },
  quiz: [
    { q: 'Selon le chef, combien de fois faut-il dire une chose pour qu\'elle soit vraie ?', choix: ['trois fois', 'deux fois', 'sept fois', 'dix fois'], ok: 0 },
    { q: 'Combien de bagages le boulanger a-t-il oubliés sur la plage ?', choix: ['quarante-deux', 'vingt-quatre', 'trente-six', 'cinquante'], ok: 0 },
    { q: 'Avec quel objet le chef commande-t-il son équipage ?', choix: ['une cloche', 'un sifflet', 'un tambour', 'une trompette'], ok: 0 }
  ],
  carte: { nom: 'Lewis Carroll', dates: '1832-1898', fait: 'Il a écrit La Chasse au Snark à l\'envers, en partant du dernier vers.' }
});
