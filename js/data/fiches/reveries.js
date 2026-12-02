/** Fiche complète : Les Rêveries du promeneur solitaire (Jean-Jacques Rousseau). */
LettresBank.fiche('reveries', {
  auteur: [
    'Jean-Jacques Rousseau naît à Genève en 1712, dans une famille d\'horlogers. Il apprend presque tout seul, en lisant. Avant d\'être écrivain, il est musicien : il compose un opéra, Le Devin du village, et gagne longtemps sa vie en copiant des partitions.',
    'Ses livres le rendent célèbre dans toute l\'Europe, mais certains, comme Émile, sont condamnés. Il doit quitter la France et vit plusieurs années en exil. En 1765, il passe quelques semaines heureuses sur l\'île de Saint-Pierre, au milieu du lac de Bienne, en Suisse.',
    'Revenu à Paris, il vit simplement et part souvent marcher dans la campagne pour herboriser. Vers 1776, il commence à écrire ces promenades, parfois en notant ses idées au dos de cartes à jouer. Il les écrit pour lui seul, sans penser à les publier.',
    'Il meurt en 1778 à Ermenonville, avant d\'avoir terminé la dixième promenade. Le livre paraît en 1782. Sa façon de mêler la nature et les sentiments a beaucoup inspiré les poètes romantiques du siècle suivant.'
  ],
  avant: {
    resume: 'À plus de soixante ans, Rousseau a pris l\'habitude de marcher seul autour de Paris. Pendant ces promenades, il observe les plantes, se souvient de sa vie et se demande ce qu\'est un bonheur vrai et durable. Puis il écrit ce qu\'il a pensé en marchant.',
    conseils: [
      'Ce n\'est pas un roman : il n\'y a pas d\'intrigue. Lis une promenade à la fois, comme on fait une balade.',
      'Commence, si tu veux, par la cinquième promenade, au bord du lac de Bienne : c\'est la plus célèbre et la plus lumineuse.',
      'Les phrases sont longues et musicales. Lis-en quelques-unes à voix haute pour sentir leur rythme.',
      'Rousseau se plaint parfois de ceux qui l\'ont blessé. Tu peux lire ces pages plus vite pour retrouver ses moments de paix.'
    ],
    personnages: [
      { nom: 'Rousseau', alias: 'le promeneur, qui dit « je »', role: 'Un vieil écrivain qui marche, observe la nature et parle sincèrement de lui-même.', emoji: '🚶' },
      { nom: 'Les plantes', alias: 'sa passion d\'herboriste', role: 'Mousses, fleurs et herbes des chemins : Rousseau les cueille, les étudie et les range dans son herbier.', emoji: '🌿' },
      { nom: 'Plutarque', alias: 'son auteur préféré', role: 'Un écrivain grec de l\'Antiquité que Rousseau relit encore et qui l\'aide à réfléchir.', emoji: '📜' }
    ],
    glossaire: [
      { mot: 'herboriser', def: 'cueillir des plantes sauvages pour les étudier et les classer' },
      { mot: 'herbier', def: 'collection de plantes séchées, aplaties et classées dans des cahiers' },
      { mot: 'botaniste', def: 'savant qui étudie les plantes' },
      { mot: 'rêverie', def: 'moment où l\'esprit vagabonde librement, sans chercher de but précis' }
    ]
  },
  pendant: [
    { partie: 'Promenades 1 et 2', reperes: 'Rousseau explique pourquoi il écrit, puis raconte une promenade d\'automne dans la campagne autour de Paris. Observe comment il décrit la saison et ce qu\'elle lui fait ressentir.' },
    { partie: 'Promenades 3 et 4', reperes: 'Deux promenades de réflexion : qu\'a-t-il appris au cours de sa vie ? Que veut dire être sincère ? Note une idée avec laquelle tu es d\'accord, et une qui te fait hésiter.' },
    { partie: 'Promenade 5', reperes: 'Le souvenir de l\'île de Saint-Pierre, sur le lac de Bienne. Barque, eau, plantes, journées sans horaires : cherche ce qui rend Rousseau si heureux dans ce lieu.' },
    { partie: 'Promenades 6 et 7', reperes: 'Rousseau parle de la bonté, puis de sa passion pour la botanique. Regarde comment une simple fleur peut l\'occuper et le rendre heureux.' },
    { partie: 'Promenades 8 à 10', reperes: 'Les dernières promenades parlent de paix intérieure, de souvenirs et de jeunesse. La dixième, qui évoque Mme de Warens, l\'amie de sa jeunesse, est restée inachevée : lis-la comme une page de carnet.' }
  ],
  apres: {
    questions: [
      'Rousseau trouve le bonheur dans des choses très simples. Quels sont tes propres moments de « rêverie » ?',
      'Marcher seul aide-t-il à mieux penser ? As-tu déjà eu une idée importante en te promenant ?',
      'Si tu devais décrire un lieu où tu as été heureux, lequel choisirais-tu, et quels détails garderais-tu ?'
    ],
    passage: { texte: 'Me voici donc seul sur la terre, n\'ayant plus de frère, de prochain, d\'ami, de société que moi-même.', sens: 'La toute première phrase du livre. Rousseau se sent seul, mais il décide de faire de cette solitude un temps pour se connaître et pour écrire.' },
    aime: [
      { id: 'walden', pourquoi: 'Un autre écrivain qui choisit la solitude et la nature, cette fois dans une cabane au bord d\'un lac américain.' },
      { id: 'sente-etroite', pourquoi: 'Le poète Bashô marche à travers le Japon et note en prose et en poèmes ce que le chemin lui fait sentir.' }
    ],
    pasaime: [
      { id: 'voyage-ane', pourquoi: 'Trop de réflexions ? Une vraie marche dans les Cévennes, racontée avec humour, avec une ânesse têtue.' },
      { id: 'lettres-moulin', pourquoi: 'Envie d\'histoires ? Des récits courts et souriants, au soleil de la Provence.' }
    ]
  },
  quiz: [
    { q: 'Combien de promenades le livre compte-t-il ?', choix: ['dix', 'cinq', 'sept', 'douze'], ok: 0 },
    { q: 'Sur quel lac se trouve l\'île de Saint-Pierre, où Rousseau a été si heureux ?', choix: ['le lac de Bienne', 'le lac Léman', 'le lac d\'Annecy', 'le lac de Côme'], ok: 0 },
    { q: 'Quelle activité occupe Rousseau pendant ses promenades ?', choix: ['étudier les plantes', 'pêcher à la ligne', 'peindre des paysages', 'chasser le gibier'], ok: 0 }
  ],
  carte: { nom: 'Jean-Jacques Rousseau', dates: '1712-1778', fait: 'Musicien autant qu\'écrivain, il a composé un opéra, Le Devin du village, et a longtemps gagné sa vie en copiant des partitions.' }
});
