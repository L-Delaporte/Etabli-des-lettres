/** Thème histoire : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'histoire';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, le féminin réveille la lettre muette
    M('u1-his-101', 1, T, "Au Moyen Âge, le seigneur habite un château", "for…", "fort", ".", "Au féminin, on dit « forte », et on dit aussi « forteresse » : le t s'entend. Le mot « fort » finit donc par un t muet.", ["for", "fors", "fore"]),
    M('u1-his-102', 1, T, "À Versailles, les bordures de buis restent toujours d'un beau", "ver…", "vert", ".", "Au féminin, on dit « verte » : on y entend le t. Au masculin, « vert » garde ce t muet à la fin.", ["ver", "vers", "verre"]),
    M('u1-his-103', 1, T, "Le toit du Panthéon de Rome est percé d'un trou", "ron…", "rond", "qui laisse entrer le soleil.", "Au féminin, on dit « ronde » : le d s'entend. Le mot « rond » s'écrit donc avec un d muet.", ["ront", "ronds", "ron"]),
    M('u1-his-104', 1, T, "Le moine copiste porte un grand livre très", "lour…", "lourd", ".", "Pense à « lourde » ou à « alourdir » : on y entend le d. Le mot « lourd » finit donc par un d muet.", ["lourt", "lour", "lourre"]),
    M('u1-his-105', 1, T, "À Athènes, le Parthénon se dresse tout en", "hau…", "haut", "de l'Acropole.", "Pense à « hauteur » ou à « haute » : le t s'y entend. Le mot « haut » garde donc un t muet.", ["hau", "haud", "hauts"]),
    M('u1-his-106', 1, T, "Autour du feu, les hommes de la préhistoire restent au", "chau…", "chaud", ".", "Au féminin, on dit « chaude » : on y entend le d. Le mot « chaud » s'écrit donc avec un d muet.", ["chaut", "chaux", "chau"]),
    M('u1-his-107', 1, T, "Le maçon est", "conten…", "content", ": la voûte de la cathédrale tient bien.", "Au féminin, on dit « contente » : le t s'entend. Le mot « content » finit donc par un t muet.", ["contens", "contend", "conten"]),
    M('u1-his-108', 1, T, "Louis Pasteur est un", "savan…", "savant", "français très célèbre.", "Au féminin, on dit « savante » : on entend le t. Le mot « savant » garde donc un t muet.", ["savans", "savand", "savan"]),
    M('u1-his-109', 1, T, "Le haïku est un poème japonais très", "cour…", "court", ".", "Au féminin, on dit « courte » : le t s'entend. Le mot « court » finit donc par un t muet.", ["cours", "cour", "courd"]),
    M('u1-his-110', 1, T, "Pour bâtir la cathédrale, les ouvriers creusent un trou", "profon…", "profond", ".", "Au féminin, on dit « profonde », et on dit aussi « profondeur » : le d s'entend. Donc « profond ».", ["profont", "profons", "profon"]),

    // Palier 2 : saisie, un mot de la famille facile à trouver
    M('u1-his-201', 2, T, "Le", "chan…", "chant", "des moines résonne sous les voûtes de l'abbaye.", "Pense au verbe « chanter » ou à « chanteur » : on y entend le t. Le mot « chant » finit par un t muet."),
    M('u1-his-202', 2, T, "Le messager du roi traverse la campagne au", "galo…", "galop", ".", "Pense au verbe « galoper » : on y entend le p. Le mot « galop » finit donc par un p muet."),
    M('u1-his-203', 2, T, "Près du four brûlant, la jeune verrière essuie son", "fron…", "front", ".", "Pense à « frontal » ou à « frontière » : le t s'y entend. Le mot « front » garde donc un t muet."),
    M('u1-his-204', 2, T, "Le", "réci…", "récit", "de la vie de saint Louis a été écrit par son ami Joinville.", "Pense au verbe « réciter » : on y entend le t. Le mot « récit » finit donc par un t muet."),
    M('u1-his-205', 2, T, "Léonard de Vinci a donné à la Joconde un", "regar…", "regard", "plein de mystère.", "Pense au verbe « regarder » : on y entend le d. Le mot « regard » finit donc par un d muet."),
    M('u1-his-206', 2, T, "L'", "ar…", "art", "du vitrail colore la lumière des cathédrales.", "Pense à « artiste » ou à « artisan » : on y entend le t. Le mot « art » finit donc par un t muet."),
    M('u1-his-207', 2, T, "Les marchands vikings tirent leurs bateaux au", "bor…", "bord", "de la plage.", "Pense à « border » ou à « bordure » : le d s'y entend. Le mot « bord » finit donc par un d muet."),
    M('u1-his-208', 2, T, "Sur la place du marché, le vendeur de tissus est rieur et", "bavar…", "bavard", ".", "Au féminin, on dit « bavarde », et on dit aussi « bavarder » : le d s'entend. Donc « bavard »."),
    M('u1-his-209', 2, T, "Le pont du Gard est un aqueduc", "géan…", "géant", "bâti par les Romains.", "Au féminin, on dit « géante » : on y entend le t. Le mot « géant » finit donc par un t muet."),
    M('u1-his-210', 2, T, "Les Gaulois construisent leurs maisons en", "boi…", "bois", "et en torchis.", "Pense à « boisé » ou à « boiserie » : on y entend le s. Le mot « bois » finit donc par un s muet."),

    // Palier 3 : saisie, la famille est moins facile à trouver
    M('u1-his-301', 3, T, "Le dimanche, les paysans du Moyen Âge laissent les champs et prennent un jour de", "repo…", "repos", ".", "Pense au verbe « reposer » : on y entend le s, qui se prononce « z ». Le mot « repos » garde donc un s muet."),
    M('u1-his-302', 3, T, "Pour traverser la rivière, les Gaulois creusent parfois une barque dans un", "tron…", "tronc", "d'arbre.", "Pense à « tronçon », un morceau de tronc : on y entend le c, devenu ç. Le mot « tronc » garde un c muet."),
    M('u1-his-303', 3, T, "À Versailles, les violons du musicien Lully jouent un", "accor…", "accord", "joyeux pour le roi.", "Pense au verbe « accorder » : on y entend le d. Le mot « accord » finit donc par un d muet."),
    M('u1-his-304', 3, T, "Dans l'Orangerie de Versailles, les orangers en caisse sont alignés en", "ran…", "rang", ".", "Pense au verbe « ranger » ou à « une rangée » : on y entend le g. Le mot « rang » finit donc par un g muet."),
    M('u1-his-305', 3, T, "Au marché du bourg, la fermière vend du fromage et du", "lai…", "lait", "frais.", "Pense à « laitier » ou à « laitage » : on y entend le t. Le mot « lait » finit donc par un t muet."),
    M('u1-his-306', 3, T, "Aux foires de Champagne, chaque", "marchan…", "marchand", "installe son étal de draps et d'épices.", "Pense à « marchande » ou à « marchandise » : le d s'y entend. Donc « marchand » finit par un d muet."),
    M('u1-his-307', 3, T, "Après des années de route, Marco Polo arrive enfin au", "bou…", "bout", "de son voyage, en Chine.", "Pense au verbe « aboutir », arriver au bout : on y entend le t. Le mot « bout » finit donc par un t muet."),
    M('u1-his-308', 3, T, "À Murano, près de Venise, les verriers gardent jalousement leur", "secre…", "secret", "de fabrication.", "Au féminin, on dit « secrète » : on entend le t. Le mot « secret » finit donc par un t muet."),
    M('u1-his-309', 3, T, "Dans le village gaulois, chaque maison est coiffée d'un", "toi…", "toit", "de chaume.", "Pense à « toiture », l'ensemble du toit : on y entend le t. Le mot « toit » finit donc par un t muet."),
    M('u1-his-310', 3, T, "Dans sa forge, le maréchal-ferrant cloue un fer neuf sous le", "sabo…", "sabot", "du cheval.", "Pense au « sabotier », qui fabrique des sabots : on y entend le t. Le mot « sabot » garde un t muet."),

    // Palier 4 : saisie, avec des pièges
    M('u1-his-401', 4, T, "Léonard de Vinci était devenu le peintre", "favor…", "favori", "du roi François Ier.", "Piège ! On dit « favorite » au féminin, mais « favori » s'écrit sans t. C'est un mot à mémoriser."),
    M('u1-his-402', 4, T, "Dans la vallée de la Vézère, les hommes de la préhistoire trouvent un", "abr…", "abri", "sous les rochers.", "Piège ! Malgré le verbe « abriter », le mot « abri » s'écrit sans t à la fin : à mémoriser."),
    M('u1-his-403', 4, T, "Pour les Grecs, le vainqueur d'une course à Olympie devient un", "héro…", "héros", "que toute sa cité honore.", "Piège ! Même au singulier, « héros » finit par un s, qu'aucun mot de sa famille ne fait entendre."),
    M('u1-his-404', 4, T, "À l'école de Jules Ferry, les élèves font de la gymnastique pour fortifier leur", "cor…", "corps", ".", "Piège ! « Corporel » donne le p, puis retiens le s : « corps » finit par ps, même au singulier."),
    M('u1-his-405', 4, T, "Après une longue journée d'écriture, le moine copiste repose son", "bra…", "bras", ".", "Piège ! Même au singulier, « bras » finit par un s. Pense au « brassard », qu'on porte autour du bras."),
    M('u1-his-406', 4, T, "Pour le bal costumé, déguisée en comédienne du Capitaine Fracasse, Léa cache son visage sous un", "lou…", "loup", "de velours noir.", "Piège ! Ce masque porte le nom de l'animal, et « louve » ou « louveteau » ne font entendre qu'un v. Le p de « loup » ne s'entend nulle part : à mémoriser."),
    M('u1-his-407', 4, T, "Depuis la création du système métrique, on mesure le", "poi…", "poids", "en grammes et en kilogrammes.", "Piège ! « Poids » finit par ds, sans qu'aucun mot de sa famille ne les fasse entendre : à mémoriser."),
    M('u1-his-408', 4, T, "Venue de Chine, la soie est un tissu", "dou…", "doux", "et brillant.", "Piège ! Au féminin, on dit « douce », mais au masculin, « doux » finit par un x muet."),
    M('u1-his-409', 4, T, "Au pied de la cathédrale, le tailleur de pierre range chaque", "outi…", "outil", "dans sa loge.", "Piège ! On dit « outi », mais on écrit un l muet à la fin. « Outillage » garde ce l : pense à lui pour t'en souvenir."),
    M('u1-his-410', 4, T, "Avant le mètre, on mesurait les longueurs avec la toise et le", "pie…", "pied", ".", "Piège ! « Piéton » fait penser à un t, mais « pied » finit par un d, comme dans « pédestre » ou « pédale »." )
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, ef-, of-, -elle, -ette, -onne
    D('u2-his-101', 1, T, "À l'école de Jules Ferry, les enfants vont", "a…rendre", "apprendre", "à lire et à compter.", "Au début du mot, ap- double souvent le p : apprendre, comme apporter et applaudir.", ["aprendre", "aprandre", "apprandre"]),
    D('u2-his-102', 1, T, "En 1889, la tour Eiffel est une", "nouve…e", "nouvelle", "merveille de fer.", "Pense au masculin « nouvel », comme « un nouvel ami » : au féminin, on double le l, donc « nouvelle ».", ["nouvele", "nouvèle", "nouvellle"]),
    D('u2-his-103', 1, T, "Une", "choue…e", "chouette", "était gravée sur les pièces de monnaie d'Athènes.", "La fin -ette double le t : chouette, comme cachette. On entend « è » devant les deux t.", ["chouete", "chouète", "chouettte"]),
    D('u2-his-104', 1, T, "Avec un gros", "e…ort", "effort", ", les bâtisseurs hissent les pierres de la cathédrale.", "Au début du mot, ef- double le f : effort, comme effacer et effet. Ce e ne prend pas d'accent.", ["éfort", "efort", "effor"]),
    D('u2-his-105', 1, T, "Le roi Louis XIV aime", "o…rir", "offrir", "de grandes fêtes dans ses jardins.", "Au début du mot, of- double le f : offrir. Pense aussi à « une offre » et à « une offrande ».", ["ofrir", "offrire", "hofrir"]),
    D('u2-his-106', 1, T, "En l'an 800, Charlemagne reçoit la", "couro…e", "couronne", "d'empereur.", "La fin -onne double souvent le n : une couronne, comme une lionne ou une personne.", ["courone", "couronn", "courrone"]),
    D('u2-his-107', 1, T, "Molière aime", "a…ompagner", "accompagner", "ses comédies de musique et de danse.", "Au début du mot, ac- double souvent le c : accompagner, comme accrocher et acclamer.", ["acompagner", "accompanier", "akompagner"]),
    D('u2-his-108', 1, T, "La Cité interdite, le palais des empereurs de Chine, est très", "be…e", "belle", ".", "Pense au masculin « bel », comme « un bel arbre » : au féminin, on double le l, donc « belle ».", ["bele", "bèle", "bel"]),
    D('u2-his-109', 1, T, "Le seigneur range ses trésors dans une", "cache…e", "cachette", "du donjon.", "La fin -ette double le t : une cachette, comme une chouette. On entend « è » devant les deux t.", ["cachete", "cachète", "cachettte"]),
    D('u2-his-110', 1, T, "À Nîmes, la Maison carrée est entourée de belles", "colo…es", "colonnes", "romaines.", "La fin -onne double souvent le n : des colonnes, comme une couronne. Le l, lui, reste seul.", ["colones", "collonnes", "colonnnes"]),

    // Palier 2 : saisie
    D('u2-his-201', 2, T, "À la cour de Louis XIV, les spectateurs", "a…laudissent", "applaudissent", "les pièces de Molière.", "Au début du mot, ap- double souvent le p : applaudir, comme apprendre et apporter."),
    D('u2-his-202', 2, T, "Au Japon, on aime", "a…ueillir", "accueillir", "ses invités par une cérémonie du thé.", "Au début du mot, ac- double souvent le c : accueillir, comme accompagner et accrocher."),
    D('u2-his-203', 2, T, "Quand le soleil brille, les vitraux de Chartres font un", "e…et", "effet", "magnifique.", "Au début du mot, ef- double le f : un effet, comme un effort. Ce e ne prend pas d'accent."),
    D('u2-his-204', 2, T, "Au Japon, on dépose une", "o…rande", "offrande", "de riz devant le petit sanctuaire.", "Au début du mot, of- double le f : une offrande, comme offrir. C'est un cadeau que l'on offre."),
    D('u2-his-205', 2, T, "En frappant deux pierres, l'homme de la préhistoire fait jaillir une", "étince…e", "étincelle", ".", "La fin -elle double le l : une étincelle, comme belle et nouvelle. On entend « è » devant les deux l."),
    D('u2-his-206', 2, T, "Au château, le troubadour amuse les invités avec une", "devine…e", "devinette", ".", "La fin -ette double le t : une devinette, comme une cachette. On entend « è » devant les deux t."),
    D('u2-his-207', 2, T, "Dans la ménagerie du roi, les visiteurs admirent une", "lio…e", "lionne", "venue de loin.", "Pense au masculin « lion » : au féminin, on double le n, comme « bon → bonne ». Donc « lionne »."),
    D('u2-his-208', 2, T, "Chaque printemps, l'", "hironde…e", "hirondelle", "revient faire son nid sous le toit de la ferme.", "La fin -elle double le l : une hirondelle, comme une étincelle. On entend « è » devant les deux l."),
    D('u2-his-209', 2, T, "De marchand en marchand, la route de la soie finit par", "a…orter", "apporter", "les étoffes de Chine jusqu'en Europe.", "Au début du mot, ap- double souvent le p : apporter, comme applaudir. Pense aussi à « porter »."),
    D('u2-his-210', 2, T, "En 1903, la foule vient", "a…lamer", "acclamer", "les coureurs du premier Tour de France.", "Au début du mot, ac- double souvent le c : acclamer, comme accueillir et accompagner."),

    // Palier 3 : saisie
    D('u2-his-301', 3, T, "Notre-Dame de Paris a deux tours : chacune est la", "jume…e", "jumelle", "de l'autre.", "Au masculin, on dit « jumeau » ; au féminin, c'est « jumelle », avec deux l, comme « belle »."),
    D('u2-his-302', 3, T, "Sur la place du village, le joueur de vielle reprend sa", "ritourne…e", "ritournelle", "pour faire danser tout le monde.", "La fin -elle double le l : une ritournelle, un petit air qui revient sans cesse, comme une hirondelle."),
    D('u2-his-303', 3, T, "Sainte Geneviève est la", "patro…e", "patronne", "de la ville de Paris.", "Pense au masculin « patron » : au féminin, on double le n, comme « lion → lionne ». Donc « patronne »."),
    D('u2-his-304', 3, T, "Dans l'abbaye, la cloche sonne pour", "a…eler", "appeler", "les moines à la prière.", "Au début du mot, ap- double le p : appeler. Mais attention, à l'infinitif, il n'y a qu'un seul l !"),
    D('u2-his-305', 3, T, "En 1669, Louis XIV", "a…epte", "accepte", "enfin que Molière joue Le Tartuffe en public.", "Au début du mot, ac- double souvent le c : accepter. Ici, les deux c ne se disent pas pareil : « k-s »."),
    D('u2-his-306', 3, T, "Le système métrique, où tout se compte par dix, est très", "e…icace", "efficace", ".", "Au début du mot, ef- double le f : efficace, comme effet et effort. Ce e ne prend pas d'accent."),
    D('u2-his-307', 3, T, "Dans les années 1920, Suzanne Lenglen est une", "champio…e", "championne", "de tennis admirée dans le monde entier.", "Pense au masculin « champion » : au féminin, on double le n, comme « patron → patronne »."),
    D('u2-his-308', 3, T, "Depuis l'Antiquité, Rome est surnommée la Ville", "éterne…e", "éternelle", ".", "Pense au masculin « éternel » : au féminin, on double le l, comme « bel → belle ». Donc « éternelle »."),
    D('u2-his-309', 3, T, "De très loin, on reconnaît la", "silhoue…e", "silhouette", "du Mont-Saint-Michel.", "La fin -ette double le t : une silhouette, comme une chouette. On entend « è » devant les deux t."),
    D('u2-his-310', 3, T, "En 1783, les habitants", "a…ourent", "accourent", "pour voir s'envoler la montgolfière.", "Au début du mot, ac- double le c : accourir. Mais un seul r, car on « court » vers quelque chose."),

    // Palier 4 : saisie, exceptions et familles qui ne doublent pas pareil
    D('u2-his-401', 4, T, "Du sommet de la tour Eiffel, on peut", "a…ercevoir", "apercevoir", "tout Paris.", "Piège ! « Apercevoir » commence par ap- mais ne prend qu'un seul p. C'est une exception à mémoriser."),
    D('u2-his-402', 4, T, "Selon la tradition, saint Louis écoute chacun avec patience pour", "a…aiser", "apaiser", "les disputes.", "Piège ! « Apaiser » ne prend qu'un seul p. Pense à « la paix », qu'on retrouve dedans."),
    D('u2-his-403', 4, T, "Au XIXe siècle, les jeunes peintres apprennent leur art dans une", "a…adémie", "académie", "de dessin.", "Piège ! « Académie » commence par ac-, mais ne prend qu'un seul c. C'est une exception à mémoriser."),
    D('u2-his-404', 4, T, "En 1889, Paris organise une grande exposition en l'", "ho…eur", "honneur", "du centenaire de la Révolution.", "Le mot « honneur » prend deux n. Attention : sa famille ne double pas toujours, comme « honorer »."),
    D('u2-his-405', 4, T, "Les Grecs organisent les Jeux olympiques pour", "ho…orer", "honorer", "le dieu Zeus.", "Piège ! « Honneur » a deux n, mais « honorer » n'en a qu'un. Une même famille ne double pas toujours."),
    D('u2-his-406', 4, T, "Le bourdon Emmanuel, la grosse cloche de Notre-Dame, a une voix grave et", "so…ore", "sonore", ".", "Piège ! On écrit « sonner » avec deux n, mais « sonore » n'en a qu'un, comme « le son »."),
    D('u2-his-407', 4, T, "Le jeune écuyer reste", "fid…", "fidèle", "à son seigneur.", "Piège ! On entend « èle », mais « fidèle » prend un accent grave et un seul l, comme « modèle »."),
    D('u2-his-408', 4, T, "En 1846, l'astronome français Le Verrier découvre par le calcul la", "plan…", "planète", "Neptune.", "Piège ! On entend « ète », mais « planète » prend un accent grave et un seul t, comme « comète »."),
    D('u2-his-409', 4, T, "Dans le salon d'Apollon, à Versailles, Louis XIV avait un", "trô…e", "trône", "en argent.", "Piège ! « Couronne » prend deux n, mais « trône » n'en prend qu'un, avec un accent circonflexe sur le o."),
    D('u2-his-410', 4, T, "Sur la place du marché, un", "a…robate", "acrobate", "fait des sauts pour amuser la foule.", "Piège ! Malgré « accrocher », « acrobate » ne prend qu'un seul c. C'est un mot à mémoriser.")
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é, è, ê
    A('u3-his-101', 1, T, "Pour les Romains, Minerve est la", "d…esse", "déesse", "de la sagesse.", "Coupe en syllabes : dé-es-se. Le premier e finit la syllabe et se dit « é » : il prend un accent aigu.", ["deesse", "dèesse", "dêesse"]),
    A('u3-his-102', 1, T, "Le château de Chenonceau enjambe une", "rivi…re", "rivière", ", le Cher.", "Coupe : ri-viè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « père ».", ["riviére", "riviere", "riviêre"]),
    A('u3-his-103', 1, T, "Le 14 juillet est la", "f…te", "fête", "nationale de la France.", "L'accent circonflexe remplace un ancien s, qu'on retrouve dans « festival » et « festivités ».", ["fète", "fete", "féte"]),
    A('u3-his-104', 1, T, "Jules Ferry rend l'", "…cole", "école", "gratuite pour tous les enfants.", "Coupe : é-co-le. Le e finit la syllabe et se dit « é » : il prend un accent aigu.", ["ecole", "ècole", "êcole"]),
    A('u3-his-105', 1, T, "Blanche de Castille est la", "m…re", "mère", "de saint Louis.", "Coupe : mè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « rivière ».", ["mére", "mere", "mêre"]),
    A('u3-his-106', 1, T, "Robin des Bois et ses compagnons vivent dans la", "for…t", "forêt", "de Sherwood.", "L'accent circonflexe remplace un ancien s, qu'on retrouve dans « forestier », celui qui garde la forêt.", ["forèt", "foret", "forét"]),
    A('u3-his-107', 1, T, "Au village gaulois, la", "ch…vre", "chèvre", "donne du lait pour le fromage.", "Coupe : chè-vre. Devant la syllabe « vre » au e muet, on écrit è, comme dans « lièvre ».", ["chévre", "chevre", "chêvre"]),
    A('u3-his-108', 1, T, "La statue de la Liberté porte une couronne sur la", "t…te", "tête", ".", "L'accent circonflexe remplace un ancien s : en ancien français, on écrivait « teste ».", ["tète", "tete", "téte"]),
    A('u3-his-109', 1, T, "Les Mayas observent les", "…toiles", "étoiles", "pour régler leur calendrier.", "Coupe : é-toi-les. Le e finit la syllabe et se dit « é » : il prend un accent aigu.", ["etoiles", "ètoiles", "êtoiles"]),
    A('u3-his-110', 1, T, "Pierre Curie est le", "p…re", "père", "d'Irène, elle aussi savante.", "Coupe : pè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « mère ».", ["pére", "pere", "pêre"]),

    // Palier 2 : saisie
    A('u3-his-201', 2, T, "Les Gaulois font partie des lointains", "anc…tres", "ancêtres", "des Français.", "L'accent circonflexe remplace un ancien s, qu'on retrouve dans « ancestral », qui vient des ancêtres."),
    A('u3-his-202', 2, T, "Au Moyen Âge, chaque", "m…tier", "métier", "a sa corporation, avec ses maîtres et ses apprentis.", "Coupe : mé-tier. Le e finit la syllabe et se dit « é » : il prend un accent aigu."),
    A('u3-his-203', 2, T, "L'Encyclopédie de Diderot et d'Alembert est un vrai", "tr…sor", "trésor", "de savoir.", "Coupe : tré-sor. Le e finit la syllabe et se dit « é » : il prend un accent aigu."),
    A('u3-his-204', 2, T, "Les", "premi…res", "premières", "photographies sont l'œuvre du Français Niépce.", "Coupe : pre-miè-res. Devant la syllabe « re » au e muet, on écrit è, comme dans « rivière »."),
    A('u3-his-205', 2, T, "Voler dans le ciel était un vieux", "r…ve", "rêve", "que les frères Montgolfier ont réalisé.", "C'est un mot à mémoriser : le e de « rêve » porte un accent circonflexe, comme celui de « fête »."),
    A('u3-his-206', 2, T, "Le Concorde traverse l'océan Atlantique comme un", "…clair", "éclair", ".", "Coupe : é-clair. Le e finit la syllabe et se dit « é » : il prend un accent aigu."),
    A('u3-his-207', 2, T, "Les Grecs inventent le", "th…âtre", "théâtre", "il y a plus de deux mille cinq cents ans.", "Coupe : thé-â-tre. Le e finit la syllabe et se dit « é » : il prend un accent aigu."),
    A('u3-his-208', 2, T, "Au port, chaque", "p…cheur", "pêcheur", "vend ses poissons sur le quai.", "C'est un mot à mémoriser : comme « la pêche », « pêcheur » porte un accent circonflexe sur le e."),
    A('u3-his-209', 2, T, "Selon la tradition, saint Louis rend la justice sous un", "ch…ne", "chêne", "à Vincennes.", "C'est un mot à mémoriser : le e de « chêne » porte un accent circonflexe, comme dans « forêt »."),
    A('u3-his-210', 2, T, "En Italie, le peintre Raphaël a été l'", "él…ve", "élève", "du Pérugin.", "Coupe : é-lè-ve. Devant la syllabe « ve » au e muet, on écrit è. Le premier e, lui, prend un accent aigu."),

    // Palier 3 : saisie
    A('u3-his-301', 3, T, "Sur les parois des grottes, les hommes de la préhistoire peignent des", "b…tes", "bêtes", "sauvages.", "L'accent circonflexe remplace un ancien s, qu'on retrouve dans « bestiole » et « bestiaire »."),
    A('u3-his-302', 3, T, "La Grande Muraille de Chine suit la", "cr…te", "crête", "des montagnes.", "C'est un mot à mémoriser : comme « fête », « crête » porte un accent circonflexe sur le e."),
    A('u3-his-303', 3, T, "Pour son Encyclopédie, Diderot mène une", "enqu…te", "enquête", "dans les ateliers des artisans.", "C'est un mot à mémoriser : comme « fête » et « quête », « enquête » porte un accent circonflexe sur le e."),
    A('u3-his-304', 3, T, "Au XIXe siècle, le", "man…ge", "manège", "de chevaux de bois fait la joie des fêtes foraines.", "Coupe : ma-nè-ge. Devant la syllabe « ge » au e muet, on écrit è, comme dans « piège »."),
    A('u3-his-305', 3, T, "Le Mahabharata est un immense", "po…me", "poème", "de l'Inde ancienne.", "Coupe : po-è-me. Devant la syllabe « me » au e muet, on écrit è, comme dans « problème »."),
    A('u3-his-306', 3, T, "Grâce à une chanson, le pont d'Avignon est devenu", "cél…bre", "célèbre", ".", "Coupe : cé-lè-bre. Devant la syllabe « bre » au e muet, on écrit è ; le premier e, qui finit « cé », prend é."),
    A('u3-his-307', 3, T, "À Versailles, le décor des grandes fêtes est", "éph…mère", "éphémère", ": on le démonte dès le lendemain.", "Coupe : é-phé-mè-re. Le e de « phé » finit la syllabe et se dit « é » : accent aigu. « Éphémère » veut dire « qui ne dure pas »."),
    A('u3-his-308', 3, T, "Au Moyen Âge, on joue devant les cathédrales un", "myst…re", "mystère", ", une pièce au sujet religieux.", "Coupe : mys-tè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « mère »."),
    A('u3-his-309', 3, T, "Les braies, un pantalon large, sont un", "v…tement", "vêtement", "typique des Gaulois.", "L'accent circonflexe remplace un ancien s, qu'on retrouve dans « veste » et « vestiaire »."),
    A('u3-his-310', 3, T, "Pour sculpter Notre-Dame, les tailleurs de pierre travaillent avec un soin", "extr…me", "extrême", ".", "C'est un mot à mémoriser : le e de « extrême » porte un accent circonflexe, comme dans « suprême »."),

    // Palier 4 : saisie, avec des pièges (pas d'accent devant deux consonnes)
    A('u3-his-401', 4, T, "Les potiers gaulois façonnent des vases en", "t…rre", "terre", "cuite.", "Piège ! Le e est suivi de deux r, comme dans « verre » : il ne prend pas d'accent."),
    A('u3-his-402', 4, T, "Le Colosse de Rhodes était une", "m…rveille", "merveille", "du monde antique.", "Piège ! Coupe : mer-veil-le. Le r se prononce dans la syllabe du e : pas d'accent."),
    A('u3-his-403', 4, T, "Le druide gaulois connaît chaque", "h…rbe", "herbe", "qui soigne.", "Piège ! Coupe : her-be. Le r se prononce dans la même syllabe que le e : pas d'accent."),
    A('u3-his-404', 4, T, "Dans son jardin de Provence, le savant Jean-Henri Fabre observe chaque", "ins…cte", "insecte", ".", "Piège ! Coupe : in-sec-te. Le c se prononce dans la syllabe du e : pas d'accent."),
    A('u3-his-405', 4, T, "Pour la fête du village, le seigneur offre un grand", "f…stin", "festin", ".", "Piège ! Coupe : fes-tin. Le s se prononce dans la syllabe du e : pas d'accent, même si « fête » en a un."),
    A('u3-his-406', 4, T, "Chez les Incas, un", "m…ssager", "messager", "court porter les nouvelles de relais en relais.", "Piège ! On entend « è », mais le e est suivi de deux s : pas d'accent, comme dans « message »."),
    A('u3-his-407', 4, T, "Pendant l'", "hiv…r", "hiver", ", les paysans du Moyen Âge réparent leurs outils.", "Piège ! Coupe : hi-ver. Le r final se prononce dans la syllabe du e : pas d'accent."),
    A('u3-his-408', 4, T, "Sur une paroi de Lascaux, on admire un", "c…rf", "cerf", "aux grands bois.", "Piège ! Le r se prononce dans la même syllabe que le e, et le f est souvent muet : pas d'accent."),
    A('u3-his-409', 4, T, "Quelques années", "apr…s", "après", "1789, la France adopte le mètre.", "Attention ! Ici, le e est à la fin du mot, devant un s muet, et se dit « è » : on écrit è, comme dans « très »."),
    A('u3-his-410', 4, T, "Sur le chantier de la cathédrale, le maître d'œuvre est le", "ch…f", "chef", "de tous les ouvriers.", "Piège ! Le f se prononce dans la même syllabe que le e : « chef » s'écrit sans accent.")
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant m, b, p
    B('u4-his-101', 1, T, "Monsieur Jourdain aime beaucoup le son de la", "tro…pette", "trompette", "marine.", "Devant le p, on écrit m au lieu de n : une trompette, comme un temple.", ["tronpette", "trompete", "tranpette"]),
    B('u4-his-102', 1, T, "Au Moyen Âge, le paysan laboure son", "cha…p", "champ", "avec un bœuf.", "Devant le p, on écrit m au lieu de n : un champ. Le p final ne se dit pas, mais il est bien là !", ["chanp", "champe", "chanps"]),
    B('u4-his-103', 1, T, "Les bâtisseurs de cathédrales travaillent", "ense…ble", "ensemble", "pendant des années.", "Devant le b, on écrit m au lieu de n : ensemble. Le premier « en » est devant un s : il garde son n.", ["ensenble", "ansemble", "ensembe"]),
    B('u4-his-104', 1, T, "À Delphes, en Grèce, le", "te…ple", "temple", "d'Apollon accueillait les visiteurs.", "Devant le p, on écrit m au lieu de n : un temple, comme une trompette.", ["tenple", "tample", "tanple"]),
    B('u4-his-105', 1, T, "Le maître va", "e…mener", "emmener", "ses élèves visiter la tour Eiffel.", "Devant le m, on écrit m au lieu de n : emmener, comme emmêler. Il y a donc deux m.", ["enmener", "émener", "emener"]),
    B('u4-his-106', 1, T, "Les châteaux de la Loire se dressent au milieu de la", "ca…pagne", "campagne", ".", "Devant le p, on écrit m au lieu de n : la campagne, comme un champ.", ["canpagne", "cempagne", "campane"]),
    B('u4-his-107', 1, T, "L'invention de l'imprimerie est un moment", "i…portant", "important", "de l'histoire.", "Devant le p, on écrit m au lieu de n : important, comme impossible.", ["inportant", "immportant", "importan"]),
    B('u4-his-108', 1, T, "À Versailles, la", "cha…bre", "chambre", "du roi donne sur la cour de Marbre.", "Devant le b, on écrit m au lieu de n : une chambre, comme une jambe.", ["chanbre", "chembre", "chambbre"]),
    B('u4-his-109', 1, T, "Les Vikings aiment", "e…barquer", "embarquer", "pour explorer de nouvelles côtes.", "Devant le b, on écrit m au lieu de n : embarquer, comme emporter.", ["enbarquer", "anbarquer", "ambarquer"]),
    B('u4-his-110', 1, T, "Au marché gaulois, le potier est très", "sy…pathique", "sympathique", ".", "Devant le p, on écrit m au lieu de n : sympathique. Ici, c'est le y qui fait le son « in ».", ["synpathique", "sinpathique", "simpathique"]),

    // Palier 2 : saisie
    B('u4-his-201', 2, T, "Les membres de l'Académie française sont surnommés les", "i…mortels", "immortels", ".", "Devant le m, on écrit m au lieu de n : immortel, comme immense. Il y a donc deux m."),
    B('u4-his-202', 2, T, "Au", "printe…ps", "printemps", ", les Japonais pique-niquent sous les cerisiers en fleurs.", "Devant le p, on écrit m au lieu de n : printemps. Le p et le s ne se disent pas, mais ils sont là !"),
    B('u4-his-203', 2, T, "Grâce à l'alphabet de Louis Braille, les aveugles peuvent lire et", "co…prendre", "comprendre", "les livres.", "Devant le p, on écrit m au lieu de n : comprendre, comme compter."),
    B('u4-his-204', 2, T, "Le jour de la fête, les villageois s'", "e…brassent", "embrassent", "sur la place.", "Devant le b, on écrit m au lieu de n : embrasser, comme embarquer. On serre quelqu'un dans ses bras."),
    B('u4-his-205', 2, T, "La foule est", "i…patiente", "impatiente", "de voir le cinéma des frères Lumière.", "Devant le p, on écrit m au lieu de n : impatiente, comme important."),
    B('u4-his-206', 2, T, "Claude Monet peint les", "ny…phéas", "nymphéas", "de son jardin de Giverny.", "Devant le p de « ph », on écrit m au lieu de n : des nymphéas. Ici, c'est le y qui fait le son « in »."),
    B('u4-his-207', 2, T, "Le coq est un", "sy…bole", "symbole", "de la France.", "Devant le b, on écrit m au lieu de n : un symbole, comme sympathique. Le y fait le son « in »."),
    B('u4-his-208', 2, T, "Les hommes de la préhistoire laissent l'", "e…preinte", "empreinte", "de leurs mains sur les parois des grottes.", "Devant le p, on écrit m au lieu de n : une empreinte. Plus loin, « ein » est devant un t : il garde son n."),
    B('u4-his-209', 2, T, "Les", "co…pagnons", "compagnons", "du tour de France vont de ville en ville pour apprendre leur métier.", "Devant le p, on écrit m au lieu de n : un compagnon, comme comprendre."),
    B('u4-his-210', 2, T, "En 1686, Louis XIV reçoit à Versailles l'", "a…bassadeur", "ambassadeur", "du roi de Siam.", "Devant le b, on écrit m au lieu de n : un ambassadeur, comme une ambulance."),

    // Palier 3 : saisie
    B('u4-his-301', 3, T, "Les moines aiment", "re…plir", "remplir", "leur bibliothèque de beaux manuscrits.", "Devant le p, on écrit m au lieu de n : remplir, comme un rempart."),
    B('u4-his-302', 3, T, "Les vitraux de la cathédrale de Chartres sont", "i…menses", "immenses", "et lumineux.", "Devant le m, on écrit m au lieu de n : immense, comme immortel. Il y a donc deux m."),
    B('u4-his-303', 3, T, "Aux Jeux olympiques, le lutteur grec Milon de Crotone était presque", "i…battable", "imbattable", ".", "Devant le b, on écrit m au lieu de n : imbattable. Pense à « battre », avec im- devant."),
    B('u4-his-304', 3, T, "Les moines de Cîteaux choisissent une vie", "hu…ble", "humble", "et simple.", "Devant le b, on écrit m au lieu de n : humble. Ici, le u fait le son « un » devant le b."),
    B('u4-his-305', 3, T, "Le château de Chambord est un bel", "exe…ple", "exemple", "de l'art de la Renaissance.", "Devant le p, on écrit m au lieu de n : un exemple, comme un temple."),
    B('u4-his-306', 3, T, "Le jardinier Le Nôtre cherche toujours à", "e…bellir", "embellir", "les jardins du roi.", "Devant le b, on écrit m au lieu de n : embellir, rendre plus beau. Pense au mot « belle »."),
    B('u4-his-307', 3, T, "À Versailles, Louis XIV donne des fêtes et des bals", "so…ptueux", "somptueux", ".", "Devant le p, on écrit m au lieu de n : somptueux, comme un temple. Ce mot veut dire « magnifique »."),
    B('u4-his-308', 3, T, "Même la pluie ne peut", "e…pêcher", "empêcher", "les coureurs du Tour de France de rouler.", "Devant le p, on écrit m au lieu de n : empêcher, comme emporter."),
    B('u4-his-309', 3, T, "Aux Jeux olympiques de Paris, en 1924, le nageur américain Johnny Weissmuller", "re…porte", "remporte", "trois médailles d'or.", "Devant le p, on écrit m au lieu de n : remporter, comme remplir."),
    B('u4-his-310', 3, T, "À Versailles, Marie-Antoinette fait bâtir un hameau", "cha…pêtre", "champêtre", "avec une ferme et un moulin.", "Devant le p, on écrit m au lieu de n : champêtre, comme un champ et la campagne."),

    // Palier 4 : saisie, exceptions et n devant les autres lettres
    B('u4-his-401', 4, T, "Au XIXe siècle, les enfants achètent parfois un", "bo…bon", "bonbon", "chez l'épicier du village.", "Piège ! Devant le b, « bonbon » garde son n : c'est une exception, comme « bonbonne »."),
    B('u4-his-402', 4, T, "En 1909, le vol de Blériot ne dure qu'une demi-heure environ ;", "néa…moins", "néanmoins", ", il traverse toute la Manche.", "Piège ! Devant le m, « néanmoins » garde son n : c'est une exception à mémoriser."),
    B('u4-his-403', 4, T, "Les frères Lumière vont", "i…venter", "inventer", "le cinématographe.", "Piège ! Devant le v, on écrit n, pas m : inventer. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n."),
    B('u4-his-404', 4, T, "Dès son", "e…fance", "enfance", ", Mozart joue à Versailles devant la cour du roi Louis XV.", "Piège ! Devant le f, on écrit n : l'enfance, comme un enfant. Ce sont presque toujours m, b et p qui appellent le m."),
    B('u4-his-405', 4, T, "En 1783, la montgolfière va s'", "e…voler", "envoler", "au-dessus d'Annonay.", "Piège ! Pense à « voler » : devant le v, on écrit n. On met un m devant m, b et p ; ailleurs, presque toujours un n."),
    B('u4-his-406', 4, T, "Marie Curie étudie un rayonnement", "i…visible", "invisible", ": la radioactivité.", "Piège ! Devant le v de « visible », on écrit n : invisible, comme inventer."),
    B('u4-his-407', 4, T, "Le Machu Picchu, la cité des Incas, est perché sur une", "mo…tagne", "montagne", "des Andes.", "Piège ! Devant le t, on écrit n : une montagne. Le t ne fait pas fermer les lèvres, alors que m, b et p, si."),
    B('u4-his-408', 4, T, "Fier de son joyeux", "embo…point", "embonpoint", ", le cuisinier du château goûte chaque sauce.", "Piège ! « Embonpoint » vient de « en bon point » : devant le p, il garde son n. Seul le premier « em », devant le b, prend un m."),
    B('u4-his-409', 4, T, "L'astronome grec Ptolémée a décrit quarante-huit", "co…stellations", "constellations", ".", "Piège ! Devant le s, on écrit n : constellation, comme dans « construire ». Pas de m ici."),
    B('u4-his-410', 4, T, "Le vieux compagnon raconte : « Pour finir la charpente à temps, nous", "tî…mes", "tînmes", "bon jusqu'au soir. »", "Piège ! Au passé simple, « nous tînmes » (du verbe tenir) garde son n devant le m, comme « nous vînmes ». C'est une exception.")
  ]);
})();
