/** Fiche complète : Le Kalevala (Elias Lönnrot). */
LettresBank.fiche('kalevala', {
  auteur: [
    'Elias Lönnrot naît en 1802 en Finlande, dans une famille modeste. Il fait des études de médecine et devient médecin de campagne dans le nord du pays. Mais sa grande passion, ce sont les chants anciens de son peuple.',
    'À cette époque, la Finlande dépend de l\'Empire russe, et l\'on écrit surtout en suédois. Beaucoup de Finlandais veulent montrer que leur langue a, elle aussi, une grande poésie. Lönnrot part donc à pied dans les villages, surtout en Carélie, pour écouter les chanteurs et noter leurs vers.',
    'Il assemble ces milliers de vers en une seule épopée. Une première version paraît en 1835 ; la version complète, en cinquante chants, en 1849. Lönnrot a choisi, relié et parfois retouché les chants, comme un artisan qui monte une mosaïque.',
    'Le livre devient le symbole de la Finlande. Le compositeur Sibelius s\'en inspire, et chaque 28 février, les Finlandais fêtent le jour du Kalevala.'
  ],
  avant: {
    resume: 'Au commencement, il n\'y a que la mer et le ciel. Puis naît Väinämöinen, un sage déjà vieux à sa naissance, dont les chants ont un pouvoir magique. Avec les héros de son pays, Kalevala, il va bientôt se mesurer au lointain pays du Nord.',
    conseils: [
      'Le poème est long : lis-le chant par chant, ou commence par une version abrégée en prose.',
      'Les vers vont souvent par deux, le second redisant le premier autrement. Lis à voix haute pour entendre cette musique.',
      'Certains chants sont des formules magiques ou des chants de fête : tu peux les survoler sans perdre le fil.',
      'Les noms finnois sont longs : prononce toutes les lettres, en appuyant sur la première syllabe, et ils deviennent vite familiers.'
    ],
    personnages: [
      { nom: 'Väinämöinen', alias: 'le vieux sage, le chanteur éternel', role: 'Le plus grand des chanteurs : sa voix peut changer le monde autour de lui.', emoji: '🎶' },
      { nom: 'Ilmarinen', alias: 'le forgeron éternel', role: 'Un forgeron si habile qu\'on dit qu\'il a forgé la voûte du ciel.', emoji: '⚒️' },
      { nom: 'Lemminkäinen', alias: 'aussi appelé Ahti ou Kaukomieli', role: 'Un jeune aventurier, beau, vantard et insouciant, toujours prêt à partir.', emoji: '🗡️' },
      { nom: 'Louhi', alias: 'la maîtresse du pays du Nord', role: 'La puissante dame de Pohjola, rusée et redoutable.', emoji: '❄️' },
      { nom: 'Ilmatar', alias: 'la fille de l\'Air', role: 'Une divinité qui flotte sur la mer des origines, au tout début du poème.', emoji: '🌬️' }
    ],
    glossaire: [
      { mot: 'kantele', def: 'instrument à cordes pincées traditionnel de Finlande, que l\'on pose sur les genoux' },
      { mot: 'Carélie', def: 'région de forêts et de lacs entre la Finlande et la Russie, où Lönnrot a recueilli beaucoup de chants' },
      { mot: 'Pohjola', def: 'dans le poème, le pays du Nord, froid, lointain et plein de dangers' },
      { mot: 'barde', def: 'poète qui chante des récits anciens devant un public' },
      { mot: 'épopée', def: 'long poème qui raconte les exploits de héros, souvent mêlés au merveilleux' }
    ]
  },
  pendant: [
    { partie: 'Chants 1 à 10', reperes: 'La création du monde et les premiers exploits de Väinämöinen. Ici, chanter, c\'est agir : observe comment les mots font naître, soignent ou enchantent. Repère aussi les premiers voyages vers le pays du Nord.' },
    { partie: 'Chants 11 à 30', reperes: 'Le récit passe d\'un héros à l\'autre, avec les aventures de Lemminkäinen et de grandes fêtes chantées sur plusieurs chants. Note les coutumes : cadeaux, conseils, chansons. C\'est un portrait de la vie d\'autrefois.' },
    { partie: 'Chants 31 à 50', reperes: 'La dernière partie mêle des chants plus graves et une grande expédition. Observe la place de la musique et du chant : elle grandit jusqu\'aux derniers vers.' }
  ],
  apres: {
    questions: [
      'Dans le Kalevala, chanter, c\'est agir sur le monde. Si tes mots avaient ce pouvoir, que chanterais-tu ?',
      'Lequel des héros préfères-tu : le sage, le forgeron ou l\'aventurier ? Pourquoi ?',
      'Lönnrot a sauvé des chants qui risquaient d\'être oubliés. Y a-t-il des histoires ou des chansons de ta famille que tu aimerais garder ?'
    ],
    aime: [
      { id: 'hiawatha', pourquoi: 'Longfellow a imité le rythme du Kalevala pour chanter les légendes d\'un peuple d\'Amérique du Nord.' },
      { id: 'bylines', pourquoi: 'D\'autres chants épiques recueillis de la bouche des paysans, cette fois en Russie.' }
    ],
    pasaime: [
      { id: 'moumines', pourquoi: 'Trop long ? Retour en Finlande avec une famille de créatures attachantes et pleines de fantaisie.' },
      { id: 'contes-estoniens', pourquoi: 'Envie d\'histoires courtes ? Les contes du pays voisin, l\'Estonie, tout aussi merveilleux.' }
    ]
  },
  quiz: [
    { q: 'De quel instrument joue Väinämöinen ?', choix: ['le kantele', 'le tambour', 'le luth', 'la flûte'], ok: 0 },
    { q: 'Quel est le métier d\'Ilmarinen ?', choix: ['forgeron', 'pêcheur', 'berger', 'charpentier'], ok: 0 },
    { q: 'Comment s\'appelle le pays du Nord ?', choix: ['Pohjola', 'Kalevala', 'Carélie', 'Tuonela'], ok: 0 }
  ],
  carte: { nom: 'Elias Lönnrot', dates: '1802-1884', fait: 'Ce médecin de campagne a parcouru les villages de Carélie pour noter les chants anciens de son peuple et en faire une épopée.' }
});
