/** Thème océans : phrases des terres 5 à 8 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'oceans';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const K = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, s ou ss entre deux voyelles, c et ç bien audibles
    S('u5-oce-101', 1, T, 'Le petit', 'poi…on', 'poisson', 'nage entre les coraux.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « poison », un tout autre mot.', ['poison', 'poiçon', 'poicon']),
    S('u5-oce-102', 1, T, 'Sur l\'île de Kensuké, les', 'oi…eaux', 'oiseaux', 'de mer survolent les vagues.', 'Entre deux voyelles, un seul s chante « z » : oi-seau. On entend bien « z », donc un seul s suffit.', ['oisseaux', 'oizeaux', 'oiceaux']),
    S('u5-oce-103', 1, T, 'Une légère', 'bri…e', 'brise', 'fait danser les voiles du bateau.', 'On entend « z » entre les voyelles i et e : un seul s suffit, comme dans « une rose ».', ['brisse', 'brize', 'brice']),
    S('u5-oce-104', 1, T, 'La', 'mou…e', 'mousse', 'blanche des vagues couvre le sable.', 'On entend « s » entre deux voyelles : on double le s. Avec un seul s, on lirait « mouze ».', ['mouse', 'mouce', 'mouçe']),
    S('u5-oce-105', 1, T, 'Les phoques jouent dans le grand', 'ba…in', 'bassin', 'de l\'aquarium.', 'Entre a et i, on entend « s » : il faut deux s. Avec un seul s, on lirait « bazin ».', ['basin', 'bacin', 'baçin']),
    S('u5-oce-106', 1, T, 'Nager près des dauphins est un vrai', 'plai…ir', 'plaisir', '.', 'On entend « z » entre ai et i : un seul s suffit, comme dans « plaisant », de la même famille.', ['plaissir', 'plaizir', 'plaicir']),
    S('u5-oce-107', 1, T, 'La', 'mai…on', 'maison', 'du gardien se trouve au pied du phare.', 'On entend « z » entre deux voyelles : un seul s suffit. Avec deux s, on entendrait « s ».', ['maisson', 'maizon', 'maiçon']),
    S('u5-oce-108', 1, T, 'Le petit', 'gar…on', 'garçon', 'observe les crabes avec sa loupe.', 'Devant o, le c fait « k ». Pour entendre « s », on ajoute une cédille : on écrit donc « garçon ».', ['garcon', 'garsson', 'garson']),
    S('u5-oce-109', 1, T, 'Ce soir, le', '…iel', 'ciel', 'est tout rose au-dessus de la mer.', 'Devant i, le c fait déjà « s », sans cédille : c-iel. C\'est un mot à mémoriser, avec un c.', ['siel', 'sciel', 'çiel']),
    S('u5-oce-110', 1, T, 'Les baleines traversent l\'', 'o…éan', 'océan', 'pour rejoindre les eaux chaudes.', 'Devant é, le c fait « s » tout seul : o-cé-an. Pas besoin de cédille devant e, i ou y.', ['osséan', 'oséan', 'oçéan']),

    // Palier 2 : saisie, mots courants de la mer
    S('u5-oce-201', 2, T, 'Un crabe se cache en', 'de…ous', 'dessous', 'd\'un gros rocher.', 'On entend « s » entre e et ou : il faut deux s. Avec un seul s, on lirait « dezou ».'),
    S('u5-oce-202', 2, T, 'Le voilier file à toute', 'vite…e', 'vitesse', 'vers le port.', 'On entend « s » entre deux voyelles : il faut deux s, comme dans « une brosse ».'),
    S('u5-oce-203', 2, T, 'Les', 'pa…agers', 'passagers', 'montent à bord du bateau pour l\'île.', 'On entend « s » entre a et a : on double le s. Pense au verbe « passer », de la même famille.'),
    S('u5-oce-204', 2, T, 'L\'été est la', 'sai…on', 'saison', 'des baignades et des châteaux de sable.', 'Entre ai et on, on entend « z » : un seul s suffit, comme dans « maison », qui rime avec lui.'),
    S('u5-oce-205', 2, T, 'Avant le départ, Mila range ses palmes dans sa', 'vali…e', 'valise', '.', 'On entend « z » entre i et e : un seul s suffit. C\'est le même son que dans « une rose ».'),
    S('u5-oce-206', 2, T, 'La lumière du matin est', 'dou…e', 'douce', 'sur la plage.', 'Le c fait « s » devant e : « douce » s\'écrit avec un c, comme « une puce » ou « une glace ».'),
    S('u5-oce-207', 2, T, 'La tortue marine remonte à la', 'surfa…e', 'surface', 'pour respirer.', 'Devant e, le c chante « s » : surfa-ce. C\'est la même fin que dans « une face » ou « une place ».'),
    S('u5-oce-208', 2, T, 'Le surfeur', 'gli…e', 'glisse', 'sur la grande vague.', 'On entend « s » entre i et e : il faut deux s. Avec un seul s, on lirait « glize ».'),
    S('u5-oce-209', 2, T, 'Le', 'mu…ée', 'musée', 'de la mer expose des maquettes de bateaux.', 'Entre u et é, on entend « z » : un seul s suffit, comme dans « amusé ».'),
    S('u5-oce-210', 2, T, 'Notre première', 'le…on', 'leçon', 'de voile a lieu demain matin.', 'Devant o, le c ferait « k ». La cédille lui garde le son « s » : on écrit donc « leçon ».'),

    // Palier 3 : saisie, cédille des verbes, s après une consonne
    S('u5-oce-301', 3, T, 'Nous', 'commen…ons', 'commençons', 'la visite de l\'aquarium par les méduses.', 'Devant o, il faut une cédille pour garder le son « s » de « commencer » : nous commençons.'),
    S('u5-oce-302', 3, T, 'Ce poisson plat', 're…emble', 'ressemble', 'à un caillou posé sur le sable.', 'On entend « re-ssemble », avec le son « s » : on double le s. Sinon, on lirait « rezemble ».'),
    S('u5-oce-303', 3, T, 'Les marins', 'hi…ent', 'hissent', 'la grande voile blanche.', 'On entend « s » entre i et e : on double le s. C\'est le verbe « hisser », qui veut dire faire monter.'),
    S('u5-oce-304', 3, T, 'Le', 'cui…inier', 'cuisinier', 'du bateau prépare une soupe de poisson.', 'Entre ui et i, on entend « z » : un seul s suffit. Pense à « cuisine », de la même famille.'),
    S('u5-oce-305', 3, T, 'La', 'traver…ée', 'traversée', 'vers l\'île dure une heure en bateau.', 'Après la consonne r, un seul s suffit pour faire « s » : traver-sée, comme dans « la course ».'),
    S('u5-oce-306', 3, T, 'Le long du récif, les plongeurs', 'avan…aient', 'avançaient', 'sans bruit derrière leur moniteur.', 'Devant a, le c de « avancer » ferait « k » : il faut une cédille pour garder le son « s ». Ils avançaient.'),
    S('u5-oce-307', 3, T, 'Du haut de sa passerelle, le capitaine', 'annon…ait', 'annonçait', 'l\'arrivée prochaine au port.', 'Devant a, le c de « annoncer » ferait « k » : on ajoute une cédille. Il annonçait, comme « je commençais ».'),
    S('u5-oce-308', 3, T, 'Sur le pont, le jeune', 'mou…aillon', 'moussaillon', 'enroule soigneusement les cordages.', 'On entend « s » entre ou et ai : il faut deux s. Le moussaillon est un jeune apprenti marin.'),
    S('u5-oce-309', 3, T, 'Le', 'ma…on', 'maçon', 'répare le mur du vieux phare.', 'Devant o, il faut une cédille pour que le c fasse « s ». Sans elle, on lirait « makon ».'),
    S('u5-oce-310', 3, T, 'Au petit matin, la mer redevient calme et', 'pai…ible', 'paisible', 'au fond de la crique.', 'Entre ai et i, on entend « z » : un seul s suffit. Pense à « la paix » et « apaiser », de la même famille.'),

    // Palier 4 : pièges (cousin / coussin, désert / dessert, parasol) et cédilles
    S('u5-oce-401', 4, T, 'Mon', 'cou…in', 'cousin', 'Hugo m\'apprend à nager avec un tuba.', 'Piège ! On entend « z » : un seul s. Avec deux s, ce serait un « coussin », le petit oreiller.'),
    S('u5-oce-402', 4, T, 'Sur le pont, Jade s\'installe sur un', 'cou…in', 'coussin', 'moelleux.', 'Piège ! Ici, on entend « s » : il faut deux s. Avec un seul s, ce serait ton « cousin ».'),
    S('u5-oce-403', 4, T, 'Après le pique-nique sur la plage, nous mangeons un', 'de…ert', 'dessert', '.', 'Piège ! On entend « s » : deux s. Avec un seul s, ce serait un « désert », un endroit très sec.'),
    S('u5-oce-404', 4, T, 'Au lever du soleil, la plage est encore', 'dé…erte', 'déserte', '.', 'Piège ! On entend « z » : un seul s, comme dans « désert ». Avec deux s, on penserait au « dessert ».'),
    S('u5-oce-405', 4, T, 'Les jeunes plongeurs', 're…oivent', 'reçoivent', 'leur premier diplôme.', 'Devant o, le c a besoin d\'une cédille pour faire « s » : ils reçoivent, comme « je reçois ».'),
    S('u5-oce-406', 4, T, 'Brest est un grand port', 'fran…ais', 'français', 'au bord de l\'océan.', 'Devant a, le c ferait « k » : la cédille lui garde le son « s ». Pense à « la France ».'),
    S('u5-oce-407', 4, T, 'Du haut de la falaise, nous', 'aper…evons', 'apercevons', 'un phoque qui se dore au soleil.', 'Piège ! On écrit « il aperçoit » avec une cédille, mais devant e, le c fait déjà « s » : nous apercevons, sans cédille.'),
    S('u5-oce-408', 4, T, 'Pour se protéger du soleil, Papa plante un', 'para…ol', 'parasol', 'dans le sable.', 'Piège ! Dans « parasol », on entend « s » avec un seul s : c\'est un mot composé, à mémoriser, comme « tournesol ».'),
    S('u5-oce-409', 4, T, 'Après la baignade, Lou met deux', 'gla…ons', 'glaçons', 'dans sa limonade.', 'Pense à « glace » : devant o, il faut une cédille pour garder le son « s ». On écrit « glaçons ».'),
    S('u5-oce-410', 4, T, 'Une sirène qui chante sur un rocher, ce n\'est pas', 'vrai…emblable', 'vraisemblable', ', mais l\'histoire est belle.', 'Piège ! On entend « s » entre deux voyelles avec un seul s : c\'est « vrai » + « semblable », un mot composé, comme « parasol ».')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g dur, g doux, gu devant e et i
    G('u6-oce-101', 1, T, 'Une grande', 'va…e', 'vague', 'soulève le surfeur.', 'Devant e, le g deviendrait doux comme un j. Pour garder le son dur, on ajoute un u : va-gue.', ['vage', 'vaque', 'vagge']),
    G('u6-oce-102', 1, T, 'Les enfants courent sur la', 'pla…e', 'plage', 'jusqu\'à l\'eau.', 'Devant e, le g se prononce comme un j : pla-ge. La fin -age est très courante.', ['plaje', 'plague', 'plagge']),
    G('u6-oce-103', 1, T, 'Les', 'al…es', 'algues', 'vertes ondulent au fond de l\'eau.', 'On entend un g dur devant e : il faut un u entre les deux. Sans lui, on lirait « alje ».', ['alges', 'alques', 'alggues']),
    G('u6-oce-104', 1, T, 'Une', '…outte', 'goutte', 'd\'eau perle sur le masque.', 'Devant o, le g est toujours dur : gout-te. Pas besoin d\'ajouter un u devant a, o ou u.', ['guoutte', 'joutte', 'gheoutte']),
    G('u6-oce-105', 1, T, 'Le', '…ide', 'guide', 'de l\'aquarium nous montre les requins.', 'Devant i, le g deviendrait doux. Pour entendre un g dur, on ajoute un u : gui-de.', ['gide', 'ghide', 'jide']),
    G('u6-oce-106', 1, T, 'Une étoile de mer', 'rou…e', 'rouge', 'se repose sur un rocher.', 'Devant e, le g se prononce comme un j : rou-ge. Pas besoin d\'ajouter une autre lettre.', ['rouje', 'rougue', 'rougge']),
    G('u6-oce-107', 1, T, 'Un gros', 'nua…e', 'nuage', 'blanc passe au-dessus du phare.', 'Devant e, le g est doux comme un j : nua-ge. Comme « plage », il finit par -age.', ['nuaje', 'nuague', 'nuache']),
    G('u6-oce-108', 1, T, 'Avant de monter dans le kayak, Tom met son', '…ilet', 'gilet', 'de sauvetage.', 'Devant i, le g se prononce comme un j : gi-let. C\'est un mot à mémoriser, avec un g.', ['jilet', 'guilet', 'gillet']),
    G('u6-oce-109', 1, T, 'Léa porte une', 'ba…e', 'bague', 'en forme de coquillage.', 'On n\'entend pas le u, mais il est indispensable : sans lui, on lirait « baje ».', ['bage', 'baque', 'bagge']),
    G('u6-oce-110', 1, T, 'Le calmar', '…éant', 'géant', 'vit très loin sous la surface.', 'Devant é, le g est doux comme un j : gé-ant. Pense à « gigantesque », de la même famille.', ['jéant', 'guéant', 'ghéant']),

    // Palier 2 : saisie, mots en -age et g devant i
    G('u6-oce-201', 2, T, 'Sur la plage, Noé joue de la', '…itare', 'guitare', 'pour ses amis.', 'Devant i, il faut un u pour garder le g dur : gui-tare. Sans lui, on lirait « jitare ».'),
    G('u6-oce-202', 2, T, 'Le poisson-clown est', 'oran…e', 'orange', 'avec des bandes blanches.', 'Devant e, le g est doux comme un j : oran-ge. Pas de u ici, on entend bien « j ».'),
    G('u6-oce-203', 2, T, 'Le', 'voya…e', 'voyage', 'en bateau jusqu\'à l\'île dure deux heures.', 'Devant e, le g se prononce comme un j : voya-ge. La fin -age est très fréquente.'),
    G('u6-oce-204', 2, T, 'Les mouettes se posent sur le', 'riva…e', 'rivage', '.', 'Devant e, le g est doux comme un j : riva-ge. Comme « plage » et « nuage », il finit par -age.'),
    G('u6-oce-205', 2, T, 'Le voilier quitte le port et part au', 'lar…e', 'large', '.', 'Devant e, le g fait « j » : lar-ge. Pas besoin de u, puisqu\'on entend un son doux.'),
    G('u6-oce-206', 2, T, 'La baleine bleue a une', 'lan…e', 'langue', 'aussi lourde qu\'un éléphant.', 'On entend un g dur devant e : il faut un u. Sans lui, on lirait « lanje ».'),
    G('u6-oce-207', 2, T, 'Avant la balade sur la côte, Lina remplit sa', '…ourde', 'gourde', 'd\'eau.', 'Devant o, le g est toujours dur : gour-de. Pas besoin d\'ajouter un u devant a, o ou u.'),
    G('u6-oce-208', 2, T, 'Sur cette', 'ima…e', 'image', ', une tortue marine nage près d\'un récif.', 'Devant e, le g se prononce comme un j : ima-ge. C\'est la fin -age, sans u.'),
    G('u6-oce-209', 2, T, 'Les enfants marchent dans l\'eau jusqu\'aux', '…enoux', 'genoux', '.', 'Devant e, le g est doux comme un j : ge-noux. C\'est un mot à mémoriser, avec un g.'),
    G('u6-oce-210', 2, T, 'La loutre de mer est très', 'a…ile', 'agile', 'dans les vagues.', 'Devant i, le g se prononce comme un j : a-gile. Pas de u, car on entend un son doux.'),

    // Palier 3 : saisie, ge devant o et deux g dans le même mot
    G('u6-oce-301', 3, T, 'Ce matin, nous', 'na…ons', 'nageons', 'avec un masque et un tuba.', 'Pour garder le g doux de « nager » devant o, on glisse un e : nous nageons.'),
    G('u6-oce-302', 3, T, 'Sur le pont du bateau, nous', 'man…ons', 'mangeons', 'des crêpes au sucre.', 'Devant o, le g deviendrait dur. On glisse un e pour garder le son « j » de « manger ».'),
    G('u6-oce-303', 3, T, 'Les dauphins se parlent avec un', 'langa…e', 'langage', 'fait de sifflements.', 'Devant e, le g final est doux comme un j : langa-ge. Le premier g, devant a, reste dur.'),
    G('u6-oce-304', 3, T, 'Des', 'pi…ons', 'pigeons', 'picorent des miettes sur le quai.', 'Pour garder le g doux devant o, on glisse un e : pi-geon. Sans lui, on lirait « pigon ».'),
    G('u6-oce-305', 3, T, 'Dans le bassin, une', 'an…ille', 'anguille', 'se faufile entre les pierres moussues.', 'Devant i, il faut un u pour garder le g dur : an-guille. Sans lui, on lirait « anjille ».'),
    G('u6-oce-306', 3, T, 'Après la nage, Hugo boit une', 'gor…ée', 'gorgée', 'd\'eau.', 'Devant é, le second g est doux comme un j : gor-gée. Le premier, devant o, reste dur.'),
    G('u6-oce-307', 3, T, 'Le matelot charge les', 'baga…es', 'bagages', 'sur le bateau.', 'Devant e, le g se prononce comme un j : baga-ges. Le premier g, devant a, reste dur.'),
    G('u6-oce-308', 3, T, 'Poussé par la houle, le voilier se met doucement à', 'tan…er', 'tanguer', '.', 'On entend un g dur devant e : il faut un u, même si on ne l\'entend pas. Sans lui, on lirait « tanjer ».'),
    G('u6-oce-309', 3, T, 'Le capitaine tient le', '…ouvernail', 'gouvernail', 'pour guider son bateau.', 'Devant o, le g est toujours dur : gou-vernail. Pas besoin de u devant a, o ou u.'),
    G('u6-oce-310', 3, T, 'Le voilier', 'navi…e', 'navigue', 'tranquillement vers le phare.', 'On entend un g dur devant e : il faut un u, même si on ne l\'entend pas. Sinon, on lirait « navije ».'),

    // Palier 4 : pièges (navigateur sans u, ge devant a, u qu'on n'entend pas)
    G('u6-oce-401', 4, T, 'Le', 'navi…ateur', 'navigateur', 'fait le tour du monde en voilier.', 'Piège ! On écrit « il navigue » avec un u, mais devant a, le g est déjà dur : navigateur, sans u.'),
    G('u6-oce-402', 4, T, 'Caché dans le sable, le petit crabe', 'bou…ait', 'bougeait', 'à peine ses pinces.', 'Piège ! Devant a, on glisse un e pour garder le g doux de « bouger » : il bougeait.'),
    G('u6-oce-403', 4, T, 'La baleine bleue peut mesurer trente mètres de', 'lon…eur', 'longueur', '.', 'Piège ! On entend un g dur devant e : il faut un u, comme dans « longue ». Sans lui, on lirait « lonjeur ».'),
    G('u6-oce-404', 4, T, 'Le phoque se', 'diri…ait', 'dirigeait', 'tout doucement vers son rocher.', 'Piège ! Devant a, on glisse un e pour garder le g doux de « diriger » : il se dirigeait.'),
    G('u6-oce-405', 4, T, 'À la buvette de la plage, Zoé boit une', 'oran…ade', 'orangeade', '.', 'Piège ! Devant a, le g serait dur. On glisse un e pour garder le son « j » d\'« orange ».'),
    G('u6-oce-406', 4, T, 'Pour la fête du port, Malo porte un', 'dé…isement', 'déguisement', 'de pirate.', 'Piège ! On entend un g dur devant i : il faut un u. Pense au verbe « déguiser », de la même famille.'),
    G('u6-oce-407', 4, T, 'De petites', 'va…elettes', 'vaguelettes', 'viennent lécher le sable.', 'Piège ! « Vaguelettes » vient de « vague » : le u reste pour garder le g dur devant e.'),
    G('u6-oce-408', 4, T, 'Une baleine', 'gi…antesque', 'gigantesque', 'passe sous le bateau.', 'Piège ! Le premier g, devant i, est doux. Le second, devant a, est dur sans avoir besoin de u.'),
    G('u6-oce-409', 4, T, 'On', 'distin…e', 'distingue', 'chaque baleine à bosse grâce à sa queue.', 'Piège ! On n\'entend pas le u, mais il garde le g dur devant e. Sans lui, on lirait « distinje ».'),
    G('u6-oce-410', 4, T, 'Mia saute du', 'plon…oir', 'plongeoir', 'dans l\'eau claire de la crique.', 'Piège ! Devant o, on glisse un e pour garder le g doux de « plonger » : un plongeoir.')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, ph, th, h, y et ch des mots savants
    K('u7-oce-101', 1, T, 'La nuit, le', '…are', 'phare', 'guide les bateaux vers le port.', 'Ce mot vient du grec : le son « f » s\'écrit ph. C\'est un mot à mémoriser, comme « photo ».', ['fare', 'phard', 'farre']),
    K('u7-oce-102', 1, T, 'Un', 'dau…in', 'dauphin', 'saute joyeusement à côté du bateau.', 'Le son « f » s\'écrit ph dans « dauphin ». C\'est un mot à mémoriser, comme « éléphant ».', ['daufin', 'dauffin', 'dauphain']),
    K('u7-oce-103', 1, T, 'Le', '…oque', 'phoque', 'se repose sur un rocher plat.', 'Le son « f » s\'écrit ph dans « phoque ». C\'est un mot à mémoriser, comme « phare ».', ['foque', 'phoc', 'fhoque']),
    K('u7-oce-104', 1, T, 'Les pêcheurs ramènent un gros', '…on', 'thon', 'au port.', 'Dans « thon », le son « t » s\'écrit th. Sans h, ce serait « ton », un tout autre mot.', ['ton', 'tond', 'thont']),
    K('u7-oce-105', 1, T, 'Mamie prend une', '…oto', 'photo', 'du coucher de soleil sur la mer.', 'Le mot « photo » vient du grec : le son « f » s\'écrit ph, comme dans « photographe ».', ['foto', 'photto', 'fotho']),
    K('u7-oce-106', 1, T, 'En', '…iver', 'hiver', ', les vagues sont plus hautes sur la côte.', 'Le h du début ne s\'entend pas, mais il est là : on dit « l\'hiver ». C\'est un mot à mémoriser.', ['iver', 'hivert', 'hyver']),
    K('u7-oce-107', 1, T, 'La', '…orale', 'chorale', 'de l\'école chante une chanson de marins.', 'Dans ce mot savant, ch se prononce « k ». Pense à « choriste », de la même famille.', ['corale', 'khorale', 'quorale']),
    K('u7-oce-108', 1, T, 'Le soleil se couche lentement à l\'', '…orizon', 'horizon', '.', 'Le h du début ne se prononce pas : on dit « l\'horizon ». Pense à « horizontal », de la même famille.', ['orizon', 'horison', 'aurizon']),
    K('u7-oce-109', 1, T, 'Papa ouvre une', '…uître', 'huître', 'pour le repas.', 'Le h du début ne s\'entend pas, mais il est là : on dit « l\'huître ». C\'est un mot à mémoriser.', ['uître', 'huîttre', 'ouître']),
    K('u7-oce-110', 1, T, 'Après la baignade, Papa boit un', '…é', 'thé', 'bien chaud.', 'Dans « thé », le son « t » s\'écrit th. Pense à « théière », de la même famille.', ['té', 'thée', 'tée']),

    // Palier 2 : saisie, h muet et lettres grecques
    K('u7-oce-201', 2, T, 'Un', '…ippocampe', 'hippocampe', 's\'accroche à une algue avec sa queue.', 'Ce mot savant commence par un h qu\'on n\'entend pas. C\'est un mot à mémoriser, comme « hippopotame ».'),
    K('u7-oce-202', 2, T, 'Les poissons sont les', '…abitants', 'habitants', 'des récifs de corail.', 'Le h du début ne s\'entend pas. Pense à « habiter » et « habitation », de la même famille.'),
    K('u7-oce-203', 2, T, 'Ce matin, l\'air de la côte est', '…umide', 'humide', '.', 'Le h du début ne se prononce pas. Pense à « humidité », de la même famille.'),
    K('u7-oce-204', 2, T, 'Les marins ont un', 'al…abet', 'alphabet', 'avec des drapeaux de couleur.', 'Ce mot vient du grec : le son « f » s\'écrit ph, comme dans « alphabétique ».'),
    K('u7-oce-205', 2, T, 'Le', '…ermomètre', 'thermomètre', 'indique que l\'eau est à vingt degrés.', 'Ce mot savant commence par th, qui se prononce « t ». Pense à « thermique », de la même famille.'),
    K('u7-oce-206', 2, T, 'Dans la grotte marine, notre voix fait un', 'é…o', 'écho', '.', 'Ce mot vient du grec : ch se prononce « k ». C\'est un mot à mémoriser ; au pluriel, on écrit « des échos ».'),
    K('u7-oce-207', 2, T, 'Le fond de l\'océan garde encore bien des', 'm…stères', 'mystères', '.', 'Ce mot vient du grec : y se prononce « i ». Pense à « mystérieux », de la même famille.'),
    K('u7-oce-208', 2, T, 'Sur la plage, Mamie fait la sieste dans un', '…amac', 'hamac', '.', 'Le h du début ne se prononce pas, mais on dit « le hamac », pas « l\'hamac ». C\'est un mot à mémoriser.'),
    K('u7-oce-209', 2, T, 'Ce nageur est un', 'a…lète', 'athlète', 'très rapide.', 'Ce mot vient du grec : th se prononce « t ». Pense à « athlétisme », de la même famille.'),
    K('u7-oce-210', 2, T, 'En', 'p…jama', 'pyjama', ', Noé regarde la lumière du phare par la fenêtre.', 'Dans « pyjama », le y se prononce « i ». C\'est un mot à mémoriser, avec un y après le p.'),

    // Palier 3 : saisie, ch qui fait « k » et mots savants plus longs
    K('u7-oce-301', 3, T, 'Un', 'or…estre', 'orchestre', 'joue sur le port pour la fête de la mer.', 'Dans ce mot savant, ch se prononce « k ». Pense à « orchestral », de la même famille.'),
    K('u7-oce-302', 3, T, 'Le', '…ronomètre', 'chronomètre', 'mesure le temps de la course de natation.', 'Ce mot vient du grec : ch se prononce « k ». « Chrono » veut dire temps, comme dans « chronologie ».'),
    K('u7-oce-303', 3, T, 'En', 'géogra…ie', 'géographie', ', nous apprenons le nom des océans.', 'Ce mot savant finit par -graphie : le son « f » s\'écrit ph, comme dans « photographie ».'),
    K('u7-oce-304', 3, T, 'La bouteille du plongeur a la forme d\'un', 'c…lindre', 'cylindre', '.', 'Ce mot vient du grec : y se prononce « i ». Pense à « cylindrique », de la même famille.'),
    K('u7-oce-305', 3, T, 'Les enfants jouent une pièce de', '…éâtre', 'théâtre', 'sur les pirates.', 'Ce mot savant commence par th, qui se prononce « t ». Pense à « théâtral », de la même famille.'),
    K('u7-oce-306', 3, T, 'Le moniteur montre la', 'te…nique', 'technique', 'pour nager avec des palmes.', 'Dans ce mot savant, ch se prononce « k ». Pense à « technicien », de la même famille.'),
    K('u7-oce-307', 3, T, 'Dans la', 'm…ologie', 'mythologie', 'grecque, Poséidon est le dieu de la mer.', 'Ce mot vient du grec : y se prononce « i » et th « t ». Pense à « mythe », de la même famille.'),
    K('u7-oce-308', 3, T, 'Une', 'ar…éologue', 'archéologue', 'étudie une vieille épave au fond de la mer.', 'Dans ce mot savant, ch se prononce « k ». Pense à « archéologie », de la même famille.'),
    K('u7-oce-309', 3, T, 'Un', '…dravion', 'hydravion', 'se pose en douceur sur l\'eau du lagon.', 'Ce mot savant commence comme « hydro- », qui parle de l\'eau en grec : un h muet, puis un y qui se prononce « i ».'),
    K('u7-oce-310', 3, T, 'Le', 'c…cle', 'cycle', 'de l\'eau commence quand l\'eau des océans s\'évapore.', 'Ce mot vient du grec : y se prononce « i ». Pense à « cycliste » ou « bicyclette », de la même famille.'),

    // Palier 4 : pièges (h caché au milieu du mot, th inattendu)
    K('u7-oce-401', 4, T, 'Au loin, on aperçoit la', 'sil…ouette', 'silhouette', 'du phare dans la brume.', 'Piège ! Un h muet se cache au milieu du mot : sil-houette. On ne l\'entend pas, c\'est à mémoriser.'),
    K('u7-oce-402', 4, T, 'Lina dessine des coquillages dans son', 'ca…ier', 'cahier', '.', 'Piège ! Le h au milieu du mot ne s\'entend pas : ca-hier. Il sépare les deux voyelles a et i.'),
    K('u7-oce-403', 4, T, 'Il fait beau : nous déjeunons', 'de…ors', 'dehors', ', face à la mer.', 'Piège ! Le h au milieu ne s\'entend pas : de-hors. C\'est « de » et « hors », comme dans « hors de l\'eau ».'),
    K('u7-oce-404', 4, T, 'Voir les petites tortues rejoindre la mer, quel', 'bon…eur', 'bonheur', '!', 'Piège ! « Bonheur » est fait de « bon » et « heur » : le h muet reste au milieu, comme dans « heureux ».'),
    K('u7-oce-405', 4, T, 'Lou fait un', 'sou…ait', 'souhait', 'en regardant une étoile filante au-dessus de la mer.', 'Piège ! Un h muet se cache au milieu : sou-hait. Pense au verbe « souhaiter », de la même famille.'),
    K('u7-oce-406', 4, T, 'Le moniteur de plongée est très', 'sympa…ique', 'sympathique', '.', 'Piège ! Ce mot savant cache un th au milieu, qui se prononce « t ». Pense à « la sympathie ».'),
    K('u7-oce-407', 4, T, 'Les enfants accueillent le bateau des pêcheurs avec', 'en…ousiasme', 'enthousiasme', '.', 'Piège ! Ce mot savant cache un th, qui se prononce « t » : en-thou-siasme. C\'est à mémoriser.'),
    K('u7-oce-408', 4, T, 'La navigatrice gagne un', 'tro…ée', 'trophée', 'pour sa course à la voile.', 'Piège ! Ce nom est masculin, et pourtant il finit par -ée. Il vient du grec : le son « f » s\'écrit ph, comme dans « dauphin ».'),
    K('u7-oce-409', 4, T, 'Les baleines se nourrissent de plancton, et le', '…toplancton', 'phytoplancton', 'produit une grande partie de l\'oxygène que nous respirons.', 'Piège ! Deux lettres grecques se suivent : ph pour « f » et y pour « i ». « Phyto » veut dire plante en grec.'),
    K('u7-oce-410', 4, T, 'Le capitaine a une', 'mé…ode', 'méthode', 'pour faire un nœud solide.', 'Piège ! Ce mot savant cache un th, qui se prononce « t ». Pense à « méthodique », de la même famille.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion quand la famille a un t, -ssion avec -mettre, -sion quand on entend « zion »
    N('u8-oce-101', 1, T, 'Le petit sous-marin part en', 'explora…ion', 'exploration', 'sous la glace.', 'Pense à « explorateur », avec un t : on écrit -tion, la fin la plus fréquente.', ['explorassion', 'explorasion', 'exploracion']),
    N('u8-oce-102', 1, T, 'Les enfants notent leurs', 'observa…ions', 'observations', 'sur les dauphins.', 'Pense à « observateur », avec un t : on écrit -tion. Au pluriel, on ajoute un s.', ['observassions', 'observasions', 'observacions']),
    N('u8-oce-103', 1, T, 'La', 'naviga…ion', 'navigation', 'est facile quand la mer est calme.', 'Pense à « navigateur », avec un t : on écrit -tion, comme dans « invention ».', ['navigassion', 'navigasion', 'navigacion']),
    N('u8-oce-104', 1, T, 'La', 'protec…ion', 'protection', 'des tortues marines est importante.', 'Pense à « protecteur », avec un t : on écrit -tion. Le t s\'y prononce « s ».', ['protexion', 'protecsion', 'proteccion']),
    N('u8-oce-105', 1, T, 'Le bateau prend la', 'direc…ion', 'direction', 'du phare.', 'Pense à « directeur », avec un t : on écrit -tion, comme dans « adoption ».', ['direxion', 'direcsion', 'direccion']),
    N('u8-oce-106', 1, T, 'Les enfants écoutent avec', 'atten…ion', 'attention', 'le chant des baleines.', 'Pense à « attentif », avec un t : on écrit -tion. Le t s\'y prononce « s ».', ['attension', 'attenssion', 'attencion']),
    N('u8-oce-107', 1, T, 'Pour la', 'décora…ion', 'décoration', 'de la classe, nous collons des coquillages.', 'Pense à « décorateur », avec un t : on écrit -tion, la fin la plus fréquente.', ['décorassion', 'décorasion', 'décoracion']),
    N('u8-oce-108', 1, T, 'Ce soir, une', 'émi…ion', 'émission', 'à la télévision parle des récifs.', 'Ce mot vient d\'« émettre ». Avec les verbes en -mettre, c\'est -ssion, comme « permettre → permission ».', ['émition', 'émision', 'émicion']),
    N('u8-oce-109', 1, T, 'Le capitaine donne la', 'permi…ion', 'permission', 'de monter sur le pont.', 'Ce mot vient de « permettre ». Avec les verbes en -mettre, on écrit -ssion, avec deux s.', ['permition', 'permision', 'permicion']),
    N('u8-oce-110', 1, T, 'Le dauphin a une très bonne', 'vi…ion', 'vision', 'sous l\'eau.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans « télévision ».', ['vition', 'vission', 'vicion']),

    // Palier 2 : saisie, la famille donne la fin
    N('u8-oce-201', 2, T, 'Lina montre sa', 'collec…ion', 'collection', 'de coquillages à toute la classe.', 'Pense à « collectionner », avec un t : on écrit -tion, la fin la plus fréquente.'),
    N('u8-oce-202', 2, T, 'Les baleines font une longue', 'migra…ion', 'migration', 'vers les mers chaudes.', 'Pense aux oiseaux « migrateurs », avec un t : on écrit -tion, comme dans « invention ».'),
    N('u8-oce-203', 2, T, 'Mia ressent une grande', 'émo…ion', 'émotion', 'devant son premier dauphin.', 'Pense à « émotif », avec un t : on écrit -tion. Le t s\'y prononce « s ».'),
    N('u8-oce-204', 2, T, 'Le phoque retient sa', 'respira…ion', 'respiration', 'pendant sa plongée.', 'Pense à « respiratoire », avec un t : on écrit -tion, comme dans « natation ».'),
    N('u8-oce-205', 2, T, 'Le club de voile prépare une', 'anima…ion', 'animation', 'sur la plage.', 'Pense à « animateur », avec un t : on écrit -tion, la fin la plus fréquente.'),
    N('u8-oce-206', 2, T, 'Les visiteurs regardent les méduses avec', 'admira…ion', 'admiration', '.', 'Pense à « admirateur », avec un t : on écrit -tion. Le t s\'y prononce « s ».'),
    N('u8-oce-207', 2, T, 'La', 'créa…ion', 'création', 'du parc marin protège les dauphins de la baie.', 'Pense à « créateur », avec un t : on écrit -tion, comme dans « invention ».'),
    N('u8-oce-208', 2, T, 'La', 'popula…ion', 'population', 'de phoques grandit dans la baie.', 'Aucun verbe n\'aide ici : choisis -tion, la fin la plus fréquente, comme dans « la récréation ».'),
    N('u8-oce-209', 2, T, 'La', 'mi…ion', 'mission', 'des chercheurs est de compter les baleines.', 'C\'est -ssion avec deux s, comme « permission ». Avec un seul s, on entendrait « mizion ».'),
    N('u8-oce-210', 2, T, 'Le capitaine prend la', 'déci…ion', 'décision', 'de rentrer au port avant midi.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « décider », sans t.'),

    // Palier 3 : saisie, familles moins évidentes et -sion après r
    N('u8-oce-301', 3, T, 'Les chercheurs partent en', 'expédi…ion', 'expédition', 'vers les glaces du pôle Sud.', 'Pense à « expéditeur », avec un t : on écrit -tion, la fin la plus fréquente.'),
    N('u8-oce-302', 3, T, 'Cette petite île est la', 'destina…ion', 'destination', 'de notre voyage en bateau.', 'Pense à « destinataire », avec un t : on écrit -tion, comme dans « invention ».'),
    N('u8-oce-303', 3, T, 'Sur le quai, les pêcheurs ont une longue', 'conversa…ion', 'conversation', '.', 'Pas de t dans « converser » : retiens que -tion est la fin la plus fréquente, comme « récréation ».'),
    N('u8-oce-304', 3, T, 'Avec un peu d\'', 'imagina…ion', 'imagination', ', ce rocher ressemble à une baleine.', 'Pense à « imaginatif », avec un t : on écrit -tion, la fin la plus fréquente.'),
    N('u8-oce-305', 3, T, 'La', 'prépara…ion', 'préparation', 'du bateau dure toute la matinée.', 'Pense à « préparatif », avec un t : on écrit -tion, comme dans « addition ».'),
    N('u8-oce-306', 3, T, 'La', 'transmi…ion', 'transmission', 'des messages par radio aide les marins.', 'Ce mot vient de « transmettre ». Avec les verbes en -mettre, on écrit -ssion, avec deux s.'),
    N('u8-oce-307', 3, T, 'Le stage de plongée en', 'immer…ion', 'immersion', 'commence demain matin.', 'Après la lettre r, on écrit souvent -sion, comme dans « une version » ou « une excursion ».'),
    N('u8-oce-308', 3, T, 'Ce voyage en mer est une belle', 'occa…ion', 'occasion', 'de voir des dauphins.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans « décision ».'),
    N('u8-oce-309', 3, T, 'Les marins chargent des', 'provi…ions', 'provisions', 'pour la longue traversée.', 'On entend « zion » : un seul s, comme dans « télévision ». Au pluriel, on ajoute un s.'),
    N('u8-oce-310', 3, T, 'Les plongeurs remontent lentement, sans aucune', 'précipita…ion', 'précipitation', ', pour protéger leurs oreilles.', 'Pense à « se précipiter », avec un t : on écrit -tion, la fin la plus fréquente.'),

    // Palier 4 : pièges (noms courants en -ssion, -sion après n et r)
    N('u8-oce-401', 4, T, 'Hugo a une vraie', 'pa…ion', 'passion', 'pour les bateaux à voile.', 'Piège ! Pas de verbe en -mettre ici, mais « passion » prend -ssion. C\'est un nom très courant à retenir.'),
    N('u8-oce-402', 4, T, 'La plongée près du récif laisse une forte', 'impre…ion', 'impression', '.', 'Piège ! Ce nom très courant prend -ssion. Retiens-le avec « passion » et « discussion ».'),
    N('u8-oce-403', 4, T, 'Après la lecture du Robinson suisse, la classe a une', 'discu…ion', 'discussion', 'sur les naufrages.', 'Piège ! « Discuter » a un t, mais le nom prend -ssion. C\'est un mot à mémoriser.'),
    N('u8-oce-404', 4, T, '« Être comme un poisson dans l\'eau » est une', 'expre…ion', 'expression', 'amusante.', 'Piège ! Pense à « expressif », avec deux s : le nom prend aussi -ssion.'),
    N('u8-oce-405', 4, T, 'Plus tard, Jules veut faire de la plongée sa', 'profe…ion', 'profession', '.', 'Piège ! Pense à « professeur », avec deux s : le nom prend aussi -ssion.'),
    N('u8-oce-406', 4, T, 'Nous lisons une', 'ver…ion', 'version', 'courte de l\'histoire du vieux marin.', 'Piège ! Après la lettre r, on écrit souvent -sion avec un seul s, comme dans « une excursion ».'),
    N('u8-oce-407', 4, T, 'Les', 'dimen…ions', 'dimensions', 'de la baleine bleue sont étonnantes.', 'Piège ! Ici, c\'est -sion avec un seul s, comme dans « une pension », et non -tion. C\'est à mémoriser.'),
    N('u8-oce-408', 4, T, 'Sous l\'eau, le poisson plat donne l\'', 'illu…ion', 'illusion', 'd\'être un caillou.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans « décision ». Attention aux deux l.'),
    N('u8-oce-409', 4, T, 'Sur le bateau, Inès joue des', 'percu…ions', 'percussions', 'pour les passagers.', 'Piège ! « Percuter » a un t, mais le nom prend -ssion. C\'est un mot à mémoriser.'),
    N('u8-oce-410', 4, T, 'Après une longue', 'réfle…ion', 'réflexion', ', Robinson Crusoé décide de construire un bateau pour quitter son île.', 'Piège ! Ici, ni -tion ni -sion : le son « ksion » s\'écrit -xion, comme dans « connexion ». C\'est un mot à mémoriser.')
  ]);
})();
