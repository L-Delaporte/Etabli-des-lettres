/** Thème animaux : phrases des terres 5 à 8 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'animaux';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const K = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, s, ss, c ou ç
    S('u5-ani-101', 1, T, 'Le chat regarde le', 'poi…on', 'poisson', 'rouge tourner dans son bocal.', 'On entend « s » entre deux voyelles : il faut doubler le s. Avec un seul s, on lirait « poison ».', ['poison', 'poiçon', 'poicon']),
    S('u5-ani-102', 1, T, 'Un petit', 'oi…eau', 'oiseau', 'construit son nid dans la haie.', 'On entend « z » entre deux voyelles : un seul s suffit, comme dans « une rose ».', ['oisseau', 'oiceau', 'oizeau']),
    S('u5-ani-103', 1, T, 'Le jeune', 'gar…on', 'garçon', 'donne une carotte au poney.', 'Devant o, le c ferait « k ». Pour garder le son « s », on lui met une cédille : un garçon.', ['garcon', 'garsson', 'garson']),
    S('u5-ani-104', 1, T, 'Un', '…ygne', 'cygne', 'blanc glisse sur le lac du parc.', 'Devant y, le c fait « s ». Cygne est un mot à mémoriser : c\'est l\'exemple de la carte.', ['signe', 'sygne', 'cigne']),
    S('u5-ani-105', 1, T, 'Le palefrenier passe la', 'bro…e', 'brosse', 'sur le dos de Black Beauty.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « broze ».', ['brose', 'broce', 'brosce']),
    S('u5-ani-106', 1, T, 'Une', 'lima…e', 'limace', 'grignote une feuille de laitue.', 'Devant e, le c fait « s » tout seul : une limace, comme une glace. Pas besoin de cédille.', ['limasse', 'limase', 'limaçe']),
    S('u5-ani-107', 1, T, 'Le manchot avance en se dandinant sur la', 'gla…e', 'glace', '.', 'Devant e, le c fait déjà « s » : une glace. La cédille ne sert que devant a, o, u.', ['glasse', 'glase', 'glaçe']),
    S('u5-ani-108', 1, T, 'Le lièvre laisse des', 'tra…es', 'traces', 'dans la neige fraîche.', 'Devant e, le c fait « s » : des traces. Pense au verbe « tracer », qui garde le c.', ['trasses', 'trases', 'traçes']),
    S('u5-ani-109', 1, T, 'Le renard est un animal très', 'ru…é', 'rusé', 'et très malin.', 'On entend « z » entre deux voyelles : un seul s. Pense à « une ruse », qui s\'écrit aussi avec un s.', ['russé', 'rucé', 'ruzé']),
    S('u5-ani-110', 1, T, 'La', '…igale', 'cigale', 'chante tout l\'été dans les pins.', 'Devant i, le c fait « s » : une cigale. C\'est un mot à mémoriser, comme un citron.', ['sigale', 'ssigale', 'çigale']),

    // Palier 2 : saisie, le son s'entend bien
    S('u5-ani-201', 2, T, 'Le petit', 'pou…in', 'poussin', 'jaune suit la poule partout.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « pouzin ».'),
    S('u5-ani-202', 2, T, 'Mon frère', 'care…e', 'caresse', 'doucement les oreilles du lapin.', 'On entend « s » entre deux voyelles : on double le s. Pense à « une caresse », c\'est le même mot.'),
    S('u5-ani-203', 2, T, 'La loutre nage dans l\'eau claire du', 'rui…eau', 'ruisseau', '.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « ruizeau ».'),
    S('u5-ani-204', 2, T, 'Le phoque', 're…oit', 'reçoit', 'un poisson pour son spectacle.', 'Devant o, le c ferait « k ». La cédille garde le son « s » : il reçoit, comme un reçu.'),
    S('u5-ani-205', 2, T, 'Le chien pose son', 'mu…eau', 'museau', 'humide sur mes genoux.', 'On entend « z » entre deux voyelles : un seul s suffit, comme dans « un oiseau ».'),
    S('u5-ani-206', 2, T, 'La laine du petit agneau est très', 'dou…e', 'douce', '.', 'Devant e, le c fait « s » : douce. Pense à « la douceur », qui garde le c.'),
    S('u5-ani-207', 2, T, 'Un énorme', 'bi…on', 'bison', 'broute dans la grande plaine.', 'On entend « z » entre deux voyelles : un seul s. Avec deux s, on lirait « bisson ».'),
    S('u5-ani-208', 2, T, 'L\'', 'our…on', 'ourson', 'grimpe à l\'arbre derrière sa mère.', 'Après une consonne, un seul s suffit pour faire « s » : our-son. C\'est le petit de l\'ours.'),
    S('u5-ani-209', 2, T, 'Un', 'pin…on', 'pinson', 'chante sur la branche du pommier.', 'Le s vient juste après le son « in » : un seul s suffit pour faire « s », comme dans « une danse ».'),
    S('u5-ani-210', 2, T, 'Les hirondelles volent très haut dans le', '…iel', 'ciel', 'bleu.', 'Devant i, le c fait « s » : le ciel. C\'est un mot à mémoriser, comme une cigale.'),

    // Palier 3 : saisie, plusieurs graphies possibles
    S('u5-ani-301', 3, T, 'Le perroquet répète sa', 'le…on', 'leçon', 'devant les enfants ravis.', 'Devant o, le c ferait « k ». Il faut une cédille pour garder le son « s » : une leçon.'),
    S('u5-ani-302', 3, T, 'La loutre', 'gli…e', 'glisse', 'sur la berge boueuse comme sur un toboggan.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « glize ».'),
    S('u5-ani-303', 3, T, 'Avant l\'hiver, les écureuils', 'amon…ellent', 'amoncellent', 'des noisettes dans le creux d\'un vieux chêne.', 'Devant e, le c fait « s » tout seul : ils amoncellent. Pense à « un monceau », de la même famille.'),
    S('u5-ani-304', 3, T, 'Au premier signe de danger, les jeunes gazelles', 'bondi…ent', 'bondissent', 'dans les hautes herbes.', 'On entend « s » entre deux voyelles : il faut deux s, comme dans « elles grandissent ». Avec un seul s, on lirait « bondizent ».'),
    S('u5-ani-305', 3, T, 'L\'éléphant s\'asperge de', 'pou…ière', 'poussière', 'pour protéger sa peau.', 'On entend « s » entre deux voyelles : on double le s. Pense à « pousser », qui en a deux aussi.'),
    S('u5-ani-306', 3, T, 'Le jeune lion s\'approche de la proie avec une grande', 'pruden…e', 'prudence', ', les oreilles couchées.', 'Devant e, le c fait « s » tout seul : la prudence, comme la patience. Pas besoin de cédille.'),
    S('u5-ani-307', 3, T, 'Le renard de la fable rêve d\'un beau', 'rai…in', 'raisin', 'bien mûr.', 'On entend « z » entre deux voyelles : un seul s, comme dans « une maison ».'),
    S('u5-ani-308', 3, T, 'Nous', 'avan…ons', 'avançons', 'à petits pas vers les biches.', 'Devant o, le c ferait « k ». La cédille garde le son « s » d\'avancer : nous avançons.'),
    S('u5-ani-309', 3, T, 'L\'ours polaire est une', 'espè…e', 'espèce', 'menacée par la fonte de la banquise.', 'Devant e, le c fait « s » tout seul : une espèce. Ni double s ni cédille : un c suffit, comme dans « une pièce ».'),
    S('u5-ani-310', 3, T, 'Le chant du', 'ro…ignol', 'rossignol', 'résonne dans la forêt le soir.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « rozignol ».'),

    // Palier 4 : pièges, une lettre de plus et le mot change
    S('u5-ani-401', 4, T, 'Le dromadaire traverse le', 'dé…ert', 'désert', 'sans boire pendant des jours.', 'Piège ! On entend « z » : un seul s. Avec deux s, on écrirait « dessert », un plat sucré.'),
    S('u5-ani-402', 4, T, 'Le chat ronronne sur un', 'cou…in', 'coussin', 'moelleux.', 'Piège ! On entend « s » : il faut deux s. Avec un seul s, on écrirait « cousin », un membre de la famille.'),
    S('u5-ani-403', 4, T, 'Le lynx est un', 'cou…in', 'cousin', 'sauvage du chat de la maison.', 'Piège ! On entend « z » : un seul s. Avec deux s, on écrirait « coussin », celui du canapé.'),
    S('u5-ani-404', 4, T, 'Le pingouin du zoo joue avec un', 'gla…on', 'glaçon', '.', 'Piège ! Glace s\'écrit avec un c, mais devant o, il faut une cédille pour garder le « s ».'),
    S('u5-ani-405', 4, T, 'Nous', 'pla…ons', 'plaçons', 'de la paille fraîche dans la niche.', 'Piège ! Placer s\'écrit avec un c, mais devant o, il faut une cédille : nous plaçons.'),
    S('u5-ani-406', 4, T, 'Après des heures de marche, les explorateurs', 'aper…urent', 'aperçurent', 'enfin le gorille au cœur de la forêt.', 'Piège ! Au passé simple d\'apercevoir, le c arrive devant u et ferait « k ». La cédille garde le son « s » : ils aperçurent.'),
    S('u5-ani-407', 4, T, 'Le papillon se pose sur le cœur d\'un', 'tourne…ol', 'tournesol', 'pour y butiner.', 'Piège ! Le s est entre deux voyelles et fait pourtant « s » avec un seul s : tournesol est formé de « tourne » et de « sol », le soleil.'),
    S('u5-ani-408', 4, T, 'Le loup', 're…emble', 'ressemble', 'beaucoup à un grand chien.', 'Piège ! Après « re », on entend « s » entre deux voyelles : il faut deux s, comme dans « ressortir ».'),
    S('u5-ani-409', 4, T, 'Pendant la canicule, le vieux chat somnole à l\'ombre du', 'para…ol', 'parasol', '.', 'Piège ! Entre deux voyelles, on entend « s » avec un seul s : parasol vient de « para » et de « sol », le soleil. Le mot garde le s de sol.'),
    S('u5-ani-410', 4, T, 'Le chat se lave d\'une drôle de', 'fa…on', 'façon', '.', 'Piège ! Devant o, le c ferait « k », comme dans « faucon ». La cédille garde le son « s ».')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g, ge ou gu
    G('u6-ani-101', 1, T, 'Le', '…épard', 'guépard', 'est l\'animal le plus rapide de la savane.', 'Devant é, le g serait doux comme un j. Pour garder un g dur, on ajoute un u : un guépard.', ['gépard', 'jépard', 'ghépard']),
    G('u6-ani-102', 1, T, 'Un', 'pi…on', 'pigeon', 'roucoule sur le rebord de la fenêtre.', 'Devant o, le g serait dur. Pour qu\'il reste doux, on glisse un e : un pigeon.', ['pigon', 'pijon', 'piguon']),
    G('u6-ani-103', 1, T, 'Le', '…orille', 'gorille', 'se gratte la tête d\'un air rêveur.', 'Devant o, le g est dur tout seul : un gorille. Pas besoin de u.', ['guorille', 'jorille', 'ghorille']),
    G('u6-ani-104', 1, T, 'Le labrador', 'na…e', 'nage', 'jusqu\'au bâton lancé dans l\'eau.', 'On entend « je » : devant e, le g devient doux tout seul. Il nage, comme une plage.', ['naje', 'nague', 'nagge']),
    G('u6-ani-105', 1, T, 'La', '…enon', 'guenon', 'porte son petit sur son dos.', 'Devant e, le g serait doux. Pour entendre un g dur, on ajoute un u : une guenon.', ['genon', 'jenon', 'ghenon']),
    G('u6-ani-106', 1, T, 'La perruche chante dans sa grande', 'ca…e', 'cage', 'dorée.', 'On entend « je » : devant e, le g est doux tout seul. Une cage, comme une page.', ['caje', 'cague', 'cagge']),
    G('u6-ani-107', 1, T, 'Les mésanges picorent les graines de la', 'man…oire', 'mangeoire', '.', 'Devant o, le g serait dur. Pour qu\'il reste doux, on glisse un e : une mangeoire, comme manger.', ['manjoire', 'mangoire', 'manguoire']),
    G('u6-ani-108', 1, T, 'La baleine bleue est un animal', '…éant', 'géant', '.', 'Devant é, le g est doux comme un j : géant. C\'est le son que la carte appelle doux.', ['jéant', 'guéant', 'ghéant']),
    G('u6-ani-109', 1, T, 'Le chien', '…ide', 'guide', 'aide son maître à traverser la rue.', 'Devant i, le g serait doux. Pour garder un g dur, on ajoute un u : un chien guide.', ['gide', 'jide', 'ghide']),
    G('u6-ani-110', 1, T, 'La girafe a une très longue', 'lan…e', 'langue', 'bleue.', 'On entend un g dur devant e : il faut un u, même s\'il ne se prononce pas. Sinon, on lirait « lanje ».', ['lange', 'lanque', 'langge']),

    // Palier 2 : saisie, le son s'entend bien
    G('u6-ani-201', 2, T, 'Le hérisson se promène sur le', '…azon', 'gazon', 'du jardin.', 'Devant a, le g est dur tout seul : le gazon. Pas besoin de u.'),
    G('u6-ani-202', 2, T, 'La souris grignote un morceau de', 'froma…e', 'fromage', '.', 'On entend « je » : devant e, le g est doux tout seul. Du fromage, comme une plage.'),
    G('u6-ani-203', 2, T, 'L\'', 'ai…le', 'aigle', 'plane au-dessus de la montagne.', 'Devant une consonne, le l, le g reste dur : un aigle. Pas besoin de u.'),
    G('u6-ani-204', 2, T, 'Le paon fait la roue et montre son beau', 'pluma…e', 'plumage', '.', 'On entend « je » : devant e, le g est doux tout seul. Le plumage, c\'est l\'ensemble des plumes.'),
    G('u6-ani-205', 2, T, 'Le', 'sin…e', 'singe', 'se balance de branche en branche.', 'On entend « je » : devant e, le g est doux tout seul. Un singe, comme un linge.'),
    G('u6-ani-206', 2, T, 'Ma', '…erbille', 'gerbille', 'court dans sa roue en plastique.', 'Devant e, le g est doux comme un j : une gerbille. C\'est un petit rongeur.'),
    G('u6-ani-207', 2, T, 'Le chat', '…ette', 'guette', 'la pelote de laine qui roule.', 'Devant e, le g serait doux. Pour entendre un g dur, on ajoute un u : il guette.'),
    G('u6-ani-208', 2, T, 'La vache', 'man…e', 'mange', 'de l\'herbe toute la journée.', 'On entend « je » : devant e, le g est doux tout seul. Elle mange, comme dans « manger ».'),
    G('u6-ani-209', 2, T, 'Le', '…oéland', 'goéland', 'crie au-dessus du port de pêche.', 'Devant o, le g est dur tout seul : un goéland. C\'est un grand oiseau de mer.'),
    G('u6-ani-210', 2, T, 'Après sa course, le chien est', 'fati…é', 'fatigué', '.', 'Devant é, le g serait doux. Pour garder un g dur, on ajoute un u : fatigué, comme « la fatigue ».'),

    // Palier 3 : saisie, ge devant a et o, gu devant e et i
    G('u6-ani-301', 3, T, 'Le canard', 'na…ait', 'nageait', 'tranquillement près de la rive.', 'Devant a, le g serait dur. Pour garder le son doux de nager, on glisse un e : il nageait.'),
    G('u6-ani-302', 3, T, 'Nous', 'parta…ons', 'partageons', 'le foin entre les deux ânes.', 'Devant o, le g serait dur. On glisse un e pour garder le son doux de partager : nous partageons.'),
    G('u6-ani-303', 3, T, 'La grenouille fait un', 'plon…on', 'plongeon', 'dans l\'eau de la mare.', 'Devant o, le g serait dur. On glisse un e pour garder le son doux, comme dans « plonger ».'),
    G('u6-ani-304', 3, T, 'La vache mâchouille une', 'mar…erite', 'marguerite', 'blanche.', 'Devant e, le g serait doux. On entend un g dur : il faut un u, une marguerite.'),
    G('u6-ani-305', 3, T, 'Les moutons rentrent à la', 'ber…erie', 'bergerie', 'avant la nuit.', 'Devant e, le g est doux tout seul : la bergerie. Pense au « berger », qui s\'écrit pareil.'),
    G('u6-ani-306', 3, T, 'Chaque matin, les dauphins du large', 'navi…ent', 'naviguent', 'en petits groupes le long des côtes.', 'Devant e, le g serait doux. On entend un g dur : il faut un u, comme dans l\'infinitif « naviguer ».'),
    G('u6-ani-307', 3, T, 'Après la tempête, les mouettes', 'volti…aient', 'voltigeaient', 'au-dessus des vagues écumantes.', 'Devant a, le g serait dur. On glisse un e pour garder le son doux de voltiger : elles voltigeaient.'),
    G('u6-ani-308', 3, T, 'Perché dans son arbre, le koala', 'di…ère', 'digère', 'lentement les feuilles d\'eucalyptus.', 'Devant è, le g est doux tout seul : il digère, comme la digestion. Pas de u, sinon on lirait « diguère ».'),
    G('u6-ani-309', 3, T, 'Le fourmilier est un grand', 'man…eur', 'mangeur', 'de fourmis.', 'Devant eu, le g reste doux grâce au e : un mangeur, comme manger.'),
    G('u6-ani-310', 3, T, 'Au zoo, nous achetons les billets au', '…ichet', 'guichet', 'de l\'entrée.', 'Devant i, le g serait doux. Pour entendre un g dur, on ajoute un u : le guichet.'),

    // Palier 4 : pièges, le u muet et le e muet
    G('u6-ani-401', 4, T, 'Avec son bec de canard, l\'ornithorynque reste un animal', 'intri…ant', 'intrigant', 'pour les scientifiques.', 'Piège ! L\'adjectif s\'écrit sans u : intrigant. Devant a, le g est dur tout seul. Seule la forme verbale garde le u : « en intriguant ».'),
    G('u6-ani-402', 4, T, 'Le chien de berger', 'diri…ait', 'dirigeait', 'le troupeau vers le pré.', 'Piège ! Devant a, le g serait dur. On glisse un e pour garder le son doux de diriger.'),
    G('u6-ani-403', 4, T, 'Ne', 'bou…ons', 'bougeons', 'plus : le cerf nous regarde.', 'Piège ! Devant o, le g serait dur. On glisse un e pour garder le son doux de bouger : nous bougeons.'),
    G('u6-ani-404', 4, T, 'Le faon se repose sous les', 'fou…ères', 'fougères', 'de la forêt.', 'Piège ! Devant è, le g est doux tout seul : des fougères. Pas de u, sinon on lirait « fouguères ».'),
    G('u6-ani-405', 4, T, 'À l\'automne, le', '…ai', 'geai', 'des chênes cache des glands pour l\'hiver.', 'Piège ! On entend « jé », mais l\'oiseau s\'écrit g, e, a, i : le e muet garde le g doux devant a. Sans lui, on lirait « gai ».'),
    G('u6-ani-406', 4, T, 'Le poisson rouge agite ses', 'na…oires', 'nageoires', 'orange.', 'Piège ! Devant o, le g serait dur. On glisse un e muet pour garder le son doux de nager.'),
    G('u6-ani-407', 4, T, 'Les pigeons dorment au chaud dans le', 'pi…onnier', 'pigeonnier', '.', 'Piège ! Devant o, le g serait dur. On garde le e muet de pigeon pour que le g reste doux.'),
    G('u6-ani-408', 4, T, 'Immobile sur sa branche, le caméléon se confond avec les feuilles : nous le', 'distin…ons', 'distinguons', 'à peine.', 'Piège ! Ici, pas de e à glisser : le g doit rester dur. Le verbe distinguer garde son u, même devant o : nous distinguons.'),
    G('u6-ani-409', 4, T, 'Le chiot', 'man…a', 'mangea', 'toute sa pâtée en une minute.', 'Piège ! Devant a, le g serait dur. On glisse un e pour garder le son doux de manger : il mangea.'),
    G('u6-ani-410', 4, T, 'Le chaton,', 'intri…é', 'intrigué', ', renifle la carapace de la tortue.', 'Piège ! Devant é, le g serait doux. Pour garder le g dur, on ajoute un u, comme dans « une intrigue ».')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, h, ph, th, y ou ch
    K('u7-ani-101', 1, T, 'Le', 'dau…in', 'dauphin', 'saute hors de l\'eau en sifflant.', 'Le son « f » s\'écrit ici ph, une lettre savante venue du grec. Dauphin est un mot à mémoriser.', ['daufin', 'dauffin', 'dauphain']),
    K('u7-ani-102', 1, T, 'Le', '…oque', 'phoque', 'se repose sur un rocher au soleil.', 'Le son « f » s\'écrit ph dans ce mot savant. Retiens-le avec « dauphin », un autre animal marin.', ['foque', 'ffoque', 'fhoque']),
    K('u7-ani-103', 1, T, 'Winnie l\'ourson rend visite à son ami le', '…ibou', 'hibou', '.', 'On ne l\'entend pas, mais hibou commence par un h. Ce h empêche la liaison : on dit « les hiboux » sans « z ».', ['ibou', 'hybou', 'hibout']),
    K('u7-ani-104', 1, T, 'Les grenouilles de la mare chantent comme un', 'or…estre', 'orchestre', '.', 'Dans ce mot savant, le son « k » s\'écrit ch. La carte le cite : un orchestre, une chorale.', ['orquestre', 'orkestre', 'orcestre']),
    K('u7-ani-105', 1, T, 'Le', 'p…on', 'python', 's\'enroule autour d\'une grosse branche.', 'Deux lettres savantes : y pour « i » et th pour « t ». Python est un mot à mémoriser.', ['piton', 'pyton', 'pithon']),
    K('u7-ani-106', 1, T, 'Mon', '…amster', 'hamster', 'remplit ses joues de graines.', 'Hamster commence par un h qu\'on n\'entend pas. Ce h empêche la liaison : on dit « les hamsters » sans « z ».', ['amster', 'ahmster', 'hammster']),
    K('u7-ani-107', 1, T, 'Au printemps, les oiseaux forment une vraie', '…orale', 'chorale', '.', 'Dans ce mot savant, le son « k » s\'écrit ch : une chorale, comme un orchestre.', ['corale', 'korale', 'quorale']),
    K('u7-ani-108', 1, T, 'Une', 'h…ène', 'hyène', 'rit très fort dans la savane.', 'Le son « i » s\'écrit ici y, et le mot commence par un h qu\'on n\'entend pas. Hyène est un mot à mémoriser.', ['hiène', 'hienne', 'hyenne']),
    K('u7-ani-109', 1, T, 'Je prends une', '…oto', 'photo', 'du renard qui dort.', 'Le son « f » s\'écrit ph dans ce mot savant. Pense à « photographe », de la même famille.', ['foto', 'fotto', 'phauto']),
    K('u7-ani-110', 1, T, 'Le', 'r…inocéros', 'rhinocéros', 'se roule dans la boue pour se rafraîchir.', 'Ce mot savant cache un h muet après le r : rh. Rhinocéros est un mot à mémoriser.', ['rinocéros', 'rrinocéros', 'rhynocéros']),

    // Palier 2 : saisie, le h muet et les lettres savantes courantes
    K('u7-ani-201', 2, T, 'Le lapin grignote l\'', '…erbe', 'herbe', 'fraîche du pré.', 'Herbe commence par un h muet : on fait l\'élision, l\'herbe. Pense à « herbivore », de la même famille.'),
    K('u7-ani-202', 2, T, 'L\'ours dort presque tout l\'', '…iver', 'hiver', 'dans sa tanière.', 'Hiver commence par un h qu\'on n\'entend pas. Pense à « hiverner » et « hibernation ».'),
    K('u7-ani-203', 2, T, 'Le coq chante à la même', '…eure', 'heure', 'chaque matin.', 'Heure commence par un h muet, c\'est l\'exemple de la carte : l\'heure, comme une horloge.'),
    K('u7-ani-204', 2, T, 'La vétérinaire prend la température avec un', '…ermomètre', 'thermomètre', '.', 'Le son « t » s\'écrit th dans ce mot savant. Pense à « thermique », qui parle aussi de chaleur.'),
    K('u7-ani-205', 2, T, 'La taupe', '…abite', 'habite', 'dans une galerie sous la terre.', 'Habiter commence par un h muet. Pense à « une habitation » ou « un habitant ».'),
    K('u7-ani-206', 2, T, 'La grenouille aime les endroits', '…umides', 'humides', '.', 'Humide commence par un h muet. Pense à « l\'humidité », de la même famille.'),
    K('u7-ani-207', 2, T, 'Le', '…otographe', 'photographe', 'attend le passage des cerfs depuis l\'aube.', 'Le son « f » s\'écrit ph, deux fois même : photographe. Pense à « photo ».'),
    K('u7-ani-208', 2, T, 'Le', 'l…nx', 'lynx', 'a de petits pinceaux de poils sur les oreilles.', 'Le son « i » s\'écrit ici y, une lettre savante. Lynx est un mot à mémoriser, comme « cygne ».'),
    K('u7-ani-209', 2, T, 'Le', '…éron', 'héron', 'attend sans bouger au bord de l\'étang.', 'Héron commence par un h qu\'on n\'entend pas, mais il empêche la liaison : les hérons, sans « z ».'),
    K('u7-ani-210', 2, T, 'Le', '…asme', 'phasme', 'ressemble à une petite brindille.', 'Le son « f » s\'écrit ph dans ce mot savant. Phasme est un mot à mémoriser, comme « phoque ».'),

    // Palier 3 : saisie, mots savants moins fréquents
    K('u7-ani-301', 3, T, 'La chenille se transforme en', '…rysalide', 'chrysalide', '.', 'Le son « k » s\'écrit ch dans ce mot savant, c\'est l\'exemple de la carte : une chrysalide.'),
    K('u7-ani-302', 3, T, 'Le', 'mammou…', 'mammouth', 'vivait il y a très longtemps.', 'On entend « t » à la fin, mais ce mot savant l\'écrit th, avec un h muet. Mammouth est un mot à mémoriser.'),
    K('u7-ani-303', 3, T, 'Les six pattes de l\'insecte sont attachées au', '…orax', 'thorax', '.', 'Le son « t » s\'écrit th dans ce mot savant. Thorax est un mot à mémoriser, comme « thermomètre ».'),
    K('u7-ani-304', 3, T, 'La soigneuse prend un pansement dans la', '…armacie', 'pharmacie', 'du zoo.', 'Le son « f » s\'écrit ph : pharmacie. Pense à « pharmacien », c\'est l\'exemple de la carte.'),
    K('u7-ani-305', 3, T, 'Le cœur du colibri bat à un', 'r…thme', 'rythme', 'très rapide.', 'Le son « i » s\'écrit y dans ce mot savant. Pense à « rythmique », c\'est l\'exemple de la carte.'),
    K('u7-ani-306', 3, T, 'Le soigneur a une', 'mé…ode', 'méthode', 'douce pour calmer le poulain.', 'Le son « t » s\'écrit th dans ce mot savant. Méthode est un mot à mémoriser.'),
    K('u7-ani-307', 3, T, 'Les fourmis creusent un vrai', 'lab…rinthe', 'labyrinthe', 'sous la terre.', 'Le son « i » s\'écrit y, une lettre savante : lab-y-rinthe. Le mot finit aussi par th. Il est à mémoriser.'),
    K('u7-ani-308', 3, T, 'Chez l\'', '…ippocampe', 'hippocampe', ', c\'est le papa qui porte les œufs.', 'Hippocampe commence par un h muet, venu du grec « hippos », le cheval, comme dans « hippodrome ».'),
    K('u7-ani-309', 3, T, 'Dans la grotte, le cri de la chouette fait un', 'é…o', 'écho', '.', 'Le son « k » s\'écrit ch dans ce mot savant. Écho est un mot à mémoriser, comme « orchestre ».'),
    K('u7-ani-310', 3, T, 'Ce gros chien noir est très', 's…mpathique', 'sympathique', 'avec tout le monde.', 'Le son « in » s\'écrit ym, avec un y savant. Plus loin, le « t » s\'écrit th : sympathique.'),

    // Palier 4 : pièges, une lettre savante cachée
    K('u7-ani-401', 4, T, 'Le', '…on', 'thon', 'nage très vite dans la mer.', 'Piège ! On entend « ton », mais le poisson s\'écrit avec th. Ton, sans h, c\'est autre chose.'),
    K('u7-ani-402', 4, T, 'On aperçoit la', 'sil…ouette', 'silhouette', 'd\'un cerf dans la brume.', 'Piège ! Un h muet se cache au milieu du mot, après le l : sil-houette. C\'est un mot à mémoriser.'),
    K('u7-ani-403', 4, T, 'Le', '…acochère', 'phacochère', 'creuse le sol avec son groin.', 'Piège ! Le son « f » s\'écrit ph, mais le ch se dit « ch » ici, comme dans « chocolat ».'),
    K('u7-ani-404', 4, T, 'Le castor a une', 'te…nique', 'technique', 'étonnante pour bâtir son barrage.', 'Piège ! Le son « k » s\'écrit ch au milieu de ce mot savant : technique.'),
    K('u7-ani-405', 4, T, 'Le guépard est un vrai', 'a…lète', 'athlète', 'de la savane.', 'Piège ! On entend « t », mais ce mot savant l\'écrit th. Pense à « athlétisme ».'),
    K('u7-ani-406', 4, T, 'L\'ours brun se régale de', 'm…rtilles', 'myrtilles', 'sauvages.', 'Piège ! Le son « i » s\'écrit y dans ce mot. Myrtille est un mot à mémoriser.'),
    K('u7-ani-407', 4, T, 'Le papillon se pose sur une', 'or…idée', 'orchidée', 'rose.', 'Piège ! Le son « k » s\'écrit ch, comme dans « orchestre » : une orchidée.'),
    K('u7-ani-408', 4, T, 'Des faucons font leur nid en haut de la', 'ca…édrale', 'cathédrale', '.', 'Piège ! On entend « t », mais ce mot savant l\'écrit th : une cathédrale. C\'est un mot à mémoriser.'),
    K('u7-ani-409', 4, T, 'Les abeilles butinent les petites fleurs du', 't…m', 'thym', '.', 'Piège ! Ce petit mot cache deux lettres savantes : th pour « t » et ym pour « in ».'),
    K('u7-ani-410', 4, T, 'Le vétérinaire se lave les mains : l\'', '…ygiène', 'hygiène', 'compte beaucoup.', 'Piège ! Le mot commence par un h muet, puis le son « i » s\'écrit y : hygiène.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion, -ssion ou -sion
    N('u8-ani-101', 1, T, 'La', 'protec…ion', 'protection', 'des animaux sauvages est l\'affaire de tous.', 'Pense à « protecteur », de la même famille : on y entend le t. On écrit donc protection.', ['protecsion', 'protecssion', 'proteccion']),
    N('u8-ani-102', 1, T, 'Mowgli écoute avec', 'atten…ion', 'attention', 'les leçons de Baloo.', 'Pense à « attentif », de la même famille : on y entend le t. On écrit donc attention.', ['attension', 'attenssion', 'attencion']),
    N('u8-ani-103', 1, T, 'Le soigneur nous donne la', 'permi…ion', 'permission', 'de nourrir les chèvres.', 'Le verbe est « permettre ». Avec les verbes en -mettre, on écrit -ssion : la permission.', ['permition', 'permision', 'permicion']),
    N('u8-ani-104', 1, T, 'Nous regardons une', 'émi…ion', 'émission', 'sur les ours polaires.', 'Le verbe est « émettre ». Avec les verbes en -mettre, on écrit -ssion : une émission.', ['émition', 'émision', 'émicion']),
    N('u8-ani-105', 1, T, 'Ce soir, on voit des lions à la', 'télévi…ion', 'télévision', '.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans l\'exemple de la carte.', ['télévition', 'télévission', 'télévizion']),
    N('u8-ani-106', 1, T, 'Le vétérinaire prend une bonne', 'déci…ion', 'décision', 'pour le poulain.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « décider ».', ['décition', 'décission', 'décizion']),
    N('u8-ani-107', 1, T, 'Le hibou est un champion de l\'', 'observa…ion', 'observation', '.', 'Pense à « observateur », de la même famille : on y entend le t. On écrit donc observation.', ['observassion', 'observasion', 'observacion']),
    N('u8-ani-108', 1, T, 'La', 'migra…ion', 'migration', 'des oies sauvages commence à l\'automne.', 'Pense à « migrateur », de la même famille : on y entend le t. On écrit donc migration.', ['migrassion', 'migrasion', 'migracion']),
    N('u8-ani-109', 1, T, 'Notre classe part en', 'excur…ion', 'excursion', 'dans une ferme pédagogique.', 'Après un r, on trouve aussi -sion : une excursion. C\'est l\'exemple de la carte, à mémoriser.', ['excurtion', 'excurssion', 'excurcion']),
    N('u8-ani-110', 1, T, 'Les chevaux, c\'est sa grande', 'pa…ion', 'passion', '.', 'Passion fait partie des noms courants en -ssion de la carte : on les retient par cœur.', ['pation', 'pasion', 'pacion']),

    // Palier 2 : saisie, le verbe de la famille aide
    N('u8-ani-201', 2, T, 'Ce petit chat noir attend son', 'adop…ion', 'adoption', 'au refuge.', 'Pense au verbe « adopter » : on y voit le t. On écrit donc adoption, comme dans la carte.'),
    N('u8-ani-202', 2, T, 'La baleine retient sa', 'respira…ion', 'respiration', 'sous l\'eau.', '-tion est la fin la plus fréquente, et le t s\'y prononce « s ». Pense à « respiratoire ».'),
    N('u8-ani-203', 2, T, 'Mon chien adore la', 'nata…ion', 'natation', 'dans le lac.', 'Natation est l\'exemple de la carte : -tion est la fin la plus fréquente.'),
    N('u8-ani-204', 2, T, 'L\'', 'alimenta…ion', 'alimentation', 'du panda, c\'est surtout du bambou.', 'Pense à « alimentaire », de la même famille : on y entend le t. On écrit donc alimentation.'),
    N('u8-ani-205', 2, T, 'Léa a une', 'collec…ion', 'collection', 'de plumes d\'oiseaux.', 'Pense à « collectionner » et à « collecter » : on y voit le t. On écrit donc collection.'),
    N('u8-ani-206', 2, T, 'Le chiot va chez le vétérinaire pour sa', 'vaccina…ion', 'vaccination', '.', '-tion est la fin la plus fréquente, et le t s\'y prononce « s ». Pense à « vacciner ».'),
    N('u8-ani-207', 2, T, 'La', 'popula…ion', 'population', 'de cigognes augmente dans la région.', '-tion est la fin la plus fréquente : la population. Le t s\'y prononce « s ».'),
    N('u8-ani-208', 2, T, 'Les enfants regardent le paon avec', 'admira…ion', 'admiration', '.', 'Pense à « admirateur », de la même famille : on y entend le t. On écrit donc admiration.'),
    N('u8-ani-209', 2, T, 'La', 'mi…ion', 'mission', 'du chien de berger est de garder le troupeau.', 'Mission est un nom courant en -ssion, comme passion : on le retient par cœur, avec ses deux s.'),
    N('u8-ani-210', 2, T, 'L\'aigle a une', 'vi…ion', 'vision', 'excellente, même de très haut.', 'On entend « zion » : c\'est -sion avec un seul s. Pense à « visible » ou « visuel ».'),

    // Palier 3 : saisie, les trois fins
    N('u8-ani-301', 3, T, 'L\'', 'extinc…ion', 'extinction', 'menace aujourd\'hui de nombreuses espèces de grenouilles.', 'Après le son « k », on écrit -tion, comme dans « une action » : une extinction.'),
    N('u8-ani-302', 3, T, 'Les rayures du zèbre créent une', 'illu…ion', 'illusion', 'qui trompe les mouches.', 'On entend « zion » : c\'est -sion avec un seul s, comme une décision.'),
    N('u8-ani-303', 3, T, 'Les perruches ont une longue', 'discu…ion', 'discussion', 'sur leur perchoir.', 'Discussion fait partie des noms courants en -ssion de la carte : on les retient par cœur.'),
    N('u8-ani-304', 3, T, 'Le grand cerf fait une forte', 'impre…ion', 'impression', 'aux visiteurs.', 'Impression fait partie des noms courants en -ssion de la carte : on la retient par cœur.'),
    N('u8-ani-305', 3, T, 'Chez les orques, la', 'transmi…ion', 'transmission', 'des techniques de chasse passe des mères aux petits.', 'Le verbe est « transmettre ». Avec les verbes en -mettre, on écrit -ssion : la transmission.'),
    N('u8-ani-306', 3, T, 'Sur la côte bretonne, l\'', 'éro…ion', 'érosion', 'des falaises menace les nids des macareux.', 'On entend « zion » : c\'est -sion avec un seul s, comme une décision. Pense au verbe « éroder ».'),
    N('u8-ani-307', 3, T, 'Le perroquet fait une', 'imita…ion', 'imitation', 'parfaite de la sonnette.', 'Pense à « imitateur », de la même famille : on y entend le t. On écrit donc imitation.'),
    N('u8-ani-308', 3, T, 'Le martin-pêcheur plonge avec une grande', 'préci…ion', 'précision', '.', 'On entend « zion » : c\'est -sion avec un seul s. Pense à « précis » et « préciser ».'),
    N('u8-ani-309', 3, T, 'Soigneur au zoo, c\'est une belle', 'profe…ion', 'profession', '.', 'Profession se retient avec ses deux s : pense à « professeur », qui en a deux aussi.'),
    N('u8-ani-310', 3, T, 'La marmotte passe l\'hiver en', 'hiberna…ion', 'hibernation', '.', '-tion est la fin la plus fréquente, et le t s\'y prononce « s ». Pense à « hiberner ».'),

    // Palier 4 : pièges, les noms à retenir
    N('u8-ani-401', 4, T, 'Le zoo est une belle', 'occa…ion', 'occasion', 'de voir des girafes.', 'Piège ! On entend « zion » : c\'est -sion avec un seul s. Deux s feraient le son « s ».'),
    N('u8-ani-402', 4, T, 'La vétérinaire signe l\'', 'admi…ion', 'admission', 'du jeune hérisson au centre de soins.', 'Piège ! Le verbe est « admettre ». Avec les verbes en -mettre, on écrit -ssion.'),
    N('u8-ani-403', 4, T, 'Pendant que le premier chaton fait', 'diver…ion', 'diversion', ', le second s\'empare de la pelote.', 'Piège ! Après un r, on trouve ici -sion : faire diversion. Pense à « divers » et « diversité », qui gardent le s.'),
    N('u8-ani-404', 4, T, 'Chaque soir, l\'éléphanteau réclame sa', 'por…ion', 'portion', 'de lait à la soigneuse.', 'Piège ! Après un r, on pourrait attendre -sion comme dans « excursion », mais portion s\'écrit -tion, la fin la plus fréquente. Il faut le retenir.'),
    N('u8-ani-405', 4, T, 'Pour observer les blaireaux sans les effrayer, il faut une grande', 'discré…ion', 'discrétion', '.', 'Piège ! On entend « s », mais pense à l\'adjectif « discret », qui finit par un t : on écrit donc discrétion.'),
    N('u8-ani-406', 4, T, 'Fais la', 'descrip…ion', 'description', 'de ton animal préféré.', 'Piège ! Le verbe « décrire » n\'a pas de t, mais on dit « descriptif » : description.'),
    N('u8-ani-407', 4, T, 'Ce vieux chien a une', 'expre…ion', 'expression', 'très douce.', 'Piège ! Expression se retient avec deux s, comme « impression », un nom courant de la carte.'),
    N('u8-ani-408', 4, T, 'Le lièvre et le lapin se ressemblent : évite la', 'confu…ion', 'confusion', '.', 'Piège ! On entend « zion » : c\'est -sion avec un seul s, comme une décision.'),
    N('u8-ani-409', 4, T, 'Pendant les vacances, notre chien part en', 'pen…ion', 'pension', '.', 'Piège ! Après le n, un seul s suffit pour faire « s », comme dans « une danse ». Pension est un mot à mémoriser.'),
    N('u8-ani-410', 4, T, 'La soigneuse regarde le faon blessé avec beaucoup de', 'compa…ion', 'compassion', '.', 'Piège ! Le verbe « compatir » a un t, mais le nom s\'écrit avec deux s : la compassion, comme la passion.')
  ]);
})();
