/** Thème animaux : phrases des terres 1 à 4 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'animaux';
  const P = LettresBank.form('conj-1', 'conj-present');
  const I = LettresBank.form('conj-2', 'conj-imparfait');
  const F = LettresBank.form('conj-3', 'conj-futur');
  const E = LettresBank.form('conj-4', 'e-er');

  LettresBank.add('conj-1', [
    // Palier 1 : QCM, verbes en -er (dont -cer et -ger avec nous)
    P('c1-ani-101', 1, T, 'Chaque matin, la fermière', 'donner', 'donne', 'du foin aux vaches.', 'Avec « la fermière » (elle), le présent d\'un verbe en -er prend la terminaison -e : elle donne.', ['donnes', 'donnent', 'donnez']),
    P('c1-ani-102', 1, T, 'Dans la forêt, nous', 'avancer', 'avançons', 'sans bruit pour observer les biches.', 'Avec « nous », le présent prend -ons ; la cédille garde le son [s] devant le o : nous avançons.', ['avancons', 'avançont', 'avance']),
    P('c1-ani-103', 1, T, 'Au refuge, nous', 'partager', 'partageons', 'le travail avec les soigneurs.', 'Avec « nous », le présent prend -ons ; on garde le e après le g pour garder le son doux : nous partageons.', ['partagons', 'partageont', 'partage']),
    P('c1-ani-104', 1, T, 'Chaque soir, tu', 'brosser', 'brosses', 'le poney avant de rentrer.', 'Avec « tu », le présent d\'un verbe en -er se termine toujours par -es : tu brosses.', ['brosse', 'brossent', 'brossez']),
    P('c1-ani-105', 1, T, 'Le matin, je', 'compter', 'compte', 'les poussins dans le poulailler.', 'Avec « je », le présent d\'un verbe en -er prend la terminaison -e, sans s : je compte.', ['comptes', 'comptent', 'compté']),
    P('c1-ani-106', 1, T, 'En automne, les cigognes', 'quitter', 'quittent', 'l\'Europe pour passer l\'hiver en Afrique.', 'Le sujet « les cigognes » est au pluriel (elles) : au présent, la terminaison est -ent, elles quittent.', ['quitte', 'quittes', 'quittez']),
    P('c1-ani-107', 1, T, 'Au bord de l\'étang, vous', 'observer', 'observez', 'les hérons avec des jumelles.', 'Avec « vous », le présent d\'un verbe en -er se termine par -ez : vous observez.', ['observer', 'observé', 'observent']),
    P('c1-ani-108', 1, T, 'La nuit, le hérisson', 'renifler', 'renifle', 'les feuilles mortes du jardin.', 'Avec « le hérisson » (il), le présent d\'un verbe en -er prend la terminaison -e : il renifle.', ['renifles', 'reniflent', 'reniflé']),
    P('c1-ani-109', 1, T, 'Ce midi, nous', 'ranger', 'rangeons', 'les sacs de grains dans la grange.', 'Avec « nous », le présent prend -ons ; on garde le e après le g pour garder le son doux : nous rangeons.', ['rangons', 'rangeont', 'range']),
    P('c1-ani-110', 1, T, 'Dans la savane, les girafes', 'brouter', 'broutent', 'les feuilles des acacias.', 'Le sujet « les girafes » est au pluriel : au présent, la terminaison des verbes en -er est -ent.', ['broute', 'broutes', 'broutez']),

    // Palier 2 : saisie, verbes en -er et verbes comme « finir »
    P('c1-ani-201', 2, T, 'Aujourd\'hui encore, chaque printemps, les hirondelles', 'bâtir', 'bâtissent', 'un nid de boue sous le toit de la grange.', '« Aujourd\'hui encore » montre le présent. « Bâtir » se conjugue comme « finir » : avec « elles », le présent fait -issent.'),
    P('c1-ani-202', 2, T, 'Dans la jungle, Mowgli', 'grandir', 'grandit', 'vite, et il joue avec les louveteaux.', '« Il joue » est au présent, donc ce verbe aussi. « Grandir » se conjugue comme « finir » : avec « il », -it.'),
    P('c1-ani-203', 2, T, 'Au refuge, vous', 'nourrir', 'nourrissez', 'les chevreaux au biberon : regardez comme ils sont contents !', '« Regardez » et « ils sont » montrent le présent. « Nourrir » se conjugue comme « finir » : avec « vous », -issez.'),
    P('c1-ani-204', 2, T, 'En ce moment, nous', 'remplir', 'remplissons', 'les abreuvoirs d\'eau fraîche.', 'Remplir se conjugue comme « finir » : avec « nous », le présent fait -issons, nous remplissons.'),
    P('c1-ani-205', 2, T, 'Tu', 'caresser', 'caresses', 'doucement le chaton qui ronronne sur tes genoux.', 'Avec « tu », le présent d\'un verbe en -er se termine par -es, jamais par -e seul : tu caresses.'),
    P('c1-ani-206', 2, T, 'Chaque matin, je', 'ramasser', 'ramasse', 'les œufs frais du poulailler, puis je prépare le petit déjeuner.', '« Je prépare » est au présent, donc ce verbe aussi. Avec « je », un verbe en -er prend -e, sans s : je ramasse.'),
    P('c1-ani-207', 2, T, 'Les marmottes', 'creuser', 'creusent', 'de longs terriers sous l\'herbe de la montagne.', 'Le sujet « les marmottes » est au pluriel : au présent, un verbe en -er prend la terminaison -ent.'),
    P('c1-ani-208', 2, T, 'Regarde : dans le pré, l\'âne', 'réclamer', 'réclame', 'sa carotte en remuant les oreilles !', '« Regarde » montre que l\'action a lieu maintenant : présent. Avec « l\'âne » (il), un verbe en -er prend -e.'),
    P('c1-ani-209', 2, T, 'Au coup de sifflet, les chiens', 'obéir', 'obéissent', 'aussitôt au berger qui les appelle.', '« Qui les appelle » est au présent. « Obéir » se conjugue comme « finir » : avec « les chiens » (ils), -issent.'),
    P('c1-ani-210', 2, T, 'Au bord du lac, vous', 'admirer', 'admirez', 'les flamants roses qui dorment sur une patte.', 'Avec « vous », le présent d\'un verbe en -er se termine par -ez : vous admirez.'),

    // Palier 3 : saisie, verbes fréquents du 3e groupe
    P('c1-ani-301', 3, T, 'Regarde, le vétérinaire', 'venir', 'vient', 'à la ferme pour examiner les agneaux !', '« Regarde » montre que c\'est maintenant : présent. « Venir » change de radical : avec « il », on écrit « il vient ».'),
    P('c1-ani-302', 3, T, 'En hiver, le loir', 'dormir', 'dort', 'plusieurs mois au fond de son nid.', 'Dormir perd son m au singulier : je dors, tu dors, et avec « le loir » (il), on écrit « il dort ».'),
    P('c1-ani-303', 3, T, 'Les zèbres', 'avoir', 'ont', 'des rayures noires et blanches sur le corps.', 'Avoir est irrégulier : avec « les zèbres » (ils), le présent fait « ils ont », un mot très court.'),
    P('c1-ani-304', 3, T, 'De ma fenêtre, je', 'voir', 'vois', 'un écureuil qui saute de branche en branche.', 'Au présent, « voir » prend un s avec « je » : je vois, comme « tu vois ».'),
    P('c1-ani-305', 3, T, 'Les chamois', 'courir', 'courent', 'sur les pentes rocheuses avec agilité.', 'Courir garde son radical cour- : avec « les chamois » (ils), le présent fait -ent, ils courent.'),
    P('c1-ani-306', 3, T, 'Avec ton appareil, tu', 'prendre', 'prends', 'des photos des biches qui broutent à la lisière du bois.', '« Qui broutent » est au présent, donc ce verbe aussi. Avec « tu », « prendre » garde son d et prend un s : tu prends.'),
    P('c1-ani-307', 3, T, 'Regarde : après sa course, le poulain', 'boire', 'boit', 'de l\'eau fraîche à l\'abreuvoir.', '« Regarde » montre que c\'est maintenant : présent. Avec « le poulain » (il), « boire » fait « il boit », avec un t.'),
    P('c1-ani-308', 3, T, 'Si vous', 'savoir', 'savez', 'reconnaître le chant du merle, montrez-moi cet oiseau !', 'Après « si », avec « montrez-moi », le verbe est au présent. Avec « vous », « savoir » fait « vous savez », en -ez.'),
    P('c1-ani-309', 3, T, 'Les soigneuses', 'mettre', 'mettent', 'de la paille propre dans l\'enclos, pendant que les zèbres mangent.', '« Pendant que les zèbres mangent » est au présent. « Mettre » garde ses deux t au pluriel : elles mettent.'),
    P('c1-ani-310', 3, T, 'La chouette', 'pouvoir', 'peut', 'tourner la tête très loin vers l\'arrière.', 'Pouvoir change de radical au présent : avec « la chouette » (elle), on écrit « elle peut », avec un t.'),

    // Palier 4 : saisie, pièges (appeler, jeter, acheter, lever, -oyer, faites, dites, vont, peux)
    P('c1-ani-401', 4, T, 'Chaque soir, j\'', 'appeler', 'appelle', 'les vaches, et elles arrivent aussitôt pour la traite.', '« Elles arrivent » est au présent, donc ce verbe aussi. « Appeler » double son l devant un e muet : j\'appelle.'),
    P('c1-ani-402', 4, T, 'Regarde : le soigneur', 'jeter', 'jette', 'des graines aux canards de la mare !', '« Regarde » montre que l\'action a lieu maintenant. « Jeter » double son t devant un e muet : il jette.'),
    P('c1-ani-403', 4, T, 'Chaque samedi, au marché, j\'', 'acheter', 'achète', 'du grain pour mes poules, qui l\'adorent.', '« Qui l\'adorent » est au présent, donc ce verbe aussi. « Acheter » prend un accent grave devant un e muet : j\'achète.'),
    P('c1-ani-404', 4, T, 'Quand je siffle, la jument', 'lever', 'lève', 'la tête et trotte vers moi.', 'Lever prend un accent grave devant un e muet : avec « la jument » (elle), le présent fait « elle lève ».'),
    P('c1-ani-405', 4, T, 'Regarde : avec sa langue râpeuse, le chat', 'nettoyer', 'nettoie', 'soigneusement son pelage.', '« Regarde » montre que c\'est maintenant : présent. Les verbes en -oyer changent le y en i devant un e muet : il nettoie.'),
    P('c1-ani-406', 4, T, 'Chaque soir, les gardiens du parc', 'envoyer', 'envoient', 'un rapport sur les loups qu\'ils surveillent.', '« Qu\'ils surveillent » est au présent. « Envoyer » change le y en i devant un e muet : ils envoient.'),
    P('c1-ani-407', 4, T, 'Pour la fête de la ferme, vous', 'faire', 'faites', 'une démonstration de tonte, et le public vous regarde.', '« Le public vous regarde » est au présent. Attention, « faire » ne suit pas la règle : avec « vous », on écrit « vous faites ».'),
    P('c1-ani-408', 4, T, 'Vous', 'dire', 'dites', 'que le paresseux descend de son arbre une fois par semaine ?', 'Comme « faire », « dire » est un piège : avec « vous », le présent fait « vous dites », jamais « disez ».'),
    P('c1-ani-409', 4, T, 'Chaque automne, les grues cendrées que nous observons', 'aller', 'vont', 'passer l\'hiver en Espagne.', 'Le sujet de « aller » est « les grues », pas « nous », placé juste avant : avec « elles », aller fait « elles vont ».'),
    P('c1-ani-410', 4, T, 'Regarde, maman : je', 'pouvoir', 'peux', 'porter le lapin du voisin dans mes bras !', '« Regarde » montre que c\'est maintenant : présent. Avec « je », « pouvoir » s\'écrit « je peux », avec un x à la fin.')
  ]);

  LettresBank.add('conj-2', [
    // Palier 1 : QCM, verbes en -er à toutes les personnes
    I('c2-ani-101', 1, T, 'Autrefois, les paysans', 'labourer', 'labouraient', 'les champs avec des bœufs.', '« Autrefois » indique une habitude passée : c\'est l\'imparfait. Avec « les paysans » (ils), la terminaison est -aient.', ['labourait', 'labourent', 'laboureront']),
    I('c2-ani-102', 1, T, 'Quand j\'étais petite, je', 'garder', 'gardais', 'les oies en rêvant de Nils Holgersson.', '« Quand j\'étais petite » montre une habitude passée : c\'est l\'imparfait. Avec « je », la terminaison est -ais.', ['gardait', 'garde', 'garderai']),
    I('c2-ani-103', 1, T, 'À cette époque, tu', 'promener', 'promenais', 'le chien de la voisine chaque soir.', 'Avec « à cette époque », on parle d\'une habitude passée : c\'est l\'imparfait. Avec « tu », on écrit -ais.', ['promenait', 'promènes', 'promèneras']),
    I('c2-ani-104', 1, T, 'Il y a longtemps, la cigogne', 'nicher', 'nichait', 'chaque printemps sur le clocher du village.', '« Il y a longtemps » et « chaque printemps » montrent une habitude passée. Avec « la cigogne » (elle) : -ait.', ['nichaient', 'niche', 'nichera']),
    I('c2-ani-105', 1, T, 'Quand nous étions enfants, nous', 'câliner', 'câlinions', 'les agneaux de la bergerie.', 'Une habitude d\'enfance appelle l\'imparfait. Avec « nous », la terminaison est -ions : nous câlinions.', ['câlinaient', 'câlinons', 'câlinerons']),
    I('c2-ani-106', 1, T, 'À cette époque, vous', 'visiter', 'visitiez', 'le parc animalier chaque dimanche.', 'Avec « à cette époque » et « chaque dimanche », c\'est une habitude passée : avec « vous », on écrit -iez.', ['visitaient', 'visitez', 'visiterez']),
    I('c2-ani-107', 1, T, 'Jadis, les bergers', 'guider', 'guidaient', 'les troupeaux vers les alpages en été.', '« Jadis » veut dire « autrefois » : c\'est une habitude passée, à l\'imparfait. Avec « les bergers », on écrit -aient.', ['guidait', 'guident', 'guideront']),
    I('c2-ani-108', 1, T, 'Quand il était petit, mon frère', 'imiter', 'imitait', 'le cri du hibou pour faire rire la famille.', '« Quand il était petit » annonce une habitude passée : c\'est l\'imparfait. Avec « mon frère » (il), on écrit -ait.', ['imitais', 'imite', 'imitera']),
    I('c2-ani-109', 1, T, 'Autrefois, mes grands-parents', 'élever', 'élevaient', 'des abeilles au fond du jardin.', '« Autrefois » montre une habitude passée : c\'est l\'imparfait. Avec « mes grands-parents » (ils), on écrit -aient.', ['élevait', 'élèvent', 'élèveront']),
    I('c2-ani-110', 1, T, 'À cette époque, la jument du fermier', 'tirer', 'tirait', 'la charrette du marché.', 'Avec « à cette époque », on décrit une habitude passée : c\'est l\'imparfait. Avec « la jument » (elle) : -ait.', ['tiraient', 'tire', 'tirera']),

    // Palier 2 : saisie, 2e et 3e groupes
    I('c2-ani-201', 2, T, 'Autrefois, le meunier', 'nourrir', 'nourrissait', 'ses poules avec les restes de farine.', '« Autrefois » appelle l\'imparfait. Nourrir se conjugue comme « finir » : on garde -iss- et on ajoute -ait.'),
    I('c2-ani-202', 2, T, 'Quand j\'étais petit, je', 'faire', 'faisais', 'des cabanes pour les hérissons du jardin.', 'Habitude d\'enfance, donc imparfait : « faire » part de « nous faisons », et avec « je », on écrit « je faisais ».'),
    I('c2-ani-203', 2, T, 'Chaque soir, à cette époque, nous', 'prendre', 'prenions', 'le sentier des chevreuils.', 'Habitude passée, donc imparfait : « prendre » part de « nous prenons », et avec « nous », on écrit « nous prenions ».'),
    I('c2-ani-204', 2, T, 'Autrefois, les enfants du village', 'voir', 'voyaient', 'souvent des loutres dans la rivière.', '« Autrefois » appelle l\'imparfait : « voir » part de « nous voyons », et avec « les enfants » (ils), on écrit « ils voyaient ».'),
    I('c2-ani-205', 2, T, 'À cette époque, tu', 'dormir', 'dormais', 'dans la grange avec les chatons.', '« À cette époque » appelle l\'imparfait : « dormir » part de « nous dormons ». Avec « tu », on écrit -ais.'),
    I('c2-ani-206', 2, T, 'Quand vous étiez petits, vous', 'lire', 'lisiez', 'des histoires de renards rusés.', 'Habitude d\'enfance, donc imparfait : « lire » part de « nous lisons ». Avec « vous », on écrit -iez.'),
    I('c2-ani-207', 2, T, 'Chaque printemps, autrefois, les poussins', 'grandir', 'grandissaient', 'dans un coin chaud de la cuisine.', 'Habitude passée, donc imparfait. Grandir se conjugue comme « finir » : avec « les poussins », on écrit -issaient.'),
    I('c2-ani-208', 2, T, 'À cette époque, le garde forestier', 'connaître', 'connaissait', 'chaque terrier de la forêt.', '« À cette époque » décrit un état qui durait : « connaître » part de « nous connaissons ». Avec « il » : -ait.'),
    I('c2-ani-209', 2, T, 'Quand elle était petite, ma tante', 'vouloir', 'voulait', 'devenir vétérinaire pour les chevaux.', '« Quand elle était petite » montre un état passé qui durait : imparfait. Avec « ma tante » (elle) : elle voulait.'),
    I('c2-ani-210', 2, T, 'Autrefois, les castors', 'construire', 'construisaient', 'des barrages sur cette rivière.', '« Autrefois » appelle l\'imparfait : « construire » part de « nous construisons ». Avec « les castors » : -aient.'),

    // Palier 3 : saisie, être et avoir, -cer et -ger, -ier et -yer avec nous et vous
    I('c2-ani-301', 3, T, 'Quand j\'étais petit, j\'', 'avoir', 'avais', 'un hamster nommé Caramel.', '« Quand j\'étais petit » indique un état passé qui durait : imparfait. Avec « je », avoir fait « j\'avais ».'),
    I('c2-ani-302', 3, T, 'À cette époque, la forêt', 'être', 'était', 'pleine de cerfs et de sangliers.', '« À cette époque » appelle l\'imparfait. Être change de radical, ét- : avec « la forêt » (elle), on écrit « elle était ».'),
    I('c2-ani-303', 3, T, 'Autrefois, dans ce marais, les grenouilles', 'être', 'étaient', 'très nombreuses au printemps.', '« Autrefois » appelle l\'imparfait. Être change de radical, ét- : avec « les grenouilles », la terminaison est -aient.'),
    I('c2-ani-304', 3, T, 'Quand il était petit, le poulain', 'avancer', 'avançait', 'toujours à côté de sa mère.', '« Quand il était petit » appelle l\'imparfait : avec « il », -ait, et la cédille garde le son [s] : il avançait.'),
    I('c2-ani-305', 3, T, 'Chaque été, autrefois, nous', 'nager', 'nagions', 'avec les canards dans la rivière.', '« Chaque été, autrefois » appelle l\'imparfait : avec « nous », -ions, et pas de e après le g devant le i : nous nagions.'),
    I('c2-ani-306', 3, T, 'Autrefois, la chèvre', 'manger', 'mangeait', 'les rosiers du jardin dès qu\'elle s\'échappait.', '« Autrefois » appelle l\'imparfait : avec « la chèvre », -ait, et on garde le e après le g pour le son doux : elle mangeait.'),
    I('c2-ani-307', 3, T, 'Quand vous étiez petits, vous', 'crier', 'criiez', 'de joie devant les singes du zoo.', 'Habitude d\'enfance, donc imparfait. Le radical de « crier » finit par i : avec « vous », on ajoute -iez, vous criiez.'),
    I('c2-ani-308', 3, T, 'Chaque samedi, à cette époque, nous', 'étudier', 'étudiions', 'les traces d\'animaux dans la boue.', '« À cette époque » appelle l\'imparfait. Le radical « étudi- » finit par i : avec « nous », -ions, nous étudiions.'),
    I('c2-ani-309', 3, T, 'Autrefois, vous', 'nettoyer', 'nettoyiez', 'l\'écurie chaque dimanche matin.', '« Autrefois » appelle l\'imparfait. Nettoyer garde son y : avec « vous », on ajoute -iez, ce qui donne vous nettoyiez.'),
    I('c2-ani-310', 3, T, 'Autrefois, à chaque visite, nous', 'remercier', 'remerciions', 'le vétérinaire avec un pot de miel.', '« Autrefois » appelle l\'imparfait. Le radical « remerci- » finit par i : avec « nous », -ions, nous remerciions.'),

    // Palier 4 : saisie, pièges (habitude, sujet éloigné ou inversé, nous et vous mélangés)
    I('c2-ani-401', 4, T, 'Autrefois, les moutons du voisin de mon grand-père', 'brouter', 'broutaient', 'dans le pré derrière l\'église.', '« Autrefois » appelle l\'imparfait. Le sujet est « les moutons », pas « grand-père » : avec ce pluriel, on écrit -aient.'),
    I('c2-ani-402', 4, T, 'Autrefois, dans ce vieux chêne,', 'nicher', 'nichait', 'une chouette effraie.', 'Le sujet est placé après le verbe : c\'est « une chouette effraie » (elle). Avec « autrefois », imparfait en -ait.'),
    I('c2-ani-403', 4, T, 'Quand nous habitions à la ferme, vous', 'aider', 'aidiez', 'le berger à compter les brebis.', '« Quand nous habitions » montre une habitude passée : imparfait. Le sujet est « vous », pas « nous » : -iez.'),
    I('c2-ani-404', 4, T, 'Quand vous veniez nous voir, nous', 'emmener', 'emmenions', 'les chiens courir dans les champs.', '« Quand vous veniez » montre une habitude passée : imparfait. Le sujet est « nous », juste avant : nous emmenions.'),
    I('c2-ani-405', 4, T, 'Chaque été, il y a longtemps, le chant des grillons', 'bercer', 'berçait', 'nos soirées à la campagne.', '« Chaque été, il y a longtemps » appelle l\'imparfait. Le sujet est « le chant », au singulier : -ait, avec une cédille.'),
    I('c2-ani-406', 4, T, 'Quand j\'étais petite, mon cousin et moi', 'installer', 'installions', 'des nichoirs pour les mésanges.', '« Quand j\'étais petite » appelle l\'imparfait. « Mon cousin et moi », c\'est « nous » : la terminaison est -ions.'),
    I('c2-ani-407', 4, T, 'Autrefois, au bord de cet étang,', 'vivre', 'vivaient', 'des centaines de libellules.', 'Le sujet est après le verbe : « des centaines de libellules », au pluriel. Avec « autrefois », imparfait en -aient.'),
    I('c2-ani-408', 4, T, 'À cette époque, ma sœur, qui adorait les chevaux,', 'monter', 'montait', 'le poney du club chaque mercredi.', '« À cette époque » appelle l\'imparfait. Le sujet « ma sœur » est loin du verbe : avec « elle », on écrit -ait.'),
    I('c2-ani-409', 4, T, 'Chaque printemps, autrefois, nous allions au grenier où vous', 'guetter', 'guettiez', 'le retour des hirondelles.', '« Chaque printemps, autrefois » appelle l\'imparfait. Le sujet de « guetter » est « vous », pas « nous » : -iez.'),
    I('c2-ani-410', 4, T, 'Quand j\'avais six ans, chaque matin, le coq du voisin me', 'réveiller', 'réveillait', 'avant le lever du soleil.', 'Un « chaque matin » d\'autrefois appelle l\'imparfait. Le sujet est « le coq », pas « me » : avec « il », on écrit -ait.')
  ]);

  LettresBank.add('conj-3', [
    // Palier 1 : QCM, verbes en -er
    F('c3-ani-101', 1, T, 'Demain, le vétérinaire', 'examiner', 'examinera', 'les poulains de l\'élevage.', '« Demain » annonce le futur. Avec « le vétérinaire » (il), on ajoute -a à l\'infinitif : il examinera.', ['examinerait', 'examineras', 'examineront']),
    F('c3-ani-102', 1, T, 'L\'été prochain, nous', 'camper', 'camperons', 'près d\'un lac pour observer les castors.', '« L\'été prochain » indique le futur. Avec « nous », on ajoute -ons à l\'infinitif : nous camperons.', ['camperions', 'camperont', 'camperez']),
    F('c3-ani-103', 1, T, 'Bientôt, j\'', 'adopter', 'adopterai', 'un chaton au refuge.', '« Bientôt » annonce le futur. Avec « je », on ajoute -ai à l\'infinitif : j\'adopterai, sans s.', ['adopterais', 'adoptera', 'adopteras']),
    F('c3-ani-104', 1, T, 'Dans quelques jours, les oisillons', 'quitter', 'quitteront', 'le nid pour la première fois.', '« Dans quelques jours » indique le futur. Avec « les oisillons » (ils), on ajoute -ont : ils quitteront.', ['quitteraient', 'quittera', 'quitterons']),
    F('c3-ani-105', 1, T, 'Demain, tu', 'donner', 'donneras', 'le biberon à l\'agneau.', '« Demain » annonce le futur. Avec « tu », on ajoute -as à l\'infinitif : tu donneras.', ['donnerais', 'donnera', 'donnerez']),
    F('c3-ani-106', 1, T, 'La semaine prochaine, vous', 'visiter', 'visiterez', 'la réserve des loups.', '« La semaine prochaine » montre le futur. Avec « vous », on ajoute -ez à l\'infinitif : vous visiterez.', ['visiteriez', 'visiteront', 'visiterons']),
    F('c3-ani-107', 1, T, 'Au printemps prochain, les cigognes', 'retrouver', 'retrouveront', 'le nid du clocher.', '« Au printemps prochain » annonce le futur. Avec « les cigognes » (elles), on ajoute -ont à l\'infinitif.', ['retrouveraient', 'retrouvera', 'retrouverons']),
    F('c3-ani-108', 1, T, 'Dans une heure, la fermière', 'rentrer', 'rentrera', 'les vaches à l\'étable.', '« Dans une heure » indique le futur. Avec « la fermière » (elle), on ajoute -a à l\'infinitif : elle rentrera.', ['rentrerait', 'rentreras', 'rentreront']),
    F('c3-ani-109', 1, T, 'L\'an prochain, je', 'participer', 'participerai', 'au comptage des oiseaux du jardin.', '« L\'an prochain » annonce le futur. Avec « je », on ajoute -ai à l\'infinitif : je participerai, sans s.', ['participerais', 'participeras', 'participera']),
    F('c3-ani-110', 1, T, 'Bientôt, nous', 'accrocher', 'accrocherons', 'un nichoir sous le balcon.', '« Bientôt » indique le futur. Avec « nous », on ajoute -ons à l\'infinitif : nous accrocherons.', ['accrocherions', 'accrocheront', 'accrocherez']),

    // Palier 2 : saisie, 2e groupe, verbes en -re, verbes en -ier et -ouer
    F('c3-ani-201', 2, T, 'Dans quelques mois, le chiot', 'grandir', 'grandira', 'et deviendra un grand chien.', '« Dans quelques mois » annonce le futur. Grandir garde son infinitif en entier et prend -a : il grandira.'),
    F('c3-ani-202', 2, T, 'Demain, quand le zoo ouvrira, les soigneurs', 'nourrir', 'nourriront', 'les girafes.', '« Quand le zoo ouvrira » annonce le futur. Avec « les soigneurs » (ils), on ajoute -ont à l\'infinitif : ils nourriront.'),
    F('c3-ani-203', 2, T, 'Quand tu auras observé la fourmilière, tu', 'écrire', 'écriras', 'un exposé sur les fourmis.', '« Quand tu auras observé » parle de l\'avenir : futur. Écrire perd son e final, puis on ajoute -as : tu écriras.'),
    F('c3-ani-204', 2, T, 'L\'été prochain, nous', 'prendre', 'prendrons', 'le train, et nous verrons des bouquetins dans les Alpes.', '« L\'été prochain » et « nous verrons » annoncent le futur. Prendre perd son e final : nous prendrons.'),
    F('c3-ani-205', 2, T, 'Quand le soleil se lèvera, le geai', 'crier', 'criera', 'pour réveiller la forêt.', '« Quand le soleil se lèvera » annonce le futur. Crier garde le e de l\'infinitif, qu\'on n\'entend pas : il criera.'),
    F('c3-ani-206', 2, T, 'Samedi prochain, quand nous irons à la ferme, je', 'jouer', 'jouerai', 'avec les chevreaux.', '« Quand nous irons à la ferme » annonce le futur. Jouer garde son e muet ; avec « je », on ajoute -ai : je jouerai.'),
    F('c3-ani-207', 2, T, 'Dans dix ans, vous', 'choisir', 'choisirez', 'peut-être le métier de soigneur.', '« Dans dix ans » annonce le futur. Avec « vous », choisir prend -ez après l\'infinitif : vous choisirez.'),
    F('c3-ani-208', 2, T, 'Au printemps prochain, les grenouilles', 'pondre', 'pondront', 'des milliers d\'œufs, qui deviendront des têtards.', '« Au printemps prochain » et « deviendront » annoncent le futur. Pondre perd son e final, puis -ont : elles pondront.'),
    F('c3-ani-209', 2, T, 'Demain, quand nous serons dans le bois, nous', 'étudier', 'étudierons', 'les empreintes du blaireau.', '« Quand nous serons dans le bois » annonce le futur. Étudier garde le e de l\'infinitif : nous étudierons.'),
    F('c3-ani-210', 2, T, 'Demain soir, le guide nous', 'apprendre', 'apprendra', 'à reconnaître les chouettes, quand la nuit tombera.', '« Quand la nuit tombera » annonce le futur. Le sujet est « le guide », pas « nous » : il apprendra, sans le e final.'),

    // Palier 3 : saisie, futurs irréguliers
    F('c3-ani-301', 3, T, 'L\'an prochain, nous', 'aller', 'irons', 'en Camargue, où nous photographierons les flamants roses.', '« L\'an prochain » et « photographierons » annoncent le futur. Aller change de radical : ir-, nous irons.'),
    F('c3-ani-302', 3, T, 'Quand tu te promèneras demain, tu', 'voir', 'verras', 'peut-être un chevreuil à la lisière du bois.', '« Quand tu te promèneras » annonce le futur. Voir change de radical : verr-, avec deux r : tu verras.'),
    F('c3-ani-303', 3, T, 'Dans quelques semaines, le poussin', 'être', 'sera', 'couvert de plumes et il pourra sortir du poulailler.', '« Dans quelques semaines » et « il pourra » annoncent le futur. Être change de radical : il sera.'),
    F('c3-ani-304', 3, T, 'Au printemps prochain, la jument', 'avoir', 'aura', 'un poulain, et nous lui choisirons un nom.', '« Au printemps prochain » et « choisirons » annoncent le futur. Avoir change de radical : elle aura.'),
    F('c3-ani-305', 3, T, 'Demain, quand je serai au bord de l\'étang, je', 'faire', 'ferai', 'un dessin du martin-pêcheur.', '« Quand je serai au bord de l\'étang » annonce le futur. Faire change de radical : fer-, puis -ai : je ferai.'),
    F('c3-ani-306', 3, T, 'Samedi prochain, les ornithologues', 'venir', 'viendront', 'au marais, et ils bagueront les oiseaux.', '« Samedi prochain » et « bagueront » annoncent le futur. Venir change de radical : viendr-, puis -ont avec « ils ».'),
    F('c3-ani-307', 3, T, 'Quand tu seras grand, tu', 'pouvoir', 'pourras', 'soigner les animaux du zoo.', '« Quand tu seras grand » annonce le futur. Pouvoir devient pourr-, avec deux r : tu pourras.'),
    F('c3-ani-308', 3, T, 'Dans dix ans, vous', 'savoir', 'saurez', 'reconnaître cent chants d\'oiseaux.', '« Dans dix ans » annonce le futur. Savoir change de radical : saur-. Avec « vous », on ajoute -ez.'),
    F('c3-ani-309', 3, T, 'Demain, quand le signal retentira, les chiens de traîneau', 'courir', 'courront', 'à travers la plaine.', '« Quand le signal retentira » annonce le futur. Courir prend deux r au futur : ils courront.'),
    F('c3-ani-310', 3, T, 'Bientôt, le refuge vous', 'envoyer', 'enverra', 'des photos de votre chiot, et vous les montrerez à vos amis.', '« Bientôt » et « vous les montrerez » annoncent le futur. Le sujet est « le refuge » : il enverra.'),

    // Palier 4 : saisie, pièges (-rai contre -rais, sujet éloigné, nous et vous)
    F('c3-ani-401', 4, T, 'Demain, j\'', 'aller', 'irai', 'au marché aux chevaux, et mon oncle me montrera les poneys.', '« Demain » et « me montrera » annoncent un futur certain : avec « je », -rai sans s. « J\'irais » serait le conditionnel.'),
    F('c3-ani-402', 4, T, 'Quand je serai grande, je', 'devenir', 'deviendrai', 'vétérinaire pour les animaux de la savane.', '« Quand je serai grande » montre un futur certain : avec « je », on écrit -rai, sans s : je deviendrai.'),
    F('c3-ani-403', 4, T, 'L\'an prochain, quand j\'aurai neuf ans, j\'', 'apprendre', 'apprendrai', 'à monter à cheval au centre équestre.', '« Quand j\'aurai neuf ans » annonce le futur : avec « je », la terminaison est -rai, sans s : j\'apprendrai.'),
    F('c3-ani-404', 4, T, 'Dès que la neige aura fondu, les chevaux de mon voisin', 'galoper', 'galoperont', 'dans la grande prairie.', '« Dès que la neige aura fondu » annonce le futur. Le sujet est « les chevaux », pas « voisin » : on écrit -ront.'),
    F('c3-ani-405', 4, T, 'Bientôt, le nid des mésanges', 'abriter', 'abritera', 'une nichée d\'oisillons, qui s\'envoleront en juin.', '« Bientôt » et « s\'envoleront » annoncent le futur. Le sujet est « le nid », au singulier : on écrit -ra, il abritera.'),
    F('c3-ani-406', 4, T, 'Demain, quand vous serez à la ferme, nous vous', 'montrer', 'montrerons', 'les terriers des lapins de garenne.', '« Quand vous serez à la ferme » annonce le futur. Le sujet est « nous » ; « vous » est le complément : nous montrerons.'),
    F('c3-ani-407', 4, T, 'Quand vous rentrerez demain, vous nous', 'raconter', 'raconterez', 'votre safari en Afrique.', '« Quand vous rentrerez » annonce le futur. Le sujet est « vous » ; « nous » est le complément : vous raconterez.'),
    F('c3-ani-408', 4, T, 'Dans dix ans, les petites tortues de ma grand-mère', 'être', 'seront', 'encore là, toujours aussi lentes.', '« Dans dix ans » annonce le futur. Le sujet est « les petites tortues » (elles) : être change de radical, elles seront.'),
    F('c3-ani-409', 4, T, 'Demain, pendant la balade, je', 'dessiner', 'dessinerai', 'les empreintes du cerf, et je les montrerai à papa.', '« Demain » et « je les montrerai » rendent le futur certain : avec « je », -rai sans s. « Je dessinerais » serait le conditionnel.'),
    F('c3-ani-410', 4, T, 'Quand nous arriverons au parc, vous', 'pouvoir', 'pourrez', 'nourrir les chèvres naines.', '« Quand nous arriverons » annonce le futur. Le sujet est « vous », pas « nous » : vous pourrez, avec deux r.')
  ]);

  LettresBank.add('conj-4', [
    // Palier 1 : QCM, les quatre formes (-er, -é, -ait, -ez)
    E('c4-ani-101', 1, T, 'Ce matin, le soigneur va', 'peser', 'peser', 'le bébé girafe.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['pesé', 'pesait', 'pesez']),
    E('c4-ani-102', 1, T, 'Hier, la fermière a', 'trier', 'trié', 'les œufs du poulailler.', 'Après l\'auxiliaire « avoir » (« a »), on écrit le participe passé : remplace par « vendu », c\'est -é.', ['trier', 'triait', 'triez']),
    E('c4-ani-103', 1, T, 'Autrefois, mon grand-père', 'soigner', 'soignait', 'les chevaux du village.', '« Autrefois » montre une habitude passée : c\'est l\'imparfait. On peut dire « vendait » : avec « il », -ait.', ['soigner', 'soigné', 'soignez']),
    E('c4-ani-104', 1, T, 'Aujourd\'hui, vous', 'aider', 'aidez', 'le vétérinaire, qui pèse les lapins.', 'Le sujet est « vous » et « qui pèse » est au présent : remplace par « vous prenez », c\'est -ez.', ['aider', 'aidé', 'aidiez']),
    E('c4-ani-105', 1, T, 'Les enfants aiment', 'observer', 'observer', 'les fourmis qui transportent des brindilles.', 'Après « aiment », le second verbe reste à l\'infinitif : on peut dire « aiment vendre », donc -er.', ['observé', 'observaient', 'observez']),
    E('c4-ani-106', 1, T, 'Ce matin, le vétérinaire a', 'examiner', 'examiné', 'les sabots du poney.', 'Après l\'auxiliaire « avoir » (« a »), c\'est le participe passé : on dirait « a vendu », donc -é.', ['examiner', 'examinait', 'examinez']),
    E('c4-ani-107', 1, T, 'Chaque hiver, autrefois, les mésanges', 'picorer', 'picoraient', 'les graines de notre mangeoire.', '« Autrefois » et « chaque hiver » montrent une habitude passée : on dirait « vendaient », c\'est -aient.', ['picorer', 'picoré', 'picorez']),
    E('c4-ani-108', 1, T, 'En ce moment, vous', 'filmer', 'filmez', 'un écureuil qui cache des noisettes.', 'Avec « vous » au présent, on dirait « vous prenez » : la terminaison est -ez, vous filmez.', ['filmer', 'filmé', 'filmiez']),
    E('c4-ani-109', 1, T, 'Pour', 'attirer', 'attirer', 'les papillons, nous semons des fleurs sauvages.', 'Après la préposition « pour », le verbe reste à l\'infinitif : on dirait « pour vendre », donc -er.', ['attiré', 'attirait', 'attirez']),
    E('c4-ani-110', 1, T, 'Ce printemps, la cigogne a', 'couver', 'couvé', 'ses œufs pendant un mois.', 'Après l\'auxiliaire « avoir » (« a »), on met le participe passé : on dirait « a vendu », donc -é.', ['couver', 'couvait', 'couvez']),

    // Palier 2 : saisie, -er contre -é
    E('c4-ani-201', 2, T, 'Cet après-midi, nous allons enfin', 'baigner', 'baigner', 'le chien, qui adore l\'eau.', '« Enfin » s\'intercale, mais c\'est « allons » qui commande : on dirait « nous allons enfin vendre », donc -er.'),
    E('c4-ani-202', 2, T, 'Hier soir, le palefrenier a longuement', 'brosser', 'brossé', 'la crinière de Black Beauty.', '« Longuement » s\'intercale après l\'auxiliaire « avoir » (« a ») : on dirait « a longuement vendu », donc -é.'),
    E('c4-ani-203', 2, T, 'Avant les premiers froids, le hérisson doit vite', 'trouver', 'trouver', 'un abri sec sous les feuilles.', '« Vite » s\'intercale, mais après « doit », le verbe reste à l\'infinitif : on dirait « doit vite vendre », donc -er.'),
    E('c4-ani-204', 2, T, 'Les soigneurs ont', 'préparer', 'préparé', 'des fruits pour les singes.', 'Après l\'auxiliaire « avoir » (« ont »), on écrit le participe passé : on dirait « ont vendu », donc -é.'),
    E('c4-ani-205', 2, T, 'Le soir, mon chat adore', 'grimper', 'grimper', 'tout en haut de l\'armoire pour surveiller la maison.', 'Après « adore », le second verbe reste à l\'infinitif : on dirait « adore vendre », donc -er.'),
    E('c4-ani-206', 2, T, 'Ce matin, j\'ai', 'repérer', 'repéré', 'un pic vert dans le verger.', 'Après « ai », l\'auxiliaire « avoir », on écrit le participe passé : on dirait « j\'ai vendu », donc -é.'),
    E('c4-ani-207', 2, T, 'Le castor commence à', 'ronger', 'ronger', 'le tronc du bouleau.', 'Après la préposition « à », le verbe reste à l\'infinitif : on dirait « commence à vendre », donc -er.'),
    E('c4-ani-208', 2, T, 'L\'été dernier, nous avons', 'compter', 'compté', 'les chauves-souris du clocher.', 'Après « avons », l\'auxiliaire « avoir », c\'est le participe passé : on dirait « nous avons vendu », donc -é.'),
    E('c4-ani-209', 2, T, 'Dans leur terrier, les marmottes peuvent', 'hiberner', 'hiberner', 'pendant près de six mois.', 'Après « peuvent », le second verbe reste à l\'infinitif : on dirait « peuvent vendre », donc -er.'),
    E('c4-ani-210', 2, T, 'Tu as', 'photographier', 'photographié', 'un martin-pêcheur au bord de la rivière.', 'Après « as », l\'auxiliaire « avoir », on écrit le participe passé : on dirait « tu as vendu », donc -é.'),

    // Palier 3 : saisie, -er, -é ou -ez
    E('c4-ani-301', 3, T, 'En ce moment, le chien et vous', 'rentrer', 'rentrez', 'les moutons à la bergerie.', '« Le chien et vous », c\'est « vous » ; « en ce moment » montre le présent : on dirait « vous prenez », donc -ez, vous rentrez.'),
    E('c4-ani-302', 3, T, 'Après le passage du renard, le fermier a soigneusement', 'réparer', 'réparé', 'la clôture du poulailler.', '« Soigneusement » sépare l\'auxiliaire « a » du verbe : on dirait « a soigneusement vendu », donc -é.'),
    E('c4-ani-303', 3, T, 'Pour garder les perruches en bonne santé, il faudra chaque matin', 'changer', 'changer', 'l\'eau de leur abreuvoir.', '« Chaque matin » s\'intercale, mais « il faudra » commande le verbe : on dirait « il faudra chaque matin vendre », donc -er.'),
    E('c4-ani-304', 3, T, 'Assis sans bruit sous le vieux chêne, vous', 'écouter', 'écoutez', 'le rossignol qui chante dans la haie.', 'Le sujet est « vous » et « qui chante » est au présent : on dirait « vous prenez », la terminaison est -ez.'),
    E('c4-ani-305', 3, T, 'Avez-vous', 'remarquer', 'remarqué', 'les traces du blaireau dans la neige ?', 'Dans « avez-vous », on reconnaît l\'auxiliaire « avoir » : on dirait « avez-vous vendu », donc -é.'),
    E('c4-ani-306', 3, T, 'Vous savez', 'imiter', 'imiter', 'le cri du coucou !', 'Le verbe conjugué est « savez » ; le second verbe reste à l\'infinitif : on dirait « vous savez vendre », donc -er.'),
    E('c4-ani-307', 3, T, 'Avec l\'aide du garde, nous avons enfin', 'aménager', 'aménagé', 'une mare où les tritons pourront pondre.', '« Enfin » sépare l\'auxiliaire « avons » du verbe : on dirait « nous avons enfin vendu », donc -é.'),
    E('c4-ani-308', 3, T, 'En ce moment, avec vos jumelles, vous', 'guetter', 'guettez', 'les vautours au-dessus des falaises.', 'Le sujet est « vous » et l\'action se passe maintenant : on dirait « vous prenez », la terminaison est -ez.'),
    E('c4-ani-309', 3, T, 'Sans', 'déranger', 'déranger', 'les faons, nous marchons sur la pointe des pieds.', 'Après la préposition « sans », le verbe reste à l\'infinitif : on dirait « sans vendre », donc -er.'),
    E('c4-ani-310', 3, T, 'Pour les orangs-outans, qui aiment se balancer, la soigneuse a', 'installer', 'installé', 'un grand hamac de cordes.', 'Malgré l\'infinitif « se balancer » plus tôt, ce verbe suit l\'auxiliaire « a » : on dirait « a vendu », donc -é.'),

    // Palier 4 : saisie, les quatre formes, avec des pièges
    E('c4-ani-401', 4, T, 'Autrefois, chaque soir, le vieux berger nous', 'raconter', 'racontait', 'des légendes de la montagne.', '« Nous » n\'est pas le sujet, c\'est « le vieux berger » (il) : habitude passée, imparfait, donc -ait.'),
    E('c4-ani-402', 4, T, 'Vous allez', 'adorer', 'adorer', 'les bébés pandas du zoo !', 'Le verbe conjugué est « allez » ; le second reste à l\'infinitif : on dirait « vous allez vendre », donc -er.'),
    E('c4-ani-403', 4, T, 'Pour ne pas réveiller les faons, les promeneurs ont dû', 'contourner', 'contourner', 'les hautes herbes du pré.', 'Piège : après « ont », le participe est « dû » ; le verbe suivant reste à l\'infinitif : on dirait « ont dû vendre », donc -er.'),
    E('c4-ani-404', 4, T, 'Le soigneur se lève très tôt pour bien', 'préparer', 'préparer', 'le repas des éléphants.', 'La préposition « pour » est un peu plus loin, mais elle commande le verbe : on dirait « pour bien vendre », donc -er.'),
    E('c4-ani-405', 4, T, 'Quand j\'étais petit, mon père, qui adorait la montagne,', 'élever', 'élevait', 'des chèvres dans un chalet.', 'Le sujet « mon père » est loin du verbe, mais c\'est un passé qui durait : on dirait « il vendait », donc -ait.'),
    E('c4-ani-406', 4, T, 'Aujourd\'hui, c\'est vous qui', 'présenter', 'présentez', 'l\'exposé sur les hiboux, et la classe vous écoute.', 'Le sujet « qui » remplace « vous » : au présent (« la classe vous écoute »), on dirait « vous prenez », donc -ez.'),
    E('c4-ani-407', 4, T, 'Les hirondelles, que nous admirions tout l\'été, ont déjà', 'regagner', 'regagné', 'l\'Afrique pour l\'hiver.', 'Malgré « admirions » et « déjà », le verbe suit l\'auxiliaire « ont » : on dirait « ont déjà vendu », donc -é.'),
    E('c4-ani-408', 4, T, 'Autrefois, les sacs de farine, c\'était l\'âne du meunier qui les', 'porter', 'portait', 'jusqu\'au village.', 'Piège : « les » est le complément. Le sujet est « qui », mis pour « l\'âne », au singulier : on dirait « il vendait », donc -ait.'),
    E('c4-ani-409', 4, T, 'Tu as envie de', 'promener', 'promener', 'le chien de la voisine ?', 'Ici, c\'est la préposition « de » qui commande, pas « as » : on dirait « envie de vendre », donc -er.'),
    E('c4-ani-410', 4, T, 'Vous avez', 'récompenser', 'récompensé', 'le chien avec une friandise.', 'Le sujet est « vous », mais « avez » est l\'auxiliaire « avoir » : on dirait « vous avez vendu », donc -é.')
  ]);
})();
