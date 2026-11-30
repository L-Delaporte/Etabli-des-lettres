/** Thème aventure : phrases des terres 5 à 8 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'aventure';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const H = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, le son « s » ou « z » est bien net
    S('u5-ave-101', 1, T, 'L\'aiguille de la', 'bou…ole', 'boussole', 'tremble puis montre le nord.', 'Entre ou et o, on entend « s » : il faut deux s. Avec un seul s, on lirait « bouzole ».', ['bousole', 'boucole', 'bouçole']),
    S('u5-ave-102', 1, T, 'Les cousins partent à la', 'cha…e', 'chasse', 'au trésor dans le jardin du chalet.', 'Entre a et e, on entend « s » : on double le s. Avec un seul s, on lirait « chaze ».', ['chase', 'chace', 'chaçe']),
    S('u5-ave-103', 1, T, 'Sur la vieille carte, une', 'ro…e', 'rose', 'des vents indique les quatre directions.', 'Entre deux voyelles, un seul s chante « z » : une rose. Avec deux s, on entendrait « s ».', ['rosse', 'roce', 'roze']),
    S('u5-ave-104', 1, T, 'Au bord du lac, Inès accroche un ver à son', 'hame…on', 'hameçon', '.', 'Devant le o, le c ferait « k » : « hamecon » se lirait « hamekon ». La cédille lui garde le son « s ».', ['hamecon', 'hamesson', 'hameson']),
    S('u5-ave-105', 1, T, 'Les', 'ra…ines', 'racines', 'des grands arbres de la jungle sortent du sol.', 'Devant le i, le c chante déjà « s » : une racine. Pas besoin de cédille, ni de deux s.', ['rassines', 'rasines', 'raçines']),
    S('u5-ave-106', 1, T, 'Pas à pas, les explorateurs', 'avan…ent', 'avancent', 'dans la forêt humide.', 'Devant le e, le c fait « s » sans cédille : ils avancent. Pense au verbe « avancer », écrit avec un c.', ['avansent', 'avançent', 'avanssent']),
    S('u5-ave-107', 1, T, 'Mon', 'cou…in', 'cousin', 'lit la carte au trésor à voix haute.', 'Entre ou et i, un seul s chante « z » : mon cousin. Avec deux s, on lirait « coussin », un autre mot.', ['coussin', 'coucin', 'couzin']),
    S('u5-ave-108', 1, T, 'Les radeaux', 'gli…ent', 'glissent', 'doucement sur la rivière.', 'Entre i et e, on entend « s » : il faut deux s. Pense à « glisser ». Un seul s ferait « glizent ».', ['glisent', 'glicent', 'gliçent']),
    S('u5-ave-109', 1, T, 'Tout le monde est prêt : nous', 'commen…ons', 'commençons', 'la grande traversée !', 'Devant le o, le c ferait « k ». La cédille garde le son « s » de commencer : nous commençons.', ['commencons', 'commenssons', 'commensons']),
    S('u5-ave-110', 1, T, 'Dans le coffre, Noé trouve une', 'piè…e', 'pièce', 'd\'or toute brillante.', 'Devant le e, le c chante déjà « s » : une pièce. La cédille ne sert que devant a, o et u.', ['pièsse', 'pièse', 'pièçe']),

    // Palier 2 : saisie, mots courants
    S('u5-ave-201', 2, T, 'Un', 'pa…age', 'passage', 'secret s\'ouvre derrière la cascade.', 'Entre a et a, il faut deux s pour entendre « s » : pa-ssage. Avec un seul s, on lirait « pazage ».'),
    S('u5-ave-202', 2, T, 'Dans la jungle, on avance avec', 'pruden…e', 'prudence', 'sur le pont de lianes.', 'Devant le e, le c chante « s » : la prudence. Les noms en -ence s\'écrivent souvent avec c, comme la patience.'),
    S('u5-ave-203', 2, T, 'Une', 'balan…oire', 'balançoire', 'de lianes pend sous le grand arbre.', 'Devant le o, le c ferait « k ». La cédille garde le son « s » du verbe balancer : une balançoire.'),
    S('u5-ave-204', 2, T, 'Léo boucle sa', 'vali…e', 'valise', 'la veille du départ pour le Pérou.', 'Entre deux voyelles, un seul s chante « z » : une valise. Avec deux s, on lirait « valisse ».'),
    S('u5-ave-205', 2, T, 'La', 'cui…ine', 'cuisine', 'du campement sent bon la soupe aux légumes.', 'Entre ui et i, un seul s chante « z » : la cuisine. Avec deux s, on entendrait « s ».'),
    S('u5-ave-206', 2, T, 'Les explorateurs traversent la', 'brou…e', 'brousse', 'en jeep, sous un soleil doré.', 'Entre ou et e, il faut deux s pour entendre « s » : la brousse. Un seul s ferait « brouze ».'),
    S('u5-ave-207', 2, T, 'Au bord du lac, Inès observe un', 'poi…on', 'poisson', 'aux écailles orange.', 'On entend « s » entre oi et o : il faut ss. Avec un seul s, on lirait « poison », un tout autre mot.'),
    S('u5-ave-208', 2, T, 'Un', 'pare…eux', 'paresseux', 'dort tranquillement, accroché à une branche.', 'Entre e et eu, on entend « s » : on double le s. Pense à « la paresse », qui a aussi deux s.'),
    S('u5-ave-209', 2, T, 'Une', 'écrevi…e', 'écrevisse', 'se cache sous un caillou du torrent.', 'Entre i et e, il faut deux s pour entendre « s » : une écrevisse. Un seul s ferait « écrevize ».'),
    S('u5-ave-210', 2, T, 'Notre guide', 'tra…e', 'trace', 'le chemin sur la carte avec un crayon.', 'Devant le e, le c chante « s » : il trace. Pense à « une trace », qui s\'écrit aussi avec un c.'),

    // Palier 3 : saisie, mots un peu plus longs
    S('u5-ave-301', 3, T, 'Un perroquet', 'oi…eau', 'oiseau', 'de toutes les couleurs se pose sur le hamac.', 'Entre oi et eau, un seul s chante « z » : un oiseau. Avec deux s, on entendrait « s ».'),
    S('u5-ave-302', 3, T, 'Avant de partir, nous comptons nos', 'provi…ions', 'provisions', 'de riz et de fruits secs.', 'Entre deux voyelles, un seul s chante « z » : pro-vi-sion. Avec deux s, on entendrait « s ».'),
    S('u5-ave-303', 3, T, 'La carte du pirate est un objet', 'pré…ieux', 'précieux', 'pour toute l\'équipe.', 'Devant le i, le c fait « s » sans cédille : précieux. Au féminin aussi, on garde le c : précieuse.'),
    S('u5-ave-304', 3, T, 'Chaque soir, le campement', 're…oit', 'reçoit', 'la visite d\'un renard curieux.', 'Devant le o, le c ferait « k ». La cédille garde le son « s » du verbe recevoir : il reçoit.'),
    S('u5-ave-305', 3, T, 'Les enfants', 'rama…ent', 'ramassent', 'du bois sec pour le feu de camp.', 'Entre a et e, on entend « s » : il faut deux s. Pense au verbe « ramasser ».'),
    S('u5-ave-306', 3, T, 'Avant la nuit, nous', 'pla…ons', 'plaçons', 'les sacs à dos sous la tente.', 'Devant le o, le c ferait « k ». La cédille garde le son « s » du verbe placer : nous plaçons.'),
    S('u5-ave-307', 3, T, 'Les alpinistes', 'traver…ent', 'traversent', 'le glacier, encordés les uns aux autres.', 'Après une consonne (ici r), un seul s suffit pour faire « s » : ils traversent. On ne double pas le s.'),
    S('u5-ave-308', 3, T, 'Au fond de la grotte, une', 'cai…e', 'caisse', 'en bois contient de vieilles cartes.', 'Entre ai et e, on entend « s » : il faut deux s. Avec un seul s, on lirait « caize ».'),
    S('u5-ave-309', 3, T, 'Sur le radeau, chacun', 'pou…e', 'pousse', 'avec une longue perche.', 'Entre ou et e, on entend « s » : on double le s. Un seul s ferait « pouze ».'),
    S('u5-ave-310', 3, T, 'La', 'gla…ière', 'glacière', 'garde l\'eau bien fraîche pendant la randonnée.', 'Devant le i, le c chante « s » sans cédille. Pense à « la glace », de la même famille, écrite avec un c.'),

    // Palier 4 : pièges (désert / dessert, base / basse, cousin / coussin, un seul s après une consonne)
    S('u5-ave-401', 4, T, 'Au campement, une banane grillée sert de', 'de…ert', 'dessert', '.', 'Piège ! Le dessert se mange : on entend « s », donc ss. Avec un seul s, ce serait le désert de sable.'),
    S('u5-ave-402', 4, T, 'Dans le hamac, Zoé glisse un', 'cou…in', 'coussin', 'sous sa tête.', 'Piège ! On entend « s », donc ss : un coussin. Avec un seul s, ce serait un cousin, de la famille.'),
    S('u5-ave-403', 4, T, 'Grâce à une', 'ru…e', 'ruse', 'astucieuse, Tom ouvre le vieux coffre.', 'Piège ! Ici, on entend « z » : une ruse, avec un seul s entre deux voyelles. Deux s donneraient « russe ».'),
    S('u5-ave-404', 4, T, 'En été, la rivière est', 'ba…e', 'basse', ': on la traverse à pied.', 'Piège ! On entend « s » : une rivière basse, avec ss. Avec un seul s, on lirait « base », un autre mot.'),
    S('u5-ave-405', 4, T, 'Le chien de l\'équipe s\'', 'élan…a', 'élança', 'vers la rivière en jappant de joie.', 'Piège ! Devant le a, le c ferait « k ». Il faut la cédille pour garder le son « s » d\'élancer : il s\'élança.'),
    S('u5-ave-406', 4, T, 'Les sommets enneigés', 'dépa…ent', 'dépassent', 'les nuages.', 'Piège ! Entre a et e, on entend « s » : il faut deux s, comme dans « passer » et « dépasser ».'),
    S('u5-ave-407', 4, T, 'Avec un', 'pin…eau', 'pinceau', ', Lina dégage un vieux vase de la terre.', 'Piège ! Devant le e, le c chante « s » : un pinceau. Pense au verbe « pincer », qui s\'écrit aussi avec un c.'),
    S('u5-ave-408', 4, T, 'Les marins', 'hi…ent', 'hissent', 'la voile avant de quitter l\'île.', 'Piège ! Entre i et e, on entend « s » : il faut deux s. Avec un seul s, on lirait « hizent ».'),
    S('u5-ave-409', 4, T, 'Le riz aux légumes du guide est', 'déli…ieux', 'délicieux', '.', 'Piège ! Devant le i, le c chante déjà « s » : délicieux. Pas de cédille ici, elle ne va que devant a, o, u.'),
    S('u5-ave-410', 4, T, 'Une', 'mou…e', 'mousse', 'bien verte couvre les pierres de la grotte.', 'Piège ! On entend « s » entre ou et e : il faut deux s. Un seul s ferait « mouze ».')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g dur ou g doux selon la lettre qui suit
    G('u6-ave-101', 1, T, 'Notre', 'g…ide', 'guide', 'connaît tous les sentiers de la montagne.', 'Devant le i, le g serait doux comme un j. Pour garder le g dur, on ajoute un u : un guide.', ['gide', 'gyde', 'ghide']),
    G('u6-ave-102', 1, T, 'Au sommet, Hugo épluche une', 'oran…e', 'orange', 'bien juteuse.', 'Devant le e, le g est doux comme un j : une orange. Pas besoin de u, il rendrait le g dur.', ['oranje', 'orangue', 'oranhe']),
    G('u6-ave-103', 1, T, 'Chaque explorateur porte son', 'baga…e', 'bagage', 'sur le dos.', 'Devant le e, le g devient doux comme un j : un bagage. Le premier g, devant a, reste dur.', ['bagaje', 'bagague', 'bagagge']),
    G('u6-ave-104', 1, T, 'Un', 'pi…on', 'pigeon', 'voyageur apporte un message au campement.', 'Devant le o, le g serait dur. Pour garder le son doux « j », on glisse un e : un pigeon.', ['pigon', 'pijon', 'piguon']),
    G('u6-ave-105', 1, T, 'Une grosse', 'va…e', 'vague', 'soulève le radeau puis le repose doucement.', 'Devant le e, le g serait doux. Le u garde le g dur, même s\'il ne s\'entend pas : une vague.', ['vage', 'vagge', 'vaje']),
    G('u6-ave-106', 1, T, 'Un', '…orille', 'gorille', 'mange des feuilles au milieu de la jungle.', 'Devant le o, le g est dur tout seul : un gorille. Pas besoin d\'ajouter un u.', ['guorille', 'jorille', 'ghorille']),
    G('u6-ave-107', 1, T, 'Après la marche, nous', 'na…ons', 'nageons', 'dans le lac de montagne.', 'Devant le o, le g serait dur. On glisse un e pour garder le son « j » de nager : nous nageons.', ['nagons', 'naguons', 'najons']),
    G('u6-ave-108', 1, T, 'Le guide parle la', 'lan…e', 'langue', 'des habitants du village.', 'Devant le e, le g serait doux. Il faut un u pour garder le g dur : la langue.', ['lange', 'lanje', 'langge']),
    G('u6-ave-109', 1, T, 'Chacun remplit sa', '…ourde', 'gourde', 'à la source fraîche.', 'Devant le o, le g est dur tout seul : une gourde. On n\'ajoute ni u ni e.', ['guourde', 'jourde', 'ghourde']),
    G('u6-ave-110', 1, T, 'Les enfants du', 'villa…e', 'village', 'accueillent l\'équipe avec des chansons.', 'Devant le e, le g est doux comme un j : un village. Un u rendrait le g dur ici.', ['villaje', 'villague', 'villagge']),

    // Palier 2 : saisie, mots courants
    G('u6-ave-201', 2, T, 'Le petit singe croque une', 'fi…e', 'figue', 'bien mûre.', 'Devant le e, le g serait doux. Le u garde le g dur, même s\'il ne s\'entend pas : une figue.'),
    G('u6-ave-202', 2, T, 'Le radeau accoste sur une', 'pla…e', 'plage', 'de sable blanc.', 'Devant le e, le g est doux comme un j : une plage. Pas de u ici, il rendrait le g dur.'),
    G('u6-ave-203', 2, T, 'Un', 'nua…e', 'nuage', 'cache un instant le sommet du volcan.', 'Devant le e, le g chante « j » : un nuage. On n\'ajoute pas de u.'),
    G('u6-ave-204', 2, T, 'Avant de dormir, nous', 'ran…ons', 'rangeons', 'les cordes dans la tente.', 'Devant le o, le g serait dur. On glisse un e pour garder le son « j » de ranger : nous rangeons.'),
    G('u6-ave-205', 2, T, 'Sur la branche, un toucan', 'man…ait', 'mangeait', 'des baies rouges.', 'Devant le a, le g serait dur. Le e garde le son « j » du verbe manger : il mangeait.'),
    G('u6-ave-206', 2, T, 'Un arbre', '…éant', 'géant', 'abrite tout le campement sous ses branches.', 'Devant le é, le g est doux comme un j : géant. Pas besoin de j ni de u.'),
    G('u6-ave-207', 2, T, 'Dans le coffre brille une', 'ba…e', 'bague', 'ornée d\'une pierre verte.', 'Devant le e, le g serait doux. Sans le u, on lirait « baje » : il faut écrire une bague.'),
    G('u6-ave-208', 2, T, 'Dans la savane, un', '…épard', 'guépard', 'court à toute vitesse dans les hautes herbes.', 'Devant le é, le g serait doux. Pour garder le g dur, on ajoute un u : un guépard.'),
    G('u6-ave-209', 2, T, 'Les', 'voya…eurs', 'voyageurs', 'montent à bord de la pirogue.', 'Devant le e, le g chante « j » : les voyageurs. Pense à « voyage », qui s\'écrit aussi avec ge.'),
    G('u6-ave-210', 2, T, 'Au pique-nique, nous goûtons un', 'froma…e', 'fromage', 'de montagne.', 'Devant le e, le g est doux comme un j : un fromage. On n\'ajoute pas de u.'),

    // Palier 3 : saisie, verbes et mots plus longs
    G('u6-ave-301', 3, T, 'Ce soir, nous', 'parta…ons', 'partageons', 'le gâteau autour du feu de camp.', 'Devant le o, le g serait dur. On glisse un e pour garder le son « j » de partager : nous partageons.'),
    G('u6-ave-302', 3, T, 'Lou fait un', 'plon…on', 'plongeon', 'dans l\'eau claire du lagon.', 'Devant le o, le g serait dur. Le e garde le son « j » : un plongeon, comme le verbe plonger.'),
    G('u6-ave-303', 3, T, 'Pour éviter les rochers, il faut bien', 'navi…er', 'naviguer', '.', 'Devant le e, le g serait doux. Il faut un u pour garder le g dur : naviguer. Dans navigation, devant le a, le u n\'est pas utile.'),
    G('u6-ave-304', 3, T, 'Le sentier', 'lon…ait', 'longeait', 'la rivière jusqu\'au village.', 'Devant le a, le g serait dur. On glisse un e pour garder le son « j » de longer : il longeait.'),
    G('u6-ave-305', 3, T, 'Avec une', 'ba…ette', 'baguette', 'de bambou, Tom dessine la carte dans le sable.', 'Devant le e, le g serait doux. Le u garde le g dur, même s\'il ne s\'entend pas : une baguette.'),
    G('u6-ave-306', 3, T, 'Le poisson remue sa', 'na…oire', 'nageoire', 'dans l\'eau du torrent.', 'Devant le o, le g serait dur. Le e garde le son « j » de nager : une nageoire.'),
    G('u6-ave-307', 3, T, 'Au printemps, chaque', 'bour…on', 'bourgeon', 's\'ouvre sur les arbres de la vallée.', 'Devant le o, le g serait dur. On glisse un e pour entendre « j » : un bourgeon.'),
    G('u6-ave-308', 3, T, 'La capitaine', 'diri…ait', 'dirigeait', 'le radeau entre les rochers.', 'Devant le a, le g serait dur. Le e garde le son « j » de diriger : elle dirigeait.'),
    G('u6-ave-309', 3, T, 'Ce perroquet est assez', 'intelli…ent', 'intelligent', 'pour imiter notre guide.', 'Devant le e, le g est doux comme un j : intelligent. On n\'ajoute pas de u.'),
    G('u6-ave-310', 3, T, 'Les explorateurs contournent un', 'maréca…e', 'marécage', 'plein de grenouilles.', 'Devant le e, le g chante « j » : un marécage. Le c, devant a, fait « k ».'),

    // Palier 4 : pièges (ge devant a ou o, gu qu'on n'entend pas)
    G('u6-ave-401', 4, T, 'Une', 'oran…ade', 'orangeade', 'bien fraîche attend les marcheurs au refuge.', 'Piège ! Devant le a, le g serait dur. Il faut garder le e d\'orange pour entendre « j » : une orangeade.'),
    G('u6-ave-402', 4, T, 'Dans la cabane, un vieux', 'bou…oir', 'bougeoir', 'éclaire la carte au trésor.', 'Piège ! Devant le o, le g serait dur. Le e garde le son « j » de bouger : un bougeoir.'),
    G('u6-ave-403', 4, T, 'L\'', 'ai…ille', 'aiguille', 'de la boussole pointe vers la grotte.', 'Piège ! Devant le i, le g serait doux. Le u garde le g dur : une aiguille.'),
    G('u6-ave-404', 4, T, 'La petite exploratrice est très', 'coura…euse', 'courageuse', 'sur le pont de cordes.', 'Piège ! Devant le e, le g est doux tout seul : courageuse. Un u rendrait le g dur : « couragueuse » serait faux.'),
    G('u6-ave-405', 4, T, 'Un', 'diri…able', 'dirigeable', 'survole lentement la jungle.', 'Piège ! Devant le a, le g serait dur. On garde le e pour entendre « j », comme dans diriger : un dirigeable.'),
    G('u6-ave-406', 4, T, 'Au loin, on', 'distin…e', 'distingue', 'déjà le sommet enneigé.', 'Piège ! Devant le e, le g serait doux. Le u garde le g dur : on distingue, comme on distinguait.'),
    G('u6-ave-407', 4, T, 'Le pont est cassé : nous', 'chan…ons', 'changeons', 'de chemin.', 'Piège ! Devant le o, le g serait dur. On garde le e de changer pour entendre « j » : nous changeons.'),
    G('u6-ave-408', 4, T, 'Une grande', 'fou…ère', 'fougère', 'cache l\'entrée de la grotte.', 'Piège ! Devant le è, le g est doux tout seul : une fougère. On n\'écrit pas de j ni de u.'),
    G('u6-ave-409', 4, T, 'Les enfants sont', 'intri…és', 'intrigués', 'par les signes gravés sur la pierre.', 'Piège ! Devant le é, le g serait doux. Il faut un u pour garder le g dur : intrigués, comme intrigue.'),
    G('u6-ave-410', 4, T, 'Sur le toit du refuge, la', '…irouette', 'girouette', 'tourne avec le vent.', 'Piège ! Le son « j » devant i s\'écrit ici avec g : une girouette. C\'est un mot à mémoriser.')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, les lettres savantes des mots courants
    H('u7-ave-101', 1, T, 'L\'', '…iver', 'hiver', 'dernier, l\'équipe a dormi dans un igloo.', 'Le h du début ne se prononce pas, mais il s\'écrit : l\'hiver. Pense à « hivernal », qui le garde.', ['iver', 'hyver', 'ihver']),
    H('u7-ave-102', 1, T, 'Un', 'dau…in', 'dauphin', 'nage à côté de la pirogue.', 'Ici, le son « f » s\'écrit ph, deux lettres venues du grec : un dauphin. C\'est un mot à mémoriser.', ['daufin', 'dauffin', 'dautin']),
    H('u7-ave-103', 1, T, 'Au refuge, le gardien nous sert un', '…é', 'thé', 'bien chaud.', 'Le th se prononce « t » : le thé. Pense à « la théière », de la même famille, qui garde le th.', ['té', 'tthé', 'tée']),
    H('u7-ave-104', 1, T, 'Au cœur du désert se dresse une', 'p…ramide', 'pyramide', 'de pierre.', 'Le son « i » s\'écrit ici y, une lettre venue du grec : une pyramide. Retiens-le avec « pyramidal ».', ['piramide', 'pieramide', 'pyiramide']),
    H('u7-ave-105', 1, T, 'Une', 'or…idée', 'orchidée', 'mauve fleurit sur le tronc d\'un arbre.', 'Dans ce mot savant, le ch se prononce « k » : une orchidée. C\'est un mot à mémoriser.', ['orkidée', 'orquidée', 'orcidée']),
    H('u7-ave-106', 1, T, 'Sur la', '…oto', 'photo', ', toute l\'équipe sourit devant la cascade.', 'Le son « f » s\'écrit ph : une photo. Pense à « photographe », de la même famille.', ['foto', 'fotto', 'phfoto']),
    H('u7-ave-107', 1, T, 'Entre deux palmiers, Lili installe son', '…amac', 'hamac', '.', 'Le h du début ne se prononce pas, mais il s\'écrit : un hamac. C\'est un mot à mémoriser.', ['amac', 'ahmac', 'hhamac']),
    H('u7-ave-108', 1, T, 'Une', 'pan…ère', 'panthère', 'noire se repose sur une grosse branche.', 'Le th se prononce « t » : une panthère. C\'est un mot à mémoriser, avec son h caché.', ['pantère', 'panttère', 'pantpère']),
    H('u7-ave-109', 1, T, 'Le soleil se lève au-dessus de l\'', '…orizon', 'horizon', '.', 'Le h du début ne se prononce pas : l\'horizon. Pense à « horizontal », qui le garde.', ['orizon', 'ohrizon', 'hhorizon']),
    H('u7-ave-110', 1, T, 'Sur la falaise, le', '…are', 'phare', 'guide les bateaux vers le port.', 'Le son « f » s\'écrit ph : un phare. Ne le confonds pas avec « le fard », un maquillage.', ['fare', 'ffare', 'phfare']),

    // Palier 2 : saisie, mots courants
    H('u7-ave-201', 2, T, 'Grand-mère a une', 'mé…ode', 'méthode', 'pour allumer le feu sans allumettes.', 'Le th se prononce « t » : une méthode. Pense à « méthodique », de la même famille.'),
    H('u7-ave-202', 2, T, 'Un', '…ibou', 'hibou', 'nous observe depuis le haut d\'un sapin.', 'Le h du début s\'écrit, mais il empêche la liaison : les / hiboux. C\'est un mot à mémoriser.'),
    H('u7-ave-203', 2, T, 'Le guide déclenche son', '…ronomètre', 'chronomètre', 'au début de la course.', 'Dans ce mot savant, le ch se prononce « k » : chronomètre. Pense à « chronologie », de la même famille.'),
    H('u7-ave-204', 2, T, 'Un', '…élicoptère', 'hélicoptère', 'dépose les alpinistes près du sommet.', 'Le h du début ne se prononce pas, mais il s\'écrit : l\'hélicoptère. C\'est un mot à mémoriser.'),
    H('u7-ave-205', 2, T, 'Un', 'c…gne', 'cygne', 'blanc glisse sur le lac de montagne.', 'Le son « i » s\'écrit ici y, une lettre venue du grec : un cygne. Ne le confonds pas avec « un signe ».'),
    H('u7-ave-206', 2, T, 'Le', 'télé…one', 'téléphone', 'satellite nous relie au village.', 'Le son « f » s\'écrit ph : téléphone. Pense à « téléphoner », de la même famille.'),
    H('u7-ave-207', 2, T, 'Un', '…éron', 'héron', 'pêche, immobile, au bord du marais.', 'Le h du début s\'écrit, mais il empêche la liaison : les / hérons. C\'est un mot à mémoriser.'),
    H('u7-ave-208', 2, T, 'Un vieux', 'm…the', 'mythe', 'parle d\'une cité d\'or cachée dans la jungle.', 'Le son « i » s\'écrit ici y : un mythe. Pense à « mythologie », de la même famille, qui garde y et th.'),
    H('u7-ave-209', 2, T, 'L\'air de la jungle est chaud et', '…umide', 'humide', '.', 'Le h du début ne se prononce pas : humide. Pense à « humidité », de la même famille.'),
    H('u7-ave-210', 2, T, 'L\'', 'a…lète', 'athlète', 'de l\'équipe porte le sac le plus lourd.', 'Le th se prononce « t » : un athlète. Pense à « athlétisme », de la même famille.'),

    // Palier 3 : saisie, mots savants plus longs
    H('u7-ave-301', 3, T, 'Sur la carte, chaque', 's…mbole', 'symbole', 'montre un trésor caché.', 'Le son « in » s\'écrit ici ym, avec le y venu du grec : un symbole. Pense à « symbolique ».'),
    H('u7-ave-302', 3, T, 'Une', 'ar…éologue', 'archéologue', 'dégage avec soin une poterie ancienne.', 'Dans ce mot savant, le ch se prononce « k » : archéologue. Pense à « archéologie », de la même famille.'),
    H('u7-ave-303', 3, T, 'Les enfants partent en randonnée avec', 'en…ousiasme', 'enthousiasme', '.', 'Le th se prononce « t » : l\'enthousiasme. Pense à « enthousiaste », de la même famille.'),
    H('u7-ave-304', 3, T, 'Les', '…abitants', 'habitants', 'de l\'île offrent des fruits aux voyageurs.', 'Le h du début ne se prononce pas : les habitants. Pense au verbe « habiter », qui garde le h.'),
    H('u7-ave-305', 3, T, 'Un', 'élé…ant', 'éléphant', 'se baigne joyeusement dans la rivière.', 'Le son « f » s\'écrit ph : un éléphant. C\'est un mot à mémoriser, venu du grec.'),
    H('u7-ave-306', 3, T, 'Les cabanes du', '…ameau', 'hameau', 'sont construites sur pilotis.', 'Le h du début s\'écrit, mais il empêche la liaison : le hameau, les / hameaux. À mémoriser.'),
    H('u7-ave-307', 3, T, 'La carte au trésor est dessinée sur un', 'pap…rus', 'papyrus', 'très ancien.', 'Le son « i » s\'écrit ici y, une lettre venue du grec : un papyrus. C\'est un mot à mémoriser.'),
    H('u7-ave-308', 3, T, 'Le guide nous montre la', 'te…nique', 'technique', 'pour monter la tente.', 'Dans ce mot savant, le ch se prononce « k » : la technique. Pense à « technicien », de la même famille.'),
    H('u7-ave-309', 3, T, 'La grenouille est un', 'am…ibien', 'amphibien', ': elle vit dans l\'eau et sur terre.', 'Le son « f » s\'écrit ph : un amphibien. C\'est un mot savant, venu du grec, à mémoriser.'),
    H('u7-ave-310', 3, T, 'Sur la banquise, un', '…oque', 'phoque', 'salue les explorateurs du pôle Nord.', 'Le son « f » s\'écrit ph, deux lettres venues du grec : un phoque. C\'est un mot à mémoriser.'),

    // Palier 4 : pièges (ch qui fait « k », h qui empêche la liaison, lettres savantes au milieu du mot)
    H('u7-ave-401', 4, T, 'Le soir, un', 'or…estre', 'orchestre', 'de grenouilles chante près du campement.', 'Piège ! Dans ce mot savant, le ch se prononce « k » : un orchestre. Ce n\'est pas le ch de chocolat.'),
    H('u7-ave-402', 4, T, 'Les enfants ont', '…âte', 'hâte', 'de découvrir la grotte.', 'Piège ! Le h s\'écrit mais ne s\'entend pas : avoir hâte. Pense à « se hâter », qui le garde.'),
    H('u7-ave-403', 4, T, 'L\'équipe fait une', '…pothèse', 'hypothèse', 'sur l\'endroit du trésor.', 'Piège ! Deux lettres savantes au début : h muet et y qui fait « i ». Puis th fait « t » : hypothèse.'),
    H('u7-ave-404', 4, T, 'Un', 'r…inocéros', 'rhinocéros', 'boit tranquillement à la mare.', 'Piège ! Après le r, il y a un h qu\'on n\'entend pas : un rhinocéros. C\'est un mot savant à mémoriser.'),
    H('u7-ave-405', 4, T, 'Les rameurs pagaient en', 'r…thme', 'rythme', 'pour remonter le courant.', 'Piège ! Le son « i » s\'écrit y et le « t » s\'écrit th : rythme. Pense à « rythmique ».'),
    H('u7-ave-406', 4, T, 'Cette grotte est haute comme une', 'ca…édrale', 'cathédrale', '.', 'Piège ! Le th se prononce « t » : une cathédrale. C\'est un mot à mémoriser, avec son h caché.'),
    H('u7-ave-407', 4, T, 'L\'équipe rentre au village en', 'triom…e', 'triomphe', 'avec la carte retrouvée.', 'Piège ! Le son « f » s\'écrit ph : un triomphe. Pense à « triompher », de la même famille.'),
    H('u7-ave-408', 4, T, 'À la', 'biblio…èque', 'bibliothèque', ', Lucas emprunte un atlas des volcans.', 'Piège ! Le th se prononce « t » : une bibliothèque. Retiens-le avec « bibliothécaire ».'),
    H('u7-ave-409', 4, T, 'Un', 'sa…ir', 'saphir', 'bleu brille au fond du coffre.', 'Piège ! Le son « f » s\'écrit ph : un saphir. C\'est une pierre précieuse au nom savant, à mémoriser.'),
    H('u7-ave-410', 4, T, 'Autour du feu, les explorateurs chantent l\'', '…mne', 'hymne', 'de leur club.', 'Piège ! Deux lettres savantes au début : h muet et y qui fait « i » : l\'hymne. C\'est un mot à mémoriser.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion la plus fréquente, -ssion et -sion à repérer
    N('u8-ave-101', 1, T, 'Au campement, chacun reçoit une', 'por…', 'portion', 'de riz bien chaud.', '-tion est la fin la plus fréquente : une portion. Le t s\'y prononce « s », comme dans « natation ».', ['porssion', 'porsion', 'porcion']),
    N('u8-ave-102', 1, T, 'La boussole indique la bonne', 'direc…', 'direction', 'à suivre.', '-tion est la fin la plus fréquente : la direction. Pense à « directeur », qui garde le t.', ['direcssion', 'direcsion', 'direccion']),
    N('u8-ave-103', 1, T, 'Demain, nous partons en', 'excur…', 'excursion', 'vers les chutes d\'eau.', 'Ce mot finit par -sion avec un seul s, comme une version. C\'est un mot à mémoriser : une excursion.', ['excurtion', 'excurssion', 'excurcion']),
    N('u8-ave-104', 1, T, 'Devant le lever du soleil, Mia a le cœur plein d\'', 'émo…', 'émotion', '.', '-tion est la fin la plus fréquente : l\'émotion. Le t s\'y prononce « s ».', ['émossion', 'émosion', 'émocion']),
    N('u8-ave-105', 1, T, 'La', 'mi…', 'mission', 'du jour : retrouver la source de la rivière.', 'Mission est un nom très courant en -ssion, comme passion : retiens-le. Un seul s ferait « mizion ».', ['mition', 'mision', 'micion']),
    N('u8-ave-106', 1, T, 'Sur le pont de cordes, fais bien', 'atten…', 'attention', 'où tu poses les pieds.', '-tion est la fin la plus fréquente : attention. Ne l\'écris pas avec un s, même après le n.', ['attenssion', 'attension', 'attencion']),
    N('u8-ave-107', 1, T, 'Noé garde une', 'collec…', 'collection', 'de pierres trouvées en montagne.', '-tion est la fin la plus fréquente : une collection. Le t s\'y prononce « s ».', ['collecssion', 'collecsion', 'colleccion']),
    N('u8-ave-108', 1, T, 'Le guide note notre', 'posi…', 'position', 'sur la carte.', '-tion est la fin la plus fréquente : la position. Pense à « positionner », qui garde le t.', ['posission', 'posision', 'posicion']),
    N('u8-ave-109', 1, T, 'Lina a une vraie', 'pa…', 'passion', 'pour les grottes et les cristaux.', 'Passion fait partie des noms courants en -ssion : retiens-le. Un seul s ferait « pazion ».', ['pation', 'pasion', 'pacion']),
    N('u8-ave-110', 1, T, 'Au bord du fleuve, une', 'habita…', 'habitation', 'est construite sur pilotis.', 'Pense au verbe « habiter » : il contient un t. Le nom s\'écrit donc avec -tion : une habitation.', ['habitassion', 'habitasion', 'habitacion']),

    // Palier 2 : saisie, le verbe de la famille aide
    N('u8-ave-201', 2, T, 'La', 'prépara…', 'préparation', 'des sacs prend toute la soirée.', 'Pense au verbe « préparer » : le nom de la famille finit par -tion, comme récréation.'),
    N('u8-ave-202', 2, T, 'Notre', 'destina…', 'destination', ': une île au milieu du lac.', '-tion est la fin la plus fréquente : une destination. Le t s\'y prononce « s ».'),
    N('u8-ave-203', 2, T, 'Autour du feu, la', 'conversa…', 'conversation', 'parle de trésors et de pirates.', 'Pense au verbe « converser » : le nom de la famille finit par -tion, la fin la plus fréquente.'),
    N('u8-ave-204', 2, T, 'Grâce à la radio, la', 'transmi…', 'transmission', 'du message est rapide.', 'Le verbe est « transmettre » : avec les verbes en -mettre, le nom finit par -ssion, comme permission.'),
    N('u8-ave-205', 2, T, 'Ce voyage est une belle', 'occa…', 'occasion', 'de voir des singes.', 'On entend « zion » : c\'est -sion avec un seul s, comme une décision.'),
    N('u8-ave-206', 2, T, 'Perdus dans la brume, les explorateurs analysent la', 'situa…', 'situation', 'avec calme.', 'Pense au verbe « situer » : le nom de la famille finit par -tion, la fin la plus fréquente.'),
    N('u8-ave-207', 2, T, 'Une', 'observa…', 'observation', 'attentive révèle des traces de pas.', 'Pense au verbe « observer » : le nom de la famille finit par -tion, comme récréation.'),
    N('u8-ave-208', 2, T, 'Max trouve la', 'solu…', 'solution', 'pour traverser le ruisseau.', '-tion est la fin la plus fréquente : une solution. Le t s\'y prononce « s ».'),
    N('u8-ave-209', 2, T, 'La', 'conclu…', 'conclusion', 'du carnet de route raconte le retour.', 'On entend « zion » : c\'est -sion avec un seul s, comme une décision. Pense à « conclure ».'),
    N('u8-ave-210', 2, T, 'Les enfants regardent la cascade avec', 'admira…', 'admiration', '.', 'Pense au verbe « admirer » : le nom de la famille finit par -tion, la fin la plus fréquente.'),

    // Palier 3 : saisie, mots plus longs
    N('u8-ave-301', 3, T, 'La', 'naviga…', 'navigation', 'sur le fleuve demande de l\'attention.', 'Pense au verbe « naviguer » : le nom de la famille finit par -tion, comme récréation.'),
    N('u8-ave-302', 3, T, 'Avec une carte et une boussole, on travaille l\'', 'orienta…', 'orientation', '.', 'Pense au verbe « orienter » : il contient un t. Le nom s\'écrit donc avec -tion.'),
    N('u8-ave-303', 3, T, 'La radio du camp diffuse une', 'émi…', 'émission', 'sur les volcans.', 'Le verbe est « émettre » : avec les verbes en -mettre, le nom finit par -ssion, comme permission.'),
    N('u8-ave-304', 3, T, 'Sur la pierre, une', 'inscrip…', 'inscription', 'indique le chemin de la grotte.', 'Pense à « inscrit », qui finit par un t. Le nom s\'écrit donc avec -tion : une inscription.'),
    N('u8-ave-305', 3, T, 'Le guide dessine le sentier avec', 'préci…', 'précision', '.', 'On entend « zion » : c\'est -sion avec un seul s, comme une décision. Pense à « précise ».'),
    N('u8-ave-306', 3, T, 'La', 'construc…', 'construction', 'du radeau dure toute la matinée.', '-tion est la fin la plus fréquente : la construction. Pense à « constructeur », qui garde le t.'),
    N('u8-ave-307', 3, T, 'Un chapeau offre une bonne', 'protec…', 'protection', 'contre le soleil.', '-tion est la fin la plus fréquente : la protection. Pense à « protecteur », qui garde le t.'),
    N('u8-ave-308', 3, T, 'Au sommet, l\'équipe crie de', 'satisfac…', 'satisfaction', '.', '-tion est la fin la plus fréquente : la satisfaction. Le t s\'y prononce « s ».'),
    N('u8-ave-309', 3, T, 'Le musée présente une', 'exposi…', 'exposition', 'de cartes anciennes.', 'Pense au verbe « exposer » : le nom de la famille finit par -tion, la fin la plus fréquente.'),
    N('u8-ave-310', 3, T, 'Le guide fait la', 'divi…', 'division', 'du groupe en deux équipes.', 'On entend « zion » : c\'est -sion avec un seul s, comme une décision. Pense à « diviser ».'),

    // Palier 4 : pièges (-ssion des noms courants, -sion après une consonne, -tion après n)
    N('u8-ave-401', 4, T, 'L\'', 'ascen…', 'ascension', 'du sommet commence avant l\'aube.', 'Piège ! On entend « sion » après le n, mais on écrit -sion, avec un seul s : l\'ascension. À mémoriser.'),
    N('u8-ave-402', 4, T, 'Le volcan fait une forte', 'impre…', 'impression', 'aux enfants.', 'Piège ! Impression fait partie des noms très courants en -ssion : retiens-le, comme passion.'),
    N('u8-ave-403', 4, T, 'Une', 'discu…', 'discussion', 'joyeuse anime le repas du soir.', 'Piège ! Discussion fait partie des noms très courants en -ssion : retiens-le, avec discuter.'),
    N('u8-ave-404', 4, T, 'Explorateur est une', 'profe…', 'profession', 'passionnante.', 'Piège ! Profession fait partie des noms courants en -ssion : retiens-le, avec « professeur ».'),
    N('u8-ave-405', 4, T, 'Au fond du lac, la', 'pre…', 'pression', 'de l\'eau est plus forte.', 'Piège ! Pression est un nom courant en -ssion : retiens-le, avec le verbe « presser ».'),
    N('u8-ave-406', 4, T, 'Ce séjour est une vraie', 'immer…', 'immersion', 'dans la vie de la jungle.', 'Piège ! Ce mot finit par -sion avec un seul s, comme une excursion. C\'est un mot à mémoriser : une immersion.'),
    N('u8-ave-407', 4, T, 'Les savants surveillent l\'', 'érup…', 'éruption', 'du volcan depuis la colline.', 'Piège ! Après le p, on hésite, mais on écrit -tion, la fin la plus fréquente : une éruption, comme une invention.'),
    N('u8-ave-408', 4, T, 'Le guide parle aux animaux de la jungle avec douceur et', 'compa…', 'compassion', '.', 'Piège ! Compassion se termine comme passion, en -ssion : retiens-les ensemble.'),
    N('u8-ave-409', 4, T, 'Dans le cratère, la lave en', 'fu…', 'fusion', 'brille comme du feu.', 'Piège ! On entend « zion » : c\'est -sion avec un seul s, comme une décision. Deux s feraient « fussion ».'),
    N('u8-ave-410', 4, T, 'Le guide explique son', 'inten…', 'intention', ': atteindre le lac avant midi.', 'Piège ! Après le n, on pourrait penser à -sion, mais on écrit -tion, comme attention.')
  ]);
})();
