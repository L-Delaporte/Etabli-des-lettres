/** Thème mythes : questions des terres 9 à 12 de la route des Architectes (grammaire). Textes originaux. */
(function () {
  const T = 'mythes';
  const P = LettresBank.choice('gram-9', 'gram-propositions');
  const R = LettresBank.choice('gram-10', 'gram-relatives');
  const V = LettresBank.choice('gram-11', 'gram-invariables');

  // Terre 12 : les onze cartes de la route
  const M = {
    nat: LettresBank.choice('gram-12', 'gram-nature'),
    suj: LettresBank.choice('gram-12', 'gram-sujet'),
    typ: LettresBank.choice('gram-12', 'gram-types-phrases'),
    det: LettresBank.choice('gram-12', 'gram-det-pronoms'),
    cod: LettresBank.choice('gram-12', 'gram-cod'),
    coi: LettresBank.choice('gram-12', 'gram-coi'),
    cc: LettresBank.choice('gram-12', 'gram-cc'),
    att: LettresBank.choice('gram-12', 'gram-attribut'),
    pro: LettresBank.choice('gram-12', 'gram-propositions'),
    rel: LettresBank.choice('gram-12', 'gram-relatives'),
    inv: LettresBank.choice('gram-12', 'gram-invariables')
  };

  // La bonne réponse, puis les trois autres de la liste comme mauvais choix
  const sauf = (liste, bonne) => liste.filter(x => x !== bonne);

  // Propositions
  const NB = ['une', 'deux', 'trois', 'quatre'];
  const JUX = 'deux propositions juxtaposées';
  const COO = 'deux propositions coordonnées';
  const SUB = 'une principale et une subordonnée';
  const UNE = 'une seule proposition';
  const ST = [JUX, COO, SUB, UNE];
  const PIND = 'proposition indépendante';
  const PPRI = 'proposition principale';
  const PSUB = 'proposition subordonnée';
  const PREL = 'proposition relative';
  const NP = [PIND, PPRI, PSUB, PREL];
  const COMBIEN = 'Combien de propositions compte la phrase ';
  const CONSTR = 'Comment est construite la phrase ';
  const NPROP = 'quelle est la nature de la proposition entre crochets ?';

  // Mots invariables
  const ADV = 'adverbe';
  const PREP = 'préposition';
  const CCOO = 'conjonction de coordination';
  const CSUB = 'conjonction de subordination';
  const INV = [ADV, PREP, CCOO, CSUB];
  const PR = ['qui', 'que', 'dont', 'où'];
  const QUE = [CSUB, 'pronom relatif', PREP, CCOO];
  const NMOT = 'quelle est la nature du mot entre crochets ?';
  const NGRP = 'quelle est la nature du groupe entre crochets ?';
  const ANT = 'quel est l\'antécédent du pronom relatif ?';
  const QREL = 'Quelle est la proposition relative dans la phrase ';

  // Fonctions
  const SUJ = 'sujet';
  const COD = 'complément d\'objet direct';
  const COI = 'complément d\'objet indirect';
  const CC = 'complément circonstanciel';
  const ATT = 'attribut du sujet';
  const F5 = [COD, SUJ, CC, ATT];
  const F6 = [COD, COI, SUJ, CC];
  const LIEU = 'complément circonstanciel de lieu';
  const TEMPS = 'complément circonstanciel de temps';
  const MAN = 'complément circonstanciel de manière';
  const CAUSE = 'complément circonstanciel de cause';
  const F7 = [LIEU, TEMPS, MAN, CAUSE];
  const TYP = ['déclarative', 'interrogative', 'impérative', 'exclamative'];
  const NAT = ['nom', 'verbe', 'adjectif', 'adverbe'];
  const DP = ['déterminant', 'pronom', 'nom', 'adverbe'];
  const FGRP = 'quelle est la fonction du groupe entre crochets ?';
  const FMOT = 'quelle est la fonction du mot entre crochets ?';

  LettresBank.add('gram-9', [
    // Palier 1 : compter les verbes conjugués
    P('g9-myt-101', 1, T, COMBIEN + '[Thor monte sur son char et ses deux boucs s\'élancent] ?', 'deux', sauf(NB, 'deux'), 'Il y a deux verbes conjugués, « monte » et « s\'élancent » : la phrase compte donc deux propositions.'),
    P('g9-myt-102', 1, T, COMBIEN + '[Le dieu Ptah protège tous les artisans de la ville de Memphis] ?', 'une', sauf(NB, 'une'), 'Un seul verbe conjugué, « protège » : la phrase n\'a qu\'une proposition, même si elle est longue.'),
    P('g9-myt-103', 1, T, COMBIEN + '[Hélios se lève, Séléné se couche, Éos colore le ciel] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « se lève », « se couche » et « colore ». Cela fait trois propositions.'),
    P('g9-myt-104', 1, T, COMBIEN + '[Avec son manteau de plumes, Freyja vole comme un faucon] ?', 'une', sauf(NB, 'une'), 'Le seul verbe conjugué est « vole ». « Avec son manteau de plumes » est un complément, pas une proposition.'),
    P('g9-myt-105', 1, T, COMBIEN + '[Orphée prend sa lyre et les oiseaux se taisent] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « prend » et « se taisent » : deux propositions, reliées par « et ».'),
    P('g9-myt-106', 1, T, COMBIEN + '[Iris déploie son écharpe ; un arc-en-ciel apparaît] ?', 'deux', sauf(NB, 'deux'), 'On trouve un verbe conjugué de chaque côté du point-virgule, « déploie » et « apparaît » : deux propositions.'),
    P('g9-myt-107', 1, T, COMBIEN + '[Depuis toujours, les Nornes arrosent les racines du frêne Yggdrasil] ?', 'une', sauf(NB, 'une'), 'Un seul verbe conjugué, « arrosent » : un verbe conjugué, une proposition. « Depuis toujours » est un complément.'),
    P('g9-myt-108', 1, T, COMBIEN + '[Bragi récite, Idunn sourit, Thor applaudit, Odin écoute] ?', 'quatre', sauf(NB, 'quatre'), 'Compte les verbes conjugués : récite, sourit, applaudit, écoute. Quatre verbes, donc quatre propositions.'),
    P('g9-myt-109', 1, T, COMBIEN + '[Poséidon frappe le rocher, mais Athéna plante un olivier] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « frappe » et « plante » : deux propositions reliées par « mais ».'),
    P('g9-myt-110', 1, T, COMBIEN + '[Rê navigue, Thot écrit, Hathor danse et Bès joue du tambourin] ?', 'quatre', sauf(NB, 'quatre'), 'Quatre verbes conjugués : navigue, écrit, danse, joue. La phrase a donc quatre propositions.'),
    // Palier 2 : comment la phrase est construite
    P('g9-myt-201', 2, T, CONSTR + '[Pégase frappe le rocher, une source jaillit] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « frappe » et « jaillit », séparés par une simple virgule : les propositions sont juxtaposées.'),
    P('g9-myt-202', 2, T, CONSTR + '[Hermès trouve une carapace de tortue et il invente la lyre] ?', COO, sauf(ST, COO), 'Deux verbes conjugués, « trouve » et « invente », reliés par « et », une conjonction de coordination : propositions coordonnées.'),
    P('g9-myt-203', 2, T, CONSTR + '[Les fleurs reviennent quand Perséphone retrouve sa mère] ?', SUB, sauf(ST, SUB), '« quand » introduit « quand Perséphone retrouve sa mère », qui dépend de l\'autre proposition : c\'est une subordonnée.'),
    P('g9-myt-204', 2, T, CONSTR + '[La déesse Hathor porte le disque du soleil entre ses cornes] ?', UNE, sauf(ST, UNE), 'Il n\'y a qu\'un verbe conjugué, « porte » : la phrase ne contient qu\'une seule proposition.'),
    P('g9-myt-205', 2, T, CONSTR + '[Heimdall entend tout ; il perçoit même la pousse de l\'herbe] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « entend » et « perçoit », séparés par un point-virgule sans mot de liaison : elles sont juxtaposées.'),
    P('g9-myt-206', 2, T, CONSTR + '[Les dieux nordiques restent jeunes, car Idunn leur donne ses pommes] ?', COO, sauf(ST, COO), '« car » fait partie de la liste mais, ou, et, or, ni, car : c\'est une conjonction de coordination. Les propositions sont coordonnées.'),
    P('g9-myt-207', 2, T, CONSTR + '[Ulysse sourit parce que Nausicaa l\'accueille gentiment] ?', SUB, sauf(ST, SUB), '« parce que » introduit « parce que Nausicaa l\'accueille gentiment », qui dépend de « Ulysse sourit » : c\'est une subordonnée.'),
    P('g9-myt-208', 2, T, CONSTR + '[Les Égyptiens disent que Khnoum façonne les humains sur son tour de potier] ?', SUB, sauf(ST, SUB), 'Deux verbes conjugués, « disent » et « façonne ». « que » introduit la seconde proposition, qui dépend de la première.'),
    P('g9-myt-209', 2, T, CONSTR + '[Le bateau magique de Freyr se plie comme un simple mouchoir] ?', UNE, sauf(ST, UNE), 'Le seul verbe conjugué est « se plie » : un verbe conjugué, donc une seule proposition.'),
    P('g9-myt-210', 2, T, CONSTR + '[Skadi aime la montagne, mais Njörd préfère la mer] ?', COO, sauf(ST, COO), '« aime » et « préfère » sont conjugués. Ils sont reliés par « mais », une conjonction de coordination : propositions coordonnées.'),
    // Palier 3 : principale, subordonnée, indépendante ; mots de liaison
    P('g9-myt-301', 3, T, COMBIEN + '[Quand Orphée chante, les arbres se penchent et les rivières s\'arrêtent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « chante », « se penchent » et « s\'arrêtent ». La phrase a donc trois propositions.'),
    P('g9-myt-302', 3, T, 'Dans « [Lorsque Rê monte dans sa barque], le jour se lève », ' + NPROP, PSUB, sauf(NP, PSUB), '« Lorsque » est une conjonction de subordination : la proposition qu\'il introduit dépend de « le jour se lève ».'),
    P('g9-myt-303', 3, T, 'Dans « [Les habitants choisissent Athéna] parce que son olivier leur plaît », ' + NPROP, PPRI, sauf(NP, PPRI), 'Cette proposition commande la subordonnée « parce que son olivier leur plaît » : c\'est la proposition principale.'),
    P('g9-myt-304', 3, T, 'Dans « Thot invente l\'écriture et [Seshat veille sur les bibliothèques] », ' + NPROP, PIND, sauf(NP, PIND), 'Elle est reliée par « et » et ne dépend d\'aucune autre : c\'est une proposition indépendante, coordonnée à la première.'),
    P('g9-myt-305', 3, T, 'Dans « Les Muses dansent [dès que] leur maître accorde sa lyre », ' + NGRP, CSUB, sauf(INV, CSUB), '« dès que » introduit la proposition « dès que leur maître accorde sa lyre », qui dépend de l\'autre : conjonction de subordination.'),
    P('g9-myt-306', 3, T, 'Dans « Télémaque est joyeux, [car] son père rentre enfin à Ithaque », ' + NMOT, CCOO, sauf(INV, CCOO), '« car » fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions indépendantes. C\'est une conjonction de coordination.'),
    P('g9-myt-307', 3, T, COMBIEN + '[Si le vent reste doux, Jason et ses compagnons atteindront la Colchide] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués : « reste » et « atteindront ». Ici, « et » relie deux groupes, « Jason » et « ses compagnons ».'),
    P('g9-myt-308', 3, T, 'Dans « [Bastet ronronne] et les enfants s\'endorment », ' + NPROP, PIND, sauf(NP, PIND), 'Les deux propositions sont reliées par « et » et aucune ne dépend de l\'autre : chacune est une proposition indépendante.'),
    P('g9-myt-309', 3, T, 'Dans « Les Grecs racontaient [que les vents obéissaient au roi Éole] », ' + NPROP, PSUB, sauf(NP, PSUB), 'Elle commence par la conjonction « que » et complète le verbe « racontaient » : elle dépend de lui, c\'est une subordonnée.'),
    P('g9-myt-310', 3, T, COMBIEN + '[Amphion joue de la lyre, les pierres se soulèvent toutes seules et le mur de Thèbes grandit] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « joue », « se soulèvent » et « grandit ». Une virgule puis « et » séparent les trois propositions.'),
    // Palier 4 : pièges (infinitif, temps composé, virgules sans verbe, relative au milieu)
    P('g9-myt-401', 4, T, COMBIEN + '[Les Muses aiment chanter et danser près de la source] ?', 'une', sauf(NB, 'une'), '« chanter » et « danser » sont à l\'infinitif : ils ne comptent pas. Seul « aiment » est conjugué, donc une proposition.'),
    P('g9-myt-402', 4, T, COMBIEN + '[Des nains habiles ont fabriqué des cheveux d\'or pour Sif] ?', 'une', sauf(NB, 'une'), '« ont fabriqué » est un seul verbe, au passé composé : l\'auxiliaire et le participe vont ensemble. Une seule proposition.'),
    P('g9-myt-403', 4, T, COMBIEN + '[Hathor aime la musique, la danse, les fleurs et les fêtes] ?', 'une', sauf(NB, 'une'), 'Les virgules séparent des noms, pas des verbes. Seul « aime » est conjugué : la phrase a une seule proposition.'),
    P('g9-myt-404', 4, T, COMBIEN + '[Le dauphin qui porte Arion nage vers le rivage] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués : « porte » et « nage ». La proposition « qui porte Arion » est glissée au milieu de l\'autre.'),
    P('g9-myt-405', 4, T, CONSTR + '[Triptolème veut semer le blé et nourrir tous les hommes] ?', UNE, sauf(ST, UNE), '« semer » et « nourrir » sont des infinitifs : ils ne comptent pas. Seul « veut » est conjugué : une seule proposition.'),
    P('g9-myt-406', 4, T, COMBIEN + '[Quand Thor est rentré à Asgard, Sif court l\'embrasser et les dieux préparent un festin] ?', 'trois', sauf(NB, 'trois'), '« est rentré » compte pour un seul verbe (passé composé) et « embrasser » est un infinitif. Restent « est rentré », « court », « préparent » : trois.'),
    P('g9-myt-407', 4, T, CONSTR + '[Écoute, la flûte de Pan résonne dans la vallée] ?', JUX, sauf(ST, JUX), '« Écoute » est conjugué, à l\'impératif : il compte. Avec « résonne », cela fait deux propositions séparées par une virgule.'),
    P('g9-myt-408', 4, T, 'Dans « Les Égyptiens pensaient [que] le ciel était le corps de Nout », ' + NMOT, CSUB, sauf(INV, CSUB), 'Juste avant « que », il y a un verbe et non un nom : il introduit « que le ciel était… ». C\'est une conjonction de subordination.'),
    P('g9-myt-409', 4, T, COMBIEN + '[Homère raconte que le héros embrasse le sol quand il retrouve Ithaque] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « raconte », « embrasse » et « retrouve ». Il y a donc trois propositions, même sans virgule.'),
    P('g9-myt-410', 4, T, CONSTR + '[Le collier que Freyja porte brille comme une flamme] ?', SUB, sauf(ST, SUB), 'Deux verbes conjugués : « porte » et « brille ». « que Freyja porte » est une subordonnée glissée dans la principale.')
  ]);

  LettresBank.add('gram-10', [
    // Palier 1 : repérer le pronom relatif et son antécédent tout proche
    R('g10-myt-101', 1, T, 'Quel est le pronom relatif dans la phrase [Le singe qui escorte le moine s\'appelle Sun Wukong] ?', 'qui', sauf(PR, 'qui'), '« qui » suit le nom « singe » et le reprend : c\'est le pronom relatif. Les autres mots ne sont pas dans la phrase.'),
    R('g10-myt-102', 1, T, 'Quel est le pronom relatif dans la phrase [Le marteau que Thor soulève s\'appelle Mjöllnir] ?', 'que', sauf(PR, 'que'), '« que » se trouve juste après le nom « marteau » et le reprend : c\'est le pronom relatif de la phrase.'),
    R('g10-myt-103', 1, T, 'Quel est le pronom relatif dans la phrase [Asgard est la cité où vivent les dieux nordiques] ?', 'où', sauf(PR, 'où'), '« où » reprend le nom « cité » et dit le lieu : c\'est le pronom relatif. Il porte un accent, pour ne pas le confondre avec « ou » (ou bien).'),
    R('g10-myt-104', 1, T, 'Quel est le pronom relatif dans la phrase [Le cheval dont Odin est fier possède huit pattes] ?', 'dont', sauf(PR, 'dont'), '« dont » reprend le nom « cheval » : Odin est fier de ce cheval. C\'est le pronom relatif de la phrase.'),
    R('g10-myt-105', 1, T, 'Quel est le pronom relatif dans la phrase [Ulysse remercie les marins qui le ramènent à Ithaque] ?', 'qui', sauf(PR, 'qui'), '« qui » est placé juste après le nom « marins » et le reprend : ce sont les marins qui ramènent Ulysse.'),
    R('g10-myt-106', 1, T, 'Dans « L\'olivier [que] la déesse a planté donne de beaux fruits », ' + ANT, 'olivier', ['déesse', 'fruits', 'planté'], 'Le nom placé juste avant « que » est « olivier » : la déesse a planté l\'olivier. C\'est l\'antécédent.'),
    R('g10-myt-107', 1, T, 'Dans « Isis possède de grandes ailes [qui] protègent son fils », ' + ANT, 'ailes', ['grandes', 'fils', 'protègent'], 'Juste avant « qui », il y a le nom « ailes » : ce sont les ailes qui protègent son fils. C\'est l\'antécédent.'),
    R('g10-myt-108', 1, T, 'Dans « Les enfants égyptiens aiment le dieu [qui] joue du tambourin », ' + ANT, 'dieu', ['enfants', 'tambourin', 'aiment'], 'Le nom juste avant « qui » est « dieu » : c\'est le dieu qui joue du tambourin. C\'est l\'antécédent.'),
    R('g10-myt-109', 1, T, 'Dans « Voici la forge [où] travaillent les nains habiles », ' + ANT, 'forge', ['nains', 'travaillent', 'voici'], 'Le nom juste avant « où » est « forge » : les nains travaillent dans la forge. C\'est l\'antécédent.'),
    R('g10-myt-110', 1, T, 'Dans « Bragi récite un poème [que] tous les dieux applaudissent », ' + ANT, 'poème', ['récite', 'dieux', 'applaudissent'], 'Juste avant « que », on lit le nom « poème » : les dieux applaudissent le poème. C\'est l\'antécédent.'),
    // Palier 2 : délimiter la relative ; antécédent suivi d'un adjectif
    R('g10-myt-201', 2, T, QREL + '[Le pont qui mène à Asgard brille dans le ciel] ?', 'qui mène à Asgard', ['le pont', 'brille dans le ciel', 'le pont brille dans le ciel'], 'La relative commence par le pronom « qui » et donne une précision sur « pont » : « qui mène à Asgard ».'),
    R('g10-myt-202', 2, T, QREL + '[Les enfants dessinent la barque que Rê conduit chaque jour] ?', 'que Rê conduit chaque jour', ['les enfants dessinent', 'la barque', 'dessinent la barque'], 'Elle commence par « que » et précise le nom « barque » : la relative est « que Rê conduit chaque jour ».'),
    R('g10-myt-203', 2, T, QREL + '[La déesse dont le char est tiré par des chats s\'appelle Freyja] ?', 'dont le char est tiré par des chats', ['le char est tiré par des chats', 's\'appelle Freyja', 'la déesse s\'appelle Freyja'], 'Elle commence par « dont » et précise le nom « déesse » : la relative est « dont le char est tiré par des chats ».'),
    R('g10-myt-204', 2, T, QREL + '[Le héros retrouve l\'île où l\'attend la fidèle Pénélope] ?', 'où l\'attend la fidèle Pénélope', ['le héros retrouve l\'île', 'le héros retrouve', 'l\'île'], 'Elle commence par « où » et précise le nom « île » : la relative est « où l\'attend la fidèle Pénélope ».'),
    R('g10-myt-205', 2, T, 'Dans « Hermès porte un chapeau rond [qui] le protège du soleil », ' + ANT, 'chapeau', ['rond', 'porte', 'soleil'], '« rond » est un adjectif : l\'antécédent est un nom. C\'est le chapeau qui protège Hermès, donc l\'antécédent est « chapeau ».'),
    R('g10-myt-206', 2, T, 'Dans « Les Muses habitent une montagne boisée [que] les poètes adorent », ' + ANT, 'montagne', ['boisée', 'adorent', 'poètes'], '« boisée » est un adjectif qui décrit la montagne. Les poètes adorent la montagne : l\'antécédent est le nom « montagne ».'),
    R('g10-myt-207', 2, T, 'Dans « La déesse égyptienne [dont] la plume est légère s\'appelle Maât », ' + ANT, 'déesse', ['égyptienne', 'plume', 'légère'], '« égyptienne » est un adjectif. L\'antécédent est le nom « déesse » : la plume de la déesse est légère.'),
    R('g10-myt-208', 2, T, 'Dans « Le jardin merveilleux [où] poussent les pommes d\'or appartient à Héra », ' + ANT, 'jardin', ['merveilleux', 'pommes', 'appartient'], '« merveilleux » est un adjectif. Les pommes d\'or poussent dans le jardin : l\'antécédent est le nom « jardin ».'),
    R('g10-myt-209', 2, T, QREL + '[La chèvre qui nourrit le petit Zeus s\'appelle Amalthée] ?', 'qui nourrit le petit Zeus', ['la chèvre', 's\'appelle Amalthée', 'la chèvre s\'appelle Amalthée'], 'Elle commence par « qui » et précise le nom « chèvre » : la relative est « qui nourrit le petit Zeus ».'),
    R('g10-myt-210', 2, T, 'Dans « Thor conduit un char solide [que] tirent deux boucs », ' + ANT, 'char', ['solide', 'boucs', 'conduit'], '« solide » est un adjectif. Le nom repris par « que » est « char » : deux boucs tirent le char.'),
    // Palier 3 : supprimer la relative, dire ce qu'elle précise
    R('g10-myt-301', 3, T, 'Si on supprime la relative de la phrase [La chouette qui accompagne Athéna voit dans la nuit], que reste-t-il ?', 'La chouette voit dans la nuit', ['La chouette accompagne Athéna', 'Qui accompagne Athéna', 'La chouette voit'], 'On enlève « qui accompagne Athéna » et la phrase reste correcte : « La chouette voit dans la nuit ».'),
    R('g10-myt-302', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'La lyre que tient Apollon est dorée.', ['Apollon dit que sa lyre est dorée.', 'Apollon tient une lyre dorée.', 'La lyre est dorée et Apollon la tient.'], 'Dans « La lyre que tient Apollon », « que » suit le nom « lyre » et le reprend : c\'est un pronom relatif.'),
    R('g10-myt-303', 3, T, 'Dans « Le scarabée qui pousse le soleil s\'appelle Khépri », quel mot la relative [qui pousse le soleil] précise-t-elle ?', 'le nom scarabée', ['le nom soleil', 'le verbe pousse', 'le nom Khépri'], 'La relative joue le rôle d\'un adjectif : elle précise le nom placé juste avant « qui », c\'est-à-dire « scarabée ».'),
    R('g10-myt-304', 3, T, 'Si on supprime la relative de la phrase [Les nains qui vivent sous la montagne forgent des trésors], que reste-t-il ?', 'Les nains forgent des trésors', ['Les nains vivent sous la montagne', 'Qui vivent sous la montagne', 'Les nains forgent'], 'On retire « qui vivent sous la montagne » : il reste « Les nains forgent des trésors », une phrase correcte.'),
    R('g10-myt-305', 3, T, 'Dans « Déméter offre des grains de blé [qui] germeront dans les champs d\'Éleusis », ' + ANT, 'grains', ['blé', 'champs', 'germeront'], 'Le nom juste avant « qui » est « blé », mais « germeront » est au pluriel : ce sont les grains qui germeront. L\'antécédent est « grains ».'),
    R('g10-myt-306', 3, T, QREL + '[Quand le jour se lève, la déesse Éos ouvre les portes que franchit le char du soleil] ?', 'que franchit le char du soleil', ['quand le jour se lève', 'la déesse Éos ouvre les portes', 'la déesse Éos ouvre'], '« quand le jour se lève » est une subordonnée, mais pas une relative. La relative commence par « que » après « portes ».'),
    R('g10-myt-307', 3, T, 'Laquelle de ces phrases contient une proposition [relative] ?', 'Le feu que Prométhée apporte réchauffe les hommes.', ['Prométhée sait que le feu réchauffe les hommes.', 'Prométhée apporte le feu aux hommes.', 'Le feu réchauffe les hommes et ils sourient.'], 'Dans cette phrase, « que » suit le nom « feu » et le reprend : pronom relatif. Dans « sait que », aucun nom n\'est devant.'),
    R('g10-myt-308', 3, T, 'Dans « Les sœurs du destin [qui] arrosent le grand frêne connaissent l\'avenir », ' + ANT, 'sœurs', ['destin', 'frêne', 'avenir'], '« destin » est collé à « qui », mais ce sont les sœurs, les Nornes, qui arrosent le frêne (« arrosent » est au pluriel). L\'antécédent est « sœurs ».'),
    R('g10-myt-309', 3, T, 'Dans « Le dieu Ptah veille sur les ateliers [où], du matin au soir, travaillent les sculpteurs », ' + ANT, 'ateliers', ['sculpteurs', 'matin', 'soir'], 'Les sculpteurs, sujet inversé, travaillent dans les ateliers : « où » reprend le nom « ateliers », placé juste avant lui. C\'est l\'antécédent.'),
    R('g10-myt-310', 3, T, 'Si on supprime la relative de la phrase [Le manteau que Freyja prête à Loki permet de voler], que reste-t-il ?', 'Le manteau permet de voler', ['Freyja prête le manteau à Loki', 'Que Freyja prête à Loki', 'Le manteau prête à Loki'], 'On retire « que Freyja prête à Loki » : il reste « Le manteau permet de voler », une phrase qui tient seule.'),
    // Palier 4 : pièges (que conjonction, qui interrogatif, antécédent repéré par l'accord)
    R('g10-myt-401', 4, T, 'Dans « Hermès annonce [que] le banquet des dieux commence », ' + NMOT, CSUB, sauf(QUE, CSUB), 'Aucun nom n\'est placé juste avant « que » : il ne reprend rien. C\'est une conjonction de subordination, pas un pronom relatif.'),
    R('g10-myt-402', 4, T, 'Dans « Le message [que] le dieu Hermès apporte réjouit tous les dieux », ' + NMOT, 'pronom relatif', sauf(QUE, 'pronom relatif'), 'Ici, « que » suit le nom « message » et le reprend : Hermès apporte le message. C\'est un pronom relatif.'),
    R('g10-myt-403', 4, T, 'Dans « Les ailes du cheval [que] les enfants ont dessinées sont immenses », ' + ANT, 'ailes', ['cheval', 'enfants', 'immenses'], 'Piège : le nom juste avant est « cheval », mais « dessinées » est au féminin pluriel. Les enfants ont dessiné les ailes.'),
    R('g10-myt-404', 4, T, 'Dans « Je relis le recueil de légendes [que] ma tante m\'a prêté », ' + ANT, 'recueil', ['légendes', 'tante', 'prêté'], 'Piège : « prêté » est au masculin singulier, il ne va pas avec « légendes ». Ma tante m\'a prêté le recueil.'),
    R('g10-myt-405', 4, T, 'Dans « Les marins grecs croient [que] le roi Éole garde les vents dans une outre », ' + NMOT, CSUB, sauf(QUE, CSUB), 'Juste avant « que », il y a un verbe, « croient », et non un nom : « que » ne reprend rien. Conjonction de subordination.'),
    R('g10-myt-406', 4, T, 'Si on supprime la relative de la phrase [Le héros que tu vois sur ce vase s\'appelle Thésée], que reste-t-il ?', 'Le héros s\'appelle Thésée', ['Tu vois le héros sur ce vase', 'Le héros que tu vois', 'Que tu vois sur ce vase'], 'La relative va jusqu\'à « vase » : « que tu vois sur ce vase ». Sans elle, il reste « Le héros s\'appelle Thésée ».'),
    R('g10-myt-407', 4, T, 'Dans quelle phrase le mot « qui » est-il un [pronom relatif] ?', 'Voici le dieu qui garde le pont.', ['Qui garde le pont Bifröst ?', 'À qui Heimdall ouvre-t-il le pont ?', 'Qui est Heimdall ?'], 'Dans « le dieu qui garde », « qui » suit le nom « dieu » et le reprend. Ailleurs, il sert à poser une question.'),
    R('g10-myt-408', 4, T, 'Dans « L\'île [où] règne le sage Alcinoos accueille tous les voyageurs », ' + ANT, 'île', ['règne', 'voyageurs', 'sage'], 'Le nom juste avant « où » est « île » : Alcinoos règne sur cette île. Placé après le pronom, « Alcinoos » est le sujet.'),
    R('g10-myt-409', 4, T, QREL + '[La statue que Pygmalion a sculptée dans l\'ivoire devient vivante] ?', 'que Pygmalion a sculptée dans l\'ivoire', ['la statue devient vivante', 'que Pygmalion a sculptée', 'que Pygmalion a sculptée dans l\'ivoire devient vivante'], 'La relative va de « que » jusqu\'à « ivoire », qui dit dans quoi elle est sculptée. Il reste « La statue devient vivante ».'),
    R('g10-myt-410', 4, T, 'Dans « Connais-tu la déesse [que] les chats accompagnent partout ? », ' + NMOT, 'pronom relatif', sauf(QUE, 'pronom relatif'), '« que » suit le nom « déesse » et le reprend : les chats accompagnent la déesse. Pronom relatif, même dans une question.')
  ]);

  LettresBank.add('gram-11', [
    // Palier 1 : cas nets
    V('g11-myt-101', 1, T, 'Dans « Atalante court [très] vite sur le sable », ' + NMOT, ADV, sauf(INV, ADV), '« très » ne change jamais et nuance le mot « vite » : elle court vite, et même très vite. C\'est un adverbe.'),
    V('g11-myt-102', 1, T, 'Dans « Ratatosk grimpe [sur] le tronc du grand frêne », ' + NMOT, PREP, sauf(INV, PREP), '« sur » introduit le groupe « le tronc du grand frêne » pour dire où il grimpe : c\'est une préposition.'),
    V('g11-myt-103', 1, T, 'Dans « Bilbon est petit, [mais] il part à l\'aventure », ' + NMOT, CCOO, sauf(INV, CCOO), '« mais » est le premier mot de la liste mais, ou, et, or, ni, car : il relie deux propositions. Conjonction de coordination.'),
    V('g11-myt-104', 1, T, 'Dans « Les oiseaux se taisent [quand] Orphée chante », ' + NMOT, CSUB, sauf(INV, CSUB), '« quand » introduit la proposition « quand Orphée chante » : c\'est une conjonction de subordination.'),
    V('g11-myt-105', 1, T, 'Dans « Séléné traverse [lentement] le ciel de la nuit », ' + NMOT, ADV, sauf(INV, ADV), '« lentement » ne change jamais et précise le verbe « traverse » : elle traverse comment ? lentement. C\'est un adverbe.'),
    V('g11-myt-106', 1, T, 'Dans « La déesse Freyja voyage [avec] ses deux chats », ' + NMOT, PREP, sauf(INV, PREP), '« avec » introduit le groupe « ses deux chats » : c\'est une préposition, comme à, de, dans, pour ou sans.'),
    V('g11-myt-107', 1, T, 'Dans « Préfères-tu les contes d\'Égypte [ou] les légendes du Nord ? », ' + NMOT, CCOO, sauf(INV, CCOO), '« ou » sans accent fait partie de la liste mais, ou, et, or, ni, car : il relie deux groupes. Conjonction de coordination.'),
    V('g11-myt-108', 1, T, 'Dans « Les dieux sourient [parce que] Bragi récite un beau poème », ' + NGRP, CSUB, sauf(INV, CSUB), '« parce que » introduit la proposition « parce que Bragi récite un beau poème » : c\'est une conjonction de subordination.'),
    V('g11-myt-109', 1, T, 'Dans « La douce Hestia reste [toujours] près du foyer », ' + NMOT, ADV, sauf(INV, ADV), '« toujours » ne change jamais et précise le verbe « reste » : il dit quand. C\'est un adverbe.'),
    V('g11-myt-110', 1, T, 'Dans « Le dieu Apollon chante [et] joue de la lyre », ' + NMOT, CCOO, sauf(INV, CCOO), '« et » relie les deux verbes « chante » et « joue » : c\'est une conjonction de coordination, comme mais, ou, or, ni, car.'),
    // Palier 2
    V('g11-myt-201', 2, T, 'Dans « Jason part [pour] un long voyage en mer », ' + NMOT, PREP, sauf(INV, PREP), '« pour » introduit le groupe « un long voyage en mer » : c\'est une préposition. Elle ne relie pas deux propositions.'),
    V('g11-myt-202', 2, T, 'Dans « Les blés mûrissent [lorsque] Déméter est heureuse », ' + NMOT, CSUB, sauf(INV, CSUB), '« lorsque » introduit la proposition « lorsque Déméter est heureuse » : c\'est une conjonction de subordination.'),
    V('g11-myt-203', 2, T, 'Dans « Le frêne Yggdrasil est [vraiment] immense », ' + NMOT, ADV, sauf(INV, ADV), '« vraiment » ne change jamais et nuance l\'adjectif « immense » : un adverbe peut préciser un adjectif, comme « très ».'),
    V('g11-myt-204', 2, T, 'Dans « Thot est savant, [car] il connaît tous les signes de l\'écriture », ' + NMOT, CCOO, sauf(INV, CCOO), '« car » est le dernier mot de la liste mais, ou, et, or, ni, car : il relie deux propositions. Conjonction de coordination.'),
    V('g11-myt-205', 2, T, 'Dans « Sleipnir galope [sans] fatigue sur la terre et sur la mer », ' + NMOT, PREP, sauf(INV, PREP), '« sans » introduit le mot « fatigue » pour dire comment il galope : c\'est une préposition.'),
    V('g11-myt-206', 2, T, 'Dans « [Si] tu regardes la Grande Ourse, tu verras la nymphe Callisto », ' + NMOT, CSUB, sauf(INV, CSUB), '« Si » introduit la proposition « si tu regardes la Grande Ourse », qui dépend de l\'autre : conjonction de subordination.'),
    V('g11-myt-207', 2, T, 'Dans « Hermès traverse [souvent] le ciel avec un message », ' + NMOT, ADV, sauf(INV, ADV), '« souvent » ne change jamais et précise le verbe « traverse » : il dit à quelle fréquence. C\'est un adverbe.'),
    V('g11-myt-208', 2, T, 'Dans « Les enfants n\'oublient ni Thor [ni] Freyja dans leurs dessins », ' + NMOT, CCOO, sauf(INV, CCOO), '« ni » fait partie de la liste mais, ou, et, or, ni, car : il relie « Thor » et « Freyja ». Conjonction de coordination.'),
    V('g11-myt-209', 2, T, 'Dans « Le soir, la barque du soleil glisse [vers] l\'ouest », ' + NMOT, PREP, sauf(INV, PREP), '« vers » introduit le groupe « l\'ouest » pour dire où va la barque : c\'est une préposition.'),
    V('g11-myt-210', 2, T, 'Dans « [Comme] Baucis est généreuse, les dieux la récompensent », ' + NMOT, CSUB, sauf(INV, CSUB), '« Comme » introduit la proposition « comme Baucis est généreuse », qui donne la cause : conjonction de subordination.'),
    // Palier 3 : mots moins fréquents, chercher le mot dans la phrase
    V('g11-myt-301', 3, T, 'Dans « Héraclès cherche le jardin des Hespérides, [or] Atlas connaît le chemin », ' + NMOT, CCOO, sauf(INV, CCOO), '« or » fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-myt-302', 3, T, 'Dans « Pénélope tisse sa grande toile [depuis] trois ans », ' + NMOT, PREP, sauf(INV, PREP), '« depuis » introduit le groupe « trois ans » pour dire depuis quand : c\'est une préposition.'),
    V('g11-myt-303', 3, T, 'Dans « [Puisque] tu aimes les chats, lis l\'histoire de Bastet », ' + NMOT, CSUB, sauf(INV, CSUB), '« Puisque » introduit la proposition « puisque tu aimes les chats » : c\'est une conjonction de subordination.'),
    V('g11-myt-304', 3, T, 'Dans « La barque de Rê reparaîtra [bientôt] à l\'horizon », ' + NMOT, ADV, sauf(INV, ADV), '« bientôt » ne change jamais et précise le verbe « reparaîtra » : il dit quand. C\'est un adverbe.'),
    V('g11-myt-305', 3, T, 'Dans « Ce soir, Zeus et Hermès dînent [chez] Philémon et Baucis », ' + NMOT, PREP, sauf(INV, PREP), '« chez » introduit le groupe « Philémon et Baucis » : c\'est une préposition, qui ne change jamais.'),
    V('g11-myt-306', 3, T, 'Quel mot est une [préposition] dans la phrase « Les Muses chantent souvent pour Apollon et ses invités » ?', 'pour', ['souvent', 'et', 'chantent'], '« pour » introduit le groupe « Apollon et ses invités ». « souvent » est un adverbe, « et » une conjonction de coordination.'),
    V('g11-myt-307', 3, T, 'Quel mot est un [adverbe] dans la phrase « Freyr range soigneusement son bateau dans sa poche » ?', 'soigneusement', ['dans', 'bateau', 'range'], '« soigneusement » ne change jamais et dit comment Freyr range son bateau. « dans » est une préposition.'),
    V('g11-myt-308', 3, T, 'Dans « [Dès que] la déesse Éos paraît, le ciel devient rose », ' + NGRP, CSUB, sauf(INV, CSUB), '« Dès que » introduit la proposition « dès que la déesse Éos paraît », qui dépend de l\'autre : conjonction de subordination.'),
    V('g11-myt-309', 3, T, 'Quel mot est une [conjonction de coordination] dans la phrase « Sobek nage dans le Nil, mais il dort sur la rive » ?', 'mais', ['dans', 'sur', 'il'], '« mais » fait partie de la liste (mais, ou, et, or, ni, car) et relie deux propositions. « dans » et « sur » sont des prépositions.'),
    V('g11-myt-310', 3, T, 'Dans « Castor et Pollux brillent [ensemble] parmi les étoiles », ' + NMOT, ADV, sauf(INV, ADV), '« ensemble » ne change jamais et précise le verbe « brillent » : ils brillent comment ? ensemble. C\'est un adverbe.'),
    // Palier 4 : pièges (avant, devant, si, pour + infinitif, car ou parce que)
    V('g11-myt-401', 4, T, 'Dans « Thor attelle ses deux boucs bien [avant] l\'aube », ' + NMOT, PREP, sauf(INV, PREP), 'Piège : « bien » est un adverbe qui nuance « avant », mais « avant » introduit le groupe « l\'aube » : c\'est une préposition.'),
    V('g11-myt-402', 4, T, 'Dans « Hermès est arrivé à midi ; Iris était passée [avant] », ' + NMOT, ADV, sauf(INV, ADV), 'Piège : « avant » n\'est suivi d\'aucun groupe de mots. Il précise le verbe « était passée » : c\'est un adverbe.'),
    V('g11-myt-403', 4, T, 'Dans « La plume de la déesse Maât est [si] légère ! », ' + NMOT, ADV, sauf(INV, ADV), 'Piège : ici, « si » n\'introduit pas de proposition. Il nuance l\'adjectif « légère », comme « très » : c\'est un adverbe.'),
    V('g11-myt-404', 4, T, 'Dans « Méduse est redoutable ; [pourtant], Persée s\'approche d\'elle sans trembler », ' + NMOT, ADV, sauf(INV, ADV), 'Piège : « pourtant » a le sens de « mais », mais il n\'est pas dans la liste (mais, ou, et, or, ni, car) et il se déplace (« Persée s\'approche pourtant ») : adverbe.'),
    V('g11-myt-405', 4, T, 'Dans « [Après] avoir moissonné, Déméter se repose dans les champs », ' + NMOT, PREP, sauf(INV, PREP), '« avoir moissonné » est un infinitif passé, pas un verbe conjugué : « Après » ne lance pas de proposition, il introduit « avoir moissonné ». Préposition.'),
    V('g11-myt-406', 4, T, 'Dans « Hermès attache ses sandales [pour] voler jusqu\'à l\'Olympe », ' + NMOT, PREP, sauf(INV, PREP), '« voler » est un infinitif, pas un verbe conjugué : « pour » ne lance pas de proposition. Il introduit « voler » : préposition.'),
    V('g11-myt-407', 4, T, 'Dans quelle phrase le mot « devant » est-il un [adverbe] ?', 'Les Muses arrivent ; Apollon marche devant.', ['Apollon marche devant les Muses.', 'Les Muses dansent devant le temple.', 'Devant la source, Apollon accorde sa lyre.'], 'Dans « Apollon marche devant. », aucun groupe ne suit « devant » : c\'est un adverbe. Ailleurs, il introduit un groupe.'),
    V('g11-myt-408', 4, T, 'Dans « Les nymphes dansent [dehors] jusqu\'au matin », ' + NMOT, ADV, sauf(INV, ADV), '« dehors » n\'introduit aucun groupe : il précise le verbe « dansent » en disant où. C\'est un adverbe de lieu.'),
    V('g11-myt-409', 4, T, 'Dans « Hathor agite son sistre [pendant que] les enfants dansent », ' + NGRP, CSUB, sauf(INV, CSUB), 'Piège : « pendant » seul est une préposition, mais « pendant que » introduit une proposition. Conjonction de subordination.'),
    V('g11-myt-410', 4, T, 'Dans « Les récoltes sont belles, [car] Hâpy a apporté la crue du Nil », ' + NMOT, CCOO, sauf(INV, CCOO), 'Piège : « parce que » est une conjonction de subordination, mais « car » fait partie de la liste mais, ou, et, or, ni, car : coordination.')
  ]);

  LettresBank.add('gram-12', [
    // Palier 1
    M.nat('g12-myt-101', 1, T, 'Dans « Une biche agile accompagne la déesse Artémis », quelle est la nature du mot [agile] ?', 'adjectif', sauf(NAT, 'adjectif'), '« agile » décrit le nom « biche » et s\'accorde avec lui : une biche agile, des biches agiles. C\'est un adjectif.'),
    M.suj('g12-myt-102', 1, T, 'Dans « Une source très pure coule au pied du grand frêne », quel est le sujet du verbe [coule] ?', 'une source très pure', ['le grand frêne', 'le pied du grand frêne', 'le pied'], 'On dit « C\'est une source très pure qui coule ». Le sujet est placé juste avant le verbe.'),
    M.typ('g12-myt-103', 1, T, 'Quel est le type de cette phrase : [Quel oiseau accompagne la déesse Athéna ?]', 'interrogative', sauf(TYP, 'interrogative'), 'La phrase pose une question et se termine par un point d\'interrogation : elle est interrogative.'),
    M.det('g12-myt-104', 1, T, 'Dans « Apollon prend sa lyre et il [la] pose sur ses genoux », ' + NMOT, 'pronom', sauf(DP, 'pronom'), '« la » est collé au verbe « pose » et remplace « sa lyre » : c\'est un pronom.'),
    M.cod('g12-myt-105', 1, T, 'Dans « Taouret protège [les jeunes mamans] dans toute l\'Égypte », ' + FGRP, COD, sauf(F5, COD), 'Taouret protège qui ? les jeunes mamans. On peut dire « elle les protège » : ce groupe est le COD du verbe.'),
    M.coi('g12-myt-106', 1, T, 'Dans « La princesse Nausicaa sourit [au voyageur] avec gentillesse », ' + FGRP, COI, sauf(F6, COI), 'Elle sourit à qui ? au voyageur. « au » veut dire « à le », et on dit « elle lui sourit » : c\'est un COI.'),
    M.cc('g12-myt-107', 1, T, 'Dans « [Chaque hiver], Skadi glisse sur la neige avec ses skis », ' + FGRP, TEMPS, sauf(F7, TEMPS), 'Skadi glisse quand ? chaque hiver. On peut le supprimer ou le déplacer : c\'est un complément circonstanciel de temps.'),
    M.att('g12-myt-108', 1, T, 'Dans « Les longs cheveux de la déesse Sif sont [dorés] », ' + FMOT, ATT, [COD, SUJ, CC], 'Après le verbe « sont », le mot dit comment sont les cheveux : cheveux = dorés. C\'est un attribut du sujet.'),
    M.pro('g12-myt-109', 1, T, COMBIEN + '[Rê se lève et les oiseaux du Nil chantent] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « se lève » et « chantent » : la phrase a deux propositions, reliées par « et ».'),
    M.inv('g12-myt-110', 1, T, 'Dans « Les deux corbeaux d\'Odin volent [partout] dans le monde », ' + NMOT, ADV, sauf(INV, ADV), '« partout » ne change jamais et précise le verbe « volent » : ils volent où ? partout. C\'est un adverbe.'),
    // Palier 2
    M.det('g12-myt-201', 2, T, 'Dans « Les Argonautes saluent [leur] ami Orphée », ' + NMOT, 'déterminant', sauf(DP, 'déterminant'), '« leur » est suivi du nom « ami » qu\'il accompagne : c\'est un déterminant, comme « notre » ou « votre ».'),
    M.suj('g12-myt-202', 2, T, 'Dans « Dans le jardin des Hespérides brillent [les pommes d\'or] », ' + FGRP, SUJ, [COD, CC, ATT], 'On dit « Ce sont les pommes d\'or qui brillent ». Même placé après le verbe, ce groupe est le sujet.'),
    M.typ('g12-myt-203', 2, T, 'Quels sont le type et la forme de cette phrase : [Le dieu Heimdall ne quitte jamais son pont.]', 'déclarative négative', ['déclarative affirmative', 'interrogative négative', 'impérative négative'], 'La phrase raconte un fait et finit par un point : déclarative. « ne… jamais » encadre le verbe : elle est négative.'),
    M.cod('g12-myt-204', 2, T, 'Dans « Le dieu Pan taille [une flûte] dans des roseaux », ' + FGRP, COD, sauf(F5, COD), 'Pan taille quoi ? une flûte. « Il la taille » marche, et on ne peut pas déplacer ce groupe : c\'est le COD.'),
    M.coi('g12-myt-205', 2, T, 'Dans « Le jeune Jason obéit [au centaure Chiron] », ' + FGRP, COI, sauf(F6, COI), 'Jason obéit à qui ? au centaure Chiron. Le petit mot « à » est caché dans « au », et on dit « il lui obéit » : COI.'),
    M.cc('g12-myt-206', 2, T, 'Dans « Le dieu Thot trace les hiéroglyphes [avec application] », ' + FGRP, MAN, sauf(F7, MAN), 'Il les trace comment ? avec application. On peut le supprimer : c\'est un complément circonstanciel de manière.'),
    M.att('g12-myt-207', 2, T, 'Dans « Grâce à Zeus, la nymphe Callisto devient [une constellation] », ' + FGRP, ATT, [COD, SUJ, CC], 'Après « devient », le groupe dit ce qu\'est Callisto : Callisto = une constellation. C\'est un attribut du sujet.'),
    M.rel('g12-myt-208', 2, T, 'Dans « Le sistre [que] la déesse Hathor agite tinte joyeusement », ' + ANT, 'sistre', ['tinte', 'agite', 'joyeusement'], 'Le nom juste avant « que » est « sistre » : Hathor agite le sistre. C\'est l\'antécédent.'),
    M.pro('g12-myt-209', 2, T, CONSTR + '[Hélios rentre à l\'ouest, Séléné monte dans son char d\'argent] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « rentre » et « monte », séparés par une virgule sans mot de liaison : propositions juxtaposées.'),
    M.inv('g12-myt-210', 2, T, 'Dans « Nous lirons l\'Odyssée [si] la bibliothèque est ouverte », ' + NMOT, CSUB, sauf(INV, CSUB), '« si » introduit la proposition « si la bibliothèque est ouverte », qui dépend de l\'autre : conjonction de subordination.'),
    // Palier 3
    M.nat('g12-myt-301', 3, T, 'Dans « Le [rire] du dieu Bès amuse toute la famille », ' + NMOT, 'nom', sauf(NAT, 'nom'), 'Le déterminant « Le » est devant : ici, « rire » est un nom, et non le verbe « rire ».'),
    M.det('g12-myt-302', 3, T, 'Dans « Ces légendes sont belles ; je [les] relis souvent », ' + NMOT, 'pronom', sauf(DP, 'pronom'), 'Ici, « les » n\'est pas suivi d\'un nom : il est collé au verbe « relis » et remplace « ces légendes ». C\'est un pronom.'),
    M.typ('g12-myt-303', 3, T, 'Cette phrase est à la forme exclamative. Quel est son type : [Quel magnifique collier porte la déesse Freyja !]', 'déclarative', sauf(TYP, 'déclarative'), 'L\'exclamation est une forme, pas un type : la phrase donne une information (déclarative) en criant l\'admiration (forme exclamative).'),
    M.cod('g12-myt-304', 3, T, 'Dans « Ce feu précieux, Prométhée [le] donne aux hommes », ' + FMOT, COD, sauf(F5, COD), 'Prométhée donne quoi ? le, qui remplace « ce feu précieux ». Un pronom « le, la, les » devant le verbe est souvent un COD.'),
    M.coi('g12-myt-305', 3, T, 'Dans « Hermès retrouve Apollon et [lui] sourit gentiment », ' + FMOT, COI, sauf(F6, COI), 'On sourit à quelqu\'un : Hermès sourit à qui ? à Apollon. « lui » veut dire « à lui » : c\'est un COI.'),
    M.cc('g12-myt-306', 3, T, 'Dans « [Grâce aux pommes d\'Idunn], les dieux d\'Asgard restent jeunes », ' + FGRP, CAUSE, sauf(F7, CAUSE), 'Les dieux restent jeunes pourquoi ? grâce aux pommes d\'Idunn. On peut le supprimer : complément circonstanciel de cause.'),
    M.rel('g12-myt-307', 3, T, QREL + '[Les Grecs admirent le poète de Thrace qui charme les animaux par son chant] ?', 'qui charme les animaux par son chant', ['qui charme les animaux', 'le poète de Thrace', 'les Grecs admirent le poète de Thrace'], 'La relative commence par « qui » et va jusqu\'au bout de la phrase : « par son chant » dit comment le poète charme. Elle précise « poète ».'),
    M.pro('g12-myt-308', 3, T, COMBIEN + '[Dès que Pan joue, les chèvres dansent et les nymphes accourent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « joue », « dansent » et « accourent ». La phrase a donc trois propositions.'),
    M.att('g12-myt-309', 3, T, 'Dans « Vu d\'Asgard, le monde des hommes semble [tout petit] », ' + FGRP, ATT, [COD, SUJ, CC], 'Après « semble », le groupe dit comment paraît le monde : monde = tout petit. C\'est un attribut du sujet.'),
    M.inv('g12-myt-310', 3, T, 'Dans « Ulysse garde espoir [malgré] la longueur du voyage », ' + NMOT, PREP, sauf(INV, PREP), '« malgré » introduit le groupe « la longueur du voyage » : c\'est une préposition, comme pour, sans ou avec.'),
    // Palier 4 : pièges mélangés
    M.nat('g12-myt-401', 4, T, 'Dans « Les Muses chantent [juste] et les dieux applaudissent », ' + NMOT, 'adverbe', sauf(NAT, 'adverbe'), 'Ici, « juste » précise le verbe « chantent » et ne s\'accorde pas : on n\'écrit pas « justes ». C\'est un adverbe.'),
    M.suj('g12-myt-402', 4, T, 'Dans « Voici la toile que tisse [Pénélope] », ' + FMOT, SUJ, [COD, COI, CC], 'C\'est Pénélope qui tisse : ce mot est le sujet de « tisse », placé après lui. « que », lui, est le COD.'),
    M.typ('g12-myt-403', 4, T, 'Quel est le type de cette phrase : [Ne cueillez pas les pommes du jardin d\'Héra !]', 'impérative', sauf(TYP, 'impérative'), 'Le point d\'exclamation ne change pas le type : « cueillez » est à l\'impératif, la phrase donne un ordre. Elle est impérative (et à la forme négative).'),
    M.cod('g12-myt-404', 4, T, 'Dans « Ulysse voyage [dix ans] avant de revoir Ithaque », ' + FGRP, CC, sauf(F5, CC), 'Il voyage combien de temps ? dix ans. Ce n\'est pas « quoi ? » : ce groupe est un complément circonstanciel, pas un COD.'),
    M.coi('g12-myt-405', 4, T, 'Dans « Chiron appelle Asclépios et [le] félicite pour ses progrès », ' + FMOT, COD, sauf(F6, COD), 'Piège : « le » n\'est pas « lui ». Chiron félicite qui ? le, sans petit mot « à » : c\'est un COD.'),
    M.att('g12-myt-406', 4, T, 'Dans « Sur le rivage, Ulysse rencontre [une jeune princesse] », ' + FGRP, COD, [ATT, SUJ, CC], '« rencontre » n\'est pas un verbe comme être ou sembler : Ulysse n\'est pas la princesse. Il rencontre qui ? C\'est un COD.'),
    M.rel('g12-myt-407', 4, T, 'Dans « Les cordes de la lyre [qui] vibrent sont au nombre de sept », ' + ANT, 'cordes', ['lyre', 'sept', 'vibrent'], 'Piège : « vibrent » est au pluriel, il ne va pas avec « lyre ». Ce sont les cordes qui vibrent : l\'antécédent est « cordes ».'),
    M.pro('g12-myt-408', 4, T, COMBIEN + '[Les Argonautes espèrent revoir bientôt leur pays] ?', 'une', sauf(NB, 'une'), '« revoir » est un infinitif : il ne compte pas. Seul « espèrent » est conjugué, donc la phrase a une seule proposition.'),
    M.inv('g12-myt-409', 4, T, 'Dans « Le messager Hermès entre [sans] faire le moindre bruit », ' + NMOT, PREP, sauf(INV, PREP), '« faire » est un infinitif : « sans » ne lance pas de proposition. Il introduit « faire le moindre bruit » : préposition.'),
    M.rel('g12-myt-410', 4, T, 'Dans « Les Grecs racontaient [que] l\'arc-en-ciel était l\'écharpe d\'Iris », ' + NMOT, CSUB, sauf(QUE, CSUB), 'Juste avant « que », il y a le verbe « racontaient », pas un nom : « que » ne reprend rien. Conjonction de subordination.')
  ]);
})();
