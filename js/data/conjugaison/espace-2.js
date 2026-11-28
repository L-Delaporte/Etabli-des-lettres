/** Thème espace : phrases des terres 5 à 8 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'espace';
  const C = LettresBank.form('conj-5', 'passe-compose');
  const D = LettresBank.form('conj-6', 'conditionnel');
  const O = LettresBank.form('conj-7', 'imperatif');
  const S = LettresBank.form('conj-8', 'passe-simple');

  LettresBank.add('conj-5', [
    // Palier 1 : QCM, participes en -é et en -i après avoir
    C('c5-esp-101', 1, T, 'Hier soir, nous avons', 'observer', 'observé', 'la Lune avec les jumelles de papa.', '« Hier soir » et l\'auxiliaire « avons » annoncent le passé composé. Verbe en -er : le participe passé finit par -é.', ['observer', 'observait', 'observez']),
    C('c5-esp-102', 1, T, 'L\'an dernier, ma classe a', 'visiter', 'visité', 'un observatoire dans les montagnes.', '« L\'an dernier » et l\'auxiliaire « a » forment le passé composé. Remplace par « vendu » : c\'est le participe en -é.', ['visiter', 'visitait', 'visitez']),
    C('c5-esp-103', 1, T, 'Ce matin, l\'astronaute a', 'réparer', 'réparé', 'un panneau solaire de la station spatiale.', 'Après l\'auxiliaire « a », on écrit le participe passé. Pour un verbe en -er, il finit par -é : réparé.', ['réparer', 'réparait', 'réparez']),
    C('c5-esp-104', 1, T, 'Samedi dernier, j\'ai', 'finir', 'fini', 'ma maquette du système solaire.', 'Après « j\'ai », c\'est le participe passé. Au féminin on dit « finie » : on n\'entend rien après le i, donc fini.', ['finis', 'finit', 'finir']),
    C('c5-esp-105', 1, T, 'Pendant la nuit, le télescope a', 'photographier', 'photographié', 'une comète très lointaine.', 'L\'auxiliaire « a » est au présent : il faut le participe passé. Verbe en -er, terminaison -é : photographié.', ['photographier', 'photographiait', 'photographiez']),
    C('c5-esp-106', 1, T, 'Hier, à la bibliothèque, tu as', 'choisir', 'choisi', 'un livre sur la planète Mars.', '« Hier » et « tu as » demandent le participe passé. Au féminin, « choisie » : rien ne s\'entend après le i, donc choisi.', ['choisis', 'choisit', 'choisir']),
    C('c5-esp-107', 1, T, 'En 1969, deux astronautes ont', 'marcher', 'marché', 'sur la Lune pour la première fois.', '« En 1969 » situe l\'action dans le passé, et « ont » est l\'auxiliaire. Verbe en -er : le participe finit par -é.', ['marcher', 'marchaient', 'marchez']),
    C('c5-esp-108', 1, T, 'Hier après-midi, la fusée a', 'décoller', 'décollé', 'sous les applaudissements du public.', 'Avec l\'auxiliaire « a » au présent, c\'est le passé composé : le participe des verbes en -er finit par -é.', ['décoller', 'décollait', 'décollez']),
    C('c5-esp-109', 1, T, 'Ce soir-là, vous avez', 'applaudir', 'applaudi', 'le retour de l\'équipage sur Terre.', 'Après « vous avez », il faut le participe passé. Les verbes comme « finir » ont un participe en -i : applaudi.', ['applaudis', 'applaudit', 'applaudir']),
    C('c5-esp-110', 1, T, 'La semaine dernière, nous avons', 'dessiner', 'dessiné', 'les constellations du ciel d\'hiver.', '« La semaine dernière » et « avons » forment le passé composé. Remplace par « vendu » : c\'est le participe en -é.', ['dessiner', 'dessinions', 'dessinez']),
    // Palier 2 : saisie, participes en -é, -i et -u
    C('c5-esp-201', 2, T, 'Hier, Léa a', 'regarder', 'regardé', 'les anneaux de Saturne dans un petit télescope.', '« Hier » et l\'auxiliaire « a » annoncent le passé composé. Verbe en -er : le participe passé finit par -é.'),
    C('c5-esp-202', 2, T, 'Ce matin, les élèves ont', 'remplir', 'rempli', 'leur fusée à eau avant le lancement.', 'Après l\'auxiliaire « ont », c\'est le participe passé. « Remplir » est comme « finir » : il finit par -i.'),
    C('c5-esp-203', 2, T, 'Dimanche dernier, nous avons', 'lancer', 'lancé', 'notre fusée en carton dans le parc.', 'Après « avons », on écrit le participe passé en -é. Devant le é, le c fait déjà [s] : pas besoin de cédille.'),
    C('c5-esp-204', 2, T, 'Hier soir, tu as', 'voir', 'vu', 'trois étoiles filantes au-dessus du jardin.', '« Hier soir » et « tu as » demandent le participe passé. Le participe de « voir » est « vu », sans lettre muette.'),
    C('c5-esp-205', 2, T, 'Ce jour-là, l\'équipage a', 'réussir', 'réussi', 'un amarrage parfait à la station spatiale.', 'Après l\'auxiliaire « a », c\'est le participe passé. « Réussir » se conjugue comme « finir » : réussi, en -i.'),
    C('c5-esp-206', 2, T, 'La semaine dernière, j\'ai', 'lire', 'lu', 'un roman sur un voyage vers Mars.', '« La semaine dernière » et « j\'ai » forment le passé composé. Le participe de « lire » est « lu », en -u.'),
    C('c5-esp-207', 2, T, 'À midi, les astronautes ont', 'manger', 'mangé', 'des légumes en sachet, puis ils ont repris le travail.', 'L\'autre verbe « ont repris » est au passé composé, celui-ci aussi : après « ont », le participe en -é.'),
    C('c5-esp-208', 2, T, 'Ce matin, vous avez', 'nettoyer', 'nettoyé', 'les lentilles du télescope du club.', 'Après « vous avez », c\'est le participe passé, pas le présent en -ez : verbe en -er, terminaison -é.'),
    C('c5-esp-209', 2, T, 'Avant-hier, nous avons', 'obéir', 'obéi', 'aux consignes du guide du planétarium.', '« Avant-hier » et « avons » annoncent le passé composé. « Obéir » est comme « finir » : le participe finit par -i.'),
    C('c5-esp-210', 2, T, 'L\'été dernier, mon cousin a', 'bâtir', 'bâti', 'une petite fusée en bois et en carton.', '« L\'été dernier » et l\'auxiliaire « a » forment le passé composé. Au féminin, « bâtie » : le participe est bâti.'),
    // Palier 3 : saisie, participes en -is, -it, -ert, -int, et deux verbes de mouvement avec être
    C('c5-esp-301', 3, T, 'Hier soir, l\'astronome a', 'prendre', 'pris', 'de belles photos de la nébuleuse.', 'Après « a », c\'est le participe passé. Au féminin on dit « prise » : on entend le s, donc pris.'),
    C('c5-esp-302', 3, T, 'Ce matin, la maîtresse a', 'écrire', 'écrit', 'le nom des huit planètes au tableau.', 'Après l\'auxiliaire « a », le participe passé. Au féminin, « écrite » fait entendre le t : écrit.'),
    C('c5-esp-303', 3, T, 'Hier, le guide a', 'ouvrir', 'ouvert', 'la coupole de l\'observatoire pour nous montrer le ciel.', '« Hier » et « a » annoncent le passé composé. Le participe d\'« ouvrir » est « ouvert » (au féminin, ouverte).'),
    C('c5-esp-304', 3, T, 'L\'an dernier, nous avons', 'peindre', 'peint', 'une grande fresque du système solaire.', 'Après « avons », c\'est le participe passé. Au féminin, « peinte » fait entendre le t : peint.'),
    C('c5-esp-305', 3, T, 'Pour le carnaval, tu as', 'mettre', 'mis', 'une combinaison d\'astronaute toute blanche.', 'Après « tu as », le participe passé. Au féminin, « mise » fait entendre le s : on écrit mis.'),
    C('c5-esp-306', 3, T, 'Hier soir, les enfants ont', 'apercevoir', 'aperçu', 'la station spatiale qui traversait le ciel.', 'Après « ont », le participe passé en -u. Devant le u, il faut une cédille pour garder le son [s] : aperçu.'),
    C('c5-esp-307', 3, T, 'Hier, l\'astronaute a', 'dire', 'dit', 'bonjour aux élèves depuis la station spatiale.', '« Hier » et « a » forment le passé composé. Au féminin, « dite » fait entendre le t : dit.'),
    C('c5-esp-308', 3, T, 'Mardi dernier, Clara est', 'aller', 'allée', 'au planétarium avec sa classe.', '« Aller » est un verbe de mouvement : auxiliaire être. Le participe s\'accorde avec Clara, au féminin : allée.'),
    C('c5-esp-309', 3, T, 'Le mois dernier, Thomas et Paul sont', 'revenir', 'revenus', 'sur Terre après six mois dans l\'espace.', 'Avec l\'auxiliaire être, le participe s\'accorde avec le sujet : Thomas et Paul, masculin pluriel, donc revenus.'),
    C('c5-esp-310', 3, T, 'Ce matin, j\'ai', 'découvrir', 'découvert', 'un livre passionnant sur les comètes.', 'Après « j\'ai », le participe passé. « Découvrir » fait « découvert », comme « ouvrir » fait « ouvert ».'),
    // Palier 4 : saisie, pièges : être et l'accord, participes en -uit, -eint, -is, -ert
    C('c5-esp-401', 4, T, 'Hier soir, Léa et Inès sont', 'sortir', 'sorties', 'sur la terrasse pour admirer les étoiles filantes.', 'Verbe de mouvement : auxiliaire être. Le participe s\'accorde avec Léa et Inès, féminin pluriel : sorties.'),
    C('c5-esp-402', 4, T, 'En 1969, la mission Apollo 11 est', 'partir', 'partie', 'de Floride pour rejoindre la Lune.', 'Avec l\'auxiliaire être, le participe s\'accorde avec le sujet : « la mission » est au féminin, donc partie.'),
    C('c5-esp-403', 4, T, 'Ce matin, la capsule de l\'équipage est', 'revenir', 'revenue', 'sur Terre, freinée par de grands parachutes.', 'Auxiliaire être : le participe s\'accorde avec « la capsule », au féminin singulier. On ajoute un e : revenue.'),
    C('c5-esp-404', 4, T, 'L\'an dernier, des ingénieurs ont', 'construire', 'construit', 'un robot pour explorer Mars.', 'Après « ont », le participe passé. Au féminin, « construite » fait entendre le t : construit.'),
    C('c5-esp-405', 4, T, 'Ce matin, la maîtresse a', 'promettre', 'promis', 'une sortie à l\'observatoire pour le printemps.', 'Après l\'auxiliaire « a », le participe passé. Comme « mettre » donne « mis », « promettre » donne « promis » (promise).'),
    C('c5-esp-406', 4, T, 'Dimanche, mes parents et moi avons', 'courir', 'couru', 'jusqu\'en haut de la colline pour voir l\'éclipse.', '« Mes parents et moi » vaut « nous » : après « avons », le participe de « courir » est « couru », en -u.'),
    C('c5-esp-407', 4, T, 'L\'an dernier, ma tante a', 'offrir', 'offert', 'un vrai télescope à mon frère.', 'Après « a », le participe passé. « Offrir » fait « offert », comme « ouvrir » fait « ouvert » (offerte).'),
    C('c5-esp-408', 4, T, 'Hier soir, Nina a', 'éteindre', 'éteint', 'toutes les lumières pour mieux voir la Voie lactée.', 'Après « a », le participe passé. Au féminin, « éteinte » fait entendre le t : éteint, comme peint.'),
    C('c5-esp-409', 4, T, 'Avant-hier, vous avez', 'apprendre', 'appris', 'le nom de toutes les phases de la Lune.', 'Après « vous avez », le participe passé, pas le présent. Au féminin, « apprise » fait entendre le s : appris.'),
    C('c5-esp-410', 4, T, 'La semaine dernière, Marie est', 'monter', 'montée', 'en haut de la tour de l\'observatoire.', '« Monter » est un verbe de mouvement : auxiliaire être. Le participe s\'accorde avec Marie, au féminin : montée.')
  ]);

  LettresBank.add('conj-6', [
    // Palier 1 : QCM, verbes en -er au conditionnel
    D('c6-esp-101', 1, T, 'Si j\'avais un télescope, je', 'regarder', 'regarderais', 'les cratères de la Lune chaque soir.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », la terminaison est -rais.', ['regarderai', 'regarde', 'regarderait']),
    D('c6-esp-102', 1, T, 'Si nous habitions sur Mars, nous', 'marcher', 'marcherions', 'sur un sol tout rouge.', 'Après « si nous habitions » (imparfait), on met le conditionnel. Avec « nous », la terminaison est -rions.', ['marcherons', 'marchons', 'marcheriez']),
    D('c6-esp-103', 1, T, 'Si tu étais astronaute, tu', 'flotter', 'flotterais', 'dans la station spatiale.', '« Si tu étais » : la condition est à l\'imparfait, la suite au conditionnel. Avec « tu », c\'est -rais.', ['flotteras', 'flottes', 'flotterait']),
    D('c6-esp-104', 1, T, 'Si la fusée était prête, elle', 'décoller', 'décollerait', 'dès ce soir.', '« Si la fusée était prête » est à l\'imparfait, donc conditionnel ensuite. Avec « elle », c\'est -rait.', ['décollera', 'décolle', 'décolleraient']),
    D('c6-esp-105', 1, T, 'À ta place, je', 'demander', 'demanderais', 'conseil à l\'astronome du club.', '« À ta place » donne un conseil imaginaire : c\'est le conditionnel. Avec « je », la terminaison est -rais.', ['demanderai', 'demandais', 'demanderait']),
    D('c6-esp-106', 1, T, 'Les astronautes', 'admirer', 'admireraient', 'la Terre toute la journée s\'ils avaient le temps.', '« S\'ils avaient le temps » est à l\'imparfait : le verbe principal est au conditionnel, -raient avec « ils ».', ['admireront', 'admiraient', 'admirerait']),
    D('c6-esp-107', 1, T, 'Si vous visitiez la station spatiale, vous', 'manger', 'mangeriez', 'des repas en sachets.', 'Après « si vous visitiez » (imparfait), c\'est le conditionnel. Avec « vous », la terminaison est -riez.', ['mangerez', 'mangez', 'mangerions']),
    D('c6-esp-108', 1, T, 'Si le ciel était dégagé, nous', 'observer', 'observerions', 'la comète ce soir.', '« Si le ciel était dégagé » est une condition à l\'imparfait : le conditionnel suit. Avec « nous », -rions.', ['observerons', 'observons', 'observeriez']),
    D('c6-esp-109', 1, T, 'Si tu avais des jumelles, tu', 'repérer', 'repérerais', 'facilement les lunes de Jupiter.', '« Si tu avais » est à l\'imparfait : la suite est au conditionnel. Infinitif « repérer » + -ais : repérerais.', ['repéreras', 'repérais', 'repérerait']),
    D('c6-esp-110', 1, T, 'Si Léo trouvait une météorite, il la', 'montrer', 'montrerait', 'à toute sa classe.', '« Si Léo trouvait » est à l\'imparfait : le conditionnel suit. Avec « il », la terminaison est -rait.', ['montrera', 'montrait', 'montreraient']),
    // Palier 2 : saisie, verbes en -er, -ir et -re
    D('c6-esp-201', 2, T, 'Si j\'étais astronaute, je', 'dormir', 'dormirais', 'attaché dans un sac de couchage.', '« Si j\'étais » est à l\'imparfait : la suite est au conditionnel. Infinitif « dormir » + -ais : dormirais.'),
    D('c6-esp-202', 2, T, 'Si nous partions vers Mars, le voyage', 'durer', 'durerait', 'environ sept mois.', '« Si nous partions » est à l\'imparfait : le conditionnel suit. « Le voyage » vaut « il » : terminaison -rait.'),
    D('c6-esp-203', 2, T, 'Si tu lisais ce livre sur les étoiles, tu', 'apprendre', 'apprendrais', 'plein de choses étonnantes.', 'Condition à l\'imparfait (« si tu lisais ») : conditionnel. On enlève le e d\'« apprendre » et on ajoute -rais.'),
    D('c6-esp-204', 2, T, 'Les élèves', 'écrire', 'écriraient', 'à l\'astronaute s\'ils connaissaient son adresse.', '« S\'ils connaissaient » est à l\'imparfait : le conditionnel suit. Avec « ils », on écrit écri- + -raient.'),
    D('c6-esp-205', 2, T, 'À ta place, je', 'choisir', 'choisirais', 'le télescope le plus léger pour le transporter.', '« À ta place » imagine une situation : conditionnel. Infinitif « choisir » + -ais avec « je » : choisirais.'),
    D('c6-esp-206', 2, T, 'Si la comète passait près de la Terre, elle', 'briller', 'brillerait', 'dans le ciel pendant des semaines.', '« Si la comète passait » est à l\'imparfait : le conditionnel suit. Avec « elle », la terminaison est -rait.'),
    D('c6-esp-207', 2, T, 'Si vous fabriquiez une fusée à eau, vous', 'remplir', 'rempliriez', 'son réservoir à moitié.', '« Si vous fabriquiez » est à l\'imparfait : conditionnel ensuite. Avec « vous », infinitif « remplir » + -iez.'),
    D('c6-esp-208', 2, T, 'Si Lina gagnait le concours, elle', 'partir', 'partirait', 'visiter un centre spatial.', '« Si Lina gagnait » est une condition à l\'imparfait : la suite est au conditionnel, -rait avec « elle ».'),
    D('c6-esp-209', 2, T, 'Si tu prenais ma lunette, tu', 'découvrir', 'découvrirais', 'les anneaux de Saturne.', '« Si tu prenais » est à l\'imparfait : c\'est le conditionnel qui suit. Avec « tu », la terminaison est -rais.'),
    D('c6-esp-210', 2, T, 'Nous', 'finir', 'finirions', 'la maquette de la station ce soir si nous avions assez de colle.', '« Si nous avions » est à l\'imparfait : le premier verbe est au conditionnel. Avec « nous », c\'est -rions.'),
    // Palier 3 : saisie, conditionnels irréguliers et demandes polies
    D('c6-esp-301', 3, T, 'Si j\'habitais sur la Lune, je', 'être', 'serais', 'six fois plus léger que sur Terre.', '« Si j\'habitais » est à l\'imparfait : conditionnel. « Être » change de radical : ser- + -ais, je serais.'),
    D('c6-esp-302', 3, T, 'Si tu marchais sur Mars, tu', 'voir', 'verrais', 'un ciel orangé au-dessus de toi.', '« Si tu marchais » est à l\'imparfait : conditionnel. « Voir » a pour radical verr- : tu verrais.'),
    D('c6-esp-303', 3, T, 'Si nous avions un vaisseau, nous', 'aller', 'irions', 'jusqu\'à Jupiter pendant les vacances.', '« Si nous avions » est à l\'imparfait : conditionnel. « Aller » prend le radical ir- : nous irions.'),
    D('c6-esp-304', 3, T, 'Si les astronautes restaient plus longtemps, ils', 'faire', 'feraient', 'encore plus d\'expériences.', '« S\'ils restaient » : la condition est à l\'imparfait. « Faire » a le radical fer- : ils feraient.'),
    D('c6-esp-305', 3, T, 'Si ce n\'était pas trop compliqué, vous', 'pouvoir', 'pourriez', 'nous montrer Saturne, s\'il vous plaît ?', 'Demande polie avec « si ce n\'était pas » à l\'imparfait : conditionnel. « Pouvoir » fait pourr- : vous pourriez.'),
    D('c6-esp-306', 3, T, 'Si vous étiez sur la Lune, vous', 'avoir', 'auriez', 'besoin d\'une combinaison pour respirer.', '« Si vous étiez » est à l\'imparfait : conditionnel. « Avoir » prend le radical aur- : vous auriez.'),
    D('c6-esp-307', 3, T, 'Si tu m\'invitais à l\'observatoire, je', 'venir', 'viendrais', 'avec plaisir.', '« Si tu m\'invitais » est à l\'imparfait : conditionnel. « Venir » a le radical viendr- : je viendrais.'),
    D('c6-esp-308', 3, T, 'Si nous lisions ce livre, nous', 'savoir', 'saurions', 'pourquoi les étoiles scintillent.', '« Si nous lisions » est à l\'imparfait : conditionnel. « Savoir » a le radical saur- : nous saurions.'),
    D('c6-esp-309', 3, T, 'Si ce robot roulait sur Mars, il', 'envoyer', 'enverrait', 'des photos à la Terre chaque jour.', '« Si ce robot roulait » est à l\'imparfait : conditionnel. « Envoyer » a le radical enverr- : il enverrait.'),
    D('c6-esp-310', 3, T, 'Si tu pouvais voyager dans l\'espace, tu', 'vouloir', 'voudrais', 'visiter quelle planète ?', '« Si tu pouvais » est à l\'imparfait : conditionnel. « Vouloir » a le radical voudr- : tu voudrais.'),
    // Palier 4 : saisie, pièges -rai (futur) ou -rais (conditionnel) avec « je »
    D('c6-esp-401', 4, T, 'Quand tu viendras à la maison, je te', 'montrer', 'montrerai', 'ma carte du ciel.', '« Quand tu viendras » est au futur : c\'est sûr, donc futur aussi. Avec « je », le futur finit par -rai, sans s.'),
    D('c6-esp-402', 4, T, 'Si j\'avais une fusée, je', 'visiter', 'visiterais', 'les lunes de Saturne.', '« Si j\'avais » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « je », la terminaison est -rais.'),
    D('c6-esp-403', 4, T, 'Demain soir, quand la nuit sera noire, j\'', 'observer', 'observerai', 'les étoiles avec toi.', '« Quand la nuit sera noire » est au futur : c\'est prévu et certain. Futur avec « je » : -rai, sans s.'),
    D('c6-esp-404', 4, T, 'Si je trouvais une météorite, je la', 'donner', 'donnerais', 'au musée des sciences.', '« Si je trouvais » est à l\'imparfait : le verbe suivant est au conditionnel. Avec « je » : -rais.'),
    D('c6-esp-405', 4, T, 'L\'été prochain, quand nous serons au planétarium, je', 'prendre', 'prendrai', 'des photos du dôme.', '« L\'été prochain » et « quand nous serons » annoncent un futur certain. Avec « je », le futur finit par -rai.'),
    D('c6-esp-406', 4, T, 'Si je savais programmer, je', 'créer', 'créerais', 'un jeu vidéo sur les astronautes.', '« Si je savais » est à l\'imparfait : conditionnel. On garde l\'infinitif « créer » en entier, puis -ais : créerais.'),
    D('c6-esp-407', 4, T, 'Dès que le télescope sera réparé, je', 'pouvoir', 'pourrai', 'enfin voir Jupiter.', '« Dès que le télescope sera réparé » est au futur : c\'est certain. Futur de « pouvoir » avec « je » : pourrai.'),
    D('c6-esp-408', 4, T, 'Si j\'étais à ta place, je', 'faire', 'ferais', 'mon exposé sur les comètes.', '« Si j\'étais à ta place » : condition à l\'imparfait, donc conditionnel. Radical fer- et -ais : je ferais.'),
    D('c6-esp-409', 4, T, 'Lorsque je serai grand, je', 'devenir', 'deviendrai', 'ingénieur dans un centre spatial.', '« Lorsque je serai grand » est au futur : c\'est un projet sûr. Futur avec « je » : deviendr- + -ai.'),
    D('c6-esp-410', 4, T, 'Si je pouvais voyager dans le temps, j\'', 'assister', 'assisterais', 'au premier pas sur la Lune.', '« Si je pouvais » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « je », la terminaison est -rais.')
  ]);

  LettresBank.add('conj-7', [
    // Palier 1 : QCM, verbes en -er aux trois personnes
    O('c7-esp-101', 1, T, '', 'regarder', 'Regarde', 'dans ta lunette, Léo : ce point brillant, c\'est Vénus !', 'On parle à Léo (« ta lunette ») : impératif avec « tu ». Les verbes en -er n\'ont pas de s : regarde.', ['Regardes', 'Regardez', 'Regarder']),
    O('c7-esp-102', 1, T, '', 'ranger', 'Rangez', 'vos cartes du ciel dans le classeur, les enfants.', 'On parle aux enfants (« vos cartes ») : impératif avec « vous ». La terminaison est -ez : rangez.', ['Rangé', 'Ranger', 'Range']),
    O('c7-esp-103', 1, T, '', 'préparer', 'Préparons', 'ensemble nos sacs pour la nuit des étoiles !', '« Ensemble » et « nos sacs » : on se donne un ordre à nous-mêmes. Impératif avec « nous » : -ons.', ['Préparont', 'Préparer', 'Préparions']),
    O('c7-esp-104', 1, T, 'Pour bien voir la comète,', 'installer', 'installe', 'ton télescope loin des lampadaires.', 'C\'est un conseil donné à une personne (« ton télescope ») : impératif avec « tu », sans s pour un verbe en -er.', ['installes', 'installez', 'installer']),
    O('c7-esp-105', 1, T, '', 'écouter', 'Écoutez', 'bien les conseils de votre guide, les amis.', 'On parle à plusieurs amis (« votre guide ») : impératif avec « vous ». La terminaison est -ez.', ['Écouter', 'Écouté', 'Écoute']),
    O('c7-esp-106', 1, T, 'Maman, s\'il te plaît,', 'réveiller', 'réveille', 'toute la famille à minuit pour l\'éclipse de Lune.', '« S\'il te plaît » montre qu\'on parle à une seule personne : impératif avec « tu », sans s : réveille.', ['réveilles', 'réveillez', 'réveiller']),
    O('c7-esp-107', 1, T, '', 'observer', 'Observons', 'tous ensemble le lever de la Lune.', '« Tous ensemble » : celui qui parle se compte dans le groupe. Impératif avec « nous » : -ons, sans sujet.', ['Observont', 'Observer', 'Observions']),
    O('c7-esp-108', 1, T, 'Mes élèves,', 'noter', 'notez', 'dans vos cahiers le nom des huit planètes.', 'On parle aux élèves (« vos cahiers ») : impératif avec « vous ». Les verbes en -er prennent -ez.', ['noter', 'noté', 'notes']),
    O('c7-esp-109', 1, T, '', 'demander', 'Demande', 'à ton père de t\'emmener au planétarium.', 'On parle à une seule personne (« ton père ») : impératif avec « tu ». Verbe en -er : pas de s, demande.', ['Demandes', 'Demander', 'Demandez']),
    O('c7-esp-110', 1, T, '', 'compter', 'Comptons', 'ensemble les secondes avant le décollage : dix, neuf, huit !', '« Ensemble » : on s\'inclut dans le groupe. Impératif avec « nous », terminaison -ons : comptons.', ['Comptont', 'Compter', 'Comptions']),
    // Palier 2 : saisie, -er sans s, autres verbes avec s
    O('c7-esp-201', 2, T, '', 'finir', 'Finis', 'vite ton dessin de la fusée, Tom, le car arrive.', 'On parle à Tom : impératif avec « tu ». « Finir » n\'est pas un verbe en -er : il garde son s.'),
    O('c7-esp-202', 2, T, 'Les enfants,', 'prendre', 'prenez', 'vos lampes rouges pour la soirée d\'observation.', 'On parle aux enfants (« vos lampes ») : impératif avec « vous ». « Prendre » donne prenez.'),
    O('c7-esp-203', 2, T, '', 'choisir', 'Choisissons', 'ensemble notre planète pour l\'exposé.', '« Ensemble » et « notre planète » : impératif avec « nous ». « Choisir » est comme « finir » : -issons.'),
    O('c7-esp-204', 2, T, '', 'attendre', 'Attends', 'la fin du compte à rebours avant de lancer ta fusée à eau !', 'On parle à une personne (« ta fusée ») : impératif avec « tu ». « Attendre » n\'est pas en -er : attends, avec s.'),
    O('c7-esp-205', 2, T, 'Toi et moi,', 'partir', 'partons', 'tôt demain pour voir le lever du Soleil.', '« Toi et moi » veut dire « nous » : impératif avec « nous ». La terminaison est -ons : partons.'),
    O('c7-esp-206', 2, T, '', 'dessiner', 'Dessine', 'les anneaux de Saturne sur ta feuille, Inès.', 'On parle à Inès : impératif avec « tu ». Verbe en -er : pas de s à la fin, dessine.'),
    O('c7-esp-207', 2, T, 'Mesdames et messieurs,', 'attacher', 'attachez', 'vos ceintures : la navette va décoller !', 'On parle à plusieurs passagers (« vos ceintures ») : impératif avec « vous », terminaison -ez.'),
    O('c7-esp-208', 2, T, '', 'lire', 'Lis', 'ce livre sur les comètes, tu vas adorer !', '« Tu vas adorer » montre qu\'on parle à une personne : impératif avec « tu ». « Lire » garde son s : lis.'),
    O('c7-esp-209', 2, T, '', 'applaudir', 'Applaudissons', 'tous ensemble nos astronautes qui reviennent de la station !', '« Tous ensemble » et « nos astronautes » : impératif avec « nous ». Comme « finir » : -issons.'),
    O('c7-esp-210', 2, T, '', 'répondre', 'Répondez', 'à la question du quiz, les amis : quelle est la plus grosse planète ?', 'On parle aux amis : impératif avec « vous ». « Répondre » donne répondez, terminaison -ez.'),
    // Palier 3 : saisie, être, avoir, aller, faire, venir, dire, savoir
    O('c7-esp-301', 3, T, '', 'être', 'Sois', 'patient, Hugo : les étoiles filantes vont bientôt apparaître.', 'On parle à Hugo : impératif avec « tu ». « Être » est irrégulier : sois (soyons, soyez).'),
    O('c7-esp-302', 3, T, '', 'avoir', 'Ayez', 'toujours une lampe rouge pendant les observations, les enfants.', 'On parle aux enfants : impératif avec « vous ». « Avoir » est irrégulier : ayez, sans i après le y.'),
    O('c7-esp-303', 3, T, '', 'aller', 'Va', 'chercher la carte du ciel dans ton sac, Lina.', 'On parle à Lina : impératif avec « tu ». « Aller » se comporte comme un verbe en -er : va, sans s.'),
    O('c7-esp-304', 3, T, '', 'faire', 'Faites', 'silence, les amis : l\'astronaute va parler.', 'On parle aux amis : impératif avec « vous ». « Faire » est irrégulier : faites, comme « vous faites ».'),
    O('c7-esp-305', 3, T, '', 'venir', 'Viens', 'voir la Lune dans le télescope, Sacha, elle est magnifique !', 'On parle à Sacha : impératif avec « tu ». « Venir » n\'est pas un verbe en -er : il garde son s.'),
    O('c7-esp-306', 3, T, 'Toi et moi,', 'être', 'soyons', 'prêts à huit heures pour la nuit des étoiles.', '« Toi et moi » veut dire « nous » : impératif avec « nous ». « Être » donne soyons, avec un y.'),
    O('c7-esp-307', 3, T, '', 'dire', 'Dites', 'bonjour à l\'astronaute qui nous appelle depuis l\'espace, les enfants !', 'On parle aux enfants : impératif avec « vous ». « Dire » est irrégulier : dites, comme « vous dites ».'),
    O('c7-esp-308', 3, T, '', 'savoir', 'Sache', ', Léa, que la lumière du Soleil met environ huit minutes pour nous arriver.', 'On parle à Léa : impératif avec « tu ». « Savoir » est irrégulier : sache, sans s (sachons, sachez).'),
    O('c7-esp-309', 3, T, '', 'avoir', 'Aie', 'confiance, Paul : ta fusée va bientôt décoller.', 'On parle à Paul : impératif avec « tu ». « Avoir » est irrégulier : aie, sans s.'),
    O('c7-esp-310', 3, T, '', 'faire', 'Faisons', 'ensemble la liste de nos questions pour l\'astronaute.', '« Ensemble » et « nos questions » : impératif avec « nous ». « Faire » donne faisons.'),
    // Palier 4 : saisie, pièges : vas-y, manges-en, -vrir et -frir, accents et lettres doublées
    O('c7-esp-401', 4, T, '', 'aller', 'Vas', '-y, Tom, appuie sur le bouton du lancement !', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    O('c7-esp-402', 4, T, 'Ces biscuits d\'astronaute sont délicieux :', 'manger', 'manges', '-en un, Léa !', 'Devant « en », un verbe en -er prend un s pour la liaison : manges-en. Sans « en », on écrit « mange ».'),
    O('c7-esp-403', 4, T, '', 'ouvrir', 'Ouvre', 'grand les yeux, Nina : une étoile filante va passer !', 'Impératif avec « tu ». « Ouvrir » se conjugue comme un verbe en -er (tu ouvres) : pas de s, ouvre.'),
    O('c7-esp-404', 4, T, '', 'offrir', 'Offre', 'cette carte du ciel à ton cousin, il adore les planètes.', 'Impératif avec « tu » (« ton cousin »). « Offrir » fait « tu offres » au présent : à l\'impératif, offre, sans s.'),
    O('c7-esp-405', 4, T, '', 'envoyer', 'Envoie', 'ton dessin à l\'astronaute, Lucas, elle le verra dans la station !', 'On parle à Lucas : impératif avec « tu ». Le y devient i devant le e muet, et pas de s : envoie.'),
    O('c7-esp-406', 4, T, '', 'appeler', 'Appelle', 'ta sœur, Lou : la station spatiale passe au-dessus de nous !', 'On parle à Lou : impératif avec « tu ». « Appeler » double son l devant le e muet : appelle, sans s.'),
    O('c7-esp-407', 4, T, '', 'penser', 'Penses', '-y, Hugo : prends tes jumelles pour la soirée d\'observation !', 'Devant « y », un verbe en -er prend un s pour la liaison : penses-y. Sans « y », on écrit « pense ».'),
    O('c7-esp-408', 4, T, '', 'acheter', 'Achète', 'des piles neuves pour ton télescope, Yanis.', 'On parle à Yanis : impératif avec « tu ». « Acheter » prend un accent grave devant le e muet : achète.'),
    O('c7-esp-409', 4, T, '', 'retenir', 'Retenez', 'bien ceci, les enfants : on ne regarde jamais le Soleil en face.', 'On parle aux enfants : impératif avec « vous ». « Retenir » se conjugue comme « venir » : retenez.'),
    O('c7-esp-410', 4, T, '', 'jeter', 'Jette', 'un coup d\'œil au ciel, Maé : la Lune est toute rousse ce soir !', 'On parle à Maé : impératif avec « tu ». « Jeter » double son t devant le e muet : jette, sans s.')
  ]);

  LettresBank.add('conj-8', [
    // Palier 1 : QCM, verbes en -er à la 3e personne surtout
    S('c8-esp-101', 1, T, 'Soudain, la fusée', 'décoller', 'décolla', 'dans un nuage de fumée blanche.', '« Soudain » annonce une action brève et terminée : passé simple. Verbe en -er avec « elle » : -a, sans t.', ['décollait', 'décollat', 'décollèrent']),
    S('c8-esp-102', 1, T, 'Tout à coup, une étoile filante', 'traverser', 'traversa', 'le ciel noir et disparut.', '« Tout à coup » et « disparut » montrent un récit au passé simple. Verbe en -er avec « elle » : -a.', ['traversait', 'traversat', 'traversèrent']),
    S('c8-esp-103', 1, T, 'Ce jour-là, les astronautes', 'entrer', 'entrèrent', 'pour la première fois dans la station spatiale.', '« Ce jour-là » annonce une action terminée : passé simple. Avec « ils », un verbe en -er prend -èrent.', ['entra', 'entraient', 'entrérent']),
    S('c8-esp-104', 1, T, 'Alors l\'astronome', 'pointer', 'pointa', 'son télescope vers la planète rouge.', '« Alors » lance une nouvelle action du récit : passé simple. Avec « il », verbe en -er : -a, sans t.', ['pointait', 'pointat', 'pointèrent']),
    S('c8-esp-105', 1, T, 'Soudain, les enfants', 'crier', 'crièrent', 'de joie en voyant la comète.', '« Soudain » montre une action brève : passé simple. Avec « ils », on écrit -èrent, avec un accent grave.', ['criaient', 'cria', 'crierent']),
    S('c8-esp-106', 1, T, 'Le pilote appuya sur le bouton, et le moteur', 'démarrer', 'démarra', 'aussitôt.', '« Appuya » est au passé simple, l\'action suivante aussi. Avec « il » (le moteur), verbe en -er : -a.', ['démarrait', 'démarrat', 'démarrèrent']),
    S('c8-esp-107', 1, T, 'Ce soir-là, j\'', 'allumer', 'allumai', 'mon télescope et je trouvai Saturne.', '« Ce soir-là » et « je trouvai » montrent le passé simple. Avec « je », un verbe en -er finit par -ai.', ['allumais', 'allumas', 'allumait']),
    S('c8-esp-108', 1, T, 'Tout à coup, nous', 'repérer', 'repérâmes', 'la station spatiale au-dessus du toit.', '« Tout à coup » annonce le passé simple. Avec « nous », verbe en -er : -âmes, avec un accent circonflexe.', ['repérions', 'repérames', 'repérèrent']),
    S('c8-esp-109', 1, T, 'Ce matin-là, la capsule se', 'poser', 'posa', 'doucement sur l\'océan.', '« Ce matin-là » raconte une action terminée : passé simple. Avec « elle », verbe en -er : -a, sans t.', ['posait', 'posat', 'posèrent']),
    S('c8-esp-110', 1, T, 'Alors les deux astronautes', 'saluer', 'saluèrent', 'la foule et montèrent dans la fusée.', '« Montèrent » est au passé simple, le premier verbe aussi. Avec « ils », verbe en -er : -èrent.', ['saluaient', 'salua', 'saluérent']),
    // Palier 2 : saisie, verbes en -er et en -ir, quelques « je » et « nous »
    S('c8-esp-201', 2, T, 'Ce jour-là, le robot', 'rouler', 'roula', 'pour la première fois sur le sol de Mars.', '« Ce jour-là » annonce une action unique et terminée : passé simple. Avec « il », verbe en -er : -a.'),
    S('c8-esp-202', 2, T, 'Ce jour-là, les ingénieurs', 'finir', 'finirent', 'la fusée juste à temps pour le lancement.', '« Ce jour-là » : action terminée, passé simple. « Finir » avec « ils » fait -irent : ils finirent.'),
    S('c8-esp-203', 2, T, 'Alors l\'astronaute', 'sortir', 'sortit', 'de la station pour réparer une antenne.', '« Alors » lance l\'action : passé simple. « Sortir » avec « il » fait -it : il sortit.'),
    S('c8-esp-204', 2, T, 'Soudain, nous', 'applaudir', 'applaudîmes', 'en voyant la fusée s\'élever.', '« Soudain » annonce le passé simple. Avec « nous », « applaudir » fait -îmes, avec un accent circonflexe.'),
    S('c8-esp-205', 2, T, 'Ce soir-là, l\'astronome', 'choisir', 'choisit', 'la plus belle photo de la galaxie et l\'imprima.', '« L\'imprima » est au passé simple, ce verbe aussi. « Choisir » avec « il » fait -it : il choisit.'),
    S('c8-esp-206', 2, T, 'Le guide ouvrit la coupole, puis il', 'montrer', 'montra', 'Jupiter aux visiteurs.', '« Ouvrit » est au passé simple : la suite du récit aussi. Verbe en -er avec « il » : -a, montra.'),
    S('c8-esp-207', 2, T, 'Ce jour-là, je', 'visiter', 'visitai', 'enfin le centre spatial de mes rêves.', '« Ce jour-là » raconte une action terminée : passé simple. Avec « je », un verbe en -er finit par -ai.'),
    S('c8-esp-208', 2, T, 'Soudain, les filles', 'bondir', 'bondirent', 'de leur siège : la fusée venait de décoller !', '« Soudain » annonce une action brève : passé simple. « Bondir » avec « elles » fait -irent.'),
    S('c8-esp-209', 2, T, 'Alors Léa', 'partir', 'partit', 'chercher ses jumelles en courant.', '« Alors » lance une action du récit : passé simple. « Partir » avec « elle » fait -it : elle partit.'),
    S('c8-esp-210', 2, T, 'Tout à coup, nous', 'entendre', 'entendîmes', 'le grondement des moteurs.', '« Tout à coup » annonce le passé simple. « Entendre » avec « nous » fait -îmes : nous entendîmes.'),
    // Palier 3 : saisie, verbes en -is, -it et -ut, -urent
    S('c8-esp-301', 3, T, 'Ce jour-là, l\'astronaute', 'prendre', 'prit', 'une photo de la Terre depuis la Lune.', '« Ce jour-là » : action terminée, passé simple. « Prendre » avec « il » fait prit, en -it.'),
    S('c8-esp-302', 3, T, 'Soudain, Paul', 'voir', 'vit', 'une étoile filante très brillante au-dessus du lac.', '« Soudain » annonce le passé simple. « Voir » avec « il » fait vit, en -it (ils virent).'),
    S('c8-esp-303', 3, T, 'Alors la maîtresse', 'lire', 'lut', 'à voix haute le message de l\'astronaute.', '« Alors » lance l\'action : passé simple. « Lire » prend -ut avec « elle » : elle lut.'),
    S('c8-esp-304', 3, T, 'Tout à coup, les astronomes', 'comprendre', 'comprirent', 'que la tache floue était une nouvelle comète.', '« Tout à coup » montre une action soudaine : passé simple. « Comprendre » avec « ils » fait comprirent.'),
    S('c8-esp-305', 3, T, 'Ce soir-là, j\'', 'écrire', 'écrivis', 'un poème sur la Lune et je le lus à ma sœur.', '« Je le lus » est au passé simple, ce verbe aussi. « Écrire » avec « je » fait écrivis, en -is.'),
    S('c8-esp-306', 3, T, 'Alors les élèves', 'courir', 'coururent', 'vers le télescope pour voir Saturne.', '« Alors » lance une action du récit : passé simple. « Courir » avec « ils » fait -urent : coururent.'),
    S('c8-esp-307', 3, T, 'Soudain, l\'équipage', 'pouvoir', 'put', 'admirer la Terre par le grand hublot.', '« Soudain » annonce une action brève : passé simple. « Pouvoir » avec « il » fait put, en -ut.'),
    S('c8-esp-308', 3, T, 'Ce jour-là, nous', 'mettre', 'mîmes', 'nos combinaisons spatiales pour la première fois.', '« Ce jour-là » : action terminée, passé simple. « Mettre » avec « nous » fait mîmes, avec un accent circonflexe.'),
    S('c8-esp-309', 3, T, 'Ce jour-là, après la conférence, l\'astronaute', 'répondre', 'répondit', 'à toutes les questions des élèves.', '« Ce jour-là » annonce une action terminée : passé simple. « Répondre » avec « il » fait -it : répondit.'),
    S('c8-esp-310', 3, T, 'Ce matin-là, les chercheurs', 'savoir', 'surent', 'que leur robot avait bien atterri sur Mars.', '« Ce matin-là » : un moment précis et terminé, passé simple. « Savoir » avec « ils » fait surent, en -urent.'),
    // Palier 4 : saisie, venir, tenir, être, avoir, faire
    S('c8-esp-401', 4, T, 'Ce jour-là, une astronaute', 'venir', 'vint', 'parler de son voyage dans notre école.', '« Ce jour-là » : action terminée, passé simple. « Venir » avec « elle » fait vint, en -int.'),
    S('c8-esp-402', 4, T, 'Alors les astronautes', 'tenir', 'tinrent', 'le drapeau devant la caméra et sourirent.', '« Sourirent » est au passé simple, ce verbe aussi. « Tenir » avec « ils » fait tinrent, comme « vinrent ».'),
    S('c8-esp-403', 4, T, 'En 1961, à son retour de l\'espace, Youri Gagarine', 'être', 'fut', 'accueilli par une foule immense.', '« En 1961, à son retour » raconte un moment précis du passé : passé simple. « Être » avec « il » fait fut.'),
    S('c8-esp-404', 4, T, 'Tout à coup, nous', 'avoir', 'eûmes', 'une idée : construire une fusée en carton !', '« Tout à coup » annonce le passé simple. « Avoir » avec « nous » fait eûmes, avec un accent circonflexe.'),
    S('c8-esp-405', 4, T, 'Ce jour-là, la navette', 'faire', 'fit', 'trois fois le tour de la Terre, puis elle revint.', '« Revint » est au passé simple, ce verbe aussi. « Faire » avec « elle » fait fit, en -it.'),
    S('c8-esp-406', 4, T, 'Soudain, j\'', 'avoir', 'eus', 'envie de devenir astronaute.', '« Soudain » annonce une action brève : passé simple. « Avoir » avec « je » fait eus : j\'eus.'),
    S('c8-esp-407', 4, T, 'Alors les visiteurs', 'devenir', 'devinrent', 'silencieux : la fusée allait décoller.', '« Alors » lance un changement soudain : passé simple. « Devenir » se conjugue comme « venir » : ils devinrent.'),
    S('c8-esp-408', 4, T, 'Ce soir-là, nous', 'faire', 'fîmes', 'une découverte : une petite comète sur nos photos !', '« Ce soir-là » : un moment précis et terminé, passé simple. « Faire » avec « nous » fait fîmes.'),
    S('c8-esp-409', 4, T, 'Soudain, je', 'retenir', 'retins', 'mon souffle en voyant la fusée s\'élever.', '« Soudain » annonce le passé simple. « Retenir » se conjugue comme « tenir » : avec « je », retins.'),
    S('c8-esp-410', 4, T, 'Ce jour-là, nous', 'parvenir', 'parvînmes', 'enfin au sommet de la montagne de l\'observatoire.', '« Ce jour-là » : action terminée, passé simple. « Parvenir » est comme « venir » : nous parvînmes, avec î.')
  ]);
})();
