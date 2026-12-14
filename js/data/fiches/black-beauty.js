/** Fiche complète : Black Beauty (Anna Sewell). */
LettresBank.fiche('black-beauty', {
  auteur: [
    'Anna Sewell naît en 1820 à Great Yarmouth, dans l\'est de l\'Angleterre. Adolescente, elle se blesse gravement aux chevilles et marchera difficilement toute sa vie. Pour se déplacer, elle conduit souvent une petite voiture tirée par un cheval, et elle apprend à aimer et à comprendre ces animaux.',
    'Sa mère, Mary Sewell, écrit elle-même des livres pour les enfants. Anna, elle, n\'écrira qu\'un seul livre : Black Beauty, auquel elle travaille pendant ses dernières années, près de Norwich, alors qu\'elle est très malade.',
    'Elle veut que son livre rende les gens plus doux et plus attentifs envers les chevaux. Elle a l\'idée de faire parler le cheval lui-même : le sous-titre anglais présente le roman comme l\'autobiographie d\'un cheval.',
    'Le livre paraît en 1877. Anna Sewell a le temps de voir ses débuts heureux. Il devient ensuite l\'un des romans les plus lus au monde, et il a aidé à changer la façon dont on traitait les chevaux.'
  ],
  avant: {
    resume: 'Un jeune cheval noir, avec une étoile blanche sur le front, grandit dans une prairie au bord d\'un étang, près de sa mère. Un jour, il est temps pour lui d\'apprendre à porter une selle et à tirer une voiture. C\'est lui qui raconte, avec ses mots de cheval.',
    conseils: [
      'C\'est le cheval qui parle : essaie de voir le monde à hauteur de ses yeux, et de sentir ce qu\'il sent.',
      'Les chapitres sont courts et souvent construits autour d\'une rencontre : un maître, un cocher, un autre cheval. Un ou deux par soir suffisent.',
      'Certains passages sont tristes, car tous les humains ne sont pas bons avec les chevaux. Ils sont là pour faire réfléchir : n\'hésite pas à en parler avec un adulte.',
      'Garde en tête les conseils de la mère de Black Beauty au début du livre : ils l\'accompagnent longtemps.'
    ],
    personnages: [
      { nom: 'Black Beauty', alias: 'le cheval noir, c\'est lui qui raconte', role: 'Un jeune cheval doux et courageux, qui essaie toujours de bien faire son travail.', emoji: '🐎' },
      { nom: 'La mère de Black Beauty', alias: 'Duchess dans le texte anglais', role: 'Une jument sage et calme, qui donne à son poulain des conseils précieux.', emoji: '🌾' },
      { nom: 'Le fermier Grey', alias: 'le premier maître', role: 'Un homme bon et patient, qui élève Black Beauty et le dresse avec douceur.', emoji: '🧑‍🌾' },
      { nom: 'Ginger', alias: 'la jument alezane', role: 'Une jument vive et méfiante, qui mord parfois. Black Beauty va apprendre à la connaître.', emoji: '🔥' },
      { nom: 'Merrylegs', alias: 'le petit poney gris', role: 'Un poney gai et plein de bon sens, qui promène les enfants de la maison.', emoji: '🐴' },
      { nom: 'John Manly', alias: 'le cocher', role: 'Un cocher attentif, qui connaît chaque cheval de l\'écurie et les traite avec respect.', emoji: '🎩' }
    ],
    glossaire: [
      { mot: 'poulain', def: 'jeune cheval qui n\'a pas encore atteint l\'âge adulte' },
      { mot: 'dresser', def: 'apprendre à un animal à obéir et à accomplir un travail' },
      { mot: 'cocher', def: 'homme chargé de conduire une voiture tirée par des chevaux' },
      { mot: 'alezan', def: 'se dit d\'un cheval dont la robe est d\'un brun roux, couleur de cuivre' },
      { mot: 'écurie', def: 'bâtiment où l\'on loge et soigne les chevaux' }
    ]
  },
  pendant: [
    { partie: 'La prairie et le dressage', reperes: 'L\'enfance de Black Beauty, puis ses premiers apprentissages. Observe comment le fermier Grey s\'y prend pour lui apprendre à porter le harnais sans lui faire peur.' },
    { partie: 'Une grande écurie', reperes: 'Black Beauty rencontre d\'autres chevaux et de nouveaux humains. Écoute bien ce que chacun raconte de sa vie : chaque cheval a son caractère et son histoire.' },
    { partie: 'Sur les routes', reperes: 'Black Beauty voit du pays et croise toutes sortes de gens. Note ceux qui le traitent avec bonté et ce qu\'ils font de différent des autres.' }
  ],
  apres: {
    questions: [
      'Le livre est raconté par un cheval. Qu\'est-ce que cela change, d\'après toi, pour le lecteur ?',
      'Quel humain du livre t\'a semblé le plus juste avec les animaux ? Qu\'est-ce qui le rend si différent ?',
      'Ce roman a fait réfléchir beaucoup de gens sur le respect des animaux. Et toi, qu\'est-ce qu\'il t\'a appris ?'
    ],
    aime: [
      { id: 'memoires-ane', pourquoi: 'Un autre animal raconte lui-même sa vie : l\'âne Cadichon, malin et rancunier, chez la comtesse de Ségur.' },
      { id: 'kachtanka', pourquoi: 'Une petite chienne perdue découvre un monde nouveau : une histoire vue par ses yeux, racontée avec tendresse.' }
    ],
    pasaime: [
      { id: 'dachenka', pourquoi: 'Trop émouvant ? La vie drôle et légère d\'un chiot qui fait des bêtises.' },
      { id: 'famille-animaux', pourquoi: 'Envie de rire ? Un garçon et toute sa ménagerie dans une maison au soleil de Corfou.' }
    ]
  },
  quiz: [
    { q: 'Qui choisit le nom de « Black Beauty » pour le jeune cheval ?', choix: ['la femme de son nouveau maître', 'le fermier Grey, son premier maître', 'John Manly, le cocher', 'Ginger, la jument alezane'], ok: 0 },
    { q: 'À Londres, quel travail Black Beauty fait-il pendant des années ?', choix: ['il tire un fiacre', 'il travaille dans un cirque', 'il court des courses', 'il tire une péniche'], ok: 0 },
    { q: 'Quel animal est Merrylegs, qui promène les enfants de la maison ?', choix: ['un petit poney', 'un chien de chasse', 'un âne', 'une jument de trait'], ok: 0 }
  ],
  carte: { nom: 'Anna Sewell', dates: '1820-1878', fait: 'Blessée aux chevilles dans sa jeunesse, elle se déplaçait en voiture à cheval. Black Beauty est le seul livre qu\'elle a écrit.' }
});
