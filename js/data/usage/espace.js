/** Thème espace : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'espace';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, le féminin ou un mot de la famille réveille la lettre muette
    M('u1-esp-101', 1, T, 'Le', 'gran…', 'grand', 'télescope de l\'observatoire capte la lumière des étoiles.', 'Au féminin, on dit « grande » : le d s\'entend. Le mot « grand » garde donc un d muet à la fin.', ['grant', 'grans', 'gran']),
    M('u1-esp-102', 1, T, 'Dans l\'espace, loin du Soleil, il fait très', 'froi…', 'froid', '.', 'Au féminin, on dit « froide » : on y entend le d. Donc « froid » s\'écrit avec un d muet à la fin.', ['froit', 'frois', 'froi']),
    M('u1-esp-103', 1, T, 'La fusée monte de plus en plus', 'hau…', 'haut', 'dans le ciel bleu.', 'Pense à « hauteur » : on y entend le t. Le mot « haut » finit donc par un t muet.', ['hau', 'haus', 'haud']),
    M('u1-esp-104', 1, T, 'Dans le ciel, Mars ressemble à un', 'peti…', 'petit', 'caillou rouge.', 'Au féminin, on dit « petite » : le t s\'entend. Au masculin, « petit » garde ce t muet.', ['petis', 'petid', 'peti']),
    M('u1-esp-105', 1, T, 'Pour aller sur Mars, les astronautes feront un très', 'lon…', 'long', 'voyage.', 'Au féminin, on dit « longue » : on entend le g. Le mot « long » finit donc par un g muet.', ['lont', 'lons', 'lon']),
    M('u1-esp-106', 1, T, 'L\'astronaute regarde la Terre par le hublot', 'ron…', 'rond', 'de la station spatiale.', 'Au féminin, on dit « ronde » : le d s\'entend. Donc « rond » s\'écrit avec un d muet à la fin.', ['ront', 'rons', 'ron']),
    M('u1-esp-107', 1, T, 'Au décollage, la fusée fait un', 'brui…', 'bruit', 'énorme.', 'Pense à « bruiter » ou à « bruitage » : on y entend le t. Le mot « bruit » finit donc par un t muet.', ['bruis', 'bruie', 'brui']),
    M('u1-esp-108', 1, T, 'Jupiter est un très', 'gro…', 'gros', 'astre.', 'Au féminin, on dit « grosse » : on entend le s. Le mot « gros » garde donc un s muet à la fin.', ['grot', 'grop', 'gro']),
    M('u1-esp-109', 1, T, 'Sur la Lune, le sol est couvert d\'un sable', 'gri…', 'gris', 'et très fin.', 'Au féminin, on dit « grise » : on entend le s, qui chante « z ». « Gris » garde donc un s muet.', ['grit', 'grix', 'gri']),
    M('u1-esp-110', 1, T, 'Pour sortir de la station, l\'astronaute enfile un scaphandre', 'blan…', 'blanc', '.', 'Au féminin, on dit « blanche » : le c devient « ch ». Le mot « blanc » finit donc par un c muet.', ['blant', 'blanq', 'blan']),

    // Palier 2 : saisie, mots de la famille faciles à trouver
    M('u1-esp-201', 2, T, 'Le', 'ven…', 'vent', 'solaire souffle des particules jusqu\'à la Terre.', 'Pense à « venteux » ou au verbe « venter » : on y entend le t. Le mot « vent » finit donc par un t muet.'),
    M('u1-esp-202', 2, T, 'Au', 'débu…', 'début', 'du voyage, la Terre paraît encore très proche.', 'Pense au verbe « débuter » : on y entend le t. Le mot « début » finit donc par un t muet.'),
    M('u1-esp-203', 2, T, 'Une étoile brille comme un', 'poin…', 'point', 'lumineux dans le ciel noir.', 'Pense à « pointu » ou au verbe « pointer » : le t s\'y entend. Le mot « point » garde donc un t muet.'),
    M('u1-esp-204', 2, T, 'Sur la Lune, chaque', 'sau…', 'saut', 'de l\'astronaute dure longtemps.', 'Pense au verbe « sauter » : on y entend le t. Le mot « saut » finit donc par un t muet.'),
    M('u1-esp-205', 2, T, 'L\'astronaute fait un', 'bon…', 'bond', 'léger dans la poussière lunaire.', 'Pense au verbe « bondir » : on y entend le d. Le mot « bond » finit donc par un d muet.'),
    M('u1-esp-206', 2, T, 'Sur Terre, le casque de l\'astronaute est très', 'lour…', 'lourd', '.', 'Au féminin, on dit « lourde » : le d s\'entend. Le mot « lourd » garde donc un d muet à la fin.'),
    M('u1-esp-207', 2, T, 'Ce soir, l\'', 'écla…', 'éclat', 'de Vénus attire tous les regards.', 'Pense à « éclater » ou à « éclatant » : on y entend le t. Le mot « éclat » finit donc par un t muet.'),
    M('u1-esp-208', 2, T, 'La surface de Vénus est plus', 'chau…', 'chaud', 'qu\'un four de cuisine.', 'Au féminin, on dit « chaude » : on entend le d. Le mot « chaud » s\'écrit donc avec un d muet.'),
    M('u1-esp-209', 2, T, 'Le télescope spatial observe l\'espace', 'profon…', 'profond', ', très loin de nous.', 'Au féminin, on dit « profonde » : le d s\'entend. Le mot « profond » finit donc par un d muet.'),
    M('u1-esp-210', 2, T, 'Hier soir, nous avons observé les comètes jusqu\'à très', 'tar…', 'tard', '.', 'Pense au verbe « tarder » ou à « en retard » : on y entend le d. Le mot « tard » finit donc par un d muet.'),

    // Palier 3 : saisie, la famille est un peu moins évidente
    M('u1-esp-301', 3, T, 'Plusieurs astronautes vivent à', 'bor…', 'bord', 'de la station spatiale.', 'Pense à « border » ou à « bordure » : on y entend le d. Le mot « bord » finit donc par un d muet.'),
    M('u1-esp-302', 3, T, 'L\'astronaute fait le', 'réci…', 'récit', 'de son voyage aux élèves.', 'Pense au verbe « réciter » : le t s\'entend. Le mot « récit » garde donc un t muet à la fin.'),
    M('u1-esp-303', 3, T, 'Au planétarium, nous sommes assis au premier', 'ran…', 'rang', 'sous la coupole.', 'Pense à « ranger » et à « une rangée » : on y entend le g. Le mot « rang » finit donc par un g muet.'),
    M('u1-esp-304', 3, T, 'Le', 'regar…', 'regard', 'de l\'enfant suit la fusée jusqu\'aux nuages.', 'Pense au verbe « regarder » : on y entend le d. Le mot « regard » s\'écrit donc avec un d muet.'),
    M('u1-esp-305', 3, T, 'Le', 'clima…', 'climat', 'de Mars est sec et glacé.', 'Pense à « climatique » : on y entend le t. Le mot « climat » finit donc par un t muet.'),
    M('u1-esp-306', 3, T, 'Le compte à rebours annonce le', 'dépar…', 'départ', 'de la fusée.', 'Pense au verbe « partir », de la même famille : on y entend le t. « Départ » finit donc par un t muet.'),
    M('u1-esp-307', 3, T, 'Les savants veulent percer le', 'secre…', 'secret', 'des trous noirs.', 'Au féminin, on dit « secrète » : le t s\'entend. Le mot « secret » garde donc un t muet à la fin.'),
    M('u1-esp-308', 3, T, 'Avant le décollage, le réservoir de la fusée est', 'comple…', 'complet', '.', 'Au féminin, on dit « complète » : on y entend le t. Le mot « complet » finit donc par un t muet.'),
    M('u1-esp-309', 3, T, 'Dans la station, le', 'li…', 'lit', 'de chaque astronaute est fixé au mur.', 'Pense à « literie », tout ce qui sert au lit : on y entend le t. « Lit » finit donc par un t muet.'),
    M('u1-esp-310', 3, T, 'Après sa sortie dans l\'espace, l\'astronaute prend un peu de', 'repo…', 'repos', '.', 'Pense au verbe « reposer » : on entend le s, qui chante « z ». Le mot « repos » garde donc un s muet.'),

    // Palier 4 : pièges (favori, abri, riz, univers au singulier)
    M('u1-esp-401', 4, T, 'Parmi toutes les planètes, Saturne est mon astre', 'favor…', 'favori', '.', 'Piège ! Le féminin « favorite » a un t, mais « favori » s\'écrit sans t. C\'est un mot à mémoriser.'),
    M('u1-esp-402', 4, T, 'Quand le Soleil s\'agite, les astronautes se mettent à l\'', 'abr…', 'abri', 'dans un module protégé.', 'Piège ! On dit « abriter », avec un t, mais « abri » n\'a pas de lettre muette à la fin. À mémoriser !'),
    M('u1-esp-403', 4, T, 'Le bras de la station attrape la capsule avec un', 'croche…', 'crochet', 'solide.', 'Pense au verbe « crocheter » : on y entend le t. Le mot « crochet » finit donc par un t muet, pas par un s.'),
    M('u1-esp-404', 4, T, 'Dans la station, une lourde caisse semble ne plus avoir aucun', 'poi…', 'poids', '.', 'Piège ! On pense à « peser », mais « poids » s\'écrit avec deux lettres muettes, un d et un s. C\'est un mot à mémoriser.'),
    M('u1-esp-405', 4, T, 'Notre galaxie n\'est qu\'une toute petite partie de l\'', 'univer…', 'univers', '.', 'Pense à « universel » : on y entend le s. Même au singulier, « univers » finit donc par un s muet.'),
    M('u1-esp-406', 4, T, 'L\'étoile Polaire montre toujours la direction du', 'nor…', 'nord', '.', 'Pense à « nordique » : le d s\'entend. Le mot « nord » s\'écrit donc avec un d muet, pas un t.'),
    M('u1-esp-407', 4, T, 'Avec ses dunes rouges, Mars ressemble à un immense', 'déser…', 'désert', '.', 'Pense à « désertique » : on y entend le t. Le mot « désert » finit donc par un t muet, pas par un s.'),
    M('u1-esp-408', 4, T, 'Au repas, les astronautes mangent un sachet de', 'ri…', 'riz', 'aux légumes.', 'Piège ! Pense à « rizière », le champ où pousse le riz : on y entend le z. « Riz » finit par un z muet.'),
    M('u1-esp-409', 4, T, 'En apesanteur, le', 'cor…', 'corps', 'de l\'astronaute grandit de quelques centimètres.', 'Piège ! « Corporel » réveille le p, mais « corps » garde aussi un s muet, même au singulier : deux lettres muettes.'),
    M('u1-esp-410', 4, T, 'Un minuscule', 'débri…', 'débris', 'a laissé une petite fissure sur un hublot de la station.', 'Piège ! Même au singulier, on écrit « un débris » avec un s. Pense à « briser », où le s s\'entend.')
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, ef-, of- et les finales -elle, -ette, -onne
    D('u2-esp-101', 1, T, 'Le vaisseau cargo va', 'a…orter', 'apporter', 'de la nourriture aux astronautes.', 'Au début du mot, ap- double souvent le p : apporter, comme apprendre et applaudir.', ['aporter', 'apportter', 'aporrter']),
    D('u2-esp-102', 1, T, 'Ce soir, une', 'be…e', 'belle', 'étoile filante traverse le ciel.', 'Pense au masculin « bel », comme dans « un bel astre » : au féminin, on double le l, donc « belle ».', ['bele', 'bèle', 'bellle']),
    D('u2-esp-103', 1, T, 'Avec sa', 'lune…e', 'lunette', 'astronomique, Zoé observe les cratères de la Lune.', 'La fin -ette double le t : lunette, comme chouette et cadette. On entend « è » devant les deux t.', ['lunete', 'lunète', 'lunnette']),
    D('u2-esp-104', 1, T, 'Il faut bien', 'a…rocher', 'accrocher', 'chaque outil au mur de la station.', 'Au début du mot, ac- double souvent le c : accrocher, comme accompagner et acclamer.', ['acrocher', 'akrocher', 'acchrocher']),
    D('u2-esp-105', 1, T, 'Le professeur va', 'e…acer', 'effacer', 'le dessin des planètes au tableau.', 'Au début du mot, ef- double le f : effacer, comme effort et effet. Ce e ne prend pas d\'accent.', ['éfacer', 'efacer', 'aifacer']),
    D('u2-esp-106', 1, T, 'Pour mon anniversaire, mes parents vont m\'', 'o…rir', 'offrir', 'un livre sur les comètes.', 'Au début du mot, of- double le f : offrir, comme officiel. Pense aussi à « une offre ».', ['ofrir', 'auffrir', 'hoffrir']),
    D('u2-esp-107', 1, T, 'Le lancement s\'est bien passé : quelle', 'bo…e', 'bonne', 'surprise !', 'Pense au masculin « bon » : au féminin, on double le n, comme « lion → lionne ». Donc « bonne ».', ['bone', 'bônne', 'bonn']),
    D('u2-esp-108', 1, T, 'La', 'nave…e', 'navette', 'spatiale emportait des astronautes en orbite.', 'La fin -ette double le t : navette, comme lunette. On entend « è » devant les deux t.', ['navete', 'navète', 'navettte']),
    D('u2-esp-109', 1, T, 'Chaque', 'perso…e', 'personne', 'de l\'équipage a une mission précise.', 'La fin -onne double souvent le n : une personne, comme bonne et couronne.', ['persone', 'personn', 'perssone']),
    D('u2-esp-110', 1, T, 'Pour bien voir la Lune, papa prend ses', 'jume…es', 'jumelles', '.', 'La fin -elle double le l : des jumelles, comme belle et nouvelle. On entend « è » devant les deux l.', ['jumeles', 'jumèles', 'jummelles']),

    // Palier 2 : saisie
    D('u2-esp-201', 2, T, 'Les astronomes ont découvert une', 'nouve…e', 'nouvelle', 'planète autour d\'une étoile lointaine.', 'Pense au masculin « nouvel », comme dans « un nouvel astre » : on double le l, donc « nouvelle ».'),
    D('u2-esp-202', 2, T, 'Perchée sur l\'observatoire, une', 'choue…e', 'chouette', 'regarde la Lune.', 'La fin -ette double le t : chouette, comme lunette et navette. Le son « è » vient avant les deux t.'),
    D('u2-esp-203', 2, T, 'À l\'école, nous allons', 'a…rendre', 'apprendre', 'le nom des planètes.', 'Au début du mot, ap- double souvent le p : apprendre, comme apporter et applaudir.'),
    D('u2-esp-204', 2, T, 'Un robot va', 'a…ompagner', 'accompagner', 'les astronautes sur la Lune.', 'Au début du mot, ac- double souvent le c : accompagner, comme accrocher et acclamer.'),
    D('u2-esp-205', 2, T, 'Pour soulever la caisse, l\'astronaute fait un gros', 'e…ort', 'effort', '.', 'Au début du mot, ef- double le f : effort, comme effacer et efficace.'),
    D('u2-esp-206', 2, T, 'Le nom', 'o…iciel', 'officiel', 'de la nouvelle comète sera choisi demain.', 'Au début du mot, of- double le f : officiel, comme offrir et une offre.'),
    D('u2-esp-207', 2, T, 'Pour la fête de l\'école, Léo construit une', 'maque…e', 'maquette', 'de fusée.', 'La fin -ette double le t : maquette, comme chouette. On entend « è » devant les deux t.'),
    D('u2-esp-208', 2, T, 'Ma sœur', 'cade…e', 'cadette', 'veut devenir astronaute.', 'Pense au masculin « cadet » : au féminin, on double le t, donc « cadette », comme « net → nette ».'),
    D('u2-esp-209', 2, T, 'Une', 'colo…e', 'colonne', 'de fumée blanche monte derrière la fusée.', 'La fin -onne double le n : une colonne, comme bonne et personne.'),
    D('u2-esp-210', 2, T, 'Sur le toit de l\'observatoire, une', 'ante…e', 'antenne', 'capte les signaux des sondes.', 'Antenne prend deux n à la fin, et on entend « è » devant, comme dans « une benne ». C\'est à mémoriser.'),

    // Palier 3 : saisie, mots plus longs
    D('u2-esp-301', 3, T, 'Il prend la Lune en photo avec son', 'a…areil', 'appareil', '.', 'Au début du mot, ap- double souvent le p : appareil, comme apporter et apprendre.'),
    D('u2-esp-302', 3, T, 'Les spectateurs vont', 'a…lamer', 'acclamer', 'le décollage de la fusée.', 'Au début du mot, ac- double souvent le c : acclamer, comme accrocher et accompagner.'),
    D('u2-esp-303', 3, T, 'Les astronautes vont', 'e…ectuer', 'effectuer', 'une sortie pour réparer un panneau.', 'Au début du mot, ef- double le f : effectuer, comme effort et effacer.'),
    D('u2-esp-304', 3, T, 'Tous les élèves vont', 'a…laudir', 'applaudir', 'l\'astronaute venue dans leur classe.', 'Au début du mot, ap- double souvent le p : applaudir, comme apporter et apprendre.'),
    D('u2-esp-305', 3, T, 'Le centre spatial a', 'a…epté', 'accepté', 'la candidature de Julie.', 'Au début du mot, ac- double souvent le c : accepter, comme accrocher et acclamer.'),
    D('u2-esp-306', 3, T, 'L\'astronaute grimpe l\'', 'éche…e', 'échelle', 'pour entrer dans la capsule.', 'La fin -elle double le l : échelle, comme belle et jumelles. On entend « è » devant les deux l.'),
    D('u2-esp-307', 3, T, 'Les commandes de la fusée s\'affichent sur une', 'table…e', 'tablette', '.', 'La fin -ette double le t : tablette, comme maquette et lunette.'),
    D('u2-esp-308', 3, T, 'Pendant une éclipse, on voit la', 'couro…e', 'couronne', 'lumineuse du Soleil.', 'La fin -onne double le n : une couronne, comme bonne et colonne.'),
    D('u2-esp-309', 3, T, 'Ce nouveau moteur de fusée est très', 'e…icace', 'efficace', '.', 'Au début du mot, ef- double le f : efficace, comme effort et effectuer.'),
    D('u2-esp-310', 3, T, 'Une petite', 'étince…e', 'étincelle', 'allume le moteur de la fusée.', 'La fin -elle double le l : étincelle, comme échelle et belle. On entend « è » devant les deux l.'),

    // Palier 4 : pièges, les mots qui ne doublent pas
    D('u2-esp-401', 4, T, 'Ce soir, la', 'comè…e', 'comète', 'traverse le ciel avec sa longue queue.', 'Piège ! Avec l\'accent grave sur le è, pas besoin de doubler : « comète » n\'a qu\'un t.'),
    D('u2-esp-402', 4, T, 'En', 'a…esanteur', 'apesanteur', ', les astronautes et leurs outils flottent dans la cabine.', 'Piège ! « Apesanteur » ne prend qu\'un p : c\'est a-, qui veut dire « sans », collé à « pesanteur ».'),
    D('u2-esp-403', 4, T, 'Depuis la Lune, on peut', 'a…ercevoir', 'apercevoir', 'la Terre toute bleue.', 'Piège ! « Apercevoir » est une exception : il ne prend qu\'un p, malgré son début en ap-.'),
    D('u2-esp-404', 4, T, 'L\'', 'astro…ome', 'astronome', 'règle son télescope pour la nuit.', 'Piège ! Ce n\'est pas la fin -onne : on coupe « as-tro-nome » et on entend « nome », avec un seul n.'),
    D('u2-esp-405', 4, T, 'Jupiter est la plus grosse', 'planè…e', 'planète', 'du système solaire.', 'Piège ! Avec l\'accent grave sur le è, on n\'écrit qu\'un t : planète, comme comète.'),
    D('u2-esp-406', 4, T, 'C\'est un grand', 'ho…eur', 'honneur', 'de partir dans l\'espace.', 'Piège ! « Honneur » prend deux n, alors que « honorer » n\'en prend qu\'un. C\'est à mémoriser.'),
    D('u2-esp-407', 4, T, 'Depuis la station, l\'astronaute appelle sa famille au', 'télépho…e', 'téléphone', '.', 'Piège ! Ce n\'est pas la fin -onne : « téléphone » se termine par -phone, avec un seul n.'),
    D('u2-esp-408', 4, T, 'La date exacte du lancement reste encore', 'secrè…e', 'secrète', '.', 'Piège ! « Cadet » donne « cadette », mais « secret » donne « secrète » : un seul t, avec un accent grave.'),
    D('u2-esp-409', 4, T, 'Mon oncle travaille à l\'', 'a…adémie', 'académie', 'des sciences.', 'Piège ! « Académie » est une exception : un seul c, malgré son début en ac-. C\'est un mot à mémoriser.'),
    D('u2-esp-410', 4, T, 'La musique douce va', 'a…aiser', 'apaiser', 'les astronautes avant le décollage.', 'Piège ! « Apaiser » est une exception : un seul p, car on y entend « la paix ».')
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é en fin de syllabe, è devant un e muet, ê à mémoriser
    A('u3-esp-101', 1, T, 'La', 'fus…e', 'fusée', 'décolle sous les applaudissements.', 'Coupe en syllabes : fu-sée. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['fusèe', 'fusee', 'fusêe']),
    A('u3-esp-102', 1, T, 'La', 'lumi…re', 'lumière', 'du Soleil met environ huit minutes à arriver sur Terre.', 'Coupe : lu-miè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « père ».', ['lumiére', 'lumiere', 'lumiêre']),
    A('u3-esp-103', 1, T, 'L\'astronaute regarde la Terre par la', 'fen…tre', 'fenêtre', 'de la station.', 'C\'est un mot à mémoriser : le e de « fenêtre » porte un petit chapeau, l\'accent circonflexe.', ['fenètre', 'fenetre', 'fenétre']),
    A('u3-esp-104', 1, T, 'Pour le retour des astronautes, tout le village fait la', 'f…te', 'fête', '.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « festin » et « festival ».', ['fète', 'fete', 'féte']),
    A('u3-esp-105', 1, T, 'Le Soleil est l\'étoile de notre', 'syst…me', 'système', 'solaire.', 'Coupe : sys-tè-me. Devant la syllabe « me » au e muet, on écrit è, comme dans « problème ».', ['systéme', 'systeme', 'systême']),
    A('u3-esp-106', 1, T, 'Sur l\'', '…cran', 'écran', ', on suit le trajet de la fusée.', 'Coupe : é-cran. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['ecran', 'ècran', 'êcran']),
    A('u3-esp-107', 1, T, 'Mon grand', 'fr…re', 'frère', 'a construit une fusée à eau.', 'Coupe : frè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « père » et « mère ».', ['frére', 'frere', 'frêre']),
    A('u3-esp-108', 1, T, 'Sur Mars, une', 'temp…te', 'tempête', 'de poussière soulève le sable rouge.', 'C\'est un mot à mémoriser : comme « fête », « tempête » porte un accent circonflexe sur le e.', ['tempète', 'tempete', 'tempéte']),
    A('u3-esp-109', 1, T, 'Théo colle les ailes de son', 'mod…le', 'modèle', 'réduit de fusée.', 'Coupe : mo-dè-le. Devant la syllabe « le » au e muet, on écrit è, comme dans « système ».', ['modéle', 'modele', 'modêle']),
    A('u3-esp-110', 1, T, 'La mise en orbite est une', '…tape', 'étape', 'importante du voyage.', 'Coupe : é-ta-pe. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['etape', 'ètape', 'êtape']),

    // Palier 2 : saisie
    A('u3-esp-201', 2, T, 'La surface de la Lune est couverte de', 'crat…res', 'cratères', '.', 'Coupe : cra-tè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « lumière ».'),
    A('u3-esp-202', 2, T, 'Vue de loin, une planète ressemble à une', 'sph…re', 'sphère', 'parfaite.', 'Coupe : sphè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « frère ».'),
    A('u3-esp-203', 2, T, 'Son', 'r…ve', 'rêve', 'est de marcher un jour sur Mars.', 'C\'est un mot à mémoriser : « rêve » porte un accent circonflexe, comme « rêver » et « rêveur ».'),
    A('u3-esp-204', 2, T, 'La', 'conqu…te', 'conquête', 'spatiale a commencé il y a plus de soixante ans.', 'C\'est un mot à mémoriser : comme « fête » et « tempête », « conquête » porte un accent circonflexe.'),
    A('u3-esp-205', 2, T, 'Ce petit robot mesure un', 'm…tre', 'mètre', 'de haut.', 'Coupe : mè-tre. Devant la syllabe « tre » au e muet, on écrit è, comme dans « kilomètre ».'),
    A('u3-esp-206', 2, T, 'Valentina fut la', 'premi…re', 'première', 'femme à voler dans l\'espace.', 'Coupe : pre-miè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « lumière ».'),
    A('u3-esp-207', 2, T, 'Le compte à rebours descend jusqu\'à', 'z…ro', 'zéro', ', puis la fusée décolle.', 'Coupe : zé-ro. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-esp-208', 2, T, 'Les panneaux solaires transforment la lumière en', '…nergie', 'énergie', '.', 'Coupe : é-ner-gie. Le premier e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-esp-209', 2, T, 'Après le décollage, la', 'fum…e', 'fumée', 'blanche se dissipe dans le ciel.', 'Coupe : fu-mée. Le e finit la syllabe et se dit « é » : accent aigu, comme dans « fusée ».'),
    A('u3-esp-210', 2, T, 'Cette', 'pi…ce', 'pièce', 'du moteur a été fabriquée avec soin.', 'Coupe : piè-ce. Devant la syllabe « ce » au e muet, on écrit è, comme dans « espèce ».'),

    // Palier 3 : saisie, mots plus longs
    A('u3-esp-301', 3, T, 'Les trous noirs restent un grand', 'myst…re', 'mystère', 'pour les savants.', 'Coupe : mys-tè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « cratère ».'),
    A('u3-esp-302', 3, T, 'Le', 't…lescope', 'télescope', 'de l\'observatoire est pointé vers Saturne.', 'Coupe : té-les-co-pe. Le premier e finit la syllabe : « é ». Le deuxième, suivi d\'un s, n\'a pas d\'accent.'),
    A('u3-esp-303', 3, T, 'Tout l\'', '…quipage', 'équipage', 'se prépare pour le décollage.', 'Coupe : é-qui-pa-ge. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-esp-304', 3, T, 'Chaque', 'r…acteur', 'réacteur', 'de la fusée crache une longue flamme.', 'Coupe : ré-ac-teur. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-esp-305', 3, T, 'Jupiter est une planète', 'g…ante', 'géante', 'faite surtout de gaz.', 'Coupe : gé-an-te. Le e finit la syllabe et se dit « é » : accent aigu, comme dans « un géant ».'),
    A('u3-esp-306', 3, T, 'Dans la station, les astronautes font pousser une', 'esp…ce', 'espèce', 'de laitue rouge.', 'Coupe : es-pè-ce. Devant la syllabe « ce » au e muet, on écrit è. Le premier e, suivi d\'un s, reste sans accent.'),
    A('u3-esp-307', 3, T, 'Dans la station, les astronautes mènent une', 'exp…rience', 'expérience', 'sur les plantes.', 'Coupe : ex-pé-rien-ce. Le e de « pé » finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-esp-308', 3, T, 'Au moment de l\'', 'arr…t', 'arrêt', 'des moteurs, la capsule flotte en silence.', 'C\'est un mot à mémoriser : comme « arrêter », « arrêt » porte un accent circonflexe sur le e.'),
    A('u3-esp-309', 3, T, 'La nuit, les étoiles brillent au-dessus de nos', 't…tes', 'têtes', '.', 'C\'est un mot à mémoriser : « tête » porte un accent circonflexe, comme « fête » et « tempête ».'),
    A('u3-esp-310', 3, T, 'La Lune est la', 'fid…le', 'fidèle', 'compagne de la Terre.', 'Coupe : fi-dè-le. Devant la syllabe « le » au e muet, on écrit è, comme dans « modèle ».'),

    // Palier 4 : pièges, les e sans accent
    A('u3-esp-401', 4, T, 'Sur la Lune, une grande plaine s\'appelle la', 'm…r', 'mer', 'de la Tranquillité.', 'Piège ! Dans « mer », le e est suivi du r, prononcé dans la même syllabe : pas d\'accent.'),
    A('u3-esp-402', 4, T, 'Ce soir, le', 'ci…l', 'ciel', 'est clair et rempli d\'étoiles.', 'Piège ! On entend « è », mais le l se prononce dans la même syllabe : « ciel » n\'a pas d\'accent.'),
    A('u3-esp-403', 4, T, 'La station spatiale tourne dans l\'', '…space', 'espace', 'autour de notre planète.', 'Piège ! Coupe : es-pa-ce. Le e est suivi du s dans sa syllabe : « espace » s\'écrit sans accent.'),
    A('u3-esp-404', 4, T, 'Le globe', 't…rrestre', 'terrestre', 'tourne sur le bureau de la classe.', 'Piège ! Le e est suivi de deux r : pas d\'accent, comme dans « terre » et « verre ».'),
    A('u3-esp-405', 4, T, 'Autour de Saturne, les anneaux forment un grand', 'c…rcle', 'cercle', 'brillant.', 'Piège ! Coupe : cer-cle. Le e est suivi du r, prononcé dans sa syllabe : pas d\'accent.'),
    A('u3-esp-406', 4, T, 'Sur Mars, il ne pleut jamais : le sol est très', 's…c', 'sec', '.', 'Piège ! Le c final se prononce dans la même syllabe que le e : « sec » n\'a pas d\'accent.'),
    A('u3-esp-407', 4, T, 'Le', 'v…rre', 'verre', 'du hublot est très épais.', 'Piège ! Le e est suivi de deux r : pas d\'accent, même si on entend « è », comme dans « terre ».'),
    A('u3-esp-408', 4, T, 'La fusée décolle toujours à la', 'v…rticale', 'verticale', '.', 'Piège ! Coupe : ver-ti-ca-le. Le e est suivi du r, prononcé dans sa syllabe : pas d\'accent.'),
    A('u3-esp-409', 4, T, 'La station reçoit un', 'm…ssage', 'message', 'radio de la Terre.', 'Piège ! Le e est suivi de deux s : pas d\'accent, même si on entend « è », comme dans « belle ».'),
    A('u3-esp-410', 4, T, 'Grâce au', 'progr…s', 'progrès', ', les fusées vont de plus en plus loin.', 'Piège ! Ici, le e finit le mot devant un s muet et se dit « è » : on écrit è, comme dans « après ».')
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant m, b, p
    B('u4-esp-101', 1, T, 'L\'astronaute allume la', 'la…pe', 'lampe', 'de son casque.', 'Devant le p, on écrit m au lieu de n : une lampe, comme une pompe.', ['lanpe', 'lempe', 'lamppe']),
    B('u4-esp-102', 1, T, 'En apesanteur, l\'astronaute replie sa', 'ja…be', 'jambe', 'pour flotter.', 'Devant le b, on écrit m au lieu de n : une jambe, comme une chambre.', ['janbe', 'jembe', 'jenbe']),
    B('u4-esp-103', 1, T, 'Avant de sortir, l\'astronaute ferme sa', 'co…binaison', 'combinaison', 'spatiale.', 'Devant le b, on écrit m au lieu de n : une combinaison, comme le nombre.', ['conbinaison', 'cobinaison', 'commbinaison']),
    B('u4-esp-104', 1, T, 'Il faut beaucoup de', 'te…ps', 'temps', 'pour aller jusqu\'à Mars.', 'Devant le p, on écrit m au lieu de n : le temps. Le p et le s restent muets, mais ils sont là !', ['tenps', 'tems', 'tamps']),
    B('u4-esp-105', 1, T, 'Personne ne sait le', 'no…bre', 'nombre', 'exact des étoiles.', 'Devant le b, on écrit m au lieu de n : le nombre, comme une ombre.', ['nonbre', 'nombe', 'nommbre']),
    B('u4-esp-106', 1, T, 'Pendant une éclipse, l\'', 'o…bre', 'ombre', 'de la Lune passe sur la Terre.', 'Devant le b, on écrit m au lieu de n : une ombre, comme le nombre.', ['onbre', 'hombre', 'ombe']),
    B('u4-esp-107', 1, T, 'Léa a collé des étoiles qui brillent au plafond de sa', 'cha…bre', 'chambre', '.', 'Devant le b, on écrit m au lieu de n : une chambre, comme une jambe.', ['chanbre', 'chembre', 'chamber']),
    B('u4-esp-108', 1, T, 'Chaque astronaute peut', 'e…porter', 'emporter', 'quelques objets personnels.', 'Devant le p, on écrit m au lieu de n : emporter, comme emmener.', ['enporter', 'emportter', 'amporter']),
    B('u4-esp-109', 1, T, 'Avec une carte du ciel, trouver la Grande Ourse est', 'si…ple', 'simple', '.', 'Devant le p, on écrit m au lieu de n : simple, comme une lampe.', ['sinple', 'saimple', 'simpple']),
    B('u4-esp-110', 1, T, 'Au défilé des astronautes, Hugo joue du', 'ta…bour', 'tambour', '.', 'Devant le b, on écrit m au lieu de n : un tambour, comme une jambe.', ['tanbour', 'tembour', 'tambourd']),

    // Palier 2 : saisie
    B('u4-esp-201', 2, T, 'Chaque', 'me…bre', 'membre', 'de l\'équipage a beaucoup travaillé avant le départ.', 'Devant le b, on écrit m au lieu de n : un membre, comme une chambre.'),
    B('u4-esp-202', 2, T, 'Sans combinaison, sortir dans l\'espace est', 'i…possible', 'impossible', '.', 'Devant le p, on écrit m au lieu de n : impossible, comme important.'),
    B('u4-esp-203', 2, T, 'Cette nuit, nous allons', 'co…pter', 'compter', 'les étoiles filantes.', 'Devant le p, on écrit m au lieu de n : compter. Le p ne se prononce pas, mais il est bien là !'),
    B('u4-esp-204', 2, T, 'Le pilote va', 'e…mener', 'emmener', 'les touristes autour de la Lune.', 'Devant le m, on écrit m au lieu de n : emmener, avec deux m. On entend pourtant « en-mener ».'),
    B('u4-esp-205', 2, T, 'Le bouclier de la capsule est', 'i…portant', 'important', 'pour le retour sur Terre.', 'Devant le p, on écrit m au lieu de n : important, comme impossible.'),
    B('u4-esp-206', 2, T, 'Sur la Lune, une plume et un marteau vont', 'to…ber', 'tomber', 'en même temps.', 'Devant le b, on écrit m au lieu de n : tomber, comme un tambour.'),
    B('u4-esp-207', 2, T, 'Les passagers vont', 'e…barquer', 'embarquer', 'dans la fusée à l\'aube.', 'Devant le b, on écrit m au lieu de n : embarquer, comme emporter.'),
    B('u4-esp-208', 2, T, 'Les techniciens vont', 're…plir', 'remplir', 'les réservoirs de la fusée.', 'Devant le p, on écrit m au lieu de n : remplir, comme simple.'),
    B('u4-esp-209', 2, T, 'Mercure, par', 'exe…ple', 'exemple', ', est la planète la plus proche du Soleil.', 'Devant le p, on écrit m au lieu de n : un exemple, comme simple.'),
    B('u4-esp-210', 2, T, 'Au concours de fusées, Lina est la', 'cha…pionne', 'championne', 'de sa classe.', 'Devant le p, on écrit m au lieu de n : championne, comme une lampe.'),

    // Palier 3 : saisie, mots plus longs
    B('u4-esp-301', 3, T, 'Les astronautes rangent leurs outils dans un', 'co…partiment', 'compartiment', 'fermé.', 'Devant le p, on écrit m au lieu de n : un compartiment, comme compter.'),
    B('u4-esp-302', 3, T, 'Vue de la Lune, la Terre semble flotter dans un ciel noir', 'i…mense', 'immense', '.', 'Devant le m, on écrit m au lieu de n : immense, avec deux m, comme emmener.'),
    B('u4-esp-303', 3, T, 'Pendant le compte à rebours, la fusée reste', 'i…mobile', 'immobile', 'sur son pas de tir.', 'Devant le m, on écrit m au lieu de n : immobile, avec deux m, comme immense.'),
    B('u4-esp-304', 3, T, 'Au décollage, les moteurs font', 'tre…bler', 'trembler', 'le sol.', 'Devant le b, on écrit m au lieu de n : trembler, comme tomber.'),
    B('u4-esp-305', 3, T, 'Sur Mars, la', 'te…pérature', 'température', 'descend très bas la nuit.', 'Devant le p, on écrit m au lieu de n : la température, comme le temps.'),
    B('u4-esp-306', 3, T, 'Le', 'co…bustible', 'combustible', 'alimente le moteur de la fusée.', 'Devant le b, on écrit m au lieu de n : combustible, comme combinaison.'),
    B('u4-esp-307', 3, T, 'Le soir, les astronautes mangent tous', 'ense…ble', 'ensemble', '.', 'Devant le b, on écrit m : ensemble. Mais au début du mot, devant le s, on garde le n.'),
    B('u4-esp-308', 3, T, 'Le', 'co…mandant', 'commandant', 'de bord vérifie la trajectoire.', 'Devant le m, on écrit m au lieu de n : commandant, avec deux m, comme emmener.'),
    B('u4-esp-309', 3, T, 'Les enfants sont', 'i…patients', 'impatients', 'de voir le lancement.', 'Devant le p, on écrit m au lieu de n : impatient, comme impossible.'),
    B('u4-esp-310', 3, T, 'Pour la vitesse, cette sonde spatiale est', 'i…battable', 'imbattable', '.', 'Devant le b, on écrit m au lieu de n : imbattable, comme combinaison.'),

    // Palier 4 : pièges, les exceptions et le n devant les autres lettres
    B('u4-esp-401', 4, T, 'Dans sa poche, l\'astronaute garde un', 'bo…bon', 'bonbon', 'à la fraise.', 'Piège ! « Bonbon » est une exception : on garde le n devant le b. C\'est un mot à mémoriser.'),
    B('u4-esp-402', 4, T, 'Le voyage est long,', 'néa…moins', 'néanmoins', 'l\'équipage reste joyeux.', 'Piège ! « Néanmoins » est une exception : on garde le n devant le m. C\'est un mot à mémoriser.'),
    B('u4-esp-403', 4, T, 'La Terre est protégée du vent solaire par son', 'cha…p', 'champ', 'magnétique.', 'Piège ! Le p final est muet, mais il est bien là : on écrit donc m devant lui, comme dans « champêtre ».'),
    B('u4-esp-404', 4, T, 'Orion est une', 'co…stellation', 'constellation', 'facile à trouver en hiver.', 'Piège ! Devant le s, on n\'écrit pas m : on garde le n, comme dans « ensemble ».'),
    B('u4-esp-405', 4, T, 'Le télescope est un', 'i…strument', 'instrument', 'qui permet de voir très loin.', 'Piège ! La lettre suivante est un s, pas m, b ou p : on écrit donc n, comme dans « constellation ».'),
    B('u4-esp-406', 4, T, 'Près du pas de tir, le vacarme du décollage peut blesser les', 'ty…pans', 'tympans', '.', 'Piège ! Ici, le son « in » s\'écrit avec un y, mais la règle tient : devant le p, on écrit m.'),
    B('u4-esp-407', 4, T, 'Au', 'pri…temps', 'printemps', ', les nuits deviennent plus courtes.', 'Piège ! « Prin » est suivi d\'un t : on écrit n. Mais dans « temps », on écrit bien m devant le p.'),
    B('u4-esp-408', 4, T, 'Les batteries de la station', 'e…magasinent', 'emmagasinent', 'l\'énergie captée par les panneaux solaires.', 'Piège ! On entend « an-magasiner », mais devant le m on écrit em- : deux m, comme dans « emmener ».'),
    B('u4-esp-409', 4, T, 'Le', 'sy…bole', 'symbole', 'de la planète Mars rappelle un bouclier et une lance.', 'Piège ! Ici, le son « in » s\'écrit avec un y, mais la règle tient : devant le b, on écrit m.'),
    B('u4-esp-410', 4, T, 'Le soir, nous aimons', 'co…templer', 'contempler', 'la Voie lactée.', 'Piège ! Devant le t, on écrit n : con-. Puis, dans la syllabe « tem », on écrit m devant le p.')
  ]);
})();
