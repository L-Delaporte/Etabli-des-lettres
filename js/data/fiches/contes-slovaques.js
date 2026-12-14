/** Fiche complète : Contes populaires slovaques (Pavol Dobšinský). */
LettresBank.fiche('contes-slovaques', {
  auteur: [
    'Pavol Dobšinský naît en 1828 en Slovaquie, dans une région de collines et de forêts. Il devient pasteur protestant et passe une grande partie de sa vie dans des paroisses de village.',
    'À son époque, la Slovaquie fait partie du royaume de Hongrie, et la langue slovaque compte peu aux yeux des puissants. Avec d\'autres jeunes écrivains, Dobšinský veut montrer que son peuple a une culture riche : ses chansons, ses proverbes et ses contes.',
    'Pendant des années, il recueille des contes auprès des gens des villages et en reçoit d\'amis qui en ont noté ailleurs. Il les publie en plusieurs fascicules, de 1880 à 1883, sous le titre de Contes populaires slovaques.',
    'Il cherche à garder la saveur de la parole des conteurs : des formules qui reviennent, des répétitions, un humour malicieux. Ses contes sont encore lus dans beaucoup de familles slovaques.'
  ],
  avant: {
    resume: 'Un roi demande à ses filles combien elles l\'aiment. Un garçon que tout le monde croit bon à rien quitte le coin du feu pour partir à l\'aventure. Plus loin, des chevaux magiques, des sortilèges à briser et des héros modestes qui ne se laissent pas impressionner.',
    conseils: [
      'Les contes sont indépendants : lis-en un ou deux par soir, dans l\'ordre que tu préfères.',
      'Repère les formules qui reviennent d\'un conte à l\'autre, au début et à la fin : c\'est la voix des conteurs de village.',
      'Commence par les contes de ruse et de bon sens, les plus joyeux. Certains contes de dragons sont plus rudes : garde-les pour plus tard.',
      'Les titres changent d\'une traduction à l\'autre : ne t\'étonne pas si un conte porte un nom un peu différent.'
    ],
    personnages: [
      { nom: 'Le vieux roi', alias: 'le père des trois princesses', role: 'Il veut savoir laquelle de ses filles l\'aime le plus. Sa question va compter plus qu\'il ne le croit.', emoji: '👑' },
      { nom: 'La plus jeune princesse', alias: 'la cadette', role: 'Elle répond à son père d\'une façon qui surprend toute la cour.', emoji: '🧂' },
      { nom: 'Le cadet moqué', alias: 'le garçon du coin du feu', role: 'Un garçon que tout le monde prend pour un paresseux. Il a peut-être plus de ressources qu\'on ne l\'imagine.', emoji: '🔥' },
      { nom: 'Le cheval magique', alias: 'un compagnon fréquent des héros', role: 'Il parle, il conseille, et il galope plus vite que le vent.', emoji: '🐎' }
    ],
    glossaire: [
      { mot: 'Tatras', def: 'les plus hautes montagnes de Slovaquie, à la frontière de la Pologne' },
      { mot: 'pasteur', def: 'chef religieux d\'une paroisse protestante, qui peut être marié et avoir une famille' },
      { mot: 'sortilège', def: 'action magique qui transforme ou retient quelqu\'un contre sa volonté' },
      { mot: 'cadet', def: 'le plus jeune des enfants d\'une famille' }
    ]
  },
  pendant: [
    { partie: 'Le sel vaut plus que l\'or', reperes: 'Un roi interroge ses trois filles sur leur amour. Compare leurs trois réponses : laquelle te paraît la plus juste ? Observe comment le conte parle de ce qui compte vraiment.' },
    { partie: 'Les héros modestes', reperes: 'Dans bien des contes, le garçon dont tout le monde se moque se met en route. Note les épreuves qu\'il rencontre et ceux qui l\'aident en chemin. Qu\'est-ce qui fait de lui un héros ?' },
    { partie: 'Contes de magie et de ruse', reperes: 'Chevaux qui parlent, objets enchantés, sortilèges à briser : choisis-en quelques-uns. Repère les chiffres qui reviennent (trois frères, trois épreuves) et les héroïnes qui trouvent la solution.' }
  ],
  apres: {
    questions: [
      'Dans le conte du sel, aurais-tu compris tout de suite la réponse de la plus jeune princesse ?',
      'Les héros de ces contes sont souvent ceux qu\'on croyait bons à rien. Pourquoi les conteurs aiment-ils tant ce genre de personnage ?',
      'Quel conte aimerais-tu raconter à ton tour, à voix haute, et que garderais-tu des formules du conteur ?'
    ],
    aime: [
      { id: 'contes-magyars', pourquoi: 'Le pays voisin : des contes hongrois avec des chevaux magiques, des héros vaillants et beaucoup de fantaisie.' },
      { id: 'contes-russes', pourquoi: 'D\'autres contes slaves, recueillis à la même époque : sorcières, princes et animaux qui parlent.' }
    ],
    pasaime: [
      { id: 'spriditis', pourquoi: 'Trop de contes différents ? Une seule histoire : un petit garçon qui part dans le monde chercher sa chance.' },
      { id: 'histoires-comme-ca', pourquoi: 'Envie de rire davantage ? Des histoires farfelues qui expliquent comment les animaux sont devenus ce qu\'ils sont.' }
    ]
  },
  quiz: [
    { q: 'À quoi la plus jeune princesse compare-t-elle son amour pour son père ?', choix: ['au sel', 'à l\'or', 'au miel', 'au pain'], ok: 0 },
    { q: 'Dans le conte du sel, que fait le roi, vexé par la réponse de sa plus jeune fille ?', choix: ['il la chasse du château', 'il l\'enferme dans une tour', 'il la marie à un berger', 'il lui donne tout son or'], ok: 0 },
    { q: 'Combien de filles a le roi dans le conte du sel ?', choix: ['trois', 'deux', 'sept', 'douze'], ok: 0 }
  ],
  carte: { nom: 'Pavol Dobšinský', dates: '1828-1885', fait: 'Pasteur de village, il a passé sa vie à recueillir les contes de son peuple, à une époque où la langue slovaque était tenue à l\'écart.' }
});
