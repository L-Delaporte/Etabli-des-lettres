/** Thème cuisine : questions des terres 9 à 12 de la route des Architectes (grammaire). Textes originaux. */
(function () {
  const T = 'cuisine';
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

  // Les autres réponses d'une liste servent de mauvais choix
  const autres = (liste, bonne) => liste.filter(x => x !== bonne);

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
  const COMMENT = 'Comment est construite la phrase ';

  // Relatives
  const PR = ['qui', 'que', 'dont', 'où'];
  const ANT = 'quel est l\'antécédent du pronom relatif ?';
  const NATM = 'quelle est la nature du mot entre crochets ?';
  const NATG = 'quelle est la nature du groupe entre crochets ?';

  // Mots invariables
  const ADV = 'adverbe';
  const PREP = 'préposition';
  const CCOO = 'conjonction de coordination';
  const CSUB = 'conjonction de subordination';
  const INV = [ADV, PREP, CCOO, CSUB];
  const REL = 'pronom relatif';
  const QUE = [CSUB, REL, CCOO, ADV];

  // Fonctions
  const SUJ = 'sujet';
  const COD = 'complément d\'objet direct';
  const COI = 'complément d\'objet indirect';
  const ATT = 'attribut du sujet';
  const CCL = 'complément circonstanciel de lieu';
  const CCT = 'complément circonstanciel de temps';
  const CCM = 'complément circonstanciel de manière';
  const CCC = 'complément circonstanciel de cause';
  const F7 = [CCL, CCT, CCM, CCC];
  const FCT = 'quelle est la fonction du groupe entre crochets ?';
  const FCM = 'quelle est la fonction du mot entre crochets ?';
  const TYP = ['déclarative', 'interrogative', 'impérative', 'exclamative'];
  const NAT = ['nom', 'verbe', 'adjectif', 'adverbe'];
  const DP = ['déterminant', 'pronom', 'nom', 'adverbe'];

  LettresBank.add('gram-9', [
    // Palier 1 : compter les verbes conjugués
    P('g9-cui-101', 1, T, COMBIEN + '[Le four chauffe et la pâte gonfle doucement] ?', 'deux', autres(NB, 'deux'), 'Deux verbes conjugués, « chauffe » et « gonfle » : la phrase a donc deux propositions, reliées par « et ».'),
    P('g9-cui-102', 1, T, COMBIEN + '[Mon grand-père arrose les tomates du potager chaque soir] ?', 'une', autres(NB, 'une'), 'Le seul verbe conjugué est « arrose ». Un verbe conjugué, une proposition, même si la phrase est longue.'),
    P('g9-cui-103', 1, T, COMBIEN + '[Léo casse les œufs, Inès verse le sucre, papa fouette le mélange] ?', 'trois', autres(NB, 'trois'), 'Trois verbes conjugués : « casse », « verse » et « fouette ». Cela fait trois propositions, séparées par des virgules.'),
    P('g9-cui-104', 1, T, COMBIEN + '[La marchande de fruits range ses cagettes sous le parasol] ?', 'une', autres(NB, 'une'), 'On ne trouve qu\'un verbe conjugué, « range ». « Sous le parasol » est un complément, pas une proposition.'),
    P('g9-cui-105', 1, T, COMBIEN + '[Le beurre fond dans la poêle, puis les oignons dorent] ?', 'deux', autres(NB, 'deux'), 'Compte les verbes conjugués : « fond » et « dorent ». Deux verbes, donc deux propositions.'),
    P('g9-cui-106', 1, T, COMBIEN + '[Le pain refroidit sur la grille ; nous préparons la confiture] ?', 'deux', autres(NB, 'deux'), 'De chaque côté du point-virgule, il y a un verbe conjugué : « refroidit », puis « préparons ». Deux propositions.'),
    P('g9-cui-107', 1, T, COMBIEN + '[Dimanche, toute la famille déguste un tajine aux abricots] ?', 'une', autres(NB, 'une'), 'Un seul verbe conjugué, « déguste ». « Dimanche » dit seulement quand : ce n\'est pas une proposition.'),
    P('g9-cui-108', 1, T, COMBIEN + '[L\'eau bout, les pâtes cuisent, la sauce mijote, la table se remplit] ?', 'quatre', autres(NB, 'quatre'), 'Compte les verbes conjugués : bout, cuisent, mijote, se remplit. Quatre verbes, donc quatre propositions.'),
    P('g9-cui-109', 1, T, COMBIEN + '[Ma tante adore les mangues, mais mon oncle préfère les ananas] ?', 'deux', autres(NB, 'deux'), 'Deux verbes conjugués, « adore » et « préfère » : la phrase a deux propositions, reliées par « mais ».'),
    P('g9-cui-110', 1, T, COMBIEN + '[Le marché ouvre, les gens arrivent, on achète et on goûte] ?', 'quatre', autres(NB, 'quatre'), 'Quatre verbes conjugués : ouvre, arrivent, achète, goûte. La phrase a donc quatre propositions.'),
    // Palier 2 : comment la phrase est construite
    P('g9-cui-201', 2, T, COMMENT + '[La bouilloire siffle, maman prépare le thé à la menthe] ?', JUX, autres(ST, JUX), 'Deux verbes conjugués, « siffle » et « prépare », séparés par une simple virgule : les propositions sont juxtaposées.'),
    P('g9-cui-202', 2, T, COMMENT + '[Le boulanger façonne les pains et son apprenti les enfourne] ?', COO, autres(ST, COO), 'Deux verbes conjugués reliés par « et », une conjonction de coordination : les deux propositions sont coordonnées.'),
    P('g9-cui-203', 2, T, COMMENT + '[Nous goûterons la tarte quand elle sera tiède] ?', SUB, autres(ST, SUB), '« quand » introduit « quand elle sera tiède », une proposition qui dépend de l\'autre : c\'est une subordonnée.'),
    P('g9-cui-204', 2, T, COMMENT + '[Le fromager du marché emballe un beau morceau de comté] ?', UNE, autres(ST, UNE), 'Il n\'y a qu\'un verbe conjugué, « emballe » : la phrase ne contient donc qu\'une seule proposition.'),
    P('g9-cui-205', 2, T, COMMENT + '[Les fraises sont mûres ; nous remplissons deux paniers] ?', JUX, autres(ST, JUX), '« sont » et « remplissons » sont séparés par un point-virgule, sans mot de liaison : les propositions sont juxtaposées.'),
    P('g9-cui-206', 2, T, COMMENT + '[Je reprends de la ratatouille, car elle est délicieuse] ?', COO, autres(ST, COO), '« car » fait partie de la liste mais, ou, et, or, ni, car : c\'est une conjonction de coordination. Les propositions sont coordonnées.'),
    P('g9-cui-207', 2, T, COMMENT + '[Mamie sourit parce que ses petits-enfants adorent son flan] ?', SUB, autres(ST, SUB), '« parce que » introduit une proposition qui dépend de « Mamie sourit » et donne la raison : c\'est une subordonnée.'),
    P('g9-cui-208', 2, T, COMMENT + '[Le pâtissier pense que cette crème manque de vanille] ?', SUB, autres(ST, SUB), 'Deux verbes conjugués, « pense » et « manque ». « que » introduit la seconde proposition, qui dépend de la première.'),
    P('g9-cui-209', 2, T, COMMENT + '[Les élèves de la cantine découvrent un plat venu du Mexique] ?', UNE, autres(ST, UNE), 'Le seul verbe conjugué est « découvrent » ; « venu » n\'en est pas un. Un verbe conjugué, donc une seule proposition.'),
    P('g9-cui-210', 2, T, COMMENT + '[Les crêpes sont fines, mais elles restent bien moelleuses] ?', COO, autres(ST, COO), '« sont » et « restent » sont conjugués. Ils sont reliés par « mais », une conjonction de coordination : coordonnées.'),
    // Palier 3 : principale, subordonnée, indépendante ; mots de liaison
    P('g9-cui-301', 3, T, COMBIEN + '[Quand le minuteur sonne, papa sort les cookies et nous accourons] ?', 'trois', autres(NB, 'trois'), 'Trois verbes conjugués : « sonne », « sort » et « accourons ». La phrase a donc trois propositions.'),
    P('g9-cui-302', 3, T, 'Dans « [Lorsque la pâte a doublé de volume], le boulanger la façonne », quelle est la nature de la proposition entre crochets ?', PSUB, autres(NP, PSUB), '« Lorsque » est une conjonction de subordination : la proposition qu\'il introduit dépend de « le boulanger la façonne ».'),
    P('g9-cui-303', 3, T, 'Dans « [Nous achetons des clémentines] parce que l\'hiver arrive », quelle est la nature de la proposition entre crochets ?', PPRI, autres(NP, PPRI), 'Cette proposition commande la subordonnée « parce que l\'hiver arrive » : c\'est la proposition principale.'),
    P('g9-cui-304', 3, T, 'Dans « Le riz cuit doucement et [ma sœur prépare la sauce au curry] », quelle est la nature de la proposition entre crochets ?', PIND, autres(NP, PIND), 'Elle est reliée à la première par « et » et ne dépend d\'aucune autre : c\'est une proposition indépendante.'),
    P('g9-cui-305', 3, T, 'Dans « Nous servirons la soupe, [puisque] tout le monde est enfin assis », ' + NATM, CSUB, autres(INV, CSUB), '« puisque » introduit la proposition « puisque tout le monde est enfin assis », qui donne la cause et dépend de l\'autre : conjonction de subordination.'),
    P('g9-cui-306', 3, T, 'Dans « Hugo voulait un second bol, [or] la casserole était vide », ' + NATM, CCOO, autres(INV, CCOO), '« or », mot plus rare, fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions indépendantes. Conjonction de coordination.'),
    P('g9-cui-307', 3, T, COMBIEN + '[Si tu veux, nous ferons une salade de tomates et de concombres] ?', 'deux', autres(NB, 'deux'), 'Deux verbes conjugués : « veux » et « ferons ». Ici, « et » relie deux noms, les tomates et les concombres, pas deux propositions.'),
    P('g9-cui-308', 3, T, 'Dans « [Le pain dore] et une bonne odeur remplit la boulangerie », quelle est la nature de la proposition entre crochets ?', PIND, autres(NP, PIND), 'Les deux propositions sont reliées par « et » et aucune ne dépend de l\'autre : chacune est indépendante.'),
    P('g9-cui-309', 3, T, 'Dans « La cuisinière nous explique [que le riz gonfle dans l\'eau chaude] », quelle est la nature de la proposition entre crochets ?', PSUB, autres(NP, PSUB), 'Elle commence par la conjonction « que » et complète le verbe « explique » : elle dépend de lui, c\'est une subordonnée.'),
    P('g9-cui-310', 3, T, COMBIEN + '[Pendant que la sauce réduit, Lucie râpe le fromage, puis elle dresse les assiettes] ?', 'trois', autres(NB, 'trois'), 'Trois verbes conjugués : « réduit », « râpe » et « dresse ». Les mots de liaison changent (pendant que, puis), mais on compte les verbes.'),
    // Palier 4 : pièges (infinitif, temps composé, liste de noms, relative au milieu)
    P('g9-cui-401', 4, T, COMBIEN + '[Mes cousins adorent tremper leurs tartines dans le chocolat chaud] ?', 'une', autres(NB, 'une'), '« tremper » est à l\'infinitif : il ne compte pas. Seul « adorent » est conjugué, donc une seule proposition.'),
    P('g9-cui-402', 4, T, COMBIEN + '[Le boulanger a pétri la pâte bien avant l\'aube] ?', 'une', autres(NB, 'une'), '« a pétri » est un seul verbe, au passé composé : l\'auxiliaire et le participe vont ensemble. Une seule proposition.'),
    P('g9-cui-403', 4, T, COMBIEN + '[Au marché, papa achète des poires, des noix, des figues et du raisin] ?', 'une', autres(NB, 'une'), 'Les virgules séparent des noms de fruits, pas des verbes. Seul « achète » est conjugué : une seule proposition.'),
    P('g9-cui-404', 4, T, COMBIEN + '[Le gâteau que mamie prépare embaume toute la maison] ?', 'deux', autres(NB, 'deux'), 'Deux verbes conjugués : « prépare » et « embaume ». La proposition « que mamie prépare » est glissée au milieu de l\'autre.'),
    P('g9-cui-405', 4, T, COMMENT + '[Nous allons éplucher les pommes et préparer une compote] ?', UNE, autres(ST, UNE), '« éplucher » et « préparer » sont des infinitifs : ils ne comptent pas. Seul « allons » est conjugué : une proposition.'),
    P('g9-cui-406', 4, T, COMBIEN + '[Dès que la cloche sonne, les élèves affamés viennent s\'asseoir pour déguster le repas] ?', 'deux', autres(NB, 'deux'), 'Seuls « sonne » et « viennent » sont conjugués ; « s\'asseoir » et « déguster » sont des infinitifs. Deux propositions.'),
    P('g9-cui-407', 4, T, COMMENT + '[Goûte, cette confiture de figues vient du jardin] ?', JUX, autres(ST, JUX), '« Goûte » est conjugué, à l\'impératif : il compte. Avec « vient », cela fait deux propositions séparées par une virgule.'),
    P('g9-cui-408', 4, T, 'Dans « La boulangère annonce [que] les brioches sortent du four », ' + NATM, CSUB, autres(INV, CSUB), 'Ici, « que » ne reprend aucun nom : il introduit la proposition « que les brioches sortent du four ». Conjonction de subordination.'),
    P('g9-cui-409', 4, T, COMBIEN + '[Mamie dit que la pâte lèvera si nous la laissons au chaud] ?', 'trois', autres(NB, 'trois'), 'Trois verbes conjugués : « dit », « lèvera » et « laissons ». Il y a donc trois propositions, même sans virgule.'),
    P('g9-cui-410', 4, T, COMMENT + '[La soupe que ma tante a préparée réchauffe toute la tablée] ?', SUB, autres(ST, SUB), 'Deux verbes conjugués : « a préparée » et « réchauffe ». « que ma tante a préparée » est une subordonnée glissée dans la principale.')
  ]);

  LettresBank.add('gram-10', [
    // Palier 1 : le pronom relatif, puis l'antécédent tout proche
    R('g10-cui-101', 1, T, 'Quel est le pronom relatif dans la phrase [Le boulanger qui pétrit la pâte chante dès le matin] ?', 'qui', autres(PR, 'qui'), '« qui » suit le nom « boulanger » et le reprend : c\'est le pronom relatif. Les trois autres ne sont pas dans la phrase.'),
    R('g10-cui-102', 1, T, 'Quel est le pronom relatif dans la phrase [Le chocolat que fabrique Willy Wonka contient des surprises] ?', 'que', autres(PR, 'que'), '« que » est placé juste après le nom « chocolat » et le reprend : Willy Wonka fabrique ce chocolat. C\'est le pronom relatif.'),
    R('g10-cui-103', 1, T, 'Quel est le pronom relatif dans la phrase [Voici le marché où mon père achète ses légumes] ?', 'où', autres(PR, 'où'), '« où » reprend le nom « marché » et indique le lieu : mon père achète ses légumes au marché. C\'est le pronom relatif.'),
    R('g10-cui-104', 1, T, 'Quel est le pronom relatif dans la phrase [La tarte dont tout le monde raffole vient de cette boulangerie] ?', 'dont', autres(PR, 'dont'), '« dont » reprend le nom « tarte » : tout le monde raffole de la tarte. C\'est le pronom relatif de la phrase.'),
    R('g10-cui-105', 1, T, 'Quel est le pronom relatif dans la phrase [Nous remercions la fermière qui vend ces bons œufs] ?', 'qui', autres(PR, 'qui'), '« qui » vient juste après le nom « fermière » et le reprend : c\'est elle qui vend les œufs. C\'est le pronom relatif.'),
    R('g10-cui-106', 1, T, 'Dans « Le saladier [que] tu cherches est rangé sous l\'évier », ' + ANT, 'saladier', ['évier', 'tu', 'cherches'], 'Le nom placé juste avant « que » est « saladier » : tu cherches le saladier. C\'est l\'antécédent.'),
    R('g10-cui-107', 1, T, 'Dans « Mon frère prépare une soupe [qui] réchauffe toute la famille », ' + ANT, 'soupe', ['frère', 'famille', 'réchauffe'], 'Juste avant « qui », il y a le nom « soupe » : c\'est la soupe qui réchauffe la famille. C\'est l\'antécédent.'),
    R('g10-cui-108', 1, T, 'Dans « J\'aime les biscuits [qui] craquent sous la dent », ' + ANT, 'biscuits', ['dent', 'craquent', 'aime'], 'Le nom juste avant « qui » est « biscuits » : ce sont les biscuits qui craquent. C\'est l\'antécédent.'),
    R('g10-cui-109', 1, T, 'Dans « Nous entrons dans la cuisine [où] mijote un bon ragoût », ' + ANT, 'cuisine', ['ragoût', 'mijote', 'nous'], 'Le nom juste avant « où » est « cuisine » : le ragoût mijote dans la cuisine. C\'est l\'antécédent.'),
    R('g10-cui-110', 1, T, 'Dans « Regarde le pain [que] le boulanger a tressé », ' + ANT, 'pain', ['boulanger', 'tressé', 'regarde'], 'Juste avant « que », on lit le nom « pain » : le boulanger a tressé le pain. C\'est l\'antécédent.'),
    // Palier 2 : délimiter la relative ; un adjectif entre le nom et le pronom
    R('g10-cui-201', 2, T, 'Quelle est la proposition relative dans la phrase [La tarte qui refroidit sur la fenêtre sent la cannelle] ?', 'qui refroidit sur la fenêtre', ['la tarte', 'sent la cannelle', 'la tarte sent la cannelle'], 'La relative commence par le pronom « qui » et donne une précision sur « tarte » : « qui refroidit sur la fenêtre ».'),
    R('g10-cui-202', 2, T, 'Quelle est la proposition relative dans la phrase [Les invités félicitent le cuisinier que mamie a formé] ?', 'que mamie a formé', ['les invités félicitent', 'le cuisinier', 'félicitent le cuisinier'], 'Elle commence par « que » et précise le nom « cuisinier » : la relative est « que mamie a formé ».'),
    R('g10-cui-203', 2, T, 'Quelle est la proposition relative dans la phrase [Le fromage dont tu parles vient des Alpes] ?', 'dont tu parles', ['le fromage', 'vient des Alpes', 'le fromage vient des Alpes'], 'Elle commence par « dont » et précise le nom « fromage » : la relative est « dont tu parles ».'),
    R('g10-cui-204', 2, T, 'Quelle est la proposition relative dans la phrase [Nous déjeunons dans le restaurant où travaille mon cousin] ?', 'où travaille mon cousin', ['nous déjeunons', 'dans le restaurant', 'nous déjeunons dans le restaurant'], 'Elle commence par « où » et précise le nom « restaurant » : la relative est « où travaille mon cousin ».'),
    R('g10-cui-205', 2, T, 'Dans « Elle choisit une pêche jaune [qui] sent déjà très bon », ' + ANT, 'pêche', ['jaune', 'elle', 'choisit'], '« jaune » est un adjectif : l\'antécédent est un nom. C\'est la pêche qui sent bon, donc l\'antécédent est « pêche ».'),
    R('g10-cui-206', 2, T, 'Dans « Les enfants dévorent les gaufres [que] leur tante leur prépare », ' + ANT, 'gaufres', ['enfants', 'tante', 'dévorent'], 'Le nom juste avant « que » est « gaufres » : leur tante prépare les gaufres. C\'est l\'antécédent du pronom relatif.'),
    R('g10-cui-207', 2, T, 'Dans « La soupe chinoise [dont] le parfum nous attire contient du gingembre », ' + ANT, 'soupe', ['parfum', 'chinoise', 'gingembre'], '« chinoise » est un adjectif qui décrit la soupe. L\'antécédent est le nom « soupe » : le parfum de la soupe nous attire.'),
    R('g10-cui-208', 2, T, 'Dans « La boulangerie [où] nous allons chaque matin ouvre à six heures », ' + ANT, 'boulangerie', ['matin', 'heures', 'nous'], 'Le nom juste avant « où » est « boulangerie » : nous allons à la boulangerie. C\'est l\'antécédent.'),
    R('g10-cui-209', 2, T, 'Quelle est la proposition relative dans la phrase [Le potage que la classe cuisine contient cinq légumes] ?', 'que la classe cuisine', ['le potage', 'contient cinq légumes', 'le potage contient cinq légumes'], 'Elle commence par « que » et précise le nom « potage ». Ici, « cuisine » est un verbe : la classe cuisine le potage.'),
    R('g10-cui-210', 2, T, 'Dans « Mon oncle possède un four ancien [qui] cuit de belles pizzas », ' + ANT, 'four', ['ancien', 'pizzas', 'oncle'], '« ancien » est un adjectif. Le nom repris par « qui » est « four » : c\'est le four qui cuit les pizzas.'),
    // Palier 3 : supprimer la relative, dire ce qu'elle précise, la distinguer d'une autre subordonnée
    R('g10-cui-301', 3, T, 'Si on supprime la relative de la phrase [Le chef qui porte une toque blanche goûte chaque plat], que reste-t-il ?', 'Le chef goûte chaque plat', ['Le chef porte une toque blanche', 'Qui porte une toque blanche', 'Le chef goûte'], 'On enlève « qui porte une toque blanche » et la phrase reste correcte : « Le chef goûte chaque plat ».'),
    R('g10-cui-302', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'Le melon que je sens est mûr.', ['Je sens que le melon est mûr.', 'Je sens le melon mûr.', 'Le melon est mûr et je le sens.'], 'Dans « Le melon que je sens », « que » suit le nom « melon » et le reprend : c\'est un pronom relatif.'),
    R('g10-cui-303', 3, T, 'Dans « Le marchand qui vend des épices nous offre du safran », quel mot la relative [qui vend des épices] précise-t-elle ?', 'le nom marchand', ['le verbe offre', 'le nom safran', 'le verbe vend'], 'La relative joue le rôle d\'un adjectif : elle précise le nom placé juste avant « qui », c\'est-à-dire « marchand ».'),
    R('g10-cui-304', 3, T, 'Si on supprime la relative de la phrase [Les enfants qui ont mis la table recevront une part de gâteau], que reste-t-il ?', 'Les enfants recevront une part de gâteau', ['Les enfants ont mis la table', 'Les enfants qui ont mis la table recevront', 'Les enfants recevront'], 'On retire « qui ont mis la table » : il reste « Les enfants recevront une part de gâteau », une phrase correcte.'),
    R('g10-cui-305', 3, T, 'Dans « Aux clients, le serveur apporte la paella du jour [qui] fume encore », ' + ANT, 'paella', ['jour', 'serveur', 'clients'], 'Le nom juste avant « qui » est « jour », mais c\'est la paella qui fume encore. Le sens donne l\'antécédent : « paella ».'),
    R('g10-cui-306', 3, T, 'Quelle est la proposition relative dans la phrase [Quand le four est chaud, papa enfourne le pain que nous avons façonné] ?', 'que nous avons façonné', ['quand le four est chaud', 'papa enfourne le pain', 'papa enfourne'], '« quand le four est chaud » est une subordonnée, mais pas une relative. La relative commence par « que » après « pain ».'),
    R('g10-cui-307', 3, T, 'Parmi ces phrases, laquelle contient une proposition [relative] ?', 'Le plat que le chef annonce arrive.', ['Le chef annonce que le plat arrive.', 'Le chef annonce le plat.', 'Le plat arrive et le chef l\'annonce.'], 'Ici, « que » suit le nom « plat » et le reprend : c\'est un pronom relatif. Dans « annonce que », « que » ne reprend aucun nom.'),
    R('g10-cui-308', 3, T, 'Dans « Les pommes du verger [qui] tombent dans l\'herbe finissent en compote », ' + ANT, 'pommes', ['verger', 'herbe', 'compote'], 'Le nom juste avant « qui » est « verger », mais « tombent » est au pluriel : ce sont les pommes qui tombent. Antécédent : « pommes ».'),
    R('g10-cui-309', 3, T, 'Dans « Nous traversons le verger [où] mûrissent des centaines de pommes », ' + ANT, 'verger', ['pommes', 'centaines', 'mûrissent'], 'Le nom juste avant « où » est « verger » : les pommes mûrissent dans le verger. C\'est l\'antécédent.'),
    R('g10-cui-310', 3, T, 'Si on supprime la relative de la phrase [Le tablier que papi m\'a offert a deux grandes poches], que reste-t-il ?', 'Le tablier a deux grandes poches', ['Papi m\'a offert le tablier', 'Que papi m\'a offert', 'Le tablier m\'a offert'], 'On retire « que papi m\'a offert » : il reste « Le tablier a deux grandes poches », une phrase qui tient seule.'),
    // Palier 4 : pièges (que conjonction, antécédent repéré par l'accord, relative longue)
    R('g10-cui-401', 4, T, 'Dans « La cuisinière annonce [que] le dîner est servi », ' + NATM, CSUB, autres(QUE, CSUB), 'Aucun nom n\'est placé juste avant « que » : il ne reprend rien. C\'est une conjonction de subordination, pas un pronom relatif.'),
    R('g10-cui-402', 4, T, 'Dans « Le dîner [que] la cuisinière annonce sent très bon », ' + NATM, REL, autres(QUE, REL), 'Ici, « que » suit le nom « dîner » et le reprend : la cuisinière annonce le dîner. C\'est un pronom relatif.'),
    R('g10-cui-403', 4, T, 'Dans « Les tranches de pain [que] tu as grillées sont dorées », ' + ANT, 'tranches', ['pain', 'dorées', 'grillées'], 'Piège : le nom juste avant est « pain », mais « grillées » est au féminin pluriel. Tu as grillé les tranches : c\'est l\'antécédent.'),
    R('g10-cui-404', 4, T, 'Dans « Je feuillette le carnet de recettes [que] mamie m\'a donné », ' + ANT, 'carnet', ['recettes', 'mamie', 'donné'], 'Piège : « donné » est au masculin singulier, il ne va pas avec « recettes ». Mamie m\'a donné le carnet : c\'est l\'antécédent.'),
    R('g10-cui-405', 4, T, 'Dans « Les apprentis savent [que] la pâte doit reposer », ' + NATM, CSUB, autres(QUE, CSUB), 'Juste avant « que », il y a un verbe, « savent », et non un nom : « que » ne reprend rien. Conjonction de subordination.'),
    R('g10-cui-406', 4, T, 'Si on supprime la relative de la phrase [La tarte que tu vois dans la vitrine contient des myrtilles], que reste-t-il ?', 'La tarte contient des myrtilles', ['Tu vois la tarte dans la vitrine', 'La tarte que tu vois', 'Que tu vois dans la vitrine'], 'La relative va jusqu\'à « vitrine » : « que tu vois dans la vitrine ». Sans elle, il reste « La tarte contient des myrtilles ».'),
    R('g10-cui-407', 4, T, 'Dans « Nous dégustons une soupe [dont] mon voisin garde jalousement la recette », ' + ANT, 'soupe', ['recette', 'voisin', 'nous'], 'Piège : « recette » vient après le pronom, il ne peut pas être l\'antécédent. Mon voisin garde la recette de la soupe : c\'est « soupe ».'),
    R('g10-cui-408', 4, T, 'Dans « Le pays [où] poussent ces mangues est très ensoleillé », ' + ANT, 'pays', ['mangues', 'poussent', 'ensoleillé'], 'Le nom juste avant « où » est « pays ». « mangues » vient après le pronom : c\'est le sujet de « poussent », pas l\'antécédent.'),
    R('g10-cui-409', 4, T, 'Quelle est la proposition relative dans la phrase [Le moulin que mon arrière-grand-père a bâti en 1920 moud encore le blé de la vallée] ?', 'que mon arrière-grand-père a bâti en 1920', ['le moulin moud encore le blé de la vallée', 'moud encore le blé de la vallée', 'le moulin'], 'La relative va de « que » jusqu\'à « 1920 » : la date dit quand il a été bâti. Il reste « Le moulin moud encore le blé de la vallée ».'),
    R('g10-cui-410', 4, T, 'Dans « Tu connais la recette [que] papa garde dans son carnet ? », ' + NATM, REL, autres(QUE, REL), '« que » suit le nom « recette » et le reprend : papa garde la recette. C\'est un pronom relatif, même dans une question.')
  ]);

  LettresBank.add('gram-11', [
    // Palier 1 : cas nets
    V('g11-cui-101', 1, T, 'Dans « Cette brioche est [très] moelleuse ce matin », ' + NATM, ADV, autres(INV, ADV), '« très » ne change jamais et nuance l\'adjectif « moelleuse » : il dit à quel point. C\'est un adverbe.'),
    V('g11-cui-102', 1, T, 'Dans « Les plats du Festin de Babette cuisent [dans] de grandes marmites », ' + NATM, PREP, autres(INV, PREP), '« dans » introduit le groupe « de grandes marmites » pour dire où ils cuisent : c\'est une préposition.'),
    V('g11-cui-103', 1, T, 'Dans « Le citron est acide, [mais] l\'orange est sucrée », ' + NATM, CCOO, autres(INV, CCOO), '« mais » est le premier mot de la liste mais, ou, et, or, ni, car : il relie deux propositions. Conjonction de coordination.'),
    V('g11-cui-104', 1, T, 'Dans « Nous passerons à table [quand] le gratin sera doré », ' + NATM, CSUB, autres(INV, CSUB), '« quand » introduit la proposition « quand le gratin sera doré » : c\'est une conjonction de subordination.'),
    V('g11-cui-105', 1, T, 'Dans « Le caramel brunit [lentement] au fond de la casserole », ' + NATM, ADV, autres(INV, ADV), '« lentement » ne change jamais et précise le verbe « brunit » : il brunit comment ? lentement. C\'est un adverbe.'),
    V('g11-cui-106', 1, T, 'Dans « Je tartine mon pain [avec] un couteau à bout rond », ' + NATM, PREP, autres(INV, PREP), '« avec » introduit le groupe « un couteau à bout rond » : c\'est une préposition, comme à, de, dans, pour ou sans.'),
    V('g11-cui-107', 1, T, 'Dans « Tu veux une poire [ou] une banane pour le dessert ? », ' + NATM, CCOO, autres(INV, CCOO), '« ou » sans accent fait partie de la liste mais, ou, et, or, ni, car : il relie deux noms de fruits. Conjonction de coordination.'),
    V('g11-cui-108', 1, T, 'Dans « Zoé se régale [parce que] le couscous est parfumé », ' + NATG, CSUB, autres(INV, CSUB), '« parce que » introduit la proposition « parce que le couscous est parfumé » : c\'est une conjonction de subordination.'),
    V('g11-cui-109', 1, T, 'Dans « Nous cuisinons [parfois] des plats venus d\'Asie », ' + NATM, ADV, autres(INV, ADV), '« parfois » ne change jamais et précise le verbe « cuisinons » : il dit à quelle fréquence. C\'est un adverbe.'),
    V('g11-cui-110', 1, T, 'Dans « Le marmiton pèle [et] coupe les courgettes », ' + NATM, CCOO, autres(INV, CCOO), '« et » relie les deux verbes « pèle » et « coupe » : c\'est une conjonction de coordination, comme mais, ou, ni, car.'),
    // Palier 2 : autres mots de chaque famille
    V('g11-cui-201', 2, T, 'Dans « Le pain de campagne se garde [pendant] plusieurs jours », ' + NATM, PREP, autres(INV, PREP), '« pendant » introduit le groupe « plusieurs jours » pour dire combien de temps : c\'est une préposition.'),
    V('g11-cui-202', 2, T, 'Dans « La pâte gonfle [lorsque] la levure agit », ' + NATM, CSUB, autres(INV, CSUB), '« lorsque » introduit la proposition « lorsque la levure agit », qui a son verbe conjugué : conjonction de subordination.'),
    V('g11-cui-203', 2, T, 'Dans « Ce piment est [trop] fort pour mon petit frère », ' + NATM, ADV, autres(INV, ADV), '« trop » ne change jamais et nuance l\'adjectif « fort » : un adverbe peut préciser un adjectif, comme « très ».'),
    V('g11-cui-204', 2, T, 'Dans « Lina reprend du gratin, [car] elle a encore faim », ' + NATM, CCOO, autres(INV, CCOO), '« car » est le dernier mot de la liste mais, ou, et, or, ni, car : il relie deux propositions. Conjonction de coordination.'),
    V('g11-cui-205', 2, T, 'Dans « Ma tante cuisine toujours ce plat [sans] recette », ' + NATM, PREP, autres(INV, PREP), '« sans » introduit le nom « recette » pour dire comment elle cuisine : c\'est une préposition.'),
    V('g11-cui-206', 2, T, 'Dans « [Si] les abricots sont mûrs, nous ferons de la confiture », ' + NATM, CSUB, autres(INV, CSUB), '« Si » introduit la proposition « si les abricots sont mûrs », qui dépend de l\'autre : conjonction de subordination.'),
    V('g11-cui-207', 2, T, 'Dans « Le boulanger se lève [toujours] avant le soleil », ' + NATM, ADV, autres(INV, ADV), '« toujours » ne change jamais et précise le verbe « se lève » : il dit à quelle fréquence. C\'est un adverbe.'),
    V('g11-cui-208', 2, T, 'Dans « Je ne mets ni sucre [ni] miel dans ma tisane », ' + NATM, CCOO, autres(INV, CCOO), '« ni » fait partie de la liste mais, ou, et, or, ni, car : il relie « sucre » et « miel ». Conjonction de coordination.'),
    V('g11-cui-209', 2, T, 'Dans « Les clients se pressent [vers] l\'étal du poissonnier », ' + NATM, PREP, autres(INV, PREP), '« vers » introduit le groupe « l\'étal du poissonnier » pour dire où vont les clients : c\'est une préposition.'),
    V('g11-cui-210', 2, T, 'Dans « [Comme] il pleut, nous pique-niquons dans la cuisine », ' + NATM, CSUB, autres(INV, CSUB), '« Comme » introduit la proposition « comme il pleut », qui donne la cause : c\'est une conjonction de subordination.'),
    // Palier 3 : mots moins courants, groupes de deux mots
    V('g11-cui-301', 3, T, 'Dans « Le gâteau devait cuire une heure, [or] il est déjà doré », ' + NATM, CCOO, autres(INV, CCOO), '« or » fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-cui-302', 3, T, 'Dans « Cette boulangerie régale le quartier [depuis] cinquante ans », ' + NATM, PREP, autres(INV, PREP), '« depuis » introduit le groupe « cinquante ans » pour dire depuis quand : c\'est une préposition.'),
    V('g11-cui-303', 3, T, 'Dans « [Puisque] tu aimes les agrumes, goûte ce pamplemousse rose », ' + NATM, CSUB, autres(INV, CSUB), '« Puisque » introduit la proposition « puisque tu aimes les agrumes » : c\'est une conjonction de subordination.'),
    V('g11-cui-304', 3, T, 'Dans « Les cerises du jardin rougiront [bientôt] », ' + NATM, ADV, autres(INV, ADV), '« bientôt » ne change jamais et précise le verbe « rougiront » : il dit quand. C\'est un adverbe de temps.'),
    V('g11-cui-305', 3, T, 'Dans « Nous goûtons [chez] ma marraine tous les mercredis », ' + NATM, PREP, autres(INV, PREP), '« chez » introduit le groupe « ma marraine » pour dire où nous goûtons : c\'est une préposition, qui ne change jamais.'),
    V('g11-cui-306', 3, T, 'Dans « [Malgré] le froid de la cuisine, la pâte à brioche a bien levé », ' + NATM, PREP, autres(INV, PREP), '« Malgré » introduit le groupe « le froid de la cuisine » : c\'est une préposition, même si elle exprime une opposition.'),
    V('g11-cui-307', 3, T, 'Dans « Le chef dépose [délicatement] une feuille de menthe sur la mousse », ' + NATM, ADV, autres(INV, ADV), '« délicatement » ne change jamais et précise le verbe « dépose » : il dit comment. C\'est un adverbe en -ment.'),
    V('g11-cui-308', 3, T, 'Dans « [Dès que] l\'eau frémit, papa ajoute les raviolis », ' + NATG, CSUB, autres(INV, CSUB), '« Dès que » introduit la proposition « dès que l\'eau frémit », qui a son verbe conjugué : conjonction de subordination.'),
    V('g11-cui-309', 3, T, 'Dans « Le marché ferme à midi ; la boulangerie, [en revanche], reste ouverte », ' + NATG, ADV, autres(INV, ADV), '« en revanche » a le sens de « mais », mais il ne fait pas partie de la liste mais, ou, et, or, ni, car, et il peut se déplacer : c\'est une locution adverbiale.'),
    V('g11-cui-310', 3, T, 'Dans « Le chef goûte la sauce et la trouve [suffisamment] salée », ' + NATM, ADV, autres(INV, ADV), '« suffisamment » ne change jamais et nuance l\'adjectif « salée », comme « assez » : c\'est un adverbe.'),
    // Palier 4 : pièges (avant, si, pour + infinitif, pendant que, car)
    V('g11-cui-401', 4, T, 'Dans « Nous dressons la table [avant] l\'arrivée des invités », ' + NATM, PREP, autres(INV, PREP), 'Ici, « avant » est suivi du groupe « l\'arrivée des invités », qu\'il introduit : c\'est une préposition.'),
    V('g11-cui-402', 4, T, 'Dans « Les invités arrivent à midi ; mamie a tout préparé [avant] », ' + NATM, ADV, autres(INV, ADV), 'Piège : « avant » n\'est suivi d\'aucun groupe de mots. Il précise le verbe « a préparé » : c\'est un adverbe.'),
    V('g11-cui-403', 4, T, 'Dans « Cette mangue bien mûre est [si] parfumée », ' + NATM, ADV, autres(INV, ADV), 'Piège : ici, « si » n\'introduit pas de proposition. Il nuance l\'adjectif « parfumée », comme « très » : c\'est un adverbe.'),
    V('g11-cui-404', 4, T, 'Dans « [Comme] cette tarte aux mirabelles sent bon ! », ' + NATM, ADV, autres(INV, ADV), 'Piège : ici, « comme » n\'introduit pas de subordonnée. Il marque l\'exclamation et dit à quel point : c\'est un adverbe.'),
    V('g11-cui-405', 4, T, 'Dans « Mange ta soupe [avant qu\']elle refroidisse », ' + NATG, CSUB, autres(INV, CSUB), 'Piège : « avant » seul est une préposition ou un adverbe, mais « avant que » introduit une proposition. Conjonction de subordination.'),
    V('g11-cui-406', 4, T, 'Dans « Papa met son tablier [pour] préparer la pâte à pizza », ' + NATM, PREP, autres(INV, PREP), '« préparer » est un infinitif, pas un verbe conjugué : « pour » ne lance pas de proposition. C\'est une préposition.'),
    V('g11-cui-407', 4, T, 'Dans « Je crois [que] cette tarte plaira à tout le monde », ' + NATM, CSUB, autres(INV, CSUB), '« que » suit un verbe et introduit la proposition « que cette tarte plaira… » : c\'est une conjonction de subordination.'),
    V('g11-cui-408', 4, T, 'Dans « L\'été, nous déjeunons [dehors] sous le tilleul », ' + NATM, ADV, autres(INV, ADV), '« dehors » n\'introduit aucun groupe : il précise le verbe « déjeunons » en disant où. C\'est un adverbe de lieu.'),
    V('g11-cui-409', 4, T, 'Dans « Je mets le couvert [pendant que] maman assaisonne la salade », ' + NATG, CSUB, autres(INV, CSUB), 'Piège : « pendant » seul est une préposition, mais « pendant que » introduit une proposition. Conjonction de subordination.'),
    V('g11-cui-410', 4, T, 'Dans « Le gâteau est très léger, [car] le pâtissier a battu les blancs en neige », ' + NATM, CCOO, autres(INV, CCOO), 'Piège : « parce que » est une conjonction de subordination, mais « car » est dans la liste mais, ou, et, or, ni, car : coordination.')
  ]);

  LettresBank.add('gram-12', [
    // Palier 1 : une carte par question, cas nets
    M.nat('g12-cui-101', 1, T, 'Dans « Une soupe onctueuse fume dans les bols », quelle est la nature du mot [onctueuse] ?', 'adjectif', autres(NAT, 'adjectif'), '« onctueuse » décrit le nom « soupe » et s\'accorde avec lui : un velouté onctueux, une soupe onctueuse. Adjectif.'),
    M.suj('g12-cui-102', 1, T, 'Dans « Le marchand de fruits s\'installe sur la place du village », quel est le sujet du verbe [s\'installe] ?', 'le marchand de fruits', ['la place du village', 'les fruits', 'sur la place du village'], 'On dit « C\'est le marchand de fruits qui s\'installe ». Le sujet est placé juste avant le verbe.'),
    M.typ('g12-cui-103', 1, T, 'Quel est le type de cette phrase : [Combien de gâteaux Gargantua mange-t-il au goûter ?]', 'interrogative', autres(TYP, 'interrogative'), 'La phrase pose une question avec « Combien » et se termine par un point d\'interrogation : elle est interrogative.'),
    M.det('g12-cui-104', 1, T, 'Dans « Ma voisine cueille une figue et elle [la] partage avec moi », ' + NATM, 'pronom', autres(DP, 'pronom'), '« la » est collé au verbe « partage » et remplace « une figue » : c\'est un pronom, pas un déterminant.'),
    M.cod('g12-cui-105', 1, T, 'Dans « Le crémier emballe [un morceau de beurre] dans du papier », ' + FCT, COD, [SUJ, ATT, CCL], 'Le crémier emballe quoi ? un morceau de beurre. On peut dire « il l\'emballe » : ce groupe est le COD du verbe.'),
    M.coi('g12-cui-106', 1, T, 'Dans « Les enfants pensent [au goûter d\'anniversaire] toute la journée », ' + FCT, COI, [COD, SUJ, CCT], 'Ils pensent à quoi ? au goûter. Dans « au », il y a le petit mot « à » : le complément est indirect, c\'est un COI.'),
    M.cc('g12-cui-107', 1, T, 'Dans « [Chaque dimanche], mon père prépare des lasagnes », ' + FCT, CCT, autres(F7, CCT), 'Mon père prépare des lasagnes quand ? chaque dimanche. On peut supprimer ou déplacer ce groupe : complément circonstanciel de temps.'),
    M.att('g12-cui-108', 1, T, 'Dans « Les beignets de ma tante sont [délicieux] », ' + FCM, ATT, [COD, SUJ, COI], 'Après le verbe « sont », le mot dit comment sont les beignets : beignets = délicieux. C\'est un attribut du sujet.'),
    M.pro('g12-cui-109', 1, T, COMBIEN + '[Le boulanger ouvre sa boutique et les clients entrent] ?', 'deux', autres(NB, 'deux'), 'Deux verbes conjugués, « ouvre » et « entrent » : la phrase a deux propositions, reliées par « et ».'),
    M.inv('g12-cui-110', 1, T, 'Dans « Le chocolat fond [doucement] au bain-marie », ' + NATM, ADV, autres(INV, ADV), '« doucement » ne change jamais et précise le verbe « fond » : il fond comment ? doucement. C\'est un adverbe.'),
    // Palier 2
    M.det('g12-cui-201', 2, T, 'Dans « Les marmitons rangent [leurs] ustensiles après le service », ' + NATM, 'déterminant', autres(DP, 'déterminant'), '« leurs » est suivi du nom « ustensiles » et prend un s : c\'est un déterminant. Le pronom personnel leur, devant un verbe, ne prend jamais de s.'),
    M.suj('g12-cui-202', 2, T, 'Dans « [Les grosses prunes violettes du verger] mûrissent au soleil », ' + FCT, SUJ, [COD, ATT, CCL], 'On dit « Ce sont les grosses prunes violettes du verger qui mûrissent ». Ce long groupe est le sujet du verbe.'),
    M.typ('g12-cui-203', 2, T, 'Quels sont le type et la forme de cette phrase : [Ma petite sœur ne mange jamais de champignons.]', 'déclarative et négative', ['déclarative et affirmative', 'interrogative et négative', 'impérative et négative'], 'La phrase raconte un fait et finit par un point : déclarative. « ne… jamais » entoure le verbe : forme négative.'),
    M.cod('g12-cui-204', 2, T, 'Dans « La fermière ramasse [les œufs] dans le poulailler », ' + FCT, COD, [SUJ, COI, CCL], 'La fermière ramasse quoi ? les œufs. « Elle les ramasse » marche, sans petit mot après le verbe : c\'est le COD.'),
    M.coi('g12-cui-205', 2, T, 'Dans « Ce plat épicé plaît beaucoup [à mes grands-parents] », ' + FCT, COI, [COD, SUJ, CCL], 'Ce plat plaît à qui ? à mes grands-parents. Le groupe commence par « à » et on dit « il leur plaît » : c\'est un COI.'),
    M.cc('g12-cui-206', 2, T, 'Dans « Le pâtissier étale la pâte [avec délicatesse] », ' + FCT, CCM, autres(F7, CCM), 'Il l\'étale comment ? avec délicatesse. On peut supprimer ce groupe : c\'est un complément circonstanciel de manière.'),
    M.att('g12-cui-207', 2, T, 'Dans « Après trois ans d\'apprentissage, mon cousin est devenu [boulanger] », ' + FCM, ATT, [COD, SUJ, CCT], 'Après « est devenu », le mot dit ce qu\'est mon cousin : cousin = boulanger. C\'est un attribut du sujet.'),
    M.rel('g12-cui-208', 2, T, 'Dans « Le fromage [que] nous goûtons vient d\'une ferme voisine », ' + ANT, 'fromage', ['nous', 'goûtons', 'ferme'], 'Le nom juste avant « que » est « fromage » : nous goûtons le fromage. C\'est l\'antécédent du pronom relatif.'),
    M.pro('g12-cui-209', 2, T, COMMENT + '[Le four sonne, les madeleines sont prêtes] ?', JUX, autres(ST, JUX), 'Deux verbes conjugués, « sonne » et « sont », séparés par une virgule sans mot de liaison : propositions juxtaposées.'),
    M.inv('g12-cui-210', 2, T, 'Dans « Nous ferons des gaufres [si] mamie apporte son gaufrier », ' + NATM, CSUB, autres(INV, CSUB), '« si » introduit la proposition « si mamie apporte son gaufrier », qui dépend de l\'autre : conjonction de subordination.'),
    // Palier 3
    M.nat('g12-cui-301', 3, T, 'Dans « Le [déjeuner] sera servi sous la tonnelle », ' + NATM, 'nom', autres(NAT, 'nom'), 'Le déterminant « Le » est devant : ici, « déjeuner » est un nom. Dans « nous allons déjeuner », ce serait un verbe.'),
    M.det('g12-cui-302', 3, T, 'Dans « Ces radis sont croquants ; je [les] trempe dans le sel », ' + NATM, 'pronom', autres(DP, 'pronom'), 'Ici, « les » n\'est pas suivi d\'un nom : il est collé au verbe « trempe » et remplace « ces radis ». C\'est un pronom.'),
    M.typ('g12-cui-303', 3, T, 'Cette phrase est à la forme exclamative. Quel est son type : [Quel magnifique étal de légumes le maraîcher a installé ce matin !]', 'déclarative', autres(TYP, 'déclarative'), 'L\'exclamation est une forme, pas un type : la phrase donne une information sur l\'étal (déclarative) en criant l\'admiration (forme exclamative).'),
    M.cod('g12-cui-304', 3, T, 'Dans « Cette recette, ma mère [la] connaît par cœur », ' + FCM, COD, [SUJ, COI, ATT], 'Ma mère connaît quoi ? la, qui remplace « cette recette ». Un pronom « le, la, les » devant le verbe est un COD.'),
    M.coi('g12-cui-305', 3, T, 'Dans « Mon parrain adore la pâtisserie ; ce métier [lui] plaît beaucoup », ' + FCM, COI, [COD, SUJ, ATT], 'Ce métier plaît à qui ? à mon parrain. « lui » veut dire « à lui » : le complément est indirect, c\'est un COI.'),
    M.cc('g12-cui-306', 3, T, 'Dans « [Grâce au soleil], les tomates du jardin sont bien sucrées », ' + FCT, CCC, autres(F7, CCC), 'Les tomates sont sucrées pourquoi ? grâce au soleil. On peut le supprimer : complément circonstanciel de cause.'),
    M.rel('g12-cui-307', 3, T, 'Quelle est la proposition relative dans la phrase [Le pain que les clients préfèrent sort du four à sept heures] ?', 'que les clients préfèrent', ['le pain sort du four', 'sort du four à sept heures', 'le pain'], 'La relative commence par « que » après le nom « pain » et s\'arrête avant le verbe « sort » : elle est glissée au milieu.'),
    M.pro('g12-cui-308', 3, T, COMBIEN + '[Quand le riz est cuit, maman l\'égoutte et papa ajoute les légumes] ?', 'trois', autres(NB, 'trois'), 'Trois verbes conjugués : « est », « égoutte » et « ajoute ». La phrase a donc trois propositions.'),
    M.att('g12-cui-309', 3, T, 'Dans « À la sortie du four, la brioche paraît [toute dorée] », ' + FCT, ATT, [COD, SUJ, CCM], 'Après « paraît », le groupe dit comment est la brioche : brioche = toute dorée. C\'est un attribut du sujet.'),
    M.inv('g12-cui-310', 3, T, 'Dans « [Selon] la recette, cette pâte demande trois œufs », ' + NATM, PREP, autres(INV, PREP), '« Selon » introduit le groupe « la recette » : c\'est une préposition, comme pour, sans ou avec.'),
    // Palier 4 : pièges mélangés
    M.nat('g12-cui-401', 4, T, 'Dans « Ces fraises des bois coûtent [cher] au marché », ' + NATM, 'adverbe', autres(NAT, 'adverbe'), 'Ici, « cher » précise le verbe « coûtent » et ne s\'accorde pas : on n\'écrit pas « chères ». C\'est un adverbe.'),
    M.suj('g12-cui-402', 4, T, 'Dans « Voici la soupe que préparent [les élèves de la classe] », ' + FCT, SUJ, [COD, COI, ATT], 'Ce sont les élèves qui préparent : ce groupe est le sujet de « préparent », placé après lui. La soupe est ce qu\'ils préparent.'),
    M.typ('g12-cui-403', 4, T, 'Quel est le type de cette phrase : [N\'oubliez pas la levure dans la pâte !]', 'impérative', autres(TYP, 'impérative'), 'Le point d\'exclamation ne change pas le type : « N\'oubliez pas » est à l\'impératif, la phrase donne un ordre. Elle est impérative.'),
    M.cod('g12-cui-404', 4, T, 'Dans « La pâte à pain repose [deux heures] près du four », ' + FCT, CCT, [COD, CCL, ATT], 'Elle repose combien de temps ? deux heures. Ce n\'est pas « quoi ? » : c\'est un complément circonstanciel de temps, pas un COD.'),
    M.coi('g12-cui-405', 4, T, 'Dans « Le chef [la] félicite pour son soufflé au fromage », ' + FCM, COD, [COI, SUJ, ATT], 'Piège : « la » n\'est pas « lui ». Le chef félicite qui ? la, sans petit mot « à » : c\'est un COD.'),
    M.att('g12-cui-406', 4, T, 'Dans « Ce matin, la pâtissière accueille [une nouvelle apprentie] », ' + FCT, COD, [ATT, SUJ, CCT], '« accueille » n\'est pas un verbe comme être ou sembler : la pâtissière n\'est pas l\'apprentie. Elle accueille qui ? C\'est un COD.'),
    M.rel('g12-cui-407', 4, T, 'Dans « Les pots de confiture [qui] sont alignés brillent au soleil », ' + ANT, 'pots', ['confiture', 'soleil', 'alignés'], 'Piège : « alignés » est au masculin pluriel, il ne va pas avec « confiture ». Ce sont les pots qui sont alignés.'),
    M.pro('g12-cui-408', 4, T, COMBIEN + '[Mes cousines espèrent ouvrir un jour leur propre pâtisserie] ?', 'une', autres(NB, 'une'), '« ouvrir » est un infinitif : il ne compte pas. Seul « espèrent » est conjugué, donc la phrase a une seule proposition.'),
    M.inv('g12-cui-409', 4, T, 'Dans « Nous dégustons les crêpes [sans] attendre le dîner », ' + NATM, PREP, autres(INV, PREP), '« attendre » est un infinitif : « sans » ne lance pas de proposition. Il introduit « attendre le dîner » : préposition.'),
    M.cc('g12-cui-410', 4, T, 'Dans « Le gratin de courgettes sera prêt [dans une heure] », ' + FCT, CCT, autres(F7, CCT), 'Piège : « dans » ne dit pas toujours le lieu. Il sera prêt quand ? dans une heure : complément circonstanciel de temps.')
  ]);
})();
