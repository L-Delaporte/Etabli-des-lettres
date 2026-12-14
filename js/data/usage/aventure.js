/** Thème aventure : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'aventure';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, un mot de la famille ou le féminin réveille la lettre muette
    M('u1-ave-101', 1, T, 'Les explorateurs plantent leur', 'cam…', 'camp', 'au bord du lac.', 'Pense au verbe « camper » : on y entend le p. Le mot « camp » finit donc par un p muet.', ['cant', 'cand', 'cam']),
    M('u1-ave-102', 1, T, 'Le sommet de cette montagne est très', 'hau…', 'haut', 'et tout blanc.', 'Au féminin, on dit « haute », et on dit aussi « la hauteur » : le t s\'entend. « Haut » finit donc par un t muet.', ['haus', 'haud', 'hau']),
    M('u1-ave-103', 1, T, 'Au fond de la grotte, l\'air est', 'froi…', 'froid', 'et humide.', 'Au féminin, on dit « froide » : on entend le d. Au masculin, « froid » garde donc un d muet.', ['froit', 'frois', 'froi']),
    M('u1-ave-104', 1, T, 'Le sac à dos de l\'exploratrice est', 'lour…', 'lourd', 'mais solide.', 'Au féminin, on dit « lourde » : le d s\'entend. Au masculin, « lourd » garde donc un d muet.', ['lourt', 'lours', 'lour']),
    M('u1-ave-105', 1, T, 'Un', 'gran…', 'grand', 'radeau glisse sur la rivière.', 'Au féminin, on dit « grande » : on entend le d. Le mot « grand » finit donc par un d muet.', ['grant', 'grans', 'gran']),
    M('u1-ave-106', 1, T, 'Le soir, Tom Sawyer et ses amis s\'assoient en', 'ron…', 'rond', 'autour du feu.', 'Pense à « ronde » et au verbe « arrondir » : le d s\'entend. Le mot « rond » finit donc par un d muet.', ['ront', 'rons', 'ron']),
    M('u1-ave-107', 1, T, 'Le guide franchit le ruisseau d\'un seul', 'sau…', 'saut', 'agile.', 'Pense au verbe « sauter » : on y entend le t. Le mot « saut » finit donc par un t muet.', ['saud', 'saus', 'sau']),
    M('u1-ave-108', 1, T, 'Un', 'peti…', 'petit', 'sentier grimpe vers le col.', 'Au féminin, on dit « petite » : le t s\'entend. Au masculin, « petit » garde donc un t muet.', ['petis', 'petid', 'peti']),
    M('u1-ave-109', 1, T, 'Un brouillard', 'gri…', 'gris', 'couvre la vallée ce matin.', 'Au féminin, on dit « grise » : on entend le s, qui chante « z ». Au masculin, « gris » garde un s muet.', ['grit', 'grid', 'gri']),
    M('u1-ave-110', 1, T, 'L\'aiguille de la boussole montre toujours le', 'nor…', 'nord', '.', 'Pense à « nordique », qui vient du nord : on y entend le d. Le mot « nord » finit donc par un d muet.', ['nort', 'nors', 'nor']),

    // Palier 2 : saisie, le mot de la famille est facile à trouver
    M('u1-ave-201', 2, T, 'Le perroquet du guide est très', 'bava…', 'bavard', 'et répète nos prénoms.', 'Au féminin, on dit « bavarde », et on dit aussi « bavarder » : le d s\'entend. « Bavard » finit donc par un d muet.'),
    M('u1-ave-202', 2, T, 'Les explorateurs suivent un', 'lon…', 'long', 'chemin de montagne.', 'Au féminin, on dit « longue », et on dit aussi « la longueur » : le g s\'entend. « Long » finit par un g muet.'),
    M('u1-ave-203', 2, T, 'On entend le', 'brui…', 'bruit', 'joyeux de la cascade.', 'Pense au « bruitage », les bruits d\'un film : on y entend le t. Le mot « bruit » finit donc par un t muet.'),
    M('u1-ave-204', 2, T, 'Le sentier devient', 'étroi…', 'étroit', 'entre les rochers.', 'Au féminin, on dit « étroite » : on entend le t. Au masculin, « étroit » garde donc un t muet.'),
    M('u1-ave-205', 2, T, 'Sur la plage, les chevaux partent au', 'galo…', 'galop', 'vers les dunes.', 'Pense au verbe « galoper » : on y entend le p. Le mot « galop » finit donc par un p muet.'),
    M('u1-ave-206', 2, T, 'Le soir, grand-père fait le', 'réci…', 'récit', 'de son voyage en Amazonie.', 'Pense au verbe « réciter », dire un texte à voix haute : on y entend le t. « Récit » finit donc par un t muet.'),
    M('u1-ave-207', 2, T, 'Les mules assurent le', 'transpor…', 'transport', 'du matériel jusqu\'au col.', 'Pense au verbe « transporter » : on y entend le t. Le mot « transport » finit donc par un t muet.'),
    M('u1-ave-208', 2, T, 'Ce hamac offre un', 'confor…', 'confort', 'parfait pour la sieste.', 'Pense à « confortable » : on y entend le t. Le mot « confort » finit donc par un t muet.'),
    M('u1-ave-209', 2, T, 'D\'un', 'cou…', 'coup', 'de pagaie, Léa éloigne le radeau de la rive.', 'Pense au verbe « couper » : on y entend le p. Le mot « coup » finit donc par un p muet.'),
    M('u1-ave-210', 2, T, 'La carte indique un passage', 'secre…', 'secret', 'derrière la cascade.', 'Au féminin, on dit « secrète » : le t s\'entend. Au masculin, « secret » garde donc un t muet.'),

    // Palier 3 : saisie, le mot de la famille demande plus de réflexion
    M('u1-ave-301', 3, T, 'Notre', 'proje…', 'projet', ': traverser la jungle en trois jours.', 'Pense au verbe « projeter », prévoir de faire : on y entend le t. Le mot « projet » finit donc par un t muet.'),
    M('u1-ave-302', 3, T, 'Au', 'débu…', 'début', 'du voyage, tout le monde chante dans la jeep.', 'Pense au verbe « débuter », commencer : on y entend le t. Le mot « début » finit donc par un t muet.'),
    M('u1-ave-303', 3, T, 'Le', 'traje…', 'trajet', 'jusqu\'au volcan dure deux jours.', 'Pense à la « trajectoire », le chemin suivi : on y entend le t. Le mot « trajet » finit donc par un t muet.'),
    M('u1-ave-304', 3, T, 'Par', 'hasar…', 'hasard', ', Tom découvre une grotte cachée sous les fougères.', 'Pense à « hasardeux », qui dépend du hasard : on y entend le d. Le mot « hasard » finit donc par un d muet.'),
    M('u1-ave-305', 3, T, 'Ce plan', 'préci…', 'précis', 'mène tout droit au trésor.', 'Au féminin, on dit « précise » : on entend le s, qui chante « z ». Au masculin, « précis » garde un s muet.'),
    M('u1-ave-306', 3, T, 'Après la marche, les explorateurs ont un', 'appéti…', 'appétit', 'de géant.', 'Pense à « appétissant », qui donne envie de manger : on y entend le t. « Appétit » finit donc par un t muet.'),
    M('u1-ave-307', 3, T, 'Elle gonfle son', 'matela…', 'matelas', 'avant de dormir sous la tente.', 'Pense à « matelassé », rembourré comme un matelas : on y entend le s. « Matelas » finit donc par un s muet.'),
    M('u1-ave-308', 3, T, 'Les enfants traversent le ruisseau sur un', 'tron…', 'tronc', 'couché.', 'Pense à un « tronçon », un morceau de tronc : on y voit le c, avec une cédille. « Tronc » finit par un c muet.'),
    M('u1-ave-309', 3, T, 'Au refuge, le gardien verse un', 'siro…', 'sirop', 'de menthe dans les gourdes des marcheurs.', 'Pense au verbe « siroter », boire à petites gorgées : on y entend le p. « Sirop » finit donc par un p muet.'),
    M('u1-ave-310', 3, T, 'Après six heures de marche sous le soleil, un long', 'repo…', 'repos', 's\'impose au refuge.', 'Pense au verbe « reposer » : on y entend le s, qui chante « z ». Le mot « repos » finit donc par un s muet.'),

    // Palier 4 : pièges, les mots à mémoriser et les familles qui trompent
    M('u1-ave-401', 4, T, 'Au retour, Malik est le', 'héro…', 'héros', 'du village.', 'Piège ! « Héroïne » et « héroïque » n\'ont pas de s, mais « héros » finit par un s muet. C\'est un mot à mémoriser.'),
    M('u1-ave-402', 4, T, 'Le trésor est caché dans un rocher', 'creu…', 'creux', 'près de la plage.', 'Piège ! Au féminin, on dit « creuse », avec un s. Pourtant, le masculin « creux » finit par un x. À mémoriser.'),
    M('u1-ave-403', 4, T, 'Le radeau glisse lentement sur le', 'marai…', 'marais', '.', 'Piège ! Aucun mot courant de la famille ne fait entendre ce s : « marais » est un mot à mémoriser, comme « palais ».'),
    M('u1-ave-404', 4, T, 'Le sommet est couvert d\'un manteau', 'blan…', 'blanc', '.', 'Piège ! Le féminin « blanche » fait entendre « ch », mais « blanc » finit par un c muet. Ce c est déjà écrit dans « blanche ».'),
    M('u1-ave-405', 4, T, 'Le', 'genti…', 'gentil', 'guide nous aide à porter les sacs.', 'Piège ! Ici, c\'est le l qui est muet : on dit « genti ». Au féminin, « gentille » garde ce l, et l\'écrit même deux fois.'),
    M('u1-ave-406', 4, T, 'La boussole est l\'', 'outi…', 'outil', 'le plus utile de l\'explorateur.', 'Piège ! Le l de « outil » ne se prononce pas. Pense à « outiller », équiper d\'outils : le l y est toujours écrit.'),
    M('u1-ave-407', 4, T, 'Les campeurs regardent les étoiles toute la', 'nui…', 'nuit', '.', 'Piège ! On n\'entend rien à la fin, mais « nuit » prend un t, comme une « nuitée », une nuit passée au refuge.'),
    M('u1-ave-408', 4, T, 'Les explorateurs marchent dans le', 'respe…', 'respect', 'de la nature.', 'Piège ! Deux lettres muettes à la fin : le c et le t. Pense au verbe « respecter », où on les entend toutes les deux.'),
    M('u1-ave-409', 4, T, 'Au sommet, le médecin de l\'expédition prend le', 'pou…', 'pouls', 'de chaque grimpeur essoufflé.', 'Piège ! Deux lettres muettes : le l et le s. Pense à la « pulsation », un battement du cœur : on y entend le l et le s.'),
    M('u1-ave-410', 4, T, 'Après l\'ascension, chacun est', 'heureu…', 'heureux', 'd\'admirer la vue.', 'Piège ! Le féminin « heureuse » a un s, mais le masculin « heureux » finit par un x muet. À mémoriser.')
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, ef-, of- et les fins -elle, -ette, -onne
    D('u2-ave-101', 1, T, 'Le radeau', 'a…roche', 'approche', 'doucement de la rive.', 'Au début du mot, ap- double souvent le p : approcher, comme le mot « proche » avec ap- devant.', ['aproche', 'appproche', 'aprroche']),
    D('u2-ave-102', 1, T, 'L\'alpiniste', 'a…roche', 'accroche', 'sa corde au rocher.', 'Au début du mot, ac- double souvent le c : accrocher, comme le mot « crochet » avec ac- devant.', ['acroche', 'akroche', 'acrroche']),
    D('u2-ave-103', 1, T, 'Le vieux marin', 'o…re', 'offre', 'une boussole à sa petite-fille.', 'Au début du mot, of- double le f : offrir, il offre. Retiens les deux f, comme dans « effacer ».', ['ofre', 'ophre', 'offrre']),
    D('u2-ave-104', 1, T, 'Avec ses', 'jume…es', 'jumelles', ', Lina observe les aigles.', 'La fin -elle double le l : des jumelles. Les deux l font chanter le e en « è », comme dans « belle ».', ['jumeles', 'jumèles', 'jumellles']),
    D('u2-ave-105', 1, T, 'La carte de Jim Hawkins mène à une', 'cache…e', 'cachette', 'sur une île.', 'La fin -ette double le t : une cachette, l\'endroit où l\'on cache. On entend « è » devant les deux t.', ['cachete', 'cachète', 'cachettte']),
    D('u2-ave-106', 1, T, 'Au fond du coffre brille une', 'couro…e', 'couronne', 'en or.', 'La fin -onne double le n : une couronne, comme « bonne ». Les deux n se suivent juste avant le e muet.', ['courone', 'couronnne', 'courrone']),
    D('u2-ave-107', 1, T, 'Pour fermer le sac, Tom noue une', 'fice…e', 'ficelle', 'bien solide.', 'La fin -elle double le l : une ficelle. On entend « è » devant les deux l, comme dans « belle ».', ['ficele', 'ficèle', 'fisselle']),
    D('u2-ave-108', 1, T, 'Encore un', 'e…ort', 'effort', 'et nous serons au sommet !', 'Au début du mot, ef- double souvent le f : un effort, comme « effacer ». Retiens les deux f.', ['efort', 'éfort', 'eforrt']),
    D('u2-ave-109', 1, T, 'Dans la savane, une', 'lio…e', 'lionne', 'veille sur ses petits.', 'Pense au masculin : lion → lionne. On double le n au féminin, comme bon → bonne.', ['lione', 'lyonne', 'lionnne']),
    D('u2-ave-110', 1, T, 'L\'exploratrice pose ses', 'lune…es', 'lunettes', 'de soleil sur son nez.', 'La fin -ette double le t : des lunettes. Les deux t font chanter le e en « è », comme dans « nette ».', ['lunetes', 'lunètes', 'lunnettes']),

    // Palier 2 : saisie, les mêmes débuts et les mêmes fins
    D('u2-ave-201', 2, T, 'Le guide', 'a…elle', 'appelle', 'les enfants pour le départ.', 'Au début du mot, ap- double souvent le p : appeler, il appelle. Les deux p sont juste après le a.'),
    D('u2-ave-202', 2, T, 'Un chien fidèle', 'a…ompagne', 'accompagne', 'les randonneurs.', 'Au début du mot, ac- double souvent le c : accompagner, comme « accrocher ». Retiens les deux c.'),
    D('u2-ave-203', 2, T, 'La marée', 'e…ace', 'efface', 'nos traces de pas sur le sable.', 'Au début du mot, ef- double souvent le f : effacer, comme le mot « face » avec ef- devant.'),
    D('u2-ave-204', 2, T, 'Au campement, chacun remplit sa', 'game…e', 'gamelle', 'de soupe chaude.', 'La fin -elle double le l : une gamelle. On entend « è » devant les deux l, comme dans « belle ».'),
    D('u2-ave-205', 2, T, 'Une', 'éche…e', 'échelle', 'de corde descend dans la grotte.', 'La fin -elle double le l : une échelle. Les deux l font chanter le e en « è », comme dans « pelle ».'),
    D('u2-ave-206', 2, T, 'Léo craque une', 'allume…e', 'allumette', 'pour faire le feu de camp.', 'La fin -ette double le t : une allumette, qui sert à allumer. On entend « è » devant les deux t.'),
    D('u2-ave-207', 2, T, 'Chaque', 'perso…e', 'personne', 'porte une lampe frontale.', 'La fin -onne double le n : une personne, comme « bonne ». Les deux n se suivent avant le e muet.'),
    D('u2-ave-208', 2, T, 'Mia enfonce sa', 'casque…e', 'casquette', 'pour se protéger du soleil.', 'La fin -ette double le t : une casquette, comme un petit casque. On entend « è » devant les deux t.'),
    D('u2-ave-209', 2, T, 'On découvre une', 'nouve…e', 'nouvelle', 'route vers la vallée.', 'Pense au masculin « nouvel », comme bel → belle : au féminin, on double le l. On écrit « nouvelle ».'),
    D('u2-ave-210', 2, T, 'Les villageois', 'a…laudissent', 'applaudissent', 'les explorateurs à leur retour.', 'Au début du mot, ap- double souvent le p : applaudir, comme « apporter ». Retiens les deux p.'),

    // Palier 3 : saisie, des mots plus longs
    D('u2-ave-301', 3, T, 'Petit à petit, Nora', 'a…rivoise', 'apprivoise', 'un perroquet de la jungle.', 'Au début du mot, ap- double souvent le p : apprivoiser, rendre un animal moins sauvage. Retiens les deux p.'),
    D('u2-ave-302', 3, T, 'Les habitants du village', 'a…ueillent', 'accueillent', 'les voyageurs avec le sourire.', 'Au début du mot, ac- double souvent le c : accueillir, comme « accompagner ». Retiens les deux c.'),
    D('u2-ave-303', 3, T, 'Au loin se dessine la', 'silhoue…e', 'silhouette', 'du volcan.', 'La fin -ette double le t : une silhouette. On entend « è » devant les deux t, comme dans « chouette ».'),
    D('u2-ave-304', 3, T, 'Ma cousine, la', 'champio…e', 'championne', 'd\'escalade, grimpe la première.', 'Pense au masculin : champion → championne. On double le n au féminin, comme bon → bonne.'),
    D('u2-ave-305', 3, T, 'Autrefois, de grands explorateurs traversaient les océans sur des', 'carave…es', 'caravelles', '.', 'La fin -elle double le l : une caravelle, un bateau à voiles d\'autrefois. On entend « è » devant les deux l.'),
    D('u2-ave-306', 3, T, 'Ce produit contre les moustiques est très', 'e…icace', 'efficace', '.', 'Au début du mot, ef- double souvent le f : efficace, qui marche bien. Retiens les deux f, comme « effort ».'),
    D('u2-ave-307', 3, T, 'Le groupe', 'a…omplit', 'accomplit', 'enfin son long voyage.', 'Au début du mot, ac- double souvent le c : accomplir, mener jusqu\'au bout. Retiens les deux c.'),
    D('u2-ave-308', 3, T, 'Le feu de camp lance des', 'étince…es', 'étincelles', 'vers le ciel.', 'La fin -elle double le l : une étincelle. Les deux l font chanter le e en « è », comme dans « belle ».'),
    D('u2-ave-309', 3, T, 'Les marcheurs avancent en', 'colo…e', 'colonne', 'sur le sentier de crête.', 'La fin -onne double le n : une colonne, comme « bonne ». Les deux n se suivent avant le e muet.'),
    D('u2-ave-310', 3, T, 'Pour ouvrir le coffre, il faut résoudre une', 'devine…e', 'devinette', '.', 'La fin -ette double le t : une devinette, une question à deviner. On entend « è » devant les deux t.'),

    // Palier 4 : pièges, les exceptions et les familles qui ne doublent pas pareil
    D('u2-ave-401', 4, T, 'Du sommet, les grimpeurs', 'a…erçoivent', 'aperçoivent', 'la mer.', 'Piège ! « Apercevoir » est une exception de la carte : un seul p, même s\'il commence par ap-.'),
    D('u2-ave-402', 4, T, 'Le bruit de la cascade', 'a…aise', 'apaise', 'les voyageurs fatigués.', 'Piège ! « Apaiser » est une exception de la carte : un seul p. Pense à « la paix », qui rend calme.'),
    D('u2-ave-403', 4, T, 'Les girafes broutent les', 'a…acias', 'acacias', 'de la savane.', 'Piège ! « Acacia » est une exception de la carte : un seul c au début, même s\'il commence par ac-.'),
    D('u2-ave-404', 4, T, 'Le village', 'ho…ore', 'honore', 'les explorateurs par une grande fête.', 'Piège ! « Honneur » prend deux n, mais le verbe « honorer » n\'en a qu\'un. C\'est le piège de la carte.'),
    D('u2-ave-405', 4, T, 'L\'écho de la grotte est très', 'so…ore', 'sonore', '.', 'Piège ! Le verbe « sonner » a deux n, mais « sonore » n\'en a qu\'un. La famille ne double pas pareil.'),
    D('u2-ave-406', 4, T, 'Le guide a l\'', 'ho…eur', 'honneur', 'de planter le drapeau au sommet.', 'Piège ! « Honneur » double le n, alors que « honorer » n\'en a qu\'un. Retiens : honneur, deux n.'),
    D('u2-ave-407', 4, T, 'Le guide entre dans une', 'zo…e', 'zone', 'de jungle très dense.', 'Piège ! « Zone » n\'a qu\'un n, comme « téléphone » : la fin -onne ne vaut pas pour tous les mots. À mémoriser.'),
    D('u2-ave-408', 4, T, 'Ils rêvent de faire le tour de la', 'planè…e', 'planète', '.', 'Piège ! On entend « è » comme dans « chouette », mais « planète » prend un accent grave et un seul t.'),
    D('u2-ave-409', 4, T, 'Elle sort son', 'a…areil', 'appareil', 'photo devant la cascade.', 'Au début du mot, ap- double le p : un appareil. Attention, le r reste seul : ap-pa-reil.'),
    D('u2-ave-410', 4, T, 'La', 'bo…é', 'bonté', 'du vieux guide touche tous les voyageurs.', 'Piège ! « Bonne » double le n, mais « bonté » n\'en a qu\'un. Les mots d\'une famille ne doublent pas toujours pareil.')
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é en fin de syllabe, è devant une syllabe muette, ê de la famille
    A('u3-ave-101', 1, T, 'Le', 'tr…sor', 'trésor', 'est caché sous le vieux palmier.', 'Coupe en syllabes : tré-sor. Le e finit sa syllabe et se dit « é » : il prend un accent aigu.', ['tresor', 'trèsor', 'trêsor']),
    A('u3-ave-102', 1, T, 'Le radeau descend la', 'rivi…re', 'rivière', 'jusqu\'au village.', 'Coupe en syllabes : ri-viè-re. La syllabe d\'après a un e muet, donc on met un accent grave, comme pè-re.', ['riviére', 'riviere', 'rivière'.replace('è', 'ê')]),
    A('u3-ave-103', 1, T, 'Un sentier traverse la', 'for…t', 'forêt', 'tropicale.', 'Pense au « forestier », qui s\'occupe des bois : le s ancien revient. Dans « forêt », il devient ê.', ['foret', 'forét', 'forèt']),
    A('u3-ave-104', 1, T, 'L\'', '…toile', 'étoile', 'Polaire indique le nord aux voyageurs.', 'Coupe en syllabes : é-toi-le. Le e finit sa syllabe et se dit « é » : il prend un accent aigu.', ['etoile', 'ètoile', 'êtoile']),
    A('u3-ave-105', 1, T, 'La', 'lumi…re', 'lumière', 'de la lampe éclaire la grotte.', 'Coupe en syllabes : lu-miè-re. La syllabe d\'après a un e muet, donc on met un accent grave.', ['lumiére', 'lumiere', 'lumiêre']),
    A('u3-ave-106', 1, T, 'Le retour des aventuriers se termine par une grande', 'f…te', 'fête', '.', 'Pense au « festin » et au « festival » : le s ancien revient. Dans « fête », il devient ê.', ['fete', 'fète', 'féte']),
    A('u3-ave-107', 1, T, 'Toute l\'', '…quipe', 'équipe', 'grimpe vers le refuge.', 'Coupe en syllabes : é-qui-pe. Le e finit sa syllabe et se dit « é » : il prend un accent aigu.', ['equipe', 'èquipe', 'êquipe']),
    A('u3-ave-108', 1, T, 'Mon grand', 'fr…re', 'frère', 'porte la tente sur son dos.', 'Coupe en syllabes : frè-re. La syllabe d\'après a un e muet, donc on met un accent grave, comme pè-re.', ['frére', 'frere', 'frêre']),
    A('u3-ave-109', 1, T, 'Le bateau longe la', 'c…te', 'côte', 'à la recherche d\'une crique.', 'Pense au verbe « accoster », s\'approcher de la côte : le s ancien revient. Dans « côte », il devient ô.', ['cote', 'cotte', 'caute']),
    A('u3-ave-110', 1, T, 'Une caravane traverse le', 'd…sert', 'désert', 'de sable.', 'Coupe en syllabes : dé-sert. Le premier e finit sa syllabe et se dit « é » : il prend un accent aigu.', ['desert', 'dèsert', 'dessert']),

    // Palier 2 : saisie, è devant une syllabe muette et é en fin de syllabe
    A('u3-ave-201', 2, T, 'Une', 'fl…che', 'flèche', 'peinte sur l\'arbre montre le chemin.', 'Coupe en syllabes : flè-che. La syllabe d\'après a un e muet, donc on met un accent grave.'),
    A('u3-ave-202', 2, T, 'L\'', 'exp…dition', 'expédition', 'part demain vers les montagnes.', 'Coupe en syllabes : ex-pé-di-tion. Le e après le p finit sa syllabe et se dit « é » : accent aigu.'),
    A('u3-ave-203', 2, T, 'Une', 'ch…vre', 'chèvre', 'sauvage grimpe sur les rochers.', 'Coupe en syllabes : chè-vre. La syllabe d\'après a un e muet, donc on met un accent grave.'),
    A('u3-ave-204', 2, T, 'Dans le canyon, l\'', '…cho', 'écho', 'répète nos cris de joie.', 'Coupe en syllabes : é-cho. Le e finit sa syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-ave-205', 2, T, 'Un', 'li…vre', 'lièvre', 'détale devant les randonneurs.', 'Coupe en syllabes : liè-vre. La syllabe d\'après a un e muet, donc on met un accent grave.'),
    A('u3-ave-206', 2, T, 'La première', '…tape', 'étape', 'du voyage se termine au refuge.', 'Coupe en syllabes : é-ta-pe. Le e finit sa syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-ave-207', 2, T, 'Les voyageurs arrivent à la', 'fronti…re', 'frontière', 'du pays.', 'Coupe en syllabes : fron-tiè-re. La syllabe d\'après a un e muet, donc on met un accent grave.'),
    A('u3-ave-208', 2, T, 'Dans le ruisseau, Max trouve une', 'p…pite', 'pépite', 'd\'or !', 'Coupe en syllabes : pé-pi-te. Le e finit sa syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-ave-209', 2, T, 'Quelle', 'd…couverte', 'découverte', 'que cette grotte pleine de cristaux !', 'Coupe en syllabes : dé-cou-ver-te. Le premier e finit sa syllabe et se dit « é » : accent aigu.'),
    A('u3-ave-210', 2, T, 'Le guide règle vite le', 'probl…me', 'problème', 'de la roue crevée.', 'Coupe en syllabes : pro-blè-me. La syllabe d\'après a un e muet, donc on met un accent grave.'),

    // Palier 3 : saisie, l'accent circonflexe qui remplace un ancien s et des mots plus longs
    A('u3-ave-301', 3, T, 'Dans son sac, Lou range des', 'v…tements', 'vêtements', 'chauds pour la montagne.', 'Pense à la « veste » et au « vestiaire » : le s ancien revient. Dans « vêtement », il devient ê.'),
    A('u3-ave-302', 3, T, 'Notre', 'h…te', 'hôte', 'nous sert un bon repas au refuge.', 'Pense à « l\'hospitalité », le bon accueil : le s ancien revient après le o. Dans « hôte », il devient ô.'),
    A('u3-ave-303', 3, T, 'Ce vieux sentier était déjà utilisé par nos', 'anc…tres', 'ancêtres', '.', 'Pense à « ancestral », qui vient des ancêtres : le s ancien revient. Dans « ancêtre », il devient ê.'),
    A('u3-ave-304', 3, T, 'Une drôle de', 'b…te', 'bête', 'à poils roux se cache dans les feuilles.', 'Pense à « bestiole », une petite bête : le s ancien revient. Dans « bête », il devient ê.'),
    A('u3-ave-305', 3, T, 'Près du camp, un petit', 'h…pital', 'hôpital', 'soigne les habitants de la vallée.', 'Pense à « hospitalier », qui travaille à l\'hôpital : le s ancien revient. Dans « hôpital », il devient ô.'),
    A('u3-ave-306', 3, T, 'La', 'v…gétation', 'végétation', 'de la jungle est très épaisse.', 'Coupe en syllabes : vé-gé-ta-tion. Les deux e finissent leur syllabe et se disent « é » : accent aigu.'),
    A('u3-ave-307', 3, T, 'Les mules soulèvent un nuage de', 'poussi…re', 'poussière', 'sur la piste.', 'Coupe en syllabes : pous-siè-re. La syllabe d\'après a un e muet, donc on met un accent grave.'),
    A('u3-ave-308', 3, T, 'Pour devenir exploratrice, Inès étudie la', 'g…ographie', 'géographie', '.', 'Coupe en syllabes : gé-o-gra-phie. Le e finit sa syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-ave-309', 3, T, 'Dans le désert, des savants étudient une', 'm…téorite', 'météorite', 'tombée du ciel il y a très longtemps.', 'Coupe en syllabes : mé-té-o-ri-te. Le premier e finit sa syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-ave-310', 3, T, 'Sur le vieux chemin de montagne, les', 'p…lerins', 'pèlerins', 'marchent vers un monastère perché.', 'Coupe en syllabes : pè-le-rins. La syllabe d\'après a un e muet, donc on met un accent grave, comme pè-re.'),

    // Palier 4 : pièges, pas d'accent devant deux consonnes ou une consonne prononcée
    A('u3-ave-401', 4, T, 'L\'', '…scalade', 'escalade', 'de la falaise demande du courage.', 'Piège ! Coupe en syllabes : es-ca-la-de. Le s se prononce dans la syllabe du e : pas d\'accent.'),
    A('u3-ave-402', 4, T, 'Le plongeur remonte une', 'p…rle', 'perle', 'rose.', 'Piège ! Coupe en syllabes : per-le. Le r se prononce dans la syllabe du e : pas d\'accent, comme « mer ».'),
    A('u3-ave-403', 4, T, 'Après la traversée, les marins sont contents de retrouver la', 't…rre', 'terre', '.', 'Piège ! Le e est suivi de deux r : pas d\'accent. On l\'entend pourtant « è », comme dans « belle ».'),
    A('u3-ave-404', 4, T, 'Au fond du volcan, le professeur Lidenbrock admire une', 'm…rveille', 'merveille', 'de la nature : une grotte immense.', 'Piège ! Coupe en syllabes : mer-veil-le. Le r se prononce dans la syllabe du e : pas d\'accent, même si on entend « è ».'),
    A('u3-ave-405', 4, T, 'Les campeurs s\'allongent dans l\'', 'h…rbe', 'herbe', 'haute.', 'Piège ! Coupe en syllabes : her-be. Le r se prononce dans la syllabe du e : pas d\'accent.'),
    A('u3-ave-406', 4, T, 'Il fait frais : Malo enfile sa', 'v…ste', 'veste', 'de laine.', 'Piège ! Ici, le s est toujours là et se prononce : ves-te. Pas d\'accent, alors que « vêtement » a perdu son s.'),
    A('u3-ave-407', 4, T, 'Une vieille', 'l…ttre', 'lettre', 'raconte le voyage du capitaine.', 'Piège ! Le e est suivi de deux t : pas d\'accent. On l\'entend pourtant « è », comme dans « nette ».'),
    A('u3-ave-408', 4, T, 'Un étrange', 'ins…cte', 'insecte', 'aux ailes bleues se pose sur la carte du capitaine.', 'Piège ! Coupe en syllabes : in-sec-te. Le c se prononce dans la syllabe du e : pas d\'accent, comme dans « sec ».'),
    A('u3-ave-409', 4, T, 'Le chemin mène à une vieille', 'f…rme', 'ferme', 'au pied de la montagne.', 'Piège ! Coupe en syllabes : fer-me. Le r se prononce dans la syllabe du e : pas d\'accent.'),
    A('u3-ave-410', 4, T, 'Les randonneurs marchent sur la', 'cr…te', 'crête', 'de la montagne.', 'Piège ! « Crête » garde la trace d\'un ancien s, mais aucun mot courant ne le montre. Retiens son ê.')
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant b et p
    B('u4-ave-101', 1, T, 'Chaque explorateur allume sa', 'la…pe', 'lampe', 'frontale.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m au lieu de n : une lampe.', ['lanpe', 'lempe', 'lamppe']),
    B('u4-ave-102', 1, T, 'Le singe', 'gri…pe', 'grimpe', 'jusqu\'en haut du palmier.', 'Après le « in », il y a un p. Devant p, on écrit m : il grimpe, comme une pompe.', ['grinpe', 'grimppe', 'grympe']),
    B('u4-ave-103', 1, T, 'Les enfants construisent un radeau en', 'ba…bou', 'bambou', '.', 'Après le « an », il y a un b. Devant b, on écrit m : du bambou, comme une jambe.', ['banbou', 'bembou', 'bamboue']),
    B('u4-ave-104', 1, T, 'Le chien est le fidèle', 'co…pagnon', 'compagnon', 'de l\'explorateur.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m au lieu de n : un compagnon.', ['conpagnon', 'compaignon', 'compagnion']),
    B('u4-ave-105', 1, T, 'La grotte est', 'so…bre', 'sombre', ', alors Léna allume sa torche.', 'Après le « on », il y a un b. Devant b, on écrit m au lieu de n : sombre.', ['sonbre', 'sombbre', 'sambre']),
    B('u4-ave-106', 1, T, 'Le bateau attend la fin de la', 'te…pête', 'tempête', 'dans le port.', 'Après le « en », il y a un p. Devant p, on écrit m au lieu de n : une tempête.', ['tenpête', 'tampête', 'tempète']),
    B('u4-ave-107', 1, T, 'Au refuge, chaque famille a sa', 'cha…bre', 'chambre', '.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m au lieu de n : une chambre.', ['chanbre', 'chembre', 'champbre']),
    B('u4-ave-108', 1, T, 'Les explorateurs suivent des', 'e…preintes', 'empreintes', 'dans la boue.', 'Après le « en », il y a un p. Devant p, on écrit m au lieu de n : des empreintes.', ['enpreintes', 'anpreintes', 'emprintes']),
    B('u4-ave-109', 1, T, 'Au village, une', 'tro…pette', 'trompette', 'annonce l\'arrivée des voyageurs.', 'Après le « on », il y a un p. Devant p, on écrit m au lieu de n : une trompette.', ['tronpette', 'trompète', 'tronpète']),
    B('u4-ave-110', 1, T, 'Le capitaine', 'e…barque', 'embarque', 'avec son équipage.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m au lieu de n : il embarque.', ['enbarque', 'anbarque', 'ambarque']),

    // Palier 2 : saisie, m devant m, b, p
    B('u4-ave-201', 2, T, 'Hugo étire ses', 'ja…bes', 'jambes', 'après la marche.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m : des jambes. C\'est l\'exemple de la carte.'),
    B('u4-ave-202', 2, T, 'Le', 'ca…pement', 'campement', 'est installé au pied du volcan.', 'Après le « an », il y a un p. Devant p, on écrit m au lieu de n : un campement.'),
    B('u4-ave-203', 2, T, 'Zoé', 'e…porte', 'emporte', 'une gourde pleine d\'eau.', 'Après le « en », il y a un p. Devant p, on écrit m au lieu de n : elle emporte.'),
    B('u4-ave-204', 2, T, 'Le plan est', 'si…ple', 'simple', ': suivre la rivière.', 'Après le « in », il y a un p. Devant p, on écrit m au lieu de n : simple.'),
    B('u4-ave-205', 2, T, 'Les campeurs ramassent des', 'cha…pignons', 'champignons', 'près des sapins.', 'Après le « an », il y a un p. Devant p, on écrit m au lieu de n : des champignons.'),
    B('u4-ave-206', 2, T, 'Le guide', 'e…ène', 'emmène', 'le groupe vers la cascade.', 'Regarde la lettre qui suit : c\'est un m. Devant m, on écrit m : emmener. C\'est l\'exemple de la carte.'),
    B('u4-ave-207', 2, T, 'Le', 'no…bre', 'nombre', 'de pas jusqu\'au trésor est écrit sur la carte.', 'Après le « on », il y a un b. Devant b, on écrit m au lieu de n : le nombre.'),
    B('u4-ave-208', 2, T, 'Un', 'i…ense', 'immense', 'baobab se dresse au milieu de la savane.', 'Regarde la lettre qui suit : c\'est un m. Devant m, on écrit m au lieu de n : immense.'),
    B('u4-ave-209', 2, T, 'Sur le chemin, on cueille des', 'fra…boises', 'framboises', 'sauvages.', 'Après le « an », il y a un b. Devant b, on écrit m au lieu de n : des framboises.'),
    B('u4-ave-210', 2, T, 'Le', 'te…ps', 'temps', 'est idéal pour traverser le lac.', 'Après le « en », il y a un p. Devant p, on écrit m au lieu de n : le temps, même si le p est muet.'),

    // Palier 3 : saisie, des mots plus longs
    B('u4-ave-301', 3, T, 'Sous la pluie, Noah enfile son', 'i…perméable', 'imperméable', '.', 'Après le « in », il y a un p. Devant p, on écrit m au lieu de n : un imperméable.'),
    B('u4-ave-302', 3, T, 'Ne pas perdre la boussole, c\'est très', 'i…portant', 'important', '!', 'Après le « in », il y a un p. Devant p, on écrit m au lieu de n : important.'),
    B('u4-ave-303', 3, T, 'Les enfants sont', 'i…patients', 'impatients', 'de découvrir l\'île au trésor.', 'Après le « in », il y a un p. Devant p, on écrit m au lieu de n : impatients.'),
    B('u4-ave-304', 3, T, 'Le groupe', 'e…prunte', 'emprunte', 'un pont suspendu au-dessus du torrent.', 'Après le « en », il y a un p. Devant p, on écrit m au lieu de n : il emprunte.'),
    B('u4-ave-305', 3, T, 'Pour marcher sur la glace, l\'alpiniste fixe ses', 'cra…pons', 'crampons', '.', 'Après le « an », il y a un p. Devant p, on écrit m au lieu de n : des crampons.'),
    B('u4-ave-306', 3, T, 'Le radeau atteint l\'', 'e…bouchure', 'embouchure', 'du fleuve.', 'Après le « en », il y a un b. Devant b, on écrit m au lieu de n : l\'embouchure.'),
    B('u4-ave-307', 3, T, 'Le caméléon reste', 'i…obile', 'immobile', 'sur sa branche.', 'Regarde la lettre qui suit : c\'est un m. Devant m, on écrit m au lieu de n : immobile.'),
    B('u4-ave-308', 3, T, 'Chacun tient un', 'fla…beau', 'flambeau', 'pendant la fête au village.', 'Après le « an », il y a un b. Devant b, on écrit m au lieu de n : un flambeau.'),
    B('u4-ave-309', 3, T, 'En', 'septe…bre', 'septembre', ', l\'expédition repart vers les glaciers.', 'Après le « en », il y a un b. Devant b, on écrit m au lieu de n : septembre.'),
    B('u4-ave-310', 3, T, 'Le guide montre l\'', 'exe…ple', 'exemple', 'en traversant le premier.', 'Après le « en », il y a un p. Devant p, on écrit m au lieu de n : un exemple.'),

    // Palier 4 : pièges, les exceptions et le n devant les autres lettres
    B('u4-ave-401', 4, T, 'Dans son sac, Lise cache des', 'bo…bons', 'bonbons', 'pour la pause.', 'Piège ! « Bonbon » est une exception de la carte : on garde le n devant le b. À mémoriser.'),
    B('u4-ave-402', 4, T, 'La montée est raide ;', 'néa…moins', 'néanmoins', ', tout le monde arrive au sommet.', 'Piège ! « Néanmoins » est une exception de la carte : on garde le n devant le m. À mémoriser.'),
    B('u4-ave-403', 4, T, 'Le campement garde une', 'bo…bonne', 'bonbonne', 'd\'eau fraîche.', 'Piège ! « Bonbonne » est une exception de la carte, comme « bonbon » : on garde le n devant le b.'),
    B('u4-ave-404', 4, T, 'Le', 'parfu…', 'parfum', 'des fleurs de vanille embaume toute la forêt.', 'Piège ! Rien ne suit le son « un », et pourtant on écrit m : un parfum, comme dans « parfumer ». À mémoriser.'),
    B('u4-ave-405', 4, T, 'Au loin, les sommets', 'e…eigés', 'enneigés', 'brillent sous le soleil du matin.', 'Piège ! Devant un n, on écrit n et non m : en-neigé, couvert de neige, avec en- devant. Les deux n se suivent.'),
    B('u4-ave-406', 4, T, 'Avant l\'aube, le', 'cha…', 'chant', 'des oiseaux réveille tout le campement.', 'Piège ! On entend la même chose que « un champ », mais ici c\'est le chant, de la famille de « chanter » : n devant le t.'),
    B('u4-ave-407', 4, T, 'Dans le ciel du désert brillent des étoiles', 'i…ombrables', 'innombrables', '.', 'Piège ! Devant un n, on écrit n et non m : in-nombrable, qu\'on ne peut pas compter. Les deux n se suivent.'),
    B('u4-ave-408', 4, T, 'Cette', 'ave…ture', 'aventure', 'restera notre plus beau souvenir.', 'Piège ! La lettre suivante est un t, pas m, b ou p : on écrit presque toujours n, comme dans « le vent ».'),
    B('u4-ave-409', 4, T, 'Le vieux guide connaît le', 'no…', 'nom', 'de chaque étoile du ciel austral.', 'Piège ! Rien ne suit le son « on », et pourtant on écrit m : un nom, comme dans « prénom ». À mémoriser.'),
    B('u4-ave-410', 4, T, 'Les amis partent', 'e…semble', 'ensemble', 'vers la vallée.', 'Piège ! Devant le s, on écrit n : en-semble. Mais plus loin, devant le b, on écrit bien m : ensemble.')
  ]);
})();
