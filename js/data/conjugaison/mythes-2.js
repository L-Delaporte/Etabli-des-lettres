/** Thème mythes : phrases des terres 5 à 8 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'mythes';
  const C = LettresBank.form('conj-5', 'passe-compose');
  const D = LettresBank.form('conj-6', 'conditionnel');
  const O = LettresBank.form('conj-7', 'imperatif');
  const S = LettresBank.form('conj-8', 'passe-simple');

  LettresBank.add('conj-5', [
    // Palier 1 : QCM, participes en -é et en -i après avoir
    C('c5-myt-101', 1, T, 'Hier, en classe, nous avons', 'écouter', 'écouté', 'le mythe de Perséphone et du retour du printemps.', '« Hier » et l\'auxiliaire « avons » forment le passé composé. Verbe en -er : le participe passé finit par -é.', ['écouter', 'écoutions', 'écoutez']),
    C('c5-myt-102', 1, T, 'Ce matin, j\'ai', 'dessiner', 'dessiné', 'la chouette d\'Athéna sur la couverture de mon cahier.', 'Après « j\'ai », auxiliaire au présent, il faut le participe passé. Remplace par « vendu » : c\'est -é, dessiné.', ['dessiner', 'dessinais', 'dessinez']),
    C('c5-myt-103', 1, T, 'La semaine dernière, notre classe a', 'visiter', 'visité', 'la salle du musée consacrée à l\'Égypte ancienne.', '« La semaine dernière » et l\'auxiliaire « a » annoncent le passé composé. Verbe en -er : participe en -é.', ['visiter', 'visitait', 'visitez']),
    C('c5-myt-104', 1, T, 'Hier soir, tu as', 'finir', 'fini', 'ton livre sur les dieux du Nord.', '« Hier soir » et « tu as » demandent le participe passé. Au féminin, « finie » : rien ne s\'entend après le i, donc fini.', ['finis', 'finit', 'finir']),
    C('c5-myt-105', 1, T, 'Dimanche, papy nous a', 'montrer', 'montré', 'une pièce grecque ornée de la chouette d\'Athéna.', 'L\'auxiliaire « a » est au présent : c\'est le passé composé. Pour un verbe en -er, le participe passé finit par -é.', ['montrer', 'montrait', 'montrez']),
    C('c5-myt-106', 1, T, 'Avec l\'aide des Argonautes, Jason a', 'rapporter', 'rapporté', 'la Toison d\'or jusqu\'en Grèce.', 'Après l\'auxiliaire « a », on écrit le participe passé. Remplace par « vendu » : verbe en -er, terminaison -é.', ['rapporter', 'rapportait', 'rapportez']),
    C('c5-myt-107', 1, T, 'Hier, vous avez', 'choisir', 'choisi', 'la déesse Isis pour votre exposé.', '« Hier » et « vous avez » forment le passé composé. Les verbes comme « finir » ont un participe en -i : choisi.', ['choisis', 'choisit', 'choisir']),
    C('c5-myt-108', 1, T, 'Pour la fête de l\'école, les élèves ont', 'fabriquer', 'fabriqué', 'des masques de dieux égyptiens.', 'L\'auxiliaire « ont » est au présent : il faut le participe passé. Verbe en -er, terminaison -é : fabriqué.', ['fabriquer', 'fabriquaient', 'fabriquez']),
    C('c5-myt-109', 1, T, 'Dimanche dernier, mes cousins ont', 'applaudir', 'applaudi', 'une pièce de théâtre sur Ulysse.', '« Dimanche dernier » et « ont » annoncent le passé composé. « Applaudir » est comme « finir » : participe en -i.', ['applaudis', 'applaudit', 'applaudir']),
    C('c5-myt-110', 1, T, 'Ce matin, la maîtresse a', 'raconter', 'raconté', 'comment deux nains ont forgé le marteau de Thor.', 'Après l\'auxiliaire « a », il faut le participe passé. Pour un verbe en -er, il finit par -é : raconté.', ['raconter', 'racontait', 'racontez']),
    // Palier 2 : saisie, participes en -u, -is, -i, -é
    C('c5-myt-201', 2, T, 'Hier, j\'ai', 'lire', 'lu', 'l\'histoire de Pégase, le cheval ailé.', '« Hier » et « j\'ai » forment le passé composé. Le participe passé de « lire » finit par -u : lu.'),
    C('c5-myt-202', 2, T, 'Ce matin, nous avons', 'voir', 'vu', 'une statuette du dieu Thot au musée.', 'Après « nous avons », c\'est le participe passé. Celui de « voir » est très court et finit par -u : vu.'),
    C('c5-myt-203', 2, T, 'Hier soir, tu as', 'apprendre', 'appris', 'par cœur les noms des neuf Muses.', '« Hier soir » et « tu as » : passé composé. Au féminin on dit « apprise », on entend le s : appris.'),
    C('c5-myt-204', 2, T, 'L\'an dernier, ma sœur a', 'réussir', 'réussi', 'un très bel exposé sur la déesse Isis.', '« L\'an dernier » et « a » forment le passé composé. « Réussir » est comme « finir » : participe en -i.'),
    C('c5-myt-205', 2, T, 'Avant le spectacle, vous avez', 'mettre', 'mis', 'des couronnes de laurier comme Apollon.', 'Après « vous avez », il faut le participe passé. Au féminin, « mise » fait entendre le s : on écrit mis.'),
    C('c5-myt-206', 2, T, 'Hier, les élèves ont', 'entendre', 'entendu', 'la légende du dieu Pan et de sa flûte.', '« Hier » et « ont » annoncent le passé composé. Le participe passé d\'« entendre » finit par -u : entendu.'),
    C('c5-myt-207', 2, T, 'Ce matin, Lina a', 'prendre', 'pris', 'un livre sur les pharaons et leurs dieux.', 'Après l\'auxiliaire « a », c\'est le participe passé. Au féminin, « prise » : on entend le s, donc pris.'),
    C('c5-myt-208', 2, T, 'Pendant les vacances, nous avons', 'recevoir', 'reçu', 'un jeu de cartes sur les dieux de l\'Olympe.', 'Après « nous avons », participe passé en -u. On met une cédille sous le c pour garder le son [s] : reçu.'),
    C('c5-myt-209', 2, T, 'Cette nuit, mon frère a', 'rêver', 'rêvé', 'qu\'il volait sur le dos de Pégase.', 'L\'auxiliaire « a » est au présent : c\'est le passé composé. Verbe en -er, le participe finit par -é.'),
    C('c5-myt-210', 2, T, 'Selon les Grecs, la déesse Déméter a', 'enseigner', 'enseigné', 'l\'art de cultiver le blé aux humains.', 'Après l\'auxiliaire « a », il faut le participe passé. Remplace par « vendu » : verbe en -er, terminaison -é.'),
    // Palier 3 : saisie, participes en -it, -ert, -int, et verbes de mouvement avec être
    C('c5-myt-301', 3, T, 'Hier, à l\'atelier, Léo a', 'peindre', 'peint', 'la barque du dieu Râ sur une grande feuille.', 'Après « a », c\'est le participe passé. Au féminin, « peinte » fait entendre le t : on écrit peint.'),
    C('c5-myt-302', 3, T, 'Ce matin, la maîtresse a', 'écrire', 'écrit', 'au tableau les noms des dieux égyptiens.', 'Après l\'auxiliaire « a », il faut le participe passé. Au féminin, « écrite » : on entend le t, donc écrit.'),
    C('c5-myt-303', 3, T, 'Pour son anniversaire, Zoé a', 'ouvrir', 'ouvert', 'un livre animé sur les dieux de l\'Olympe.', 'Après « a », c\'est le participe passé. « Ouvrir » a un participe en -ert : au féminin, « ouverte ».'),
    C('c5-myt-304', 3, T, 'Samedi, ma grande sœur est', 'aller', 'allée', 'voir une exposition sur les dieux d\'Égypte.', 'Avec l\'auxiliaire « être », le participe s\'accorde avec le sujet. « Ma grande sœur » est au féminin : allée.'),
    C('c5-myt-305', 3, T, 'Hier, les filles de la chorale sont', 'partir', 'parties', 'au musée admirer des statues de dieux grecs.', 'Avec « être », le participe s\'accorde avec le sujet « les filles », féminin pluriel : on ajoute -es, parties.'),
    C('c5-myt-306', 3, T, 'Ce matin, mes cousins sont', 'venir', 'venus', 'écouter le conteur de légendes nordiques.', 'Avec « être », le participe s\'accorde avec « mes cousins », masculin pluriel : on ajoute un s, venus.'),
    C('c5-myt-307', 3, T, 'Ce soir-là, la conteuse a', 'dire', 'dit', 'la légende des neuf Muses du mont Hélicon.', 'Après l\'auxiliaire « a », il faut le participe passé. Au féminin, « dite » fait entendre le t : dit.'),
    C('c5-myt-308', 3, T, 'Hier, Nina a', 'traduire', 'traduit', 'quelques hiéroglyphes grâce à un petit dictionnaire.', '« Hier » et « a » forment le passé composé. Au féminin, « traduite » : on entend le t, donc traduit.'),
    C('c5-myt-309', 3, T, 'Ce matin, nous avons', 'découvrir', 'découvert', 'que le dieu Hâpy apportait chaque année la crue du Nil.', 'Après « nous avons », c\'est le participe passé. Comme « ouvrir », « découvrir » finit par -ert : découvert.'),
    C('c5-myt-310', 3, T, 'Hier, Clara est', 'arriver', 'arrivée', 'à l\'école déguisée en déesse Athéna.', 'Avec l\'auxiliaire « être », le participe s\'accorde avec « Clara », au féminin : on ajoute un e, arrivée.'),
    // Palier 4 : saisie, pièges
    C('c5-myt-401', 4, T, 'Selon la légende grecque, Athéna a', 'offrir', 'offert', 'l\'olivier à la ville d\'Athènes.', 'Après l\'auxiliaire « a », c\'est le participe passé. « Offrir » a un participe en -ert, comme « ouvert » : offert.'),
    C('c5-myt-402', 4, T, 'Hier, Héloïse et Manon sont', 'descendre', 'descendues', 'au sous-sol du musée pour voir les trésors égyptiens.', 'Avec « être », accord avec le sujet « Héloïse et Manon », féminin pluriel : participe en -u, plus -es.'),
    C('c5-myt-403', 4, T, 'Lors de la sortie, le guide nous a', 'conduire', 'conduit', 'jusqu\'à la salle des dieux grecs.', 'Après « a », c\'est le participe passé. Au féminin, « conduite » fait entendre le t : on écrit conduit.'),
    C('c5-myt-404', 4, T, 'Avant la représentation, les enfants ont', 'repeindre', 'repeint', 'le décor du mont Olympe.', 'Après « ont », il faut le participe passé. Comme « peindre », « repeindre » finit par -int : repeint.'),
    C('c5-myt-405', 4, T, 'Vous avez', 'surprendre', 'surpris', 'toute l\'école avec vos costumes de Poséidon et d\'Athéna.', 'Après « vous avez », c\'est le participe passé. Comme « prendre », au féminin « surprise » : on écrit surpris.'),
    C('c5-myt-406', 4, T, 'Ce matin, mes deux grands-mères sont', 'revenir', 'revenues', 'de Grèce avec un livre sur Hermès.', 'Avec « être », accord avec « mes deux grands-mères », féminin pluriel : participe en -u, puis -es.'),
    C('c5-myt-407', 4, T, 'Hier, Romane, tu es', 'monter', 'montée', 'tout en haut de l\'Acropole, près du temple d\'Athéna.', 'Avec « être », le participe s\'accorde avec « tu », c\'est-à-dire Romane, une fille : on ajoute un e, montée.'),
    C('c5-myt-408', 4, T, 'Dans une légende du Nord, Freyja a', 'parcourir', 'parcouru', 'le ciel sur un char tiré par deux chats.', 'Après l\'auxiliaire « a », il faut le participe passé. « Parcourir » se conjugue comme « courir » : parcouru.'),
    C('c5-myt-409', 4, T, 'Ce matin, l\'archéologue a', 'inscrire', 'inscrit', 'le nom de la déesse Bastet sous la statuette.', 'Après « a », c\'est le participe passé. Comme « écrire », au féminin « inscrite » fait entendre le t : inscrit.'),
    C('c5-myt-410', 4, T, 'Le guide nous a', 'apprendre', 'appris', 'que les jeux Pythiques honoraient Apollon par des concours de musique.', 'Après « nous a », c\'est le participe passé. « Nous » n\'est pas le sujet ; au féminin « apprise » : appris.')
  ]);

  LettresBank.add('conj-6', [
    // Palier 1 : QCM, verbes en -er après « si + imparfait »
    D('c6-myt-101', 1, T, 'Si j\'avais les sandales ailées d\'Hermès, je', 'voler', 'volerais', 'jusqu\'au sommet du mont Olympe.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », la terminaison est -rais.', ['volerai', 'vole', 'volerait']),
    D('c6-myt-102', 1, T, 'Si nous vivions à Asgard, nous', 'traverser', 'traverserions', 'le pont arc-en-ciel pour rendre visite à Thor.', 'Après « si nous vivions » (imparfait), on met le conditionnel. Avec « nous », la terminaison est -rions.', ['traverserons', 'traversons', 'traverseraient']),
    D('c6-myt-103', 1, T, 'Si tu montais sur le dos de Pégase, tu', 'survoler', 'survolerais', 'toute la Grèce en une journée.', '« Si tu montais » : la condition est à l\'imparfait, la suite au conditionnel. Avec « tu », c\'est -rais.', ['survoleras', 'survoles', 'survolerait']),
    D('c6-myt-104', 1, T, 'À ta place, je', 'présenter', 'présenterais', 'la déesse Bastet, celle qui a une tête de chat.', '« À ta place » imagine une situation : c\'est le conditionnel. Avec « je », la terminaison est -rais.', ['présenterai', 'présentais', 'présenterait']),
    D('c6-myt-105', 1, T, 'Si Thor perdait son marteau, il le', 'chercher', 'chercherait', 'dans tous les mondes.', '« Si Thor perdait » est à l\'imparfait : le conditionnel suit. Avec « il », la terminaison est -rait.', ['cherchera', 'cherche', 'chercherais']),
    D('c6-myt-106', 1, T, 'Si vous rencontriez la déesse Iris, vous', 'admirer', 'admireriez', 'ses ailes aux couleurs de l\'arc-en-ciel.', '« Si vous rencontriez » est à l\'imparfait : conditionnel ensuite. Avec « vous », la terminaison est -riez.', ['admirerez', 'admiriez', 'admirerions']),
    D('c6-myt-107', 1, T, 'Les Muses', 'chanter', 'chanteraient', 'pour nous si nous montions sur le mont Hélicon.', '« Si nous montions » est à l\'imparfait : le premier verbe est au conditionnel, -raient avec « les Muses ».', ['chanteront', 'chantent', 'chanterait']),
    D('c6-myt-108', 1, T, 'Si nous plantions un olivier, Athéna nous', 'remercier', 'remercierait', 'sûrement.', '« Si nous plantions » est à l\'imparfait : le conditionnel suit. « Athéna » vaut « elle » : terminaison -rait.', ['remerciera', 'remercie', 'remercieraient']),
    D('c6-myt-109', 1, T, 'Si tu caressais les chats de Freyja, ils', 'ronronner', 'ronronneraient', 'de plaisir.', '« Si tu caressais » est une condition à l\'imparfait : conditionnel. Avec « ils », la terminaison est -raient.', ['ronronneront', 'ronronnent', 'ronronnerait']),
    D('c6-myt-110', 1, T, 'Si Pégase passait au-dessus de l\'école, je le', 'dessiner', 'dessinerais', 'tout de suite.', '« Si Pégase passait » est à l\'imparfait : le conditionnel suit. Avec « je », on écrit -rais : dessinerais.', ['dessinerai', 'dessine', 'dessinerait']),
    // Palier 2 : saisie, verbes des 2e et 3e groupes au radical régulier
    D('c6-myt-201', 2, T, 'Si j\'étais un dieu égyptien, je', 'choisir', 'choisirais', 'une tête de faucon, comme Horus.', '« Si j\'étais » est à l\'imparfait : conditionnel. Infinitif « choisir » + -ais avec « je » : choisirais.'),
    D('c6-myt-202', 2, T, 'Si tu lisais l\'Odyssée, tu', 'suivre', 'suivrais', 'Ulysse d\'île en île jusqu\'à Ithaque.', '« Si tu lisais » est à l\'imparfait : conditionnel. On enlève le e de « suivre » et on ajoute -rais.'),
    D('c6-myt-203', 2, T, 'Si Hermès nous apportait un message, nous', 'lire', 'lirions', 'son parchemin avec impatience.', '« Si Hermès apportait » est à l\'imparfait : conditionnel. Avec « nous », on écrit li- + -rions : lirions.'),
    D('c6-myt-204', 2, T, 'Les nains', 'construire', 'construiraient', 'un nouveau marteau pour Thor s\'il le demandait.', '« S\'il le demandait » est à l\'imparfait : le premier verbe est au conditionnel, -raient avec « les nains ».'),
    D('c6-myt-205', 2, T, 'À ta place, j\'', 'offrir', 'offrirais', 'une chouette en peluche à ta cousine qui adore Athéna.', '« À ta place » imagine une situation : conditionnel. Infinitif « offrir » + -ais avec « je » : offrirais.'),
    D('c6-myt-206', 2, T, 'Si Apollon jouait de la lyre ici, vous', 'entendre', 'entendriez', 'une musique merveilleuse.', '« Si Apollon jouait » est à l\'imparfait : conditionnel. On enlève le e d\'« entendre », puis -riez avec « vous ».'),
    D('c6-myt-207', 2, T, 'Si la déesse Nout se penchait sur nous, elle nous', 'couvrir', 'couvrirait', 'de ses étoiles.', '« Si la déesse Nout se penchait » est à l\'imparfait : conditionnel. Avec « elle », -rait : couvrirait.'),
    D('c6-myt-208', 2, T, 'Si Pégase se posait dans la cour, il', 'boire', 'boirait', 'l\'eau fraîche de notre fontaine.', '« Si Pégase se posait » est à l\'imparfait : conditionnel. On enlève le e de « boire » et on ajoute -rait.'),
    D('c6-myt-209', 2, T, 'Si tu croisais le centaure Chiron, il t\'', 'apprendre', 'apprendrait', 'la médecine et la musique.', '« Si tu croisais » est à l\'imparfait : conditionnel. On enlève le e d\'« apprendre », puis -rait avec « il ».'),
    D('c6-myt-210', 2, T, 'Si j\'écoutais Bragi, le dieu nordique de la poésie, j\'', 'écrire', 'écrirais', 'de plus beaux poèmes.', '« Si j\'écoutais » est à l\'imparfait : conditionnel. Avec « je », on écrit écri- + -rais : écrirais.'),
    // Palier 3 : saisie, radicaux irréguliers
    D('c6-myt-301', 3, T, 'Si je goûtais aux pommes d\'Idunn, je', 'être', 'serais', 'jeune pour toujours, comme les dieux du Nord.', '« Si je goûtais » est à l\'imparfait : conditionnel. « Être » change de radical : ser- + -ais, je serais.'),
    D('c6-myt-302', 3, T, 'Si tu montais sur Sleipnir, le cheval à huit pattes d\'Odin, tu', 'aller', 'irais', 'plus vite que le vent.', '« Si tu montais » est à l\'imparfait : conditionnel. « Aller » prend le radical ir- : tu irais.'),
    D('c6-myt-303', 3, T, 'Si nous grimpions dans le frêne Yggdrasil, nous', 'voir', 'verrions', 'les neuf mondes des légendes nordiques.', '« Si nous grimpions » est à l\'imparfait : conditionnel. « Voir » a pour radical verr- : nous verrions.'),
    D('c6-myt-304', 3, T, 'Si vous étiez des Muses, vous', 'savoir', 'sauriez', 'chanter, danser et raconter l\'histoire.', '« Si vous étiez » est à l\'imparfait : conditionnel. « Savoir » a le radical saur- : vous sauriez.'),
    D('c6-myt-305', 3, T, 'Si Hermès avait un moment, il', 'venir', 'viendrait', 'nous livrer un message de l\'Olympe.', '« Si Hermès avait » est à l\'imparfait : conditionnel. « Venir » a le radical viendr- : il viendrait.'),
    D('c6-myt-306', 3, T, 'Si les dieux voulaient fêter le printemps, Déméter', 'faire', 'ferait', 'pousser des champs de blé dorés.', '« Si les dieux voulaient » est à l\'imparfait : conditionnel. « Faire » a le radical fer- : elle ferait.'),
    D('c6-myt-307', 3, T, 'Si tu tenais la lyre d\'Apollon, tu', 'pouvoir', 'pourrais', 'jouer les plus belles mélodies.', '« Si tu tenais » est à l\'imparfait : conditionnel. « Pouvoir » a le radical pourr- : tu pourrais.'),
    D('c6-myt-308', 3, T, 'Si nous habitions sur l\'Olympe, nous', 'avoir', 'aurions', 'de l\'ambroisie à chaque repas.', '« Si nous habitions » est à l\'imparfait : conditionnel. « Avoir » prend le radical aur- : nous aurions.'),
    D('c6-myt-309', 3, T, 'Si Hermès oubliait ses sandales, Zeus lui en', 'envoyer', 'enverrait', 'une nouvelle paire.', '« Si Hermès oubliait » est à l\'imparfait : conditionnel. « Envoyer » a le radical enverr- : il enverrait.'),
    D('c6-myt-310', 3, T, 'Si tu rencontrais Pégase, tu', 'vouloir', 'voudrais', 'sûrement monter sur son dos.', '« Si tu rencontrais » est à l\'imparfait : conditionnel. « Vouloir » a le radical voudr- : tu voudrais.'),
    // Palier 4 : saisie, futur en -rai ou conditionnel en -rais avec « je »
    D('c6-myt-401', 4, T, 'Quand nous irons au musée samedi, je te', 'faire', 'ferai', 'découvrir la statue du dieu Horus.', '« Quand nous irons » est au futur : c\'est prévu et certain. Futur de « faire » avec « je » : ferai, sans s.'),
    D('c6-myt-402', 4, T, 'Si je trouvais une plume de Pégase, je la', 'garder', 'garderais', 'précieusement dans ma boîte à trésors.', '« Si je trouvais » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « je », la terminaison est -rais.'),
    D('c6-myt-403', 4, T, 'Demain, c\'est promis, je', 'raconter', 'raconterai', 'à mon petit frère la légende du pont Bifröst.', '« Demain, c\'est promis » annonce un futur certain. Avec « je », le futur finit par -rai, sans s.'),
    D('c6-myt-404', 4, T, 'Si j\'étais Héphaïstos, je', 'forger', 'forgerais', 'des bijoux pour tous les dieux de l\'Olympe.', '« Si j\'étais » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « je », la terminaison est -rais.'),
    D('c6-myt-405', 4, T, 'L\'an prochain, quand je serai en sixième, j\'', 'étudier', 'étudierai', 'les mythes grecs en cours de français.', '« L\'an prochain » et « quand je serai » annoncent un futur certain. Avec « je », le futur finit par -rai.'),
    D('c6-myt-406', 4, T, 'Si je savais lire les hiéroglyphes, je', 'déchiffrer', 'déchiffrerais', 'les inscriptions des temples égyptiens.', '« Si je savais » est à l\'imparfait : conditionnel. Avec « je », on ajoute -ais à l\'infinitif : déchiffrerais.'),
    D('c6-myt-407', 4, T, 'Dès que j\'aurai fini ce livre sur Odin, je te le', 'prêter', 'prêterai', ', promis !', '« Dès que j\'aurai fini » est au futur : c\'est certain. Futur avec « je » : -rai, sans s, prêterai.'),
    D('c6-myt-408', 4, T, 'Si je pouvais parler à Athéna, je lui', 'poser', 'poserais', 'mille questions sur sa chouette.', '« Si je pouvais » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « je », la terminaison est -rais.'),
    D('c6-myt-409', 4, T, 'Lorsque j\'irai en Grèce cet été, je', 'visiter', 'visiterai', 'le temple de Poséidon au cap Sounion.', '« Lorsque j\'irai » et « cet été » annoncent un voyage prévu : futur. Avec « je », la terminaison est -rai.'),
    D('c6-myt-410', 4, T, 'Si j\'avais un char tiré par des chats, comme Freyja, je', 'parcourir', 'parcourrais', 'le ciel du Nord.', '« Si j\'avais » est à l\'imparfait : conditionnel. « Parcourir » a le radical parcourr-, avec deux r : parcourrais.')
  ]);

  LettresBank.add('conj-7', [
    // Palier 1 : QCM, verbes en -er aux trois personnes
    O('c7-myt-101', 1, T, '', 'écouter', 'Écoute', 'bien la légende de Perséphone, Léa.', 'On parle à Léa : impératif avec « tu », sans sujet. Un verbe en -er ne prend pas de s : écoute.', ['Écoutes', 'Écouter', 'Écouté']),
    O('c7-myt-102', 1, T, '', 'regarder', 'Regardez', 'cette statuette de la déesse Bastet, les enfants.', 'On parle aux enfants : impératif avec « vous ». La terminaison est -ez, comme au présent : regardez.', ['Regardes', 'Regarder', 'Regardé']),
    O('c7-myt-103', 1, T, '', 'chanter', 'Chantons', 'l\'hymne aux Muses, puis dansons comme elles !', '« Dansons » montre qu\'on parle de « nous » : impératif avec la terminaison -ons, sans sujet : chantons.', ['Chantont', 'Chanter', 'Chanté']),
    O('c7-myt-104', 1, T, '', 'imaginer', 'Imagine', 'que tu voles sur le dos de Pégase, Tom.', 'On parle à Tom (« tu voles ») : impératif avec « tu ». Verbe en -er : pas de s à la fin, imagine.', ['Imagines', 'Imaginer', 'Imaginé']),
    O('c7-myt-105', 1, T, '', 'dessiner', 'Dessinez', 'le marteau de Thor sur votre cahier, les enfants.', 'On parle aux enfants (« votre cahier ») : impératif avec « vous », terminaison -ez : dessinez.', ['Dessines', 'Dessiner', 'Dessiné']),
    O('c7-myt-106', 1, T, 'Les amis,', 'chercher', 'cherchons', 'sur la carte l\'île de Crète, où Zeus a grandi, puis montrons-la à la classe !', '« Comptons » montre qu\'on parle de « nous » : impératif, terminaison -ons, sans sujet : cherchons.', ['cherchont', 'chercher', 'cherché']),
    O('c7-myt-107', 1, T, '', 'observer', 'Observe', 'les ailes de ce cheval, Lou : c\'est Pégase !', 'On parle à Lou : impératif avec « tu ». Les verbes en -er n\'ont pas de s à l\'impératif : observe.', ['Observes', 'Observer', 'Observé']),
    O('c7-myt-108', 1, T, '', 'raconter', 'Racontez', 'à la classe le voyage de la barque de Râ, Malik et Inès.', 'On parle à deux enfants, Malik et Inès : impératif avec « vous », terminaison -ez : racontez.', ['Racontes', 'Raconter', 'Raconté']),
    O('c7-myt-109', 1, T, 'Avant le spectacle,', 'préparer', 'préparons', 'nos costumes de dieux grecs, puis répétons nos rôles !', '« Répétons » et « nos » montrent qu\'on parle de « nous » : impératif en -ons, sans sujet : préparons.', ['préparont', 'préparer', 'préparé']),
    O('c7-myt-110', 1, T, '', 'admirer', 'Admire', 'l\'arc-en-ciel, Zoé : pour les Grecs, c\'est le chemin de la déesse Iris.', 'On parle à Zoé : impératif avec « tu ». Verbe en -er : pas de s à la fin, on écrit admire.', ['Admires', 'Admirer', 'Admiré']),
    // Palier 2 : saisie, verbes des 2e et 3e groupes (avec s au singulier)
    O('c7-myt-201', 2, T, '', 'finir', 'Finis', 'ton dessin de la déesse Bastet, Emma, puis montre-le-moi.', 'On parle à Emma : impératif avec « tu ». « Finir » n\'est pas en -er : il garde son s, finis.'),
    O('c7-myt-202', 2, T, '', 'lire', 'Lisons', 'la légende d\'Idunn, puis dessinons ses pommes d\'or.', '« Dessinons » montre qu\'on parle de « nous » : impératif de « lire » en -ons, comme nous lisons.'),
    O('c7-myt-203', 2, T, '', 'choisir', 'Choisissez', 'chacun un dieu égyptien pour votre exposé.', '« Votre exposé » montre qu\'on parle à « vous » : impératif de « choisir » en -issez, comme finissez.'),
    O('c7-myt-204', 2, T, '', 'prendre', 'Prends', 'ce livre sur les dieux nordiques, Hugo, il est passionnant.', 'On parle à Hugo : impératif avec « tu ». « Prendre » n\'est pas en -er : il garde le s, prends.'),
    O('c7-myt-205', 2, T, '', 'écrire', 'Écrivez', 'les noms des neuf Muses dans votre cahier.', '« Votre cahier » montre qu\'on parle à « vous » : impératif en -ez, avec le radical écriv- : écrivez.'),
    O('c7-myt-206', 2, T, '', 'dire', 'Dis', 'à ta sœur que Pégase est un cheval ailé.', '« Ta sœur » montre qu\'on parle à « tu » : impératif de « dire », qui garde son s, comme tu dis : dis.'),
    O('c7-myt-207', 2, T, '', 'partir', 'Partons', 'à la découverte des dieux de l\'Olympe, puis faisons un quiz !', '« Faisons » montre qu\'on parle de « nous » : impératif de « partir » en -ons, sans sujet : partons.'),
    O('c7-myt-208', 2, T, '', 'réfléchir', 'Réfléchis', 'bien, Nolan : quel dieu grec porte un trident ?', 'On parle à Nolan : impératif avec « tu ». « Réfléchir » est comme « finir » : il garde son s, réfléchis.'),
    O('c7-myt-209', 2, T, '', 'apprendre', 'Apprenez', 'ce poème sur Apollon pour vendredi, les enfants.', 'On parle aux enfants : impératif avec « vous ». Comme vous apprenez au présent : apprenez.'),
    O('c7-myt-210', 2, T, '', 'mettre', 'Mets', 'ta couronne de laurier, Lina, comme Apollon !', '« Ta couronne » : on parle à « tu ». « Mettre » n\'est pas en -er, il garde le s, comme tu mets : mets.'),
    // Palier 3 : saisie, être, avoir, aller, faire, venir, savoir
    O('c7-myt-301', 3, T, '', 'être', 'Sois', 'patient, Arthur : la conteuse va bientôt parler de Thor.', 'On parle à Arthur : impératif avec « tu ». « Être » est irrégulier : sois, soyons, soyez.'),
    O('c7-myt-302', 3, T, '', 'avoir', 'Ayez', 'confiance, les enfants : Hermès retrouve toujours son chemin.', 'On parle aux enfants : impératif avec « vous ». « Avoir » est irrégulier : aie, ayons, ayez.'),
    O('c7-myt-303', 3, T, '', 'aller', 'Va', 'chercher le livre sur Isis à la bibliothèque, Sami.', 'On parle à Sami : impératif avec « tu ». « Aller » se termine comme un verbe en -er, sans s : va.'),
    O('c7-myt-304', 3, T, '', 'faire', 'Faites', 'un beau dessin du frêne Yggdrasil, les enfants.', 'On parle aux enfants : impératif avec « vous ». « Faire » est irrégulier, comme vous faites : faites.'),
    O('c7-myt-305', 3, T, '', 'venir', 'Viens', 'voir cette peinture d\'Horus, le dieu à tête de faucon, Jade !', 'On parle à Jade : impératif avec « tu ». « Venir » n\'est pas en -er, il garde le s : viens.'),
    O('c7-myt-306', 3, T, '', 'être', 'Soyons', 'aussi sages qu\'Athéna, puis répondons aux questions !', '« Répondons » montre qu\'on parle de « nous » : impératif irrégulier d\'« être », en -yons : soyons.'),
    O('c7-myt-307', 3, T, '', 'avoir', 'Aie', 'un peu de patience, Léo : le spectacle sur Ulysse commence bientôt.', 'On parle à Léo : impératif avec « tu ». « Avoir » est irrégulier, sans s : aie, ayons, ayez.'),
    O('c7-myt-308', 3, T, '', 'savoir', 'Sachez', 'que Bastet était la déesse des chats, les enfants.', 'On parle aux enfants : impératif avec « vous ». « Savoir » est irrégulier : sache, sachons, sachez.'),
    O('c7-myt-309', 3, T, '', 'aller', 'Allons', 'voir les statues grecques du musée, puis dessinons-les !', '« Dessinons » montre qu\'on parle de « nous » : impératif d\'« aller », comme nous allons : allons.'),
    O('c7-myt-310', 3, T, '', 'faire', 'Fais', 'la liste des dieux de l\'Olympe, Maya : il y en a douze.', 'On parle à Maya : impératif avec « tu ». « Faire » n\'est pas en -er, il garde son s : fais.'),
    // Palier 4 : saisie, pièges (vas-y, -en, verbes en -ir comme ouvrir, -yer, -eler)
    O('c7-myt-401', 4, T, '', 'aller', 'Vas', '-y, Lina : récite le poème sur la déesse Iris !', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    O('c7-myt-402', 4, T, 'Tu aimes les pommes d\'or d\'Idunn ? Alors', 'dessiner', 'dessines', '-en trois sur ton affiche !', 'Devant « en », un verbe en -er prend un s pour la liaison : dessines-en. Sans « en », on écrit « dessine ».'),
    O('c7-myt-403', 4, T, '', 'cueillir', 'Cueille', 'une branche de laurier pour Apollon, Nina.', 'On parle à Nina : impératif avec « tu ». « Cueillir » fait « tu cueilles », comme un verbe en -er : cueille.'),
    O('c7-myt-404', 4, T, '', 'offrir', 'Offre', 'à ta mamie ce livre sur les déesses égyptiennes.', '« Ta mamie » : on parle à « tu ». « Offrir » fait « tu offres » au présent : à l\'impératif, offre, sans s.'),
    O('c7-myt-405', 4, T, '', 'parler', 'Parles', '-en à la classe, Inès, puisque tu adores Hermès !', 'Devant « en », un verbe en -er prend un s pour la liaison : parles-en. Sans « en », on écrit « parle ».'),
    O('c7-myt-406', 4, T, '', 'vouloir', 'Veuillez', 'entrer dans la salle des dieux égyptiens, chers visiteurs.', 'On parle poliment aux visiteurs : impératif avec « vous ». « Vouloir » est irrégulier : veuillez.'),
    O('c7-myt-407', 4, T, '', 'nettoyer', 'Nettoie', 'bien tes pinceaux, Lou, avant de peindre la barque de Râ.', 'On parle à Lou : impératif avec « tu ». Le y devient i devant le e muet, et pas de s : nettoie.'),
    O('c7-myt-408', 4, T, '', 'rappeler', 'Rappelle', 'à Jules que le char de Thor est tiré par deux boucs.', 'On parle à une seule personne : impératif avec « tu ». « Rappeler » double son l devant le e muet : rappelle.'),
    O('c7-myt-409', 4, T, '', 'savoir', 'Sache', 'qu\'Odin montait un cheval à huit pattes, Sleipnir.', 'On s\'adresse à « tu » : impératif singulier. « Savoir » est irrégulier, sans s : sache, sachons, sachez.'),
    O('c7-myt-410', 4, T, '', 'être', 'Soyez', 'curieux comme Ulysse, les enfants, et posez des questions !', 'On parle aux enfants (« posez ») : impératif avec « vous ». « Être » est irrégulier : soyez.')
  ]);

  LettresBank.add('conj-8', [
    // Palier 1 : QCM, verbes en -er
    S('c8-myt-101', 1, T, 'Ce jour-là, Hermès', 'apporter', 'apporta', 'un message de Zeus à tous les dieux de l\'Olympe.', '« Ce jour-là » raconte une action terminée : passé simple. Avec « il », un verbe en -er prend -a, sans t.', ['apportat', 'apportait', 'apportèrent']),
    S('c8-myt-102', 1, T, 'Soudain, Pégase', 'déployer', 'déploya', 'ses grandes ailes blanches.', '« Soudain » annonce une action brève : passé simple. Avec « il », un verbe en -er prend -a : déploya.', ['déployat', 'déployait', 'déployèrent']),
    S('c8-myt-103', 1, T, 'Tout à coup, les Muses', 'chanter', 'chantèrent', 'une douce mélodie sur le mont Hélicon.', '« Tout à coup » annonce le passé simple. Avec « les Muses » (elles), un verbe en -er prend -èrent.', ['chantairent', 'chantaient', 'chanta']),
    S('c8-myt-104', 1, T, 'Ce jour-là, Athéna', 'planter', 'planta', 'un olivier sur la colline d\'Athènes.', '« Ce jour-là » : action terminée, passé simple. Avec « elle », un verbe en -er prend -a, jamais -at.', ['plantat', 'plantait', 'plantèrent']),
    S('c8-myt-105', 1, T, 'Ce matin-là, le dieu Râ', 'lancer', 'lança', 'sa barque dorée sur le fleuve du ciel.', '« Ce matin-là » : passé simple. Terminaison -a avec « il », et une cédille pour garder le son [s] : lança.', ['lanca', 'lançait', 'lancèrent']),
    S('c8-myt-106', 1, T, 'Soudain, Thor', 'soulever', 'souleva', 'son marteau, et le tonnerre gronda.', '« Soudain » et « gronda » montrent le passé simple. Avec « il », un verbe en -er prend -a : souleva.', ['soulevat', 'soulevait', 'soulevèrent']),
    S('c8-myt-107', 1, T, 'Ce jour-là, les dieux du Nord', 'traverser', 'traversèrent', 'le pont arc-en-ciel pour rejoindre Asgard.', '« Ce jour-là » : action terminée, passé simple. Avec « ils », un verbe en -er prend -èrent.', ['traversairent', 'traversaient', 'traversa']),
    S('c8-myt-108', 1, T, 'Tout à coup, je', 'trouver', 'trouvai', 'au grenier un vieux livre sur les dieux égyptiens.', '« Tout à coup » annonce le passé simple. Avec « je », un verbe en -er prend -ai, sans s : je trouvai.', ['trouvais', 'trouva', 'trouvé']),
    S('c8-myt-109', 1, T, 'Alors Déméter', 'réveiller', 'réveilla', 'la terre, et les fleurs du printemps poussèrent.', '« Alors » et « poussèrent » montrent le passé simple. Avec « elle », un verbe en -er prend -a.', ['réveillat', 'réveillait', 'réveillèrent']),
    S('c8-myt-110', 1, T, 'Ce soir-là, nous', 'écouter', 'écoutâmes', 'le conteur parler du cheval Sleipnir.', '« Ce soir-là » : un moment précis et terminé, passé simple. Avec « nous », -âmes, avec un accent circonflexe.', ['écoutames', 'écoutions', 'écoutèrent']),
    // Palier 2 : saisie, verbes en -is, -it, -irent, -us
    S('c8-myt-201', 2, T, 'Ce jour-là, la déesse Iris', 'descendre', 'descendit', 'du ciel en glissant sur un arc-en-ciel.', '« Ce jour-là » : action terminée, passé simple. « Descendre » avec « elle » prend -it : descendit.'),
    S('c8-myt-202', 2, T, 'Alors les Argonautes', 'saisir', 'saisirent', 'leurs rames et quittèrent le port.', '« Quittèrent » est au passé simple, ce verbe aussi. « Saisir » est comme « finir » : ils saisirent.'),
    S('c8-myt-203', 2, T, 'Ce matin-là, Apollon', 'prendre', 'prit', 'sa lyre et joua pour les Muses.', '« Joua » est au passé simple, ce verbe aussi. « Prendre » avec « il » fait prit, en -it.'),
    S('c8-myt-204', 2, T, 'Tout à coup, Hermès', 'mettre', 'mit', 'ses sandales ailées et s\'envola vers l\'Olympe.', '« Tout à coup » et « s\'envola » montrent le passé simple. « Mettre » avec « il » fait mit, en -it.'),
    S('c8-myt-205', 2, T, 'Ce jour-là, deux nains habiles', 'construire', 'construisirent', 'pour Thor un marteau magique.', '« Ce jour-là » : action terminée, passé simple. « Construire » avec « ils » fait construisirent.'),
    S('c8-myt-206', 2, T, 'Alors Odin', 'boire', 'but', 'l\'eau du puits de la sagesse et devint très savant.', '« Alors » et « devint » montrent le passé simple. « Boire » avec « il » fait but, en -ut.'),
    S('c8-myt-207', 2, T, 'Soudain, les enfants du village', 'apercevoir', 'aperçurent', 'Pégase au-dessus de la colline.', '« Soudain » annonce le passé simple. Avec « ils », -urent, et une cédille sous le c : aperçurent.'),
    S('c8-myt-208', 2, T, 'Ce soir-là, je', 'lire', 'lus', 'toute la légende de Thor et de son marteau.', '« Ce soir-là » : un moment précis et terminé, passé simple. « Lire » avec « je » fait lus, en -us.'),
    S('c8-myt-209', 2, T, 'Alors Prométhée', 'offrir', 'offrit', 'le feu aux humains, qui purent enfin se chauffer.', '« Alors » et « purent » montrent le passé simple. « Offrir » avec « il » prend -it : offrit.'),
    S('c8-myt-210', 2, T, 'Tout à coup, nous', 'entendre', 'entendîmes', 'la flûte du dieu Pan dans la forêt.', '« Tout à coup » annonce le passé simple. « Entendre » avec « nous » fait -îmes, avec un accent circonflexe.'),
    // Palier 3 : saisie, verbes irréguliers
    S('c8-myt-301', 3, T, 'Ce jour-là, la déesse Athéna', 'naître', 'naquit', 'de la tête de Zeus.', '« Ce jour-là » raconte un moment précis : passé simple. « Naître » change de radical : elle naquit.'),
    S('c8-myt-302', 3, T, 'Soudain, Ulysse', 'voir', 'vit', 'au loin les côtes de son île, Ithaque.', '« Soudain » annonce une action brève : passé simple. « Voir » avec « il » fait vit, en -it.'),
    S('c8-myt-303', 3, T, 'Alors les neuf Muses', 'vouloir', 'voulurent', 'offrir un chant à Apollon.', '« Alors » lance une action du récit : passé simple. « Vouloir » avec « elles » fait voulurent, en -urent.'),
    S('c8-myt-304', 3, T, 'Ce matin-là, Hermès', 'courir', 'courut', 'si vite que personne ne put le suivre.', '« Ce matin-là » et « put » montrent le passé simple. « Courir » avec « il » fait courut, en -ut.'),
    S('c8-myt-305', 3, T, 'Ce jour-là, selon les Égyptiens, le dieu Thot', 'écrire', 'écrivit', 'les premiers hiéroglyphes.', '« Ce jour-là » : action terminée, passé simple. « Écrire » prend le radical écriv- et -it : écrivit.'),
    S('c8-myt-306', 3, T, 'Ce jour-là, la déesse Isis', 'apprendre', 'apprit', 'le nom secret du dieu Râ.', '« Ce jour-là » raconte une action terminée : passé simple. « Apprendre » avec « elle » fait apprit.'),
    S('c8-myt-307', 3, T, 'Ce jour-là, au musée, nous', 'pouvoir', 'pûmes', 'enfin admirer de vraies statues grecques.', '« Ce jour-là » : passé simple. « Pouvoir » avec « nous » fait pûmes, avec un accent circonflexe sur le u.'),
    S('c8-myt-308', 3, T, 'Soudain, les chats de Freyja', 'partir', 'partirent', 'à toute vitesse dans le ciel, tirant son char.', '« Soudain » annonce le passé simple. « Partir » avec « ils » fait partirent, en -irent.'),
    S('c8-myt-309', 3, T, 'Alors le centaure Chiron', 'recevoir', 'reçut', 'le jeune Achille pour lui enseigner la musique.', '« Alors » lance une action du récit : passé simple. « Recevoir » fait reçut, avec une cédille sous le c.'),
    S('c8-myt-310', 3, T, 'Ce soir-là, je', 'découvrir', 'découvris', 'que les Égyptiens aimaient beaucoup la déesse Bastet.', '« Ce soir-là » : un moment précis et terminé, passé simple. « Découvrir » avec « je » fait découvris.'),
    // Palier 4 : saisie, venir, tenir, être, avoir, faire
    S('c8-myt-401', 4, T, 'Ce jour-là, Hermès', 'venir', 'vint', 'apporter à Ulysse une plante magique.', '« Ce jour-là » : action terminée, passé simple. « Venir » avec « il » fait vint, en -int.'),
    S('c8-myt-402', 4, T, 'Alors les Argonautes', 'revenir', 'revinrent', 'en Grèce avec la Toison d\'or.', '« Alors » lance une action du récit : passé simple. « Revenir » est comme « venir » : ils revinrent.'),
    S('c8-myt-403', 4, T, 'Ce matin-là, Apollon', 'tenir', 'tint', 'sa lyre d\'or et commença un chant.', '« Commença » est au passé simple, ce verbe aussi. « Tenir » avec « il » fait tint, comme « vint ».'),
    S('c8-myt-404', 4, T, 'Ce jour-là, Athéna', 'être', 'fut', 'choisie comme protectrice de la ville d\'Athènes.', '« Ce jour-là » raconte un moment précis : passé simple. « Être » avec « elle » fait fut.'),
    S('c8-myt-405', 4, T, 'Soudain, Odin', 'avoir', 'eut', 'envie de connaître tous les secrets des runes.', '« Soudain » annonce une action brève : passé simple. « Avoir » avec « il » fait eut, en -ut.'),
    S('c8-myt-406', 4, T, 'Ce jour-là, les dieux', 'faire', 'firent', 'une grande fête sur le mont Olympe.', '« Ce jour-là » : action terminée, passé simple. « Faire » avec « ils » fait firent, en -irent.'),
    S('c8-myt-407', 4, T, 'Tout à coup, nous', 'être', 'fûmes', 'éblouis par un arc-en-ciel, le chemin de la déesse Iris.', '« Tout à coup » annonce le passé simple. « Être » avec « nous » fait fûmes, avec un accent circonflexe.'),
    S('c8-myt-408', 4, T, 'Alors je', 'faire', 'fis', 'un dessin de Sleipnir avec ses huit pattes.', '« Alors » lance une action du récit : passé simple. « Faire » avec « je » fait fis, en -is.'),
    S('c8-myt-409', 4, T, 'Ce jour-là, le dieu Horus', 'devenir', 'devint', 'le roi de toute l\'Égypte.', '« Ce jour-là » : action terminée, passé simple. « Devenir » est comme « venir » : il devint.'),
    S('c8-myt-410', 4, T, 'Ce jour-là, Déméter et Perséphone', 'avoir', 'eurent', 'la joie de se retrouver, et le printemps revint.', '« Ce jour-là » et « revint » montrent le passé simple. « Avoir » avec « elles » fait eurent.')
  ]);
})();
