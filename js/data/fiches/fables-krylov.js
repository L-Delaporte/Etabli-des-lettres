/** Fiche complète : Fables (Ivan Krylov). */
LettresBank.fiche('fables-krylov', {
  auteur: [
    'Ivan Krylov naît à Moscou en 1769, dans une famille modeste. Son père, officier, meurt quand il est enfant, et le garçon doit travailler très tôt. Il apprend beaucoup tout seul, en lisant sans cesse.',
    'Jeune homme, il écrit des pièces de théâtre et dirige des revues satiriques, qui se moquent des puissants. Ce n\'est qu\'à quarante ans qu\'il trouve sa voie : en 1809, son premier recueil de fables connaît un grand succès.',
    'Il commence par adapter des fables de La Fontaine, puis invente les siennes, avec des personnages et des paysages bien russes. Il en écrit plus de deux cents, dans une langue simple et vive, proche de celle qu\'on parle tous les jours.',
    'Pendant près de trente ans, il travaille aussi à la grande bibliothèque de Saint-Pétersbourg. Après sa mort, on lui élève une statue dans un jardin de la ville, entourée des animaux de ses fables.'
  ],
  avant: {
    resume: 'Un cygne, une écrevisse et un brochet veulent tirer ensemble une charrette. Un singe, un âne, un bouc et un ours décident de former un orchestre. Un petit chien aboie après un éléphant. Des dizaines de fables courtes où les animaux montrent nos défauts en riant.',
    conseils: [
      'Chaque fable tient sur une page : lis-en trois ou quatre à la fois, pas plus, pour avoir le temps de les savourer.',
      'Compare celles que Krylov a reprises de La Fontaine avec l\'original français : qu\'a-t-il changé ?',
      'Les fables sont écrites en vers. Lis-les à voix haute : le rythme les rend encore plus drôles.',
      'Les titres changent selon les traductions : ne t\'étonne pas si une fable porte un nom un peu différent.'
    ],
    personnages: [
      { nom: 'Le cygne, l\'écrevisse et le brochet', alias: 'trois animaux attelés à une charrette', role: 'Ils tirent tous les trois, mais chacun dans sa direction préférée.', emoji: '🦢' },
      { nom: 'Le singe', alias: 'la guenon, selon les traductions', role: 'Curieux et sûr de lui, il croit tout comprendre du premier coup.', emoji: '🐒' },
      { nom: 'L\'âne', alias: 'le musicien du quatuor', role: 'Plein de bonne volonté, il aimerait bien jouer de la musique.', emoji: '🐴' },
      { nom: 'Le roquet', alias: 'Moska, selon les traductions', role: 'Un tout petit chien qui aboie très fort pour qu\'on le remarque.', emoji: '🐕' },
      { nom: 'Le renard', alias: 'le rusé', role: 'Malin et beau parleur, il connaît l\'art de flatter.', emoji: '🦊' }
    ],
    glossaire: [
      { mot: 'fabuliste', def: 'écrivain qui compose des fables, de courts récits avec une leçon' },
      { mot: 'écrevisse', def: 'petit animal d\'eau douce à carapace et à pinces, qui recule souvent' },
      { mot: 'brochet', def: 'grand poisson d\'eau douce, rapide, qui vit dans les rivières et les lacs' },
      { mot: 'quatuor', def: 'groupe de quatre musiciens qui jouent ensemble' },
      { mot: 'roquet', def: 'petit chien qui aboie beaucoup et sans raison' }
    ]
  },
  pendant: [
    { partie: 'Fables venues de La Fontaine', reperes: 'Commence par celles que tu connais déjà, comme la fable de la fourmi. Repère ce qui change : les animaux, le décor, le ton. Krylov les rend russes à sa façon.' },
    { partie: 'Fables d\'équipe ratée', reperes: 'Le cygne, l\'écrevisse et le brochet, puis le Quatuor : des animaux qui veulent agir ensemble. Observe pourquoi cela ne marche pas, et devine la leçon avant de la lire.' },
    { partie: 'Petits et grands', reperes: 'Le roquet et l\'éléphant, le singe et ses lunettes : des personnages qui se croient importants ou malins. Choisis ta fable préférée et apprends-la par cœur, comme les écoliers russes.' }
  ],
  apres: {
    questions: [
      'As-tu déjà vécu une situation où chacun tirait de son côté, comme le cygne, l\'écrevisse et le brochet ?',
      'Préfères-tu les fables de Krylov ou celles de La Fontaine ? Pourquoi ?',
      'Invente une petite fable sur un défaut que tu connais bien. Quel animal choisirais-tu ?'
    ],
    aime: [
      { id: 'fables', pourquoi: 'Le grand modèle de Krylov : les fables de La Fontaine, pour comparer les deux façons de raconter.' },
      { id: 'fables-florian', pourquoi: 'Un autre fabuliste, français, plus tendre : des fables malicieuses à lire en vers.' }
    ],
    pasaime: [
      { id: 'kachtanka', pourquoi: 'Les vers t\'ont gêné ? Une vraie histoire russe en prose, celle d\'une petite chienne perdue dans la ville.' },
      { id: 'contes-pouchkine', pourquoi: 'Trop court ? De longs contes russes en vers, avec des tsars, des poissons d\'or et des merveilles.' }
    ]
  },
  quiz: [
    { q: 'Quels animaux tirent la charrette chacun de son côté ?', choix: ['un cygne, une écrevisse et un brochet', 'un cheval, un bœuf et un âne', 'un loup, un ours et un renard', 'une oie, une grenouille et une carpe'], ok: 0 },
    { q: 'Quels animaux forment le Quatuor ?', choix: ['un singe, un âne, un bouc et un ours', 'un chat, un chien, un coq et un âne', 'un loup, un renard, un lièvre et un ours', 'un rossignol, un merle, un corbeau et une pie'], ok: 0 },
    { q: 'Après qui le petit chien aboie-t-il dans la rue ?', choix: ['un éléphant', 'un lion', 'un chameau', 'un ours'], ok: 0 }
  ],
  carte: { nom: 'Ivan Krylov', dates: '1769-1844', fait: 'Surnommé le « La Fontaine russe », il a écrit plus de deux cents fables, dont beaucoup de vers sont devenus des proverbes en Russie.' }
});
