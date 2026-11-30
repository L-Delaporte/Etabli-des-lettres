/** Thème mythes : questions des terres 5 à 8 de la route des Architectes (grammaire). Textes originaux. */
(function () {
  const T = 'mythes';
  const O = LettresBank.choice('gram-5', 'gram-cod');
  const I = LettresBank.choice('gram-6', 'gram-coi');
  const K = LettresBank.choice('gram-7', 'gram-cc');
  const A = LettresBank.choice('gram-8', 'gram-attribut');

  // Listes de fonctions : la bonne réponse, puis les trois autres comme mauvais choix
  const sauf = (liste, bonne) => liste.filter(x => x !== bonne);
  const COD = 'complément d\'objet direct';
  const COI = 'complément d\'objet indirect';
  const SUJ = 'sujet';
  const CC = 'complément circonstanciel';
  const ATT = 'attribut du sujet';
  const F5 = [COD, SUJ, CC, ATT];
  const F6 = [COD, COI, SUJ, CC];
  const F8 = [ATT, COD, SUJ, CC];
  const LIEU = 'complément circonstanciel de lieu';
  const TEMPS = 'complément circonstanciel de temps';
  const MAN = 'complément circonstanciel de manière';
  const CAUSE = 'complément circonstanciel de cause';
  const F7 = [LIEU, TEMPS, MAN, CAUSE];
  const Q7 = ['où ?', 'quand ?', 'comment ?', 'pourquoi ?'];
  const FCT = 'quelle est la fonction du groupe entre crochets ?';
  const FCM = 'quelle est la fonction du mot entre crochets ?';
  const SANS = 'il n\'y a pas de COD';

  LettresBank.add('gram-5', [
    // Palier 1 : trouver le COD avec « qui ? » ou « quoi ? »
    O('g5-myt-101', 1, T, 'Dans « Chaque matin, Hélios conduit son char doré à travers le ciel », quel est le COD du verbe [conduit] ?', 'son char doré', ['chaque matin', 'à travers le ciel', 'le ciel'], 'Hélios conduit quoi ? son char doré. On peut dire « il le conduit » : c\'est le COD.'),
    O('g5-myt-102', 1, T, 'Dans « Dans son atelier, Héphaïstos forge un bouclier pour Achille », quel est le COD du verbe [forge] ?', 'un bouclier', ['dans son atelier', 'son atelier', 'pour Achille'], 'Héphaïstos forge quoi ? un bouclier. Il vient juste après le verbe, sans petit mot : c\'est le COD.'),
    O('g5-myt-103', 1, T, 'Dans « Le dieu Thor soulève son marteau Mjöllnir au-dessus de sa tête », quel est le COD du verbe [soulève] ?', 'son marteau Mjöllnir', ['le dieu Thor', 'au-dessus de sa tête', 'sa tête'], 'Thor soulève quoi ? son marteau Mjöllnir. On peut dire « il le soulève » : c\'est le COD.'),
    O('g5-myt-104', 1, T, 'Dans « La déesse Isis protège le petit Horus dans les marais du Nil », quel est le COD du verbe [protège] ?', 'le petit Horus', ['la déesse Isis', 'dans les marais du Nil', 'les marais du Nil'], 'Isis protège qui ? le petit Horus. On peut dire « elle le protège » : c\'est le COD.'),
    O('g5-myt-105', 1, T, 'Dans « Les Muses inspirent les poètes sur le mont Parnasse », quel est le COD du verbe [inspirent] ?', 'les poètes', ['les Muses', 'sur le mont Parnasse', 'le mont Parnasse'], 'Les Muses inspirent qui ? les poètes. On peut dire « elles les inspirent » : c\'est le COD.'),
    O('g5-myt-106', 1, T, 'Dans « Dans un joli coffret, Idunn garde les pommes de jeunesse des dieux », quel est le COD du verbe [garde] ?', 'les pommes de jeunesse des dieux', ['dans un joli coffret', 'un joli coffret', 'des dieux'], 'Idunn garde quoi ? les pommes de jeunesse des dieux. « Dans un joli coffret » dit où : ce n\'est pas le COD.'),
    O('g5-myt-107', 1, T, 'Dans « Le cheval Pégase transporte le héros Bellérophon dans les airs », quel est le COD du verbe [transporte] ?', 'le héros Bellérophon', ['le cheval Pégase', 'dans les airs', 'les airs'], 'Pégase transporte qui ? le héros Bellérophon. On peut dire « il le transporte » : c\'est le COD.'),
    O('g5-myt-108', 1, T, 'Dans « La déesse Déméter porte une gerbe de blé dans ses bras », quel est le COD du verbe [porte] ?', 'une gerbe de blé', ['la déesse Déméter', 'dans ses bras', 'ses bras'], 'Déméter porte quoi ? une gerbe de blé. On peut dire « elle la porte » : c\'est le COD.'),
    O('g5-myt-109', 1, T, 'Dans « Le gardien Heimdall surveille le pont arc-en-ciel nuit et jour », quel est le COD du verbe [surveille] ?', 'le pont arc-en-ciel', ['le gardien Heimdall', 'nuit et jour', 'le gardien'], 'Heimdall surveille quoi ? le pont arc-en-ciel. « Nuit et jour » dit quand : ce n\'est pas le COD.'),
    O('g5-myt-110', 1, T, 'Dans « Dans leur forge, quatre nains fabriquent un collier d\'or », quel est le COD du verbe [fabriquent] ?', 'un collier d\'or', ['quatre nains', 'dans leur forge', 'leur forge'], 'Les nains fabriquent quoi ? un collier d\'or. On peut dire « ils le fabriquent » : c\'est le COD.'),
    // Palier 2 : la fonction d'un groupe (COD, sujet ou complément circonstanciel)
    O('g5-myt-201', 2, T, 'Dans « Le centaure Chiron accueille [les jeunes héros] dans sa grotte », ' + FCT, COD, sauf(F5, COD), 'Chiron accueille qui ? les jeunes héros. On peut dire « il les accueille » : c\'est un COD.'),
    O('g5-myt-202', 2, T, 'Dans « [Le dieu Rê] traverse le ciel sur sa barque dorée », ' + FCT, SUJ, sauf(F5, SUJ), 'Qui est-ce qui traverse le ciel ? le dieu Rê : c\'est le sujet. Le COD, lui, est « le ciel ».'),
    O('g5-myt-203', 2, T, 'Dans « Avant de chanter, Orphée accorde [sa lyre] avec soin », ' + FCT, COD, sauf(F5, COD), 'Orphée accorde quoi ? sa lyre. Elle vient juste après le verbe, sans petit mot : c\'est un COD.'),
    O('g5-myt-204', 2, T, 'Dans « [Sur le mont Olympe], Zeus organise un grand festin », ' + FCT, CC, sauf(F5, CC), 'Ce groupe dit où Zeus organise le festin, et on peut le supprimer : « Zeus organise un grand festin ».'),
    O('g5-myt-205', 2, T, 'Dans « Le petit dieu Bès amuse [les enfants] avec ses danses », ' + FCT, COD, sauf(F5, COD), 'Bès amuse qui ? les enfants. On peut dire « il les amuse » : c\'est un COD.'),
    O('g5-myt-206', 2, T, 'Dans « Avant son voyage, Freyja attelle [deux grands chats] à son char », ' + FCT, COD, sauf(F5, COD), 'Freyja attelle quoi ? deux grands chats. On peut dire « elle les attelle » : c\'est un COD.'),
    O('g5-myt-207', 2, T, 'Dans « [Ce soir], ma grand-mère raconte la légende de Thésée », ' + FCT, CC, sauf(F5, CC), 'Ce groupe dit quand elle raconte, et on peut le déplacer : « Ma grand-mère raconte la légende ce soir ».'),
    O('g5-myt-208', 2, T, 'Dans « Après vingt ans d\'absence, Ulysse retrouve [sa chère Pénélope] », ' + FCT, COD, sauf(F5, COD), 'Ulysse retrouve qui ? sa chère Pénélope. On peut dire « il la retrouve » : c\'est un COD.'),
    O('g5-myt-209', 2, T, 'Dans « Pendant les fêtes, [la déesse Hathor] agite un sistre joyeux », ' + FCT, SUJ, sauf(F5, SUJ), 'Qui est-ce qui agite un sistre ? la déesse Hathor : c\'est le sujet. Le COD, lui, est « un sistre joyeux ».'),
    O('g5-myt-210', 2, T, 'Dans « Les dieux d\'Asgard admirent [le bateau magique de Freyr] », ' + FCT, COD, sauf(F5, COD), 'Les dieux admirent quoi ? le bateau magique de Freyr. On peut dire « ils l\'admirent » : c\'est un COD.'),
    // Palier 3 : COD pronom, COD infinitif, remplacer par le, la, les
    O('g5-myt-301', 3, T, 'Dans « Hermès fabrique une lyre ; Apollon [la] reçoit en cadeau », ' + FCM, COD, sauf(F5, COD), 'Apollon reçoit quoi ? la lyre, remplacée par « la ». Un COD peut être un pronom placé devant le verbe.'),
    O('g5-myt-302', 3, T, 'Dans « Le petit Hermès aime [inventer de nouveaux objets] », ' + FCT, COD, sauf(F5, COD), 'Hermès aime quoi ? inventer de nouveaux objets. Le COD peut être un verbe à l\'infinitif, comme dans « je veux partir ».'),
    O('g5-myt-303', 3, T, 'Dans « Ariane tient une pelote de fil », comment remplacer le COD [une pelote de fil] par un pronom ?', 'Ariane la tient.', ['Ariane lui tient.', 'Ariane leur tient.', 'Ariane tient elle.'], '« une pelote » est féminin singulier : elle devient « la », placé devant le verbe. Ça marche, c\'est donc bien le COD.'),
    O('g5-myt-304', 3, T, 'Dans « Les Égyptiens aiment Bastet et [la] remercient souvent », ' + FCM, COD, sauf(F5, COD), 'Ils remercient qui ? Bastet, remplacée par « la ». Ce pronom devant le verbe est un COD.'),
    O('g5-myt-305', 3, T, 'Dans « Pégase boit l\'eau fraîche de la source », quelle question aide à trouver le [COD] ?', '« Pégase boit quoi ? »', ['« Qui est-ce qui boit ? »', '« Où Pégase boit-il ? »', '« Quand Pégase boit-il ? »'], 'Pour le COD, on pose « quoi ? » juste après le verbe : Pégase boit quoi ? l\'eau fraîche de la source.'),
    O('g5-myt-306', 3, T, 'Dans « Les Argonautes veulent [rapporter la Toison d\'or en Grèce] », ' + FCT, COD, sauf(F5, COD), 'Les Argonautes veulent quoi ? rapporter la Toison d\'or en Grèce. Un groupe à l\'infinitif peut être le COD du verbe.'),
    O('g5-myt-307', 3, T, 'Dans « Chaque jour, dans son palais, Pénélope tisse une grande toile », quel groupe est le COD ?', 'une grande toile', ['chaque jour', 'dans son palais', 'son palais'], 'Pénélope tisse quoi ? une grande toile. « Chaque jour » dit quand, « dans son palais » dit où.'),
    O('g5-myt-308', 3, T, 'Dans « Freyr possède un sanglier d\'or et [le] monte souvent », ' + FCM, COD, sauf(F5, COD), 'Freyr monte quoi ? le sanglier, remplacé par « le ». Ce pronom collé au verbe est un COD.'),
    O('g5-myt-309', 3, T, 'Dans « Hélios attelle les chevaux du soleil », comment remplacer le COD [les chevaux du soleil] par un pronom ?', 'Hélios les attelle.', ['Hélios leur attelle.', 'Hélios lui attelle.', 'Hélios attelle eux.'], '« les chevaux » est au pluriel : il devient « les », placé devant le verbe. Ça marche, c\'est bien le COD.'),
    O('g5-myt-310', 3, T, 'Dans « Au lever du jour, sur son palmier, le phénix déploie ses ailes dorées », quel groupe est le COD ?', 'ses ailes dorées', ['au lever du jour', 'sur son palmier', 'le phénix'], 'Le phénix déploie quoi ? ses ailes dorées. Le sujet est « le phénix », les deux autres groupes disent quand et où.'),
    // Palier 4 : pièges
    O('g5-myt-401', 4, T, 'Dans « Le messager Hermès vole longtemps au-dessus de la mer », quel est le COD du verbe [vole] ?', SANS, ['longtemps', 'la mer', 'au-dessus de la mer'], 'Piège : « longtemps » répond à « combien de temps ? » et « au-dessus de la mer » à « où ? ». Il n\'y a pas de COD.'),
    O('g5-myt-402', 4, T, 'Dans « Le dieu Khnoum façonne [de l\'argile] sur son tour de potier », ' + FCT, COD, [COI, CC, SUJ], 'Khnoum façonne quoi ? de l\'argile. Piège : « de l\' » est un déterminant, comme dans « du pain ». C\'est un COD.'),
    O('g5-myt-403', 4, T, 'Dans « Les Muses chantent [chaque soir] pour les dieux », ' + FCT, CC, [COD, SUJ, ATT], 'Piège : ce groupe répond à « quand ? », pas à « quoi ? ». On peut le déplacer en tête de phrase : ce n\'est pas un COD.'),
    O('g5-myt-404', 4, T, 'Dans quelle phrase le groupe « le soleil » est-il un [COD] ?', 'Khépri pousse le soleil vers le ciel.', ['Le soleil brille sur les pyramides.', 'Chaque matin, le soleil réchauffe le Nil.', 'Au loin, le soleil se couche.'], 'Khépri pousse quoi ? le soleil : c\'est le COD. Dans les autres phrases, « le soleil » fait l\'action : il est sujet.'),
    O('g5-myt-405', 4, T, 'Dans « Athéna veut protéger la ville d\'Athènes », quel est le COD du verbe [veut] ?', 'protéger la ville d\'Athènes', ['la ville d\'Athènes', 'd\'Athènes', SANS], 'Athéna veut quoi ? protéger la ville d\'Athènes. Piège : « la ville d\'Athènes » est le COD de « protéger ».'),
    O('g5-myt-406', 4, T, 'Dans « Le dieu Odin [vous] observe depuis son grand trône », ' + FCM, COD, [SUJ, COI, CC], 'Piège : « vous » n\'est pas le sujet. Odin observe qui ? vous : c\'est un COD placé avant le verbe.'),
    O('g5-myt-407', 4, T, 'Dans quelle phrase le verbe « chante » a-t-il un [COD] ?', 'Orphée chante une douce mélodie.', ['Orphée chante doucement.', 'Orphée chante le soir.', 'Orphée chante dans la forêt.'], 'Orphée chante quoi ? une douce mélodie. Piège : « le soir » dit quand, il répond à « quand ? » et pas à « quoi ? ».'),
    O('g5-myt-408', 4, T, 'Dans « Hermès a des sandales ailées ; il [les] attache à ses pieds », ' + FCM, COD, [SUJ, CC, ATT], 'Piège : ce « les » n\'est pas un déterminant, il est collé au verbe. Hermès attache quoi ? les sandales : c\'est un COD.'),
    O('g5-myt-409', 4, T, 'Dans « Chaque printemps, la nature accueille [Perséphone] avec joie », ' + FCT, COD, [SUJ, CC, ATT], 'La nature accueille qui ? Perséphone. Piège : « chaque printemps » et « avec joie » sont des compléments circonstanciels.'),
    O('g5-myt-410', 4, T, 'Dans « Le dieu Rê traverse le ciel pendant douze heures », quel est le COD du verbe [traverse] ?', 'le ciel', ['pendant douze heures', 'douze heures', SANS], 'Rê traverse quoi ? le ciel. Piège : « douze heures » répond à « combien de temps ? », pas à « quoi ? ».')
  ]);

  LettresBank.add('gram-6', [
    // Palier 1 : COD ou COI ? (un petit mot à, de, ou rien du tout)
    I('g6-myt-101', 1, T, 'Dans « Sur l\'Olympe, tous les dieux obéissent [à Zeus] », ' + FCT, COI, sauf(F6, COI), 'Ils obéissent à qui ? à Zeus. Le petit mot « à » relie le verbe au complément : c\'est un COI.'),
    I('g6-myt-102', 1, T, 'Dans « Le jeune Achille écoute [le centaure Chiron] avec attention », ' + FCT, COD, sauf(F6, COD), 'Achille écoute qui ? le centaure Chiron. Pas de petit mot après le verbe : « il l\'écoute ». C\'est un COD.'),
    I('g6-myt-103', 1, T, 'Dans « Pendant son voyage, Ulysse pense souvent [à sa chère Ithaque] », ' + FCT, COI, sauf(F6, COI), 'Ulysse pense à quoi ? à sa chère Ithaque. Le petit mot « à » l\'introduit : c\'est un COI.'),
    I('g6-myt-104', 1, T, 'Dans « Sur le port, les marins parlent [du héros Jason] », ' + FCT, COI, sauf(F6, COI), 'Ils parlent de qui ? du héros Jason. « du » veut dire « de le » : le complément est relié par « de ». C\'est un COI.'),
    I('g6-myt-105', 1, T, 'Dans « Avec son marteau, Thor protège [les habitants de Midgard] », ' + FCT, COD, sauf(F6, COD), 'Thor protège qui ? les habitants de Midgard. Pas de petit mot : « il les protège ». C\'est un COD.'),
    I('g6-myt-106', 1, T, 'Dans « Le dieu Bragi pense [à un nouveau poème] pour la fête », ' + FCT, COI, sauf(F6, COI), 'Bragi pense à quoi ? à un nouveau poème. Le petit mot « à » relie le verbe au complément : c\'est un COI.'),
    I('g6-myt-107', 1, T, 'Dans « Le messager Hermès tient [son caducée] dans la main », ' + FCT, COD, sauf(F6, COD), 'Hermès tient quoi ? son caducée. Pas de petit mot entre le verbe et le complément : c\'est un COD.'),
    I('g6-myt-108', 1, T, 'Dans « La nuit, les enfants rêvent [du cheval Pégase] », ' + FCT, COI, sauf(F6, COI), 'Ils rêvent de quoi ? du cheval Pégase. Le complément est relié par « du » (de le) : c\'est un COI.'),
    I('g6-myt-109', 1, T, 'Dans « La douce Bastet plaît [aux familles égyptiennes] », ' + FCT, COI, sauf(F6, COI), 'Bastet plaît à qui ? aux familles égyptiennes. On peut dire « elle leur plaît » : c\'est un COI.'),
    I('g6-myt-110', 1, T, 'Dans « Par le bas du corps, Chiron ressemble [à un cheval] », ' + FCT, COI, sauf(F6, COI), 'Chiron ressemble à quoi ? à un cheval. Le complément est relié au verbe par « à » : c\'est un COI.'),
    // Palier 2 : remplacer par lui, leur ou le, la, les ; poser la bonne question
    I('g6-myt-201', 2, T, 'Dans « Ulysse répond [à Athéna] », comment remplacer le groupe entre crochets par un pronom ?', 'Ulysse lui répond.', ['Ulysse la répond.', 'Ulysse le répond.', 'Ulysse les répond.'], 'On répond à quelqu\'un : « à Athéna » devient « lui ». C\'est le signe d\'un COI.'),
    I('g6-myt-202', 2, T, 'Dans « Héraclès admire [son neveu Iolaos] », comment remplacer le groupe entre crochets par un pronom ?', 'Héraclès l\'admire.', ['Héraclès lui admire.', 'Héraclès leur admire.', 'Héraclès admire lui.'], 'On admire quelqu\'un, sans petit mot : « son neveu Iolaos » devient « l\' » (le). C\'est un COD.'),
    I('g6-myt-203', 2, T, 'Dans « Odin parle [à ses deux corbeaux] », comment remplacer le groupe entre crochets par un pronom ?', 'Odin leur parle.', ['Odin les parle.', 'Odin lui parle.', 'Odin la parle.'], 'On parle à quelqu\'un : « à ses deux corbeaux », au pluriel, devient « leur ». C\'est un COI.'),
    I('g6-myt-204', 2, T, 'Dans « Thor nourrit [ses deux boucs] », comment remplacer le groupe entre crochets par un pronom ?', 'Thor les nourrit.', ['Thor leur nourrit.', 'Thor lui nourrit.', 'Thor nourrit à eux.'], 'On nourrit quelqu\'un, sans petit mot : « ses deux boucs » devient « les ». C\'est un COD.'),
    I('g6-myt-205', 2, T, 'Dans « Les dieux sourient [à Hestia] », quelle question aide à trouver ce complément ?', '« Ils sourient à qui ? »', ['« Ils sourient qui ? »', '« Ils sourient où ? »', '« Ils sourient quand ? »'], 'Pour un COI, on pose la question avec le petit mot : ils sourient à qui ? à Hestia.'),
    I('g6-myt-206', 2, T, 'Dans « Zeus et Hermès se souviennent [de l\'accueil de Baucis] », ' + FCT, COI, sauf(F6, COI), 'Ils se souviennent de quoi ? de l\'accueil de Baucis. On se souvient DE quelque chose : c\'est un COI.'),
    I('g6-myt-207', 2, T, 'Dans « Les habitants d\'Athènes remercient [Athéna] », comment remplacer le mot entre crochets par un pronom ?', 'Ils la remercient.', ['Ils lui remercient.', 'Ils leur remercient.', 'Ils remercient à elle.'], 'On remercie quelqu\'un, sans petit mot : « Athéna » devient « la ». C\'est un COD, pas un COI.'),
    I('g6-myt-208', 2, T, 'Dans « Le jeune Asclépios s\'intéresse [aux plantes médicinales] », ' + FCT, COI, sauf(F6, COI), 'Il s\'intéresse à quoi ? aux plantes médicinales. « aux » veut dire « à les » : c\'est un COI.'),
    I('g6-myt-209', 2, T, 'Dans « Apollon parle [aux neuf Muses] », comment remplacer le groupe entre crochets par un pronom ?', 'Apollon leur parle.', ['Apollon les parle.', 'Apollon lui parle.', 'Apollon parle les.'], 'On parle à quelqu\'un : « aux neuf Muses », au pluriel, devient « leur ». C\'est un COI.'),
    I('g6-myt-210', 2, T, 'Dans « La messagère Iris sert fidèlement [la reine Héra] », ' + FCT, COD, sauf(F6, COD), 'Iris sert qui ? la reine Héra. Pas de petit mot : on dit « elle la sert ». C\'est un COD.'),
    // Palier 3 : trouver le COI parmi plusieurs groupes, lui ou le
    I('g6-myt-301', 3, T, 'Dans « Un matin, Athéna parle à Ulysse sur la plage », quel groupe est le [COI] ?', 'à Ulysse', ['un matin', 'sur la plage', 'la plage'], 'Athéna parle à qui ? à Ulysse. « Un matin » dit quand et « sur la plage » dit où : ce sont des CC.'),
    I('g6-myt-302', 3, T, 'Dans « Orphée joue pour les animaux ; sa musique [leur] plaît beaucoup », ' + FCM, COI, sauf(F6, COI), 'Sa musique plaît à qui ? aux animaux, remplacés par « leur ». « leur » devant un verbe est un COI.'),
    I('g6-myt-303', 3, T, 'Dans « Les Muses aiment Apollon et [le] suivent partout », ' + FCM, COD, sauf(F6, COD), 'Elles suivent qui ? Apollon, remplacé par « le ». On suit quelqu\'un sans petit mot : c\'est un COD.'),
    I('g6-myt-304', 3, T, 'Dans « Les dieux d\'Asgard aiment Idunn et [lui] sourient », ' + FCM, COI, sauf(F6, COI), 'Ils sourient à qui ? à Idunn, remplacée par « lui ». On sourit À quelqu\'un : c\'est un COI.'),
    I('g6-myt-305', 3, T, 'Dans « Pendant le voyage, Jason pense à la Toison d\'or », quel groupe est le [COI] ?', 'à la Toison d\'or', ['pendant le voyage', 'le voyage', 'la Toison d\'or'], 'Jason pense à quoi ? à la Toison d\'or. Le petit mot « à » fait partie du COI : il faut le garder.'),
    I('g6-myt-306', 3, T, 'Dans « Ulysse remercie [le roi Éole] pour son aide », ' + FCT, COD, sauf(F6, COD), 'Ulysse remercie qui ? le roi Éole. On dit « il le remercie », sans petit mot : c\'est un COD.'),
    I('g6-myt-307', 3, T, 'Dans quelle phrase y a-t-il un [COI] ?', 'Hermès obéit à son père Zeus.', ['Hermès vole à toute vitesse.', 'Hermès porte un casque ailé.', 'Hermès invente une lyre.'], 'Hermès obéit à qui ? à son père : c\'est un COI. « à toute vitesse » dit comment : ce n\'est pas un COI.'),
    I('g6-myt-308', 3, T, 'Dans « Le cheval Sleipnir appartient [à Odin] », ' + FCT, COI, sauf(F6, COI), 'Sleipnir appartient à qui ? à Odin. On peut dire « il lui appartient » : c\'est un COI.'),
    I('g6-myt-309', 3, T, 'Dans « Dans sa grotte, le sage Chiron s\'occupe [du jeune Achille] », ' + FCT, COI, sauf(F6, COI), 'Chiron s\'occupe de qui ? du jeune Achille. On s\'occupe DE quelqu\'un : c\'est un COI.'),
    I('g6-myt-310', 3, T, 'Dans « Le poète Arion nage ; un dauphin [le] porte jusqu\'au rivage », ' + FCM, COD, sauf(F6, COD), 'Le dauphin porte qui ? Arion, remplacé par « le ». On porte quelqu\'un sans petit mot : c\'est un COD.'),
    // Palier 4 : pièges
    I('g6-myt-401', 4, T, 'Dans « Les nymphes dansent [à la lumière de la lune] », ' + FCT, CC, sauf(F6, CC), 'Piège : « à » n\'annonce pas toujours un COI. On peut supprimer ce groupe : « Les nymphes dansent ». C\'est un CC.'),
    I('g6-myt-402', 4, T, 'Dans « Zeus appelle Hermès et [lui] parle longtemps », ' + FCM, COI, sauf(F6, COI), 'Zeus parle à qui ? à Hermès, remplacé par « lui ». Piège : « lui » n\'est pas sujet ici, c\'est un COI.'),
    I('g6-myt-403', 4, T, 'Dans « Comme le dieu Pan, les élèves jouent [de la flûte] », ' + FCT, COI, sauf(F6, COI), 'Piège : « de la » ressemble à un déterminant, mais on joue DE quelque chose : ils jouent de quoi ? C\'est un COI.'),
    I('g6-myt-404', 4, T, 'Dans « Les dieux de l\'Olympe mangent [de l\'ambroisie] », ' + FCT, COD, sauf(F6, COD), 'Piège : « de l\' » est un déterminant, comme dans « du pain ». Ils mangent quoi ? de l\'ambroisie : c\'est un COD.'),
    I('g6-myt-405', 4, T, 'Dans « Après la victoire, les Muses dansent [de joie] », ' + FCT, CC, sauf(F6, CC), 'Piège : « de » n\'annonce pas ici un COI. Elles dansent pourquoi ? de joie. On peut le supprimer : c\'est un CC.'),
    I('g6-myt-406', 4, T, 'Dans « Dédale se sert [de plumes et de cire] pour fabriquer des ailes », ' + FCT, COI, sauf(F6, COI), 'On se sert DE quelque chose : Dédale se sert de quoi ? de plumes et de cire. C\'est un COI.'),
    I('g6-myt-407', 4, T, 'Dans « Les humains remercient [Prométhée] pour le feu », comment remplacer le mot entre crochets par un pronom ?', 'Les humains le remercient pour le feu.', ['Les humains lui remercient pour le feu.', 'Les humains leur remercient pour le feu.', 'Les humains les remercient pour le feu.'], 'Piège : on remercie quelqu\'un, sans « à ». Prométhée devient donc « le » : c\'est un COD.'),
    I('g6-myt-408', 4, T, 'Dans « Le dieu Pan ressemble [à une chèvre] par ses jambes », ' + FCT, COI, [ATT, COD, CC], 'Piège : « ressembler » n\'est pas un verbe d\'état. Pan ressemble à quoi ? à une chèvre : c\'est un COI.'),
    I('g6-myt-409', 4, T, 'Dans « Thor aime ses boucs et [les] attelle à son char », ' + FCM, COD, sauf(F6, COD), 'Piège : un « à » suit plus loin, mais Thor attelle quoi ? ses boucs, remplacés par « les ». C\'est un COD.'),
    I('g6-myt-410', 4, T, 'Dans « Bellérophon caresse Pégase, et le cheval [lui] obéit », ' + FCM, COI, sauf(F6, COI), 'Pégase obéit à qui ? à Bellérophon, remplacé par « lui ». On obéit À quelqu\'un : c\'est un COI.')
  ]);

  LettresBank.add('gram-7', [
    // Palier 1 : lieu, temps, manière ou cause ?
    K('g7-myt-101', 1, T, 'Dans « [Au sommet de l\'Olympe], les dieux partagent un festin », ' + FCT, LIEU, sauf(F7, LIEU), 'Les dieux partagent un festin où ? au sommet de l\'Olympe. Ce groupe dit le lieu.'),
    K('g7-myt-102', 1, T, 'Dans « [Chaque matin], le dieu Rê monte dans sa barque solaire », ' + FCT, TEMPS, sauf(F7, TEMPS), 'Rê monte dans sa barque quand ? chaque matin. Ce groupe dit le moment : c\'est un CC de temps.'),
    K('g7-myt-103', 1, T, 'Dans « Le messager Hermès traverse le ciel [à toute vitesse] », ' + FCT, MAN, sauf(F7, MAN), 'Hermès traverse le ciel comment ? à toute vitesse. Ce groupe dit la manière.'),
    K('g7-myt-104', 1, T, 'Dans « Les Grecs honorent la déesse Athéna [pour sa sagesse] », ' + FCT, CAUSE, sauf(F7, CAUSE), 'Pourquoi les Grecs honorent-ils Athéna ? pour sa sagesse. Ce groupe dit la cause.'),
    K('g7-myt-105', 1, T, 'Dans « [Au bord du Nil], les Égyptiens fêtent la déesse Hathor », ' + FCT, LIEU, sauf(F7, LIEU), 'Les Égyptiens fêtent Hathor où ? au bord du Nil. On peut le supprimer : c\'est un CC de lieu.'),
    K('g7-myt-106', 1, T, 'Dans « [Au printemps], Perséphone retrouve sa mère Déméter », ' + FCT, TEMPS, sauf(F7, TEMPS), 'Perséphone retrouve sa mère quand ? au printemps. Ce groupe dit le moment : c\'est un CC de temps.'),
    K('g7-myt-107', 1, T, 'Dans « Pour les animaux de la forêt, Orphée chante [avec douceur] », ' + FCT, MAN, sauf(F7, MAN), 'Orphée chante comment ? avec douceur. Ce groupe dit la manière : c\'est un CC de manière.'),
    K('g7-myt-108', 1, T, 'Dans « [Par reconnaissance], Thésée remercie la princesse Ariane », ' + FCT, CAUSE, sauf(F7, CAUSE), 'Pourquoi Thésée remercie-t-il Ariane ? par reconnaissance, parce qu\'elle l\'a aidé. Ce groupe dit la cause.'),
    K('g7-myt-109', 1, T, 'Dans « Les nains habiles travaillent l\'or [sous la montagne] », ' + FCT, LIEU, sauf(F7, LIEU), 'Les nains travaillent où ? sous la montagne. On peut le supprimer : c\'est un CC de lieu.'),
    K('g7-myt-110', 1, T, 'Dans « [Pendant la nuit], Séléné guide son char argenté dans le ciel », ' + FCT, TEMPS, sauf(F7, TEMPS), 'Séléné guide son char quand ? pendant la nuit. Ce groupe dit le moment : c\'est un CC de temps.'),
    // Palier 2 : la bonne question, repérer le bon groupe
    K('g7-myt-201', 2, T, 'Dans « À l\'aube, Éos colore le ciel en rose », à quelle question répond le groupe [À l\'aube] ?', 'quand ?', sauf(Q7, 'quand ?'), 'L\'aube, c\'est le tout début du jour. Éos colore le ciel quand ? à l\'aube : c\'est un CC de temps.'),
    K('g7-myt-202', 2, T, 'Dans « Les dieux d\'Asgard accueillent Idunn [avec joie] », à quelle question répond ce groupe ?', 'comment ?', sauf(Q7, 'comment ?'), 'Les dieux accueillent Idunn comment ? avec joie. Ce groupe dit la manière : c\'est un CC de manière.'),
    K('g7-myt-203', 2, T, 'Dans « Ulysse rentre chez lui après un long voyage », quel groupe est un [complément circonstanciel de temps] ?', 'après un long voyage', ['chez lui', 'un long voyage', 'lui'], 'Ulysse rentre quand ? après un long voyage. Il faut garder le petit mot « après », qui dit le moment.'),
    K('g7-myt-204', 2, T, 'Dans « [À cause du vent], le navire d\'Ulysse change de route », ' + FCT, CAUSE, sauf(F7, CAUSE), 'Pourquoi le navire change-t-il de route ? à cause du vent. « à cause de » annonce la cause.'),
    K('g7-myt-205', 2, T, 'Dans « Le soir, Héphaïstos forge des bijoux dans son atelier », quel groupe est un [complément circonstanciel de lieu] ?', 'dans son atelier', ['le soir', 'des bijoux', 'son atelier'], 'Héphaïstos forge où ? dans son atelier. « Le soir » dit quand et « des bijoux » est le COD.'),
    K('g7-myt-206', 2, T, 'Dans « Pour leur maître Apollon, les Muses chantent [en chœur] », ' + FCT, MAN, sauf(F7, MAN), 'Les Muses chantent comment ? en chœur, c\'est-à-dire toutes ensemble. C\'est un CC de manière.'),
    K('g7-myt-207', 2, T, 'Dans « [Depuis son trône], le dieu Odin regarde les neuf mondes », ' + FCT, LIEU, sauf(F7, LIEU), 'Odin regarde d\'où ? depuis son trône. Ici, « depuis » dit le lieu d\'où il regarde : c\'est un CC de lieu.'),
    K('g7-myt-208', 2, T, 'Dans « Thot écrit soigneusement les paroles des dieux », à quelle question répond le mot [soigneusement] ?', 'comment ?', sauf(Q7, 'comment ?'), 'Thot écrit comment ? soigneusement. Cet adverbe en -ment dit la manière : c\'est un CC de manière.'),
    K('g7-myt-209', 2, T, 'Dans « [Par gentillesse], Baucis offre son repas aux deux voyageurs », ' + FCT, CAUSE, sauf(F7, CAUSE), 'Pourquoi Baucis offre-t-elle son repas ? par gentillesse. Ce groupe dit la cause de son geste.'),
    K('g7-myt-210', 2, T, 'Dans « Au crépuscule, Hélios termine sa course dans l\'océan », quel groupe est un [complément circonstanciel de temps] ?', 'au crépuscule', ['dans l\'océan', 'sa course', 'l\'océan'], 'Le crépuscule, c\'est la fin du jour. Hélios termine sa course quand ? au crépuscule.'),
    // Palier 3 : compter, supprimer, déplacer
    K('g7-myt-301', 3, T, 'Combien de [compléments circonstanciels] y a-t-il dans « À l\'aube, dans le ciel, la barque de Rê avance lentement » ?', 'trois', ['un', 'deux', 'quatre'], 'Quand ? à l\'aube. Où ? dans le ciel. Comment ? lentement. On peut les supprimer tous les trois.'),
    K('g7-myt-302', 3, T, 'Dans « Chaque jour, Pénélope tisse sa toile au palais », quelle phrase reste correcte sans les [compléments circonstanciels] ?', 'Pénélope tisse sa toile.', ['Pénélope tisse chaque jour.', 'Tisse sa toile au palais.', 'Pénélope au palais.'], 'On retire « chaque jour » (quand ?) et « au palais » (où ?). Il reste le sujet, le verbe et le COD.'),
    K('g7-myt-303', 3, T, 'Dans « Le dieu Hâpy apporte la crue du Nil [chaque été] », ' + FCT, TEMPS, sauf(F7, TEMPS), 'Hâpy apporte la crue quand ? chaque été. On peut le déplacer : « Chaque été, Hâpy apporte la crue ».'),
    K('g7-myt-304', 3, T, 'Dans « Héphaïstos travaille [avec patience] dans sa forge », ' + FCT, MAN, sauf(F7, MAN), 'Héphaïstos travaille comment ? avec patience. Ce groupe dit la manière, « dans sa forge » dit le lieu.'),
    K('g7-myt-305', 3, T, 'Dans « Joyeusement, les nymphes dansent autour de la source », quel groupe est un [complément circonstanciel de lieu] ?', 'autour de la source', ['joyeusement', 'les nymphes', 'la source'], 'Les nymphes dansent où ? autour de la source. « Joyeusement » dit comment : c\'est un CC de manière.'),
    K('g7-myt-306', 3, T, 'Dans « [Par amour pour Pénélope], Ulysse refuse de rester chez Calypso », ' + FCT, CAUSE, sauf(F7, CAUSE), 'Pourquoi Ulysse refuse-t-il de rester ? par amour pour Pénélope. Ce groupe dit la cause.'),
    K('g7-myt-307', 3, T, 'Dans « Le chant des Muses résonne dans la vallée tout l\'après-midi », quel groupe est un [complément circonstanciel de temps] ?', 'tout l\'après-midi', ['dans la vallée', 'le chant des Muses', 'des Muses'], 'Le chant résonne quand ? tout l\'après-midi. « Dans la vallée » dit où, « le chant des Muses » est le sujet.'),
    K('g7-myt-308', 3, T, 'Dans « Les dieux applaudissent Apollon pour sa belle musique », à quelle question répond le groupe [pour sa belle musique] ?', 'pourquoi ?', sauf(Q7, 'pourquoi ?'), 'Les dieux applaudissent Apollon pourquoi ? pour sa belle musique. C\'est un CC de cause.'),
    K('g7-myt-309', 3, T, 'Dans « Selon la légende, le phénix réapparaît [tous les cinq cents ans] », ' + FCT, TEMPS, sauf(F7, TEMPS), 'Le phénix réapparaît quand ? tous les cinq cents ans. Ce groupe dit le temps, même sans petit mot devant.'),
    K('g7-myt-310', 3, T, 'Dans « Au marché, les potiers façonnent des statues de Bès », quel groupe peut-on supprimer ou déplacer ?', 'au marché', ['les potiers', 'des statues de Bès', 'façonnent'], '« Les potiers façonnent des statues de Bès » reste correct. « Au marché » dit où : c\'est un CC de lieu.'),
    // Palier 4 : pièges
    K('g7-myt-401', 4, T, 'Dans « [Dans quelques jours], le navire Argo atteindra la Colchide », ' + FCT, TEMPS, sauf(F7, TEMPS), 'Piège : « dans » ne dit pas toujours le lieu. Le navire atteindra la Colchide quand ? dans quelques jours.'),
    K('g7-myt-402', 4, T, 'Dans « [Dans sa grotte], le centaure Chiron enseigne la musique », ' + FCT, LIEU, sauf(F7, LIEU), 'Ici, « dans » dit le lieu : Chiron enseigne où ? dans sa grotte. C\'est la question qui décide.'),
    K('g7-myt-403', 4, T, 'Dans « Chaque jour, Hélios traverse [le ciel] sur son char », ' + FCT, COD, [LIEU, TEMPS, MAN], 'Piège : le ciel est un lieu, mais Hélios traverse quoi ? le ciel. On ne peut ni le supprimer ni le déplacer : c\'est un COD.'),
    K('g7-myt-404', 4, T, 'Dans « Pour fêter Apollon, les Muses chantent [toute la nuit] », ' + FCT, TEMPS, sauf(F7, TEMPS), 'Piège : pas de petit mot devant ce groupe, mais il répond à « combien de temps ? ». On peut le supprimer : CC de temps.'),
    K('g7-myt-405', 4, T, 'Dans « [Grâce à Athéna], Ulysse retrouve enfin son île d\'Ithaque », ' + FCT, CAUSE, sauf(F7, CAUSE), 'Piège : Athéna est une personne, mais ce groupe dit pourquoi Ulysse retrouve son île. « grâce à » annonce la cause.'),
    K('g7-myt-406', 4, T, 'Dans « Quand Thor passe sur son char, le tonnerre gronde [fort] », ' + FCM, MAN, sauf(F7, MAN), 'Piège : « fort » ressemble à un adjectif, mais ici il ne s\'accorde pas et dit comment gronde le tonnerre.'),
    K('g7-myt-407', 4, T, 'Dans « Poussé par Khépri, le soleil se lève [à l\'est] », ' + FCT, LIEU, sauf(F7, LIEU), 'Piège : « à » n\'annonce pas toujours un COI. Le soleil se lève où ? à l\'est. C\'est un CC de lieu.'),
    K('g7-myt-408', 4, T, 'Dans « En lisant les mythes, les élèves sourient [de plaisir] », ' + FCT, CAUSE, sauf(F7, CAUSE), 'Piège : ce groupe ne dit pas comment ils sourient, mais pourquoi : ils sourient parce qu\'ils ont du plaisir.'),
    K('g7-myt-409', 4, T, 'Dans « [Un beau matin], le cheval Pégase s\'envole vers l\'Olympe », ' + FCT, TEMPS, sauf(F7, TEMPS), 'Piège : pas de petit mot devant, mais ce groupe répond à « quand ? ». On peut le supprimer : CC de temps.'),
    K('g7-myt-410', 4, T, 'Dans « [Sans bruit], la chatte de Bastet entre dans le temple », ' + FCT, MAN, sauf(F7, MAN), 'Piège : « sans » ne dit pas la cause. Elle entre comment ? sans bruit, en silence : c\'est un CC de manière.')
  ]);

  LettresBank.add('gram-8', [
    // Palier 1 : être, sembler, paraître, devenir, rester, ou un verbe d'action
    A('g8-myt-101', 1, T, 'Dans « Le dieu Hermès est [rapide] comme le vent », ' + FCM, ATT, sauf(F8, ATT), 'Après le verbe « être », le mot dit comment est Hermès : Hermès = rapide. C\'est un attribut du sujet.'),
    A('g8-myt-102', 1, T, 'Dans « La sage Athéna devient [la protectrice d\'Athènes] », ' + FCT, ATT, sauf(F8, ATT), 'Avec « devenir », on peut mettre = : Athéna = la protectrice d\'Athènes. C\'est un attribut du sujet.'),
    A('g8-myt-103', 1, T, 'Dans « Avec sa longue barbe, le centaure Chiron paraît [très sage] », ' + FCT, ATT, sauf(F8, ATT), 'Après « paraît », le groupe dit comment est Chiron : Chiron = très sage. C\'est un attribut du sujet.'),
    A('g8-myt-104', 1, T, 'Dans « Selon les Égyptiens, le dieu Thot invente [l\'écriture] », ' + FCT, COD, sauf(F8, COD), '« inventer » n\'est pas un verbe d\'état : Thot n\'est pas l\'écriture. Il invente quoi ? l\'écriture : c\'est un COD.'),
    A('g8-myt-105', 1, T, 'Dans « Les pommes d\'Idunn restent [fraîches] toute l\'année », ' + FCM, ATT, sauf(F8, ATT), 'Après « restent », le mot dit comment sont les pommes : pommes = fraîches. C\'est un attribut du sujet.'),
    A('g8-myt-106', 1, T, 'Dans « Dans son berceau, le bébé Hermès semble [malin] », ' + FCM, ATT, sauf(F8, ATT), 'Après « semble », le mot dit comment est le bébé : Hermès = malin. C\'est un attribut du sujet.'),
    A('g8-myt-107', 1, T, 'Dans « En une seule journée, Héraclès nettoie [les écuries d\'Augias] », ' + FCT, COD, sauf(F8, COD), '« nettoyer » n\'est pas un verbe d\'état : Héraclès n\'est pas les écuries. Il nettoie quoi ? C\'est un COD.'),
    A('g8-myt-108', 1, T, 'Dans « En Égypte, le dieu Bès est [le protecteur des enfants] », ' + FCT, ATT, sauf(F8, ATT), 'Avec « est », on peut mettre = : Bès = le protecteur des enfants. C\'est un attribut du sujet.'),
    A('g8-myt-109', 1, T, 'Dans « Dès son plus jeune âge, le petit Héraclès devient [très fort] », ' + FCT, ATT, sauf(F8, ATT), 'Après « devient », le groupe dit comment est Héraclès : Héraclès = très fort. C\'est un attribut du sujet.'),
    A('g8-myt-110', 1, T, 'Dans « Le charpentier Argos construit [le navire des Argonautes] », ' + FCT, COD, sauf(F8, COD), '« construire » n\'est pas un verbe d\'état : Argos n\'est pas le navire. Il construit quoi ? C\'est un COD.'),
    // Palier 2 : le signe =, le verbe d'état, trouver l'attribut
    A('g8-myt-201', 2, T, 'Dans « Le célèbre Pégase est un cheval ailé », quel groupe est l\'[attribut du sujet] ?', 'un cheval ailé', ['le célèbre Pégase', 'célèbre', 'est'], 'Après « est », on peut mettre = : Pégase = un cheval ailé. « Le célèbre Pégase » est le sujet.'),
    A('g8-myt-202', 2, T, 'Dans quelle phrase le verbe annonce-t-il un [attribut du sujet] ?', 'Hestia reste douce et patiente.', ['Hestia garde le feu sacré.', 'Hestia allume le foyer.', 'Hestia aime sa maison.'], '« rester » est un verbe d\'état : Hestia = douce et patiente. Garder, allumer et aimer ont un COD.'),
    A('g8-myt-203', 2, T, 'Dans « Autour d\'Apollon, les Muses ont l\'air [heureuses] », ' + FCM, ATT, sauf(F8, ATT), '« avoir l\'air » marche comme « sembler » : Muses = heureuses. Le mot s\'accorde avec elles : c\'est un attribut.'),
    A('g8-myt-204', 2, T, 'Dans « Sur le mont Pélion, le sage Chiron devient [le maître d\'Achille] », ' + FCT, ATT, sauf(F8, ATT), 'Avec « devient », on peut mettre = : Chiron = le maître d\'Achille. C\'est un attribut du sujet.'),
    A('g8-myt-205', 2, T, 'Dans « Sur son grand trône, Odin semble [pensif] », ' + FCM, ATT, sauf(F8, ATT), 'Après « semble », le mot dit comment est Odin : Odin = pensif. C\'est un attribut du sujet.'),
    A('g8-myt-206', 2, T, 'Dans « Après de belles aventures, le jeune Horus devient [un grand roi] », ' + FCT, ATT, sauf(F8, ATT), 'Avec « devient », on peut mettre = : Horus = un grand roi. C\'est un attribut du sujet.'),
    A('g8-myt-207', 2, T, 'Dans « Pour Freyr, deux nains fabriquent [un sanglier d\'or] », ' + FCT, COD, sauf(F8, COD), '« fabriquer » n\'est pas un verbe d\'état : les nains ne sont pas le sanglier. Ils fabriquent quoi ? C\'est un COD.'),
    A('g8-myt-208', 2, T, 'Dans « Sur les vagues, les Néréides paraissent [joyeuses] », ' + FCM, ATT, sauf(F8, ATT), 'Après « paraissent », le mot dit comment sont les Néréides : Néréides = joyeuses. C\'est un attribut.'),
    A('g8-myt-209', 2, T, 'Dans « [Le dieu Apollon] est très doué pour la musique », ' + FCT, SUJ, sauf(F8, SUJ), 'Qui est-ce qui est doué ? le dieu Apollon : c\'est le sujet. L\'attribut, lui, est « très doué ».'),
    A('g8-myt-210', 2, T, 'Dans « La messagère Iris porte [une robe aux couleurs de l\'arc-en-ciel] », ' + FCT, COD, sauf(F8, COD), '« porter » n\'est pas un verbe d\'état : Iris n\'est pas la robe. Elle porte quoi ? C\'est un COD.'),
    // Palier 3 : l'accord de l'attribut, attribut ou COD ?
    A('g8-myt-301', 3, T, 'Quel [attribut] complète bien la phrase « Les neuf Muses sont … » ?', 'joyeuses', ['joyeuse', 'joyeux', 'joyeusement'], 'L\'attribut s\'accorde avec le sujet. « Les neuf Muses » est féminin pluriel : on écrit « joyeuses ».'),
    A('g8-myt-302', 3, T, 'Dans quelle phrase y a-t-il un [attribut du sujet] ?', 'Hermès est un messager agile.', ['Hermès porte un message important.', 'Hermès rencontre un vieux berger.', 'Hermès invente une lyre.'], 'Avec « est », on peut mettre = : Hermès = un messager agile. Dans les autres phrases, il y a un COD.'),
    A('g8-myt-303', 3, T, 'Dans « Les sandales d\'Hermès semblent légères », pourquoi l\'attribut [légères] finit-il par -es ?', 'Il s\'accorde avec « les sandales ».', ['Il s\'accorde avec « Hermès ».', 'Il s\'accorde avec le verbe.', 'Il ne s\'accorde jamais.'], 'L\'attribut s\'accorde avec le sujet. Le sujet est « les sandales d\'Hermès », féminin pluriel : « légères ».'),
    A('g8-myt-304', 3, T, 'Dans « Pendant le voyage, les chats de Freyja restent [tranquilles] », ' + FCM, ATT, sauf(F8, ATT), 'Après « restent », le mot dit comment sont les chats : chats = tranquilles. C\'est un attribut du sujet.'),
    A('g8-myt-305', 3, T, 'Dans « Sur l\'Olympe, Héphaïstos devient [le forgeron des dieux] », ' + FCT, ATT, sauf(F8, ATT), 'Avec « devient », on peut mettre = : Héphaïstos = le forgeron des dieux. C\'est un attribut du sujet.'),
    A('g8-myt-306', 3, T, 'Dans « Dans sa forge, Héphaïstos admire [son œuvre] », ' + FCT, COD, sauf(F8, COD), '« admirer » n\'est pas un verbe d\'état : Héphaïstos n\'est pas son œuvre. Il admire quoi ? C\'est un COD.'),
    A('g8-myt-307', 3, T, 'Quel [attribut] complète bien la phrase « Les deux corbeaux d\'Odin sont … » ?', 'attentifs', ['attentif', 'attentive', 'attentives'], 'L\'attribut s\'accorde avec le sujet. « Les deux corbeaux » est masculin pluriel : on écrit « attentifs ».'),
    A('g8-myt-308', 3, T, 'Dans « Sur les peintures, le dieu Khépri a [une tête de scarabée] », ' + FCT, COD, sauf(F8, COD), '« avoir » n\'est pas un verbe d\'état : Khépri n\'est pas une tête. Il a quoi ? une tête de scarabée : c\'est un COD.'),
    A('g8-myt-309', 3, T, 'Dans « Après la grande fête, les dieux restent [contents] », ' + FCM, ATT, sauf(F8, ATT), 'Après « restent », le mot dit comment sont les dieux : dieux = contents. Il s\'accorde avec eux : c\'est un attribut.'),
    A('g8-myt-310', 3, T, 'Dans « La ville d\'Athènes porte [le nom de la déesse] », ' + FCT, COD, sauf(F8, COD), '« porter » n\'est pas un verbe d\'état : la ville n\'est pas le nom. Elle porte quoi ? C\'est un COD.'),
    // Palier 4 : pièges (rester + lieu ou durée, avoir, être auxiliaire)
    A('g8-myt-401', 4, T, 'Dans « Pendant sept ans, Ulysse reste [chez la nymphe Calypso] », ' + FCT, CC, sauf(F8, CC), 'Piège : ce groupe dit où il reste, pas comment il est. On ne peut pas mettre = : Ulysse n\'est pas « chez Calypso ».'),
    A('g8-myt-402', 4, T, 'Dans « Ce matin, la reine Héra est [dans son palais] », ' + FCT, CC, sauf(F8, CC), 'Piège : après « est », ce groupe dit où est Héra, pas comment elle est. Ce n\'est pas un attribut, c\'est un CC de lieu.'),
    A('g8-myt-403', 4, T, 'Dans quelle phrase y a-t-il un [attribut du sujet] ?', 'Zeus est puissant.', ['Zeus est arrivé.', 'Zeus est sur l\'Olympe.', 'Zeus a un aigle.'], 'Zeus = puissant. Piège : « est arrivé » est un verbe au passé composé, et « sur l\'Olympe » dit où.'),
    A('g8-myt-404', 4, T, 'Dans « Ce matin, le messager Hermès a l\'air [pressé] », ' + FCM, ATT, sauf(F8, ATT), 'Piège : il y a « a », mais « avoir l\'air » veut dire « sembler » : Hermès = pressé. C\'est un attribut du sujet.'),
    A('g8-myt-405', 4, T, 'Dans « Sur l\'île de Lemnos, Héphaïstos a [une grande forge] », ' + FCT, COD, sauf(F8, COD), 'Piège : « avoir » seul n\'est pas un verbe d\'état. Héphaïstos n\'est pas une forge : il a quoi ? C\'est un COD.'),
    A('g8-myt-406', 4, T, 'Dans « Ensemble pour toujours, Philémon et Baucis deviennent [deux arbres] », ' + FCT, ATT, sauf(F8, ATT), 'Piège : un nom peut être attribut. Avec « deviennent », on met = : Philémon et Baucis = deux arbres.'),
    A('g8-myt-407', 4, T, 'Dans « Ce matin, le dieu Thor paraît [de bonne humeur] », ' + FCT, ATT, sauf(F8, ATT), 'Piège : le groupe commence par « de », mais il dit comment est Thor : Thor = de bonne humeur. C\'est un attribut.'),
    A('g8-myt-408', 4, T, 'Dans « Au pied de la statue, le chat de Bastet dort [paisiblement] », ' + FCM, CC, sauf(F8, CC), 'Piège : « dormir » n\'est pas un verbe d\'état. Le chat dort comment ? paisiblement : c\'est un CC de manière.'),
    A('g8-myt-409', 4, T, 'Dans « Pour les Égyptiens, la déesse Nout est [le ciel étoilé] », ' + FCT, ATT, sauf(F8, ATT), 'Piège : « le ciel » ressemble à un lieu, mais on peut mettre = : Nout = le ciel étoilé. C\'est un attribut.'),
    A('g8-myt-410', 4, T, 'Dans « Le jeune Achille reste [longtemps] chez Chiron », ' + FCM, CC, sauf(F8, CC), 'Piège : après « reste », ce mot dit combien de temps, pas comment est Achille. C\'est un CC de temps.')
  ]);
})();
