/** Fiche complète : Les Aventures du baron de Münchhausen (Rudolf Erich Raspe et Gottfried August Bürger). */
LettresBank.fiche('munchhausen', {
  auteur: [
    'Le baron de Münchhausen a vraiment existé. Cet officier allemand a servi dans l\'armée russe, puis il est rentré vivre sur ses terres, à Bodenwerder, en Allemagne. À table, il amusait ses invités en racontant ses campagnes avec d\'incroyables exagérations.',
    'Ses récits circulent et finissent par être publiés. En 1785, un savant allemand installé en Angleterre, Rudolf Erich Raspe, fait paraître en anglais, sans signer, un petit livre de ses aventures.',
    'L\'année suivante, le poète allemand Gottfried August Bürger le traduit en allemand et l\'enrichit de nouvelles aventures. Le livre connaît un immense succès, mais le vrai baron n\'apprécie pas du tout de voir son nom attaché à ces vantardises.',
    'En 1862, une édition française illustrée par Gustave Doré rend le baron célèbre en France. Depuis, son nom désigne le menteur le plus extravagant et le plus sympathique de la littérature.'
  ],
  avant: {
    resume: 'Un vieux baron, entouré de ses amis, raconte ses voyages en Russie, ses campagnes militaires et ses expéditions lointaines. Chaque histoire est plus incroyable que la précédente. Et le baron insiste : tout est parfaitement vrai.',
    conseils: [
      'Les aventures sont courtes et indépendantes : tu peux en lire une seule à la fois.',
      'Le plaisir vient du ton très sérieux du baron : lis-le à voix haute, comme un orateur sûr de lui.',
      'Cherche une édition illustrée par Gustave Doré : ses gravures prennent les exagérations au pied de la lettre.',
      'Amuse-toi à repérer le moment précis où chaque histoire bascule dans l\'impossible.'
    ],
    personnages: [
      { nom: 'Le baron de Münchhausen', alias: 'c\'est lui qui raconte', role: 'Un gentilhomme voyageur, chasseur et soldat, persuadé d\'être le plus habile et le plus honnête des hommes.', emoji: '🎩' },
      { nom: 'Son cheval', alias: 'fidèle monture du baron', role: 'Un cheval fougueux qui suit son maître dans les situations les plus invraisemblables.', emoji: '🐎' },
      { nom: 'Les auditeurs', alias: 'les amis du baron, réunis à table', role: 'Ils écoutent les récits du baron. Lui ne supporte pas qu\'on mette sa parole en doute.', emoji: '🍽️' }
    ],
    glossaire: [
      { mot: 'baron', def: 'titre de noblesse, porté par un seigneur possédant des terres' },
      { mot: 'hâbleur', def: 'personne qui raconte de grandes histoires exagérées pour se faire admirer' },
      { mot: 'boulet', def: 'grosse boule de métal lancée par un canon' },
      { mot: 'Empire ottoman', def: 'grand empire dirigé par les sultans turcs, souvent en guerre contre la Russie au temps du baron' }
    ]
  },
  pendant: [
    { partie: 'Le voyage en Russie', reperes: 'Le baron traverse des pays couverts de neige, à cheval puis en traîneau. Observe comment chaque récit commence de façon presque normale avant de déraper.' },
    { partie: 'La guerre contre les Turcs', reperes: 'Le baron part en campagne. Boulets de canon, marais, chevaux héroïques : c\'est ici que se trouvent ses exploits les plus célèbres. Repère ses solutions toutes plus impossibles les unes que les autres.' },
    { partie: 'Les voyages lointains', reperes: 'Le baron parcourt les mers, rencontre des souverains et va jusqu\'à la Lune. Les inventions deviennent de plus en plus folles : compare-les avec les voyages extraordinaires que tu connais.' }
  ],
  apres: {
    questions: [
      'Pourquoi, à ton avis, aime-t-on écouter un vantard comme le baron, alors qu\'on sait qu\'il ment ?',
      'Quelle aventure trouves-tu la plus inventive ? Pourrais-tu la dessiner ?',
      'À ton tour : raconte un petit événement de ta journée à la manière du baron, en exagérant de plus en plus.'
    ],
    aime: [
      { id: 'tartarin', pourquoi: 'Un autre grand vantard, du Midi de la France cette fois, à qui l\'on demande de vivre ses aventures pour de bon.' },
      { id: 'gulliver', pourquoi: 'D\'autres voyages impossibles, chez des hommes minuscules puis chez des géants, racontés le plus sérieusement du monde.' }
    ],
    pasaime: [
      { id: 'micromegas', pourquoi: 'Trop d\'exagérations sans fil conducteur ? Un voyage dans l\'espace court, malin et plein de sens.' },
      { id: 'roi-riviere-or', pourquoi: 'Envie d\'une vraie histoire plutôt que d\'exploits ? Un conte court et tendre dans une vallée des Alpes.' }
    ]
  },
  quiz: [
    { q: 'Comment le baron se sort-il d\'un marais avec son cheval ?', choix: ['en se tirant par les cheveux', 'en sautant sur un boulet', 'en appelant ses soldats', 'en construisant un pont'], ok: 0 },
    { q: 'Sur quoi le baron voyage-t-il dans les airs, au-dessus du camp ennemi ?', choix: ['un boulet de canon', 'un aigle géant', 'un tapis volant', 'un ballon'], ok: 0 },
    { q: 'Où le baron retrouve-t-il son cheval, un matin, après une nuit de neige en Russie ?', choix: ['accroché au clocher d\'une église', 'dans une grange', 'sur la glace d\'un lac', 'devant le palais du tsar'], ok: 0 }
  ],
  carte: { nom: 'Le vrai baron de Münchhausen', dates: '1720-1797', fait: 'Officier allemand au service de la Russie, il racontait ses campagnes à table, chez lui à Bodenwerder. Il n\'a jamais écrit ce livre.' }
});
