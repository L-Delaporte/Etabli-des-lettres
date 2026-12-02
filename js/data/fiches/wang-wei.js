/** Fiche complète : Poèmes (Wang Wei). */
LettresBank.fiche('wang-wei', {
  auteur: [
    'Wang Wei naît vers 700, sous la dynastie des Tang, l\'âge d\'or de la poésie chinoise. Il vit à la même époque que Li Bai et Du Fu. Très doué, il est à la fois poète, peintre et musicien.',
    'Jeune, il réussit le difficile concours qui permet de servir l\'empereur. Il fait carrière à la capitale, Chang\'an, mais il aime surtout se retirer dans sa maison de campagne, au bord de la rivière Wang, dans les montagnes au sud-est de la ville.',
    'Là, avec son ami le poète Pei Di, il écrit une suite de petits poèmes : chacun décrit un lieu du domaine, une colline, un bois de bambous, un ruisseau. Bouddhiste fervent, il y cherche le calme et le silence.',
    'Ses peintures originales sont aujourd\'hui perdues, mais elles ont inspiré des générations d\'artistes chinois. Trois siècles plus tard, le poète Su Shi a résumé son art : dans ses poèmes il y a des peintures, et dans ses peintures il y a des poèmes.'
  ],
  avant: {
    resume: 'Une montagne déserte où l\'on entend des voix sans voir personne. La lune qui se lève au-dessus d\'un ruisseau. Un ami qui part vers l\'ouest. En quatre vers, Wang Wei peint un paysage et fait sentir le silence qui l\'entoure.',
    conseils: [
      'Les poèmes sont très courts : lis-en un, ferme les yeux et imagine la scène comme un tableau, avant de passer au suivant.',
      'Choisis une édition qui donne le texte chinois en face de la traduction, avec des notes sur les lieux et les plantes.',
      'Compare deux traductions du même poème : chaque traducteur fait des choix différents, et c\'est passionnant.',
      'Regarde aussi des peintures chinoises de montagnes et d\'eau : tu comprendras mieux le regard du poète.'
    ],
    personnages: [
      { nom: 'Wang Wei', alias: 'le poète-peintre, qui dit « je » dans les poèmes', role: 'Un homme qui aime la montagne, la musique et la solitude, et qui regarde la nature avec patience.', emoji: '🖌️' },
      { nom: 'Pei Di', alias: 'son ami poète', role: 'Il partage les promenades de Wang Wei au bord de la rivière Wang et répond à ses poèmes.', emoji: '🤝' },
      { nom: 'La montagne', alias: 'le décor de presque tous les poèmes', role: 'Vide, silencieuse, changeante selon les saisons : elle est le vrai personnage principal.', emoji: '⛰️' },
      { nom: 'L\'ami qui part', alias: 'le voyageur des poèmes d\'adieu', role: 'Un compagnon envoyé loin de la capitale, à qui le poète dit au revoir.', emoji: '🐎' }
    ],
    glossaire: [
      { mot: 'quatrain', def: 'poème ou strophe de quatre vers' },
      { mot: 'dynastie Tang', def: 'famille d\'empereurs qui a régné sur la Chine de 618 à 907, époque des plus grands poètes chinois' },
      { mot: 'bouddhisme', def: 'religion et sagesse venues de l\'Inde, qui enseignent le calme de l\'esprit et le détachement' },
      { mot: 'ermitage', def: 'maison isolée où l\'on vit seul, loin du monde, pour méditer' }
    ]
  },
  pendant: [
    { partie: 'La rivière Wang', reperes: 'Commence par les petits poèmes sur les lieux du domaine. Lis celui de la montagne déserte où un rayon du soir éclaire la mousse, puis celui du poète assis seul dans les bambous. Note les sons et les lumières.' },
    { partie: 'Les saisons dans la montagne', reperes: 'Lis les poèmes du printemps et de l\'automne : fleurs qui tombent la nuit, pluie fraîche, lune entre les pins, source sur les pierres. Observe combien le poète se fait discret devant le paysage.' },
    { partie: 'L\'amitié et les adieux', reperes: 'Lis le poème d\'adieu à un ami qui part vers l\'ouest, au-delà de la passe de Yang, et celui écrit à dix-sept ans, loin de ses frères, un jour de fête. Regarde comment un détail suffit à dire la tendresse.' }
  ],
  apres: {
    questions: [
      'Quel poème as-tu préféré ? Si tu devais le dessiner, que mettrais-tu sur ta feuille ?',
      'Wang Wei aime le silence et la solitude. Y a-t-il un endroit où tu aimes, toi aussi, être seul et au calme ?',
      'Essaie d\'écrire quatre vers sur un paysage, sans dire ce que tu ressens. Le lecteur le devine-t-il quand même ?'
    ],
    aime: [
      { id: 'poemes-li-bai', pourquoi: 'Son grand contemporain : la même Chine des Tang, mais un poète voyageur, plus joyeux et plus fougueux.' },
      { id: 'notes-chevet', pourquoi: 'Une dame de la cour du Japon note les saisons, les lumières et les petits bonheurs, avec la même finesse.' }
    ],
    pasaime: [
      { id: 'botchan', pourquoi: 'Trop contemplatif ? Un jeune professeur au caractère explosif débarque dans une petite ville du Japon.' },
      { id: 'voyage-ane', pourquoi: 'Envie d\'une histoire ? Stevenson traverse les Cévennes à pied avec une ânesse têtue, plein d\'humour.' }
    ]
  },
  quiz: [
    { q: 'Dans le poème de la montagne déserte, sur quoi brille le soleil du soir ?', choix: ['sur la mousse', 'sur un lac', 'sur la neige', 'sur un toit'], ok: 0 },
    { q: 'Avec quel ami Wang Wei a-t-il écrit des poèmes sur le domaine de la rivière Wang ?', choix: ['Pei Di', 'Li Bai', 'Du Fu', 'Su Shi'], ok: 0 },
    { q: 'En plus d\'être poète, Wang Wei était aussi…', choix: ['peintre', 'astronome', 'général', 'marchand'], ok: 0 }
  ],
  carte: { nom: 'Wang Wei', dates: 'VIIIe siècle', fait: 'Poète, peintre et musicien, il a été surnommé « le Bouddha de la poésie » pour le calme et la paix de ses vers.' }
});
