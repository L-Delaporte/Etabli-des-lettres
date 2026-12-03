/** Thème mystère : phrases des terres 5 à 8 de la route de l'orthographe d'usage. Textes originaux. */
(function () {
  const T = 'mystere';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const H = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, le son est bien net dans le mot
    S('u5-mys-101', 1, T, 'Au bout du jeu de piste, un', 'tré…or', 'trésor', 'attend les jeunes enquêteurs.', 'Entre deux voyelles, un seul s chante « z » : tré-sor. Avec deux s, on lirait « tréssor ».', ['tréssor', 'trézor', 'trécor']),
    S('u5-mys-102', 1, T, 'Sur le mur, un', 'de…in', 'dessin', 'montre où chercher la clé du coffre.', 'On entend « s » entre deux voyelles (e et i) : il faut doubler le s. Avec un seul s, on lirait « dézin ».', ['desin', 'decin', 'deçin']),
    S('u5-mys-103', 1, T, 'Un drôle de bruit vient de la', 'mai…on', 'maison', 'des voisins : c\'est le chat !', 'Entre deux voyelles, un seul s chante « z » : mai-son. Avec deux s, on entendrait « mai-sson ».', ['maisson', 'maizon', 'maicon']),
    S('u5-mys-104', 1, T, 'Le', 'ma…on', 'maçon', 'a trouvé une vieille clé cachée dans le mur.', 'Devant le o, le c ferait « k » : « macon » se lirait « makon ». La cédille lui garde le son « s ».', ['macon', 'masson', 'mason']),
    S('u5-mys-105', 1, T, 'Pour ouvrir le coffre, il faut trouver la bonne', 'combinai…on', 'combinaison', 'de chiffres.', 'Entre deux voyelles (i et o), un seul s chante « z » : combinai-son. Avec deux s, on entendrait « sson ».', ['combinaisson', 'combinaizon', 'combinaiçon']),
    S('u5-mys-106', 1, T, 'Nina range sa loupe dans sa', 'trou…e', 'trousse', 'd\'enquêtrice.', 'On entend « s » entre deux voyelles (ou et e) : il faut ss. Avec un seul s, on lirait « trouze ».', ['trouse', 'trouce', 'trouçe']),
    S('u5-mys-107', 1, T, 'Aujourd\'hui, la', 'le…on', 'leçon', 'parle des codes secrets.', 'Devant le o, le c ferait « k » : « lecon » se lirait « lekon ». La cédille lui garde le son « s ».', ['lecon', 'lesson', 'leson']),
    S('u5-mys-108', 1, T, 'Une', 'ceri…e', 'cerise', 'a disparu du gâteau : qui l\'a mangée ?', 'Entre deux voyelles, un seul s chante « z » : ceri-se. Avec deux s, on lirait « cerisse ».', ['cerisse', 'cerice', 'cerize']),
    S('u5-mys-109', 1, T, 'Ce matin, Tom a', 're…u', 'reçu', 'une lettre écrite en code.', 'Devant le u, il faut une cédille pour que le c chante « s » : reçu. Sans elle, on lirait « reku ».', ['recu', 'ressu', 'resu']),
    S('u5-mys-110', 1, T, 'Derrière le tableau, Léo découvre un', 'pa…age', 'passage', 'étroit.', 'On entend « s » entre deux voyelles (a et a) : il faut doubler le s. Un seul s ferait « pazage ».', ['pasage', 'pacage', 'paçage']),

    // Palier 2 : saisie, mots courants
    S('u5-mys-201', 2, T, 'L\'enquêtrice note chaque', 'indi…e', 'indice', 'dans son petit carnet.', 'Devant le e, le c chante déjà « s » : un indice. Pas besoin de cédille ni de deux s ici.'),
    S('u5-mys-202', 2, T, 'Nous suivons la', 'tra…e', 'trace', 'de pas jusqu\'au fond du jardin.', 'Devant le e, le c fait déjà « s » : une trace. On ne met ni cédille ni deux s.'),
    S('u5-mys-203', 2, T, 'Le coffre s\'ouvre enfin : quelle belle', 'surpri…e', 'surprise', '!', 'On entend « z » entre deux voyelles (i et e) : un seul s suffit. Avec deux s, on lirait « surprisse ».'),
    S('u5-mys-204', 2, T, 'Ce', 'poi…on', 'poisson', 'rouge a changé de bocal pendant la nuit !', 'On entend « s » entre deux voyelles (oi et on) : il faut ss. Avec un seul s, ce serait « poison », un autre mot.'),
    S('u5-mys-205', 2, T, 'Les enquêteurs forment un', '…ercle', 'cercle', 'autour de l\'empreinte.', 'Devant le e, le c chante « s » : un cercle. C\'est un mot à mémoriser, comme « cerise » et « cerf ».'),
    S('u5-mys-206', 2, T, 'Le chat se cache derrière le', 'bui…on', 'buisson', 'du jardin.', 'On entend « s » entre deux voyelles (ui et on) : il faut ss. Avec un seul s, on lirait « buizon ».'),
    S('u5-mys-207', 2, T, 'Nous', 'commen…ons', 'commençons', 'l\'enquête dès le lever du jour.', 'Devant le o, le c ferait « k ». La cédille garde le son « s » de commencer : nous commençons.'),
    S('u5-mys-208', 2, T, 'Une grappe de', 'gro…eilles', 'groseilles', 'a disparu du panier posé sur la table du marché.', 'On entend « z » entre deux voyelles (o et ei) : un seul s suffit, des groseilles. Avec deux s, on lirait « grosseilles ».'),
    S('u5-mys-209', 2, T, 'La', 'pelou…e', 'pelouse', 'garde l\'empreinte d\'une grosse botte.', 'On entend « z » entre deux voyelles (ou et e) : un seul s suffit. Avec ss, on lirait « pelousse ».'),
    S('u5-mys-210', 2, T, 'La', 'boi…on', 'boisson', 'préférée du détective est le chocolat chaud.', 'On entend « s » entre deux voyelles (oi et on) : il faut ss. Avec un seul s, on lirait « boizon ».'),

    // Palier 3 : saisie, mots plus longs
    S('u5-mys-301', 3, T, 'Une lettre', 'mystérieu…e', 'mystérieuse', 'arrive sans timbre ni adresse.', 'On entend « z » entre deux voyelles (eu et e) : un seul s suffit, comme dans « curieuse ».'),
    S('u5-mys-302', 3, T, 'Le message caché se trouve sous la', 'balan…oire', 'balançoire', 'du jardin.', 'Devant le o, le c ferait « k ». La cédille garde le son « s » de balancer : une balançoire.'),
    S('u5-mys-303', 3, T, 'Les jumeaux se', 're…emblent', 'ressemblent', 'tellement qu\'on les confond.', 'On entend « s » entre deux voyelles (e et em) : il faut ss. Avec un seul s, on lirait « rezemblent ».'),
    S('u5-mys-304', 3, T, 'Le', 'magi…ien', 'magicien', 'a fait disparaître le foulard rouge.', 'Devant le i, le c chante « s » : magicien. Pense à « magie » et à « magicienne », de la même famille.'),
    S('u5-mys-305', 3, T, 'L\'enquêteur doit vérifier une', 'adre…e', 'adresse', 'rue des Lilas.', 'On entend « s » entre deux voyelles (e et e) : il faut ss. Avec un seul s, on lirait « adreze ».'),
    S('u5-mys-306', 3, T, 'Il règne un grand', 'silen…e', 'silence', 'pendant que Tom tape le code.', 'Devant le e, le c chante déjà « s » : le silence. Pense à « silencieux », qui garde aussi le c.'),
    S('u5-mys-307', 3, T, 'La détective a un petit', 'soup…on', 'soupçon', ': et si le chat avait emporté la clé ?', 'Devant le o, le c ferait « k ». La cédille lui garde le son « s », même après le p : un soupçon. Pense à « soupçonner ».'),
    S('u5-mys-308', 3, T, 'Le détective', 'aper…oit', 'aperçoit', 'une plume bleue sur le tapis.', 'Devant le o, le c ferait « k ». La cédille garde le son « s » d\'apercevoir : il aperçoit.'),
    S('u5-mys-309', 3, T, 'Après une courte', 'hé…itation', 'hésitation', ', Noé tourne la vieille poignée du grenier.', 'On entend « z » entre deux voyelles (é et i) : un seul s suffit. Pense au verbe « hésiter ».'),
    S('u5-mys-310', 3, T, 'Les enfants mènent une enquête', 'pa…ionnante', 'passionnante', '.', 'On entend « s » entre deux voyelles (a et i) : il faut ss. Pense à « passion », qui a aussi deux s.'),

    // Palier 4 : pièges (dessert / désert, cousin / coussin, un seul s après une consonne)
    S('u5-mys-401', 4, T, 'Le', 'de…ert', 'dessert', 'a disparu du réfrigérateur : qui l\'a mangé ?', 'Piège ! On parle de nourriture et on entend « s » : dessert, avec ss. Le désert, lui, est plein de sable.'),
    S('u5-mys-402', 4, T, 'Le', 'cou…in', 'cousin', 'de Jules adore les jeux de piste.', 'Piège ! On entend « z » : un seul s, cousin. Avec deux s, on lirait « coussin », celui du canapé.'),
    S('u5-mys-403', 4, T, 'L\'enquêteur', 'pen…e', 'pense', 'avoir trouvé la bonne solution.', 'Piège ! Après le n, un seul s suffit pour faire « s » : il pense. On ne double le s qu\'entre deux voyelles.'),
    S('u5-mys-404', 4, T, 'Le détective donne un', 'con…eil', 'conseil', 'aux jeunes enquêteurs.', 'Piège ! Après le n, un seul s fait déjà « s » : un conseil. Doubler le s serait une faute.'),
    S('u5-mys-405', 4, T, 'Les enquêteurs', 'avan…ent', 'avancent', 'sans bruit dans le couloir.', 'Piège ! Devant le e, le c chante déjà « s » : ils avancent. La cédille ne sert que devant a, o, u : nous avançons.'),
    S('u5-mys-406', 4, T, 'Chaque lundi, nous', 're…evons', 'recevons', 'une nouvelle énigme glissée sous la porte du club.', 'Piège ! Devant le e, le c chante déjà « s » : nous recevons, sans cédille. Elle n\'apparaît que devant a, o, u : je reçois, nous avons reçu.'),
    S('u5-mys-407', 4, T, 'Sur le plateau du jeu, le pion avance d\'une', 'ca…e', 'case', '.', 'Piège ! On entend « z » : un seul s, une case. Avec deux s, on lirait « casse », un autre mot.'),
    S('u5-mys-408', 4, T, 'Nous', 'effa…ons', 'effaçons', 'le tableau après avoir trouvé le code.', 'Piège ! Devant le o, le c ferait « k ». La cédille garde le son « s » d\'effacer : nous effaçons.'),
    S('u5-mys-409', 4, T, 'Sous le', 'para…ol', 'parasol', 'rayé de la plage, Lina découvre un message enroulé.', 'Piège ! Entre deux voyelles, un seul s chante d\'habitude « z ». Mais parasol est formé de « para » et de « sol » (le soleil) : le s garde le son « s ».'),
    S('u5-mys-410', 4, T, 'Les enfants', 'pou…ent', 'poussent', 'la vieille porte du grenier.', 'Piège ! On entend « s » entre deux voyelles (ou et e) : il faut ss. Pense à « pousser ».')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g dur ou g doux selon la lettre qui suit
    G('u6-mys-101', 1, T, 'Les enfants partagent un', '…âteau', 'gâteau', 'pour fêter l\'enquête réussie.', 'Devant le a, le g est dur : un gâteau. Pas besoin d\'ajouter un u ni un e.', ['guâteau', 'jâteau', 'geâteau']),
    G('u6-mys-102', 1, T, 'Arsène Lupin a-t-il pris la', 'ba…e', 'bague', 'en argent ?', 'Pour garder un g dur devant le e, on ajoute un u : une bague. Sans lui, on lirait « baje ».', ['bage', 'bagge', 'baghe']),
    G('u6-mys-103', 1, T, 'Le', 'pi…on', 'pigeon', 'voyageur apporte un message codé.', 'Pour garder un g doux devant le o, on glisse un e : un pigeon. Sans lui, on lirait « pigon ».', ['pigon', 'pijon', 'piguon']),
    G('u6-mys-104', 1, T, 'Une', '…irafe', 'girafe', 'en peluche a disparu de la chambre.', 'Devant le i, le g devient doux comme un j : une girafe. Pas besoin d\'ajouter un e.', ['guirafe', 'jirafe', 'gerafe']),
    G('u6-mys-105', 1, T, 'Lou joue un air de', '…itare', 'guitare', 'pour fêter la fin de l\'enquête.', 'Pour garder un g dur devant le i, on ajoute un u : une guitare. Sans lui, on lirait « jitare ».', ['gitare', 'ghitare', 'gétare']),
    G('u6-mys-106', 1, T, 'Nous', 'man…ons', 'mangeons', 'enfin les biscuits retrouvés.', 'Pour garder un g doux devant le o, on glisse un e : nous mangeons. Sans lui, on lirait « mangon ».', ['mangons', 'manjons', 'manguons']),
    G('u6-mys-107', 1, T, 'L\'indice est roulé dans une', 'ba…ette', 'baguette', 'de pain.', 'Pour garder un g dur devant le e, on ajoute un u : une baguette. Sans lui, on lirait « bajette ».', ['bagette', 'bajette', 'baghette']),
    G('u6-mys-108', 1, T, 'Avec une', '…omme', 'gomme', ', Inès efface le faux indice.', 'Devant le o, le g est dur : une gomme. Pas besoin d\'ajouter un u.', ['guomme', 'jomme', 'ghomme']),
    G('u6-mys-109', 1, T, 'Le code est écrit sur la dernière', 'pa…e', 'page', 'du cahier.', 'Devant le e, le g devient doux comme un j : une page. On n\'ajoute rien.', ['pague', 'paje', 'pagge']),
    G('u6-mys-110', 1, T, 'Une', '…outte', 'goutte', 'de peinture bleue mène jusqu\'à la cachette.', 'Devant le o, le g est dur : une goutte. Pas besoin d\'ajouter un u.', ['guoutte', 'joutte', 'ghoutte']),

    // Palier 2 : saisie
    G('u6-mys-201', 2, T, 'Le mouchoir disparu est au fond du panier de', 'lin…e', 'linge', 'sale.', 'Devant le e, le g devient doux comme un j : le linge. On n\'ajoute ni u ni e.'),
    G('u6-mys-202', 2, T, 'Le carnet de', 'voya…e', 'voyage', 'de grand-père contient une carte.', 'Devant le e, le g est doux comme un j : un voyage. On n\'ajoute rien de plus.'),
    G('u6-mys-203', 2, T, 'Le', 'dra…on', 'dragon', 'en papier a disparu du défilé.', 'Devant le o, le g est dur : un dragon. Pas besoin d\'ajouter un u.'),
    G('u6-mys-204', 2, T, 'Le message est écrit dans une', 'lan…e', 'langue', 'inventée par les enfants.', 'Pour garder un g dur devant le e, on ajoute un u : une langue. Sans lui, on lirait « lanje ».'),
    G('u6-mys-205', 2, T, 'Nous', 'na…eons', 'nageons', 'jusqu\'à la bouée où pend l\'indice.', 'Pour garder un g doux devant le o, on glisse un e : nous nageons. Sans lui, on lirait « nagons ».'),
    G('u6-mys-206', 2, T, 'Le détective se met à', '…enoux', 'genoux', 'pour regarder sous le lit.', 'Devant le e, le g devient doux comme un j : à genoux. C\'est un mot à mémoriser avec un g.'),
    G('u6-mys-207', 2, T, 'Sur le mur, quelqu\'un a dessiné une', 'fi…ure', 'figure', 'étrange.', 'Devant le u, le g est dur : une figure. Le u fait partie du son « ure », on n\'ajoute rien.'),
    G('u6-mys-208', 2, T, 'L\'enquêtrice', 'interro…e', 'interroge', 'tous les témoins du jardin.', 'Devant le e, le g devient doux comme un j : elle interroge. On n\'ajoute ni u ni e.'),
    G('u6-mys-209', 2, T, 'Les lettres sont', 'ran…ées', 'rangées', 'dans l\'ordre du code.', 'Devant le é, le g devient doux comme un j : rangées. On n\'ajoute rien.'),
    G('u6-mys-210', 2, T, 'Notre', '…ide', 'guide', 'nous montre le chemin du jeu de piste.', 'Pour garder un g dur devant le i, on ajoute un u : un guide. Sans lui, on lirait « jide ».'),

    // Palier 3 : saisie, e ou u à glisser
    G('u6-mys-301', 3, T, 'Le chien fait un', 'plon…on', 'plongeon', 'pour rattraper la balle perdue.', 'Pour garder un g doux devant le o, on glisse un e : un plongeon. Pense à « plonger ».'),
    G('u6-mys-302', 3, T, 'Nous', 'parta…ons', 'partageons', 'les indices avec toute l\'équipe.', 'Pour garder un g doux devant le o, on glisse un e : nous partageons. Pense à « partager ».'),
    G('u6-mys-303', 3, T, 'Avec ce', 'dé…isement', 'déguisement', ', personne ne reconnaît Hugo.', 'Pour garder un g dur devant le i, on ajoute un u : un déguisement. Pense à « se déguiser ».'),
    G('u6-mys-304', 3, T, 'Le jeune détective', 'voya…ait', 'voyageait', 'en train avec sa loupe.', 'Pour garder un g doux devant le a, on glisse un e : il voyageait. Sans lui, on lirait « voyagait ».'),
    G('u6-mys-305', 3, T, 'Le sac oublié attend au', '…ichet', 'guichet', 'de la gare.', 'Pour garder un g dur devant le i, on ajoute un u : un guichet. Sans lui, on lirait « jichet ».'),
    G('u6-mys-306', 3, T, 'La', 'man…oire', 'mangeoire', 'des oiseaux cache un petit papier plié.', 'Pour garder un g doux devant le o, on glisse un e : une mangeoire. Pense à « manger ».'),
    G('u6-mys-307', 3, T, 'Un brin de', 'mu…et', 'muguet', 'est glissé dans l\'enveloppe.', 'Pour garder un g dur devant le e, on ajoute un u : le muguet. Sans lui, on lirait « mujet ».'),
    G('u6-mys-308', 3, T, 'Les détectives', 'diri…aient', 'dirigeaient', 'les recherches dans le parc.', 'Pour garder un g doux devant le a, on glisse un e : ils dirigeaient. Pense à « diriger ».'),
    G('u6-mys-309', 3, T, 'Le témoin sirote une', 'oran…ade', 'orangeade', 'fraîche en racontant ce qu\'il a vu sur la place.', 'Pour garder le g doux d\'« orange » devant le a, on glisse un e : une orangeade. Sans lui, on lirait « orangade ».'),
    G('u6-mys-310', 3, T, 'Un vieux', 'bou…oir', 'bougeoir', 'éclaire le plan du grenier.', 'Pour garder un g doux devant le o, on glisse un e : un bougeoir. Pense à « bougie ».'),

    // Palier 4 : pièges (u muet mais indispensable, e glissé, g déjà dur ou déjà doux)
    G('u6-mys-401', 4, T, 'Un', '…ai', 'geai', 'aux ailes tachetées de bleu observe les enquêteurs depuis la branche du chêne.', 'Piège ! Devant le a, le g serait dur, comme dans « gai ». On glisse un e pour garder le son « j » : un geai, l\'oiseau.'),
    G('u6-mys-402', 4, T, 'Après la longue enquête, Paul est', 'fati…é', 'fatigué', 'mais très heureux.', 'Piège ! On n\'entend pas le u, mais sans lui le g serait doux devant é : fatigué, comme « fatigue ».'),
    G('u6-mys-403', 4, T, 'Les enquêteurs', 'distin…ent', 'distinguent', 'une lumière au fond du jardin.', 'Piège ! Le u ne s\'entend pas, mais il garde le g dur devant le e : ils distinguent.'),
    G('u6-mys-404', 4, T, 'Le', 'lé…ume', 'légume', 'disparu de la soupe était une carotte.', 'Piège ! Devant le u, le g est déjà dur : un légume. Ajouter un autre u serait une faute.'),
    G('u6-mys-405', 4, T, 'Le', 'lan…age', 'langage', 'des signes aide à passer le code en silence.', 'Piège ! Devant le a, le g est déjà dur : le langage. On n\'ajoute pas de u, même si on écrit « langue ».'),
    G('u6-mys-406', 4, T, 'Après une', 'gor…ée', 'gorgée', 'de jus, Inès relit l\'indice.', 'Piège ! Devant le é, le g est déjà doux : une gorgée. On n\'ajoute ni u ni e.'),
    G('u6-mys-407', 4, T, 'Dans la poche de son', '…ilet', 'gilet', ', Malo trouve un code.', 'Piège ! Devant le i, le g est déjà doux comme un j : un gilet. On n\'écrit ni j ni gu.'),
    G('u6-mys-408', 4, T, 'Les', '…irlandes', 'guirlandes', 'du sapin cachent une petite enveloppe.', 'Piège ! On entend un g dur devant le i : il faut gu. Sans le u, on lirait « jirlandes ».'),
    G('u6-mys-409', 4, T, 'L\'équipe', 'navi…e', 'navigue', 'sur l\'étang pour retrouver le bateau perdu.', 'Piège ! Le u ne s\'entend pas, mais il garde le g dur devant le e : elle navigue.'),
    G('u6-mys-410', 4, T, 'Une', 'ai…ille', 'aiguille', 'de pin, piquée dans le cachet de cire, sert de signal secret.', 'Piège ! Ici, le u se prononce : ai-gu-ille. On écrit quand même gu devant le i pour garder le g dur, comme dans guitare.')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, ph, th, y, ch et h des mots savants
    H('u7-mys-101', 1, T, 'Le détective prend une', '…oto', 'photo', 'de chaque empreinte.', 'Dans photo, le ph se prononce « f ». Pense à « photographe », de la même famille, qui garde le ph.', ['foto', 'fotho', 'ffoto']),
    H('u7-mys-102', 1, T, 'Les enquêteurs avancent dans un', 'labyrin…e', 'labyrinthe', 'de haies.', 'Le th se prononce « t » : labyrinthe. C\'est un mot savant venu du grec, à mémoriser avec son th.', ['labyrinte', 'labyrintte', 'labyrinfe']),
    H('u7-mys-103', 1, T, 'Le costume de pirate a disparu du', '…éâtre', 'théâtre', 'de l\'école.', 'Le th se prononce « t » : théâtre. Pense à « théâtral », de la même famille, qui garde le th.', ['téâtre', 'ttéâtre', 'tthéâtre']),
    H('u7-mys-104', 1, T, 'La', '…orale', 'chorale', 'chante pendant que les enfants cherchent la partition.', 'Ici, ch se prononce « k » : une chorale. C\'est un mot savant, à mémoriser comme « orchestre ».', ['korale', 'corale', 'qorale']),
    H('u7-mys-105', 1, T, 'Le code secret suit le', 'r…thme', 'rythme', 'de la musique.', 'Ici, le son « i » s\'écrit y, une lettre venue du grec : rythme. Pense à « rythmique ».', ['rithme', 'rhythme', 'ritme']),
    H('u7-mys-106', 1, T, 'Le rendez-vous est fixé à huit', '…eures', 'heures', 'devant la bibliothèque.', 'Le h du début ne se prononce pas, mais il s\'écrit : huit heures. Pense à « horaire ».', ['eures', 'euhres', 'heurres']),
    H('u7-mys-107', 1, T, 'Le', '…armacien', 'pharmacien', 'a retrouvé le parapluie oublié.', 'Le ph se prononce « f » : pharmacien. Pense à « pharmacie », de la même famille, qui garde le ph.', ['farmacien', 'fharmacien', 'ffarmacien']),
    H('u7-mys-108', 1, T, 'Sherlock Holmes propose une', 'h…pothèse', 'hypothèse', 'pour expliquer la disparition.', 'Ici, le son « i » s\'écrit y, une lettre venue du grec : hypothèse. C\'est un mot savant à mémoriser.', ['hipothèse', 'hhypothèse', 'hiypothèse']),
    H('u7-mys-109', 1, T, 'Grâce à une loupe, le', 'm…stère', 'mystère', 'est enfin résolu.', 'Ici, le son « i » s\'écrit y : mystère. Pense à « mystérieux », de la même famille, qui garde le y.', ['mistère', 'mysstère', 'miystère']),
    H('u7-mys-110', 1, T, 'Le chien qui a retrouvé la balle est le', '…éros', 'héros', 'du jour.', 'Le h du début s\'écrit même s\'il ne s\'entend pas : le héros. Pense à « héroïne », de la même famille.', ['théros', 'hhéros', 'ééros']),

    // Palier 2 : saisie
    H('u7-mys-201', 2, T, 'Le code est caché dans un livre de la', 'biblio…èque', 'bibliothèque', '.', 'Le th se prononce « t » : bibliothèque. C\'est un mot savant venu du grec, à mémoriser avec son th.'),
    H('u7-mys-202', 2, T, 'Le', 'st…lo', 'stylo', 'bleu de Clara a disparu de son bureau.', 'Ici, le son « i » s\'écrit y : un stylo. C\'est un mot à mémoriser, comme « style ».'),
    H('u7-mys-203', 2, T, 'Le', '…ibou', 'hibou', 'en peluche se cachait sur l\'armoire.', 'Le h du début ne s\'entend pas, mais il s\'écrit : un hibou. On dit « le hibou » : h aspiré.'),
    H('u7-mys-204', 2, T, 'Le message commence par la lettre A de l\'', 'al…abet', 'alphabet', '.', 'Le ph se prononce « f » : alphabet. Pense à « alphabétique », de la même famille, qui garde le ph.'),
    H('u7-mys-205', 2, T, 'Un', 'é…o', 'écho', 'répond à Lisa dans la grotte du jeu de piste.', 'Ici, ch se prononce « k » : un écho. C\'est un mot savant venu du grec, à mémoriser.'),
    H('u7-mys-206', 2, T, 'Le', 'p…jama', 'pyjama', 'rayé de Max a disparu du séchoir.', 'Ici, le son « i » s\'écrit y : un pyjama. C\'est un mot à mémoriser avec son y.'),
    H('u7-mys-207', 2, T, 'La lumière du', '…are', 'phare', 'guide les enquêteurs sur la plage.', 'Le ph se prononce « f » : un phare. C\'est un mot savant, à mémoriser comme « phoque ».'),
    H('u7-mys-208', 2, T, 'L\'', '…orloge', 'horloge', 'du salon s\'est arrêtée à midi pile.', 'Le h du début ne se prononce pas, mais il s\'écrit : l\'horloge. Pense à « horloger ».'),
    H('u7-mys-209', 2, T, 'Une', 'pan…ère', 'panthère', 'en peluche est cachée derrière les rideaux.', 'Le th se prononce « t » : une panthère. C\'est un mot savant venu du grec, à mémoriser avec son th.'),
    H('u7-mys-210', 2, T, 'L\'', 'or…estre', 'orchestre', 'joue pendant la grande chasse au trésor.', 'Ici, ch se prononce « k » : un orchestre. C\'est un mot savant, à mémoriser comme « chorale ».'),

    // Palier 3 : saisie, mots plus longs
    H('u7-mys-301', 3, T, 'La carte au trésor est rangée dans le livre de', 'géogra…ie', 'géographie', '.', 'Le ph se prononce « f » : géographie. Pense à « graphique », qui contient aussi -graph-.'),
    H('u7-mys-302', 3, T, 'L\'', 'ar…éologue', 'archéologue', 'retrouve une pièce de monnaie très ancienne.', 'Ici, ch se prononce « k » : archéologue. Pense à « archéologie », de la même famille.'),
    H('u7-mys-303', 3, T, 'Le', 's…mbole', 'symbole', 'dessiné sur la porte montre le chemin.', 'Ici, le son « i » s\'écrit y : un symbole. Pense à « symbolique », de la même famille, qui garde le y.'),
    H('u7-mys-304', 3, T, 'Un', 'tro…ée', 'trophée', 'doré a disparu de la vitrine du club.', 'Le ph se prononce « f » : un trophée. C\'est un mot savant venu du grec, à mémoriser avec son ph.'),
    H('u7-mys-305', 3, T, 'La', 'p…ramide', 'pyramide', 'de cartes cache un petit papier.', 'Ici, le son « i » s\'écrit y : une pyramide. C\'est un mot savant, à mémoriser avec son y.'),
    H('u7-mys-306', 3, T, 'Dans Le Fantôme de Canterville, chez les Otis, l\'', 'atmos…ère', 'atmosphère', 'reste joyeuse malgré le spectre.', 'Le ph se prononce « f » : atmosphère. C\'est un mot savant venu du grec, qui contient « sphère ».'),
    H('u7-mys-307', 3, T, 'L\'', 'or…ographe', 'orthographe', 'du message codé est pleine de fautes exprès.', 'Le th se prononce « t » : orthographe. C\'est un mot savant venu du grec, à mémoriser avec son th.'),
    H('u7-mys-308', 3, T, 'Dans le bocal, les enfants découvrent une', '…rysalide', 'chrysalide', 'de papillon.', 'Ici, ch se prononce « k » : une chrysalide. C\'est un mot savant, à mémoriser comme « chorale ».'),
    H('u7-mys-309', 3, T, 'Le', 'ma…ématicien', 'mathématicien', 'résout l\'énigme des nombres.', 'Le th se prononce « t » : mathématicien. Pense à « mathématiques », de la même famille.'),
    H('u7-mys-310', 3, T, 'La tache d\'encre n\'est pas une', 'catastro…e', 'catastrophe', ': elle dessine la forme d\'une clé !', 'Le ph se prononce « f » : catastrophe. C\'est un mot savant venu du grec, à mémoriser avec son ph.'),

    // Palier 4 : pièges (ch qui ne fait pas « k », h muet ou aspiré, y et th cachés)
    H('u7-mys-401', 4, T, 'Le', '…ocolat', 'chocolat', 'a disparu du placard : qui est le gourmand ?', 'Piège ! Ici, ch se prononce « ch », pas « k » : le chocolat. Ce n\'est pas un mot savant.'),
    H('u7-mys-402', 4, T, 'Le', '…œur', 'chœur', 'de l\'école chante pendant que les détectives fouillent les coulisses.', 'Piège ! On parle des chanteurs : le chœur, avec un ch qui se prononce « k », comme dans chorale. Le cœur, sans h, bat dans la poitrine.'),
    H('u7-mys-403', 4, T, 'Les', '…érissons', 'hérissons', 'du jardin ont caché les pommes tombées.', 'Piège ! Le h ne s\'entend pas, mais il empêche la liaison : les hérissons. C\'est un h aspiré.'),
    H('u7-mys-404', 4, T, 'Avec son', 'r…ume', 'rhume', ', le chien renifle moins bien les indices.', 'Piège ! Le h après le r ne s\'entend pas, mais il s\'écrit : un rhume. C\'est un mot à mémoriser.'),
    H('u7-mys-405', 4, T, 'Le détective a une', 'te…nique', 'technique', 'secrète pour retrouver les objets perdus.', 'Piège ! Ici, ch se prononce « k » : technique. Pense à « technicien », de la même famille.'),
    H('u7-mys-406', 4, T, 'L\'', 'a…lète', 'athlète', 'a retrouvé sa médaille sous le banc.', 'Piège ! Le th se prononce « t » : un athlète. Pense à « athlétisme », de la même famille.'),
    H('u7-mys-407', 4, T, 'Le nouveau voisin est très', 's…mpathique', 'sympathique', ': il aide à chercher le chat.', 'Piège ! Le son « in » s\'écrit ici ym : sympathique, avec un y venu du grec. Retiens « sympa ».'),
    H('u7-mys-408', 4, T, 'Un', 'c…gne', 'cygne', 'blanc nage autour du bateau perdu sur le lac.', 'Piège ! L\'oiseau du lac s\'écrit avec un y : un cygne. Le « signe » avec un i, c\'est une marque.'),
    H('u7-mys-409', 4, T, 'Les enquêteurs crient de joie avec', 'en…ousiasme', 'enthousiasme', '.', 'Piège ! Le th se prononce « t » : enthousiasme. C\'est un mot savant venu du grec, à mémoriser.'),
    H('u7-mys-410', 4, T, 'Le ballon perdu était au fond du', 'g…mnase', 'gymnase', '.', 'Piège ! Le son « i » s\'écrit ici y : gymnase. Pense à « gymnastique », de la même famille.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion, -ssion ou -sion
    N('u8-mys-101', 1, T, 'Les enfants cherchent la', 'solu…', 'solution', 'de l\'énigme.', 'C\'est -tion, la fin la plus fréquente : la solution. Le t s\'y prononce « s », comme dans addition.', ['solusion', 'solussion', 'solucion']),
    N('u8-mys-102', 1, T, 'Lina a une', 'mi…', 'mission', ': retrouver le doudou perdu.', 'Mission s\'écrit avec ss, comme permission. Avec un seul s, on entendrait « zion ». À mémoriser.', ['mition', 'mision', 'micion']),
    N('u8-mys-103', 1, T, 'Le détective pose une', 'ques…', 'question', 'à chaque témoin.', 'C\'est -tion, la fin la plus fréquente : une question. Pense à « questionner », qui garde le t.', ['quession', 'quesion', 'quescion']),
    N('u8-mys-104', 1, T, 'Pour suivre la piste, il faut faire très', 'atten…', 'attention', '.', 'Pense à « attentif », qui contient un t : on écrit donc attention, avec -tion.', ['attension', 'attenssion', 'attencion']),
    N('u8-mys-105', 1, T, 'Une', 'déci…', 'décision', 'rapide permet de retrouver le chat.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « décider ».', ['décition', 'décission', 'décicion']),
    N('u8-mys-106', 1, T, 'Grâce à son', 'imagina…', 'imagination', ', Léa invente un nouveau code secret.', 'C\'est -tion, la fin la plus fréquente : l\'imagination, comme la récréation. Le t s\'y prononce « s ».', ['imaginasion', 'imaginassion', 'imaginacion']),
    N('u8-mys-107', 1, T, 'Pour monter au grenier, il faut la', 'permi…', 'permission', 'de grand-mère.', 'Le verbe est « permettre » : avec les verbes en -mettre, c\'est -ssion. On écrit donc permission.', ['permition', 'permision', 'permicion']),
    N('u8-mys-108', 1, T, 'Une longue', 'discu…', 'discussion', 'permet de trier tous les indices.', 'Discussion fait partie des noms courants en -ssion, comme passion. Discuter a un t, mais retiens bien ss ici.', ['discution', 'discusion', 'discucion']),
    N('u8-mys-109', 1, T, 'La', 'direc…', 'direction', 'de la flèche indique la cachette.', 'C\'est -tion, la fin la plus fréquente : la direction. Pense à « directeur », qui contient un t.', ['direcsion', 'direcssion', 'direccion']),
    N('u8-mys-110', 1, T, 'À la', 'télévi…', 'télévision', ', on parle du chat retrouvé sur le toit.', 'On entend « zion » : c\'est -sion avec un seul s, comme la télévision. Pense à « vision ».', ['télévition', 'télévission', 'télévicion']),

    // Palier 2 : saisie
    N('u8-mys-201', 2, T, 'Les enquêteurs écrivent leur', 'observa…', 'observation', 'dans un carnet.', 'C\'est -tion, la fin la plus fréquente : une observation, comme la récréation.'),
    N('u8-mys-202', 2, T, 'Tom range sa', 'collec…', 'collection', 'de loupes sur l\'étagère.', 'C\'est -tion, la fin la plus fréquente : une collection. Pense à « collectionner ».'),
    N('u8-mys-203', 2, T, 'Le code secret est une', 'addi…', 'addition', 'de trois nombres.', 'C\'est -tion, la fin la plus fréquente : une addition. Le t s\'y prononce « s ».'),
    N('u8-mys-204', 2, T, 'L\'enquêtrice donne une', 'explica…', 'explication', 'claire à toute la classe.', 'C\'est -tion, la fin la plus fréquente : une explication, comme une invention.'),
    N('u8-mys-205', 2, T, 'La', 'conversa…', 'conversation', 'des deux amis donne un nouvel indice.', 'C\'est -tion, la fin la plus fréquente : une conversation. Le t s\'y prononce « s ».'),
    N('u8-mys-206', 2, T, 'Le parapluie oublié attend à la', 'sta…', 'station', 'de métro.', 'C\'est -tion, la fin la plus fréquente : une station. Pense à « stationner », qui garde le t.'),
    N('u8-mys-207', 2, T, 'Une', 'invita…', 'invitation', 'sans nom arrive dans le courrier.', 'Le verbe est « inviter » : il contient un t, donc on écrit -tion. Une invitation.'),
    N('u8-mys-208', 2, T, 'Les yeux pleins d\'', 'émo…', 'émotion', ', Rose retrouve son ours en peluche.', 'C\'est -tion, la fin la plus fréquente : l\'émotion. Le t s\'y prononce « s ».'),
    N('u8-mys-209', 2, T, 'Lili choisit la meilleure', 'posi…', 'position', 'pour surveiller la porte du jardin.', 'C\'est -tion, la fin la plus fréquente : une position. Pense à « positionner ».'),
    N('u8-mys-210', 2, T, 'La', 'réac…', 'réaction', 'de Noé est très drôle quand il trouve le cadeau.', 'Le verbe est « réagir », mais réaction s\'écrit avec -tion, la fin la plus fréquente.'),

    // Palier 3 : saisie, mots plus longs
    N('u8-mys-301', 3, T, 'Pour ouvrir la malle, il faut suivre les', 'instruc…', 'instructions', 'du carnet.', 'C\'est -tion, la fin la plus fréquente : des instructions. Pense à « instructeur », qui a un t.'),
    N('u8-mys-302', 3, T, 'Le club prépare une', 'exposi…', 'exposition', 'de loupes anciennes.', 'C\'est -tion, la fin la plus fréquente : une exposition. Le t s\'y prononce « s ».'),
    N('u8-mys-303', 3, T, 'L\'enquêteur fait une', 'déduc…', 'déduction', 'grâce aux miettes sur la table.', 'C\'est -tion, la fin la plus fréquente : une déduction, comme une direction.'),
    N('u8-mys-304', 3, T, 'La', 'dispari…', 'disparition', 'du chapeau de papi reste une énigme.', 'C\'est -tion, la fin la plus fréquente : la disparition, comme l\'apparition.'),
    N('u8-mys-305', 3, T, 'Hugo écrit la', 'descrip…', 'description', 'du sac perdu.', 'C\'est -tion, la fin la plus fréquente : une description. Le t s\'y prononce « s ».'),
    N('u8-mys-306', 3, T, 'Le jeu de piste est une', 'excur…', 'excursion', 'dans les bois.', 'Après le r, on trouve aussi -sion : une excursion. C\'est la même fin que dans « version ».'),
    N('u8-mys-307', 3, T, 'Les enquêteurs emportent des', 'provi…', 'provisions', 'pour la longue chasse au trésor.', 'On entend « zion » : c\'est -sion avec un seul s. Des provisions, comme une décision.'),
    N('u8-mys-308', 3, T, 'Ce dessin est une', 'illu…', 'illusion', 'd\'optique : le vase devient deux visages.', 'On entend « zion » : c\'est -sion avec un seul s. Une illusion, comme la télévision.'),
    N('u8-mys-309', 3, T, 'Il faut une grande', 'préci…', 'précision', 'pour dessiner le plan du grenier.', 'On entend « zion » : c\'est -sion avec un seul s. Pense à « précis » et à « préciser ».'),
    N('u8-mys-310', 3, T, 'Les détectives notent la', 'conclu…', 'conclusion', 'de leur enquête.', 'On entend « zion » : c\'est -sion avec un seul s. Une conclusion, comme une décision.'),

    // Palier 4 : pièges (noms courants en -ssion, -sion après r, -tion à ne pas confondre)
    N('u8-mys-401', 4, T, 'Ce portrait aux yeux malins donne une drôle d\'', 'impre…', 'impression', '.', 'Piège ! Impression fait partie des noms courants en -ssion. Pense à « impressionnant », qui garde ss.'),
    N('u8-mys-402', 4, T, 'Dans la salle, la', 'ten…', 'tension', 'monte au moment d\'ouvrir le coffre.', 'Piège ! On pense à attention, mais la tension s\'écrit -sion, comme la pension. À mémoriser.'),
    N('u8-mys-403', 4, T, 'La nouvelle', 'ver…', 'version', 'du code est plus facile à lire.', 'Piège ! Après le r, on trouve aussi -sion : une version. Retiens-la avec « excursion ».'),
    N('u8-mys-404', 4, T, 'Sa', 'compréhen…', 'compréhension', 'rapide du code secret impressionne toute l\'équipe.', 'Piège ! Après le n, on trouve parfois -sion : la compréhension, comme la tension. Pense à « compréhensible », qui garde le s.'),
    N('u8-mys-405', 4, T, 'L\'enquêtrice a une bonne', 'intui…', 'intuition', ': le chat est dans l\'armoire !', 'Piège ! On entend « sion », mais intuition finit par -tion, la fin la plus fréquente. Pense à « intuitif ».'),
    N('u8-mys-406', 4, T, 'Zoé a l\'', 'inten…', 'intention', 'de résoudre l\'énigme avant midi.', 'Piège ! On pourrait écrire -sion, mais intention s\'écrit -tion, comme attention. Pense à « intentionnel ».'),
    N('u8-mys-407', 4, T, 'Les jumeaux portent le même pull : quelle', 'confu…', 'confusion', '!', 'Piège ! On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « confondre » et à « confus ».'),
    N('u8-mys-408', 4, T, 'Les enfants écoutent une', 'émi…', 'émission', 'de radio sur les codes secrets.', 'Piège ! Le verbe est « émettre » : avec les verbes en -mettre, c\'est -ssion. Une émission.'),
    N('u8-mys-409', 4, T, 'Pour cette', 'occa…', 'occasion', ', Max sort sa plus belle loupe.', 'Piège ! On entend « zion » : c\'est -sion avec un seul s. Une occasion, comme une décision.'),
    N('u8-mys-410', 4, T, 'La', 'transmi…', 'transmission', 'du message se fait avec une lampe.', 'Piège ! Le verbe est « transmettre » : avec les verbes en -mettre, c\'est -ssion. Une transmission.')
  ]);
})();
