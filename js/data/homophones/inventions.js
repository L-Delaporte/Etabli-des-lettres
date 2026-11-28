/** Thème inventions : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'inventions';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : QCM a / à / as / ah
    A('h1-inv-101', 1, T, 'Marie Curie', 'a', 'reçu deux prix Nobel.'),
    A('h1-inv-102', 1, T, 'Le robot de la classe', 'a', 'dessiné un cercle parfait au tableau.'),
    A('h1-inv-103', 1, T, 'Ma tante', 'a', 'réparé la vieille radio de grand-père.'),
    A('h1-inv-104', 1, T, 'Gutenberg imprimait ses pages', 'à', 'l\'aide de caractères mobiles en métal.'),
    A('h1-inv-105', 1, T, 'Nous allons', 'à', 'la Cité des sciences mercredi.'),
    A('h1-inv-106', 1, T, 'Le moulin', 'à', 'eau de mon village tourne encore.'),
    A('h1-inv-107', 1, T, 'Tu', 'as', 'construit un robot qui roule tout seul !'),
    A('h1-inv-108', 1, T, 'Avec deux piles, tu', 'as', 'allumé une petite ampoule.'),
    A('h1-inv-109', 1, T, '', 'Ah', ', voilà enfin la pièce qui manquait à ma machine !'),

    // Palier 2 : QCM et / est / es / ai
    E('h1-inv-201', 2, T, 'Le stéthoscope', 'est', 'une invention du médecin français René Laennec.'),
    E('h1-inv-202', 2, T, 'Ce robot aspirateur', 'est', 'capable de nettoyer toute la maison.'),
    E('h1-inv-203', 2, T, 'Le vélo de mon oncle', 'est', 'équipé d\'un petit moteur électrique.'),
    E('h1-inv-204', 2, T, 'L\'inventrice mesure', 'et', 'découpe chaque pièce avec soin.'),
    E('h1-inv-205', 2, T, 'Dans l\'atelier, il y a des scies, des marteaux', 'et', 'des tournevis.'),
    E('h1-inv-206', 2, T, 'Le panneau solaire capte la lumière', 'et', 'la transforme en électricité.'),
    E('h1-inv-207', 2, T, 'Tu', 'es', 'vraiment doué pour programmer les robots !'),
    E('h1-inv-208', 2, T, 'J\'', 'ai', 'démonté un vieux réveil pour comprendre son mécanisme.'),
    E('h1-inv-209', 2, T, 'Le laboratoire', 'est', 'rempli de tubes et de flacons colorés.'),

    // Palier 3 : saisie, a / à et et / est mélangés
    A('h1-inv-301', 3, T, 'Alexander Graham Bell', 'a', 'déposé un brevet pour le téléphone en 1876.'),
    A('h1-inv-302', 3, T, 'Mon grand-père m\'apprend', 'à', 'réparer les vieilles horloges.'),
    E('h1-inv-303', 3, T, 'Le microscope', 'est', 'un instrument qui grossit les objets minuscules.'),
    E('h1-inv-304', 3, T, 'Louis Braille', 'est', 'l\'inventeur d\'une écriture pour les personnes aveugles.'),
    E('h1-inv-305', 3, T, 'Le robot avance', 'et', 'tourne à droite devant le mur.'),
    A('h1-inv-306', 3, T, 'L\'imprimante 3D fabrique une figurine', 'à', 'partir d\'un simple fichier.'),
    A('h1-inv-307', 3, T, 'Pour la fête de la science, tu', 'as', 'présenté une fusée à eau.'),
    E('h1-inv-308', 3, T, 'Ce matin, j\'', 'ai', 'testé ma lampe torche à dynamo.'),
    E('h1-inv-309', 3, T, 'Ma sœur', 'est', 'passionnée par les robots depuis toute petite.'),

    // Palier 4 : pièges
    A('h1-inv-401', 4, T, 'L\'équipe', 'a', 'à tester trois prototypes cette semaine.'),
    E('h1-inv-402', 4, T, 'C\'', 'est', 'mon robot qui a gagné le concours de l\'école.'),
    A('h1-inv-403', 4, T, '', 'À', 'quoi sert ce drôle de levier ?'),
    A('h1-inv-404', 4, T, 'Ce stylo est', 'à', 'la fois une lampe et une règle.'),
    A('h1-inv-405', 4, T, 'Au musée, on admire une locomotive', 'à', 'vapeur toute brillante.'),
    E('h1-inv-406', 4, T, 'Ce robot parle', 'et', 'est capable de répondre aux questions.'),
    A('h1-inv-407', 4, T, 'Il y', 'a', 'plus de cent pièces dans certaines montres mécaniques.'),
    E('h1-inv-408', 4, T, 'Mon frère', 'est', 'à l\'atelier depuis ce matin.'),
    A('h1-inv-409', 4, T, 'Tu', 'as', 'à brancher ce câble sur la bonne prise.')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : QCM son / sont / on / ont
    S('h2-inv-101', 1, T, 'Les premières ampoules électriques', 'sont', 'apparues au XIXe siècle.'),
    S('h2-inv-102', 1, T, 'Ces panneaux solaires', 'sont', 'installés sur le toit de l\'école.'),
    S('h2-inv-103', 1, T, 'La chercheuse note', 'son', 'résultat dans un carnet.'),
    S('h2-inv-104', 1, T, 'Mon cousin améliore', 'son', 'avion en papier à chaque essai.'),
    O('h2-inv-105', 1, T, 'Les élèves', 'ont', 'fabriqué une lampe avec une pile.'),
    O('h2-inv-106', 1, T, 'Les frères Wright', 'ont', 'réussi leur premier vol motorisé en 1903.'),
    O('h2-inv-107', 1, T, 'Au club de robotique,', 'on', 'apprend à programmer de petits robots.'),
    O('h2-inv-108', 1, T, 'Avec une aiguille et un aimant,', 'on', 'peut fabriquer une boussole.'),
    S('h2-inv-109', 1, T, 'Ces vieux téléphones à cadran', 'sont', 'exposés au musée.'),

    // Palier 2 : son / sont, à écrire
    S('h2-inv-201', 2, T, 'Les robots ménagers', 'sont', 'de plus en plus silencieux.'),
    S('h2-inv-202', 2, T, 'La pharmacienne prépare', 'son', 'mélange avec précision.'),
    S('h2-inv-203', 2, T, 'Les trains à grande vitesse', 'sont', 'rapides et confortables.'),
    S('h2-inv-204', 2, T, 'L\'horloger ouvre', 'son', 'coffret d\'outils minuscules.'),
    S('h2-inv-205', 2, T, 'Les ordinateurs portables', 'sont', 'très pratiques pour travailler en voyage.'),
    S('h2-inv-206', 2, T, 'Le médecin écoute le cœur avec', 'son', 'stéthoscope.'),
    S('h2-inv-207', 2, T, 'Les éoliennes de la colline', 'sont', 'immenses.'),
    S('h2-inv-208', 2, T, 'Ma voisine recharge', 'son', 'vélo électrique dans le garage.'),
    S('h2-inv-209', 2, T, 'Les vaccins', 'sont', 'une grande avancée de la médecine.'),

    // Palier 3 : on / ont, à écrire
    O('h2-inv-301', 3, T, 'Les chercheurs', 'ont', 'mis au point un nouveau médicament.'),
    O('h2-inv-302', 3, T, 'Grâce à Internet,', 'on', 'peut parler avec des amis du monde entier.'),
    O('h2-inv-303', 3, T, 'Les Chinois', 'ont', 'inventé le papier il y a très longtemps.'),
    O('h2-inv-304', 3, T, 'Dans cet atelier,', 'on', 'répare les vélos gratuitement.'),
    O('h2-inv-305', 3, T, 'Mes parents', 'ont', 'acheté une bouilloire qui s\'éteint toute seule.'),
    O('h2-inv-306', 3, T, 'Avec une loupe,', 'on', 'voit mieux les ailes d\'une mouche.'),
    O('h2-inv-307', 3, T, 'Les techniciens', 'ont', 'installé la fibre dans notre rue.'),
    O('h2-inv-308', 3, T, '', 'On', 'utilise la roue depuis des milliers d\'années.'),
    O('h2-inv-309', 3, T, 'Pierre et Marie Curie', 'ont', 'découvert le radium en 1898.'),

    // Palier 4 : pièges
    S('h2-inv-401', 4, T, 'Ces robots', 'sont', '-ils capables de grimper un escalier ?'),
    O('h2-inv-402', 4, T, '', 'Ont', '-ils déjà essayé la nouvelle imprimante ?'),
    S('h2-inv-403', 4, T, 'Mes cousins', 'sont', 'allés voir l\'exposition sur les robots.'),
    S('h2-inv-404', 4, T, 'L\'inventrice est fière de', 'son', 'invention.'),
    O('h2-inv-405', 4, T, '', 'On', 'a trouvé une idée géniale pour recycler le plastique.'),
    O('h2-inv-406', 4, T, 'Mes amis et moi,', 'on', 'construit une cabane avec un toit solaire.'),
    O('h2-inv-407', 4, T, 'Le professeur annonce qu\'', 'on', 'va fabriquer un circuit électrique.'),
    O('h2-inv-408', 4, T, 'Les plans de la machine', 'ont', 'été dessinés à la main.'),
    S('h2-inv-409', 4, T, 'Ada Lovelace a publié', 'son', 'algorithme pour la machine de Babbage en 1843.')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : QCM ou / où / ce / se
    U('h3-inv-101', 1, T, 'Tu préfères le vélo électrique', 'ou', 'la trottinette ?'),
    U('h3-inv-102', 1, T, 'Il faut une pile', 'ou', 'une batterie pour allumer cette lampe.'),
    U('h3-inv-103', 1, T, '', 'Où', 'as-tu rangé le tournevis ?'),
    U('h3-inv-104', 1, T, 'Voici l\'atelier', 'où', 'mon grand-père fabrique des horloges.'),
    C('h3-inv-105', 1, T, 'Le robot', 'se', 'recharge tout seul pendant la nuit.'),
    C('h3-inv-106', 1, T, 'La porte automatique', 'se', 'ferme doucement derrière nous.'),
    C('h3-inv-107', 1, T, 'J\'adore', 'ce', 'petit robot qui sait danser.'),
    C('h3-inv-108', 1, T, '', 'Ce', 'microscope grossit jusqu\'à mille fois les objets.'),
    U('h3-inv-109', 1, T, 'Peux-tu me dire', 'où', 'se trouve la prise ?'),
    C('h3-inv-110', 1, T, 'L\'inventeur', 'se', 'demande comment rendre sa machine plus légère.'),

    // Palier 2 : ou / où, à écrire
    U('h3-inv-201', 2, T, 'Veux-tu un crayon bleu', 'ou', 'un crayon rouge pour tracer le plan ?'),
    U('h3-inv-202', 2, T, 'Le laboratoire', 'où', 'travaille ma tante est plein de microscopes.'),
    U('h3-inv-203', 2, T, 'On peut recharger ce téléphone avec un câble', 'ou', 'sur un socle.'),
    U('h3-inv-204', 2, T, 'Sais-tu', 'où', 'Gutenberg a installé son imprimerie ?'),
    U('h3-inv-205', 2, T, 'Cette voiture roule à l\'essence', 'ou', 'à l\'électricité ?'),
    U('h3-inv-206', 2, T, 'Je visite la maison', 'où', 'vivait un célèbre horloger.'),
    U('h3-inv-207', 2, T, 'Pour ce projet, tu peux choisir le carton', 'ou', 'le bois.'),
    U('h3-inv-208', 2, T, '', 'Où', 'faut-il brancher ce fil ?'),
    U('h3-inv-209', 2, T, 'Le robot avance', 'ou', 'recule selon la couleur qu\'il voit.'),
    U('h3-inv-210', 2, T, 'Nous avons visité le musée', 'où', 'est exposée une machine à calculer de Pascal.'),

    // Palier 3 : ce / se, à écrire
    C('h3-inv-301', 3, T, 'Les deux robots', 'se', 'passent le ballon sans le faire tomber.'),
    C('h3-inv-302', 3, T, '', 'Ce', 'vieux téléphone a encore un cadran à tourner.'),
    C('h3-inv-303', 3, T, 'Certains panneaux solaires', 'se', 'tournent vers le soleil au fil de la journée.'),
    C('h3-inv-304', 3, T, 'Mon cousin a inventé', 'ce', 'jeu de société sur l\'électricité.'),
    C('h3-inv-305', 3, T, 'La chercheuse', 'se', 'penche sur son microscope.'),
    C('h3-inv-306', 3, T, 'Grâce à', 'ce', 'capteur, la lumière s\'allume quand on entre.'),
    C('h3-inv-307', 3, T, 'Les engrenages', 'se', 'mettent en mouvement quand on tourne la manivelle.'),
    C('h3-inv-308', 3, T, 'Regarde', 'ce', 'drone qui survole le jardin !'),
    C('h3-inv-309', 3, T, 'Les scientifiques', 'se', 'réunissent chaque année pour partager leurs découvertes.'),
    C('h3-inv-310', 3, T, 'Le savant a rangé', 'ce', 'flacon sur l\'étagère du haut.'),

    // Palier 4 : pièges
    U('h3-inv-401', 4, T, 'Je me souviens du jour', 'où', 'j\'ai monté mon premier circuit.'),
    U('h3-inv-402', 4, T, '', 'Où', 'l\'inventeur cache-t-il ses plans secrets ?'),
    C('h3-inv-403', 4, T, 'Le robot s\'arrête pour', 'se', 'recharger.'),
    C('h3-inv-404', 4, T, 'Voici', 'ce', 'que j\'ai fabriqué avec des boîtes de conserve.'),
    C('h3-inv-405', 4, T, 'La maquette montre', 'ce', 'qui se passe dans un barrage hydraulique.'),
    U('h3-inv-406', 4, T, 'Au temps', 'où', 'les calculatrices n\'existaient pas, on comptait à la main.'),
    C('h3-inv-407', 4, T, 'Mes amis aiment', 'se', 'retrouver au club de sciences le mercredi.'),
    U('h3-inv-408', 4, T, 'D\'', 'où', 'vient cette drôle de machine ?'),
    C('h3-inv-409', 4, T, 'Les élèves apprennent à', 'se', 'servir d\'une imprimante 3D.'),
    U('h3-inv-410', 4, T, 'Avec du carton', 'ou', 'du bois, on peut construire un pont solide.')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : QCM la / l'a / là / las
    L('h4-inv-101', 1, T, 'Ma grand-mère a gardé', 'la', 'première machine à coudre de la famille.'),
    L('h4-inv-102', 1, T, 'Le savant observe', 'la', 'goutte d\'eau au microscope.'),
    L('h4-inv-103', 1, T, 'Elle allume', 'la', 'lampe de bureau qu\'elle a fabriquée.'),
    L('h4-inv-104', 1, T, 'Ce vieux phonographe ? Mon oncle', 'l\'a', 'réparé tout seul.'),
    L('h4-inv-105', 1, T, 'Le premier vaccin contre la rage ? Louis Pasteur', 'l\'a', 'mis au point en 1885.'),
    L('h4-inv-106', 1, T, 'Pose le tournevis', 'là', ', à côté de la boîte.'),
    L('h4-inv-107', 1, T, 'L\'atelier ? C\'est', 'là', 'que nous construisons nos fusées à eau.'),
    L('h4-inv-108', 1, T, 'Les plans sont rangés', 'là', ', dans le tiroir du haut.'),
    L('h4-inv-109', 1, T, 'L\'inventeur se sent', 'las', 'après une longue nuit de travail.'),
    L('h4-inv-110', 1, T, 'Mets', 'la', 'pile dans le bon sens.'),

    // Palier 2 : la / l'a / là, à écrire
    L('h4-inv-201', 2, T, 'La chercheuse prend', 'la', 'fiole avec des gants.'),
    L('h4-inv-202', 2, T, 'Mon frère cherchait son robot et il', 'l\'a', 'retrouvé sous le lit.'),
    L('h4-inv-203', 2, T, 'Quand on appuie', 'là', ', le robot se met à chanter.'),
    L('h4-inv-204', 2, T, 'Ce circuit, la maîtresse', 'l\'a', 'vérifié avant de brancher la pile.'),
    L('h4-inv-205', 2, T, 'Pour allumer la machine, appuie par', 'là', '.'),
    L('h4-inv-206', 2, T, 'Grâce à', 'la', 'boussole, les marins trouvaient leur route.'),
    L('h4-inv-207', 2, T, 'Le moteur faisait un bruit bizarre, mais le garagiste', 'l\'a', 'réglé.'),
    L('h4-inv-208', 2, T, 'Pour économiser l\'énergie, éteins', 'la', 'lumière en sortant.'),
    L('h4-inv-209', 2, T, 'Le premier ordinateur de l\'école repose', 'là', ', dans la salle d\'informatique.'),
    L('h4-inv-210', 2, T, 'Cette vieille machine à écrire, ma tante', 'la', 'garde précieusement.'),

    // Palier 3 : leur / leurs, à écrire
    R('h4-inv-301', 3, T, 'Les élèves ont posé des questions et la scientifique', 'leur', 'a répondu.'),
    R('h4-inv-302', 3, T, 'Quand les robots sont prêts, l\'ingénieure', 'leur', 'donne une mission.'),
    R('h4-inv-303', 3, T, 'Les inventeurs aiment qu\'on', 'leur', 'pose des questions.'),
    R('h4-inv-304', 3, T, 'Le professeur', 'leur', 'explique comment fonctionne une dynamo.'),
    R('h4-inv-305', 3, T, 'Les frères Montgolfier ont présenté', 'leur', 'invention au public en 1783.', 'Devant un nom au singulier (une seule invention), « leur » ne prend pas de s.'),
    R('h4-inv-306', 3, T, 'Les élèves rangent', 'leurs', 'outils dans la grande caisse.'),
    R('h4-inv-307', 3, T, 'Les deux chercheuses comparent', 'leurs', 'résultats.'),
    R('h4-inv-308', 3, T, 'Les ingénieurs présentent', 'leur', 'maquette au maire.', 'Devant un nom au singulier (une seule maquette), « leur » ne prend pas de s.'),
    R('h4-inv-309', 3, T, 'Les enfants ont branché', 'leurs', 'lampes sur le même circuit.'),
    R('h4-inv-310', 3, T, 'Mes voisins ont installé', 'leur', 'éolienne au fond du jardin.', 'Devant un nom au singulier (une seule éolienne), « leur » ne prend pas de s.'),

    // Palier 4 : pièges, la / l'a / là et leur / leurs mélangés
    L('h4-inv-401', 4, T, 'La fusée à eau décolle : Léa', 'la', 'regarde monter dans le ciel.'),
    L('h4-inv-402', 4, T, 'Le chat a vu le robot aspirateur et il', 'l\'a', 'suivi dans tout le salon.'),
    L('h4-inv-403', 4, T, 'L\'atelier de mon grand-père se trouve', 'là', '-bas, au fond du jardin.'),
    R('h4-inv-404', 4, T, 'Les visiteurs étaient curieux, alors je', 'leur', 'ai montré mon robot.'),
    R('h4-inv-405', 4, T, 'Les inventrices ont dessiné', 'leurs', 'plans sur de grandes feuilles.'),
    L('h4-inv-406', 4, T, '', 'Là', ', au milieu du musée, trône une immense horloge.'),
    R('h4-inv-407', 4, T, 'Pour aider les visiteurs, les guides', 'leur', 'ont prêté des casques audio.'),
    L('h4-inv-408', 4, T, 'Le fil était trop court, alors papa', 'l\'a', 'remplacé.'),
    R('h4-inv-409', 4, T, 'Les deux amies ont gagné le concours grâce à', 'leur', 'robot trieur de déchets.', 'Devant un nom au singulier (un seul robot pour les deux), « leur » ne prend pas de s.'),
    L('h4-inv-410', 4, T, 'Range', 'la', 'perceuse dans sa mallette.')
  ]);
})();
