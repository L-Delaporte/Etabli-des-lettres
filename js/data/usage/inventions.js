/** Thème inventions : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'inventions';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, le féminin ou un mot de la famille réveille la lettre muette
    M('u1-inv-101', 1, T, 'Ce robot avance d\'un pas très', 'len…', 'lent', 'sur la table de l\'atelier.', 'Au féminin, on dit « lente » : le t s\'entend. Le mot « lent » garde donc un t muet à la fin.', ['lend', 'lens', 'len']),
    M('u1-inv-102', 1, T, 'Le docteur Fergusson, un', 'savan…', 'savant', 'anglais, prépare son voyage en ballon.', 'Au féminin, on dit « savante » : on entend le t. Le mot « savant » finit donc par un t muet.', ['savand', 'savans', 'savan']),
    M('u1-inv-103', 1, T, 'Le bras du robot reste bien', 'droi…', 'droit', 'pendant tout le test.', 'Au féminin, on dit « droite » : le t s\'entend. Le mot « droit » s\'écrit donc avec un t muet.', ['droid', 'drois', 'droi']),
    M('u1-inv-104', 1, T, 'Cet aimant est assez', 'for…', 'fort', 'pour soulever un clou.', 'Au féminin, on dit « forte » : on y entend le t. Le mot « fort » finit donc par un t muet.', ['ford', 'fors', 'for']),
    M('u1-inv-105', 1, T, 'Dans l\'atelier, l\'imprimeur pose une feuille de papier', 'épai…', 'épais', 'sur la presse.', 'Au féminin, on dit « épaisse » : le s s\'entend. Le mot « épais » garde donc un s muet à la fin.', ['épait', 'épaix', 'épai']),
    M('u1-inv-106', 1, T, 'Le laser trace un trait très', 'préci…', 'précis', 'sur la plaque de métal.', 'Au féminin, on dit « précise » : on entend le s, qui chante « z ». « Précis » garde donc un s muet.', ['précit', 'précix', 'préci']),
    M('u1-inv-107', 1, T, 'Les lettres de Gutenberg étaient fondues dans un métal riche en', 'plom…', 'plomb', '.', 'Pense à « plombier », celui qui travaillait le plomb : on y entend le b. « Plomb » finit par un b muet.', ['plon', 'plomp', 'plond']),
    M('u1-inv-108', 1, T, 'Le premier ordinateur était si', 'gro…', 'gros', 'qu\'il remplissait une salle entière.', 'Au féminin, on dit « grosse » : le s s\'entend. Le mot « gros » finit donc par un s muet.', ['grot', 'grop', 'gro']),
    M('u1-inv-109', 1, T, 'Pour fabriquer sa table, le menuisier choisit un beau', 'boi…', 'bois', 'de chêne.', 'Pense à « boiserie » ou au verbe « boiser » : on y entend le s. Le mot « bois » finit donc par un s muet.', ['boit', 'boix', 'boi']),
    M('u1-inv-110', 1, T, 'Le premier vol des frères Wright était très', 'cour…', 'court', '.', 'Au féminin, on dit « courte » : on entend le t. Le mot « court » s\'écrit donc avec un t muet à la fin.', ['courd', 'cours', 'cour']),

    // Palier 2 : saisie, mots de la famille faciles à trouver
    M('u1-inv-201', 2, T, 'L\'inventrice présente son', 'proje…', 'projet', 'à toute la classe.', 'Pense au verbe « projeter » : on y entend le t. Le mot « projet » finit donc par un t muet.'),
    M('u1-inv-202', 2, T, 'Léonard de Vinci aimait autant la science que l\'', 'ar…', 'art', '.', 'Pense à « artiste » : on y entend le t. Le mot « art » finit donc par un t muet, même s\'il est tout court.'),
    M('u1-inv-203', 2, T, 'Le mécanicien serre l\'écrou au', 'bou…', 'bout', 'de la tige.', 'Pense au verbe « aboutir », arriver au bout : on y entend le t. Le mot « bout » finit donc par un t muet.'),
    M('u1-inv-204', 2, T, 'L\'inventeur dépose un', 'breve…', 'brevet', 'pour protéger son idée.', 'Pense au verbe « breveter » : on y entend le t. Le mot « brevet » finit donc par un t muet.'),
    M('u1-inv-205', 2, T, 'La pile de Volta produit un', 'couran…', 'courant', 'électrique.', 'Au féminin, on dit « courante », comme l\'eau courante : le t s\'entend. « Courant » garde donc un t muet.'),
    M('u1-inv-206', 2, T, 'Le petit train glisse au-dessus des rails grâce à un', 'aiman…', 'aimant', 'puissant.', 'Pense au verbe « aimanter » : on y entend le t. Le mot « aimant » finit donc par un t muet.'),
    M('u1-inv-207', 2, T, 'Ce camion électrique assure le', 'transpor…', 'transport', 'des colis.', 'Pense au verbe « transporter » : on y entend le t. Le mot « transport » finit donc par un t muet.'),
    M('u1-inv-208', 2, T, 'Louis Braille avait quinze ans quand il a inventé son', 'alphabe…', 'alphabet', 'pour les aveugles.', 'Pense à « alphabétique » : on y entend le t. Le mot « alphabet » finit donc par un t muet.'),
    M('u1-inv-209', 2, T, 'Le robot peintre réalise un', 'portrai…', 'portrait', 'en quelques minutes.', 'Pense à « portraitiste », le peintre de portraits : on y entend le t. « Portrait » finit par un t muet.'),
    M('u1-inv-210', 2, T, 'L\'ingénieure note le', 'résulta…', 'résultat', 'de son expérience.', 'Pense au verbe « résulter » : on y entend le t. Le mot « résultat » finit donc par un t muet.'),

    // Palier 3 : saisie, la famille est un peu moins évidente
    M('u1-inv-301', 3, T, 'L\'inventeur cherche un', 'suppor…', 'support', 'solide pour son télescope.', 'Pense au verbe « supporter » : on y entend le t. Le mot « support » finit donc par un t muet.'),
    M('u1-inv-302', 3, T, 'L\'ouvrier fixe les deux plaques de métal avec un', 'rive…', 'rivet', '.', 'Pense au verbe « riveter », fixer avec des rivets : on y entend le t. « Rivet » finit par un t muet.'),
    M('u1-inv-303', 3, T, 'Le', 'robine…', 'robinet', 'de l\'atelier goutte un peu.', 'Pense à « robinetterie », le métier des robinets : on y entend le t. « Robinet » finit par un t muet.'),
    M('u1-inv-304', 3, T, 'Le ballon des frères Montgolfier a parcouru un', 'traje…', 'trajet', 'de plusieurs kilomètres.', 'Pense à « trajectoire », le chemin suivi : on y entend le t. Le mot « trajet » finit donc par un t muet.'),
    M('u1-inv-305', 3, T, 'Le coffre de l\'inventeur est fermé par un', 'cadena…', 'cadenas', 'à code.', 'Pense au verbe « cadenasser » : on y entend le s. Le mot « cadenas » finit donc par un s muet.'),
    M('u1-inv-306', 3, T, 'La pénicilline a été découverte un peu par', 'hasar…', 'hasard', 'en 1928.', 'Pense à « hasardeux » ou à « se hasarder » : le d s\'entend. Le mot « hasard » finit donc par un d muet.'),
    M('u1-inv-307', 3, T, 'Cet appareil photo prend une image en un', 'instan…', 'instant', '.', 'Pense à « instantané », qui se fait en un instant : on y entend le t. « Instant » finit par un t muet.'),
    M('u1-inv-308', 3, T, 'L\'inventeur a un vrai', 'talen…', 'talent', 'pour réparer les machines.', 'Pense à « talentueux », qui a du talent : on y entend le t. Le mot « talent » finit donc par un t muet.'),
    M('u1-inv-309', 3, T, 'Après un long', 'déba…', 'débat', ', le jury du concours récompense enfin la jeune inventrice.', 'Pense au verbe « débattre », discuter à plusieurs : on y entend le t. « Débat » finit donc par un t muet.'),
    M('u1-inv-310', 3, T, 'Lors de son premier saut, le parachute de l\'inventeur s\'est ouvert sans le moindre', 'accro…', 'accroc', '.', 'Pense au verbe « accrocher » : on y entend le c, qui sonne « k ». « Accroc » finit donc par un c muet.'),

    // Palier 4 : pièges (outil, numéro, établi, jus, caoutchouc)
    M('u1-inv-401', 4, T, 'Le menuisier accroche chaque', 'outi…', 'outil', 'au mur de l\'atelier.', 'Piège ! Le l ne s\'entend pas, mais il est là : pense à « outiller » et à « outillage ».'),
    M('u1-inv-402', 4, T, 'Sur la machine, chaque bouton porte un', 'numér…', 'numéro', 'différent.', 'Piège ! On dit « numéroter », avec un t, mais « numéro » n\'a pas de lettre muette. À mémoriser !'),
    M('u1-inv-403', 4, T, 'Le menuisier scie une planche sur son', 'établ…', 'établi', '.', 'Piège ! On dit « établir », mais « établi » n\'a pas de lettre muette à la fin : ni t, ni s. À mémoriser !'),
    M('u1-inv-404', 4, T, 'Les roues du premier vélo étaient en bois, sans pneu en', 'caoutchou…', 'caoutchouc', '.', 'Piège ! « Caoutchouc » finit par un c muet. Astuce : ce mot commence et finit par la même lettre, c.'),
    M('u1-inv-405', 4, T, 'La machine presse les oranges pour en faire du', 'ju…', 'jus', '.', 'Piège ! On dit « juteux », avec un t, mais « jus » finit par un s muet. C\'est un mot à mémoriser.'),
    M('u1-inv-406', 4, T, 'Ce robot à quatre pattes imite le', 'galo…', 'galop', 'du cheval.', 'Pense au verbe « galoper » : on y entend le p. Le mot « galop » finit donc par un p muet, pas par un t.'),
    M('u1-inv-407', 4, T, 'Guidé par satellite, un drone survole le', 'cham…', 'champ', 'de blé et repère les zones trop sèches.', 'Pense à « champêtre » : on y entend le p. Ne confonds pas avec le « chant » de « chanter », qui finit par un t.'),
    M('u1-inv-408', 4, T, 'Avec ses cartes perforées, le métier de Jacquard tisse des motifs dans le', 'dra…', 'drap', '.', 'Pense à « draper » ou à « draperie » : on y entend le p. Le mot « drap » finit donc par un p muet.'),
    M('u1-inv-409', 4, T, 'Pendant l\'orage, l\'inventeur range son cerf-volant à l\'', 'abr…', 'abri', 'sous le hangar.', 'Piège ! On dit « abriter », avec un t, mais « abri » n\'a pas de lettre muette à la fin. À mémoriser !'),
    M('u1-inv-410', 4, T, 'La scie mécanique découpe le', 'tron…', 'tronc', 'en planches.', 'Pense à « tronçon » et à « tronçonneuse » : on y entend le c. Le mot « tronc » finit donc par un c muet.')
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, ef-, of- et les finales -elle, -ette, -onne
    D('u2-inv-101', 1, T, 'L\'inventeur va', 'a…uyer', 'appuyer', 'sur le gros bouton rouge.', 'Au début du mot, ap- double souvent le p : appuyer, comme apporter.', ['apuyer', 'happuyer', 'appuier']),
    D('u2-inv-102', 1, T, 'Le savant', 'a…umule', 'accumule', 'les notes dans son carnet.', 'Au début du mot, ac- double souvent le c : accumuler, comme accrocher.', ['acumule', 'aqumule', 'akumule']),
    D('u2-inv-103', 1, T, 'Ce robot sait', 'e…acer', 'effacer', 'le tableau tout seul.', 'Au début du mot, ef- double le f : effacer. On l\'entend « é », mais on écrit deux f.', ['efacer', 'éfacer', 'effasser']),
    D('u2-inv-104', 1, T, 'L\'inventeur va', 'o…rir', 'offrir', 'son prototype au musée.', 'Au début du mot, of- double le f : offrir, comme une offre.', ['ofrir', 'aufrir', 'hofrir']),
    D('u2-inv-105', 1, T, 'La chimiste verse le liquide bleu dans une', 'éprouve…e', 'éprouvette', '.', 'Le son « ette » à la fin d\'un nom s\'écrit souvent avec deux t : une éprouvette, comme une fourchette.', ['éprouvète', 'éprouvete', 'éprouvaite']),
    D('u2-inv-106', 1, T, 'Cette', 'nouve…e', 'nouvelle', 'machine fabrique des jouets en bois.', 'Devant une voyelle, on dit « un nouvel outil » : au féminin, le l se double, comme bel → belle.', ['nouvele', 'nouvèle', 'nouvaile']),
    D('u2-inv-107', 1, T, 'Le petit robot', 'fonctio…e', 'fonctionne', 'avec une seule pile.', '« Fonctionner » vient de « fonction » : on double le n devant le e, comme bon → bonne.', ['fonctione', 'fonctionnes', 'fonctiaune']),
    D('u2-inv-108', 1, T, 'Les élèves vont', 'a…rendre', 'apprendre', 'à programmer un robot.', 'Au début du mot, ap- double souvent le p : apprendre, comme appuyer.', ['aprendre', 'aprandre', 'happrendre']),
    D('u2-inv-109', 1, T, 'Le jeune pilote porte une', 'casque…e', 'casquette', 'et de grosses lunettes.', 'Le son « ette » à la fin du mot s\'écrit avec deux t : une casquette, comme une éprouvette.', ['casquète', 'casquete', 'casquaite']),
    D('u2-inv-110', 1, T, 'On tourne la', 'manive…e', 'manivelle', 'pour lancer le vieux moteur.', 'Le son « elle » à la fin du mot s\'écrit avec deux l : une manivelle, comme belle.', ['manivèle', 'manivele', 'manivaile']),

    // Palier 2 : saisie
    D('u2-inv-201', 2, T, 'L\'inventeur va', 'a…eler', 'appeler', 'son assistant pour l\'essai.', 'Au début du mot, ap- double souvent le p : appeler, comme apprendre.'),
    D('u2-inv-202', 2, T, 'Le savant', 'a…epte', 'accepte', 'de montrer son laboratoire.', 'Au début du mot, ac- double souvent le c : accepter, comme accumuler. Le deuxième c chante « s ».'),
    D('u2-inv-203', 2, T, 'Le nouveau moteur est plus', 'e…icace', 'efficace', 'que l\'ancien.', 'Au début du mot, ef- double le f : efficace, comme effacer.'),
    D('u2-inv-204', 2, T, 'La présentation', 'o…icielle', 'officielle', 'du robot a lieu demain matin.', 'Au début du mot, of- double le f : officielle, comme offrir.'),
    D('u2-inv-205', 2, T, 'La draisienne, sans pédales, est l\'ancêtre de la', 'bicycle…e', 'bicyclette', '.', 'Le son « ette » à la fin du mot s\'écrit avec deux t : une bicyclette, comme une casquette.'),
    D('u2-inv-206', 2, T, 'Le joueur tient la', 'mane…e', 'manette', 'de la console à deux mains.', 'Le son « ette » à la fin du mot s\'écrit avec deux t : une manette, comme une bicyclette.'),
    D('u2-inv-207', 2, T, 'Le fil électrique fait jaillir une', 'étince…e', 'étincelle', 'bleue.', 'Le son « elle » à la fin du mot s\'écrit avec deux l : une étincelle, comme une manivelle.'),
    D('u2-inv-208', 2, T, 'Ce robot géant peut soulever une', 'to…e', 'tonne', 'de métal.', 'Le son « onne » à la fin du mot s\'écrit avec deux n : une tonne, comme bonne.'),
    D('u2-inv-209', 2, T, 'Le robot empile une haute', 'colo…e', 'colonne', 'de cubes.', 'Le son « onne » à la fin du mot s\'écrit avec deux n : une colonne, comme une tonne.'),
    D('u2-inv-210', 2, T, 'Chaque matin, l\'inventeur', 'a…orte', 'apporte', 'sa maquette à l\'école.', 'Au début du mot, ap- double souvent le p : apporter, comme appeler.'),

    // Palier 3 : saisie, mots plus longs
    D('u2-inv-301', 3, T, 'Le public va', 'a…laudir', 'applaudir', 'le premier vol du ballon.', 'Au début du mot, ap- double souvent le p : applaudir, comme apporter.'),
    D('u2-inv-302', 3, T, 'L\'', 'a…areil', 'appareil', 'photo de Niépce était une simple boîte en bois.', 'Au début du mot, ap- double souvent le p : un appareil, comme appeler.'),
    D('u2-inv-303', 3, T, 'Après des années de travail, la chercheuse a', 'a…ompli', 'accompli', 'un exploit.', 'Au début du mot, ac- double souvent le c : accompli, comme accepter.'),
    D('u2-inv-304', 3, T, 'Le robot change d\'', 'a…essoire', 'accessoire', 'pour peindre le mur.', 'Au début du mot, ac- double souvent le c : un accessoire. Le premier c sonne « k », le second « s ».'),
    D('u2-inv-305', 3, T, 'Dans la brume du matin, on devine la', 'silhoue…e', 'silhouette', 'du premier dirigeable.', 'Le son « ette » à la fin du mot s\'écrit avec deux t : une silhouette, comme une manette.'),
    D('u2-inv-306', 3, T, 'La première', 'allume…e', 'allumette', 'à frotter a été inventée en Angleterre.', 'Le son « ette » à la fin du mot s\'écrit avec deux t : une allumette, comme une maquette.'),
    D('u2-inv-307', 3, T, 'Sous le ballon des frères Montgolfier, les passagers voyageaient dans une', 'nace…e', 'nacelle', 'en osier.', 'Le son « elle » à la fin du mot s\'écrit avec deux l : une nacelle, comme une étincelle.'),
    D('u2-inv-308', 3, T, 'Avant de souder les fils, la jeune inventrice', 'raiso…e', 'raisonne', 'calmement.', '« Raisonner » vient de « raison » : on double le n devant le e, comme « fonctionner ».'),
    D('u2-inv-309', 3, T, 'Les ingénieurs ont', 'e…ectué', 'effectué', 'des tests sur le prototype.', 'Au début du mot, ef- double le f : effectuer, comme efficace.'),
    D('u2-inv-310', 3, T, 'Paru avant l\'ampoule d\'Edison, L\'Île mystérieuse se lisait souvent à la lueur d\'une', 'chande…e', 'chandelle', '.', 'Le son « elle » à la fin du mot s\'écrit avec deux l : une chandelle, comme une ficelle.'),

    // Palier 4 : pièges, les exceptions et les familles qui ne doublent pas pareil
    D('u2-inv-401', 4, T, 'Avec le télescope, on peut', 'a…ercevoir', 'apercevoir', 'les anneaux de Saturne.', 'Piège ! « Apercevoir » est une exception : un seul p, malgré son début en ap-. À mémoriser !'),
    D('u2-inv-402', 4, T, 'Les murs de cette salle de concert ont une très bonne', 'a…oustique', 'acoustique', '.', 'Piège ! « Acoustique » n\'a qu\'un c, malgré son début en ac-. C\'est un mot à mémoriser.'),
    D('u2-inv-403', 4, T, 'Le lourd rouleau de la machine va', 'a…latir', 'aplatir', 'la pâte.', 'Piège ! « Aplatir » vient de « plat » : rendre plat. Il garde donc un seul p.'),
    D('u2-inv-404', 4, T, 'Graham Bell a déposé le brevet du', 'télépho…e', 'téléphone', 'en 1876.', 'Piège ! On entend « one » comme dans « bonne », mais « téléphone » n\'a qu\'un n. À mémoriser !'),
    D('u2-inv-405', 4, T, 'Pour dessiner les rails, on trace deux lignes', 'parallè…es', 'parallèles', '.', 'Piège ! Après le è, pas besoin de doubler : la fin s\'écrit avec un seul l, comme dans « modèle ».'),
    D('u2-inv-406', 4, T, 'La ville va', 'ho…orer', 'honorer', 'les inventeurs de la région.', 'Piège ! « Honneur » a deux n, mais « honorer » n\'en a qu\'un. C\'est à mémoriser.'),
    D('u2-inv-407', 4, T, 'La sirène de l\'usine a un son très', 'so…ore', 'sonore', '.', 'Piège ! « Sonner » a deux n, mais « sonore » n\'en a qu\'un. C\'est à mémoriser.'),
    D('u2-inv-408', 4, T, 'La recette de cette colle est restée', 'secrè…e', 'secrète', 'pendant des années.', 'Piège ! « Secret » fait « secrète » au féminin : un è et un seul t, pas -ette comme « cadette ».'),
    D('u2-inv-409', 4, T, 'Ce petit robot', 'a…robate', 'acrobate', 'fait des sauts périlleux.', 'Piège ! « Acrobate » n\'a qu\'un c, malgré son début en ac-. C\'est un mot à mémoriser.'),
    D('u2-inv-410', 4, T, 'L\'imprimeur ajoute une', 'a…ostrophe', 'apostrophe', 'entre les deux mots.', 'Piège ! « Apostrophe » n\'a qu\'un p, malgré son début en ap-. C\'est un mot à mémoriser.')
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é en fin de syllabe, è devant un e muet, ê à mémoriser
    A('u3-inv-101', 1, T, 'L\'inventeur range ses outils sur une', 'étag…re', 'étagère', '.', 'Coupe : é-ta-gè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « père ».', ['étagére', 'étagere', 'étagêre']),
    A('u3-inv-102', 1, T, 'Le', 'm…canicien', 'mécanicien', 'répare le moteur de la voiture.', 'Coupe : mé-ca-ni-cien. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['mècanicien', 'mecanicien', 'mêcanicien']),
    A('u3-inv-103', 1, T, 'Le robot tourne la', 't…te', 'tête', 'vers les enfants.', 'C\'est un mot à mémoriser : le e de « tête » porte un petit chapeau, l\'accent circonflexe.', ['tète', 'tete', 'téte']),
    A('u3-inv-104', 1, T, 'La', 'cam…ra', 'caméra', 'filme le robot pendant son essai.', 'Coupe : ca-mé-ra. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['camèra', 'camera', 'camêra']),
    A('u3-inv-105', 1, T, 'La', 'pi…ce', 'pièce', 'manquante du moteur arrive enfin.', 'Coupe : piè-ce. Devant la syllabe « ce » au e muet, on écrit è, comme dans « nièce ».', ['piéce', 'piece', 'piêce']),
    A('u3-inv-106', 1, T, 'Le plastique est une', 'mati…re', 'matière', 'inventée il y a plus de cent ans.', 'Coupe : ma-tiè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « étagère ».', ['matiére', 'matiere', 'matiêre']),
    A('u3-inv-107', 1, T, 'Le prototype est', 'pr…t', 'prêt', 'pour son premier essai.', 'C\'est un mot à mémoriser : « prêt » porte un accent circonflexe, comme « prête » et « s\'apprêter ».', ['prèt', 'pret', 'prét']),
    A('u3-inv-108', 1, T, 'L\'', '…quipe', 'équipe', 'de chercheurs fête sa découverte.', 'Coupe : é-qui-pe. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['equipe', 'èquipe', 'êquipe']),
    A('u3-inv-109', 1, T, 'Grâce à la nouvelle pièce, le', 'probl…me', 'problème', 'est réglé.', 'Coupe : pro-blè-me. Devant la syllabe « me » au e muet, on écrit è, comme dans « système ».', ['probléme', 'probleme', 'problême']),
    A('u3-inv-110', 1, T, 'Le', 'v…lo', 'vélo', 'électrique a une batterie sous la selle.', 'Coupe : vé-lo. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['vèlo', 'velo', 'vêlo']),

    // Palier 2 : saisie
    A('u3-inv-201', 2, T, 'Léonard de Vinci était un vrai', 'g…nie', 'génie', '.', 'Coupe : gé-nie. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-inv-202', 2, T, 'Le ballon s\'élève haut dans l\'', 'atmosph…re', 'atmosphère', '.', 'Coupe : at-mos-phè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « matière ».'),
    A('u3-inv-203', 2, T, 'Le robot s\'', 'arr…te', 'arrête', 'juste devant le mur.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « arrestation ».'),
    A('u3-inv-204', 2, T, 'La', 'm…moire', 'mémoire', 'de l\'ordinateur garde tous les fichiers.', 'Coupe : mé-moi-re. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-inv-205', 2, T, 'La', 'barri…re', 'barrière', 'du parking se lève toute seule.', 'Coupe : bar-riè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « lumière ».'),
    A('u3-inv-206', 2, T, 'Le menuisier mesure la planche avec un', 'm…tre', 'mètre', 'pliant.', 'Coupe : mè-tre. Devant la syllabe « tre » au e muet, on écrit è, comme dans « père ».'),
    A('u3-inv-207', 2, T, 'L\'', 'h…pital', 'hôpital', 'utilise des robots pour aider les chirurgiens.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « hospitalier ».'),
    A('u3-inv-208', 2, T, 'L\'', '…nergie', 'énergie', 'du soleil fait tourner le moteur.', 'Coupe : é-ner-gie. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-inv-209', 2, T, 'Au XVe', 'si…cle', 'siècle', ', Gutenberg invente l\'imprimerie à caractères mobiles.', 'Coupe : siè-cle. Devant la syllabe « cle » au e muet, on écrit è, comme dans « pièce ».'),
    A('u3-inv-210', 2, T, 'Ce soir, l\'ingénieur', 'ach…ve', 'achève', 'enfin son prototype.', 'Coupe : a-chè-ve. Devant la syllabe « ve » au e muet, on écrit è, comme dans « élève ».'),

    // Palier 3 : saisie, mots plus longs
    A('u3-inv-301', 3, T, 'L\'appareil photo', 'num…rique', 'numérique', 'a remplacé la pellicule.', 'Coupe : nu-mé-ri-que. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-inv-302', 3, T, 'Le', 'myst…re', 'mystère', 'des pyramides passionne les ingénieurs.', 'Coupe : mys-tè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « atmosphère ».'),
    A('u3-inv-303', 3, T, 'La journaliste mène une', 'enqu…te', 'enquête', 'sur les robots de demain.', 'C\'est un mot à mémoriser : comme « quête », le mot « enquête » porte un accent circonflexe.'),
    A('u3-inv-304', 3, T, 'Pour tracer un trait bien net, l\'architecte prend une', 'r…gle', 'règle', '.', 'Coupe : rè-gle. Devant la syllabe « gle » au e muet, on écrit è, comme dans « siècle ».'),
    A('u3-inv-305', 3, T, 'Le', 'd…tecteur', 'détecteur', 'de fumée sonne au moindre nuage gris.', 'Coupe : dé-tec-teur. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-inv-306', 3, T, 'Ce robot plie les', 'v…tements', 'vêtements', 'à toute vitesse.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « veste » et « vestiaire ».'),
    A('u3-inv-307', 3, T, 'Marie Curie est la', 'premi…re', 'première', 'femme à recevoir le prix Nobel.', 'Coupe : pre-miè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « barrière ».'),
    A('u3-inv-308', 3, T, 'Le robot de l\'', 'h…tel', 'hôtel', 'porte les valises jusqu\'aux chambres.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « hospitalité » et « hospitalier ».'),
    A('u3-inv-309', 3, T, 'Avec la machine à vapeur, la', 'r…volution', 'révolution', 'industrielle a transformé les ateliers.', 'Coupe : ré-vo-lu-tion. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-inv-310', 3, T, 'Sur l\'écran de navigation, une', 'fl…che', 'flèche', 'clignotante indique au robot le chemin le plus court.', 'Coupe : flè-che. Devant la syllabe « che » au e muet, on écrit è, comme dans « achève ».'),

    // Palier 4 : pièges, pas d'accent devant deux consonnes, et les accents qui changent
    A('u3-inv-401', 4, T, 'L\'inventeur', '…xplique', 'explique', 'son projet au public.', 'Piège ! Le e est suivi d\'un x, qui fait deux sons, « ks » : pas d\'accent, comme dans « exercice ».'),
    A('u3-inv-402', 4, T, 'Le vieux moteur est fait de', 'f…r', 'fer', '.', 'Piège ! Le r se prononce dans la même syllabe que le e : pas d\'accent, comme dans « mer ».'),
    A('u3-inv-403', 4, T, 'Le', 'v…rre', 'verre', 'du microscope est très fin.', 'Piège ! On entend « è », mais le e est suivi de deux r : pas d\'accent, comme dans « terre ».'),
    A('u3-inv-404', 4, T, 'L\'', '…ffet', 'effet', 'de l\'aimant étonne les enfants.', 'Piège ! On entend « é », mais le e est suivi de deux f : pas d\'accent, comme dans « effacer ».'),
    A('u3-inv-405', 4, T, 'Mes grands-parents écoutaient leurs chansons sur une', 'cass…tte', 'cassette', '.', 'Piège ! On entend « è », mais le e est suivi de deux t : pas d\'accent, comme dans « belle ».'),
    A('u3-inv-406', 4, T, 'Avant de peindre la maquette, la colle doit être bien', 's…che', 'sèche', '.', 'Piège ! « Sec » n\'a pas d\'accent, mais au féminin, devant la syllabe « che », on écrit è : sèche.'),
    A('u3-inv-407', 4, T, 'Le menuisier coupe une planche de', 'ch…ne', 'chêne', '.', 'Piège ! On entend « è », mais l\'arbre « chêne » prend un accent circonflexe. C\'est à mémoriser.'),
    A('u3-inv-408', 4, T, 'La savante pose une', 'qu…stion', 'question', 'à son assistant.', 'Piège ! Le e est suivi de s et t, et le s se dit dans la même syllabe, « ques » : pas d\'accent.'),
    A('u3-inv-409', 4, T, 'La', 's…rrure', 'serrure', 'de la porte s\'ouvre avec un code.', 'Piège ! Le e est suivi de deux r : il ne prend pas d\'accent, comme dans « verre » et « terre ».'),
    A('u3-inv-410', 4, T, 'Ce', 'd…ssin', 'dessin', 'de Léonard de Vinci montre une machine volante.', 'Piège ! On entend « é », mais le e est suivi de deux s : pas d\'accent, comme dans « dessert ».')
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant m, b, p
    B('u4-inv-101', 1, T, 'Thomas Edison a mis au point une', 'a…poule', 'ampoule', 'électrique qui dure longtemps.', 'Devant le p, on écrit m au lieu de n : une ampoule, comme une pompe.', ['anpoule', 'empoule', 'amppoule']),
    B('u4-inv-102', 1, T, 'La première', 'i…primerie', 'imprimerie', 'd\'Europe est née à Mayence, chez Gutenberg.', 'Devant le p, on écrit m au lieu de n : imprimerie, comme impossible.', ['inprimerie', 'emprimerie', 'imprimmerie']),
    B('u4-inv-103', 1, T, 'Une', 'po…pe', 'pompe', 'puissante vide les réservoirs du Nautilus.', 'Devant le p, on écrit m au lieu de n : une pompe, comme une ampoule.', ['ponpe', 'poumpe', 'pommpe']),
    B('u4-inv-104', 1, T, 'Le premier', 'ti…bre', 'timbre', 'postal a été créé en Angleterre en 1840.', 'Devant le b, on écrit m au lieu de n : un timbre, comme une jambe.', ['tinbre', 'teimbre', 'timbbre']),
    B('u4-inv-105', 1, T, 'Le robot de l\'usine sait', 'e…baller', 'emballer', 'les colis.', 'Devant le b, on écrit m au lieu de n : emballer, comme un timbre.', ['enballer', 'amballer', 'emmballer']),
    B('u4-inv-106', 1, T, 'Pour tracer un cercle parfait, on utilise un', 'co…pas', 'compas', '.', 'Devant le p, on écrit m au lieu de n : un compas, comme une pompe.', ['conpas', 'compat', 'kompas']),
    B('u4-inv-107', 1, T, 'La scientifique va', 'co…parer', 'comparer', 'les deux mesures.', 'Devant le p, on écrit m au lieu de n : comparer, comme un compas.', ['conparer', 'comparrer', 'compparer']),
    B('u4-inv-108', 1, T, 'La sirène de l\'', 'a…bulance', 'ambulance', 'prévient les voitures.', 'Devant le b, on écrit m au lieu de n : une ambulance, comme emballer.', ['anbulance', 'embulance', 'ambulence']),
    B('u4-inv-109', 1, T, 'Ce robot', 'se…ble', 'semble', 'presque vivant.', 'Devant le b, on écrit m au lieu de n : il semble, comme un timbre.', ['senble', 'sanble', 'sembble']),
    B('u4-inv-110', 1, T, 'Le téléphone s\'ouvre avec une', 'e…preinte', 'empreinte', 'de doigt.', 'Devant le p, on écrit m au lieu de n : une empreinte, comme une ampoule.', ['enpreinte', 'ampreinte', 'empreinde']),

    // Palier 2 : saisie
    B('u4-inv-201', 2, T, 'L\'architecte dessine un', 'i…meuble', 'immeuble', 'très haut.', 'Devant le m, on écrit m au lieu de n : immeuble, avec deux m.'),
    B('u4-inv-202', 2, T, 'Cette machine sait', 'a…plifier', 'amplifier', 'le son d\'une guitare.', 'Devant le p, on écrit m au lieu de n : amplifier, comme une ampoule.'),
    B('u4-inv-203', 2, T, 'Le robot peut', 'e…piler', 'empiler', 'les cubes sans les faire tomber.', 'Devant le p, on écrit m au lieu de n : empiler, comme une empreinte.'),
    B('u4-inv-204', 2, T, 'Les élèves veulent', 'co…prendre', 'comprendre', 'comment marche le moteur.', 'Devant le p, on écrit m au lieu de n : comprendre, comme comparer.'),
    B('u4-inv-205', 2, T, 'Ce', 'co…posant', 'composant', 'électronique est minuscule.', 'Devant le p, on écrit m au lieu de n : un composant, comme un compas.'),
    B('u4-inv-206', 2, T, 'Le laboratoire du photographe était une pièce', 'so…bre', 'sombre', '.', 'Devant le b, on écrit m au lieu de n : sombre, comme une ambulance.'),
    B('u4-inv-207', 2, T, 'L\'imprimeur étale l\'encre avec un', 'ta…pon', 'tampon', '.', 'Devant le p, on écrit m au lieu de n : un tampon, comme une pompe.'),
    B('u4-inv-208', 2, T, 'Le robot monte la', 'ra…pe', 'rampe', 'du garage.', 'Devant le p, on écrit m au lieu de n : une rampe, comme un tampon.'),
    B('u4-inv-209', 2, T, 'L\'atelier est rempli de', 'no…breux', 'nombreux', 'outils.', 'Devant le b, on écrit m au lieu de n : nombreux, comme sombre.'),
    B('u4-inv-210', 2, T, 'L\'inventeur va', 'e…prunter', 'emprunter', 'un livre sur les machines.', 'Devant le p, on écrit m au lieu de n : emprunter, comme empiler.'),

    // Palier 3 : saisie, mots plus longs
    B('u4-inv-301', 3, T, 'Faute de matériel, le savant', 'i…provise', 'improvise', 'une expérience.', 'Devant le p, on écrit m au lieu de n : improviser, comme imprimerie.'),
    B('u4-inv-302', 3, T, 'Le manteau', 'i…perméable', 'imperméable', 'doit son nom anglais à Charles Macintosh.', 'Devant le p, on écrit m au lieu de n : imperméable, comme improviser.'),
    B('u4-inv-303', 3, T, 'Sur la prise, un petit', 'sy…bole', 'symbole', 'montre l\'électricité.', 'Devant le b, on écrit m au lieu de n : un symbole. Ici, le m suit un y, mais la règle est la même.'),
    B('u4-inv-304', 3, T, 'L\'', 'e…brayage', 'embrayage', 'permet de changer de vitesse.', 'Devant le b, on écrit m au lieu de n : embrayage, comme emballer.'),
    B('u4-inv-305', 3, T, 'Le moteur de cette voiture de course est très', 'co…plexe', 'complexe', '.', 'Devant le p, on écrit m au lieu de n : complexe, comme comprendre.'),
    B('u4-inv-306', 3, T, 'Notre robot participe à une', 'co…pétition', 'compétition', 'au collège.', 'Devant le p, on écrit m au lieu de n : une compétition, comme un composant.'),
    B('u4-inv-307', 3, T, 'Le laboratoire va', 'e…ménager', 'emménager', 'dans un nouveau bâtiment.', 'Devant le m, on écrit m au lieu de n : emménager, avec deux m, comme immeuble.'),
    B('u4-inv-308', 3, T, 'Ce bouton donne une', 'i…pulsion', 'impulsion', 'au moteur.', 'Devant le p, on écrit m au lieu de n : une impulsion, comme imperméable.'),
    B('u4-inv-309', 3, T, 'Il ne reste qu\'un seul', 'exe…plaire', 'exemplaire', 'de ce très vieux livre imprimé.', 'Devant le p, on écrit m au lieu de n : un exemplaire, comme complexe.'),
    B('u4-inv-310', 3, T, 'Le robot cueille les', 'fra…boises', 'framboises', 'sans les écraser.', 'Devant le b, on écrit m au lieu de n : une framboise, comme une ambulance.'),

    // Palier 4 : pièges, l'exception bonbonne et le n devant les autres lettres
    B('u4-inv-401', 4, T, 'Le chimiste remplit une grande', 'bo…bonne', 'bonbonne', 'd\'eau.', 'Piège ! « Bonbonne » est une exception, comme « bonbon » : on garde le n devant le b.'),
    B('u4-inv-402', 4, T, 'Le premier avion était fragile ;', 'néa…moins', 'néanmoins', ', il a réussi à voler.', 'Piège ! « Néanmoins » est formé de « néant » et de « moins » : il garde le n devant le m. À mémoriser !'),
    B('u4-inv-403', 4, T, 'L\'', 'i…génieure', 'ingénieure', 'vérifie les calculs du pont.', 'Piège ! La lettre suivante est un g, pas m, b ou p : on écrit donc n, comme dans « un ange ».'),
    B('u4-inv-404', 4, T, 'Dans la montre, chaque', 'e…grenage', 'engrenage', 'fait tourner le suivant.', 'Piège ! La lettre suivante est un g, pas m, b ou p : on écrit donc n, comme dans « ingénieure ».'),
    B('u4-inv-405', 4, T, 'Nicolas Appert a inventé la', 'co…serve', 'conserve', 'pour garder les aliments.', 'Piège ! La lettre suivante est un s, pas m, b ou p : on écrit donc n, comme dans « ensemble ».'),
    B('u4-inv-406', 4, T, 'Le magnétophone sert à', 'e…registrer', 'enregistrer', 'la voix.', 'Piège ! La lettre suivante est un r, pas m, b ou p : on écrit donc n, comme dans « un enfant ».'),
    B('u4-inv-407', 4, T, 'Sur le toit, une', 'a…tenne', 'antenne', 'capte les ondes de la radio.', 'Piège ! La lettre suivante est un t, pas m, b ou p : on écrit presque toujours n, comme dans « une montagne ».'),
    B('u4-inv-408', 4, T, 'La', 'co…struction', 'construction', 'de la tour Eiffel a duré environ deux ans.', 'Piège ! La lettre suivante est un s, pas m, b ou p : on écrit donc n, comme dans « conserve ».'),
    B('u4-inv-409', 4, T, 'Le', 'co…ducteur', 'conducteur', 'du premier tramway sonne la cloche.', 'Piège ! La lettre suivante est un d, pas m, b ou p : on écrit donc n, comme dans « un ange ».'),
    B('u4-inv-410', 4, T, 'L\'', 'i…formatique', 'informatique', 'est née avec les premiers ordinateurs.', 'Piège ! Devant le f, on écrit n, pas m : informatique. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.')
  ]);
})();
