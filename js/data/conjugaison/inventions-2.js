/** Thème inventions : phrases des terres 5 à 8 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'inventions';
  const C = LettresBank.form('conj-5', 'passe-compose');
  const D = LettresBank.form('conj-6', 'conditionnel');
  const O = LettresBank.form('conj-7', 'imperatif');
  const S = LettresBank.form('conj-8', 'passe-simple');

  LettresBank.add('conj-5', [
    // Palier 1 : QCM, participes en -é et en -i après avoir
    C('c5-inv-101', 1, T, 'Hier, au club de robotique, nous avons', 'programmer', 'programmé', 'un petit robot danseur.', '« Hier » et l\'auxiliaire « avons » annoncent le passé composé. Verbe en -er : le participe passé finit par -é.', ['programmer', 'programmait', 'programmez']),
    C('c5-inv-102', 1, T, 'En 1879, Thomas Edison a', 'présenter', 'présenté', 'une ampoule électrique qui brillait pendant des heures.', 'Après l\'auxiliaire « a », il faut le participe passé. Remplace par « vendu » : verbe en -er, donc -é.', ['présenter', 'présentait', 'présentez']),
    C('c5-inv-103', 1, T, 'Ce matin, l\'inventrice a', 'choisir', 'choisi', 'les pièces de son prototype.', 'Après « a », c\'est le participe passé. Au féminin, on dit « choisie » : rien ne s\'entend après le i, donc choisi.', ['choisis', 'choisit', 'choisir']),
    C('c5-inv-104', 1, T, 'Samedi dernier, tu as', 'gagner', 'gagné', 'le concours de la fête de la science.', '« Samedi dernier » et « tu as » forment le passé composé. Pour un verbe en -er, le participe se termine par -é.', ['gagner', 'gagnais', 'gagnez']),
    C('c5-inv-105', 1, T, 'Hier soir, j\'ai', 'remplir', 'rempli', 'mon carnet de croquis de machines volantes.', 'Après « j\'ai », on écrit le participe passé. Au féminin, « remplie » : on n\'entend rien après le i, donc rempli.', ['remplis', 'remplit', 'remplir']),
    C('c5-inv-106', 1, T, 'Vers 1450, Gutenberg a', 'imprimer', 'imprimé', 'des pages avec des lettres mobiles en métal.', '« Vers 1450 » situe l\'action dans le passé et « a » est l\'auxiliaire : le participe d\'un verbe en -er finit par -é.', ['imprimer', 'imprimait', 'imprimez']),
    C('c5-inv-107', 1, T, 'Cet après-midi, les élèves ont', 'réussir', 'réussi', 'à allumer une ampoule avec une pile.', 'L\'auxiliaire « ont » est au présent : il faut le participe passé. Comme « finir », réussir donne -i : réussi.', ['réussis', 'réussit', 'réussir']),
    C('c5-inv-108', 1, T, 'La semaine dernière, vous avez', 'visiter', 'visité', 'un musée plein de vieilles machines.', '« La semaine dernière » et « vous avez » annoncent le passé composé. Verbe en -er : le participe finit par -é.', ['visiter', 'visitiez', 'visitez']),
    C('c5-inv-109', 1, T, 'Hier, le robot aspirateur a', 'nettoyer', 'nettoyé', 'tout le salon pendant notre promenade.', 'Après l\'auxiliaire « a », on met le participe passé. « Nettoyer » est un verbe en -er : il finit par -é.', ['nettoyer', 'nettoyait', 'nettoyez']),
    C('c5-inv-110', 1, T, 'Dans son atelier, mon grand-père a', 'bâtir', 'bâti', 'une cabane pour ranger ses outils.', 'Après « a », c\'est le participe passé. Au féminin, « bâtie » : rien ne s\'entend après le i, donc bâti.', ['bâtis', 'bâtit', 'bâtir']),

    // Palier 2 : saisie, participes en -is, -it, -u
    C('c5-inv-201', 2, T, 'En 1642, Blaise Pascal a', 'construire', 'construit', 'une machine à calculer, la Pascaline.', 'Après « a », il faut le participe passé. Au féminin, on dit « construite » : on entend le t, donc construit.'),
    C('c5-inv-202', 2, T, 'Hier, j\'ai', 'mettre', 'mis', 'des piles neuves dans la télécommande du robot.', 'Après « j\'ai », on écrit le participe passé. Au féminin, « mise » fait entendre le s : j\'ai mis.'),
    C('c5-inv-203', 2, T, 'Ce matin, l\'ingénieure a', 'écrire', 'écrit', 'le programme de son robot jardinier.', 'Au féminin, on dit « écrite » : on entend le t. Après l\'auxiliaire « a », le participe est donc écrit.'),
    C('c5-inv-204', 2, T, 'Au laboratoire, nous avons', 'voir', 'vu', 'des machines qui trient les déchets toutes seules.', 'Après « nous avons », on met le participe passé de « voir » : il se termine par -u, comme vendu.'),
    C('c5-inv-205', 2, T, 'Pendant la fête de la science, tu as', 'apprendre', 'appris', 'à fabriquer un circuit électrique.', 'Après « tu as », c\'est le participe passé. Au féminin, on dirait « apprise » : on entend le s, donc appris.'),
    C('c5-inv-206', 2, T, 'Hier, les inventeurs ont', 'recevoir', 'reçu', 'un prix pour un prototype de vélo solaire.', 'Après « ont », il faut le participe passé de « recevoir » : -u, avec une cédille devant le u pour le son [s].'),
    C('c5-inv-207', 2, T, 'L\'an dernier, ma tante a', 'produire', 'produit', 'de l\'électricité avec une petite éolienne.', 'Après l\'auxiliaire « a », on met le participe passé. Au féminin, « produite » fait entendre le t : produit.'),
    C('c5-inv-208', 2, T, 'Ce matin, vous avez', 'lire', 'lu', 'un article sur les robots envoyés sur Mars.', 'Après « vous avez », on écrit le participe passé de « lire » : il se termine par -u, comme vu ou vendu.'),
    C('c5-inv-209', 2, T, 'Grâce à la loupe, Léa a', 'comprendre', 'compris', 'comment fonctionne la vieille montre.', 'Après « a », c\'est le participe passé. Au féminin, « comprise » fait entendre le s : compris.'),
    C('c5-inv-210', 2, T, 'En 1876, Graham Bell a', 'obtenir', 'obtenu', 'un brevet pour son téléphone.', '« En 1876 » et l\'auxiliaire « a » forment le passé composé. Le participe d\'« obtenir » finit par -u : obtenu.'),

    // Palier 3 : saisie, participes en -ert, -int et autres irréguliers
    C('c5-inv-301', 3, T, 'Hier, la directrice du laboratoire a', 'ouvrir', 'ouvert', 'les portes aux visiteurs.', 'Après « a », il faut le participe passé. « Ouvrir » est irrégulier : son participe finit par -ert, ouvert.'),
    C('c5-inv-302', 3, T, 'Pour la fête de la science, nous avons', 'peindre', 'peint', 'notre robot en bleu et jaune.', 'Après « nous avons », on met le participe passé. Au féminin, « peinte » fait entendre le t : peint.'),
    C('c5-inv-303', 3, T, 'En 1898, Marie et Pierre Curie ont', 'découvrir', 'découvert', 'le polonium puis le radium.', '« En 1898 » et « ont » forment le passé composé. Comme « ouvrir », « découvrir » a un participe en -ert.'),
    C('c5-inv-304', 3, T, 'Avant de partir, j\'ai', 'éteindre', 'éteint', 'toutes les ampoules de l\'atelier.', 'Après « j\'ai », c\'est le participe passé. Au féminin, on dit « éteinte » : on entend le t, donc éteint.'),
    C('c5-inv-305', 3, T, 'Pour Noël, mon oncle a', 'offrir', 'offert', 'un kit de robot à mon petit frère.', 'Après « a », il faut le participe passé. « Offrir » est irrégulier, comme « ouvrir » : son participe est offert.'),
    C('c5-inv-306', 3, T, 'Hier, les élèves ont', 'repeindre', 'repeint', 'les vieux panneaux de l\'atelier.', 'Après « ont », on écrit le participe passé. Comme « peindre », « repeindre » donne un participe en -int : repeint.'),
    C('c5-inv-307', 3, T, 'Tu as', 'couvrir', 'couvert', 'ton prototype d\'une bâche pour le protéger de la pluie.', 'Après « tu as », on met le participe passé de « couvrir » : il finit par -ert, comme ouvert.'),
    C('c5-inv-308', 3, T, 'Ce matin, le robot a', 'atteindre', 'atteint', 'le bout du parcours sans tomber.', 'Après « a », c\'est le participe passé. Au féminin, « atteinte » fait entendre le t : atteint.'),
    C('c5-inv-309', 3, T, 'Hier, nous avons', 'faire', 'fait', 'une expérience avec un aimant et des trombones.', 'Après « nous avons », on met le participe passé de « faire ». Au féminin, « faite » fait entendre le t : fait.'),
    C('c5-inv-310', 3, T, 'En 1829, après des années de travail, le jeune Louis Braille a', 'concevoir', 'conçu', 'un alphabet que l\'on lit du bout des doigts.', '« A » est l\'auxiliaire : il faut le participe passé. « Concevoir » se conjugue comme « recevoir » : conçu, avec une cédille devant le u.'),

    // Palier 4 : saisie, pièges : accord avec être (verbes de mouvement), pas d'accord avec avoir
    C('c5-inv-401', 4, T, 'Hier, les deux inventrices sont', 'partir', 'parties', 'présenter un robot guide à Lyon.', '« Partir » fait partie de la quinzaine de verbes qui prennent l\'auxiliaire être (aller, venir, arriver…). Le participe s\'accorde avec « les deux inventrices », féminin pluriel : parties.'),
    C('c5-inv-402', 4, T, 'Ce matin, Marie est', 'arriver', 'arrivée', 'la première au laboratoire.', 'Avec l\'auxiliaire être, le participe s\'accorde avec le sujet : Marie est une fille, donc arrivée, avec -ée.'),
    C('c5-inv-403', 4, T, 'En 1783, la montgolfière des frères Montgolfier est', 'monter', 'montée', 'dans le ciel d\'Annonay.', '« Monter » sans complément fait partie de la quinzaine de verbes qui prennent l\'auxiliaire être. Le sujet « la montgolfière » est féminin singulier : montée.'),
    C('c5-inv-404', 4, T, 'Après la démonstration, les visiteurs sont', 'repartir', 'repartis', 'avec des étoiles plein les yeux.', 'Avec être, le participe s\'accorde avec le sujet : « les visiteurs » est au masculin pluriel, donc repartis.'),
    C('c5-inv-405', 4, T, 'Hier, mes cousines sont', 'venir', 'venues', 'voir mon prototype de bateau solaire.', '« Venir » fait partie de la quinzaine de verbes qui prennent l\'auxiliaire être (aller, partir, arriver…). « Mes cousines » est féminin pluriel : le participe de venir devient venues.'),
    C('c5-inv-406', 4, T, 'Lucie, tu es', 'descendre', 'descendue', 'à l\'atelier chercher la perceuse ?', 'Avec l\'auxiliaire être, le participe s\'accorde avec « tu », ici Lucie, une fille : descendue, avec un e.'),
    C('c5-inv-407', 4, T, 'Hier, nous avons', 'résoudre', 'résolu', 'le problème du moteur trop bruyant.', 'Après « nous avons », le participe de « résoudre » est irrégulier : il se termine par -u, résolu.'),
    C('c5-inv-408', 4, T, 'En 1895, les frères Lumière ont', 'projeter', 'projeté', 'des films devant le public parisien.', 'Avec avoir, le participe ne s\'accorde pas avec le sujet, même au pluriel : les frères ont projeté, sans s.'),
    C('c5-inv-409', 4, T, 'Ce matin, les robots de l\'usine ont', 'conduire', 'conduit', 'les colis jusqu\'aux camions.', 'Avec avoir, pas d\'accord avec le sujet. Au féminin, « conduite » fait entendre le t : ils ont conduit.'),
    C('c5-inv-410', 4, T, 'Après trois semaines d\'efforts, mes deux grandes sœurs ont', 'finir', 'fini', 'leur robot en carton recyclé.','Avec avoir, pas d\'accord avec « mes sœurs ». Au féminin, « finie » : rien ne s\'entend après le i, donc fini.')
  ]);

  LettresBank.add('conj-6', [
    // Palier 1 : QCM, verbes en -er après « si + imparfait » ou « à ta place »
    D('c6-inv-101', 1, T, 'Si j\'avais un atelier, je', 'fabriquer', 'fabriquerais', 'des robots incroyables.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », la terminaison est -rais.', ['fabriquerai', 'fabrique', 'fabriquerait']),
    D('c6-inv-102', 1, T, 'Si nous avions une imprimante 3D, nous', 'imprimer', 'imprimerions', 'nos propres pièces de robot.', 'Après « si nous avions » (imparfait), on met le conditionnel. Avec « nous », la terminaison est -rions.', ['imprimerons', 'imprimons', 'imprimeriez']),
    D('c6-inv-103', 1, T, 'Si tu programmais ce robot, il', 'danser', 'danserait', 'au rythme de la musique.', '« Si tu programmais » est à l\'imparfait : le résultat imaginé est au conditionnel. Avec « il », on écrit -rait.', ['dansera', 'danse', 'danseraient']),
    D('c6-inv-104', 1, T, 'Si les lampes du jardin avaient un panneau solaire, elles', 'briller', 'brilleraient', 'toute la nuit sans prise électrique.', 'Après « si » et l\'imparfait « avaient », on emploie le conditionnel. Avec « elles », la terminaison est -raient.', ['brilleront', 'brillent', 'brillerait']),
    D('c6-inv-105', 1, T, 'À ta place, je', 'vérifier', 'vérifierais', 'les piles avant de lancer le robot.', '« À ta place » imagine une situation qui n\'est pas réelle : c\'est le conditionnel. Avec « je », la terminaison est -rais.', ['vérifierai', 'vérifiais', 'vérifierait']),
    D('c6-inv-106', 1, T, 'Si vous aviez une loupe, vous', 'observer', 'observeriez', 'les minuscules engrenages de la montre.', '« Si vous aviez » est à l\'imparfait : la suite est au conditionnel. Avec « vous », la terminaison est -riez.', ['observerez', 'observez', 'observerions']),
    D('c6-inv-107', 1, T, 'Si tu gagnais le concours, tu', 'présenter', 'présenterais', 'ton invention à la télévision.', 'Après « si tu gagnais » (imparfait), on met le conditionnel. Avec « tu », la terminaison est -rais.', ['présenteras', 'présentes', 'présenterait']),
    D('c6-inv-108', 1, T, 'S\'il ne pleuvait pas en ce moment, les inventeurs', 'tester', 'testeraient', 'la fusée à eau dans la cour.', '« S\'il ne pleuvait pas » est à l\'imparfait et parle de maintenant : le verbe principal est au conditionnel, -raient.', ['testeront', 'testent', 'testerait']),
    D('c6-inv-109', 1, T, 'Si notre robot avait de plus grandes roues, il', 'rouler', 'roulerait', 'beaucoup plus vite.', '« Si notre robot avait » est à l\'imparfait : on imagine, donc conditionnel. Avec « il », la terminaison est -rait.', ['roulera', 'roule', 'rouleraient']),
    D('c6-inv-110', 1, T, 'Mon frère', 'adorer', 'adorerait', 'piloter un drone, si papa le permettait.', '« Si papa le permettait » est à l\'imparfait : le verbe principal est au conditionnel. Avec « il », c\'est -rait.', ['adorera', 'adorerais', 'adoreraient']),

    // Palier 2 : saisie, verbes des 2e et 3e groupes
    D('c6-inv-201', 2, T, 'Si j\'avais plus de temps, je', 'finir', 'finirais', 'ma maquette du Nautilus ce soir.', '« Si j\'avais » est à l\'imparfait : conditionnel. On garde l\'infinitif « finir » et on ajoute -ais : finirais.'),
    D('c6-inv-202', 2, T, 'Si nous étions inventeurs comme Willy Wonka, nous', 'construire', 'construirions', 'une machine à inventer des bonbons.', 'Après « si nous étions » (imparfait), conditionnel. On enlève le e de « construire » et on ajoute -ions.'),
    D('c6-inv-203', 2, T, 'Si tu étais au laboratoire, tu', 'mettre', 'mettrais', 'une blouse et des lunettes de protection.', '« Si tu étais » est à l\'imparfait : conditionnel. « Mettre » perd son e final : tu mettrais, avec -rais.'),
    D('c6-inv-204', 2, T, 'Si l\'imprimerie n\'existait pas, on', 'écrire', 'écrirait', 'encore tous les livres à la main.', 'Après « si » et l\'imparfait « n\'existait pas », on met le conditionnel. Avec « on », la terminaison est -rait.'),
    D('c6-inv-205', 2, T, 'Si vous lisiez ce livre sur Léonard de Vinci, vous', 'apprendre', 'apprendriez', 'tout sur ses machines volantes.', '« Si vous lisiez » est à l\'imparfait : conditionnel. On enlève le e d\'« apprendre » et on ajoute -iez.'),
    D('c6-inv-206', 2, T, 'Si le robot avait une batterie neuve, il', 'réussir', 'réussirait', 'tout le parcours d\'obstacles.', '« Si le robot avait » est à l\'imparfait : conditionnel. Avec « il », on ajoute -ait à l\'infinitif : réussirait.'),
    D('c6-inv-207', 2, T, 'Si le salon des inventions était près d\'ici, mes parents', 'prendre', 'prendraient', 'le bus pour y aller.', 'Après « si » et l\'imparfait « était », conditionnel. On enlève le e de « prendre », puis on met -aient.'),
    D('c6-inv-208', 2, T, 'Si son prototype marchait, l\'inventrice', 'vendre', 'vendrait', 'des milliers de lampes solaires.', '« Si son prototype marchait » est à l\'imparfait : conditionnel. On enlève le e de « vendre » et on ajoute -ait.'),
    D('c6-inv-209', 2, T, 'Si nous démontions ce vieux réveil, nous', 'comprendre', 'comprendrions', 'comment tournent ses engrenages.', '« Si nous démontions » est à l\'imparfait : conditionnel. On enlève le e de « comprendre » et on ajoute -ions.'),
    D('c6-inv-210', 2, T, 'Si mes amies avaient des tablettes, elles', 'lire', 'liraient', 'des bandes dessinées sur les grands inventeurs.', 'Après « si » et l\'imparfait « avaient », on met le conditionnel. On enlève le e de « lire » et on ajoute -aient.'),

    // Palier 3 : saisie, conditionnels irréguliers
    D('c6-inv-301', 3, T, 'Si j\'avais une machine à remonter le temps, j\'', 'aller', 'irais', 'voir Gutenberg dans son atelier.', '« Si j\'avais » est à l\'imparfait : conditionnel. « Aller » change de radical, ir-, puis -ais : j\'irais.'),
    D('c6-inv-302', 3, T, 'Si tu venais au laboratoire, tu', 'voir', 'verrais', 'des robots qui parlent.', '« Si tu venais » est à l\'imparfait : conditionnel. « Voir » a un radical irrégulier, verr-, avec deux r : tu verrais.'),
    D('c6-inv-303', 3, T, 'Si nous avions plus de piles, notre robot', 'pouvoir', 'pourrait', 'marcher toute la journée.', 'Après « si nous avions » (imparfait), conditionnel. « Pouvoir » devient pourr-, avec deux r : il pourrait.'),
    D('c6-inv-304', 3, T, 'Si vous étiez à la fête de la science, vous', 'faire', 'feriez', 'des expériences étonnantes.', '« Si vous étiez » est à l\'imparfait : conditionnel. « Faire » a le radical fer- : vous feriez, avec -iez.'),
    D('c6-inv-305', 3, T, 'Si les robots savaient faire la cuisine, ils', 'avoir', 'auraient', 'un grand succès dans les restaurants.', 'Après « si » et l\'imparfait « savaient », conditionnel. « Avoir » devient aur- : ils auraient.'),
    D('c6-inv-306', 3, T, 'Si Gutenberg revenait aujourd\'hui, il', 'être', 'serait', 'surpris par nos imprimantes.', '« Si Gutenberg revenait » est à l\'imparfait : conditionnel. « Être » a le radical ser- : il serait.'),
    D('c6-inv-307', 3, T, 'Si je te le demandais gentiment, tu', 'vouloir', 'voudrais', 'bien me prêter ta loupe ?', '« Si je te le demandais » est à l\'imparfait : conditionnel. « Vouloir » devient voudr- : tu voudrais.'),
    D('c6-inv-308', 3, T, 'Si tu lisais la notice, tu', 'savoir', 'saurais', 'monter ce robot en dix minutes.', '« Si tu lisais » est à l\'imparfait : conditionnel. « Savoir » a le radical saur- : tu saurais.'),
    D('c6-inv-309', 3, T, 'Si l\'atelier était plus grand, mes amis', 'venir', 'viendraient', 'y travailler avec moi.', 'Après « si » et l\'imparfait « était », conditionnel. « Venir » devient viendr- : ils viendraient.'),
    D('c6-inv-310', 3, T, 'Si vous ouvriez ce vieux poste de radio, vous', 'découvrir', 'découvririez', 'des fils de toutes les couleurs.', '« Si vous ouvriez » est à l\'imparfait : conditionnel. On garde l\'infinitif « découvrir » et on ajoute -iez.'),

    // Palier 4 : saisie, pièges -rai (futur) / -rais (conditionnel) avec « je »
    D('c6-inv-401', 4, T, 'Demain, c\'est promis, je', 'réparer', 'réparerai', 'ton robot avant le goûter.', '« Demain, c\'est promis » annonce une action sûre : c\'est le futur. Avec « je », le futur finit par -rai, sans s.'),
    D('c6-inv-402', 4, T, 'Si j\'avais un tournevis plus fin, je', 'démonter', 'démonterais', 'cette vieille horloge.', '« Si j\'avais » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « je », la terminaison est -rais.'),
    D('c6-inv-403', 4, T, 'Quand je serai grande, je', 'devenir', 'deviendrai', 'ingénieure en robotique.', '« Quand je serai grande » est au futur : l\'action est sûre, donc futur. Avec « je », la terminaison est -rai.'),
    D('c6-inv-404', 4, T, 'Je', 'programmer', 'programmerais', 'volontiers un robot qui arrose les plantes, si seulement je savais coder.', 'La condition « si je savais » vient après le verbe, mais elle est bien là : c\'est imaginé, donc conditionnel. Avec « je », -rais, avec un s.'),
    D('c6-inv-405', 4, T, 'L\'été prochain, quand le musée ouvrira, je', 'visiter', 'visiterai', 'la salle des machines.', '« L\'été prochain » et « ouvrira » indiquent le futur. Avec « je », le futur se termine par -rai, sans s.'),
    D('c6-inv-406', 4, T, 'Si je pouvais rencontrer Marie Curie, je lui', 'poser', 'poserais', 'mille questions sur son laboratoire.', '« Si je pouvais » est à l\'imparfait : la rencontre est imaginée, donc conditionnel. Avec « je », c\'est -rais.'),
    D('c6-inv-407', 4, T, 'Dès que la colle sera sèche, j\'', 'allumer', 'allumerai', 'la lampe de mon prototype.', '« Dès que la colle sera sèche » est au futur : l\'action est certaine, donc futur. Avec « je », c\'est -rai.'),
    D('c6-inv-408', 4, T, 'Hier, j\'ai promis à Tom que je', 'vérifier', 'vérifierais', 'les branchements de son robot avant le concours.', 'Il n\'y a pas de « si » : « j\'ai promis » est au passé, et un futur vu depuis le passé se met au conditionnel. Avec « je », -rais.'),
    D('c6-inv-409', 4, T, 'Lundi prochain, à la fête de la science, j\'', 'expliquer', 'expliquerai', 'comment marche une ampoule, puis tu poseras tes questions.', '« Lundi prochain » et « tu poseras » sont au futur. Avec « je », le futur se termine par -rai, sans s.'),
    D('c6-inv-410', 4, T, 'Si je trouvais un vieux moteur, je', 'construire', 'construirais', 'un petit bateau électrique.', '« Si je trouvais » est à l\'imparfait : conditionnel. Avec « je », on ajoute -ais au radical construir- : construirais.')
  ]);

  LettresBank.add('conj-7', [
    // Palier 1 : QCM, verbes en -er aux trois personnes
    O('c7-inv-101', 1, T, '', 'ranger', 'Range', 'ton tournevis dans la boîte à outils, Tom.', 'On parle à Tom (« ton tournevis ») : impératif avec « tu ». Verbe en -er, donc pas de s : range.', ['Ranges', 'Rangez', 'Ranger']),
    O('c7-inv-102', 1, T, '', 'brancher', 'Branchez', 'vos robots sur la prise, les enfants.', 'On parle aux enfants (« vos robots ») : impératif avec « vous ». La terminaison est -ez : branchez.', ['Branché', 'Brancher', 'Branche']),
    O('c7-inv-103', 1, T, '', 'monter', 'Montons', 'ensemble les pièces de notre prototype !', '« Ensemble » et « notre prototype » : on se donne un ordre à nous-mêmes. Impératif avec « nous » : -ons.', ['Montont', 'Monter', 'Montions']),
    O('c7-inv-104', 1, T, 'Avant l\'expérience, Léa,', 'porter', 'porte', 'tes lunettes de protection.', 'On parle à Léa (« tes lunettes ») : impératif avec « tu ». Les verbes en -er n\'ont pas de s : porte.', ['portes', 'portez', 'porter']),
    O('c7-inv-105', 1, T, '', 'appuyer', 'Appuyez', 'sur le bouton vert pour allumer la machine, madame.', '« Madame » : on vouvoie la personne, donc impératif avec « vous ». La terminaison est -ez : appuyez.', ['Appuie', 'Appuyer', 'Appuyé']),
    O('c7-inv-106', 1, T, '', 'dessiner', 'Dessinons', 'les plans de notre robot avant de le construire.', '« Notre robot » : l\'ordre concerne le groupe dont fait partie celui qui parle. Impératif avec « nous » : -ons.', ['Dessinont', 'Dessiner', 'Dessinions']),
    O('c7-inv-107', 1, T, 'Pour la fête de la science,', 'préparer', 'prépare', 'ton affiche sur l\'imprimerie, Nina.', 'On parle à Nina (« ton affiche ») : impératif avec « tu ». Verbe en -er, donc pas de s : prépare.', ['prépares', 'préparez', 'préparer']),
    O('c7-inv-108', 1, T, '', 'écouter', 'Écoutez', 'bien les conseils de l\'ingénieure, les élèves.', 'On s\'adresse aux élèves, à plusieurs personnes : impératif avec « vous ». Verbe en -er, terminaison -ez : écoutez.', ['Écoute', 'Écouter', 'Écouté']),
    O('c7-inv-109', 1, T, '', 'tourner', 'Tourne', 'doucement la manivelle de ton automate, Hugo.', 'On parle à Hugo (« ton automate ») : impératif avec « tu ». Pas de s pour un verbe en -er : tourne.', ['Tournes', 'Tournez', 'Tourner']),
    O('c7-inv-110', 1, T, 'Les amis,', 'allumer', 'allumons', 'toutes nos lampes en même temps !', '« Nos lampes » : l\'ordre inclut celui qui parle. Impératif avec « nous », la terminaison est -ons : allumons.', ['allumont', 'allumer', 'allumions']),

    // Palier 2 : saisie, verbes qui gardent leur s, et « vous », « nous »
    O('c7-inv-201', 2, T, '', 'finir', 'Finis', 'ta maquette avant le dîner, Paul.', 'On parle à Paul (« ta maquette ») : impératif avec « tu ». « Finir » n\'est pas en -er : il garde son s, finis.'),
    O('c7-inv-202', 2, T, '', 'prendre', 'Prends', 'ce petit tournevis pour ouvrir la boîte, Inès.', 'Impératif avec « tu », car on parle à Inès. Hors verbes en -er, on garde le s du présent : prends.'),
    O('c7-inv-203', 2, T, '', 'choisir', 'Choisissez', 'une invention pour votre exposé, les enfants.', 'On parle aux enfants (« votre exposé ») : impératif avec « vous ». Comme « finir » : choisissez.'),
    O('c7-inv-204', 2, T, 'Pour ton exposé,', 'lire', 'lis', 'ce livre sur Louis Braille.', '« Ton exposé » : on parle à une seule personne. Impératif avec « tu » ; « lire » garde son s : lis.'),
    O('c7-inv-205', 2, T, '', 'écrire', 'Écrivons', 'ensemble le mode d\'emploi de notre machine.', '« Ensemble » et « notre machine » : l\'ordre inclut celui qui parle. Impératif avec « nous », sur le radical écriv- : écrivons.'),
    O('c7-inv-206', 2, T, '', 'mettre', 'Mets', 'ta blouse avant d\'entrer dans le laboratoire, Jules.', 'On parle à Jules (« ta blouse ») : impératif avec « tu ». « Mettre » garde le s du présent : mets.'),
    O('c7-inv-207', 2, T, '', 'venir', 'Venez', 'voir notre robot jardinier, monsieur !', '« Monsieur » : on vouvoie la personne, donc impératif avec « vous ». La terminaison est -ez : venez.'),
    O('c7-inv-208', 2, T, 'Avant de commencer,', 'relire', 'relisez', 'les consignes de sécurité, les élèves.', 'On parle aux élèves : impératif avec « vous ». « Relire » se conjugue comme « lire » : relisez.'),
    O('c7-inv-209', 2, T, '', 'remplir', 'Remplissons', 'ensemble le réservoir de notre fusée à eau.', '« Ensemble » et « notre fusée » : on se donne un ordre à nous-mêmes. Impératif avec « nous » : remplissons.'),
    O('c7-inv-210', 2, T, '', 'faire', 'Fais', 'un schéma de ton circuit, Chloé.', 'On parle à Chloé (« ton circuit ») : impératif avec « tu ». « Faire » garde son s : fais.'),

    // Palier 3 : saisie, être et avoir, verbes en -frir, et autres pièges
    O('c7-inv-301', 3, T, '', 'être', 'Sois', 'patient, Léo : le programme se charge.', 'Impératif d\'« être » avec « tu » : sois, avec un s. On parle à Léo, donc à une seule personne.'),
    O('c7-inv-302', 3, T, '', 'avoir', 'Ayez', 'confiance en vos idées, jeunes inventeurs !', 'Impératif d\'« avoir » avec « vous » : ayez, sans i. On parle aux jeunes inventeurs (« vos idées »).'),
    O('c7-inv-303', 3, T, '', 'savoir', 'Sache', 'que chaque grande invention a commencé par une simple idée, Lou.', 'On parle à Lou : impératif avec « tu ». « Savoir » est irrégulier : il ne reprend pas le présent (tu sais), c\'est sache, sans s.'),
    O('c7-inv-304', 3, T, '', 'offrir', 'Offre', 'ta lampe solaire à ton grand-père, Lina.', '« Offrir » se conjugue comme un verbe en -er (tu offres) : à l\'impératif avec « tu », pas de s, offre.'),
    O('c7-inv-305', 3, T, '', 'courir', 'Cours', 'chercher la perceuse dans l\'atelier, Max.', 'On parle à Max : impératif avec « tu ». « Courir » n\'est pas en -er, il garde son s : cours.'),
    O('c7-inv-306', 3, T, '', 'avoir', 'Aie', 'un peu de patience, Sam : la colle sèche.', 'Impératif d\'« avoir » avec « tu » : aie, sans s. C\'est une forme irrégulière à bien retenir.'),
    O('c7-inv-307', 3, T, '', 'découvrir', 'Découvre', 'les premières machines à vapeur dans cette salle du musée, Arthur.', 'On parle à Arthur : impératif avec « tu ». « Découvrir » se conjugue comme « ouvrir » (tu découvres) : pas de s, découvre.'),
    O('c7-inv-308', 3, T, '', 'appeler', 'Appelle', 'ta sœur, Emma : ton robot sait enfin marcher !', 'On parle à Emma : impératif avec « tu ». « Appeler » double le l devant un e muet, et n\'a pas de s : appelle.'),
    O('c7-inv-309', 3, T, '', 'tenir', 'Tiens', 'bien l\'échelle pendant que je change l\'ampoule, Noé.', 'On parle à Noé : impératif avec « tu ». « Tenir » n\'est pas en -er, il garde son s : tiens.'),
    O('c7-inv-310', 3, T, '', 'construire', 'Construisez', 'un pont en spaghettis assez solide pour porter un livre, les enfants.', 'On parle aux enfants : impératif avec « vous ». « Construire » prend le radical construis- : construisez.'),

    // Palier 4 : saisie, vas-y, -es-en, et autres pièges
    O('c7-inv-401', 4, T, '', 'aller', 'Vas', '-y, Sarah, lance ton robot sur la piste !', 'Devant le mot « y », « va » prend un s pour la liaison : vas-y. Sans « y », on écrit simplement « va ».'),
    O('c7-inv-402', 4, T, 'Il reste des piles neuves dans le tiroir :', 'prendre', 'prends', '-en deux pour ta lampe, Tom.', '« Prendre » garde son s à l\'impératif avec « tu » : prends-en. Le trait d\'union relie le verbe et « en ».'),
    O('c7-inv-403', 4, T, 'Ces vis sont trop petites :', 'chercher', 'cherches', '-en de plus grandes dans la boîte, Léa.', 'Devant « en », un verbe en -er prend un s pour la liaison : cherches-en. Sans « en », on écrit « cherche ».'),
    O('c7-inv-404', 4, T, 'Le laboratoire est ouvert aujourd\'hui :', 'aller', 'allez', '-y avec vos parents, les enfants !', 'On parle aux enfants (« vos parents ») : impératif avec « vous », -ez. Le trait d\'union relie « allez » et « y ».'),
    O('c7-inv-405', 4, T, 'Ce bras de robot manque de vis :', 'ajouter', 'ajoutes', '-en deux, Hugo !', 'Devant « en », un verbe en -er prend un s pour la liaison : ajoutes-en. Sans « en », on écrit « ajoute ».'),
    O('c7-inv-406', 4, T, '', 'être', 'Soyez', 'curieux et posez des questions aux inventeurs, les enfants !', 'On parle aux enfants, et « posez » est à la 2e personne du pluriel : impératif d\'« être », soyez.'),
    O('c7-inv-407', 4, T, 'Ton robot a fini son parcours :', 'éteindre', 'éteins', '-le pour économiser la batterie, Malo.', '« Éteindre » n\'est pas en -er : à l\'impératif avec « tu », il garde son s, comme au présent : éteins-le.'),
    O('c7-inv-408', 4, T, 'Les piles de ta lampe sont usées :', 'changer', 'change', '-les vite, Zoé !', 'Le s de liaison ne s\'ajoute que devant « en » et « y ». Devant « les », un verbe en -er reste sans s : change-les.'),
    O('c7-inv-409', 4, T, 'Ce robot sait balayer : reposons-nous et', 'laisser', 'laissons', '-le nettoyer l\'atelier à notre place !', '« Reposons-nous », juste avant, montre que l\'ordre inclut celui qui parle. Impératif avec « nous », terminaison -ons : laissons-le.'),
    O('c7-inv-410', 4, T, 'Pour réussir ton robot,', 'suivre', 'suis', 'bien les étapes de la notice, Nathan.', 'Impératif de « suivre » avec « tu » : on reprend « tu suis » sans le sujet, avec son s.')
  ]);

  LettresBank.add('conj-8', [
    // Palier 1 : QCM, verbes en -er
    S('c8-inv-101', 1, T, 'Soudain, l\'ampoule', 'briller', 'brilla', 'au-dessus de la table de l\'inventeur.', '« Soudain » montre une action rapide et finie : c\'est le passé simple. Avec « elle », un verbe en -er finit par -a.', ['brillait', 'brillat', 'brillèrent']),
    S('c8-inv-102', 1, T, 'Le 17 décembre 1903, Orville Wright', 'piloter', 'pilota', 'le premier avion à moteur pendant douze secondes.', 'Une action précise, datée et terminée (« pendant douze secondes ») : passé simple. Avec « il », -a, sans t.', ['pilotas', 'pilotat', 'pilotèrent']),
    S('c8-inv-103', 1, T, 'Tout à coup, le robot', 'tourner', 'tourna', 'la tête vers les visiteurs.', '« Tout à coup » annonce une action soudaine : passé simple. Verbe en -er avec « il » : -a, jamais de t.', ['tournait', 'tournat', 'tournèrent']),
    S('c8-inv-104', 1, T, 'Alors les ingénieurs', 'appuyer', 'appuyèrent', 'sur le bouton et la machine démarra.', '« Alors » et « démarra » montrent une suite d\'actions au passé simple. Avec « ils », un verbe en -er prend -èrent.', ['appuyaient', 'appuya', 'appuyerent']),
    S('c8-inv-105', 1, T, 'Ce matin-là, je', 'monter', 'montai', 'dans la montgolfière et je saluai la foule.', '« Ce matin-là » et « je saluai » racontent des actions finies : passé simple. Avec « je », un verbe en -er prend -ai.', ['montais', 'monta', 'montas']),
    S('c8-inv-106', 1, T, 'Soudain, les machines de l\'imprimerie', 'démarrer', 'démarrèrent', 'dans un grand bruit joyeux.', '« Soudain » montre une action brève : passé simple. Le sujet est au pluriel (elles) : verbe en -er, -èrent.', ['démarraient', 'démarra', 'démarrerent']),
    S('c8-inv-107', 1, T, 'Ce jour-là, nous', 'visiter', 'visitâmes', 'le laboratoire de notre oncle, puis nous rentrâmes.', '« Ce jour-là » et « rentrâmes » montrent le passé simple. Avec « nous », un verbe en -er prend -âmes, avec un accent.', ['visitions', 'visitèrent', 'visitames']),
    S('c8-inv-108', 1, T, 'Tout à coup, l\'inventrice', 'crier', 'cria', '« Ça marche ! » et tout le monde applaudit.', '« Tout à coup » montre une action soudaine : passé simple. Avec « elle », un verbe en -er finit par -a.', ['criait', 'criat', 'crièrent']),
    S('c8-inv-109', 1, T, 'Un beau matin, l\'imprimeur', 'installer', 'installa', 'ses lettres en métal et imprima une affiche.', '« Un beau matin » et « imprima » racontent des actions finies : passé simple. Avec « il », -a, sans t.', ['installait', 'installat', 'installèrent']),
    S('c8-inv-110', 1, T, 'Ce soir-là, Alice et Rose', 'gagner', 'gagnèrent', 'le premier prix du concours d\'inventions.', '« Ce soir-là » marque un moment précis et terminé : passé simple. Avec « elles », un verbe en -er prend -èrent.', ['gagnâmes', 'gagna', 'gagnerent']),

    // Palier 2 : saisie, verbes en -it, -irent, -ut
    S('c8-inv-201', 2, T, 'Soudain, le robot', 'saisir', 'saisit', 'la balle et la lança dans le panier.', '« Soudain » et « lança » montrent le passé simple. « Saisir » se conjugue comme « finir » : il saisit, avec -it.'),
    S('c8-inv-202', 2, T, 'En 1800, Alessandro Volta', 'construire', 'construisit', 'la première pile électrique et la présenta aux savants.', 'Le récit enchaîne des actions finies (« présenta ») : passé simple. « Construire » donne il construisit, en -it.'),
    S('c8-inv-203', 2, T, 'Tout à coup, les visiteurs', 'applaudir', 'applaudirent', 'le petit robot, qui fit une révérence.', '« Tout à coup » et « fit » racontent des actions soudaines : passé simple. Avec « ils », « applaudir » prend -irent.'),
    S('c8-inv-204', 2, T, 'Ce matin-là, le docteur Fergusson', 'prendre', 'prit', 'son carnet et dessina son grand ballon.', '« Ce matin-là » et « dessina » racontent des actions finies : passé simple. « Prendre » fait il prit, en -it.'),
    S('c8-inv-205', 2, T, 'Alors j\'', 'ouvrir', 'ouvris', 'la boîte et découvris un robot tout neuf.', '« Alors » et « découvris » montrent une suite d\'actions : passé simple. Avec « je », « ouvrir » fait j\'ouvris.'),
    S('c8-inv-206', 2, T, 'Soudain, les élèves', 'sortir', 'sortirent', 'de l\'atelier et lancèrent une fusée à eau.', '« Soudain » et « lancèrent » montrent le passé simple. Avec « ils », « sortir » prend la terminaison -irent.'),
    S('c8-inv-207', 2, T, 'Le 28 décembre 1895, le public', 'voir', 'vit', 'les films des frères Lumière et s\'émerveilla.', 'Une date précise et « s\'émerveilla » au passé simple : récit d\'actions finies. « Voir » fait il vit.'),
    S('c8-inv-208', 2, T, 'Alors nous', 'choisir', 'choisîmes', 'les plus belles pièces et nous construisîmes un robot.', '« Alors » et « construisîmes » montrent le passé simple. Avec « nous », « choisir » prend -îmes, avec un accent.'),
    S('c8-inv-209', 2, T, 'Ce jour-là, la jeune ingénieure', 'lire', 'lut', 'la notice puis répara la machine en un instant.', '« Ce jour-là » et « répara » racontent des actions finies : passé simple. « Lire » fait il lut, en -ut.'),
    S('c8-inv-210', 2, T, 'Soudain, les deux inventeurs', 'comprendre', 'comprirent', 'pourquoi le moteur chauffait et le réparèrent.', '« Soudain » et « réparèrent » montrent le passé simple. Avec « ils », « comprendre » fait -irent : comprirent.'),

    // Palier 3 : saisie, verbes variés, « je » et « nous »
    S('c8-inv-301', 3, T, 'Le 10 mars 1876, Graham Bell', 'appeler', 'appela', 'son assistant Watson, qui l\'entendit au téléphone.', 'Une date précise et « entendit » au passé simple : récit d\'actions finies. « Appeler » avec « il » : -a, avec un seul l.'),
    S('c8-inv-302', 3, T, 'Soudain, je', 'vouloir', 'voulus', 'savoir comment marchait l\'horloge et je l\'ouvris.', '« Soudain » et « ouvris » montrent le passé simple. « Vouloir » fait -us avec « je » : je voulus.'),
    S('c8-inv-303', 3, T, 'En 1911, Marie Curie', 'recevoir', 'reçut', 'un second prix Nobel à Stockholm, où elle donna une conférence.', 'Le récit continue au passé simple (« donna ») : action finie. « Recevoir » fait il reçut, avec une cédille devant le u.'),
    S('c8-inv-304', 3, T, 'Alors nous', 'mettre', 'mîmes', 'le prototype en marche et il roula tout seul.', '« Alors » et « roula » montrent une suite d\'actions : passé simple. Avec « nous », « mettre » fait nous mîmes.'),
    S('c8-inv-305', 3, T, 'Cette année-là, grâce à son robot, l\'inventeur', 'connaître', 'connut', 'un grand succès et reçut un prix.', '« Cette année-là » et « reçut » racontent des faits finis : passé simple. « Connaître » fait il connut, en -ut.'),
    S('c8-inv-306', 3, T, 'Vers 1827, Nicéphore Niépce installa un appareil à sa fenêtre et', 'prendre', 'prit', 'la plus ancienne photographie connue.', '« Installa », juste avant, est au passé simple : la suite aussi. « Prendre » fait il prit, en -it, sans d.'),
    S('c8-inv-307', 3, T, 'Tout à coup, les deux robots', 'courir', 'coururent', 'vers la ligne d\'arrivée et la franchirent ensemble.', '« Tout à coup » et « franchirent » montrent le passé simple. « Courir » fait -urent avec « ils » : coururent.'),
    S('c8-inv-308', 3, T, 'Ce jour-là, j\'', 'écrire', 'écrivis', 'une lettre à mon inventeur préféré, puis je la postai.', '« Ce jour-là » et « postai » montrent le passé simple. « Écrire » prend le radical écriv- : j\'écrivis.'),
    S('c8-inv-309', 3, T, 'Alors les enfants', 'peindre', 'peignirent', 'le robot en rouge et l\'exposèrent.', '« Alors » et « exposèrent » montrent le passé simple. « Peindre » prend le radical peign- : ils peignirent.'),
    S('c8-inv-310', 3, T, 'Soudain, nous', 'découvrir', 'découvrîmes', 'une vieille machine à écrire et nous l\'essayâmes.', '« Soudain » et « essayâmes » montrent le passé simple. Avec « nous », « découvrir » fait -îmes, avec un accent.'),

    // Palier 4 : saisie, venir, tenir, être, avoir, faire
    S('c8-inv-401', 4, T, 'Après bien des essais, le prototype', 'devenir', 'devint', 'enfin silencieux et toute l\'équipe sauta de joie.', '« Sauta », au passé simple, montre un récit d\'actions finies. « Devenir » se conjugue comme « venir » : il devint, en -int.'),
    S('c8-inv-402', 4, T, 'Ce jour-là, des centaines de visiteurs', 'venir', 'vinrent', 'admirer les robots de la fête de la science.', '« Ce jour-là » marque un moment précis : passé simple. « Venir » fait -inrent avec « ils » : ils vinrent.'),
    S('c8-inv-403', 4, T, 'Soudain, l\'inventeur', 'avoir', 'eut', 'une idée géniale et courut la dessiner.', '« Soudain » et « courut » racontent des actions brèves : passé simple. « Avoir » est irrégulier : il eut, avec -ut.'),
    S('c8-inv-404', 4, T, 'En 1783, à Annonay, les frères Montgolfier', 'faire', 'firent', 'voler un ballon d\'air chaud, et la foule les acclama.', '« Acclama », au passé simple, raconte la suite : récit d\'actions finies. « Faire » est irrégulier : ils firent, avec -irent.'),
    S('c8-inv-405', 4, T, 'Ce soir-là, la démonstration', 'être', 'fut', 'un immense succès et les visiteurs applaudirent.', '« Ce soir-là » et « applaudirent » racontent des faits finis : passé simple. « Être » fait il fut, avec -ut.', { variants: ['était'] }),
    S('c8-inv-406', 4, T, 'Soudain, je', 'retenir', 'retins', 'le robot au bord de la table et le reposai doucement.', '« Soudain » et « reposai » racontent des actions finies : passé simple. « Retenir » se conjugue comme « tenir » : je retins.'),
    S('c8-inv-407', 4, T, 'Le lendemain, nous', 'revenir', 'revînmes', 'au musée et nous admirâmes la machine de Pascal.', '« Le lendemain » et « admirâmes » racontent des actions finies : passé simple. Avec « nous », « revenir » fait revînmes, avec un accent.'),
    S('c8-inv-408', 4, T, 'Ce jour-là, nous', 'être', 'fûmes', 'les premiers à essayer le robot et nous le trouvâmes génial.', '« Ce jour-là » et « trouvâmes » montrent le passé simple. Avec « nous », « être » fait nous fûmes, avec un accent.'),
    S('c8-inv-409', 4, T, 'Tout à coup, les deux ingénieures', 'avoir', 'eurent', 'l\'idée d\'ajouter des roues et se mirent au travail.', '« Tout à coup » et « se mirent » racontent des actions soudaines : passé simple. Avec « elles », « avoir » fait elles eurent.'),
    S('c8-inv-410', 4, T, 'Alors je', 'faire', 'fis', 'une démonstration et les élèves applaudirent.', '« Alors » et « applaudirent » montrent une suite d\'actions : passé simple. « Faire » fait je fis, avec -is.')
  ]);
})();
