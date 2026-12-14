/** Fiche complète : Harry Potter à l'école des sorciers (J. K. Rowling). */
LettresBank.fiche('harry-potter', {
  auteur: [
    'Joanne Rowling naît en 1965 en Angleterre, près de Bristol. Enfant, elle invente déjà des histoires qu\'elle raconte à sa petite sœur. Plus tard, elle étudie le français et les langues anciennes.',
    'En 1990, coincée dans un train en retard entre Manchester et Londres, elle imagine soudain un jeune garçon qui ne sait pas encore qu\'il est sorcier. Elle passe ensuite plusieurs années à construire son monde, ses règles et ses personnages.',
    'Elle termine le roman à Édimbourg, en Écosse, en écrivant souvent dans des cafés, avec sa petite fille endormie à côté. Plusieurs éditeurs refusent le manuscrit avant qu\'il soit enfin accepté. Le livre paraît à Londres en 1997.',
    'On lui conseille de signer avec des initiales plutôt qu\'avec son prénom. Elle ajoute un K, pour Kathleen, le prénom de sa grand-mère. En France, le roman paraît en 1998, traduit par Jean-François Ménard.'
  ],
  avant: {
    resume: 'Harry Potter vit chez son oncle et sa tante, qui ne l\'aiment pas beaucoup, dans un placard sous l\'escalier. Il ne se doute de rien jusqu\'au jour où des lettres mystérieuses commencent à arriver pour lui. Ses onze ans approchent, et sa vie va changer.',
    conseils: [
      'Les premiers chapitres chez les Dursley sont un peu tristes, mais très drôles aussi. Accroche-toi : la magie arrive vite.',
      'Le livre invente beaucoup de mots. Pas de panique : ils s\'expliquent au fil de l\'histoire, et tu les retiendras sans effort.',
      'Ce tome se lit seul. Si tu as aimé, la suite t\'attend, mais évite qu\'on te la raconte : les surprises font tout le plaisir.',
      'Si tu as vu un film, essaie de te faire tes propres images : le livre contient bien plus de détails.'
    ],
    personnages: [
      { nom: 'Harry Potter', alias: 'un garçon élevé par son oncle et sa tante', role: 'Modeste et courageux, il ignore tout de son passé. Il va découvrir un monde dont il n\'avait jamais entendu parler.', emoji: '🧒' },
      { nom: 'Les Dursley', alias: 'l\'oncle Vernon, la tante Pétunia et leur fils Dudley', role: 'Une famille qui tient par-dessus tout à paraître parfaitement normale, et qui gâte son fils sans limite.', emoji: '🏠' },
      { nom: 'Rubeus Hagrid', alias: 'le gardien des clés de l\'école', role: 'Un homme au grand cœur, un peu maladroit, qui adore les créatures étranges et magiques.', emoji: '🗝️' },
      { nom: 'Ron Weasley', alias: 'le premier ami de Harry', role: 'Un garçon drôle et loyal, qui vient d\'une famille de sorciers très nombreuse.', emoji: '🧡' },
      { nom: 'Hermione Granger', alias: 'une élève de première année', role: 'Elle a lu tous les livres de classe avant la rentrée et connaît les réponses à tout.', emoji: '📖' },
      { nom: 'Albus Dumbledore', alias: 'le directeur de l\'école', role: 'Un vieux sorcier respecté de tous, plein de sagesse et d\'humour.', emoji: '🧙' }
    ],
    glossaire: [
      { mot: 'Moldu', def: 'mot inventé du roman pour désigner une personne qui n\'a aucun pouvoir magique' },
      { mot: 'Poudlard', def: 'le nom de l\'école de sorcellerie, installée dans un grand château' },
      { mot: 'baguette magique', def: 'petit bâton de bois qui sert aux sorciers à lancer leurs sorts' },
      { mot: 'pensionnat', def: 'école où les élèves vivent et dorment pendant l\'année scolaire' }
    ]
  },
  pendant: [
    { partie: 'Chez les Dursley', reperes: 'Les premiers chapitres montrent la vie de Harry chez son oncle et sa tante. Observe tous les petits signes étranges qui se produisent autour de lui. Que se passe-t-il quand il est en colère ou qu\'il a peur ?' },
    { partie: 'Vers le monde des sorciers', reperes: 'Une rue cachée, des boutiques étonnantes, un train qui part d\'un quai introuvable… Note tout ce que Harry découvre pour la première fois. Qu\'est-ce qui t\'aurait le plus surpris ?' },
    { partie: 'La vie à l\'école', reperes: 'Les cours, les professeurs, les amitiés et les rivalités. Observe comment Harry, Ron et Hermione apprennent à se connaître, et garde l\'œil ouvert : certains détails comptent pour la suite.' }
  ],
  apres: {
    questions: [
      'Harry découvre qu\'il appartient à un monde dont il ignorait tout. Qu\'aurais-tu ressenti à sa place ?',
      'Ron et Hermione sont très différents. Qu\'est-ce qui fait, selon toi, une vraie amitié ?',
      'Si tu entrais à l\'école des sorciers, quel cours aimerais-tu le plus suivre ? Pourquoi ?'
    ],
    aime: [
      { id: 'academie-kleks', pourquoi: 'Une autre école magique, polonaise cette fois, dirigée par un professeur extraordinaire.' },
      { id: 'ronya', pourquoi: 'Une amitié qui naît entre deux enfants que tout oppose, dans une forêt peuplée de créatures étranges.' }
    ],
    pasaime: [
      { id: 'deux-lotte', pourquoi: 'Trop de magie ? Deux fillettes découvrent en colonie de vacances qu\'elles se ressemblent comme deux gouttes d\'eau.' },
      { id: 'emile-detectives', pourquoi: 'Trop long ? Une enquête rapide et drôle, menée par une bande d\'enfants dans Berlin.' }
    ]
  },
  quiz: [
    { q: 'Que fabrique l\'entreprise que dirige l\'oncle Vernon ?', choix: ['des perceuses', 'des voitures', 'des aspirateurs', 'des tondeuses'], ok: 0 },
    { q: 'Quel cadeau Hagrid fait-il à Harry pour son premier Noël à l\'école ?', choix: ['une flûte en bois', 'une écharpe rouge', 'un petit chaudron', 'une boussole'], ok: 0 },
    { q: 'Comment s\'appelle l\'esprit frappeur qui sème le désordre au château ?', choix: ['Peeves', 'Rusard', 'Firenze', 'Ollivander'], ok: 0 }
  ],
  carte: { nom: 'J. K. Rowling', dates: 'née en 1965', fait: 'L\'idée de Harry lui est venue en 1990, dans un train en retard entre Manchester et Londres.' }
});
