/** Fiche complète : Le Petit Prince (Antoine de Saint-Exupéry). */
LettresBank.fiche('petit-prince', {
  auteur: [
    'Antoine de Saint-Exupéry naît à Lyon en 1900. Il devient pilote : dans les années 1920, il transporte le courrier en avion vers l\'Afrique, puis en Amérique du Sud. Il a lui-même connu les pannes dans le désert.',
    'Pendant la Seconde Guerre mondiale, il quitte la France, vaincue en 1940, et vit en exil à New York. C\'est là qu\'il écrit Le Petit Prince, en 1942. Le livre paraît en 1943 aux États-Unis, en anglais et en français. Saint-Exupéry disparaît en 1944, au cours d\'une mission aérienne.',
    'Le livre ne paraît en France qu\'en 1946, après la guerre. Il est dédié à son ami Léon Werth, resté en France pendant l\'Occupation.',
    'C\'est l\'un des livres les plus traduits au monde, dans plusieurs centaines de langues. Enfants comme adultes le lisent et le relisent.'
  ],
  avant: {
    resume: 'Un aviateur est tombé en panne en plein Sahara, seul, loin de tout. Il doit réparer son moteur avec très peu d\'eau. Au lever du jour, un petit garçon apparaît et lui demande un dessin. D\'où vient cet enfant, au milieu du désert ?',
    conseils: [
      'Le livre est court : tu peux le lire en une ou deux soirées. Mais prends ton temps, chaque chapitre se savoure.',
      'Certaines phrases ont l\'air simples mais cachent une idée profonde. Note celles qui te font réfléchir.',
      'Relis-le dans quelques années : beaucoup de lecteurs disent qu\'on n\'y découvre pas les mêmes choses à chaque âge.'
    ],
    personnages: [
      { nom: 'L\'aviateur', alias: 'c\'est lui qui raconte', role: 'Un pilote en panne dans le désert. Enfant, il aimait dessiner, mais les adultes ne le comprenaient pas.', emoji: '✈️' },
      { nom: 'Le petit prince', alias: 'un mystérieux petit garçon', role: 'Curieux de tout, il pose beaucoup de questions et veut toujours une réponse.', emoji: '🌟' },
      { nom: 'La rose', alias: 'la fleur de sa planète', role: 'Une fleur unique, un peu orgueilleuse, que le petit prince soigne avec attention.', emoji: '🌹' }
    ],
    glossaire: [
      { mot: 'astéroïde', def: 'petit corps rocheux qui tourne autour du Soleil, bien plus petit qu\'une planète' },
      { mot: 'baobab', def: 'arbre d\'Afrique au tronc énorme, qui peut devenir gigantesque' },
      { mot: 'réverbère', def: 'lampe placée en haut d\'un poteau pour éclairer une rue la nuit' },
      { mot: 'aviateur', def: 'personne qui pilote un avion' }
    ]
  },
  pendant: [
    { partie: 'Le pilote et l\'enfant', reperes: 'L\'aviateur se souvient de son enfance, puis raconte sa panne et sa rencontre avec le petit prince. Petit à petit, il apprend d\'où vient l\'enfant. Remarque tout ce que le narrateur pense des adultes.' },
    { partie: 'La rose', reperes: 'Le petit prince raconte sa vie sur sa planète et l\'arrivée d\'une fleur pas comme les autres. Demande-toi ce que chacun attend de l\'autre.' },
    { partie: 'De planète en planète', reperes: 'Le petit prince visite des astéroïdes voisins : un roi, un vaniteux, un businessman, un allumeur de réverbères, un géographe… Chacun vit seul avec son idée fixe. Lequel te paraît le plus absurde ? Lequel le plus attachant ?' },
    { partie: 'Sur la Terre', reperes: 'Le petit prince arrive sur notre planète et fait de nouvelles rencontres. Certaines conversations sont devenues très célèbres : lis-les lentement, et note l\'idée qui te touche le plus.' }
  ],
  apres: {
    questions: [
      'Le narrateur pense que les adultes oublient ce qui compte. Es-tu d\'accord avec lui ?',
      'Quelle planète visitée par le petit prince t\'a le plus marqué, et pourquoi ?',
      'Ce livre parle beaucoup d\'amitié. Qu\'est-ce qui, pour toi, fait un véritable ami ?'
    ],
    aime: [
      { id: 'oiseau-bleu', pourquoi: 'Un autre conte poétique : deux enfants partent chercher le bonheur dans des pays merveilleux.' },
      { id: 'momo', pourquoi: 'Une petite fille qui sait écouter défend ce qui compte vraiment face à des adultes pressés.' }
    ],
    pasaime: [
      { id: 'kensuke', pourquoi: 'Trop rêveur ? Ici, une belle histoire d\'amitié et de survie sur une île du Pacifique.' },
      { id: 'riviere-envers', pourquoi: 'Envie de plus d\'action ? Un garçon part à travers des contrées étranges, de surprise en surprise.' }
    ]
  },
  quiz: [
    { q: 'Où l\'aviateur est-il tombé en panne ?', choix: ['dans le désert du Sahara', 'au milieu de l\'océan', 'en haut d\'une montagne', 'dans une forêt tropicale'], ok: 0 },
    { q: 'Quel est le nom de l\'astéroïde d\'où vient le petit prince ?', choix: ['B 612', 'A 205', 'C 318', 'D 740'], ok: 0 },
    { q: 'Quelle fleur le petit prince a-t-il laissée sur sa planète ?', choix: ['une rose', 'une tulipe', 'un tournesol', 'une marguerite'], ok: 0 }
  ],
  carte: { nom: 'Antoine de Saint-Exupéry', dates: '1900-1944', fait: 'Pilote de la poste aérienne, il a survolé le Sahara et la cordillère des Andes. Ses vols ont nourri ses livres.' }
});
