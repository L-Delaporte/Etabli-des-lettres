/** Fiche complète : Le Livre de la jungle (Rudyard Kipling). */
LettresBank.fiche('livre-jungle', {
  auteur: [
    'Rudyard Kipling naît en 1865 à Bombay, en Inde, alors gouvernée par les Britanniques. Tout petit, il parle avec les domestiques de la maison dans leur langue, l\'hindoustani, aussi naturellement qu\'en anglais.',
    'Il part ensuite étudier en Angleterre, loin de ses parents. À seize ans, il revient en Inde pour être journaliste et y écrit ses premières nouvelles.',
    'Le Livre de la jungle est pourtant écrit loin de l\'Inde, aux États-Unis, dans le Vermont, où Kipling vit avec sa femme américaine. Les récits paraissent d\'abord dans des revues, puis en livre en 1894. Un Second Livre de la jungle suit en 1895.',
    'Le livre a inspiré les louveteaux du scoutisme : aujourd\'hui encore, leurs chefs portent des noms tirés du livre, comme Akela ou Baloo.'
  ],
  avant: {
    resume: 'Un soir, dans les collines de l\'Inde, une famille de loups voit entrer dans sa caverne un tout petit enfant humain, qui n\'a peur de rien. Mère Louve décide de le garder et de l\'appeler Mowgli. Mais un petit d\'homme peut-il vraiment grandir parmi les loups ?',
    conseils: [
      'Le livre n\'est pas un seul roman, mais un recueil de sept récits. Mowgli n\'est le héros que des trois premiers.',
      'Chaque récit se termine par une chanson ou un poème : lis-les à voix haute, ils prolongent l\'histoire.',
      'Oublie le dessin animé que tu connais peut-être : le livre est plus sauvage, plus grave et bien plus riche.',
      'Si tu veux retrouver Mowgli, ses aventures continuent dans le Second Livre de la jungle.'
    ],
    personnages: [
      { nom: 'Mowgli', alias: '« le petit d\'homme »', role: 'Un enfant humain élevé par les loups. Il apprend la jungle, ses lois et ses langages.', emoji: '🧒' },
      { nom: 'Mère Louve et Père Loup', alias: 'la famille de loups qui l\'accueille', role: 'Ils élèvent Mowgli avec leurs propres louveteaux et le défendent avec courage.', emoji: '🐺' },
      { nom: 'Akela', alias: 'le grand loup gris, chef du clan', role: 'Il dirige les loups lors des réunions au Rocher du Conseil.', emoji: '🌕' },
      { nom: 'Baloo', alias: 'le vieil ours brun', role: 'Il enseigne la Loi de la jungle aux jeunes loups. Patient, mais exigeant avec son élève.', emoji: '🐻' },
      { nom: 'Bagheera', alias: 'la panthère noire', role: 'Rusée, souple et respectée de tous. Elle se prend d\'amitié pour Mowgli.', emoji: '🐆' },
      { nom: 'Shere Khan', alias: 'le tigre', role: 'Un tigre qui boite et qui n\'aime pas du tout qu\'un petit d\'homme vive dans la jungle.', emoji: '🐅' }
    ],
    glossaire: [
      { mot: 'clan', def: 'ici, groupe de loups qui vivent et chassent ensemble sous la conduite d\'un chef' },
      { mot: 'Loi de la jungle', def: 'dans le livre, ensemble de règles que les animaux respectent pour vivre ensemble' },
      { mot: 'mangouste', def: 'petit mammifère agile d\'Asie et d\'Afrique, connu pour oser affronter les serpents' },
      { mot: 'cornac', def: 'personne qui conduit un éléphant et prend soin de lui' }
    ]
  },
  pendant: [
    { partie: 'Les trois récits de Mowgli', reperes: 'Mowgli grandit dans la jungle des collines de Seeonee. Observe la Loi de la jungle : quelles règles les animaux respectent-ils, et pourquoi ? Remarque aussi comment chacun parle à Mowgli.' },
    { partie: 'Le Phoque blanc', reperes: 'Changement de décor : la mer de Béring, très loin de l\'Inde. Un jeune phoque pas comme les autres se pose des questions. Compare-le à Mowgli : qu\'ont-ils en commun ?' },
    { partie: 'Rikki-tikki-tavi', reperes: 'Une mangouste arrive dans le jardin d\'une famille anglaise en Inde. Un récit court et palpitant : observe le courage et la curiosité d\'un tout petit animal.' },
    { partie: 'Toomai et les Serviteurs', reperes: 'Un jeune garçon qui vit au milieu des éléphants, puis une nuit où les animaux d\'un grand camp bavardent entre eux. Écoute comment chacun parle de son travail.' }
  ],
  apres: {
    questions: [
      'Mowgli appartient-il à la jungle ou au monde des hommes ? Qu\'en penses-tu ?',
      'Baloo et Bagheera n\'enseignent pas de la même façon. Lequel aurais-tu choisi comme professeur ?',
      'En dehors de ceux de Mowgli, quel récit t\'a le plus marqué, et pourquoi ?'
    ],
    aime: [
      { id: 'histoires-comme-ca', pourquoi: 'Même auteur, mais en version malicieuse : comment l\'éléphant a eu sa trompe ou le léopard ses taches.' },
      { id: 'jataka', pourquoi: 'D\'autres récits venus de l\'Inde, où des animaux sages et courageux montrent le chemin.' }
    ],
    pasaime: [
      { id: 'nils', pourquoi: 'Tu aurais préféré une seule longue histoire ? Un grand voyage suivi, avec des animaux qui parlent.' },
      { id: 'heidi', pourquoi: 'Trop sauvage pour toi ? Une nature plus douce, dans les montagnes suisses, avec une héroïne pleine de joie.' }
    ]
  },
  quiz: [
    { q: 'Qui enseigne la Loi de la jungle à Mowgli ?', choix: ['Baloo', 'Shere Khan', 'Akela', 'Père Loup'], ok: 0 },
    { q: 'Quel animal est Bagheera ?', choix: ['une panthère noire', 'un tigre', 'une louve', 'un ours'], ok: 0 },
    { q: 'Quel animal est Rikki-tikki-tavi ?', choix: ['une mangouste', 'un singe', 'un phoque', 'un éléphant'], ok: 0 }
  ],
  carte: { nom: 'Rudyard Kipling', dates: '1865-1936', fait: 'En 1907, il reçoit le prix Nobel de littérature : il est le premier écrivain de langue anglaise à l\'obtenir.' }
});
