/** Thème animaux : questions des terres 9 à 12 de la route des Architectes (grammaire). Textes originaux. */
(function () {
  const T = 'animaux';
  const R = LettresBank.choice('gram-9', 'gram-propositions');
  const L = LettresBank.choice('gram-10', 'gram-relatives');
  const V = LettresBank.choice('gram-11', 'gram-invariables');

  // Terre 12 : une fabrique par carte de la route
  const XN = LettresBank.choice('gram-12', 'gram-nature');
  const XS = LettresBank.choice('gram-12', 'gram-sujet');
  const XP = LettresBank.choice('gram-12', 'gram-types-phrases');
  const XD = LettresBank.choice('gram-12', 'gram-det-pronoms');
  const XO = LettresBank.choice('gram-12', 'gram-cod');
  const XI = LettresBank.choice('gram-12', 'gram-coi');
  const XC = LettresBank.choice('gram-12', 'gram-cc');
  const XA = LettresBank.choice('gram-12', 'gram-attribut');
  const XR = LettresBank.choice('gram-12', 'gram-propositions');
  const XL = LettresBank.choice('gram-12', 'gram-relatives');
  const XV = LettresBank.choice('gram-12', 'gram-invariables');

  // Les trois mauvaises réponses : la liste privée de la bonne
  const sauf = (bonne, liste) => liste.filter(x => x !== bonne);
  // Nombre de propositions
  const NB = ['une', 'deux', 'trois', 'quatre'];
  // Sorte de proposition
  const JUX = 'juxtaposée';
  const COO = 'coordonnée';
  const SUB = 'subordonnée';
  const PRI = 'principale';
  const FP = [JUX, COO, SUB, PRI];
  // Natures des mots invariables
  const ADV = 'adverbe';
  const PREP = 'préposition';
  const CCO = 'conjonction de coordination';
  const CSUB = 'conjonction de subordination';
  const F11 = [ADV, PREP, CCO, CSUB];
  // « que » : pronom relatif ou conjonction
  const PREL = 'pronom relatif';
  const FQ = [PREL, CSUB, CCO, PREP];
  // Natures, types de phrases, déterminant ou pronom
  const FN = ['nom', 'verbe', 'adjectif', 'adverbe'];
  const FT = ['déclarative', 'interrogative', 'impérative', 'exclamative'];
  const FD = ['déterminant', 'pronom', 'nom', 'adjectif'];
  // Fonctions
  const COD = 'complément d\'objet direct';
  const COI = 'complément d\'objet indirect';
  const CC = 'complément circonstanciel';
  const SUJ = 'sujet';
  const ATT = 'attribut du sujet';
  const LIEU = 'complément circonstanciel de lieu';
  const TEMPS = 'complément circonstanciel de temps';
  const MANI = 'complément circonstanciel de manière';
  const CAUSE = 'complément circonstanciel de cause';
  const F5 = [COD, SUJ, CC, ATT];
  const F6 = [COI, COD, SUJ, CC];
  const F7 = [LIEU, TEMPS, MANI, CAUSE];
  const F8 = [ATT, COD, CC, SUJ];

  LettresBank.add('gram-9', [
    // Palier 1 : compter les verbes conjugués, trouver le mot qui relie
    R('g9-ani-101', 1, T, 'Combien de propositions compte cette phrase : [Le poussin picore et la poule gratte la terre.]', 'deux', sauf('deux', NB), 'Il y a deux verbes conjugués, « picore » et « gratte » : la phrase a donc deux propositions, reliées par « et ».'),
    R('g9-ani-102', 1, T, 'Combien de propositions compte cette phrase : [La vache rousse broute l\'herbe tendre du pré.]', 'une', sauf('une', NB), 'Un seul verbe conjugué, « broute » : la phrase n\'a qu\'une proposition. « Rousse » et « tendre » sont des adjectifs.'),
    R('g9-ani-103', 1, T, 'Combien de propositions compte cette phrase : [Le lapin sort de son terrier, il renifle l\'air, il sautille.]', 'trois', sauf('trois', NB), 'Trois verbes conjugués : « sort », « renifle » et « sautille ». Autant de verbes, autant de propositions : trois.'),
    R('g9-ani-104', 1, T, 'Dans « Le hérisson se réveille, il trottine dans l\'herbe », quelle sorte de proposition est [il trottine dans l\'herbe] ?', JUX, sauf(JUX, FP), 'Les deux propositions sont séparées par une simple virgule, sans petit mot pour les relier : elles sont juxtaposées.'),
    R('g9-ani-105', 1, T, 'Quel mot relie les deux propositions de cette phrase : [Le coq chante mais les poules dorment encore.]', 'mais', ['coq', 'chante', 'encore'], '« Mais » est entre les deux verbes conjugués, « chante » et « dorment ». C\'est lui qui relie les deux propositions.'),
    R('g9-ani-106', 1, T, 'Combien de propositions compte cette phrase : [Le petit chiot remue joyeusement la queue devant sa gamelle.]', 'une', sauf('une', NB), 'La phrase est longue, mais elle n\'a qu\'un verbe conjugué, « remue ». Elle compte donc une seule proposition.'),
    R('g9-ani-107', 1, T, 'Quel mot relie les deux propositions de cette phrase : [Le cheval galope car il entend son cavalier.]', 'car', ['cheval', 'il', 'entend'], '« Car » relie « Le cheval galope » et « il entend son cavalier ». C\'est une conjonction de coordination.'),
    R('g9-ani-108', 1, T, 'Combien de propositions compte cette phrase : [Les abeilles butinent, les papillons volent et les oiseaux chantent.]', 'trois', sauf('trois', NB), 'On compte trois verbes conjugués : « butinent », « volent » et « chantent ». La phrase a donc trois propositions.'),
    R('g9-ani-109', 1, T, 'Dans « Le chaton joue et sa mère le surveille », quelle sorte de proposition est [sa mère le surveille] ?', COO, sauf(COO, FP), 'Cette proposition est reliée à la première par « et », une conjonction de coordination : elle est coordonnée.'),
    R('g9-ani-110', 1, T, 'Combien de propositions compte cette phrase : [Le soigneur nourrit les girafes et il nettoie leur enclos.]', 'deux', sauf('deux', NB), 'Deux verbes conjugués, « nourrit » et « nettoie » : deux propositions. Le soigneur fait deux actions reliées par « et ».'),

    // Palier 2 : la subordonnée et la principale, le point-virgule, les mots qui introduisent
    R('g9-ani-201', 2, T, 'Dans « Le chien aboie quand le facteur arrive », quelle sorte de proposition est [quand le facteur arrive] ?', SUB, sauf(SUB, FP), 'Elle commence par « quand » et ne tient pas seule : « Quand le facteur arrive. » est incomplet. C\'est une subordonnée.'),
    R('g9-ani-202', 2, T, 'Dans « Le berger rentre son troupeau parce que le soir tombe », quelle sorte de proposition est [Le berger rentre son troupeau] ?', PRI, sauf(PRI, FP), 'Cette proposition tient seule et la subordonnée « parce que le soir tombe » dépend d\'elle : c\'est la principale.'),
    R('g9-ani-203', 2, T, 'Combien de propositions compte cette phrase : [Quand la nuit tombe, la chouette quitte son nid et elle s\'envole.]', 'trois', sauf('trois', NB), 'Trois verbes conjugués : « tombe », « quitte » et « s\'envole ». Il y a donc trois propositions dans cette phrase.'),
    R('g9-ani-204', 2, T, 'Quel mot introduit la proposition subordonnée : [Les marmottes dorment tout l\'hiver parce que les montagnes sont enneigées.]', 'parce que', ['dorment', 'tout', 'sont'], '« Parce que » ouvre la proposition qui dit pourquoi les marmottes dorment. C\'est lui qui introduit la subordonnée.'),
    R('g9-ani-205', 2, T, 'Dans « Le zèbre boit à la rivière ; la girafe mange des feuilles », quelle sorte de proposition est [la girafe mange des feuilles] ?', JUX, sauf(JUX, FP), 'Un point-virgule sépare les deux propositions, sans mot pour les relier. Elles sont donc juxtaposées.'),
    R('g9-ani-206', 2, T, 'Combien de propositions compte cette phrase : [Le perroquet répète les mots que son maître lui apprend.]', 'deux', sauf('deux', NB), 'Deux verbes conjugués : « répète » et « apprend ». La deuxième proposition commence par « que » : il y en a deux.'),
    R('g9-ani-207', 2, T, 'Quel mot relie les deux propositions de cette phrase : [Le lionceau voulait jouer, mais sa mère dormait encore.]', 'mais', ['voulait', 'jouer', 'encore'], '« Mais » relie « Le lionceau voulait jouer » et « sa mère dormait encore ». « Jouer » est un infinitif, il ne relie rien.'),
    R('g9-ani-208', 2, T, 'Dans « Lorsque le soleil se lève, les coqs chantent dans la ferme », quelle sorte de proposition est [Lorsque le soleil se lève] ?', SUB, sauf(SUB, FP), 'Elle commence par « Lorsque » et dépend de « les coqs chantent dans la ferme ». Même placée en tête, c\'est une subordonnée.'),
    R('g9-ani-209', 2, T, 'Combien de propositions compte cette phrase : [Le vétérinaire examine le poney, il le caresse et il le rassure.]', 'trois', sauf('trois', NB), 'Trois verbes conjugués : « examine », « caresse » et « rassure ». La phrase a trois propositions, une par verbe.'),
    R('g9-ani-210', 2, T, 'Dans « Les canards nagent sur l\'étang pendant que les cygnes se reposent », quelle sorte de proposition est [pendant que les cygnes se reposent] ?', SUB, sauf(SUB, FP), '« Pendant que » introduit cette proposition, qui dit quand les canards nagent. Elle dépend de la principale : subordonnée.'),

    // Palier 3 : phrases à trois propositions, principale placée après, choisir la bonne phrase
    R('g9-ani-301', 3, T, 'Combien de propositions compte cette phrase : [Le singe que nous observons grimpe à l\'arbre et il cueille une banane.]', 'trois', sauf('trois', NB), 'Trois verbes conjugués : « observons », « grimpe » et « cueille ». La relative « que nous observons » compte aussi.'),
    R('g9-ani-302', 3, T, 'Dans « Le renardeau sort du terrier dès que sa mère l\'appelle », quel est le verbe conjugué de la proposition [subordonnée] ?', 'appelle', ['sort', 'terrier', 'mère'], 'La subordonnée commence par « dès que » : « dès que sa mère l\'appelle ». Son verbe conjugué est « appelle ».'),
    R('g9-ani-303', 3, T, 'Quel mot relie les deux propositions de cette phrase : [Les hirondelles voulaient partir, or le vent soufflait trop fort.]', 'or', ['voulaient', 'partir', 'trop'], '« Or », mot plus rare, relie « Les hirondelles voulaient partir » et « le vent soufflait trop fort ». C\'est une conjonction de coordination.'),
    R('g9-ani-304', 3, T, 'Combien de propositions compte cette phrase : [Les vaches rentrent à l\'étable dès que la cloche sonne, puisque la nuit approche.]', 'trois', sauf('trois', NB), 'Trois verbes conjugués : « rentrent », « sonne » et « approche ». La principale a deux subordonnées, avec « dès que » et « puisque ».'),
    R('g9-ani-305', 3, T, 'Dans « Si tu tends la main, la chèvre viendra vers toi », quelle sorte de proposition est [la chèvre viendra vers toi] ?', PRI, sauf(PRI, FP), '« Si tu tends la main » est la subordonnée. « La chèvre viendra vers toi » tient seule : c\'est la principale, placée après.'),
    R('g9-ani-306', 3, T, 'Dans « La jument hennit, son poulain accourt aussitôt », quelle sorte de proposition est [son poulain accourt aussitôt] ?', JUX, sauf(JUX, FP), 'Seule une virgule sépare les deux propositions : aucun mot ne les relie. « Aussitôt » est un adverbe. Elles sont juxtaposées.'),
    R('g9-ani-307', 3, T, 'Combien de propositions compte cette phrase : [Le paon, dont les plumes chatoient au soleil, fait la roue devant les visiteurs qui l\'admirent.]', 'trois', sauf('trois', NB), 'Trois verbes conjugués : « chatoient », « fait » et « admirent ». Les deux relatives, avec « dont » et « qui », comptent chacune.'),
    R('g9-ani-308', 3, T, 'Quelle phrase contient deux propositions [coordonnées] ?', 'Le loup hurle et la louve répond.', ['Le loup hurle, la louve répond.', 'Le loup hurle quand la lune se lève.', 'Le loup et la louve hurlent.'], '« Et » relie deux propositions. Avec la virgule, elles sont juxtaposées ; « Le loup et la louve hurlent » n\'a qu\'un verbe.'),
    R('g9-ani-309', 3, T, 'Quel mot introduit la proposition subordonnée : [Les hirondelles s\'envolent vers l\'Afrique aussitôt que les jours raccourcissent.]', 'aussitôt que', ['vers', 'les', 'raccourcissent'], '« Aussitôt que », en deux mots, ouvre la proposition « aussitôt que les jours raccourcissent », qui dit quand partent les hirondelles.'),
    R('g9-ani-310', 3, T, 'Combien de propositions compte cette phrase : [La soigneuse dit que le bébé panda grandit bien.]', 'deux', sauf('deux', NB), 'Deux verbes conjugués : « dit » et « grandit ». La subordonnée « que le bébé panda grandit bien » est la deuxième.'),

    // Palier 4 : pièges, infinitifs, temps composés, « et » entre deux noms, virgule devant « car »
    R('g9-ani-401', 4, T, 'Combien de propositions compte cette phrase : [Le chaton veut attraper la pelote de laine.]', 'une', sauf('une', NB), '« Attraper » est un infinitif : il ne compte pas. Le seul verbe conjugué est « veut », donc une seule proposition.'),
    R('g9-ani-402', 4, T, 'Combien de propositions compte cette phrase : [Les oiseaux ont construit leur nid dans le grand chêne.]', 'une', sauf('une', NB), '« Ont construit » est un seul verbe conjugué, au passé composé : l\'auxiliaire et le participe vont ensemble. Une proposition.'),
    R('g9-ani-403', 4, T, 'Combien de propositions compte cette phrase : [Le chien et le chat dorment ensemble près du feu.]', 'une', sauf('une', NB), 'Ici, « et » relie deux noms, pas deux propositions. Il n\'y a qu\'un verbe conjugué, « dorment » : une proposition.'),
    R('g9-ani-404', 4, T, 'Combien de propositions compte cette phrase : [Le fermier ouvre la barrière, les moutons sortent, le chien les suit et ils partent au pré.]', 'quatre', sauf('quatre', NB), 'Quatre verbes conjugués : « ouvre », « sortent », « suit » et « partent ». La phrase compte quatre propositions.'),
    R('g9-ani-405', 4, T, 'Dans « Dès que le soigneur arrive, les otaries applaudissent avec leurs nageoires », quelle sorte de proposition est [les otaries applaudissent avec leurs nageoires] ?', PRI, sauf(PRI, FP), 'La subordonnée « Dès que le soigneur arrive » est placée en tête. L\'autre proposition tient seule : c\'est la principale.'),
    R('g9-ani-406', 4, T, 'Dans « Les chevreuils restent au bois, car la plaine est ventée », quelle sorte de proposition est [la plaine est ventée] ?', COO, sauf(COO, FP), 'Malgré la virgule, c\'est « car » qui relie les deux propositions. « Car » est une conjonction de coordination : coordonnée.'),
    R('g9-ani-407', 4, T, 'Combien de propositions compte cette phrase : [Les flamants roses qui vivent au bord du lac se tiennent sur une patte.]', 'deux', sauf('deux', NB), 'Deux verbes conjugués : « vivent » et « tiennent ». La relative « qui vivent au bord du lac » est une proposition.'),
    R('g9-ani-408', 4, T, 'Dans « Je pense que le lapin a faim », quelle sorte de proposition est [que le lapin a faim] ?', SUB, sauf(SUB, FP), 'Il n\'y a pas de virgule, mais « que » introduit cette proposition, qui complète « Je pense ». C\'est une subordonnée.'),
    R('g9-ani-409', 4, T, 'Combien de propositions compte cette phrase : [Regarder les cigognes voler est un vrai plaisir.]', 'une', sauf('une', NB), '« Regarder » et « voler » sont des infinitifs : ils ne comptent pas. Le seul verbe conjugué est « est » : une proposition.'),
    R('g9-ani-410', 4, T, 'Quelle phrase ne contient qu\'[une seule proposition] ?', 'La loutre aime plonger et nager.', ['La loutre plonge et elle nage.', 'La loutre plonge quand elle a chaud.', 'La loutre qui plonge est joueuse.'], '« Plonger » et « nager » sont des infinitifs ; seul « aime » est conjugué. Les autres phrases ont deux verbes conjugués.')
  ]);

  LettresBank.add('gram-10', [
    // Palier 1 : qui, que, où, l'antécédent juste avant le pronom relatif
    L('g10-ani-101', 1, T, 'Dans « Le poney qui galope dans le pré est très joueur », quel est l\'antécédent du pronom relatif [qui] ?', 'poney', ['pré', 'galope', 'joueur'], 'Le nom juste avant « qui » est « poney ». C\'est le poney qui galope : « qui » reprend « poney », son antécédent.'),
    L('g10-ani-102', 1, T, 'Quel est le pronom relatif dans cette phrase : [La chèvre que tu caresses adore le foin.]', 'que', ['la', 'tu', 'le'], '« Que » reprend le nom « chèvre » et ouvre la proposition « que tu caresses ». C\'est le pronom relatif.'),
    L('g10-ani-103', 1, T, 'Dans « J\'aime le chaton que mon voisin a adopté », quel est l\'antécédent du pronom relatif [que] ?', 'chaton', ['voisin', 'adopté', 'aime'], 'Juste avant « que », il y a le nom « chaton ». Mon voisin a adopté le chaton : « chaton » est l\'antécédent.'),
    L('g10-ani-104', 1, T, 'Quelle est la proposition relative dans cette phrase : [Les abeilles qui butinent fabriquent du miel.]', 'qui butinent', ['les abeilles', 'fabriquent du miel', 'du miel'], 'La relative commence par le pronom relatif « qui » : « qui butinent ». Elle précise de quelles abeilles on parle.'),
    L('g10-ani-105', 1, T, 'Dans « Le perroquet qui parle amuse les enfants », quel est l\'antécédent du pronom relatif [qui] ?', 'perroquet', ['enfants', 'parle', 'amuse'], 'C\'est le perroquet qui parle. Le nom « perroquet » est juste avant « qui » : c\'est son antécédent.'),
    L('g10-ani-106', 1, T, 'Quel est le pronom relatif dans cette phrase : [Voici la cabane où vivent les lapins.]', 'où', ['voici', 'la', 'les'], '« Où » reprend le nom « cabane » et ouvre la relative « où vivent les lapins ». C\'est le pronom relatif.'),
    L('g10-ani-107', 1, T, 'Quelle est la proposition relative dans cette phrase : [Le cheval que ma sœur monte est tout gris.]', 'que ma sœur monte', ['le cheval', 'est tout gris', 'ma sœur'], 'La relative commence par « que » et a son verbe, « monte » : « que ma sœur monte ». Elle précise le nom « cheval ».'),
    L('g10-ani-108', 1, T, 'Dans « La ferme où vit mon oncle élève des vaches », quel est l\'antécédent du pronom relatif [où] ?', 'ferme', ['oncle', 'vaches', 'vit'], 'Le nom juste avant « où » est « ferme ». Mon oncle vit dans la ferme : « ferme » est l\'antécédent.'),
    L('g10-ani-109', 1, T, 'Que reste-t-il si on supprime la relative [qui nage dans la mare] dans « Le canard qui nage dans la mare a des plumes vertes » ?', 'Le canard a des plumes vertes.', ['Le canard nage dans la mare.', 'La mare a des plumes vertes.', 'Le canard qui a des plumes vertes.'], 'On enlève toute la relative, de « qui » à « mare ». Il reste « Le canard a des plumes vertes », une phrase correcte.'),
    L('g10-ani-110', 1, T, 'Dans « Les fourmis qui travaillent ensemble portent de lourdes charges », quel est l\'antécédent du pronom relatif [qui] ?', 'fourmis', ['charges', 'travaillent', 'ensemble'], 'Ce sont les fourmis qui travaillent ensemble. Le nom « fourmis » est juste avant « qui » : c\'est l\'antécédent.'),

    // Palier 2 : dont, où pour le temps, la relative en fin de phrase, ce que précise la relative
    L('g10-ani-201', 2, T, 'Dans « Voici le nid dont je t\'ai parlé », quel est l\'antécédent du pronom relatif [dont] ?', 'nid', ['voici', 'parlé', 'ai'], 'Je t\'ai parlé du nid : « dont » reprend « nid », le nom placé juste avant lui. C\'est l\'antécédent.'),
    L('g10-ani-202', 2, T, 'Quel est le pronom relatif dans cette phrase : [Le vétérinaire dont tu parles soigne les chevaux.]', 'dont', ['le', 'tu', 'les'], '« Dont » reprend « vétérinaire » et ouvre la relative « dont tu parles » : tu parles du vétérinaire. C\'est le relatif.'),
    L('g10-ani-203', 2, T, 'Quelle est la proposition relative dans cette phrase : [Nous avons visité le zoo où naissent des bébés girafes.]', 'où naissent des bébés girafes', ['nous avons visité le zoo', 'le zoo', 'des bébés girafes'], 'La relative commence par « où » et va jusqu\'au bout : « où naissent des bébés girafes ». Elle précise le nom « zoo ».'),
    L('g10-ani-204', 2, T, 'Dans « Mon grand-père a une ruche que les abeilles remplissent de miel », quel est l\'antécédent du pronom relatif [que] ?', 'ruche', ['abeilles', 'miel', 'grand-père'], 'Les abeilles remplissent la ruche : « que » reprend « ruche », le nom juste avant lui. C\'est l\'antécédent.'),
    L('g10-ani-205', 2, T, 'Dans « Le jour où le poulain est né, toute la ferme était en fête », quel est l\'antécédent du pronom relatif [où] ?', 'jour', ['poulain', 'ferme', 'fête'], '« Où » peut reprendre un moment. Le poulain est né ce jour-là : « où » reprend « jour », son antécédent.'),
    L('g10-ani-206', 2, T, 'Que reste-t-il si on supprime la relative [que nous regardons] dans « La girafe que nous regardons mange des feuilles » ?', 'La girafe mange des feuilles.', ['Nous regardons la girafe.', 'Nous regardons des feuilles.', 'La girafe que mange des feuilles.'], 'On enlève toute la relative, avec « que » : il reste « La girafe mange des feuilles ». La phrase est toujours correcte.'),
    L('g10-ani-207', 2, T, 'Dans « Le lapin qui a de longues oreilles s\'appelle Pompon », quel mot la relative [qui a de longues oreilles] précise-t-elle ?', 'lapin', ['oreilles', 'appelle', 'longues'], 'Comme un adjectif, la relative précise son antécédent : on parle du lapin qui a de longues oreilles. Elle précise « lapin ».'),
    L('g10-ani-208', 2, T, 'Dans « Mes parents ont adopté un chien qui adore courir », quel est l\'antécédent du pronom relatif [qui] ?', 'chien', ['parents', 'courir', 'adore'], 'C\'est le chien qui adore courir, pas les parents. « Chien » est juste avant « qui » : c\'est son antécédent.'),
    L('g10-ani-209', 2, T, 'Quelle est la proposition relative dans cette phrase : [Le hérisson que nous avons trouvé dort dans une caisse.]', 'que nous avons trouvé', ['le hérisson', 'dort dans une caisse', 'dans une caisse'], 'La relative commence par « que » et a son verbe, « avons trouvé » : « que nous avons trouvé ». Elle précise « hérisson ».'),
    L('g10-ani-210', 2, T, 'Combien de propositions relatives compte cette phrase : [Le chien qui garde le troupeau obéit au berger que tout le village connaît.]', 'deux', ['une', 'trois', 'quatre'], 'Deux pronoms relatifs, deux relatives : « qui garde le troupeau » précise « chien », « que tout le village connaît », « berger ».'),

    // Palier 3 : l'antécédent n'est pas le sujet, choisir la bonne phrase, supprimer sans abîmer
    L('g10-ani-301', 3, T, 'Dans « Le soigneur nourrit les pandas qui dorment dans l\'arbre », quel est l\'antécédent du pronom relatif [qui] ?', 'pandas', ['soigneur', 'arbre', 'dorment'], 'Ce sont les pandas qui dorment dans l\'arbre, pas le soigneur. « Pandas » est juste avant « qui » : c\'est l\'antécédent.'),
    L('g10-ani-302', 3, T, 'Quelle est la proposition relative dans cette phrase : [Ma sœur observe longuement les hérons qui se reposent au bord de l\'étang.]', 'qui se reposent au bord de l\'étang', ['ma sœur observe longuement les hérons', 'au bord de l\'étang', 'les hérons'], 'La relative commence par « qui » et va jusqu\'à « étang ». « Au bord de l\'étang » seul n\'a pas de pronom relatif.'),
    L('g10-ani-303', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'Voici le terrier où dort le blaireau.', ['Le blaireau dort dans son terrier.', 'Le blaireau dort quand il fait jour.', 'Je sais que le blaireau dort.'], '« Où » reprend le nom « terrier » : c\'est un pronom relatif. Dans « Je sais que », aucun nom n\'est placé avant « que ».'),
    L('g10-ani-304', 3, T, 'Dans « Le zèbre dont les rayures sont noires boit à la rivière », quel est l\'antécédent du pronom relatif [dont] ?', 'zèbre', ['rayures', 'rivière', 'boit'], 'On parle des rayures du zèbre : « dont » reprend « zèbre », le nom placé juste avant lui. C\'est l\'antécédent.'),
    L('g10-ani-305', 3, T, 'Quel groupe peut-on supprimer sans abîmer la phrase : [Le poulain que la jument surveille gambade joyeusement.]', 'que la jument surveille', ['le poulain', 'gambade joyeusement', 'la jument'], 'Sans la relative, on garde « Le poulain gambade joyeusement ». Sans « la jument », il resterait « que surveille » : faux.'),
    L('g10-ani-306', 3, T, 'Dans « Le nid des cigognes qui domine le village est immense », quel est l\'antécédent du pronom relatif [qui] ?', 'nid', ['cigognes', 'village', 'domine'], '« Domine » est au singulier : il ne va pas avec « cigognes ». C\'est le nid qui domine le village : l\'antécédent est « nid ».'),
    L('g10-ani-307', 3, T, 'Quel est le pronom relatif dans cette phrase : [Le refuge dont s\'occupe ma cousine accueille des chats.]', 'dont', ['le', 'ma', 'des'], 'Ma cousine s\'occupe du refuge : « dont » reprend « refuge » et ouvre la relative. C\'est le pronom relatif.'),
    L('g10-ani-308', 3, T, 'Quelle est la proposition relative dans cette phrase : [Les loups gris dont nous suivons les traces vivent en meute dans la montagne.]', 'dont nous suivons les traces', ['les loups gris', 'vivent en meute dans la montagne', 'en meute'], 'La relative commence par « dont » et a son verbe, « suivons » : « dont nous suivons les traces ». Elle précise « loups ».'),
    L('g10-ani-309', 3, T, 'Combien de propositions relatives compte cette phrase : [La ferme que nous visitons a des moutons qui bêlent et des poules qui caquettent.]', 'trois', ['une', 'deux', 'quatre'], 'Trois relatives : « que nous visitons », « qui bêlent » et « qui caquettent ». Chacune commence par un pronom relatif.'),
    L('g10-ani-310', 3, T, 'Dans « Je me souviens de l\'été où les dauphins ont suivi notre bateau », quel est l\'antécédent du pronom relatif [où] ?', 'été', ['dauphins', 'bateau', 'suivi'], '« Où » reprend ici un moment : les dauphins ont suivi notre bateau cet été-là. « Bateau » est après « où » : l\'antécédent est « été ».'),

    // Palier 4 : pièges, « que » conjonction, sujet inversé dans la relative, « où » qui n'est pas relatif
    L('g10-ani-401', 4, T, 'Dans « Le soigneur sait que les pandas aiment le bambou », quelle est la nature du mot [que] ?', CSUB, sauf(CSUB, FQ), 'Aucun nom n\'est placé juste avant « que » : il ne reprend rien. Il complète « sait » : c\'est une conjonction de subordination.'),
    L('g10-ani-402', 4, T, 'Dans « Le bambou que mangent les pandas pousse vite », quelle est la nature du mot [que] ?', PREL, sauf(PREL, FQ), 'Ici, « que » reprend le nom « bambou » : les pandas mangent le bambou. Il a un antécédent : c\'est un pronom relatif.'),
    L('g10-ani-403', 4, T, 'Dans quelle phrase le mot « que » est-il un [pronom relatif] ?', 'Le foin que mange le cheval sent bon.', ['Je pense que le cheval a faim.', 'Il faut que le cheval se repose.', 'Le fermier dit que le foin sent bon.'], 'Dans « Le foin que mange le cheval », « que » reprend « foin ». Ailleurs, il suit un verbe et ne reprend aucun nom.'),
    L('g10-ani-404', 4, T, 'Dans « Les graines que picorent les poules sont dorées », quel est l\'antécédent du pronom relatif [que] ?', 'graines', ['poules', 'picorent', 'dorées'], 'Les poules picorent les graines : « que » reprend « graines ». « Poules » est le sujet de « picorent », placé après le verbe.'),
    L('g10-ani-405', 4, T, 'Dans « Nous suivons le sentier qui mène à la cabane des castors », quel est l\'antécédent du pronom relatif [qui] ?', 'sentier', ['cabane', 'castors', 'mène'], 'C\'est le sentier qui mène à la cabane. « Cabane » et « castors » sont après « qui » : l\'antécédent est « sentier ».'),
    L('g10-ani-406', 4, T, 'Dans quelle phrase le mot « où » introduit-il une [proposition relative] ?', 'La prairie où broutent les vaches est fleurie.', ['Où broutent les vaches ?', 'Je me demande où broutent les vaches.', 'Les vaches broutent dans la prairie fleurie.'], 'Seul le « où » de la bonne phrase reprend un nom, « prairie ». Ailleurs, il pose une question, ou il n\'y a pas de « où ».'),
    L('g10-ani-407', 4, T, 'Que reste-t-il si on supprime la relative [dont les bois sont immenses] dans « Le cerf dont les bois sont immenses traverse la clairière » ?', 'Le cerf traverse la clairière.', ['Les bois sont immenses.', 'Le cerf dont traverse la clairière.', 'Le cerf traverse les bois.'], 'On enlève toute la relative, de « dont » à « immenses ». Il reste « Le cerf traverse la clairière », une phrase correcte.'),
    L('g10-ani-408', 4, T, 'Dans « Je donne une carotte au lapin qui attend », quel est l\'antécédent du pronom relatif [qui] ?', 'lapin', ['carotte', 'attend', 'donne'], 'C\'est le lapin qui attend, pas la carotte. Le nom juste avant « qui » est « lapin » : c\'est son antécédent.'),
    L('g10-ani-409', 4, T, 'Dans « Le berger veut que son chien rassemble les moutons », quelle est la nature du mot [que] ?', CSUB, sauf(CSUB, FQ), '« Que » suit le verbe « veut » et ne reprend aucun nom : il n\'a pas d\'antécédent. C\'est une conjonction de subordination.'),
    L('g10-ani-410', 4, T, 'Quelle est la proposition relative dans cette phrase : [Le hamster que mon frère a reçu court dans sa roue.]', 'que mon frère a reçu', ['le hamster', 'court dans sa roue', 'dans sa roue'], 'La relative commence par « que » et finit avec son verbe, « a reçu ». « Court » est le verbe de la principale.')
  ]);

  LettresBank.add('gram-11', [
    // Palier 1 : un mot de chaque sorte, dans des phrases simples
    V('g11-ani-101', 1, T, 'Dans « Le lièvre de La Fontaine court très vite », quelle est la nature du mot [vite] ?', ADV, sauf(ADV, F11), '« Vite » ne change jamais et précise le verbe « court » : il court comment ? vite. C\'est un adverbe.'),
    V('g11-ani-102', 1, T, 'Dans « Mowgli grandit dans la jungle avec les loups », quelle est la nature du mot [dans] ?', PREP, sauf(PREP, F11), '« Dans » introduit le groupe « la jungle » : il grandit dans la jungle. Un mot invariable qui introduit un groupe est une préposition.'),
    V('g11-ani-103', 1, T, 'Dans « Le chat est petit mais il saute très haut », quelle est la nature du mot [mais] ?', CCO, sauf(CCO, F11), '« Mais » relie deux propositions. Il fait partie de la liste mais, ou, et, or, ni, car : c\'est une conjonction de coordination.'),
    V('g11-ani-104', 1, T, 'Dans « Le chien remue la queue quand son maître rentre », quelle est la nature du mot [quand] ?', CSUB, sauf(CSUB, F11), '« Quand » introduit la proposition « quand son maître rentre », qui dépend de la principale : conjonction de subordination.'),
    V('g11-ani-105', 1, T, 'Dans « Les dauphins jouent souvent près des bateaux », quelle est la nature du mot [souvent] ?', ADV, sauf(ADV, F11), '« Souvent » ne change jamais et précise le verbe « jouent » : ils jouent quand ? souvent. C\'est un adverbe.'),
    V('g11-ani-106', 1, T, 'Dans « La poule se promène avec ses poussins », quelle est la nature du mot [avec] ?', PREP, sauf(PREP, F11), '« Avec » introduit le groupe « ses poussins » : avec qui se promène-t-elle ? Il introduit un groupe : c\'est une préposition.'),
    V('g11-ani-107', 1, T, 'Dans « Les ours dorment l\'hiver car il fait froid », quelle est la nature du mot [car] ?', CCO, sauf(CCO, F11), '« Car » relie deux propositions et donne la raison. Il fait partie de la liste mais, ou, et, or, ni, car : c\'est une conjonction de coordination.'),
    V('g11-ani-108', 1, T, 'Dans « La biche boit et son faon la regarde », quelle est la nature du mot [et] ?', CCO, sauf(CCO, F11), '« Et » relie deux propositions de même rang, « La biche boit » et « son faon la regarde » : conjonction de coordination.'),
    V('g11-ani-109', 1, T, 'Dans « Le crapaud se cache sous une grosse pierre », quelle est la nature du mot [sous] ?', PREP, sauf(PREP, F11), '« Sous » introduit le groupe « une grosse pierre » : il se cache où ? sous une grosse pierre. C\'est une préposition.'),
    V('g11-ani-110', 1, T, 'Dans « Si tu es calme, l\'écureuil viendra près de toi », quelle est la nature du mot [Si] ?', CSUB, sauf(CSUB, F11), '« Si » introduit la proposition « Si tu es calme », qui dépend de la principale. C\'est une conjonction de subordination.'),

    // Palier 2 : trouver le mot d'une nature donnée, les mots en deux parties
    V('g11-ani-201', 2, T, 'Dans « Le koala mange lentement les feuilles d\'eucalyptus », quel mot est un [adverbe] ?', 'lentement', ['mange', 'feuilles', 'les'], '« Lentement » ne change jamais et dit comment mange le koala. « Mange » est un verbe, « feuilles » un nom.'),
    V('g11-ani-202', 2, T, 'Dans « Le vétérinaire soigne le chat de ma voisine », quel mot est une [préposition] ?', 'de', ['le', 'soigne', 'ma'], '« De » introduit le groupe « ma voisine » : le chat de ma voisine. « Le » et « ma » sont des déterminants.'),
    V('g11-ani-203', 2, T, 'Dans « Les flamants dorment pendant que le soleil se couche », quelle est la nature de [pendant que] ?', CSUB, sauf(CSUB, F11), '« Pendant que » introduit une proposition avec son verbe, « se couche ». C\'est une conjonction de subordination en deux mots.'),
    V('g11-ani-204', 2, T, 'Dans « Le chiot jappe parce que la balle a roulé loin », quelle est la nature de [parce que] ?', CSUB, sauf(CSUB, F11), '« Parce que » introduit la proposition qui dit pourquoi le chiot jappe. C\'est une conjonction de subordination.'),
    V('g11-ani-205', 2, T, 'Dans « Le zoo ouvre ses portes à neuf heures », quelle est la nature du mot [à] ?', PREP, sauf(PREP, F11), '« À » introduit le groupe « neuf heures » : il ouvre quand ? à neuf heures. Il introduit un groupe : préposition.'),
    V('g11-ani-206', 2, T, 'Dans « Le perroquet de mon oncle est vraiment bavard », quelle est la nature du mot [vraiment] ?', ADV, sauf(ADV, F11), '« Vraiment » ne change jamais et précise l\'adjectif « bavard » : bavard à quel point ? vraiment. C\'est un adverbe.'),
    V('g11-ani-207', 2, T, 'Dans « Tu peux caresser le lapin ou le cochon d\'Inde », quelle est la nature du mot [ou] ?', CCO, sauf(CCO, F11), '« Ou », sans accent, relie « le lapin » et « le cochon d\'Inde » : on peut dire « ou bien ». C\'est une conjonction de coordination.'),
    V('g11-ani-208', 2, T, 'Dans « Lorsque le berger siffle, le chien accourt », quelle est la nature du mot [Lorsque] ?', CSUB, sauf(CSUB, F11), '« Lorsque » introduit la proposition « Lorsque le berger siffle », qui dit quand le chien accourt : conjonction de subordination.'),
    V('g11-ani-209', 2, T, 'Dans « Les fourmis travaillent sans s\'arrêter », quelle est la nature du mot [sans] ?', PREP, sauf(PREP, F11), '« Sans » introduit le groupe « s\'arrêter », un infinitif, pas une proposition avec un verbe conjugué : c\'est une préposition.'),
    V('g11-ani-210', 2, T, 'Dans « Le paon est beau, mais il crie fort », quel mot est une [conjonction de coordination] ?', 'mais', ['fort', 'beau', 'il'], '« Mais » relie les deux propositions. « Fort » est un adverbe, « beau » un adjectif et « il » un pronom.'),

    // Palier 3 : comme, puisque, que conjonction, locutions, adverbes de temps et de lieu
    V('g11-ani-301', 3, T, 'Dans « Les éléphants marchent ensemble vers le point d\'eau », quel mot est une [préposition] ?', 'vers', ['ensemble', 'marchent', 'le'], '« Vers » introduit le groupe « le point d\'eau ». « Ensemble » ne change pas non plus, mais il précise le verbe : adverbe.'),
    V('g11-ani-302', 3, T, 'Dans « Comme il fait beau, nous allons voir les chevaux », quelle est la nature du mot [Comme] ?', CSUB, sauf(CSUB, F11), 'Ici, « Comme » introduit la proposition « Comme il fait beau », qui donne la cause : c\'est une conjonction de subordination.'),
    V('g11-ani-303', 3, T, 'Dans « Nous partirons au parc animalier demain », quelle est la nature du mot [demain] ?', ADV, sauf(ADV, F11), '« Demain » ne change jamais, n\'introduit rien et précise le verbe : nous partirons quand ? demain. C\'est un adverbe.'),
    V('g11-ani-304', 3, T, 'Dans « Puisque tu aimes les oiseaux, je t\'offre un nichoir », quelle est la nature du mot [Puisque] ?', CSUB, sauf(CSUB, F11), '« Puisque » introduit la proposition « Puisque tu aimes les oiseaux », qui donne la cause. Conjonction de subordination.'),
    V('g11-ani-305', 3, T, 'Dans « Le paresseux ne court ni ne saute, il se suspend aux branches », quel mot est une [conjonction de coordination] ?', 'ni', ['ne', 'aux', 'il'], '« Ni » relie deux verbes à la forme négative : il est dans la liste mais, ou, et, or, ni, car. « Ne » est un adverbe de négation.'),
    V('g11-ani-306', 3, T, 'Dans « Les grenouilles chantent près de la mare », quelle est la nature de [près de] ?', PREP, sauf(PREP, F11), '« Près de » introduit le groupe « la mare » : elles chantent où ? près de la mare. C\'est une préposition en deux mots.'),
    V('g11-ani-307', 3, T, 'Dans « Le petit singe est assez agile pour grimper », quelle est la nature du mot [assez] ?', ADV, sauf(ADV, F11), '« Assez » ne change jamais et précise l\'adjectif « agile » : agile à quel point ? assez. C\'est un adverbe.'),
    V('g11-ani-308', 3, T, 'Dans « Le chien attend que son maître lance la balle », quelle est la nature du mot [que] ?', CSUB, sauf(CSUB, F11), '« Que » introduit la proposition « que son maître lance la balle », qui complète « attend » : conjonction de subordination.'),
    V('g11-ani-309', 3, T, 'Dans « Le renard se faufile parmi les hautes fougères », quel mot est une [préposition] ?', 'parmi', ['faufile', 'hautes', 'les'], '« Parmi » introduit le groupe « les hautes fougères ». « Hautes » est un adjectif, « les » un déterminant.'),
    V('g11-ani-310', 3, T, 'Dans « Le chaton joue dehors pendant que sa mère dort », quelle est la nature du mot [dehors] ?', ADV, sauf(ADV, F11), '« Dehors » ne change jamais, n\'est suivi d\'aucun groupe et précise « joue » : il joue où ? dehors. C\'est un adverbe.'),

    // Palier 4 : pièges, le même mot préposition ou adverbe, « si » adverbe, « pendant » sans « que »
    V('g11-ani-401', 4, T, 'Dans « Le poulain marche devant sa mère », quelle est la nature du mot [devant] ?', PREP, sauf(PREP, F11), 'Ici, « devant » est suivi du groupe « sa mère » : il l\'introduit. C\'est donc une préposition.'),
    V('g11-ani-402', 4, T, 'Dans « Le poulain marche devant, sa mère le suit », quelle est la nature du mot [devant] ?', ADV, sauf(ADV, F11), 'Ici, « devant » n\'est suivi d\'aucun groupe : il précise seulement le verbe « marche ». C\'est un adverbe.'),
    V('g11-ani-403', 4, T, 'Dans « Nous avons nourri les chèvres avant le goûter », quelle est la nature du mot [avant] ?', PREP, sauf(PREP, F11), '« Avant » est suivi du groupe « le goûter » : il l\'introduit. Ici, c\'est une préposition.'),
    V('g11-ani-404', 4, T, 'Dans « Les chevaux mangent d\'abord, nous les brosserons après », quelle est la nature du mot [après] ?', ADV, sauf(ADV, F11), '« Après » termine la phrase : il n\'introduit aucun groupe et précise « brosserons ». Ici, c\'est un adverbe.'),
    V('g11-ani-405', 4, T, 'Dans « Ce petit chiot est si gentil avec tout le monde ! », quelle est la nature du mot [si] ?', ADV, sauf(ADV, F11), 'Ici, « si » veut dire « tellement » et précise l\'adjectif « gentil ». Il n\'introduit pas de proposition : c\'est un adverbe.'),
    V('g11-ani-406', 4, T, 'Dans « Mon chat dort sur le lit et mon chien dort dessous », quelle est la nature du mot [dessous] ?', ADV, sauf(ADV, F11), '« Dessous » n\'est suivi d\'aucun groupe : il précise le verbe « dort ». Avec un groupe, on dirait « sous le lit ».'),
    V('g11-ani-407', 4, T, 'Dans « Nous verrons les marmottes si nous marchons sans bruit », quelle est la nature du mot [si] ?', CSUB, sauf(CSUB, F11), 'Ici, « si » introduit la proposition « si nous marchons sans bruit », avec son verbe : conjonction de subordination.'),
    V('g11-ani-408', 4, T, 'Dans « Le cochon se roule dans la boue depuis ce matin », quelle est la nature du mot [depuis] ?', PREP, sauf(PREP, F11), '« Depuis » parle du temps, mais il introduit le groupe « ce matin » : c\'est une préposition, comme « dans ».'),
    V('g11-ani-409', 4, T, 'Dans « La mésange chante pendant le lever du soleil », quelle est la nature du mot [pendant] ?', PREP, sauf(PREP, F11), 'Sans « que », « pendant » introduit un groupe nominal, « le lever du soleil », et pas une proposition : préposition.'),
    V('g11-ani-410', 4, T, 'Dans « Le chien fidèle accompagne toujours son maître », quel mot est un [adverbe] ?', 'toujours', ['fidèle', 'accompagne', 'son'], '« Toujours » ne change jamais et précise le verbe. « Fidèle » s\'accorde avec « chien » : c\'est un adjectif.')
  ]);

  LettresBank.add('gram-12', [
    // Palier 1 : une question par carte, des phrases simples
    XN('g12-ani-101', 1, T, 'Dans « Le cheval Black Beauty mâchonne du foin frais », quelle est la nature du mot [mâchonne] ?', 'verbe', sauf('verbe', FN), 'On peut le conjuguer : je mâchonne, nous mâchonnons. Il dit ce que fait le cheval : c\'est un verbe.'),
    XS('g12-ani-102', 1, T, 'Dans « Les chevreuils bondissent dans la clairière », quel est le sujet du verbe [bondissent] ?', 'les chevreuils', ['la clairière', 'dans la clairière', 'les arbres'], '« Ce sont les chevreuils qui bondissent. » Le sujet est juste avant le verbe ; « dans la clairière » dit où.'),
    XP('g12-ani-103', 1, T, 'Quel est le type de cette phrase : [Nourris les poissons avant de partir.]', 'impérative', sauf('impérative', FT), 'Le verbe « Nourris » est à l\'impératif : la phrase donne un ordre ou un conseil. Elle est impérative.'),
    XD('g12-ani-104', 1, T, 'Dans « Mon chat aime sa balle, il la garde près de lui », quelle est la nature du mot [la] ?', 'pronom', sauf('pronom', FD), '« La » est collé au verbe « garde » et remplace « sa balle » : il garde sa balle. C\'est un pronom.'),
    XO('g12-ani-105', 1, T, 'Dans « La soigneuse lave le bébé éléphant », quelle est la fonction du groupe [le bébé éléphant] ?', COD, sauf(COD, F5), 'Elle lave qui ? le bébé éléphant, sans petit mot après le verbe. On dit « elle le lave » : c\'est le COD.'),
    XI('g12-ani-106', 1, T, 'Dans « Le fermier pense souvent à ses abeilles », quelle est la fonction du groupe [à ses abeilles] ?', COI, sauf(COI, F6), 'On pense à quelque chose : « à » relie le verbe et le groupe. On dit « il pense à elles » : c\'est un COI.'),
    XC('g12-ani-107', 1, T, 'Dans « Chaque matin, le coq chante sur le toit », quel est le rôle du groupe [Chaque matin] ?', TEMPS, sauf(TEMPS, F7), 'Le coq chante quand ? chaque matin. On peut le supprimer : « Le coq chante sur le toit ». C\'est un CC de temps.'),
    XA('g12-ani-108', 1, T, 'Dans « Après sa longue promenade, le lionceau semble fatigué », quelle est la fonction du mot [fatigué] ?', ATT, sauf(ATT, F8), 'Après le verbe « sembler », le mot dit comment est le sujet : lionceau = fatigué. C\'est un attribut du sujet.'),
    XR('g12-ani-109', 1, T, 'Combien de propositions compte cette phrase : [Le hamster grignote une graine et il court dans sa roue.]', 'deux', sauf('deux', NB), 'Deux verbes conjugués, « grignote » et « court », donc deux propositions, reliées par « et ».'),
    XL('g12-ani-110', 1, T, 'Dans « La jument qui hennit appelle son poulain », quel est l\'antécédent du pronom relatif [qui] ?', 'jument', ['poulain', 'hennit', 'appelle'], 'C\'est la jument qui hennit. Le nom « jument » est juste avant « qui » : c\'est son antécédent.'),

    // Palier 2 : nom tiré d'un verbe, forme négative, CC de manière, subordonnée
    XV('g12-ani-201', 2, T, 'Dans « La chèvre grimpe sur le rocher avec agilité », quelle est la nature du mot [avec] ?', PREP, sauf(PREP, F11), '« Avec » introduit le groupe « agilité » : elle grimpe comment ? avec agilité. C\'est une préposition.'),
    XN('g12-ani-202', 2, T, 'Dans « Le goûter des petits singes est servi », quelle est la nature du mot [goûter] ?', 'nom', sauf('nom', FN), 'Ici, on dit « le goûter » : il y a un déterminant devant. Ce mot est un nom, même s\'il ressemble au verbe « goûter ».'),
    XP('g12-ani-203', 2, T, 'Quelle est la forme de cette phrase : [Le paresseux ne se presse jamais.]', 'négative', ['affirmative', 'interrogative', 'exclamative'], 'Deux petits mots entourent le verbe : « ne… jamais ». La phrase est à la forme négative ; son type est déclaratif.'),
    XS('g12-ani-204', 2, T, 'Dans « Chaque soir, les poules rentrent au poulailler », quel est le sujet du verbe [rentrent] ?', 'les poules', ['chaque soir', 'le poulailler', 'au poulailler'], '« Ce sont les poules qui rentrent. » « Chaque soir » dit quand et « au poulailler » dit où : ce ne sont pas des sujets.'),
    XO('g12-ani-205', 2, T, 'Dans « L\'écureuil cache ses noisettes sous la mousse », quelle est la fonction du groupe [ses noisettes] ?', COD, sauf(COD, F5), 'Il cache quoi ? ses noisettes, directement après le verbe. On dit « il les cache » : c\'est le COD.'),
    XI('g12-ani-206', 2, T, 'Dans « Les élèves écrivent au gardien du parc », quelle est la fonction du groupe [au gardien du parc] ?', COI, sauf(COI, F6), 'On écrit à quelqu\'un : « au » veut dire « à le ». On dit « ils lui écrivent » : c\'est un COI.'),
    XC('g12-ani-207', 2, T, 'Dans « Le chat ronronne doucement sur mes genoux », quel est le rôle du mot [doucement] ?', MANI, sauf(MANI, F7), 'Le chat ronronne comment ? doucement. On peut le supprimer, la phrase tient : c\'est un CC de manière.'),
    XA('g12-ani-208', 2, T, 'Dans « Avec les années, le perroquet est devenu très bavard », quelle est la fonction du groupe [très bavard] ?', ATT, sauf(ATT, F8), 'Après « devenir », le groupe dit comment est le sujet : perroquet = très bavard. C\'est un attribut du sujet.'),
    XR('g12-ani-209', 2, T, 'Dans « Le mouton bêle quand le berger s\'éloigne », quelle sorte de proposition est [quand le berger s\'éloigne] ?', SUB, sauf(SUB, FP), '« Quand » introduit cette proposition, qui dépend de « Le mouton bêle ». Elle ne tient pas seule : c\'est une subordonnée.'),
    XL('g12-ani-210', 2, T, 'Quelle est la proposition relative dans cette phrase : [Le soigneur prépare les fruits que les singes préfèrent.]', 'que les singes préfèrent', ['le soigneur prépare', 'les fruits', 'prépare les fruits'], 'La relative commence par « que », qui reprend « fruits », et finit avec son verbe : « que les singes préfèrent ».'),

    // Palier 3 : leur pronom, sujet inversé, « longtemps » qui n'est pas un COD, lui COI
    XD('g12-ani-301', 3, T, 'Dans « Le soigneur leur apporte des carottes fraîches », quelle est la nature du mot [leur] ?', 'pronom', sauf('pronom', FD), '« Leur » est collé au verbe « apporte » et remplace un nom : il apporte des carottes aux animaux. C\'est un pronom.'),
    XS('g12-ani-302', 3, T, 'Dans « Sur la branche chantent deux rouges-gorges », quel est le sujet du verbe [chantent] ?', 'deux rouges-gorges', ['la branche', 'sur la branche', 'la forêt'], '« Ce sont deux rouges-gorges qui chantent. » Le sujet est après le verbe ; « sur la branche » dit où.'),
    XO('g12-ani-303', 3, T, 'Dans « Après le déjeuner, le vieux lion dort longtemps à l\'ombre », quelle est la fonction du mot [longtemps] ?', CC, sauf(CC, F5), '« Longtemps » répond à « combien de temps ? », pas à « quoi ? ». Ce n\'est pas un COD : c\'est un complément circonstanciel.'),
    XI('g12-ani-304', 3, T, 'Dans « Le poney s\'approche et la monitrice lui parle doucement », quelle est la fonction du mot [lui] ?', COI, sauf(COI, F6), 'On parle à quelqu\'un : « elle lui parle » veut dire « elle parle au poney ». « Lui » est un COI.'),
    XC('g12-ani-305', 3, T, 'Dans « Par prudence, le chevreuil reste près de la forêt », quel est le rôle du groupe [Par prudence] ?', CAUSE, sauf(CAUSE, F7), 'Pourquoi le chevreuil reste-t-il près de la forêt ? par prudence. Ce groupe donne la raison : CC de cause.'),
    XA('g12-ani-306', 3, T, 'Dans « Les flamants roses restent immobiles sur une patte », quelle est la fonction du mot [immobiles] ?', ATT, sauf(ATT, F8), 'Après « rester », le mot dit comment sont les flamants : flamants = immobiles. Il s\'accorde : attribut du sujet.'),
    XP('g12-ani-307', 3, T, 'Cette phrase est à la forme exclamative. Quel est son type : [Comme ce bébé phoque est mignon !]', 'déclarative', sauf('déclarative', FT), 'L\'exclamation est une forme, pas un type : la phrase donne une information (déclarative) en criant l\'émerveillement devant le bébé phoque (forme exclamative).'),
    XR('g12-ani-308', 3, T, 'Combien de propositions compte cette phrase : [Quand le soleil brille, les lézards sortent et ils se chauffent sur les pierres.]', 'trois', sauf('trois', NB), 'Trois verbes conjugués : « brille », « sortent » et « se chauffent ». La phrase compte donc trois propositions.'),
    XL('g12-ani-309', 3, T, 'Dans « La rivière où les castors ont bâti leur barrage est calme », quel est l\'antécédent du pronom relatif [où] ?', 'rivière', ['castors', 'barrage', 'bâti'], 'Les castors ont bâti leur barrage sur la rivière : « où » reprend « rivière », juste avant lui. C\'est l\'antécédent.'),
    XV('g12-ani-310', 3, T, 'Dans « Nous irons au haras après le déjeuner », quelle est la nature du mot [après] ?', PREP, sauf(PREP, F11), 'Ici, « après » est suivi du groupe « le déjeuner » : il l\'introduit. C\'est une préposition.'),

    // Palier 4 : pièges de toute la route
    XS('g12-ani-401', 4, T, 'Dans « Le berger et son chien rassemblent les brebis de la ferme », quel est le sujet du verbe [rassemblent] ?', 'le berger et son chien', ['le berger', 'son chien', 'les brebis de la ferme'], '« Ce sont le berger et son chien qui rassemblent. » Le sujet a deux noms : d\'où le verbe au pluriel. Il faut les deux.'),
    XN('g12-ani-402', 4, T, 'Dans « Les oiseaux volent haut dans le ciel », quelle est la nature du mot [haut] ?', 'adverbe', sauf('adverbe', FN), 'Ici, « haut » ne s\'accorde pas avec « oiseaux » : il précise le verbe « volent ». Il ne change pas : c\'est un adverbe.'),
    XD('g12-ani-403', 4, T, 'Dans « Mes chatons jouent, leur mère les surveille », quelle est la nature du mot [les] ?', 'pronom', sauf('pronom', FD), '« Les » est collé au verbe « surveille » et remplace « mes chatons » : elle surveille les chatons. C\'est un pronom.'),
    XA('g12-ani-404', 4, T, 'Dans « Le petit chiot deviendra un grand chien », quelle est la fonction du groupe [un grand chien] ?', ATT, sauf(ATT, F8), 'Le groupe ressemble à un COD, mais après « devenir », il dit ce qu\'est le sujet : chiot = grand chien. Attribut.'),
    XI('g12-ani-405', 4, T, 'Dans « Mon petit frère rêve souvent d\'un poney blanc », quelle est la fonction du groupe [d\'un poney blanc] ?', COI, sauf(COI, F6), 'On rêve de quelque chose : « de » relie le verbe et le groupe. Il rêve de quoi ? d\'un poney blanc : c\'est un COI.'),
    XC('g12-ani-406', 4, T, 'Dans « Dans une semaine, les œufs de la cane écloront », quel est le rôle du groupe [Dans une semaine] ?', TEMPS, sauf(TEMPS, F7), '« Dans » peut dire le lieu ou le temps. Ici, les œufs écloront quand ? dans une semaine : c\'est un CC de temps.'),
    XR('g12-ani-407', 4, T, 'Combien de propositions compte cette phrase : [Le soigneur aime regarder les loutres plonger dans le bassin.]', 'une', sauf('une', NB), '« Regarder » et « plonger » sont des infinitifs, ils ne comptent pas. Seul « aime » est conjugué : une proposition.'),
    XL('g12-ani-408', 4, T, 'Dans « Le fermier annonce que la vache a eu un veau », quelle est la nature du mot [que] ?', CSUB, sauf(CSUB, FQ), '« Que » suit le verbe « annonce » et ne reprend aucun nom : il n\'a pas d\'antécédent. C\'est une conjonction de subordination.'),
    XV('g12-ani-409', 4, T, 'Dans « Le koala dort beaucoup et bouge fort peu », quelle est la nature du mot [fort] ?', ADV, sauf(ADV, F11), 'Ici, « fort » veut dire « très » et précise l\'adverbe « peu » ; il ne s\'accorde avec rien. Ce n\'est pas l\'adjectif de « un koala fort » : adverbe.'),
    XP('g12-ani-410', 4, T, 'Quel est le type de cette phrase : [Ne touche pas les œufs du nid.]', 'impérative', sauf('impérative', FT), 'Le verbe « touche » est à l\'impératif : la phrase donne un ordre. Elle est impérative, et à la forme négative.')
  ]);
})();
