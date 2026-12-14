/** Thème mystère : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'mystere';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, le féminin ou un mot de la famille réveille la lettre muette
    M('u1-mys-101', 1, T, 'Les enquêteurs retrouvent le', 'cha…', 'chat', 'endormi dans un panier à linge.', 'Pense à « chaton » : on y entend le t. Le mot « chat » finit donc par un t muet.', ['chas', 'chah', 'cha']),
    M('u1-mys-102', 1, T, 'Derrière la bibliothèque se cache un passage', 'secre…', 'secret', '.', 'Au féminin, on dit « secrète » : le t s\'entend. Le mot « secret » garde donc un t muet à la fin.', ['secres', 'secred', 'secre']),
    M('u1-mys-103', 1, T, 'Un', 'gro…', 'gros', 'cadenas ferme la vieille malle du grenier.', 'Au féminin, on dit « grosse » : on entend le s. Le mot « gros » finit donc par un s muet.', ['grot', 'grop', 'gro']),
    M('u1-mys-104', 1, T, 'Le premier indice est caché sous le', 'tapi…', 'tapis', 'du salon.', 'Pense au verbe « tapisser » : on y entend le s. Le mot « tapis » finit donc par un s muet.', ['tapit', 'tapie', 'tapi']),
    M('u1-mys-105', 1, T, 'Pour suivre la piste sans se faire voir, Sherlock Holmes reste', 'discre…', 'discret', '.', 'Au féminin, on dit « discrète » : le t s\'entend. Le mot « discret » garde donc un t muet à la fin.', ['discres', 'discred', 'discre']),
    M('u1-mys-106', 1, T, 'Le perroquet', 'bavar…', 'bavard', 'répète le code secret à tout le monde !', 'Au féminin, on dit « bavarde » : on entend le d. Le mot « bavard » finit donc par un d muet.', ['bavart', 'bavars', 'bavar']),
    M('u1-mys-107', 1, T, 'Sur la neige, Lina reconnaît les traces d\'un', 'renar…', 'renard', '.', 'Pense à « renarde » ou à « renardeau » : on y entend le d. Le mot « renard » finit donc par un d muet.', ['renart', 'renars', 'renar']),
    M('u1-mys-108', 1, T, 'Arsène Lupin, toujours', 'pruden…', 'prudent', ', ouvre le coffret mystérieux avec des gants.', 'Au féminin, on dit « prudente » : le t s\'entend. Le mot « prudent » garde donc un t muet à la fin.', ['prudend', 'prudens', 'pruden']),
    M('u1-mys-109', 1, T, 'Le', 'gourman…', 'gourmand', 'qui a mangé le gâteau a laissé des miettes partout !', 'Au féminin, on dit « gourmande » : on entend le d. Le mot « gourmand » finit donc par un d muet.', ['gourmant', 'gourmans', 'gourman']),
    M('u1-mys-110', 1, T, 'Lucas dessine un plan', 'préci…', 'précis', 'du jardin pour le jeu de piste.', 'Au féminin, on dit « précise » : on entend le s, qui chante « z ». Le mot « précis » garde un s muet.', ['précit', 'précie', 'préci']),

    // Palier 2 : saisie, mots de la famille faciles à trouver
    M('u1-mys-201', 2, T, 'Le cerf-volant disparu est coincé sur le', 'toi…', 'toit', 'du garage.', 'Pense à « toiture » : on y entend le t. Le mot « toit » finit donc par un t muet.'),
    M('u1-mys-202', 2, T, 'Toute la classe écoute le', 'réci…', 'récit', 'de l\'enquêtrice.', 'Pense au verbe « réciter » : le t s\'y entend. Le mot « récit » finit donc par un t muet.'),
    M('u1-mys-203', 2, T, 'La lettre mystérieuse est fermée par un', 'cache…', 'cachet', 'de cire rouge.', 'Pense au verbe « cacheter », qui veut dire fermer une lettre : on y entend le t. « Cachet » finit par un t muet.'),
    M('u1-mys-204', 2, T, 'C\'est par', 'hasar…', 'hasard', 'que Noé a trouvé la clé dans le sable.', 'Pense à « hasardeux » : on y entend le d. Le mot « hasard » finit donc par un d muet.'),
    M('u1-mys-205', 2, T, 'Une bouteille avec un message flotte au', 'bor…', 'bord', 'du lac.', 'Pense à « bordure » ou au verbe « border » : le d s\'entend. Le mot « bord » finit donc par un d muet.'),
    M('u1-mys-206', 2, T, 'D\'un seul', 'regar…', 'regard', ', l\'inspectrice repère la fausse moustache.', 'Pense au verbe « regarder » : on y entend le d. Le mot « regard » finit donc par un d muet.'),
    M('u1-mys-207', 2, T, 'Le jardinier est', 'conten…', 'content', ': ses outils disparus sont retrouvés.', 'Au féminin, on dit « contente » : on entend le t. Le mot « content » garde donc un t muet à la fin.'),
    M('u1-mys-208', 2, T, 'Le carnet était caché sous un', 'ta…', 'tas', 'de vieux journaux.', 'Pense aux verbes « tasser » et « entasser » : on y entend le s. Le mot « tas » finit donc par un s muet.'),
    M('u1-mys-209', 2, T, 'Notre', 'proje…', 'projet', ': organiser un jeu de piste pour toute l\'école.', 'Pense au verbe « projeter » : on y entend le t. Le mot « projet » finit donc par un t muet.'),
    M('u1-mys-210', 2, T, 'L\'escargot laisse une trace brillante et avance d\'un pas', 'len…', 'lent', '.', 'Au féminin, on dit « lente » : le t s\'entend. Le mot « lent » garde donc un t muet à la fin.'),

    // Palier 3 : saisie, mots plus longs ou familles moins évidentes
    M('u1-mys-301', 3, T, 'Très', 'adroi…', 'adroit', ', Sam ouvre le cadenas à code du premier coup.', 'Au féminin, on dit « adroite » : on entend le t. Le mot « adroit » garde donc un t muet à la fin.'),
    M('u1-mys-302', 3, T, 'La loupe a glissé sous le', 'matela…', 'matelas', 'du lit superposé.', 'Pense à « matelassé », comme un tissu rembourré : on y entend le s. « Matelas » finit donc par un s muet.'),
    M('u1-mys-303', 3, T, 'Sur la porte, une empreinte brille dans le', 'verni…', 'vernis', 'encore frais.', 'Pense à « vernissage », le jour où l\'on montre des tableaux : on y entend le s. « Vernis » garde un s muet.'),
    M('u1-mys-304', 3, T, 'Après cette longue matinée d\'enquête, les détectives ont un solide', 'appéti…', 'appétit', '.', 'Pense à « appétissant », qui donne envie de manger : on y entend le t. « Appétit » finit donc par un t muet.'),
    M('u1-mys-305', 3, T, 'Des traces de', 'chocola…', 'chocolat', 'mènent jusqu\'à la chambre de mon petit frère.', 'Pense à « chocolatier » ou à « chocolaté » : on y entend le t. Le mot « chocolat » finit donc par un t muet.'),
    M('u1-mys-306', 3, T, 'Qui a déposé ce', 'bouque…', 'bouquet', 'de fleurs devant la porte ?', 'Pense à « bouquetière », la vendeuse de fleurs : on y entend le t. Le mot « bouquet » finit par un t muet.'),
    M('u1-mys-307', 3, T, 'Le poney disparu revient au', 'galo…', 'galop', 'vers son écurie.', 'Pense au verbe « galoper » : on y entend le p. Le mot « galop » finit donc par un p muet.'),
    M('u1-mys-308', 3, T, 'Rouletabille arrive en', 'retar…', 'retard', ', mais il apporte un nouvel indice.', 'Pense au verbe « retarder » : on y entend le d. Le mot « retard » finit donc par un d muet, pas par un t.'),
    M('u1-mys-309', 3, T, 'Les éclaireurs installent leur', 'cam…', 'camp', 'près de la rivière avant le jeu de piste.', 'Pense au verbe « camper » : on y entend le p. Le mot « camp » finit donc par un p muet.'),
    M('u1-mys-310', 3, T, 'Avec ses haies et ses cabanes, ce jardin est un véritable', 'paradi…', 'paradis', 'pour les enquêteurs.', 'Pense à « paradisiaque », qui veut dire « merveilleux » : on y entend le s. Le mot « paradis » garde donc un s muet.'),

    // Palier 4 : saisie, pièges (famille trompeuse, deux lettres muettes, aucune lettre muette)
    M('u1-mys-401', 4, T, 'L\'enquêtrice offre un verre de', 'siro…', 'sirop', 'de menthe au témoin.', 'Piège ! « Siroter » fait penser à un t, mais « sirop » finit par un p muet. C\'est un mot à mémoriser.'),
    M('u1-mys-402', 4, T, 'Sur la porte du casier, il manque le', 'numér…', 'numéro', '.', 'Piège ! On dit « numéroter », avec un t, mais « numéro » n\'a pas de lettre muette à la fin. À mémoriser !'),
    M('u1-mys-403', 4, T, 'Dans ce jeu, le', 'suspe…', 'suspect', 'porte un chapeau à plumes.', 'Piège ! Il y a deux lettres muettes. Pense à « suspecter » : on y entend le c et le t.'),
    M('u1-mys-404', 4, T, 'Le vieux coffre est aussi lourd que du', 'plom…', 'plomb', '.', 'Piège ! Pense à « plombier » : on y entend le b. Le mot « plomb » finit donc par un b muet.'),
    M('u1-mys-405', 4, T, 'Le chien Pistache est le', 'héro…', 'héros', 'de cette enquête.', 'Piège ! On dit « héroïne », sans s, mais « héros » finit par un s muet, même au singulier. À mémoriser !'),
    M('u1-mys-406', 4, T, 'De tous les déguisements du club, ce chapeau à plumes reste mon accessoire', 'favor…', 'favori', '.', 'Piège ! Au féminin, on dit « favorite », avec un t, mais le masculin « favori » n\'a aucune lettre muette. À mémoriser !'),
    M('u1-mys-407', 4, T, 'Pour remercier le témoin, l\'inspectrice lui offre un grand verre de', 'ju…', 'jus', 'd\'orange.', 'Piège ! « Juteux » fait penser à un t, mais « jus » finit par un s muet. Ici, la famille trompe : à mémoriser.'),
    M('u1-mys-408', 4, T, 'Au fond du vieux', 'pui…', 'puits', 'du château, le seau remonte un coffret rouillé.', 'Piège ! Il y a deux lettres muettes, t et s. Pense à « puisatier », celui qui creuse les puits : on y entend le s. Le t est à mémoriser.'),
    M('u1-mys-409', 4, T, 'Dans le coffre à jouets, il manque le', 'lou…', 'loup', 'en peluche de ma petite sœur.', 'Piège ! Le féminin « louve » ne fait pas entendre de p, et pourtant « loup » finit par un p muet. C\'est un mot à mémoriser.'),
    M('u1-mys-410', 4, T, 'Le dessinateur fait un', 'croqui…', 'croquis', 'rapide de la cabane.', 'Piège ! Aucun mot de la famille ne fait entendre le s de « croquis ». C\'est un mot à mémoriser.')
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, ef-, of- et les fins -elle, -ette, -onne
    D('u2-mys-101', 1, T, 'Le détective va', 'a…eler', 'appeler', 'ses amis pour l\'aider.', 'Au début du mot, ap- double souvent le p : appeler, comme apporter et applaudir.', ['apeler', 'appeller', 'apeller']),
    D('u2-mys-102', 1, T, 'Mon chien va m\'', 'a…ompagner', 'accompagner', 'sur le jeu de piste.', 'Au début du mot, ac- double souvent le c : accompagner, comme accrocher et acclamer.', ['acompagner', 'akompagner', 'aquompagner']),
    D('u2-mys-103', 1, T, 'Avec un gros', 'e…ort', 'effort', ', Malo soulève la pierre qui cache l\'indice.', 'Au début du mot, ef- double le f : effort, comme effacer et effet. Ce e ne prend pas d\'accent.', ['éfort', 'efort', 'éffort']),
    D('u2-mys-104', 1, T, 'Un', 'o…icier', 'officier', 'de police félicite les jeunes enquêteurs.', 'Au début du mot, of- double le f : officier, comme offrir. Pense aussi à « un office ».', ['oficier', 'ofisier', 'auficier']),
    D('u2-mys-105', 1, T, 'Une', 'chausse…e', 'chaussette', 'rayée a disparu du panier à linge.', 'La fin -ette double le t : chaussette, comme chouette. On entend « è » devant les deux t.', ['chaussete', 'chaussète', 'chausete']),
    D('u2-mys-106', 1, T, 'Une', 'fice…e', 'ficelle', 'rouge relie tous les indices sur le mur.', 'La fin -elle double le l : une ficelle, comme belle et nouvelle. On entend « è » devant les deux l.', ['ficele', 'ficèle', 'fiselle']),
    D('u2-mys-107', 1, T, 'La', 'couro…e', 'couronne', 'de la reine a disparu du château !', 'La fin -onne double souvent le n : une couronne, comme bonne et personne.', ['courone', 'courrone', 'couronn']),
    D('u2-mys-108', 1, T, 'La', 'casque…e', 'casquette', 'du jardinier est accrochée en haut de l\'arbre.', 'La fin -ette double le t : casquette, comme chaussette. On entend « è » devant les deux t.', ['casquete', 'casquète', 'casqette']),
    D('u2-mys-109', 1, T, 'Bonne', 'nouve…e', 'nouvelle', ': le chat de Mila est rentré à la maison !', 'Pense au masculin « nouvel », comme dans « un nouvel ami » : au féminin, on double le l, donc « nouvelle ».', ['nouvele', 'nouvèle', 'nouvell']),
    D('u2-mys-110', 1, T, 'La petite chatte, si', 'migno…e', 'mignonne', ', dormait dans le panier à linge.', 'Pense au masculin « mignon » : au féminin, on double le n, comme « bon → bonne ». Donc « mignonne ».', ['mignone', 'minionne', 'mignonn']),

    // Palier 2 : saisie
    D('u2-mys-201', 2, T, 'Toute la classe va', 'a…laudir', 'applaudir', 'la meilleure équipe du jeu de piste.', 'Au début du mot, ap- double souvent le p : applaudir, comme apporter et appeler.'),
    D('u2-mys-202', 2, T, 'Pour devenir enquêteur, il faut', 'a…rendre', 'apprendre', 'à bien observer.', 'Au début du mot, ap- double souvent le p : apprendre, comme applaudir. Pense aussi à « un apprenti ».'),
    D('u2-mys-203', 2, T, 'Le chef des enquêteurs', 'a…epte', 'accepte', 'l\'aide de deux enfants.', 'Au début du mot, ac- double souvent le c : il accepte, comme accompagner et accrocher.'),
    D('u2-mys-204', 2, T, 'Cette lampe spéciale fait un drôle d\'', 'e…et', 'effet', 'sur l\'encre invisible.', 'Au début du mot, ef- double le f : un effet, comme effort et effacer. Ce e ne prend pas d\'accent.'),
    D('u2-mys-205', 2, T, 'Une', 'choue…e', 'chouette', 'en bois garde l\'entrée du labyrinthe.', 'La fin -ette double le t : chouette, comme casquette. On entend « è » devant les deux t.'),
    D('u2-mys-206', 2, T, 'Le magicien agite sa', 'bague…e', 'baguette', 'et la pièce disparaît !', 'La fin -ette double le t : une baguette, comme une chaussette. On entend « è » devant les deux t.'),
    D('u2-mys-207', 2, T, 'Avec une', 'pe…e', 'pelle', ', les enfants creusent pour trouver le trésor.', 'La fin -elle double le l : une pelle, comme une ficelle. On entend « è » devant les deux l.'),
    D('u2-mys-208', 2, T, 'Clara est la', 'champio…e', 'championne', 'des énigmes de son école.', 'Pense au masculin « champion » : au féminin, on double le n, comme « lion → lionne ».'),
    D('u2-mys-209', 2, T, 'Le chat a trouvé une', 'cache…e', 'cachette', 'parfaite sous l\'escalier.', 'La fin -ette double le t : une cachette, comme une baguette. On entend « è » devant les deux t.'),
    D('u2-mys-210', 2, T, 'Le bracelet perdu brillait sous la', 'vaisse…e', 'vaisselle', 'empilée dans l\'évier.', 'La fin -elle double le l : la vaisselle, comme la pelle. On entend « è » devant les deux l.'),

    // Palier 3 : saisie, mots plus longs
    D('u2-mys-301', 3, T, 'La foule va', 'a…lamer', 'acclamer', 'les enfants qui ont retrouvé la mascotte.', 'Au début du mot, ac- double souvent le c : acclamer, comme accompagner et accepter.'),
    D('u2-mys-302', 3, T, 'Avec son', 'a…areil', 'appareil', 'photo, Inès photographie chaque empreinte.', 'Au début du mot, ap- double souvent le p : un appareil, comme apprendre et applaudir.'),
    D('u2-mys-303', 3, T, 'Grâce à sa loupe, Tom est un enquêteur très', 'e…icace', 'efficace', '.', 'Au début du mot, ef- double le f : efficace, comme effort et effet. Ce e ne prend pas d\'accent.'),
    D('u2-mys-304', 3, T, 'L\'équipe va', 'e…ectuer', 'effectuer', 'une dernière fouille du jardin.', 'Au début du mot, ef- double le f : effectuer, comme effet. Ce e, suivi de deux f, n\'a pas d\'accent.'),
    D('u2-mys-305', 3, T, 'Pour ouvrir la porte, il faut résoudre une', 'devine…e', 'devinette', '.', 'La fin -ette double le t : une devinette, comme une cachette. On entend « è » devant les deux t.'),
    D('u2-mys-306', 3, T, 'Une', 'silhoue…e', 'silhouette', 'passe derrière le rideau : c\'est le chat !', 'La fin -ette double le t : une silhouette, comme une chouette. On entend « è » devant les deux t.'),
    D('u2-mys-307', 3, T, 'Une', 'étince…e', 'étincelle', 'de joie brille dans les yeux de Rose.', 'La fin -elle double le l : une étincelle, comme une ficelle. On entend « è » devant les deux l.'),
    D('u2-mys-308', 3, T, 'La', 'patro…e', 'patronne', 'de la boulangerie a retrouvé sa recette secrète.', 'Pense au masculin « patron » : au féminin, on double le n, comme « champion → championne ».'),
    D('u2-mys-309', 3, T, 'Le code est écrit sur la', 'malle…e', 'mallette', 'du détective.', 'La fin -ette double le t : une mallette, comme une casquette. Elle a aussi deux l, comme « une malle ».'),
    D('u2-mys-310', 3, T, 'Les traces de pas continuent dans une', 'rue…e', 'ruelle', 'pleine de fleurs.', 'La fin -elle double le l : une ruelle, c\'est une petite rue. On entend « è » devant les deux l.'),

    // Palier 4 : saisie, pièges (exceptions, familles qui ne doublent pas pareil)
    D('u2-mys-401', 4, T, 'Avec sa loupe, Eva peut', 'a…ercevoir', 'apercevoir', 'une minuscule empreinte.', 'Piège ! « Apercevoir » est une exception : un seul p, malgré son début en ap-. C\'est un mot à mémoriser.'),
    D('u2-mys-402', 4, T, 'La clé était cachée au pied de l\'', 'a…acia', 'acacia', 'du parc.', 'Piège ! « Acacia » est une exception : un seul c, malgré son début en ac-. C\'est un mot à mémoriser.'),
    D('u2-mys-403', 4, T, 'Le maire va', 'ho…orer', 'honorer', 'les jeunes enquêteurs avec une médaille.', 'Piège ! « Honorer » n\'a qu\'un n, alors que « honneur » en prend deux. C\'est à mémoriser.'),
    D('u2-mys-404', 4, T, 'Le coffre-fort émet un signal', 'so…ore', 'sonore', 'quand on trouve le bon code.', 'Piège ! « Sonner » prend deux n, mais « sonore » n\'en a qu\'un. C\'est un mot à mémoriser.'),
    D('u2-mys-405', 4, T, 'La collection de timbres est enfin', 'complè…e', 'complète', '.', 'Piège ! Avec l\'accent grave sur le è, on n\'écrit qu\'un t : complète, comme « une comète ».'),
    D('u2-mys-406', 4, T, 'Le', 'télépho…e', 'téléphone', 'de l\'inspectrice sonne enfin : c\'est le témoin qu\'elle attendait !', 'Piège ! Ce n\'est pas la fin -onne : « téléphone » se termine par -phone, avec un seul n, comme « microphone ».'),
    D('u2-mys-407', 4, T, 'Une berceuse fredonnée tout bas suffit à', 'a…aiser', 'apaiser', 'le chien qui aboie devant la porte.', 'Piège ! « Apaiser » vient de « la paix » : un seul p, malgré son début en ap-. La famille du mot explique l\'exception.'),
    D('u2-mys-408', 4, T, 'Le chien', 'fidè…e', 'fidèle', 'suit la piste jusqu\'au bout.', 'Piège ! Avec l\'accent grave sur le è, on n\'écrit qu\'un l : fidèle. Pense aussi à « la fidélité ».'),
    D('u2-mys-409', 4, T, 'Le gros dictionnaire va', 'a…latir', 'aplatir', 'la carte froissée du trésor.', 'Piège ! « Aplatir » vient de « plat » : un seul p, malgré son début en ap-. C\'est un mot à mémoriser.'),
    D('u2-mys-410', 4, T, 'Un', 'a…robate', 'acrobate', 'du cirque a retrouvé la mascotte perdue.', 'Piège ! « Acrobate » n\'a qu\'un c, malgré son début en ac-. C\'est un mot à mémoriser.')
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é en fin de syllabe, è devant un e muet, ê à mémoriser
    A('u3-mys-101', 1, T, 'Cette', '…nigme', 'énigme', 'est si drôle que toute la classe rit.', 'Coupe : é-nig-me. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['enigme', 'ènigme', 'ênigme']),
    A('u3-mys-102', 1, T, 'Les enfants suivent la', 'rivi…re', 'rivière', 'jusqu\'au vieux moulin.', 'Coupe : ri-viè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « père ».', ['riviére', 'riviere', 'riviêre']),
    A('u3-mys-103', 1, T, 'L\'enquêteur se gratte la', 't…te', 'tête', 'devant le message codé.', 'C\'est un mot à mémoriser : le e de « tête » porte un petit chapeau, l\'accent circonflexe.', ['tète', 'tete', 'téte']),
    A('u3-mys-104', 1, T, 'Le jeu de piste continue dans la', 'for…t', 'forêt', 'derrière l\'école.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « forestier ».', ['forèt', 'foret', 'forét']),
    A('u3-mys-105', 1, T, 'Ma', 'm…re', 'mère', 'a caché des œufs en chocolat dans le jardin.', 'Coupe : mè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « père » et « frère ».', ['mére', 'mere', 'mêre']),
    A('u3-mys-106', 1, T, 'Le', 'd…tective', 'détective', 'range sa loupe dans sa poche.', 'Coupe : dé-tec-ti-ve. Le premier e finit la syllabe et se dit « é » : il prend un accent aigu.', ['detective', 'dètective', 'dêtective']),
    A('u3-mys-107', 1, T, 'Ce', 'probl…me', 'problème', 'de serrure est vite réglé.', 'Coupe : pro-blè-me. Devant la syllabe « me » au e muet, on écrit è, comme dans « système ».', ['probléme', 'probleme', 'problême']),
    A('u3-mys-108', 1, T, 'Le gardien du musée boit un', 'caf…', 'café', 'en lisant le journal.', 'Coupe : ca-fé. Le e finit le mot et se dit « é » : il prend un accent aigu.', ['cafè', 'cafe', 'cafê']),
    A('u3-mys-109', 1, T, 'L\'enquêtrice et son', 'coll…gue', 'collègue', 'comparent leurs notes.', 'Coupe : col-lè-gue. Devant la syllabe « gue » au e muet, on écrit è, comme dans « mère ».', ['collégue', 'collegue', 'collêgue']),
    A('u3-mys-110', 1, T, 'Chaque jeu de piste a une', 'r…gle', 'règle', 'simple : on ne triche jamais.', 'Coupe : rè-gle. Devant la syllabe « gle » au e muet, on écrit è, comme dans « problème ».', ['régle', 'regle', 'rêgle']),

    // Palier 2 : saisie
    A('u3-mys-201', 2, T, 'Grâce aux indices, l\'', 'enqu…te', 'enquête', 'avance vite.', 'C\'est un mot à mémoriser : comme « tête », « enquête » porte un accent circonflexe sur le e.'),
    A('u3-mys-202', 2, T, 'Les pirates ont enterré leur', 'tr…sor', 'trésor', 'sous le vieux tilleul.', 'Coupe : tré-sor. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-mys-203', 2, T, 'Le message est gravé sur le tronc d\'un', 'ch…ne', 'chêne', '.', 'C\'est un mot à mémoriser : le e de « chêne » porte un accent circonflexe, comme celui de « forêt ».'),
    A('u3-mys-204', 2, T, 'Des empreintes de chat marquent la', 'poussi…re', 'poussière', 'du grenier.', 'Coupe : pous-siè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « rivière ».'),
    A('u3-mys-205', 2, T, 'L\'équipe a', 'd…couvert', 'découvert', 'un passage sous l\'escalier.', 'Coupe : dé-cou-vert. Le premier e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-mys-206', 2, T, 'L\'', '…lève', 'élève', 'le plus attentif trouve le code du cadenas.', 'Coupe : é-lè-ve. Le premier e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-mys-207', 2, T, 'La dernière énigme est cachée près du', 'man…ge', 'manège', '.', 'Coupe : ma-nè-ge. Devant la syllabe « ge » au e muet, on écrit è, comme dans « collègue ».'),
    A('u3-mys-208', 2, T, 'Le bus s\'immobilise à l\'', 'arr…t', 'arrêt', 'où attend le dernier indice.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « arrestation ».'),
    A('u3-mys-209', 2, T, 'Le coffre du grenier est rempli de vieux', 'v…tements', 'vêtements', '.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « vestiaire », où l\'on range ses habits.'),
    A('u3-mys-210', 2, T, 'Léa a une', 'id…e', 'idée', 'géniale pour ouvrir le cadenas.', 'Coupe : i-dée. Le e qui se dit « é » n\'est suivi d\'aucune consonne : il prend un accent aigu, comme dans « fée ».'),

    // Palier 3 : saisie, mots plus longs, circonflexes retrouvés grâce à la famille
    A('u3-mys-301', 3, T, 'Ce vieux carnet appartenait à un', 'anc…tre', 'ancêtre', 'de Jules.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « ancestral », qui vient des ancêtres.'),
    A('u3-mys-302', 3, T, 'Un paquet', 'myst…rieux', 'mystérieux', 'attend devant la porte de l\'école.', 'Coupe : mys-té-rieux. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-mys-303', 3, T, 'Notre', 'h…te', 'hôte', 'a caché une énigme sous chaque assiette.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « hospitalité » et « hospitalier ».'),
    A('u3-mys-304', 3, T, 'Une petite', 'b…te', 'bête', 'a laissé des traces dans la confiture.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « bestiole », une toute petite bête.'),
    A('u3-mys-305', 3, T, 'La barque longe la', 'c…te', 'côte', 'à la recherche de l\'île au trésor.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « accoster », arriver au bord.'),
    A('u3-mys-306', 3, T, 'Sherlock Holmes est un détective très', 'c…lèbre', 'célèbre', '.', 'Coupe : cé-lè-bre. Le premier e finit la syllabe : « é ». Le deuxième est devant « bre » au e muet : « è ».'),
    A('u3-mys-307', 3, T, 'Le livre disparu est rangé au fond de la', 'biblioth…que', 'bibliothèque', '.', 'Coupe : bi-bli-o-thè-que. Devant la syllabe « que » au e muet, on écrit è.'),
    A('u3-mys-308', 3, T, 'L\'indice est posé sur la plus haute', '…tagère', 'étagère', 'du salon.', 'Coupe : é-ta-gè-re. Le premier e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-mys-309', 3, T, 'Le jeu de piste est le jeu', 'pr…féré', 'préféré', 'de Nathan.', 'Coupe : pré-fé-ré. Chaque e finit sa syllabe et se dit « é » : les trois prennent un accent aigu.'),
    A('u3-mys-310', 3, T, 'Le hamster évadé profite de sa', 'libert…', 'liberté', 'sous le canapé.', 'Coupe : li-ber-té. Le dernier e finit la syllabe et se dit « é » : il prend un accent aigu.'),

    // Palier 4 : saisie, pièges (pas d'accent devant deux consonnes ou une consonne prononcée)
    A('u3-mys-401', 4, T, 'Le message est écrit à l\'encre', 'v…rte', 'verte', '.', 'Piège ! On entend « è », mais le e est suivi de r et t dans la même syllabe : ver-te, sans accent.'),
    A('u3-mys-402', 4, T, 'Une', 'l…ttre', 'lettre', 'sans signature arrive chez Zoé.', 'Piège ! On entend « è », mais le e est suivi de deux t : « lettre » ne prend pas d\'accent.'),
    A('u3-mys-403', 4, T, 'Pour ouvrir le coffre, Zoé doit d\'abord réussir un', '…xercice', 'exercice', 'de logique.', 'Piège ! On entend « è », mais le e est suivi d\'un x, qui compte pour deux consonnes : « exercice » s\'écrit sans accent.'),
    A('u3-mys-404', 4, T, 'Le passage secret commence sous l\'', '…scalier', 'escalier', 'de la cave.', 'Piège ! On entend « è », mais le e est suivi de s et c : es-ca-lier ne prend pas d\'accent.'),
    A('u3-mys-405', 4, T, 'La clé tourne enfin dans la', 's…rrure', 'serrure', '.', 'Piège ! Le e est suivi de deux r : « serrure » ne prend pas d\'accent, comme « belle » et « lettre ».'),
    A('u3-mys-406', 4, T, 'Une empreinte de botte est cachée dans l\'', 'h…rbe', 'herbe', 'haute.', 'Piège ! Le e est suivi de r et b : her-be. Le r se prononce dans la syllabe, donc pas d\'accent.'),
    A('u3-mys-407', 4, T, 'Les enquêteurs s\'assoient en', 'c…rcle', 'cercle', 'autour de la carte.', 'Piège ! Le e est suivi de r et c : cer-cle. Le r se prononce dans la syllabe, donc pas d\'accent.'),
    A('u3-mys-408', 4, T, 'Une', 'p…rle', 'perle', 'brille au fond du coquillage.', 'Piège ! Le e est suivi de r et l : per-le. Le r se prononce dans la syllabe, donc pas d\'accent.'),
    A('u3-mys-409', 4, T, 'Le garde', 'for…stier', 'forestier', 'montre aux enfants la cabane cachée.', 'Piège ! Ici, l\'ancien s est revenu : « forestier » n\'a pas d\'accent, alors que « forêt » en a un.'),
    A('u3-mys-410', 4, T, 'Les collégiens organisent le grand jeu de piste dans la cour du', 'coll…ge', 'collège', '.', 'Piège ! « Collégien » prend un é, mais « collège » prend un è : devant la syllabe « ge » au e muet, on écrit è.')
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant m, b, p
    B('u4-mys-101', 1, T, 'Sur la vitre, on voit une', 'e…preinte', 'empreinte', 'de doigt.', 'Devant le p, on écrit m au lieu de n : une empreinte, comme emporter.', ['enpreinte', 'anpreinte', 'emmpreinte']),
    B('u4-mys-102', 1, T, 'La', 'tro…pette', 'trompette', 'du clown a disparu avant le spectacle.', 'Devant le p, on écrit m au lieu de n : une trompette, comme une pompe.', ['tronpette', 'trommpette', 'trampette']),
    B('u4-mys-103', 1, T, 'Le jeu de piste se déroule à la', 'ca…pagne', 'campagne', '.', 'Devant le p, on écrit m au lieu de n : la campagne, comme un camp.', ['canpagne', 'cempagne', 'campagnne']),
    B('u4-mys-104', 1, T, 'Un', 'ti…bre', 'timbre', 'rare a disparu de la collection.', 'Devant le b, on écrit m au lieu de n : un timbre, comme une jambe.', ['tinbre', 'tymbre', 'timbe']),
    B('u4-mys-105', 1, T, 'Le gâteau à la', 'fra…boise', 'framboise', 'a disparu de la cuisine !', 'Devant le b, on écrit m au lieu de n : une framboise, comme un timbre.', ['franboise', 'frenboise', 'frammboise']),
    B('u4-mys-106', 1, T, 'Devine', 'co…bien', 'combien', 'de billes sont cachées dans le bocal.', 'Devant le b, on écrit m au lieu de n : combien, comme le nombre.', ['conbien', 'combbien', 'cambien']),
    B('u4-mys-107', 1, T, 'Le', 'po…pier', 'pompier', 'aide les enfants à récupérer leur ballon sur le toit.', 'Devant le p, on écrit m au lieu de n : un pompier, comme une pompe.', ['ponpier', 'pomppier', 'pampier']),
    B('u4-mys-108', 1, T, 'Chaque', 'me…bre', 'membre', 'du club des enquêteurs porte un badge.', 'Devant le b, on écrit m au lieu de n : un membre, comme novembre.', ['menbre', 'mambre', 'memmbre']),
    B('u4-mys-109', 1, T, 'Il faut', 'i…primer', 'imprimer', 'la carte du jeu de piste.', 'Devant le p, on écrit m au lieu de n : imprimer, comme important.', ['inprimer', 'aimprimer', 'immprimer']),
    B('u4-mys-110', 1, T, 'Pour atteindre l\'île, les enfants', 'e…barquent', 'embarquent', 'sur un petit bateau.', 'Devant le b, on écrit m au lieu de n : ils embarquent, comme un emballage.', ['enbarquent', 'anbarquent', 'emmbarquent']),

    // Palier 2 : saisie
    B('u4-mys-201', 2, T, 'Papa va nous', 'e…ener', 'emmener', 'au musée des énigmes.', 'Devant le m, on écrit m au lieu de n : emmener. On écrit donc deux m de suite.'),
    B('u4-mys-202', 2, T, 'Chaque indice porte un', 'ta…pon', 'tampon', 'en forme d\'étoile.', 'Devant le p, on écrit m au lieu de n : un tampon. Le deuxième « on », à la fin du mot, garde son n.'),
    B('u4-mys-203', 2, T, 'Le coffre est', 're…pli', 'rempli', 'de vieilles cartes au trésor.', 'Devant le p, on écrit m au lieu de n : rempli, comme remplacer.'),
    B('u4-mys-204', 2, T, 'Un indice est caché sous un gros', 'cha…pignon', 'champignon', 'en plastique.', 'Devant le p, on écrit m au lieu de n : un champignon, comme la campagne.'),
    B('u4-mys-205', 2, T, 'Les indices sont', 'no…breux', 'nombreux', 'dans ce jardin.', 'Devant le b, on écrit m au lieu de n : nombreux, comme le nombre.'),
    B('u4-mys-206', 2, T, 'Le grand jeu de piste aura lieu en', 'nove…bre', 'novembre', '.', 'Devant le b, on écrit m au lieu de n : novembre, comme décembre et septembre.'),
    B('u4-mys-207', 2, T, 'Avec la loupe, Lou commence à', 'co…prendre', 'comprendre', 'le message.', 'Devant le p, on écrit m au lieu de n : comprendre, comme composer.'),
    B('u4-mys-208', 2, T, 'Ce dessin est un', 'exe…ple', 'exemple', 'de code secret.', 'Devant le p, on écrit m au lieu de n : un exemple, comme simple.'),
    B('u4-mys-209', 2, T, 'Ce petit papier est un indice très', 'i…portant', 'important', '.', 'Devant le p, on écrit m au lieu de n : important, comme imprimer.'),
    B('u4-mys-210', 2, T, 'Pour lire le message, il faut', 'gri…per', 'grimper', 'à l\'échelle.', 'Devant le p, on écrit m au lieu de n : grimper, comme une pompe.'),

    // Palier 3 : saisie, mots plus longs
    B('u4-mys-301', 3, T, 'Quelqu\'un a voulu', 're…placer', 'remplacer', 'la vraie clé par une fausse.', 'Devant le p, on écrit m au lieu de n : remplacer, comme rempli.'),
    B('u4-mys-302', 3, T, 'Le labyrinthe du parc est', 'i…ense', 'immense', '.', 'Devant le m, on écrit m au lieu de n : immense. On écrit donc deux m de suite, comme dans « emmener ».'),
    B('u4-mys-303', 3, T, 'Chaque', 'sy…bole', 'symbole', 'de la carte cache une lettre.', 'Devant le b, on écrit m au lieu de n : un symbole. Ici, le son « in » s\'écrit ym.'),
    B('u4-mys-304', 3, T, 'Le cadeau mystère a un', 'e…ballage', 'emballage', 'doré.', 'Devant le b, on écrit m au lieu de n : un emballage, comme ils embarquent.'),
    B('u4-mys-305', 3, T, 'Pour ouvrir le cadenas, il faut', 'co…poser', 'composer', 'le bon code.', 'Devant le p, on écrit m au lieu de n : composer, comme comprendre.'),
    B('u4-mys-306', 3, T, 'L\'enquêtrice enfile son', 'i…perméable', 'imperméable', 'jaune.', 'Devant le p, on écrit m au lieu de n : un imperméable, comme important.'),
    B('u4-mys-307', 3, T, 'Le chaton a joué : les fils de la pelote sont tout', 'e…êlés', 'emmêlés', '.', 'Devant le m, on écrit m au lieu de n : emmêlés. On écrit donc deux m de suite, comme « emmener ».'),
    B('u4-mys-308', 3, T, 'L\'', 'a…poule', 'ampoule', 'de la lampe de poche est à changer.', 'Devant le p, on écrit m au lieu de n : une ampoule, comme une lampe.'),
    B('u4-mys-309', 3, T, 'Le trésor est caché dans un ancien', 'te…ple', 'temple', '.', 'Devant le p, on écrit m au lieu de n : un temple, comme un exemple.'),
    B('u4-mys-310', 3, T, 'Le jeu de piste va', 'co…encer', 'commencer', 'dans cinq minutes.', 'Devant le m, on écrit m au lieu de n : commencer. On écrit donc deux m de suite.'),

    // Palier 4 : saisie, pièges (exception, n devant les autres lettres, p muet)
    B('u4-mys-401', 4, T, 'Le message est roulé dans une vieille', 'bo…bonne', 'bonbonne', 'en verre.', 'Piège ! « Bonbonne » est une exception : on garde le n devant le b. C\'est un mot à mémoriser.'),
    B('u4-mys-402', 4, T, 'L\'', 'e…veloppe', 'enveloppe', 'fermée contient la solution.', 'Piège ! La lettre suivante est un v, pas m, b ou p : on écrit donc n, comme dans « un enfant ».'),
    B('u4-mys-403', 4, T, 'Le message est écrit à l\'encre', 'i…visible', 'invisible', '.', 'Piège ! Devant le v, on écrit n, pas m : invisible. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-mys-404', 4, T, 'Le chien a flairé un nouvel', 'i…dice', 'indice', '.', 'Piège ! La lettre suivante est un d, pas m, b ou p : on écrit donc n, comme dans « un ange ».'),
    B('u4-mys-405', 4, T, 'Les enquêteurs fouillent le grenier', 'e…semble', 'ensemble', '.', 'Piège ! Devant le s, on écrit n : en-. Mais plus loin, dans « semble », on écrit bien m devant le b.'),
    B('u4-mys-406', 4, T, 'L\'', 'i…specteur', 'inspecteur', 'examine la poignée de la porte.', 'Piège ! La lettre suivante est un s, pas m, b ou p : on écrit donc n, comme dans « ensemble ».'),
    B('u4-mys-407', 4, T, 'Le jeune', 'e…quêteur', 'enquêteur', 'note tout dans son carnet.', 'Piège ! La lettre suivante est un q, pas m, b ou p : on écrit donc n, comme dans « une montagne ».'),
    B('u4-mys-408', 4, T, 'Les traces mènent au milieu d\'un', 'cha…p', 'champ', 'de blé.', 'Piège ! On n\'entend pas le p, mais il est bien là : on écrit donc m devant lui, comme dans « le camp ».'),
    B('u4-mys-409', 4, T, 'Allongés dans l\'herbe, les enquêteurs admirent des étoiles', 'i…ombrables', 'innombrables', '.', 'Piège ! Devant un n, on garde n : in + nombrables donne deux n. Plus loin, « nombre » prend bien un m devant le b.'),
    B('u4-mys-410', 4, T, 'Le faux détective a une barbe collée sous le', 'me…ton', 'menton', '.', 'Piège ! La lettre suivante est un t, pas m, b ou p : on écrit presque toujours n, comme dans « un enfant ».')
  ]);
})();
