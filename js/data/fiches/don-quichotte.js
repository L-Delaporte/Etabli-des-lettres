/** Fiche complète : Don Quichotte (Miguel de Cervantès). */
LettresBank.fiche('don-quichotte', {
  auteur: [
    'Miguel de Cervantès naît en 1547 à Alcalá de Henares, près de Madrid. Jeune soldat, il est blessé à la bataille navale de Lépante, en 1571, et perd l\'usage de sa main gauche.',
    'En 1575, alors qu\'il rentre en Espagne, son navire est capturé par des pirates. Il reste cinq ans prisonnier à Alger et tente plusieurs fois de s\'évader. Revenu en Espagne, il mène une vie difficile, souvent sans argent.',
    'Il a près de soixante ans quand paraît la première partie de Don Quichotte, en 1605. Il veut se moquer des romans de chevalerie, très à la mode, qui racontent des exploits invraisemblables. Le livre fait rire toute l\'Espagne.',
    'En 1614, un inconnu publie une fausse suite sous le nom d\'Avellaneda. Cervantès riposte en 1615 avec sa vraie seconde partie, où ses héros se moquent de l\'imposteur !'
  ],
  avant: {
    resume: 'Dans un village de la Manche, en Espagne, vit un gentilhomme d\'une cinquantaine d\'années. À force de lire des romans de chevalerie, il perd un peu la tête : il décide de devenir chevalier errant, de parcourir le monde et de défendre les faibles.',
    conseils: [
      'Le livre est très long : une édition abrégée ou des extraits choisis sont une bonne porte d\'entrée.',
      'Les titres des chapitres annoncent ce qui va s\'y passer : sers-t\'en comme d\'une carte.',
      'Au milieu de la première partie, des voyageurs racontent leurs propres histoires : tu peux les survoler.',
      'Lis à voix haute les dialogues entre le maître et son écuyer : c\'est là que le livre est le plus drôle.'
    ],
    personnages: [
      { nom: 'Don Quichotte', alias: 'l\'ingénieux hidalgo de la Manche', role: 'Un gentilhomme pauvre et maigre qui se prend pour un chevalier. Généreux et cultivé, il voit des aventures partout.', emoji: '🛡️' },
      { nom: 'Sancho Panza', alias: 'son écuyer, un paysan du village', role: 'Gourmand, plein de bon sens et de proverbes, il suit son maître dans l\'espoir de gouverner un jour une île.', emoji: '🫏' },
      { nom: 'Rossinante', alias: 'le cheval de don Quichotte', role: 'Une vieille monture efflanquée que son maître trouve plus belle que tous les chevaux de légende.', emoji: '🐴' },
      { nom: 'Dulcinée du Toboso', alias: 'la dame de ses pensées', role: 'Tout chevalier doit dédier ses exploits à une dame : don Quichotte choisit la sienne.', emoji: '🌹' },
      { nom: 'Le curé et le barbier', alias: 'ses amis du village', role: 'Ils s\'inquiètent de voir leur ami perdre la tête à cause de ses livres.', emoji: '📚' }
    ],
    glossaire: [
      { mot: 'hidalgo', def: 'petit noble espagnol, souvent pauvre' },
      { mot: 'écuyer', def: 'serviteur qui accompagne un chevalier et porte ses armes' },
      { mot: 'chevalier errant', def: 'chevalier qui voyage sans but fixe, à la recherche d\'aventures et d\'injustices à réparer' },
      { mot: 'la Manche', def: 'région sèche du centre de l\'Espagne, sans rapport avec la mer entre la France et l\'Angleterre' }
    ]
  },
  pendant: [
    { partie: 'Première partie (1605)', reperes: 'Les premières sorties de don Quichotte, puis ses chevauchées avec Sancho sur les routes de la Manche. Observe comment chacun voit le monde : l\'un rêve, l\'autre compte.' },
    { partie: 'Seconde partie (1615)', reperes: 'Nouveau départ sur les routes. Cette fois, beaucoup de gens ont lu la première partie et reconnaissent les deux héros ! Note ces clins d\'œil : le livre parle de lui-même.' }
  ],
  apres: {
    questions: [
      'Don Quichotte est-il fou, ou voit-il simplement le monde autrement ? Qu\'en penses-tu ?',
      'Sancho et son maître sont très différents. Lequel préfères-tu, et pourquoi ?',
      'Les livres peuvent-ils changer notre façon de voir la réalité ? T\'es-tu déjà senti un héros de roman ?'
    ],
    passage: { texte: 'En un lugar de la Mancha, de cuyo nombre no quiero acordarme', sens: 'Le début de la première phrase du roman, en espagnol : « Dans un village de la Manche, dont je ne veux pas me rappeler le nom ». C\'est l\'une des phrases les plus célèbres de la langue espagnole.' },
    aime: [
      { id: 'tour-du-monde', pourquoi: 'Encore un maître et son serviteur sur les routes : Phileas Fogg et Passepartout, aussi différents que don Quichotte et Sancho.' },
      { id: 'yvain', pourquoi: 'Pour découvrir un vrai roman de chevalerie, comme ceux qui font rêver don Quichotte.' }
    ],
    pasaime: [
      { id: 'tartarin', pourquoi: 'Trop long ? Un autre rêveur qui se prend pour un héros, en beaucoup moins de pages.' },
      { id: 'robin-hood', pourquoi: 'Envie d\'exploits pris au sérieux ? Des aventures joyeuses dans la forêt de Sherwood.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le cheval de don Quichotte ?', choix: ['Rossinante', 'Bucéphale', 'Pégase', 'Babieca'], ok: 0 },
    { q: 'Que prend don Quichotte pour des géants ?', choix: ['des moulins à vent', 'des arbres', 'des tours', 'des rochers'], ok: 0 },
    { q: 'Comment s\'appelle l\'écuyer de don Quichotte ?', choix: ['Sancho Panza', 'Lazarillo', 'maître Nicolas', 'Ginés'], ok: 0 }
  ],
  carte: { nom: 'Miguel de Cervantès', dates: '1547-1616', fait: 'Blessé à la bataille de Lépante, il perdit l\'usage de la main gauche ; on le surnomma « le manchot de Lépante ».' }
});
