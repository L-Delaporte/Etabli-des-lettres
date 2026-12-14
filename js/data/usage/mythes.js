/** Thème mythes : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'mythes';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, le féminin réveille la lettre muette
    M('u1-myt-101', 1, T, 'Héraclès est l\'homme le plus', 'for…', 'fort', 'de toute la Grèce.', 'Au féminin, on dit « forte » : on y entend le t. Le mot « fort » finit donc par un t muet.', ['for', 'fors', 'fore']),
    M('u1-myt-102', 1, T, 'Le dieu égyptien Osiris est souvent peint avec un visage', 'ver…', 'vert', '.', 'Au féminin, on dit « verte » : le t s\'entend. Au masculin, « vert » garde ce t muet à la fin.', ['ver', 'vers', 'verre']),
    M('u1-myt-103', 1, T, 'Athéna porte un bouclier', 'ron…', 'rond', 'et brillant.', 'Au féminin, on dit « ronde » : on entend le d. Le mot « rond » s\'écrit donc avec un d muet.', ['ront', 'ronds', 'ron']),
    M('u1-myt-104', 1, T, 'Le marteau du dieu nordique Thor est très', 'lour…', 'lourd', '.', 'Pense à « lourde » ou à « alourdir » : on y entend le d. Le mot « lourd » finit donc par un d muet.', ['lourt', 'lour', 'lourre']),
    M('u1-myt-105', 1, T, 'Les dieux grecs habitent tout en', 'hau…', 'haut', 'du mont Olympe.', 'Pense à « hauteur » ou à « haute » : le t s\'y entend. Le mot « haut » garde donc un t muet.', ['hau', 'haud', 'hauts']),
    M('u1-myt-106', 1, T, 'Hélios conduit le char du Soleil, qui reste toujours bien', 'chau…', 'chaud', '.', 'Au féminin, on dit « chaude » : on y entend le d. Le mot « chaud » s\'écrit donc avec un d muet.', ['chaut', 'chaux', 'chau']),
    M('u1-myt-107', 1, T, 'Zeus est', 'conten…', 'content', ': la fête sur l\'Olympe est réussie.', 'Au féminin, on dit « contente » : le t s\'entend. Le mot « content » finit donc par un t muet.', ['contens', 'contend', 'conten']),
    M('u1-myt-108', 1, T, 'Le centaure Chiron est un maître doux et très', 'savan…', 'savant', '.', 'Au féminin, on dit « savante » : on entend le t. Le mot « savant » garde donc un t muet.', ['savans', 'savand', 'savan']),
    M('u1-myt-109', 1, T, 'Pour voyager vite, Hermès porte un manteau', 'cour…', 'court', '.', 'Au féminin, on dit « courte » : le t s\'entend. Le mot « court » finit donc par un t muet.', ['cours', 'cour', 'courd']),
    M('u1-myt-110', 1, T, 'Poséidon habite un palais doré au fond de l\'océan', 'profon…', 'profond', '.', 'Au féminin, on dit « profonde », et on dit aussi « profondeur » : le d s\'entend. Donc « profond ».', ['profont', 'profons', 'profon']),

    // Palier 2 : saisie, un mot de la famille facile à trouver
    M('u1-myt-201', 2, T, 'Le', 'chan…', 'chant', 'd\'Orphée charme tous les animaux de la forêt.', 'Pense au verbe « chanter » ou à « chanteur » : on y entend le t. Le mot « chant » finit par un t muet.'),
    M('u1-myt-202', 2, T, 'Le cheval ailé Pégase prend son élan au', 'galo…', 'galop', '.', 'Pense au verbe « galoper » : on y entend le p. Le mot « galop » finit donc par un p muet.'),
    M('u1-myt-203', 2, T, 'Selon le mythe, Athéna est née du', 'fron…', 'front', 'de Zeus.', 'Pense à « frontal » ou à « frontière » : le t s\'y entend. Le mot « front » garde donc un t muet.'),
    M('u1-myt-204', 2, T, 'Le', 'réci…', 'récit', 'des aventures d\'Ulysse s\'appelle l\'Odyssée.', 'Pense au verbe « réciter » : on y entend le t. Le mot « récit » finit donc par un t muet.'),
    M('u1-myt-205', 2, T, 'La déesse Isis pose un', 'regar…', 'regard', 'tendre sur son fils Horus.', 'Pense au verbe « regarder » : on y entend le d. Le mot « regard » finit donc par un d muet.'),
    M('u1-myt-206', 2, T, 'Le dieu Apollon protège l\'', 'ar…', 'art', 'de la musique et de la poésie.', 'Pense à « artiste » ou à « artisan » : on y entend le t. Le mot « art » finit donc par un t muet.'),
    M('u1-myt-207', 2, T, 'Les Néréides, nymphes de la mer, jouent au', 'bor…', 'bord', 'de l\'eau.', 'Pense à « border » ou à « bordure » : le d s\'y entend. Le mot « bord » finit donc par un d muet.'),
    M('u1-myt-208', 2, T, 'Hermès, le messager des dieux, est rusé et', 'bavar…', 'bavard', '.', 'Au féminin, on dit « bavarde », et on dit aussi « bavarder » : le d s\'entend. Donc « bavard ».'),
    M('u1-myt-209', 2, T, 'Un cyclope', 'géan…', 'géant', 'forge les éclairs de Zeus.', 'Au féminin, on dit « géante » : on y entend le t. Le mot « géant » finit donc par un t muet.'),
    M('u1-myt-210', 2, T, 'Les nymphes chantent et dansent dans le', 'boi…', 'bois', 'sacré.', 'Pense à « boisé » ou à « boiserie » : on y entend le s. Le mot « bois » finit donc par un s muet.'),

    // Palier 3 : saisie, la famille est moins facile à trouver
    M('u1-myt-301', 3, T, 'Chaque soir, Hélios dételle ses chevaux et prend un peu de', 'repo…', 'repos', '.', 'Pense au verbe « reposer » : on y entend le s, qui se prononce « z ». Le mot « repos » garde donc un s muet.'),
    M('u1-myt-302', 3, T, 'Les dryades sont des nymphes qui vivent dans le', 'tron…', 'tronc', 'des arbres.', 'Pense à « tronçon », un morceau de tronc : on y entend le c, devenu ç. Le mot « tronc » garde un c muet.'),
    M('u1-myt-303', 3, T, 'Sur sa lyre, Orphée joue un', 'accor…', 'accord', 'très doux.', 'Pense au verbe « accorder » : on y entend le d. Le mot « accord » finit donc par un d muet.'),
    M('u1-myt-304', 3, T, 'Pour chanter devant Apollon, les neuf Muses s\'avancent en un seul', 'ran…', 'rang', 'sur le mont Parnasse.', 'Pense au verbe « ranger » ou à « une rangée » : on y entend le g. Le mot « rang » finit donc par un g muet.'),
    M('u1-myt-305', 3, T, 'Selon un mythe grec, la Voie lactée est née du', 'lai…', 'lait', 'de la déesse Héra.', 'Pense à « laitier » ou à « laitage » : on y entend le t. Le mot « lait » finit donc par un t muet.'),
    M('u1-myt-306', 3, T, 'Le dieu Hermès protège chaque', 'marchan…', 'marchand', 'sur les routes.', 'Pense à « marchande » ou à « marchandise » : le d s\'y entend. Donc « marchand » finit par un d muet.'),
    M('u1-myt-307', 3, T, 'Après vingt ans, Ulysse arrive enfin au', 'bou…', 'bout', 'de son voyage.', 'Pense au verbe « aboutir », arriver au bout : on y entend le t. Le mot « bout » finit donc par un t muet.'),
    M('u1-myt-308', 3, T, 'Le coiffeur du roi Midas a bien du mal à garder son', 'secre…', 'secret', '.', 'Au féminin, on dit « secrète » : on entend le t. Le mot « secret » finit donc par un t muet.'),
    M('u1-myt-309', 3, T, 'Héphaïstos bâtit pour les dieux des palais au', 'toi…', 'toit', 'd\'or.', 'Pense à « toiture », l\'ensemble du toit : on y entend le t. Le mot « toit » finit donc par un t muet.'),
    M('u1-myt-310', 3, T, 'Le centaure tape le sol avec son', 'sabo…', 'sabot', 'pour saluer ses amis.', 'Pense au « sabotier », qui fabrique des sabots : on y entend le t. Le mot « sabot » garde un t muet.'),

    // Palier 4 : saisie, avec des pièges
    M('u1-myt-401', 4, T, 'La lyre est l\'instrument', 'favor…', 'favori', 'du dieu Apollon.', 'Piège ! On dit « favorite » au féminin, mais « favori » s\'écrit sans t. C\'est un mot à mémoriser.'),
    M('u1-myt-402', 4, T, 'Les nymphes trouvent un', 'abr…', 'abri', 'dans une grotte au bord de la mer.', 'Piège ! Malgré le verbe « abriter », le mot « abri » s\'écrit sans t à la fin : à mémoriser.'),
    M('u1-myt-403', 4, T, 'Persée est un', 'héro…', 'héros', 'courageux et généreux.', 'Piège ! Même au singulier, « héros » finit par un s, qu\'aucun mot de sa famille ne fait entendre.'),
    M('u1-myt-404', 4, T, 'Le centaure Chiron a un', 'cor…', 'corps', 'mi-homme, mi-cheval.', 'Piège ! « Corporel » donne le p, puis retiens le s : « corps » finit par ps, même au singulier.'),
    M('u1-myt-405', 4, T, 'Thésée tend le', 'bra…', 'bras', 'pour attraper le fil d\'Ariane.', 'Piège ! Même au singulier, « bras » finit par un s. Pense au « brassard », qu\'on porte autour du bras.'),
    M('u1-myt-406', 4, T, 'Odin a deux compagnons à quatre pattes : chacun est un', 'lou…', 'loup', 'qui le suit partout.', 'Piège ! « Louve » et « louveteau » donnent un v. Le p de « loup » ne s\'entend nulle part : à mémoriser.'),
    M('u1-myt-407', 4, T, 'Le géant Atlas porte sur ses épaules le', 'poi…', 'poids', 'du ciel.', 'Piège ! « Poids » finit par ds, sans qu\'aucun mot de sa famille ne les fasse entendre : à mémoriser.'),
    M('u1-myt-408', 4, T, 'Le chant des Muses est', 'dou…', 'doux', 'comme le miel.', 'Piège ! Au féminin, on dit « douce », mais au masculin, « doux » finit par un x muet.'),
    M('u1-myt-409', 4, T, 'Le dieu forgeron Héphaïstos range chaque', 'outi…', 'outil', 'de sa forge.', 'Piège ! On dit « outi », mais on écrit un l muet à la fin. « Outillage » garde ce l : pense à lui pour t\'en souvenir.'),
    M('u1-myt-410', 4, T, 'Atalante court si vite que son', 'pie…', 'pied', 'touche à peine le sol.', 'Piège ! « Piéton » fait penser à un t, mais « pied » finit par un d, comme dans « pédale ».')
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, ef-, of-, -elle, -ette, -onne
    D('u2-myt-101', 1, T, 'Sun Wukong, le roi des singes, veut', 'a…rendre', 'apprendre', 'la magie.', 'Au début du mot, ap- double souvent le p : apprendre, comme apporter et applaudir.', ['aprendre', 'aprandre', 'apprandre']),
    D('u2-myt-102', 1, T, 'Hermès descend de l\'Olympe avec une bonne', 'nouve…e', 'nouvelle', '.', 'Pense au masculin « nouvel », comme « un nouvel ami » : au féminin, on double le l, donc « nouvelle ».', ['nouvele', 'nouvèle', 'nouvellle']),
    D('u2-myt-103', 1, T, 'Une petite', 'choue…e', 'chouette', 'accompagne partout la déesse Athéna.', 'La fin -ette double le t : chouette, comme cachette. On entend « è » devant les deux t.', ['chouete', 'chouète', 'chouettte']),
    D('u2-myt-104', 1, T, 'Avec un gros', 'e…ort', 'effort', ', Héraclès nettoie les écuries du roi Augias.', 'Au début du mot, ef- double le f : effort, comme effacer et effet. Ce e ne prend pas d\'accent.', ['éfort', 'efort', 'effor']),
    D('u2-myt-105', 1, T, 'Hermès décide d\'', 'o…rir', 'offrir', 'sa lyre à son frère Apollon.', 'Au début du mot, of- double le f : offrir. Pense aussi à « une offre » et à « une offrande ».', ['ofrir', 'offrire', 'hofrir']),
    D('u2-myt-106', 1, T, 'Le dieu Apollon porte une', 'couro…e', 'couronne', 'de laurier.', 'La fin -onne double souvent le n : une couronne, comme une lionne ou une personne.', ['courone', 'couronn', 'courrone']),
    D('u2-myt-107', 1, T, 'Les neuf Muses aiment', 'a…ompagner', 'accompagner', 'Apollon quand il chante.', 'Au début du mot, ac- double souvent le c : accompagner, comme accrocher et acclamer.', ['acompagner', 'accompanier', 'akompagner']),
    D('u2-myt-108', 1, T, 'Pour Pâris, Aphrodite est la plus', 'be…e', 'belle', 'des déesses.', 'Pense au masculin « bel », comme « un bel arbre » : au féminin, on double le l, donc « belle ».', ['bele', 'bèle', 'bel']),
    D('u2-myt-109', 1, T, 'Le bébé Zeus grandit en Crète, dans une', 'cache…e', 'cachette', 'au fond d\'une grotte.', 'La fin -ette double le t : une cachette, comme une chouette. On entend « è » devant les deux t.', ['cachete', 'cachète', 'cachettte']),
    D('u2-myt-110', 1, T, 'Le temple d\'Athéna, sur l\'Acropole, a de grandes', 'colo…es', 'colonnes', 'de marbre.', 'La fin -onne double souvent le n : des colonnes, comme une couronne. Le l, lui, reste seul.', ['colones', 'collonnes', 'colonnnes']),

    // Palier 2 : saisie
    D('u2-myt-201', 2, T, 'Sur l\'Olympe, les dieux', 'a…laudissent', 'applaudissent', 'les chants des Muses.', 'Au début du mot, ap- double souvent le p : applaudir, comme apprendre et apporter.'),
    D('u2-myt-202', 2, T, 'Zeus demande aux Grecs d\'', 'a…ueillir', 'accueillir', 'les voyageurs avec gentillesse.', 'Au début du mot, ac- double souvent le c : accueillir, comme accompagner et accrocher.'),
    D('u2-myt-203', 2, T, 'La musique d\'Orphée a un', 'e…et', 'effet', 'magique sur les arbres.', 'Au début du mot, ef- double le f : un effet, comme un effort. Ce e ne prend pas d\'accent.'),
    D('u2-myt-204', 2, T, 'Les Grecs déposent une', 'o…rande', 'offrande', 'de fruits pour la déesse Déméter.', 'Au début du mot, of- double le f : une offrande, comme offrir. C\'est un cadeau offert aux dieux.'),
    D('u2-myt-205', 2, T, 'Prométhée donne aux humains une', 'étince…e', 'étincelle', 'de feu.', 'La fin -elle double le l : une étincelle, comme belle et nouvelle. On entend « è » devant les deux l.'),
    D('u2-myt-206', 2, T, 'Œdipe trouve la réponse à la', 'devine…e', 'devinette', 'du Sphinx.', 'La fin -ette double le t : une devinette, comme une cachette. On entend « è » devant les deux t.'),
    D('u2-myt-207', 2, T, 'La déesse égyptienne Sekhmet a une tête de', 'lio…e', 'lionne', '.', 'Pense au masculin « lion » : au féminin, on double le n, comme « bon → bonne ». Donc « lionne ».'),
    D('u2-myt-208', 2, T, 'Selon un mythe égyptien, Isis peut se changer en', 'hironde…e', 'hirondelle', '.', 'La fin -elle double le l : une hirondelle, comme une étincelle. On entend « è » devant les deux l.'),
    D('u2-myt-209', 2, T, 'Hermès vole très vite pour', 'a…orter', 'apporter', 'les messages de Zeus.', 'Au début du mot, ap- double souvent le p : apporter, comme applaudir. Pense aussi à « porter ».'),
    D('u2-myt-210', 2, T, 'Le peuple d\'Athènes vient', 'a…lamer', 'acclamer', 'le héros Thésée.', 'Au début du mot, ac- double souvent le c : acclamer, comme accueillir et accompagner.'),

    // Palier 3 : saisie
    D('u2-myt-301', 3, T, 'La déesse Artémis est la sœur', 'jume…e', 'jumelle', 'du dieu Apollon.', 'Au masculin, on dit « jumeau » ; au féminin, c\'est « jumelle », avec deux l, comme « belle ».'),
    D('u2-myt-302', 3, T, 'Pour endormir Cerbère, le chien qui garde les Enfers, Orphée joue une douce', 'ritourne…e', 'ritournelle', '.', 'La fin -elle double le l : une ritournelle, un petit air qui revient sans cesse, comme une hirondelle.'),
    D('u2-myt-303', 3, T, 'Athéna est la', 'patro…e', 'patronne', 'qui protège la ville d\'Athènes.', 'Pense au masculin « patron » : au féminin, on double le n, comme « lion → lionne ». Donc « patronne ».'),
    D('u2-myt-304', 3, T, 'Chaque matin, Odin aime', 'a…eler', 'appeler', 'ses deux corbeaux, Hugin et Munin.', 'Au début du mot, ap- double le p : appeler. Mais attention, à l\'infinitif, il n\'y a qu\'un seul l !'),
    D('u2-myt-305', 3, T, 'Atlas', 'a…epte', 'accepte', 'd\'aller chercher les pommes d\'or pour Héraclès.', 'Au début du mot, ac- double souvent le c : accepter. Ici, les deux c ne se disent pas pareil : « k-s ».'),
    D('u2-myt-306', 3, T, 'Le remède du dieu Asclépios est toujours', 'e…icace', 'efficace', '.', 'Au début du mot, ef- double le f : efficace, comme effet et effort. Ce e ne prend pas d\'accent.'),
    D('u2-myt-307', 3, T, 'Atalante est une', 'champio…e', 'championne', 'de la course.', 'Pense au masculin « champion » : au féminin, on double le n, comme « patron → patronne ».'),
    D('u2-myt-308', 3, T, 'Le feu de la déesse Hestia brûle d\'une flamme', 'éterne…e', 'éternelle', '.', 'Pense au masculin « éternel » : au féminin, on double le l, comme « bel → belle ». Donc « éternelle ».'),
    D('u2-myt-309', 3, T, 'Dans le ciel d\'automne, on voit la', 'silhoue…e', 'silhouette', 'de Pégase en étoiles.', 'La fin -ette double le t : une silhouette, comme une chouette. On entend « è » devant les deux t.'),
    D('u2-myt-310', 3, T, 'Toutes les nymphes', 'a…ourent', 'accourent', 'pour écouter Orphée.', 'Au début du mot, ac- double le c : accourir. Mais un seul r, car on « court » vers quelqu\'un.'),

    // Palier 4 : saisie, exceptions et familles qui ne doublent pas pareil
    D('u2-myt-401', 4, T, 'Du haut de l\'Olympe, Zeus peut', 'a…ercevoir', 'apercevoir', 'toute la Terre.', 'Piège ! « Apercevoir » commence par ap- mais ne prend qu\'un seul p. C\'est une exception à mémoriser.'),
    D('u2-myt-402', 4, T, 'La musique d\'Orphée sait', 'a…aiser', 'apaiser', 'les animaux sauvages.', 'Piège ! « Apaiser » ne prend qu\'un seul p. Pense à « la paix », qu\'on retrouve dedans.'),
    D('u2-myt-403', 4, T, 'À l\'', 'a…adémie', 'académie', 'de théâtre, Léa joue le rôle d\'Athéna.', 'Piège ! « Académie » commence par ac-, mais ne prend qu\'un seul c. C\'est une exception à mémoriser.'),
    D('u2-myt-404', 4, T, 'Tous les quatre ans, les Grecs font des jeux en l\'', 'ho…eur', 'honneur', 'de Zeus.', 'Le mot « honneur » prend deux n. Attention : sa famille ne double pas toujours, comme « honorer ».'),
    D('u2-myt-405', 4, T, 'Chaque année, les Égyptiens font une fête pour', 'ho…orer', 'honorer', 'le dieu du Nil, Hâpy.', 'Piège ! « Honneur » a deux n, mais « honorer » n\'en a qu\'un. Une même famille ne double pas toujours.'),
    D('u2-myt-406', 4, T, 'Triton souffle dans un coquillage : son appel est', 'so…ore', 'sonore', 'et puissant.', 'Piège ! On écrit « sonner » avec deux n, mais « sonore » n\'en a qu\'un, comme « le son ».'),
    D('u2-myt-407', 4, T, 'Pendant vingt ans, le chien Argos reste', 'fid…', 'fidèle', 'à Ulysse.', 'Piège ! On entend « èle », mais « fidèle » prend un accent grave et un seul l, comme « modèle ».'),
    D('u2-myt-408', 4, T, 'La', 'plan…', 'planète', 'Vénus porte le nom de la déesse romaine de l\'amour.', 'Piège ! On entend « ète », mais « planète » prend un accent grave et un seul t, comme « comète ».'),
    D('u2-myt-409', 4, T, 'Sur l\'Olympe, Zeus est assis sur un', 'trô…e', 'trône', 'd\'or.', 'Piège ! « Couronne » prend deux n, mais « trône » n\'en prend qu\'un, avec un accent circonflexe sur le o.'),
    D('u2-myt-410', 4, T, 'Hermès est aussi agile et rapide qu\'un', 'a…robate', 'acrobate', '.', 'Piège ! Malgré « accrocher », « acrobate » ne prend qu\'un seul c. C\'est un mot à mémoriser.')
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é, è, ê
    A('u3-myt-101', 1, T, 'Athéna est la', 'd…esse', 'déesse', 'de la sagesse.', 'Coupe en syllabes : dé-es-se. Le premier e finit la syllabe et se dit « é » : il prend un accent aigu.', ['deesse', 'dèesse', 'dêesse']),
    A('u3-myt-102', 1, T, 'Les nymphes des eaux vivent dans une', 'rivi…re', 'rivière', 'claire.', 'Coupe : ri-viè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « père ».', ['riviére', 'riviere', 'rivière'.replace('è', 'ê')]),
    A('u3-myt-103', 1, T, 'Les Panathénées sont une grande', 'f…te', 'fête', 'pour la déesse Athéna.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « festival » et « festivités ».', ['fète', 'fete', 'féte']),
    A('u3-myt-104', 1, T, 'Selon les Grecs, Aphrodite est née de l\'', '…cume', 'écume', 'de la mer.', 'Coupe : é-cu-me. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['ecume', 'ècume', 'êcume']),
    A('u3-myt-105', 1, T, 'Déméter est la', 'm…re', 'mère', 'de Perséphone.', 'Coupe : mè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « rivière ».', ['mére', 'mere', 'mêre']),
    A('u3-myt-106', 1, T, 'Artémis aime se promener dans la', 'for…t', 'forêt', 'avec ses biches.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « forestier », celui qui garde la forêt.', ['forèt', 'foret', 'forét']),
    A('u3-myt-107', 1, T, 'La', 'ch…vre', 'chèvre', 'Amalthée nourrit le bébé Zeus de son lait.', 'Coupe : chè-vre. Devant la syllabe « vre » au e muet, on écrit è, comme dans « lièvre ».', ['chévre', 'chevre', 'chêvre']),
    A('u3-myt-108', 1, T, 'Jason part en', 'qu…te', 'quête', 'de la Toison d\'or.', 'C\'est un mot à mémoriser : comme « fête », « quête » porte un accent circonflexe sur le e.', ['quète', 'quete', 'quéte']),
    A('u3-myt-109', 1, T, 'Les jumeaux Castor et Pollux sont devenus deux', '…toiles', 'étoiles', 'brillantes.', 'Coupe : é-toi-les. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['etoiles', 'ètoiles', 'êtoiles']),
    A('u3-myt-110', 1, T, 'Zeus est le', 'p…re', 'père', 'd\'Apollon et d\'Artémis.', 'Coupe : pè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « mère ».', ['pére', 'pere', 'pêre']),

    // Palier 2 : saisie
    A('u3-myt-201', 2, T, 'Pour les Grecs, les Titans sont les', 'anc…tres', 'ancêtres', 'des dieux de l\'Olympe.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « ancestral », qui vient des ancêtres.'),
    A('u3-myt-202', 2, T, 'Phrixos s\'envole sur le dos d\'un', 'b…lier', 'bélier', 'à la toison d\'or.', 'Coupe : bé-lier. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-myt-203', 2, T, 'Pour les Argonautes, la Toison d\'or est un vrai', 'tr…sor', 'trésor', '.', 'Coupe : tré-sor. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-myt-204', 2, T, 'Selon les Grecs, Gaïa est l\'une des', 'premi…res', 'premières', 'déesses du monde.', 'Coupe : pre-miè-res. Devant la syllabe « re » au e muet, on écrit è, comme dans « rivière ».'),
    A('u3-myt-205', 2, T, 'Morphée envoie un', 'r…ve', 'rêve', 'doux à chaque dormeur.', 'C\'est un mot à mémoriser : le e de « rêve » porte un accent circonflexe, comme celui de « fête ».'),
    A('u3-myt-206', 2, T, 'Dans sa main, Zeus tient toujours un', '…clair', 'éclair', '.', 'Coupe : é-clair. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-myt-207', 2, T, 'Les Grecs jouent les histoires des dieux au', 'th…âtre', 'théâtre', '.', 'Coupe : thé-â-tre. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-myt-208', 2, T, 'Le dieu Poséidon veille sur chaque', 'p…cheur', 'pêcheur', 'en mer.', 'C\'est un mot à mémoriser : comme « la pêche », « pêcheur » porte un accent circonflexe sur le e.'),
    A('u3-myt-209', 2, T, 'Le', 'ch…ne', 'chêne', 'est l\'arbre sacré du dieu Zeus.', 'C\'est un mot à mémoriser : le e de « chêne » porte un accent circonflexe, comme dans « forêt ».'),
    A('u3-myt-210', 2, T, 'Asclépios est l\'', 'él…ve', 'élève', 'du centaure Chiron.', 'Coupe : é-lè-ve. Devant la syllabe « ve » au e muet, on écrit è. Le premier e, lui, prend un accent aigu.'),

    // Palier 3 : saisie
    A('u3-myt-301', 3, T, 'Les Grecs imaginent des', 'b…tes', 'bêtes', 'fabuleuses, comme le cheval Pégase.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « bestiole » et « bestiaire ».'),
    A('u3-myt-302', 3, T, 'Le casque d\'Athéna porte une haute', 'cr…te', 'crête', '.', 'C\'est un mot à mémoriser : comme « fête », « crête » porte un accent circonflexe sur le e.'),
    A('u3-myt-303', 3, T, 'La', 'pr…tresse', 'prêtresse', 'de Delphes parle au nom d\'Apollon.', 'C\'est un mot à mémoriser : comme « prêtre », « prêtresse » porte un accent circonflexe sur le premier e.'),
    A('u3-myt-304', 3, T, 'Sur l\'Olympe, chaque dieu a son', 'si…ge', 'siège', 'en or.', 'Coupe : siè-ge. Devant la syllabe « ge » au e muet, on écrit è, comme dans « piège ».'),
    A('u3-myt-305', 3, T, 'L\'Odyssée est un long', 'po…me', 'poème', 'grec.', 'Coupe : po-è-me. Devant la syllabe « me » au e muet, on écrit è, comme dans « problème ».'),
    A('u3-myt-306', 3, T, 'Le cheval ailé Pégase est très', 'cél…bre', 'célèbre', '.', 'Coupe : cé-lè-bre. Devant la syllabe « bre » au e muet, on écrit è ; le premier e, qui finit « cé », prend é.'),
    A('u3-myt-307', 3, T, 'Chez les dieux immortels de l\'Olympe, rien n\'est', 'éph…mère', 'éphémère', ': tout dure pour l\'éternité.', 'Coupe : é-phé-mè-re. Le e de « phé » finit la syllabe et se dit « é » : accent aigu. « Éphémère » veut dire « qui ne dure pas ».'),
    A('u3-myt-308', 3, T, 'Le grand Sphinx d\'Égypte garde son', 'myst…re', 'mystère', '.', 'Coupe : mys-tè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « mère ».'),
    A('u3-myt-309', 3, T, 'La déesse Isis porte un long', 'v…tement', 'vêtement', 'blanc.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « veste » et « vestiaire ».'),
    A('u3-myt-310', 3, T, 'Zeus est le dieu', 'supr…me', 'suprême', 'de l\'Olympe.', 'C\'est un mot à mémoriser : le e de « suprême » porte un accent circonflexe, comme dans « extrême ».'),

    // Palier 4 : saisie, avec des pièges (pas d'accent devant deux consonnes)
    A('u3-myt-401', 4, T, 'Gaïa est la déesse grecque de la', 't…rre', 'terre', '.', 'Piège ! Le e est suivi de deux r, comme dans « verre » : il ne prend pas d\'accent.'),
    A('u3-myt-402', 4, T, 'Le temple d\'Artémis était une', 'm…rveille', 'merveille', 'du monde.', 'Piège ! Coupe : mer-veil-le. Le r se prononce dans la syllabe du e : pas d\'accent.'),
    A('u3-myt-403', 4, T, 'Le bâton d\'Hermès est entouré de deux', 's…rpents', 'serpents', '.', 'Piège ! Coupe : ser-pent. Le r se prononce dans la même syllabe que le e : pas d\'accent.'),
    A('u3-myt-404', 4, T, 'Sur l\'Olympe, les dieux boivent du', 'n…ctar', 'nectar', 'doré.', 'Piège ! Coupe : nec-tar. Le c se prononce dans la syllabe du e : pas d\'accent.'),
    A('u3-myt-405', 4, T, 'Pour les noces d\'Éros et de Psyché, les dieux offrent un grand', 'f…stin', 'festin', '.', 'Piège ! Coupe : fes-tin. Le s se prononce dans la syllabe du e : pas d\'accent, même si « fête » en a un.'),
    A('u3-myt-406', 4, T, 'Avec son casque ailé, Hermès est le', 'm…ssager', 'messager', 'des dieux.', 'Piège ! On entend « è », mais le e est suivi de deux s : pas d\'accent, comme dans « message ».'),
    A('u3-myt-407', 4, T, 'Quand vient l\'', 'hiv…r', 'hiver', ', Déméter laisse les prés se reposer.', 'Piège ! Coupe : hi-ver. Le r final se prononce dans la syllabe du e : pas d\'accent.'),
    A('u3-myt-408', 4, T, 'Artémis est souvent représentée près d\'un', 'c…rf', 'cerf', '.', 'Piège ! Le r se prononce dans la même syllabe que le e, et le f reste muet : pas d\'accent.'),
    A('u3-myt-409', 4, T, 'Juste', 'apr…s', 'après', 'la pluie, la déesse Iris déroule son arc-en-ciel.', 'Attention ! Ici, le e est à la fin du mot, devant un s muet, et se dit « è » : on écrit è, comme dans « très ».'),
    A('u3-myt-410', 4, T, 'Dans les mythes nordiques, Odin est le', 'ch…f', 'chef', 'des dieux.', 'Piège ! Le f se prononce dans la même syllabe que le e : « chef » s\'écrit sans accent.')
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant m, b, p
    B('u4-myt-101', 1, T, 'D\'un geste, Poséidon peut calmer une', 'te…pête', 'tempête', '.', 'Devant le p, on écrit m au lieu de n : une tempête, comme un temple.', ['tenpête', 'tampête', 'tanpête']),
    B('u4-myt-102', 1, T, 'Déméter fait pousser le blé dans chaque', 'cha…p', 'champ', '.', 'Devant le p, on écrit m au lieu de n : un champ. Le p final ne se dit pas, mais il est bien là !', ['chanp', 'champe', 'chanps']),
    B('u4-myt-103', 1, T, 'Les chevaliers de la Table ronde mangent', 'ense…ble', 'ensemble', '.', 'Devant le b, on écrit m au lieu de n : ensemble. Le premier « en » est devant un s : il garde son n.', ['ensenble', 'ansemble', 'ensembe']),
    B('u4-myt-104', 1, T, 'À Olympie, le', 'te…ple', 'temple', 'de Zeus abritait une statue d\'or et d\'ivoire.', 'Devant le p, on écrit m au lieu de n : un temple, comme une tempête.', ['tenple', 'tample', 'tanple']),
    B('u4-myt-105', 1, T, 'Hermès doit', 'e…mener', 'emmener', 'le bébé Dionysos chez les nymphes.', 'Devant le m, on écrit m au lieu de n : emmener, comme emmêler. Il y a donc deux m.', ['enmener', 'émener', 'emener']),
    B('u4-myt-106', 1, T, 'Déméter veille sur la', 'ca…pagne', 'campagne', 'et sur ses moissons.', 'Devant le p, on écrit m au lieu de n : la campagne, comme un champ.', ['canpagne', 'cempagne', 'campane']),
    B('u4-myt-107', 1, T, 'Ce soir, Zeus réunit les dieux pour un conseil', 'i…portant', 'important', '.', 'Devant le p, on écrit m au lieu de n : important, comme impossible.', ['inportant', 'immportant', 'importan']),
    B('u4-myt-108', 1, T, 'Aphrodite voyage sur un char tiré par des', 'colo…bes', 'colombes', '.', 'Devant le b, on écrit m au lieu de n : des colombes, comme une jambe.', ['colonbes', 'colombbes', 'colomes']),
    B('u4-myt-109', 1, T, 'Les Argonautes vont', 'e…barquer', 'embarquer', 'sur le navire Argo.', 'Devant le b, on écrit m au lieu de n : embarquer, comme emporter.', ['enbarquer', 'anbarquer', 'ambarquer']),
    B('u4-myt-110', 1, T, 'Le dieu Bès, qui protège les enfants égyptiens, est très', 'sy…pathique', 'sympathique', '.', 'Devant le p, on écrit m au lieu de n : sympathique. Ici, c\'est le y qui fait le son « in ».', ['synpathique', 'sinpathique', 'simpathique']),

    // Palier 2 : saisie
    B('u4-myt-201', 2, T, 'Les dieux de l\'Olympe sont tous', 'i…mortels', 'immortels', '.', 'Devant le m, on écrit m au lieu de n : immortel, comme immense. Il y a donc deux m.'),
    B('u4-myt-202', 2, T, 'Au', 'printe…ps', 'printemps', ', Perséphone retrouve enfin sa mère Déméter.', 'Devant le p, on écrit m au lieu de n : printemps. Le p et le s ne se disent pas, mais ils sont là !'),
    B('u4-myt-203', 2, T, 'Le roi Midas finit par', 'co…prendre', 'comprendre', 'que l\'or ne se mange pas.', 'Devant le p, on écrit m au lieu de n : comprendre, comme compter.'),
    B('u4-myt-204', 2, T, 'Ulysse court', 'e…brasser', 'embrasser', 'son fils Télémaque.', 'Devant le b, on écrit m au lieu de n : embrasser, comme embarquer. On serre quelqu\'un dans ses bras.'),
    B('u4-myt-205', 2, T, 'Pénélope attend Ulysse,', 'i…patiente', 'impatiente', 'de le revoir.', 'Devant le p, on écrit m au lieu de n : impatiente, comme important.'),
    B('u4-myt-206', 2, T, 'Écho est une', 'ny…phe', 'nymphe', 'qui répète tout ce qu\'elle entend.', 'Devant le p de « ph », on écrit m au lieu de n : une nymphe. Ici, c\'est le y qui fait le son « in ».'),
    B('u4-myt-207', 2, T, 'Le trident est le', 'sy…bole', 'symbole', 'du dieu Poséidon.', 'Devant le b, on écrit m au lieu de n : un symbole, comme sympathique. Ici, « ym » fait le son « in ».'),
    B('u4-myt-208', 2, T, 'Le sabot de Pégase laisse une', 'e…preinte', 'empreinte', 'où jaillit une source.', 'Devant le p, on écrit m au lieu de n : une empreinte. Plus loin, « ein » est devant un t : il garde son n.'),
    B('u4-myt-209', 2, T, 'Ulysse et ses', 'co…pagnons', 'compagnons', 'naviguent vers l\'île d\'Ithaque.', 'Devant le p, on écrit m au lieu de n : un compagnon, comme comprendre.'),
    B('u4-myt-210', 2, T, 'Les dieux grecs se nourrissent d\'', 'a…broisie', 'ambroisie', '.', 'Devant le b, on écrit m au lieu de n : l\'ambroisie, comme une ambulance.'),

    // Palier 3 : saisie
    B('u4-myt-301', 3, T, 'La déesse Hébé aime', 're…plir', 'remplir', 'les coupes des dieux.', 'Devant le p, on écrit m au lieu de n : remplir, comme un rempart.'),
    B('u4-myt-302', 3, T, 'Pégase déploie ses ailes', 'i…menses', 'immenses', 'au-dessus des nuages.', 'Devant le m, on écrit m au lieu de n : immense, comme immortel. Il y a donc deux m.'),
    B('u4-myt-303', 3, T, 'À la course, le héros Achille est presque', 'i…battable', 'imbattable', '.', 'Devant le b, on écrit m au lieu de n : imbattable. Pense à « battre », avec im- devant.'),
    B('u4-myt-304', 3, T, 'Baucis et Philémon sont des gens', 'hu…bles', 'humbles', 'et très généreux.', 'Devant le b, on écrit m au lieu de n : humble. Ici, le u fait le son « un » devant le b.'),
    B('u4-myt-305', 3, T, 'Pénélope est un bel', 'exe…ple', 'exemple', 'de patience.', 'Devant le p, on écrit m au lieu de n : un exemple, comme un temple.'),
    B('u4-myt-306', 3, T, 'Chaque année, la déesse Flore vient', 'e…bellir', 'embellir', 'les prairies de fleurs.', 'Devant le b, on écrit m au lieu de n : embellir, rendre plus beau. Pense au mot « belle ».'),
    B('u4-myt-307', 3, T, 'Au fond de la mer, Poséidon offre aux dieux un banquet', 'so…ptueux', 'somptueux', 'dans son palais de corail.', 'Devant le p, on écrit m au lieu de n : somptueux, comme dans « un temple ». Ce mot veut dire « magnifique ».'),
    B('u4-myt-308', 3, T, 'Rien ne peut', 'e…pêcher', 'empêcher', 'Pégase de voler.', 'Devant le p, on écrit m au lieu de n : empêcher, comme emporter.'),
    B('u4-myt-309', 3, T, 'Grâce à l\'olivier, Athéna', 're…porte', 'remporte', 'le concours contre Poséidon.', 'Devant le p, on écrit m au lieu de n : remporter, comme remplir.'),
    B('u4-myt-310', 3, T, 'Pan est un dieu', 'cha…pêtre', 'champêtre', 'qui protège les bergers.', 'Devant le p, on écrit m au lieu de n : champêtre, comme un champ et la campagne.'),

    // Palier 4 : saisie, exceptions et n devant les autres lettres
    B('u4-myt-401', 4, T, 'Pour la fête des mythes, Léa reçoit un', 'bo…bon', 'bonbon', 'en forme de Pégase.', 'Piège ! Devant le b, « bonbon » garde son n : c\'est une exception, comme « bonbonne ».'),
    B('u4-myt-402', 4, T, 'Le voyage est long ;', 'néa…moins', 'néanmoins', ', Ulysse garde toujours espoir.', 'Piège ! Devant le m, « néanmoins » garde son n : c\'est une exception à mémoriser.'),
    B('u4-myt-403', 4, T, 'Les Grecs aiment', 'i…venter', 'inventer', 'des histoires sur les étoiles.', 'Piège ! Devant le v, on écrit n, pas m : inventer. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-myt-404', 4, T, 'Hermès est malicieux dès sa petite', 'e…fance', 'enfance', '.', 'Piège ! Devant le f, on écrit n : l\'enfance, comme un enfant. Ce sont presque toujours m, b et p qui appellent le m.'),
    B('u4-myt-405', 4, T, 'Pégase est prêt à s\'', 'e…voler', 'envoler', 'vers l\'Olympe.', 'Piège ! Pense à « voler » : devant le v, on écrit n. On met un m devant m, b et p ; ailleurs, presque toujours un n.'),
    B('u4-myt-406', 4, T, 'Grâce à son casque magique, Hadès peut devenir', 'i…visible', 'invisible', '.', 'Piège ! Devant le v de « visible », on écrit n : invisible, comme inventer.'),
    B('u4-myt-407', 4, T, 'Les Muses habitent sur le mont Hélicon, une', 'mo…tagne', 'montagne', 'de Grèce.', 'Piège ! Devant le t, on écrit n : une montagne. Le t ne fait pas fermer les lèvres, alors que m, b et p, si.'),
    B('u4-myt-408', 4, T, 'Silène, le vieux compagnon de Dionysos, a un joyeux', 'embo…point', 'embonpoint', 'et un grand sourire.', 'Piège ! « Embonpoint » vient de « en bon point » : devant le p, il garde son n. Seul le premier « em », devant le b, prend un m.'),
    B('u4-myt-409', 4, T, 'La', 'co…stellation', 'constellation', 'd\'Orion brille dans le ciel d\'hiver.', 'Piège ! Devant le s, on écrit n : constellation, comme dans « construire ». Pas de m ici.'),
    B('u4-myt-410', 4, T, 'Ulysse raconte à ses amis : « Pendant la tempête, nous', 'tî…mes', 'tînmes', 'bon jusqu\'au matin. »', 'Piège ! Au passé simple, « nous tînmes » (du verbe tenir) garde son n devant le m, comme « nous vînmes ». C\'est une exception.')
  ]);
})();
