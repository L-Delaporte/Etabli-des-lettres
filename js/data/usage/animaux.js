/** Thème animaux : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'animaux';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, un mot de la famille ou le féminin réveille la lettre muette
    M('u1-ani-101', 1, T, 'Le', 'cha…', 'chat', 'de la ferme dort au soleil sur la paille.', 'Pense à « chaton », le petit du chat : on y entend le t. Le mot « chat » finit donc par un t muet.', ['chas', 'chah', 'cha']),
    M('u1-ani-102', 1, T, 'Un', 'rena…', 'renard', 'roux traverse le champ en silence.', 'Pense à « renarde » et à « renardeau » : on y entend le d. Le mot « renard » finit donc par un d muet.', ['renart', 'renars', 'renar']),
    M('u1-ani-103', 1, T, 'Le petit veau boit le', 'lai…', 'lait', 'de sa mère.', 'Pense au « laitier », qui vend le lait : on y entend le t. Le mot « lait » finit donc par un t muet.', ['laie', 'laid', 'lais']),
    M('u1-ani-104', 1, T, 'Le castor coupe les branches avec ses', 'den…s', 'dents', 'orange.', 'Pense au « dentiste », qui soigne les dents : on y entend le t. On écrit donc « dents » avec un t muet.', ['dens', 'dends', 'dans']),
    M('u1-ani-105', 1, T, 'Ce perroquet', 'bava…', 'bavard', 'répète tous les mots du soigneur.', 'Au féminin, on dit « bavarde », et on dit aussi « bavarder » : le d s\'entend. « Bavard » finit par un d muet.', ['bavart', 'bavars', 'bavar']),
    M('u1-ani-106', 1, T, 'Le', 'gro…', 'gros', 'hippopotame se rafraîchit dans la rivière.', 'Au féminin, on dit « grosse » : on entend le s. Au masculin, « gros » garde donc un s muet.', ['grot', 'groc', 'gro']),
    M('u1-ani-107', 1, T, 'Le cheval part au', 'galo…', 'galop', 'dans la prairie.', 'Pense au verbe « galoper » : on y entend le p. Le mot « galop » finit donc par un p muet.', ['galot', 'galos', 'galo']),
    M('u1-ani-108', 1, T, 'Un lézard', 'ver…', 'vert', 'se cache entre deux pierres.', 'Au féminin, on dit « verte » : le t s\'entend. Au masculin, « vert » garde donc un t muet.', ['vers', 'verd', 'ver']),
    M('u1-ani-109', 1, T, 'Le chiot est tout', 'conten…', 'content', 'de revoir son maître.', 'Au féminin, on dit « contente » : on entend le t. Le mot « content » finit donc par un t muet.', ['contens', 'contend', 'conten']),
    M('u1-ani-110', 1, T, 'Dans la grange, un', 'ra…', 'rat', 'grignote un grain de blé.', 'Pense au « raton », le petit du rat : on y entend le t. Le mot « rat » finit donc par un t muet.', ['ras', 'rad', 'ra']),

    // Palier 2 : saisie, le mot de la famille est facile à trouver
    M('u1-ani-201', 2, T, 'La tortue avance d\'un pas', 'len…', 'lent', 'vers la salade.', 'Au féminin, on dit « lente », et on dit aussi « lentement » : le t s\'entend. « Lent » finit par un t muet.'),
    M('u1-ani-202', 2, T, 'Les canetons marchent en', 'ran…', 'rang', 'derrière leur maman cane.', 'Pense au verbe « ranger » : on y entend le g. Le mot « rang » finit donc par un g muet.'),
    M('u1-ani-203', 2, T, 'Le poney avance au', 'tro…', 'trot', 'autour du manège.', 'Pense au verbe « trotter » : on y entend le t. Le mot « trot » finit donc par un t muet.'),
    M('u1-ani-204', 2, T, 'Le héron attend patiemment au', 'bor…', 'bord', 'de l\'étang.', 'Pense au verbe « border » : on y entend le d. Le mot « bord » finit donc par un d muet.'),
    M('u1-ani-205', 2, T, 'Au lever du jour, le', 'chan…', 'chant', 'du merle réveille la ferme.', 'Pense au verbe « chanter » : on y entend le t. Le mot « chant » finit donc par un t muet.'),
    M('u1-ani-206', 2, T, 'Le pic tape sur le', 'boi…', 'bois', 'pour trouver des insectes.', 'Pense à un chemin « boisé », plein d\'arbres : on y entend le s. Le mot « bois » finit donc par un s muet.'),
    M('u1-ani-207', 2, T, 'L\'ours polaire a un pelage', 'épai…', 'épais', 'qui le protège du froid.', 'Au féminin, on dit « épaisse », et on dit aussi « épaisseur » : le s s\'entend. « Épais » garde un s muet.'),
    M('u1-ani-208', 2, T, 'Le hibou part chasser', 'tar…', 'tard', 'dans la nuit.', 'Pense au verbe « tarder » et à l\'adjectif « tardif » : on y entend le d. Le mot « tard » finit donc par un d muet.'),
    M('u1-ani-209', 2, T, 'Le bœuf est assez', 'for…', 'fort', 'pour tirer une charrette.', 'Au féminin, on dit « forte » : le t s\'entend. Au masculin, « fort » garde donc un t muet.'),
    M('u1-ani-210', 2, T, 'L\'ourson', 'gourman…', 'gourmand', 'plonge sa patte dans le miel.', 'Au féminin, on dit « gourmande » : on entend le d. Le mot « gourmand » finit donc par un d muet.'),

    // Palier 3 : saisie, le mot de la famille demande plus de réflexion
    M('u1-ani-301', 3, T, 'Une petite', 'souri…', 'souris', 'grise sort de son trou.', 'Pense au « souriceau », le petit de la souris : on y entend le s. Le mot « souris » finit donc par un s muet.'),
    M('u1-ani-302', 3, T, 'Le', 'léza…', 'lézard', 'se chauffe sur un mur tout chaud.', 'Pense au verbe « lézarder », se reposer au soleil : on y entend le d. « Lézard » finit donc par un d muet.'),
    M('u1-ani-303', 3, T, 'Après sa promenade, le lion prend un long', 'repo…', 'repos', 'à l\'ombre.', 'Pense au verbe « reposer » : on y entend le s, qui chante « z ». Le mot « repos » finit donc par un s muet.'),
    M('u1-ani-304', 3, T, 'Le cœur minuscule du colibri fait circuler son', 'san…', 'sang', 'à une vitesse étonnante.', 'Pense à « sanguin », comme dans « vaisseau sanguin » : on y entend le g. Le mot « sang » finit donc par un g muet.'),
    M('u1-ani-305', 3, T, 'Chaque printemps, la cigogne fait son nid sur le', 'toi…', 'toit', 'de l\'école.', 'Pense à la « toiture », l\'ensemble du toit : on y entend le t. Le mot « toit » finit donc par un t muet.'),
    M('u1-ani-306', 3, T, 'Le hamster cache un', 'ta…', 'tas', 'de graines dans sa cage.', 'Pense au verbe « tasser », serrer en tas : on y entend le s. Le mot « tas » finit donc par un s muet.'),
    M('u1-ani-307', 3, T, 'La chouette a un', 'rega…', 'regard', 'perçant qui voit dans le noir.', 'Pense au verbe « regarder » : on y entend le d. Le mot « regard » finit donc par un d muet.'),
    M('u1-ani-308', 3, T, 'Le cygne se laisse porter par le', 'flo…', 'flot', 'de la rivière.', 'Pense au verbe « flotter » : on y entend le t. Le mot « flot » finit donc par un t muet.'),
    M('u1-ani-309', 3, T, 'Pour défendre la ruche, l\'abeille plante son', 'dar…', 'dard', 'dans la peau de l\'intrus.', 'Pense au verbe « darder », lancer vivement comme une flèche : on y entend le d. « Dard » finit donc par un d muet.'),
    M('u1-ani-310', 3, T, 'D\'un', 'bon…', 'bond', 'prodigieux, le kangourou franchit la haute clôture.', 'Pense au verbe « bondir » : on y entend le d. Ne confonds pas avec « bon » : le saut s\'écrit « bond », avec un d muet.'),

    // Palier 4 : pièges, les mots à mémoriser et les familles qui trompent
    M('u1-ani-401', 4, T, 'Les oisillons attendent leurs parents dans le', 'ni…', 'nid', 'douillet.', 'Le mot « nid » finit par un d muet, comme « nidifier », faire son nid. C\'est un mot à mémoriser.'),
    M('u1-ani-402', 4, T, 'Parmi tous les animaux marins, le dauphin reste mon animal', 'favor…', 'favori', '.', 'Piège ! On dit « favorite » au féminin, mais le masculin « favori » s\'écrit sans t. C\'est l\'exception de la carte.'),
    M('u1-ani-403', 4, T, 'Le lapin trouve un', 'abr…', 'abri', 'sous la haie.', 'Piège ! Le verbe « abriter » a un t, mais le nom « abri » finit par un i, sans lettre muette.'),
    M('u1-ani-404', 4, T, 'La', 'brebi…', 'brebis', 'broute l\'herbe fraîche du pré.', 'Piège ! On n\'entend rien à la fin, et aucun mot de la famille n\'aide : « brebis » prend un s. À mémoriser.'),
    M('u1-ani-405', 4, T, 'Une', 'perdri…', 'perdrix', 'picore des graines au bord du champ.', 'Piège ! « Perdrix » finit par un x muet, comme « prix ». C\'est un mot à mémoriser.'),
    M('u1-ani-406', 4, T, 'Loin d\'être sale, le', 'por…', 'porc', 'se roule dans la boue pour protéger sa peau du soleil.', 'Piège ! Pense au « porcelet », le petit du porc : on y entend le c. « Porc » finit donc par un c muet.'),
    M('u1-ani-407', 4, T, 'L\'', 'escargo…', 'escargot', 'sort ses cornes après la pluie.', 'Piège ! « Escargot » finit par un t muet que l\'on n\'entend jamais. Retiens-le comme « mot » et « pot ».'),
    M('u1-ani-408', 4, T, 'Dans la forêt, le', 'cer…', 'cerf', 'porte de grands bois sur la tête.', 'Piège ! Le f de « cerf » est souvent muet, et aucun mot courant de la famille ne l\'aide. À mémoriser.'),
    M('u1-ani-409', 4, T, 'Le', 'crapau…', 'crapaud', 'chante le soir au bord de la mare.', 'Piège ! « Crapaud » finit par un d muet, comme « chaud ». C\'est un mot à mémoriser.'),
    M('u1-ani-410', 4, T, 'À midi, le soigneur sert le', 'repa…', 'repas', 'des otaries.', 'Piège ! « Repas » finit par un s muet, comme « pas ». Aucun mot de la famille ne l\'aide : à mémoriser.')
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, ef-, of- et les fins -elle, -ette, -onne
    D('u2-ani-101', 1, T, 'Le soigneur', 'a…orte', 'apporte', 'du foin aux girafes.', 'Au début du mot, ap- double souvent le p : apporter, comme dans « porter » avec ap- devant.', ['aporte', 'aportte', 'apportte']),
    D('u2-ani-102', 1, T, 'Une', 'chou…e', 'chouette', 'hulule dans le vieux chêne.', 'La fin -ette double le t : chouette. On entend « è » devant les deux t, comme dans « nette ».', ['chouete', 'chouètte', 'chouète']),
    D('u2-ani-103', 1, T, 'La', 'bele…e', 'belette', 'court le long du mur de pierres.', 'La fin -ette double le t : belette. Les deux t font chanter le e en « è ».', ['belète', 'belete', 'belettte']),
    D('u2-ani-104', 1, T, 'La', 'lio…e', 'lionne', 'veille sur ses petits dans la savane.', 'Lion → lionne : au féminin, -on devient -onne avec deux n, comme bon → bonne.', ['lione', 'liaune', 'lionnne']),
    D('u2-ani-105', 1, T, 'La chauve-souris s\'', 'a…roche', 'accroche', 'à la branche pour dormir.', 'Au début du mot, ac- double souvent le c : accrocher, comme « crochet » avec ac- devant.', ['acroche', 'acrroche', 'akroche']),
    D('u2-ani-106', 1, T, 'Le saumon fait un gros', 'e…ort', 'effort', 'pour remonter la rivière.', 'Au début du mot, ef- double souvent le f : un effort, comme effacer. On écrit e, puis deux f.', ['éfort', 'efort', 'effor']),
    D('u2-ani-107', 1, T, 'Le manchot', 'o…re', 'offre', 'un joli caillou à sa compagne.', 'Au début du mot, of- double souvent le f : offrir, il offre. On écrit o, puis deux f.', ['ofre', 'ofrre', 'auffre']),
    D('u2-ani-108', 1, T, 'L\'', 'hironde…e', 'hirondelle', 'revient au printemps sous le toit de la grange.', 'La fin -elle double le l : hirondelle. On entend « è » devant les deux l, comme dans « belle ».', ['hirondèle', 'hirondele', 'hirondel']),
    D('u2-ani-109', 1, T, 'La', 'gaze…e', 'gazelle', 'bondit très haut dans la savane.', 'La fin -elle double le l : gazelle. Les deux l font chanter le e en « è », comme dans « belle ».', ['gazèle', 'gazele', 'gazell']),
    D('u2-ani-110', 1, T, 'Une', 'mou…e', 'mouette', 'plane au-dessus des bateaux du port.', 'La fin -ette double le t : mouette, comme chouette. On entend « è » devant les deux t.', ['mouete', 'mouètte', 'mouète']),

    // Palier 2 : saisie, les mêmes débuts et les mêmes fins
    D('u2-ani-201', 2, T, 'La brebis', 'a…elle', 'appelle', 'son agneau en bêlant.', 'Au début du mot, ap- double le p : appeler, elle appelle. Et devant le e muet, le l double aussi.'),
    D('u2-ani-202', 2, T, 'Le refuge', 'a…ueille', 'accueille', 'les hérissons pendant l\'hiver.', 'Au début du mot, ac- double souvent le c : accueillir, il accueille, comme accrocher.'),
    D('u2-ani-203', 2, T, 'Notre', 'chie…e', 'chienne', 'a eu quatre chiots tout ronds.', 'Chien → chienne : au féminin, le n double, comme lion → lionne. On écrit donc deux n.'),
    D('u2-ani-204', 2, T, 'Une', 'tourtere…e', 'tourterelle', 'roucoule sur le rebord de la fenêtre.', 'La fin -elle double le l : tourterelle. On entend « è » devant les deux l, comme dans « belle ».'),
    D('u2-ani-205', 2, T, 'Une', 'coccine…e', 'coccinelle', 'se pose sur ma main.', 'La fin -elle double le l : coccinelle. Les deux l font chanter le e en « è ».'),
    D('u2-ani-206', 2, T, 'Le vent', 'e…ace', 'efface', 'les traces du lièvre dans la neige.', 'Au début du mot, ef- double souvent le f : effacer, il efface. C\'est l\'exemple de la carte.'),
    D('u2-ani-207', 2, T, 'Le jeune singe', 'a…rend', 'apprend', 'à grimper avec sa mère.', 'Au début du mot, ap- double souvent le p : apprendre, il apprend, comme apporter.'),
    D('u2-ani-208', 2, T, 'Cette jument a une', 'be…e', 'belle', 'crinière blonde.', 'Pense au masculin « bel » : bel → belle. Au féminin, le l double, et on entend « è ».'),
    D('u2-ani-209', 2, T, 'Chaque matin, la vache', 'do…e', 'donne', 'du lait au fermier.', 'Dans « donne », la fin -onne prend deux n, comme dans « bonne » et « lionne ».'),
    D('u2-ani-210', 2, T, 'L\'écureuil cache une', 'noise…e', 'noisette', 'au pied du sapin.', 'La fin -ette double le t : noisette. On entend « è » devant les deux t, comme dans « chouette ».'),

    // Palier 3 : saisie, des mots plus longs
    D('u2-ani-301', 3, T, 'La cane', 'a…ompagne', 'accompagne', 'ses canetons jusqu\'à la mare.', 'Au début du mot, ac- double souvent le c : accompagner, comme accrocher et accueillir.'),
    D('u2-ani-302', 3, T, 'Avec beaucoup de patience, le Petit Prince va', 'a…rivoiser', 'apprivoiser', 'le renard.', 'Au début du mot, ap- double souvent le p : apprivoiser, comme apprendre et apporter.'),
    D('u2-ani-303', 3, T, 'Le chat est un chasseur de souris très', 'e…icace', 'efficace', '.', 'Au début du mot, ef- double souvent le f : efficace, comme effort et effacer.'),
    D('u2-ani-304', 3, T, 'La', 'sautere…e', 'sauterelle', 'saute d\'un brin d\'herbe à l\'autre.', 'La fin -elle double le l : sauterelle. Les deux l font chanter le e en « è », comme dans « belle ».'),
    D('u2-ani-305', 3, T, 'Au bord du ruisseau, une', 'bergero…e', 'bergeronnette', 'agite sans cesse sa longue queue.', 'Deux indices à combiner : -onne double le n, comme dans « bonne », et -ette double le t. On écrit donc bergeronnette.'),
    D('u2-ani-306', 3, T, 'La gazelle de Thomson est une', 'champio…e', 'championne', 'de vitesse.', 'Champion → championne : au féminin, -on devient -onne avec deux n, comme lion → lionne.'),
    D('u2-ani-307', 3, T, 'Le paon fait la roue devant la', 'feme…e', 'femelle', '.', 'La fin -elle double le l : femelle. Le deuxième e se dit « è » devant les deux l.'),
    D('u2-ani-308', 3, T, 'Les poussins', 'a…ourent', 'accourent', 'quand la fermière apporte le grain.', 'Au début du mot, ac- double souvent le c : accourir, ils accourent, comme accompagner.'),
    D('u2-ani-309', 3, T, 'Une', 'fauve…e', 'fauvette', 'sautille entre les ronces du jardin.', 'La fin -ette double le t : fauvette. On entend « è » devant les deux t, comme dans « noisette ».'),
    D('u2-ani-310', 3, T, 'Le papillon', 'e…leure', 'effleure', 'les pétales de la rose.', 'Au début du mot, ef- double souvent le f : effleurer, il effleure, comme effacer.'),

    // Palier 4 : pièges, les exceptions et les familles qui ne doublent pas pareil
    D('u2-ani-401', 4, T, 'Du haut de la colline, on', 'a…erçoit', 'aperçoit', 'un aigle qui plane.', 'Piège ! « Apercevoir » est une exception de la carte : un seul p, même s\'il commence par ap-.'),
    D('u2-ani-402', 4, T, 'La soigneuse', 'a…aise', 'apaise', 'le poulain agité en lui parlant doucement.', 'Piège ! « Apaiser » est une exception de la carte : un seul p. Pense à « la paix ».'),
    D('u2-ani-403', 4, T, 'La girafe mange les feuilles de l\'', 'a…acia', 'acacia', '.', 'Piège ! « Acacia » est une exception de la carte : un seul c, même s\'il commence par ac-.'),
    D('u2-ani-404', 4, T, 'Le paon pousse un cri très', 'so…ore', 'sonore', '.', 'Piège ! On écrit « sonner » avec deux n, mais « sonore » n\'en a qu\'un. C\'est le piège de la carte.'),
    D('u2-ani-405', 4, T, 'Le', 'lio…ceau', 'lionceau', 'joue avec la queue de sa mère.', 'Piège ! « Lionne » a deux n, mais le petit, le « lionceau », n\'en a qu\'un.'),
    D('u2-ani-406', 4, T, 'Le', 'cha…on', 'chaton', 'joue avec une pelote de laine.', 'Piège ! « Chatte » prend deux t, mais « chaton » n\'en a qu\'un. La famille ne double pas pareil.'),
    D('u2-ani-407', 4, T, 'L\'', 'a…iculteur', 'apiculteur', 'récolte le miel de ses ruches.', 'Piège ! Ici, ap- ne double pas : « apiculteur » vient du latin « apis », abeille. Un seul p, à mémoriser.'),
    D('u2-ani-408', 4, T, 'Le singe saute de branche en branche comme un', 'a…robate', 'acrobate', '.', 'Piège ! « Acrobate » commence par ac-, mais ne prend qu\'un c, comme « acacia ». À mémoriser.'),
    D('u2-ani-409', 4, T, 'La', 'gira…e', 'girafe', 'tend son long cou vers les feuilles.', 'Piège ! Un seul f dans « girafe », comme dans « carafe ». C\'est un mot à mémoriser.'),
    D('u2-ani-410', 4, T, 'La', 'lapi…e', 'lapine', 'nourrit ses petits au fond du terrier.', 'Piège ! Lapin → lapine : un seul n, comme cousin → cousine. On ne double pas comme dans « chienne ».')
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é en fin de syllabe, è devant une syllabe muette, ê de la famille
    A('u3-ani-101', 1, T, 'Mowgli écoute Hathi, le vieil', 'él…phant', 'éléphant', 'de la jungle.', 'Coupe en syllabes : é-lé-phant. Chaque e finit sa syllabe et se dit « é » : il prend un accent aigu.', ['élephant', 'élèphant', 'élêphant']),
    A('u3-ani-102', 1, T, 'Cette petite', 'b…te', 'bête', 'à six pattes est une fourmi.', 'Pense à « bestiole », une petite bête : le s ancien revient. Il est remplacé par l\'accent circonflexe.', ['bete', 'bète', 'béte']),
    A('u3-ani-103', 1, T, 'Le', 'z…bre', 'zèbre', 'a des rayures noires et blanches.', 'Coupe en syllabes : zè-bre. La syllabe d\'après a un e muet, donc on met un accent grave, comme pè-re.', ['zébre', 'zebre', 'zêbre']),
    A('u3-ani-104', 1, T, 'Le', 'h…risson', 'hérisson', 'se roule en boule dans les feuilles.', 'Coupe en syllabes : hé-ris-son. Le e finit sa syllabe et se dit « é » : il prend un accent aigu.', ['herisson', 'hèrisson', 'hêrisson']),
    A('u3-ani-105', 1, T, 'La', 'ch…vre', 'chèvre', 'grimpe sur les rochers de la montagne.', 'Coupe en syllabes : chè-vre. Après, il y a une syllabe avec un e muet : on écrit è, accent grave.', ['chévre', 'chevre', 'chêvre']),
    A('u3-ani-106', 1, T, 'Le', 'li…vre', 'lièvre', 'court très vite dans les champs.', 'Coupe en syllabes : liè-vre. La dernière syllabe a un e muet, donc on met un accent grave, comme chè-vre.', ['liévre', 'lievre', 'liêvre']),
    A('u3-ani-107', 1, T, 'La loutre nage dans la', 'rivi…re', 'rivière', 'en faisant des pirouettes.', 'Coupe en syllabes : ri-viè-re. Devant la syllabe « re » au e muet, on écrit è : c\'est l\'exemple de la carte.', ['riviére', 'riviere', 'rivire']),
    A('u3-ani-108', 1, T, 'L\'', '…cureuil', 'écureuil', 'saute de branche en branche.', 'Coupe en syllabes : é-cu-reuil. Le e finit la première syllabe et se dit « é » : accent aigu.', ['ecureuil', 'ècureuil', 'êcureuil']),
    A('u3-ani-109', 1, T, 'Les vaches broutent tranquillement dans le', 'pr…', 'pré', 'vert.', 'Le e finit le mot et se prononce « é » : il prend un accent aigu. On écrit donc « pré ».', ['pre', 'prè', 'prés']),
    A('u3-ani-110', 1, T, 'Le', 'v…térinaire', 'vétérinaire', 'soigne la patte du chien.', 'Coupe en syllabes : vé-té-ri-naire. Les deux e finissent leur syllabe et se disent « é » : accent aigu.', ['vètérinaire', 'vetérinaire', 'vêtérinaire']),

    // Palier 2 : saisie, è devant une syllabe muette et é en fin de syllabe
    A('u3-ani-201', 2, T, 'La', 'fourmili…re', 'fourmilière', 'grouille de petites ouvrières.', 'Coupe en syllabes : four-mi-liè-re. Devant la syllabe « re » au e muet, on écrit è, accent grave.'),
    A('u3-ani-202', 2, T, 'La', 'm…re', 'mère', 'kangourou porte son petit dans sa poche.', 'Coupe en syllabes : mè-re. La syllabe d\'après a un e muet, donc on met un accent grave.'),
    A('u3-ani-203', 2, T, 'Chez les manchots empereurs, le', 'p…re', 'père', 'garde l\'œuf au chaud sur ses pattes.', 'Coupe en syllabes : pè-re. C\'est l\'exemple de la carte : devant un e muet, on écrit è.'),
    A('u3-ani-204', 2, T, 'Le', 'b…lier', 'bélier', 'a de grosses cornes enroulées.', 'Coupe en syllabes : bé-lier. Le e finit sa syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-ani-205', 2, T, 'Le soir, les vaches rentrent à l\'', '…table', 'étable', '.', 'Coupe en syllabes : é-ta-ble. Le e finit la première syllabe et se dit « é » : accent aigu.'),
    A('u3-ani-206', 2, T, 'Une', 'araign…e', 'araignée', 'tisse sa toile entre deux branches.', 'Coupe en syllabes : a-rai-gnée. Le son « é » de la fin s\'écrit é, suivi d\'un e muet comme dans « fée ».'),
    A('u3-ani-207', 2, T, 'Le renardeau dort au fond de sa', 'tani…re', 'tanière', '.', 'Coupe en syllabes : ta-niè-re. Devant la syllabe « re » au e muet, on écrit è, accent grave.'),
    A('u3-ani-208', 2, T, 'La', 'panth…re', 'panthère', 'grimpe dans l\'arbre avec agilité.', 'Coupe en syllabes : pan-thè-re. La dernière syllabe a un e muet, donc on met un accent grave.'),
    A('u3-ani-209', 2, T, 'La', 'fermi…re', 'fermière', 'ramasse les œufs dans le poulailler.', 'Coupe en syllabes : fer-miè-re. Devant la syllabe « re » au e muet, on écrit è, comme ri-viè-re.'),
    A('u3-ani-210', 2, T, 'Dans la mare, le', 't…tard', 'têtard', 'deviendra bientôt une grenouille.', '« Têtard » vient de « tête » : le petit a une grosse tête ronde. Il garde l\'accent circonflexe de « tête ».'),

    // Palier 3 : saisie, l'accent circonflexe qui remplace un ancien s
    A('u3-ani-301', 3, T, 'Le cerf vit au cœur de la', 'for…t', 'forêt', '.', 'Pense au « forestier », qui s\'occupe des bois : le s ancien revient. Dans « forêt », il devient ê.'),
    A('u3-ani-302', 3, T, 'Les tortues soignées à l\'', 'h…pital', 'hôpital', 'des animaux repartent en pleine forme.', 'Pense à « hospitalier » : le s ancien revient après le o. Dans « hôpital », il devient ô.'),
    A('u3-ani-303', 3, T, 'Pour l\'arrivée des agneaux, toute la ferme est en', 'f…te', 'fête', '.', 'Pense au « festin » et au « festival » : le s ancien revient. Dans « fête », il devient ê.'),
    A('u3-ani-304', 3, T, 'Le paon', 'm…le', 'mâle', 'déploie sa queue pour plaire à la femelle.', 'Pense à « masculin » : le s ancien revient après le a. Dans « mâle », il devient â.'),
    A('u3-ani-305', 3, T, 'Les dinosaures sont les', 'anc…tres', 'ancêtres', 'des oiseaux.', 'Pense à « ancestral », qui vient des ancêtres : le s ancien revient. Dans « ancêtres », il devient ê.'),
    A('u3-ani-306', 3, T, 'Les phoques se reposent sur les rochers de la', 'c…te', 'côte', '.', 'Pense au verbe « accoster », arriver à la côte en bateau : le s revient. Dans « côte », il devient ô.'),
    A('u3-ani-307', 3, T, 'Le coq dresse fièrement sa', 'cr…te', 'crête', 'rouge.', 'Autrefois, on écrivait « creste », avec un s. Ce s a disparu et l\'accent circonflexe l\'a remplacé.'),
    A('u3-ani-308', 3, T, 'Une', 'gu…pe', 'guêpe', 'tourne autour du pot de confiture.', 'Autrefois, on écrivait « guespe », avec un s. Ce s a disparu : l\'accent circonflexe le remplace.'),
    A('u3-ani-309', 3, T, 'Le pic creuse son nid dans le tronc du', 'ch…ne', 'chêne', '.', 'Autrefois, on écrivait « chesne », avec un s. Ce s a disparu et l\'accent circonflexe l\'a remplacé.'),
    A('u3-ani-310', 3, T, 'L\'', '…crevisse', 'écrevisse', 'se cache sous les pierres du ruisseau.', 'Coupe en syllabes : é-cre-visse. Le premier e finit sa syllabe et se dit « é » ; le deuxième est muet.'),

    // Palier 4 : pièges, pas d'accent devant deux consonnes ou une consonne prononcée
    A('u3-ani-401', 4, T, 'Le', 'p…rroquet', 'perroquet', 'répète les mots de la petite fille.', 'Piège ! Le e est suivi de deux r : pas d\'accent. On l\'entend pourtant « è », comme dans « terre ».'),
    A('u3-ani-402', 4, T, 'Un', 'm…rle', 'merle', 'siffle sur la branche du cerisier.', 'Piège ! Coupe en syllabes : mer-le. Le r se prononce dans la même syllabe que le e : pas d\'accent.'),
    A('u3-ani-403', 4, T, 'Le', 's…rpent', 'serpent', 'se chauffe au soleil sur un rocher.', 'Piège ! Coupe en syllabes : ser-pent. Le r se prononce dans la syllabe du e : pas d\'accent, comme « mer ».'),
    A('u3-ani-404', 4, T, 'La libellule est un', 'ins…cte', 'insecte', 'aux ailes brillantes.', 'Piège ! Coupe en syllabes : in-sec-te. Le c se prononce dans la syllabe du e : pas d\'accent, comme « sec ».'),
    A('u3-ani-405', 4, T, 'Le lapin de garenne sort de son', 't…rrier', 'terrier', 'au coucher du soleil.', 'Piège ! Le e est suivi de deux r : pas d\'accent. C\'est la règle de la carte, comme dans « belle ».'),
    A('u3-ani-406', 4, T, 'Un', 'ch…vreuil', 'chevreuil', 'traverse la clairière d\'un bond léger.', 'Piège ! Contrairement à « chèvre », on dit « che-vreuil » avec un e muet : pas d\'accent.'),
    A('u3-ani-407', 4, T, 'La', 'ch…nille', 'chenille', 'grignote une feuille de chou.', 'Piège ! On dit « che-nille », le e est muet, on l\'entend à peine : il ne prend pas d\'accent.'),
    A('u3-ani-408', 4, T, 'Le toucan a un', 'b…c', 'bec', 'jaune et orange.', 'Piège ! Le c se prononce juste après le e, dans la même syllabe : pas d\'accent, comme dans « sec ».'),
    A('u3-ani-409', 4, T, 'Mon oncle travaille dans un', 'él…vage', 'élevage', 'de chèvres en montagne.', 'Piège ! On dit é-le-vage : le premier e se dit « é », mais le deuxième est muet et reste sans accent.'),
    A('u3-ani-410', 4, T, 'La poule picore un', 'v…r', 'ver', 'dans la terre du jardin.', 'Piège ! Le r se prononce juste après le e, dans la même syllabe : pas d\'accent, comme dans « mer ».')
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant b et p
    B('u4-ani-101', 1, T, 'Ysengrin le loup se repose à l\'', 'o…bre', 'ombre', 'd\'un grand arbre.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m au lieu de n : une ombre.', ['onbre', 'hombre', 'ombbre']),
    B('u4-ani-102', 1, T, 'Le gorille tape sur sa poitrine comme sur un', 'ta…bour', 'tambour', '.', 'Après le « an », il y a un b. Devant b, on écrit m : un tambour, comme une jambe.', ['tanbour', 'tembour', 'tamboure']),
    B('u4-ani-103', 1, T, 'Les moutons broutent l\'herbe du', 'cha…p', 'champ', 'voisin.', 'Le mot finit par un p muet. Devant ce p, on écrit m au lieu de n : un champ, comme une lampe.', ['chanp', 'chemp', 'champt']),
    B('u4-ani-104', 1, T, 'L\'éléphant aspire l\'eau avec sa', 'tro…pe', 'trompe', '.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m au lieu de n : une trompe.', ['tronpe', 'trompre', 'tromppe']),
    B('u4-ani-105', 1, T, 'Une', 'colo…be', 'colombe', 'blanche roucoule sur la place.', 'Après le « on », il y a un b. Devant b, on écrit m : une colombe, comme une ombre.', ['colonbe', 'collombe', 'colombre']),
    B('u4-ani-106', 1, T, 'Les flamants roses sont très', 'no…breux', 'nombreux', 'sur l\'étang.', 'Après le « on », il y a un b. Devant b, on écrit m : nombreux, comme « un nombre ».', ['nonbreux', 'nombreu', 'nombraux']),
    B('u4-ani-107', 1, T, 'L\'ours brun adore cueillir les', 'fra…boises', 'framboises', 'sauvages.', 'Regarde la lettre qui suit le « an » : c\'est un b. Devant b, on écrit m : des framboises.', ['franboises', 'frambroises', 'framboisses']),
    B('u4-ani-108', 1, T, 'Le', 'chi…panzé', 'chimpanzé', 'casse des noix avec une pierre.', 'Après le « in », il y a un p. Devant p, on écrit m : chimpanzé, comme dans « simple ».', ['chinpanzé', 'chimpansé', 'chimpenzé']),
    B('u4-ani-109', 1, T, 'Le', 'lo…bric', 'lombric', 'creuse des galeries dans la terre du potager.', 'Après le « on », il y a un b. Devant b, on écrit m : un lombric, comme une colombe.', ['lonbric', 'lombrique', 'lombrik']),
    B('u4-ani-110', 1, T, 'Le panda passe sa journée à mâcher du', 'ba…bou', 'bambou', '.', 'Après le « an », il y a un b. Devant b, on écrit m : du bambou, comme un tambour.', ['banbou', 'bembou', 'bambout']),

    // Palier 2 : saisie, m devant m, b, p
    B('u4-ani-201', 2, T, 'Le berger', 'e…mène', 'emmène', 'ses moutons à la montagne.', 'Regarde la lettre qui suit : c\'est un m. Devant m, on écrit m : emmener, c\'est l\'exemple de la carte.'),
    B('u4-ani-202', 2, T, 'La couleuvre', 'ra…pe', 'rampe', 'sans bruit entre les herbes.', 'Après le « an », il y a un p. Devant p, on écrit m : elle rampe, comme une lampe.'),
    B('u4-ani-203', 2, T, 'Chaque matin, le soigneur', 'co…pte', 'compte', 'les flamants roses du bassin.', 'Après le « on », il y a un p, même s\'il ne s\'entend pas. Devant p, on écrit m : il compte.'),
    B('u4-ani-204', 2, T, 'Le canard', 'tre…pe', 'trempe', 'sa tête dans la mare.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m au lieu de n : il trempe.'),
    B('u4-ani-205', 2, T, 'À la course, le guépard est', 'i…battable', 'imbattable', '.', 'Après le « i », il y a un b. Devant b, on écrit m : imbattable, comme impossible devant le p.'),
    B('u4-ani-206', 2, T, 'La chauve-souris dort dans une grotte', 'so…bre', 'sombre', '.', 'Après le « on », il y a un b. Devant b, on écrit m : sombre, comme une ombre.'),
    B('u4-ani-207', 2, T, 'Le koala aime', 'gri…per', 'grimper', 'en haut des eucalyptus.', 'Après le « in », il y a un p. Devant p, on écrit m : grimper, comme dans « simple ».'),
    B('u4-ani-208', 2, T, 'Les loups vivent en meute et chassent', 'ense…ble', 'ensemble', '.', 'Dans « semble », le b suit le son « an » : on écrit m. Au début, la lettre qui suit est un s : on garde le n.'),
    B('u4-ani-209', 2, T, 'Les lapins de garenne vivent à la', 'ca…pagne', 'campagne', '.', 'Après le « an », il y a un p. Devant p, on écrit m : la campagne, comme un camp.'),
    B('u4-ani-210', 2, T, 'Le petit singe', 'e…brasse', 'embrasse', 'sa maman sur la joue.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m : il embrasse, comme une jambe.'),

    // Palier 3 : saisie, des mots plus longs
    B('u4-ani-301', 3, T, 'Le héron reste', 'i…mobile', 'immobile', 'pour guetter les poissons.', 'Regarde la lettre qui suit : c\'est un m. Devant m, on écrit m : immobile, avec deux m.'),
    B('u4-ani-302', 3, T, 'Le vétérinaire joue un rôle', 'i…portant', 'important', 'au zoo.', 'Après le « i », il y a un p. Devant p, on écrit m : important, comme impossible.'),
    B('u4-ani-303', 3, T, 'Le paon déploie un plumage', 'so…ptueux', 'somptueux', 'pour séduire la femelle.', 'Après le « on », il y a un p. Devant p, on écrit m au lieu de n : somptueux, comme compter.'),
    B('u4-ani-304', 3, T, 'La baleine bleue est un animal', 'i…mense', 'immense', '.', 'Regarde la lettre qui suit : c\'est un m. Devant m, on écrit m : immense, avec deux m.'),
    B('u4-ani-305', 3, T, 'Le hamster', 're…plit', 'remplit', 'ses joues de graines.', 'Le son « an » est suivi d\'un p : on écrit donc m au lieu de n. Il remplit, comme il trempe.'),
    B('u4-ani-306', 3, T, 'Le coq est le', 'sy…bole', 'symbole', 'de la France.', 'Après le « y », il y a un b. Devant b, on écrit m, même après un y : symbole.'),
    B('u4-ani-307', 3, T, 'En', 'déce…bre', 'décembre', ', la marmotte dort dans son terrier.', 'Le son « an » est suivi d\'un b : on écrit donc m au lieu de n. Décembre, comme novembre.'),
    B('u4-ani-308', 3, T, 'Le chien est un bel', 'exe…ple', 'exemple', 'de fidélité.', 'Dans « exemple », le son « an » est suivi d\'un p : on écrit donc m, comme dans « temple ».'),
    B('u4-ani-309', 3, T, 'Les savants étudient le', 'co…portement', 'comportement', 'des dauphins.', 'Après le « on » du début, il y a un p. Devant p, on écrit m : le comportement.'),
    B('u4-ani-310', 3, T, 'Fixée à un rocher par sa bouche ronde, la', 'la…proie', 'lamproie', 'se laisse bercer par le courant.', 'Dans ce mot rare, le son « an » est suivi d\'un p : on écrit donc m, comme dans « lampe ».'),

    // Palier 4 : pièges, les exceptions et le n devant les autres lettres
    B('u4-ani-401', 4, T, 'Le vétérinaire est clair : jamais de', 'bo…bon', 'bonbon', 'pour le chien !', 'Piège ! « Bonbon » est une exception de la carte : on garde le n devant le b. À mémoriser.'),
    B('u4-ani-402', 4, T, 'Le paresseux est très lent ;', 'néa…moins', 'néanmoins', ', il nage plutôt bien.', 'Piège ! « Néanmoins » est une exception de la carte : on garde le n devant le m. À mémoriser.'),
    B('u4-ani-403', 4, T, 'En automne, l\'ours prend de l\'', 'embo…point', 'embonpoint', 'avant de dormir.', 'Piège ! « Embonpoint » est une exception : on garde le n devant le p du milieu. À mémoriser.'),
    B('u4-ani-404', 4, T, 'Le', 'ma…chot', 'manchot', 'plonge dans l\'eau glacée.', 'Piège ! La lettre suivante est un c, pas m, b ou p : on écrit donc n, comme dans « un ange ».'),
    B('u4-ani-405', 4, T, 'Dans le sous-bois, un', 'dai…', 'daim', 'aux taches blanches broute en silence.', 'Piège ! Aucune lettre ne suit, la règle ne joue pas, et pourtant « daim » finit par un m, comme « faim ». À mémoriser.'),
    B('u4-ani-406', 4, T, 'L\'', 'a…tilope', 'antilope', 'boit à la rivière avec son troupeau.', 'Piège ! La lettre suivante est un t, pas m, b ou p : on écrit n, comme presque toujours. Le p arrive plus loin, sans « an » devant.'),
    B('u4-ani-407', 4, T, 'Le', 'pi…gouin', 'pingouin', 'vole au ras des vagues.', 'Piège ! La lettre suivante est un g, pas m, b ou p : on écrit donc n, comme dans « un ange ».'),
    B('u4-ani-408', 4, T, 'En hiver, le lièvre variable devient blanc pour se cacher dans les champs', 'e…eigés', 'enneigés', '.', 'Piège ! Après le son « an », la lettre suivante est un n, pas m, b ou p : on écrit donc deux n, comme dans « ennui ».'),
    B('u4-ani-409', 4, T, 'Le', 'sa…glier', 'sanglier', 'cherche des glands sous les chênes.', 'Piège ! La lettre suivante est un g, pas m, b ou p : on écrit donc n, comme dans « une sangle ».'),
    B('u4-ani-410', 4, T, 'Au', 'printe…s', 'printemps', ', les hirondelles reviennent de leur long voyage.', 'Piège ! On n\'entend pas le p de « printemps », mais il est là, comme dans « le temps » : devant ce p muet, on écrit m.')
  ]);
})();
