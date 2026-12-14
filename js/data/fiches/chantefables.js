/** Fiche complète : Chantefables et Chantefleurs (Robert Desnos). */
LettresBank.fiche('chantefables', {
  auteur: [
    'Robert Desnos naît à Paris en 1900. Jeune homme, il rejoint les surréalistes, des poètes et des peintres qui veulent libérer l\'imagination et jouer avec les mots. Il devient ensuite journaliste et invente des émissions de radio très populaires.',
    'Pendant la Seconde Guerre mondiale, alors que la France est occupée, il écrit pour les enfants de petits poèmes joyeux, faciles à retenir. Ses Chantefables paraissent en 1944 : des poèmes faits pour être dits ou chantés.',
    'Desnos est aussi un résistant. Il est arrêté en 1944 et ne revient pas de la guerre. Ses Chantefleurs, consacrées aux fleurs, paraissent quelques années plus tard et rejoignent les Chantefables.',
    'Ces poèmes sont devenus des classiques de l\'école. Beaucoup ont été mis en musique et sont chantés dans les classes depuis des générations.'
  ],
  avant: {
    resume: 'Une fourmi géante qui parle plusieurs langues, un pélican qui pond des œufs sans fin, un brochet, un zèbre, un escargot… puis des fleurs qui ont chacune leur caractère. Chaque poème est un petit numéro de fantaisie, court, rythmé et plein de malice.',
    conseils: [
      'Ces poèmes sont faits pour être dits : lis-les à voix haute, et même chante-les si l\'envie te prend.',
      'Ne lis pas tout d\'un coup. Picore un ou deux poèmes par jour, comme des bonbons.',
      'Choisis un poème que tu aimes et apprends-le par cœur : avec les rimes et le rythme, il se retient tout seul.',
      'Repère les jeux de mots et les rimes inattendues. Desnos adore faire rimer des mots qui n\'ont rien à voir.'
    ],
    personnages: [
      { nom: 'La fourmi', alias: 'une fourmi pas comme les autres', role: 'Elle est immense et fait des choses que personne n\'a jamais vues. Le poème le plus célèbre du recueil.', emoji: '🐜' },
      { nom: 'Le pélican', alias: 'l\'oiseau de Jonathan', role: 'Un capitaine rapporte un pélican de voyage, et l\'affaire prend vite des proportions comiques.', emoji: '🥚' },
      { nom: 'Les bêtes du recueil', alias: 'brochet, zèbre, escargot, sauterelle…', role: 'Une ménagerie de poche, des animaux d\'eau, de terre et d\'air, croqués en quelques vers.', emoji: '🦓' },
      { nom: 'Les fleurs', alias: 'les Chantefleurs, une fleur par poème', role: 'Dans la seconde partie, les fleurs ont chacune leur poème, leur humeur et leur fantaisie.', emoji: '🌻' }
    ],
    glossaire: [
      { mot: 'fable', def: 'petit récit, souvent en vers, où des animaux parlent et agissent comme des humains' },
      { mot: 'rime', def: 'retour du même son à la fin de deux vers ou plus' },
      { mot: 'refrain', def: 'groupe de vers qui revient plusieurs fois dans un poème ou une chanson' },
      { mot: 'surréaliste', def: 'artiste d\'un mouvement des années 1920 qui laisse parler le rêve et l\'imagination la plus libre' }
    ]
  },
  pendant: [
    { partie: 'Les Chantefables', reperes: 'Les poèmes d\'animaux. Commence par La Fourmi et Le Pélican, les plus connus. Remarque comme chaque poème part d\'une idée simple pour arriver à quelque chose de complètement fou.' },
    { partie: 'Les Chantefleurs', reperes: 'Les poèmes de fleurs. Le ton est parfois plus doux. Cherche à quoi Desnos compare chaque fleur, et quelle personnalité il lui donne.' },
    { partie: 'Ton choix', reperes: 'Relis tes trois poèmes préférés à voix haute. Essaie de taper le rythme avec la main : tu verras que les vers marchent presque comme une chanson.' }
  ],
  apres: {
    questions: [
      'Quel poème t\'a le plus fait rire ? Qu\'est-ce qui le rend si drôle ?',
      'Desnos mélange le vrai et l\'impossible. Pourquoi, à ton avis, ces idées absurdes nous font-elles autant plaisir ?',
      'Si tu écrivais ta propre chantefable, quel animal ou quelle fleur choisirais-tu ?'
    ],
    aime: [
      { id: 'fables', pourquoi: 'Les plus célèbres poèmes d\'animaux de la langue française, à dire et à apprendre, avec une petite leçon au bout.' },
      { id: 'histoires-telephone', pourquoi: 'De petites histoires pleines de jeux de mots et d\'idées folles, à lire une par une, comme ces poèmes.' }
    ],
    pasaime: [
      { id: 'histoires-naturelles', pourquoi: 'Tu préfères la prose ? De très courts portraits d\'animaux, drôles et justes, sans rimes.' },
      { id: 'chat-perche', pourquoi: 'Envie d\'une vraie histoire ? Deux fillettes et les bêtes de leur ferme, qui parlent et font des bêtises.' }
    ]
  },
  quiz: [
    { q: 'Quel est le métier de Jonathan, dans Le Pélican ?', choix: ['capitaine', 'boulanger', 'jardinier', 'facteur'], ok: 0 },
    { q: 'De quoi parlent surtout les Chantefleurs ?', choix: ['des fleurs', 'des étoiles', 'des saisons', 'des oiseaux'], ok: 0 },
    { q: 'Quelles langues parle la fourmi de dix-huit mètres ?', choix: ['le français, le latin et le javanais', 'l\'anglais, le russe et le chinois', 'l\'italien, le grec et l\'arabe', 'l\'espagnol, l\'allemand et le turc'], ok: 0 }
  ],
  carte: { nom: 'Robert Desnos', dates: '1900-1945', fait: 'Poète surréaliste, il a aussi été un homme de radio, et ses émissions des années 1930 ont eu un grand succès.' }
});
