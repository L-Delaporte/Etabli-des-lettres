/** Fiche complète : L'Ami Fritz (Erckmann-Chatrian). */
LettresBank.fiche('ami-fritz', {
  auteur: [
    'Derrière le nom d\'Erckmann-Chatrian se cachent deux amis lorrains. Émile Erckmann naît à Phalsbourg en 1822, Alexandre Chatrian en 1826, dans un village des Vosges, non loin de là. Ils se rencontrent en 1847 à Phalsbourg, où Chatrian surveille les élèves du collège.',
    'Ils décident d\'écrire ensemble et de tout signer de leurs deux noms. Erckmann invente et rédige surtout les histoires ; Chatrian les relit, les corrige et s\'occupe des éditeurs et du théâtre. Beaucoup de lecteurs croyaient qu\'il s\'agissait d\'un seul écrivain !',
    'L\'Ami Fritz paraît en 1864. Les deux auteurs y peignent la vie d\'une petite ville imaginaire, Hunebourg, située dans le Palatinat bavarois, une région allemande toute proche de l\'Alsace, et des fermes qui l\'entourent : les saisons, les fêtes, la musique, les gens simples.',
    'Le roman devient une pièce de théâtre jouée à la Comédie-Française en 1876, puis un opéra du compositeur italien Mascagni en 1891. Pour beaucoup de lecteurs, il est devenu le symbole d\'une vie paisible et souriante, et beaucoup l\'associent à l\'Alsace toute proche.'
  ],
  avant: {
    resume: 'À Hunebourg, Fritz Kobus vit de ses rentes, entouré de ses amis, et tient avant tout à sa tranquillité. Le mariage ? Très peu pour lui ! Son vieil ami le rabbin David Sichel, qui aime arranger des mariages, est persuadé du contraire. Les deux amis se lancent un pari.',
    conseils: [
      'Le roman se lit tranquillement, au rythme des saisons : ne cherche pas l\'action, profite des scènes de vie.',
      'Chaque chapitre forme une petite scène complète : lis-en un par soir, sans te presser.',
      'Repère les fêtes, les musiques et les paysages : les auteurs adorent décrire la vie quotidienne des petites villes et des campagnes.',
      'Les dialogues entre Fritz et David sont pleins d\'humour : lis-les à voix haute, en donnant une voix à chacun.'
    ],
    personnages: [
      { nom: 'Fritz Kobus', alias: '« l\'ami Fritz »', role: 'Célibataire aisé et généreux, qui aime ses habitudes, ses amis et sa tranquillité.', emoji: '😊' },
      { nom: 'David Sichel', alias: 'le vieux rabbin', role: 'Ami de la famille Kobus depuis toujours. Malicieux et sage, il adore taquiner Fritz.', emoji: '📖' },
      { nom: 'Suzel', alias: 'la fille du fermier Christel', role: 'Jeune fille simple, gaie et travailleuse, qui vit à la ferme de Fritz.', emoji: '🍒' },
      { nom: 'Christel', alias: 'le fermier de Fritz', role: 'Paysan honnête qui cultive la ferme de la famille Kobus, à la campagne.', emoji: '🧑‍🌾' },
      { nom: 'Iôsef', alias: 'le violoniste bohémien', role: 'Musicien voyageur que Fritz a aidé autrefois, et qui lui garde une grande reconnaissance.', emoji: '🎻' }
    ],
    glossaire: [
      { mot: 'rabbin', def: 'chef religieux et savant d\'une communauté juive, qui enseigne et conseille' },
      { mot: 'rentier', def: 'personne qui vit de l\'argent que lui rapportent ses biens, sans avoir besoin de travailler' },
      { mot: 'fermier', def: 'paysan qui cultive la terre d\'un propriétaire et lui verse une part de ce qu\'il gagne' },
      { mot: 'bohémien', def: 'autrefois, nom donné aux gens du voyage, qui allaient de ville en ville' },
      { mot: 'anabaptiste', def: 'membre d\'une communauté chrétienne protestante, connue pour sa vie simple et travailleuse' }
    ]
  },
  pendant: [
    { partie: 'La vie à Hunebourg', reperes: 'Les premiers chapitres montrent les habitudes de Fritz, ses amis et ses discussions avec David. Observe comment les auteurs font rire avec de petites manies du quotidien.' },
    { partie: 'À la ferme', reperes: 'Fritz part à la campagne, à la ferme de Meisenthâl. Note les travaux des champs, les fleurs, les arbres fruitiers : le paysage change, et Fritz aussi peut-être.' },
    { partie: 'Les derniers chapitres', reperes: 'Fritz se pose des questions qu\'il évitait jusque-là. Observe comment son humeur change, et comment ses amis le regardent.' }
  ],
  apres: {
    questions: [
      'Fritz tient beaucoup à ses habitudes. Est-ce une force ou une faiblesse, à ton avis ?',
      'Quel personnage aimerais-tu avoir comme ami, et pourquoi ?',
      'Quelle scène de la vie à la campagne t\'a donné le plus envie d\'y être ?'
    ],
    aime: [
      { id: 'lettres-moulin', pourquoi: 'Encore des gens simples, des paysages et beaucoup de tendresse, cette fois sous le soleil de Provence.' },
      { id: 'petite-fadette', pourquoi: 'Si c\'est l\'histoire de cœur à la campagne qui t\'a plu : deux jumeaux et une jeune fille mal aimée du village.' }
    ],
    pasaime: [
      { id: 'trois-hommes-bateau', pourquoi: 'Trop calme ? Trois amis et un chien remontent la Tamise en barque, et tout tourne à la catastrophe… pour rire.' },
      { id: 'ronya', pourquoi: 'Envie d\'aventure ? Une fille de brigands grandit libre dans une grande forêt et se fait un ami inattendu.' }
    ]
  },
  quiz: [
    { q: 'Que Fritz met-il en jeu dans son pari avec David ?', choix: ['son coin de vigne', 'sa plus belle pipe', 'son cheval de selle', 'sa maison de ville'], ok: 0 },
    { q: 'Qui est Suzel ?', choix: ['la fille du fermier de Fritz', 'la sœur de Fritz', 'la nièce du rabbin', 'une musicienne voyageuse'], ok: 0 },
    { q: 'De quel instrument joue Iôsef ?', choix: ['du violon', 'de la flûte', 'du piano', 'de l\'accordéon'], ok: 0 }
  ],
  carte: { nom: 'Émile Erckmann et Alexandre Chatrian', dates: 'XIXe siècle', fait: 'Émile Erckmann (1822-1899) et Alexandre Chatrian (1826-1890) ont signé ensemble des dizaines de romans et de contes pendant une quarantaine d\'années.' }
});
