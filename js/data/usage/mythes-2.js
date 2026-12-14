/** Thème mythes : phrases des terres 5 à 8 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'mythes';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const K = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, s, ss, c ou ç
    S('u5-myt-101', 1, T, 'Le vieux barde Väinämöinen enchante le monde par sa', 'mu…ique', 'musique', '.', 'On entend « z » entre deux voyelles : un seul s suffit, comme dans « une rose ».', ['mussique', 'muzique', 'muçique']),
    S('u5-myt-102', 1, T, 'Artémis, sœur d\'Apollon, est la déesse de la', 'cha…e', 'chasse', '.', 'On entend « s » entre deux voyelles : il faut doubler le s. Avec un seul s, on lirait « chaze ».', ['chase', 'chace', 'chaçe']),
    S('u5-myt-103', 1, T, 'Athéna protège la', 'sage…e', 'sagesse', 'et l\'intelligence.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « sageze ».', ['sagese', 'sagece', 'sageçe']),
    S('u5-myt-104', 1, T, 'Éos, la déesse de l\'aurore, a des doigts couleur de', 'ro…e', 'rose', '.', 'On entend « z » entre deux voyelles : un seul s chante « z ». C\'est l\'exemple de la carte : une rose.', ['rosse', 'roce', 'roze']),
    S('u5-myt-105', 1, T, 'Héraclès est célèbre dans toute la Grèce pour sa', 'for…e', 'force', '.', 'Devant e, le c fait « s » tout seul : la force. Pense à « forcer », qui garde le c.', ['forse', 'forsse', 'forçe']),
    S('u5-myt-106', 1, T, 'Le jeune Hermès est un', 'gar…on', 'garçon', 'malin : bébé, il invente la lyre.', 'Devant o, le c ferait « k ». Pour garder le son « s », il lui faut une cédille : un garçon.', ['garcon', 'garsson', 'garson']),
    S('u5-myt-107', 1, T, 'Râ est le grand dieu égyptien du', '…oleil', 'soleil', '.', 'Au début d\'un mot, un seul s suffit pour faire « s » : le soleil, comme un sac.', ['ssoleil', 'çoleil', 'coleil']),
    S('u5-myt-108', 1, T, 'Pour les Grecs, le mont Olympe est la', 'mai…on', 'maison', 'des dieux.', 'On entend « z » entre deux voyelles : un seul s. Avec deux s, on lirait « maisson ».', ['maisson', 'maiçon', 'maizon']),
    S('u5-myt-109', 1, T, 'Avec ses sandales ailées, Hermès vole à toute', 'vite…e', 'vitesse', '.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « viteze ».', ['vitese', 'vitece', 'viteçe']),
    S('u5-myt-110', 1, T, 'Athènes est la', '…ité', 'cité', 'protégée par la déesse Athéna.', 'Devant i, le c fait « s » : une cité. C\'est un mot à mémoriser, comme une cigale ou une cerise.', ['sité', 'ssité', 'çité']),

    // Palier 2 : saisie, le son s'entend bien
    S('u5-myt-201', 2, T, 'Déméter veille sur les champs et sur la', 'moi…on', 'moisson', 'du blé.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « moizon ».'),
    S('u5-myt-202', 2, T, 'Orphée chante une', 'chan…on', 'chanson', 'si belle que les arbres l\'écoutent.', 'Après la consonne n, un seul s suffit pour faire « s » : une chanson, comme une danse.'),
    S('u5-myt-203', 2, T, 'Sur ce', 'va…e', 'vase', 'grec, on voit Athéna avec sa lance.', 'On entend « z » entre deux voyelles : un seul s suffit. Avec deux s, on lirait « vasse ».'),
    S('u5-myt-204', 2, T, 'Sur les peintures, le dieu Horus a un', 'vi…age', 'visage', 'de faucon.', 'On entend « z » entre deux voyelles : un seul s. Avec deux s, on écrirait « vissage », un autre mot.'),
    S('u5-myt-205', 2, T, 'Hébé, la fille de Zeus, veille sur la', 'jeune…e', 'jeunesse', 'des dieux.', 'On entend « s » entre deux voyelles : il faut deux s, comme dans « sagesse » ou « vitesse ».'),
    S('u5-myt-206', 2, T, 'Le grand arbre Yggdrasil possède trois énormes', 'ra…ines', 'racines', '.', 'Devant i, le c fait « s » tout seul : des racines. Pas besoin de cédille devant e, i, y.'),
    S('u5-myt-207', 2, T, 'Odin demande souvent', 'con…eil', 'conseil', 'au sage Mimir.', 'Après la consonne n, un seul s suffit pour faire « s » : un conseil. Deux s seraient inutiles.'),
    S('u5-myt-208', 2, T, 'Zeus est le plus', 'pui…ant', 'puissant', 'des dieux de l\'Olympe.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « puizant ».'),
    S('u5-myt-209', 2, T, 'Au', 'mu…ée', 'musée', ', les élèves admirent une statue d\'Aphrodite.', 'On entend « z » entre deux voyelles : un seul s. Le mot vient des Muses, qui s\'écrivent aussi avec un s.'),
    S('u5-myt-210', 2, T, 'La déesse nordique Sif a de belles', 'tre…es', 'tresses', 'couleur d\'or.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « trèzes ».'),

    // Palier 3 : saisie, c, ç et le son « z »
    S('u5-myt-301', 3, T, 'Le char d\'Apollon est parfois tiré par des', '…ygnes', 'cygnes', 'blancs.', 'Devant y, le c fait « s » : un cygne. C\'est un mot à mémoriser, l\'exemple de la carte.'),
    S('u5-myt-302', 3, T, 'Persée', 're…oit', 'reçoit', 'un bouclier brillant de la part d\'Athéna.', 'Devant o, le c ferait « k ». Il faut une cédille pour garder le son « s » de recevoir : il reçoit.'),
    S('u5-myt-303', 3, T, 'Les Grecs racontent la', 'nai…ance', 'naissance', 'd\'Apollon sur l\'île de Délos.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « nèzance ».'),
    S('u5-myt-304', 3, T, 'Le dieu égyptien Khonsu porte un', 'croi…ant', 'croissant', 'de lune sur la tête.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « croizant ».'),
    S('u5-myt-305', 3, T, 'Grâce à Déméter, les fruits', 'mûri…ent', 'mûrissent', 'sous le soleil de l\'été.', 'On entend « s » entre deux voyelles : il faut deux s, comme dans « ils grandissent ». Avec un seul, on lirait « mûrizent ».'),
    S('u5-myt-306', 3, T, 'Thor', 'lan…ait', 'lançait', 'son marteau, qui revenait toujours dans sa main.', 'Devant a, le c ferait « k ». Pour garder le son « s » de lancer, on met une cédille : il lançait.'),
    S('u5-myt-307', 3, T, 'Artémis', 'care…e', 'caresse', 'doucement la tête d\'une biche.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « carèze ».'),
    S('u5-myt-308', 3, T, 'Pandore, trop', 'curieu…e', 'curieuse', ', soulève le couvercle de la jarre ; au fond, il reste l\'espérance.', 'On entend « z » entre deux voyelles : un seul s, comme dans tous les féminins en -euse : curieuse, heureuse.'),
    S('u5-myt-309', 3, T, 'Héraclès porte une lourde', 'ma…ue', 'massue', 'en bois d\'olivier.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « mazue ».'),
    S('u5-myt-310', 3, T, 'Héraclès accomplit douze travaux, chacun plus difficile que le', 'pré…édent', 'précédent', '.', 'Devant é, le c fait « s » tout seul : précédent, de la famille de « précéder ». Pas de cédille devant e, i, y.'),

    // Palier 4 : pièges, une lettre de plus change tout
    S('u5-myt-401', 4, T, 'Ulysse est connu pour sa', 'ru…e', 'ruse', 'et son intelligence.', 'Piège ! On entend « z » : un seul s. Avec deux s, on écrirait « russe », un tout autre mot.'),
    S('u5-myt-402', 4, T, 'Pour le', 'de…ert', 'dessert', ', Léa goûte un gâteau au miel, comme ceux qu\'on offrait aux dieux grecs.', 'Piège ! On entend « s » : deux s, un dessert. Avec un seul s et un accent, on écrirait « désert », une étendue de sable.'),
    S('u5-myt-403', 4, T, 'Du bateau, les marins d\'Ulysse', 'aper…evaient', 'apercevaient', 'enfin les côtes d\'Ithaque.', 'Piège ! Devant e, le c fait déjà « s » : pas de cédille. On en met une seulement devant a, o, u : il aperçoit.'),
    S('u5-myt-404', 4, T, 'Asclépios, le fils d\'Apollon, savait même', 're…usciter', 'ressusciter', 'les morts.', 'Piège ! On entend « s » après re- : il faut deux s. Plus loin, le son « s » s\'écrit sc, comme dans « science ».'),
    S('u5-myt-405', 4, T, 'Chaque soir, nous', 'commen…ions', 'commencions', 'un nouveau chapitre de l\'Odyssée.', 'Piège ! Devant i, le c fait déjà « s » : pas de cédille, même si l\'on écrit « nous commençons » devant o.'),
    S('u5-myt-406', 4, T, 'Sous un', 'para…ol', 'parasol', ', Inès lit la légende d\'Icare et de son père Dédale.', 'Piège ! Un seul s entre deux voyelles, et pourtant on entend « s » : c\'est « para » + « sol », le soleil, comme dans « tournesol ».'),
    S('u5-myt-407', 4, T, 'Zeus est', 'a…is', 'assis', 'sur un trône d\'or.', 'Piège ! On entend « s » entre deux voyelles : deux s. Avec un seul, on lirait « azi ».'),
    S('u5-myt-408', 4, T, 'Triton, mi-homme mi-', 'poi…on', 'poisson', ', souffle dans un coquillage pour calmer la mer.', 'Piège ! On entend « s » : deux s, un poisson. Avec un seul s, on entendrait « z » et on écrirait « poison », un tout autre mot.'),
    S('u5-myt-409', 4, T, 'Icare', 'dé…obéit', 'désobéit', 'à son père et vole trop près du soleil.', 'Piège ! Après dé-, un seul s entre deux voyelles chante « z » : désobéir, comme « désordre ». Deux s feraient « s ».'),
    S('u5-myt-410', 4, T, 'Ariane, la', 'prince…e', 'princesse', 'de Crète, aide Thésée à sortir du labyrinthe.', 'Piège ! Le c fait « s » devant e, mais à la fin on entend « s » entre deux voyelles : il faut deux s.')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g, ge ou gu
    G('u6-myt-101', 1, T, 'Poséidon soulève les', 'va…es', 'vagues', 'de la mer avec son trident.', 'Devant e, le g serait doux. Pour garder le son dur, on ajoute un u : des vagues.', ['vages', 'vagges', 'vaghes']),
    G('u6-myt-102', 1, T, 'Hermès est le', '…ide', 'guide', 'des voyageurs sur les routes.', 'Devant i, le g serait doux comme un j. Pour garder le son dur, on ajoute un u : un guide.', ['gide', 'ghide', 'jide']),
    G('u6-myt-103', 1, T, 'Thésée montre un grand', 'coura…e', 'courage', 'pour entrer dans le labyrinthe.', 'Devant e, le g est doux comme un j : le courage. Pas besoin de j ni de u.', ['couraje', 'couragge', 'courague']),
    G('u6-myt-104', 1, T, 'Les Grecs offraient un', '…âteau', 'gâteau', 'au miel à leurs dieux.', 'Devant a, le g est dur tout seul : un gâteau. C\'est l\'exemple de la carte, pas besoin de u.', ['guâteau', 'jâteau', 'geâteau']),
    G('u6-myt-105', 1, T, 'Thor est le dieu nordique du tonnerre et de l\'', 'ora…e', 'orage', '.', 'Devant e, le g est doux comme un j : un orage. Le j n\'est pas utile ici.', ['oraje', 'oragge', 'orague']),
    G('u6-myt-106', 1, T, 'Selon la', 'lé…ende', 'légende', ', la ville d\'Athènes doit son nom à Athéna.', 'Devant e, le g est doux comme un j : une légende. Avec gu, on lirait « léguende ».', ['léjende', 'léguende', 'légeende']),
    G('u6-myt-107', 1, T, 'Aphrodite arrive sur une', 'pla…e', 'plage', 'de l\'île de Chypre.', 'Devant e, le g est doux comme un j : une plage. Avec gu, on entendrait « plague ».', ['plaje', 'plague', 'plagge']),
    G('u6-myt-108', 1, T, 'La déesse Skadi aime la montagne et la', 'nei…e', 'neige', '.', 'Devant e, le g est doux comme un j : la neige. Pas besoin de j.', ['neije', 'neigue', 'neigge']),
    G('u6-myt-109', 1, T, 'Le mot « panique » vient de la', 'lan…e', 'langue', 'grecque et du dieu Pan.', 'Devant e, le g serait doux. On ajoute un u pour l\'entendre dur : une langue. Sans u, on lirait « lange ».', ['lange', 'langge', 'langhe']),
    G('u6-myt-110', 1, T, 'Le sommet de l\'Olympe se cache dans les', 'nua…es', 'nuages', '.', 'Devant e, le g est doux comme un j : des nuages. Avec gu, on lirait « nuagues ».', ['nuajes', 'nuagues', 'nuagges']),

    // Palier 2 : saisie, le son s'entend bien
    G('u6-myt-201', 2, T, 'Les Grecs offrent des', '…irlandes', 'guirlandes', 'de fleurs à leurs dieux.', 'Devant i, le g serait doux. Pour entendre le son dur, on ajoute un u : une guirlande.'),
    G('u6-myt-202', 2, T, 'Le', '…obelet', 'gobelet', 'd\'or de Zeus brille sur la table du festin.', 'Devant o, le g est dur tout seul : un gobelet. Pas besoin de u.'),
    G('u6-myt-203', 2, T, 'Le messager Hermès est', 'a…ile', 'agile', 'et rapide.', 'Devant i, le g est doux comme un j : agile. Le j n\'est pas utile ici, comme dans « girafe ».'),
    G('u6-myt-204', 2, T, 'Asclépios, le fils d\'Apollon, sait', '…érir', 'guérir', 'les malades.', 'Devant é, le g serait doux. Pour garder le son dur, on ajoute un u : guérir.'),
    G('u6-myt-205', 2, T, 'Les nains forgent des objets', 'ma…iques', 'magiques', 'pour les dieux nordiques.', 'Devant i, le g est doux comme un j : magique. Pense à « la magie », qui garde le g.'),
    G('u6-myt-206', 2, T, 'Freyr est', '…énéreux', 'généreux', ': il offre le soleil et la pluie aux champs.', 'Devant é, le g est doux comme un j : généreux. Pense à « la générosité », de la même famille.'),
    G('u6-myt-207', 2, T, 'La déesse Isis ouvre ses', 'lon…es', 'longues', 'ailes colorées.', 'Devant e, le g serait doux. On ajoute un u pour garder le son dur : longues, comme « une langue ».'),
    G('u6-myt-208', 2, T, 'Sur ce vase, une', 'ima…e', 'image', 'montre Apollon et sa lyre.', 'Devant e, le g est doux comme un j : une image. Pas besoin de j.'),
    G('u6-myt-209', 2, T, 'Après son long voyage, Ulysse est', 'fati…é', 'fatigué', 'mais heureux.', 'Devant é, le g serait doux. On ajoute un u pour entendre le son dur : fatigué, comme « la fatigue ».'),
    G('u6-myt-210', 2, T, 'Apollon tient un arc d\'', 'ar…ent', 'argent', 'qui brille au soleil.', 'Devant e, le g est doux comme un j : l\'argent. Le j n\'est pas utile ici.'),

    // Palier 3 : saisie, le e qui garde le g doux
    G('u6-myt-301', 3, T, 'Hermès', 'voya…ait', 'voyageait', 'sans cesse entre le ciel et la terre.', 'Devant a, le g serait dur. Pour garder le son doux de voyager, on glisse un e : il voyageait.'),
    G('u6-myt-302', 3, T, 'Les dauphins de Poséidon font de joyeux', 'plon…ons', 'plongeons', '.', 'Devant o, le g serait dur. Pour garder le son doux de plonger, on glisse un e : des plongeons.'),
    G('u6-myt-303', 3, T, 'Au retour de Perséphone, chaque', 'bour…on', 'bourgeon', 's\'ouvre au soleil.', 'Devant o, le g serait dur. Pour entendre le son doux, on glisse un e : un bourgeon, comme un pigeon.'),
    G('u6-myt-304', 3, T, 'Zeus et Hermès,', 'dé…isés', 'déguisés', 'en voyageurs, frappent chez Philémon et Baucis.', 'Devant i, le g serait doux. Pour garder le son dur, on ajoute un u : déguisés.'),
    G('u6-myt-305', 3, T, 'Le dieu marin Protée échappe à Ménélas en', 'chan…ant', 'changeant', 'sans cesse de forme.', 'Devant a, le g serait dur. Pour garder le son doux de changer, on glisse un e : en changeant.'),
    G('u6-myt-306', 3, T, 'Les Argonautes', 'vo…aient', 'voguaient', 'vers la lointaine Colchide pour trouver la Toison d\'or.', 'Le verbe est « voguer » : son u reste dans toutes les formes, même devant a, où le g serait dur sans lui : ils voguaient.'),
    G('u6-myt-307', 3, T, 'Hélios', 'diri…ait', 'dirigeait', 'son char doré à travers le ciel.', 'Devant a, le g serait dur. Pour garder le son doux de diriger, on glisse un e : il dirigeait.'),
    G('u6-myt-308', 3, T, 'Les jeunes Grecs s\'entraînaient au', '…ymnase', 'gymnase', 'chaque matin.', 'Devant y, le g est doux comme un j : un gymnase. C\'est un mot à mémoriser, il vient du grec.'),
    G('u6-myt-309', 3, T, 'Bastet est une déesse', 'é…yptienne', 'égyptienne', 'à tête de chat.', 'Devant y, le g est doux comme un j : égyptienne. Pense à « l\'Égypte », qui garde le g.'),
    G('u6-myt-310', 3, T, 'Sur le dos de Pégase, Bellérophon s\'élève à une hauteur', 'verti…ineuse', 'vertigineuse', '.', 'Devant i, le g est doux comme un j : vertigineuse, de la famille de « vertige ». Le j n\'est pas utile ici.'),

    // Palier 4 : pièges, le u muet et le e qui ne s'entend pas
    G('u6-myt-401', 4, T, 'La magicienne Circé agite sa', 'ba…ette', 'baguette', '.', 'Piège ! On n\'entend pas le u, mais il est indispensable : sans lui, on lirait « bajette ».'),
    G('u6-myt-402', 4, T, 'Yggdrasil est un frêne', '…igantesque', 'gigantesque', 'qui relie tous les mondes.', 'Piège ! On entend « ji », mais c\'est un g, doux devant i. Pense à « un géant », de la même famille.'),
    G('u6-myt-403', 4, T, 'Heimdall, le', '…etteur', 'guetteur', 'des dieux, surveille le pont arc-en-ciel.', 'Piège ! Devant e, le g serait doux. Le u muet garde le son dur : un guetteur, celui qui guette.'),
    G('u6-myt-404', 4, T, 'Hébé offre une', 'gor…ée', 'gorgée', 'de nectar à chaque dieu.', 'Piège ! Le premier g est dur devant o, le second est doux devant é : une gorgée, sans u.'),
    G('u6-myt-405', 4, T, 'Athéna, déesse du tissage, manie l\'', 'ai…ille', 'aiguille', 'avec beaucoup d\'adresse.', 'Piège ! Ici, le u se prononce : ai-gu-ille. On écrit pourtant gu devant i, comme dans « guide ».'),
    G('u6-myt-406', 4, T, 'Les Argonautes aiment', 'navi…er', 'naviguer', 'sur la mer.', 'Piège ! On n\'entend pas le u, mais sans lui on lirait « navijer ». Il garde le g dur devant e.'),
    G('u6-myt-407', 4, T, 'On peut', 'distin…er', 'distinguer', 'Athéna grâce à sa chouette.', 'Piège ! Le u ne s\'entend pas, mais il garde le g dur devant e. Sans lui, on lirait « distinjer ».'),
    G('u6-myt-408', 4, T, 'Athéna', 'encoura…ait', 'encourageait', 'Ulysse pendant son long voyage.', 'Piège ! Devant a, le g serait dur. On glisse un e muet pour garder le son doux d\'encourager.'),
    G('u6-myt-409', 4, T, 'Le dieu marin Triton a une queue de poisson et une grande', 'na…oire', 'nageoire', '.', 'Piège ! Devant o, le g serait dur. On glisse un e pour garder le son doux de nager : une nageoire.'),
    G('u6-myt-410', 4, T, 'Au club de natation, nous', 'na…ions', 'nagions', 'aussi vite que les dauphins de Poséidon.', 'Piège ! Devant i, le g est déjà doux : pas de e, même si l\'on écrit « nous nageons » devant o.')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, h, ph, th, y, ch
    K('u7-myt-101', 1, T, 'Les grandes', 'p…ramides', 'pyramides', 'd\'Égypte se dressent près du Nil.', 'Le son « i » s\'écrit y dans ce mot venu du grec. Pense à « pyramidal », de la même famille.', ['piramides', 'pirramides', 'pyramydes']),
    K('u7-myt-102', 1, T, 'Apollon joue de la', 'l…re', 'lyre', 'pour les dieux de l\'Olympe.', 'Le son « i » s\'écrit y dans ce mot grec : la lyre. Avec un i, on écrirait le verbe « lire ».', ['lire', 'lirre', 'lhyre']),
    K('u7-myt-103', 1, T, 'Le maître raconte l\'', '…istoire', 'histoire', 'd\'Ulysse à la classe.', 'Histoire commence par un h muet : on fait l\'élision, l\'histoire. Pense à « historien ».', ['istoire', 'hystoire', 'ystoire']),
    K('u7-myt-104', 1, T, 'Les', 'dau…ins', 'dauphins', 'sont les amis de Poséidon.', 'Le son « f » s\'écrit ph dans ce mot à mémoriser : un dauphin, comme un phoque, autre ami de la mer.', ['daufins', 'dauffins', 'dofins']),
    K('u7-myt-105', 1, T, 'Chaque', 'm…e', 'mythe', 'grec raconte une aventure des dieux.', 'Ce mot grec s\'écrit avec un y et un th. Pense à « mythologie », de la même famille.', ['mite', 'mithe', 'myte']),
    K('u7-myt-106', 1, T, 'Apollon dirige la', '…orale', 'chorale', 'des neuf Muses.', 'Dans ce mot savant, ch se prononce « k » : une chorale. C\'est l\'exemple de la carte.', ['corale', 'korale', 'qorale']),
    K('u7-myt-107', 1, T, 'Selon la légende, le', '…énix', 'phénix', 'renaît toujours de ses cendres.', 'Le son « f » s\'écrit ph dans ce mot venu du grec : le phénix. C\'est un mot à mémoriser.', ['fénix', 'ffénix', 'fénics']),
    K('u7-myt-108', 1, T, 'Le char de Poséidon est tiré par des', '…ippocampes', 'hippocampes', '.', 'Ce mot grec commence par un h muet : l\'hippocampe. On le retrouve dans « hippodrome ».', ['ippocampes', 'hyppocampes', 'ipocampes']),
    K('u7-myt-109', 1, T, 'Pour les Égyptiens, le', '…araon', 'pharaon', 'est le fils du dieu Râ.', 'Le son « f » s\'écrit ph dans ce mot à mémoriser : le pharaon, comme la pharmacie.', ['faraon', 'fharaon', 'ffaraon']),
    K('u7-myt-110', 1, T, 'Les Muses chantent en parfaite', '…armonie', 'harmonie', '.', 'Harmonie commence par un h muet : on dit « l\'harmonie ». Pense à « harmonieux ».', ['armonie', 'harmonnie', 'armonnie']),

    // Palier 2 : saisie, un mot de la famille aide
    K('u7-myt-201', 2, T, 'Les scribes égyptiens écrivent sur du', 'pap…rus', 'papyrus', '.', 'Le son « i » s\'écrit y dans ce mot ancien : le papyrus. C\'est un mot à mémoriser.'),
    K('u7-myt-202', 2, T, 'Prométhée offre le feu aux', '…umains', 'humains', '.', 'Humain commence par un h muet : on dit « l\'humain ». Pense à « humanité », de la même famille.'),
    K('u7-myt-203', 2, T, 'Aux jeux Olympiques, les', 'a…lètes', 'athlètes', 'honorent le dieu Zeus.', 'Le son « t » s\'écrit th dans ce mot grec : un athlète. Pense à « athlétisme ».'),
    K('u7-myt-204', 2, T, 'Dédale construit le', 'lab…rinthe', 'labyrinthe', 'du roi Minos.', 'Le son « i » s\'écrit y dans ce mot grec : un labyrinthe. Il garde aussi le th du grec.'),
    K('u7-myt-205', 2, T, 'Grâce à l\'olivier d\'Athéna, les Grecs ont de l\'', '…uile', 'huile', 'd\'olive.', 'Huile commence par un h muet : on fait l\'élision, l\'huile. C\'est un mot à mémoriser.'),
    K('u7-myt-206', 2, T, 'Au début du monde, il n\'y avait que le', '…aos', 'chaos', '.', 'Dans ce mot savant, ch se prononce « k » : le chaos. Pense à « chaotique ».'),
    K('u7-myt-207', 2, T, 'Les Grecs chantent un', 'h…mne', 'hymne', 'en l\'honneur d\'Apollon.', 'Le son « i » s\'écrit y dans ce mot grec, qui commence aussi par un h muet : un hymne.'),
    K('u7-myt-208', 2, T, 'Héphaïstos est un forgeron très', '…abile', 'habile', '.', 'Habile commence par un h muet : on dit « l\'habile forgeron ». Pense à « habileté ».'),
    K('u7-myt-209', 2, T, 'Le grand', 's…inx', 'sphinx', 'de Gizeh a un corps de lion.', 'Le son « f » s\'écrit ph dans ce mot venu du grec : le sphinx. C\'est un mot à mémoriser.'),
    K('u7-myt-210', 2, T, 'Les Muses dansent au', 'r…thme', 'rythme', 'de la musique.', 'Le son « i » s\'écrit y dans ce mot grec : le rythme. Pense à « rythmique », l\'exemple de la carte.'),

    // Palier 3 : saisie, mots savants plus longs
    K('u7-myt-301', 3, T, 'Thot, le dieu des scribes, invente les', 'hiérogl…phes', 'hiéroglyphes', '.', 'Le son « i » s\'écrit y dans ce mot grec, qui garde aussi le ph : des hiéroglyphes.'),
    K('u7-myt-302', 3, T, 'Un', 'ar…éologue', 'archéologue', 'découvre une statue de la déesse Isis.', 'Dans ce mot savant, ch se prononce « k » : un archéologue. Pense à « archéologie ».'),
    K('u7-myt-303', 3, T, 'Daphné changée en laurier : voilà une', 'métamor…ose', 'métamorphose', 'racontée par le poète Ovide.', 'Le son « f » s\'écrit ph dans ce mot grec qui veut dire « changement de forme ». Pense à « se métamorphoser ».'),
    K('u7-myt-304', 3, T, 'Les enfants écoutent l\'histoire de Thor avec', 'en…ousiasme', 'enthousiasme', '.', 'Le son « t » s\'écrit th dans ce mot grec, qui voulait dire « avoir un dieu en soi ».'),
    K('u7-myt-305', 3, T, 'À la', 'biblio…èque', 'bibliothèque', ', Léo emprunte un livre de mythes grecs.', 'Le son « t » s\'écrit th dans ce mot grec : une bibliothèque. C\'est un mot à mémoriser.'),
    K('u7-myt-306', 3, T, 'Les', 'c…clopes', 'cyclopes', 'forgent la foudre de Zeus.', 'Le son « i » s\'écrit y dans ce mot grec : un cyclope. Le c fait « s » devant y.'),
    K('u7-myt-307', 3, T, 'Le nom du dieu grec du sommeil a donné le mot', '…pnose', 'hypnose', '.', 'Ce mot savant combine deux lettres grecques : un h muet, puis un y pour le son « i », comme dans Hypnos, le dieu du sommeil.'),
    K('u7-myt-308', 3, T, 'Héphaïstos maîtrise la', 'te…nique', 'technique', 'du métal.', 'Dans ce mot savant, ch se prononce « k » : la technique. Pense à « technicien ».'),
    K('u7-myt-309', 3, T, 'Niké, la déesse de la victoire, accompagne chaque', 'triom…e', 'triomphe', '.', 'Le son « f » s\'écrit ph dans ce mot à mémoriser : un triomphe. Pense à « triompher ».'),
    K('u7-myt-310', 3, T, 'Ce soir, un', 'or…estre', 'orchestre', 'joue une musique sur Orphée.', 'Dans ce mot savant, ch se prononce « k » : un orchestre. C\'est l\'exemple de la carte.'),

    // Palier 4 : pièges, h aspiré et ch [k]
    K('u7-myt-401', 4, T, 'Sur de vieux tableaux, Bragi, le dieu de la poésie, joue de la', '…arpe', 'harpe', '.', 'Piège ! Le h ne se prononce pas, mais il est aspiré : on dit « la harpe », sans apostrophe.'),
    K('u7-myt-402', 4, T, 'Près de la statue d\'Apollon, une', 'or…idée', 'orchidée', 'fleurit dans le jardin.', 'Piège ! Ici, ch se prononce « k » : une orchidée est un mot savant, comme un orchestre.'),
    K('u7-myt-403', 4, T, 'Atalante, rapide et courageuse, est une grande', '…éroïne', 'héroïne', 'des mythes grecs.', 'Piège ! On dit « le héros » (h aspiré), mais « l\'héroïne » (h muet). Les deux mots gardent pourtant leur h.'),
    K('u7-myt-404', 4, T, 'Héraclès doit vaincre l\'', '…ydre', 'hydre', 'de Lerne, un serpent à plusieurs têtes.', 'Piège ! Deux lettres grecques se suivent : un h muet, puis un y. Le mot vient du grec « hydor », l\'eau : l\'hydre vit dans un marais.'),
    K('u7-myt-405', 4, T, 'Au', 'l…cée', 'lycée', ', Léa étudie les mythes de la Grèce antique.', 'Piège ! Le son « i » s\'écrit y : le mot vient du Lycée, un lieu d\'Athènes près d\'un temple d\'Apollon.'),
    K('u7-myt-406', 4, T, 'À Olympie, le vainqueur reçoit une couronne d\'olivier en guise de', 'tro…ée', 'trophée', '.', 'Piège ! Le son « f » s\'écrit ph dans ce mot venu du grec : un trophée. C\'est un mot à mémoriser.'),
    K('u7-myt-407', 4, T, 'Dans la vallée, l\'', 'é…o', 'écho', 'de la flûte de Pan résonne longtemps.', 'Piège ! Ici, ch se prononce « k » : un écho. C\'est aussi le nom d\'une nymphe grecque.'),
    K('u7-myt-408', 4, T, 'Les neuf Muses chantent en', '…œur', 'chœur', 'pour Apollon.', 'Piège ! Ici, ch se prononce « k » : chanter en chœur, c\'est chanter ensemble, comme une chorale. Le cœur est un autre mot.'),
    K('u7-myt-409', 4, T, 'Une', 'ps…ologue', 'psychologue', 'écoute les enfants qui ont des soucis et les aide.', 'Piège ! Le son « i » s\'écrit y, puis ch se prononce « k » : psy-cho-logue. Le mot vient de Psyché, « l\'âme » en grec.'),
    K('u7-myt-410', 4, T, 'Pour la fête de l\'Olympe, la Muse de la danse invente une', '…orégraphie', 'chorégraphie', '.', 'Piège ! Ici, ch se prononce « k », comme dans « chorale », et le son « f » s\'écrit ph.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion, -ssion ou -sion
    N('u8-myt-101', 1, T, 'Ce mythe grec raconte la', 'créa…ion', 'création', 'du monde.', 'Pense à « créateur » : on y voit le t. On écrit donc création, avec la fin la plus fréquente.', ['créassion', 'créasion', 'créacion']),
    N('u8-myt-102', 1, T, 'Les Muses donnent l\'', 'inspira…ion', 'inspiration', 'aux poètes.', '-tion est la fin la plus fréquente, et on dit « inspirateur » avec un t : inspiration.', ['inspirassion', 'inspirasion', 'inspiracion']),
    N('u8-myt-103', 1, T, 'Hanuman a une', 'mi…ion', 'mission', ': aider le prince Rama à retrouver Sita.', 'Mission est un nom courant en -ssion, à retenir, comme passion. Avec un seul s, on entendrait « z ».', ['mition', 'mision', 'micion']),
    N('u8-myt-104', 1, T, 'Zeus prend une', 'déci…ion', 'décision', 'importante pour les dieux.', 'On entend « zion » : c\'est -sion avec un seul s. C\'est l\'exemple de la carte : une décision.', ['décition', 'décission', 'décizion']),
    N('u8-myt-105', 1, T, 'Athéna offre sa', 'protec…ion', 'protection', 'à la ville d\'Athènes.', 'Pense à « protecteur » : on y voit le t. On écrit donc protection.', ['protecsion', 'protecssion', 'proteccion']),
    N('u8-myt-106', 1, T, 'Écoute avec', 'atten…ion', 'attention', 'l\'histoire d\'Ulysse.', 'Pense à « attentif » : on y entend le t. On écrit donc attention.', ['attension', 'attenssion', 'attencion']),
    N('u8-myt-107', 1, T, 'La fête d\'Athéna est l\'', 'occa…ion', 'occasion', 'de danser et de chanter.', 'On entend « zion » : c\'est -sion avec un seul s. Deux s feraient le son « s ».', ['occation', 'occassion', 'occazion']),
    N('u8-myt-108', 1, T, 'Ulysse retrouve son île d\'Ithaque avec', 'émo…ion', 'émotion', '.', 'Pense à « émotif » : on y entend le t. On écrit donc émotion, avec la fin la plus fréquente.', ['émossion', 'émosion', 'émocion']),
    N('u8-myt-109', 1, T, 'Apollon a une grande', 'pa…ion', 'passion', 'pour la poésie.', 'Passion est un nom très courant en -ssion, à retenir : c\'est l\'exemple de la carte.', ['pation', 'pasion', 'pacion']),
    N('u8-myt-110', 1, T, 'À la', 'télévi…ion', 'télévision', ', Lina regarde un dessin animé sur les dieux grecs.', 'On entend « zion » : c\'est -sion avec un seul s, comme « une vision ».', ['télévition', 'télévission', 'télévizion']),

    // Palier 2 : saisie, le verbe de la famille aide
    N('u8-myt-201', 2, T, 'Chaque dieu reçoit une', 'invita…ion', 'invitation', 'au grand festin de l\'Olympe.', 'Pense au verbe « inviter » : on y voit le t. On écrit donc invitation.'),
    N('u8-myt-202', 2, T, 'Au musée, on admire une', 'collec…ion', 'collection', 'de vases grecs.', 'Pense au verbe « collecter » : on y voit le t. On écrit donc collection.'),
    N('u8-myt-203', 2, T, 'Les élèves ont la', 'permi…ion', 'permission', 'de lire des mythes en classe.', 'Le verbe est « permettre ». Avec les verbes en -mettre, on écrit -ssion : la permission.'),
    N('u8-myt-204', 2, T, 'La classe part en', 'excur…ion', 'excursion', 'pour visiter un temple grec.', 'Ici, après la lettre r, on trouve -sion avec un seul s : une excursion, l\'exemple de la carte.'),
    N('u8-myt-205', 2, T, 'Selon la', 'tradi…ion', 'tradition', 'grecque, Zeus habite sur l\'Olympe.', '-tion est la fin la plus fréquente : la tradition, comme une addition ou la natation.'),
    N('u8-myt-206', 2, T, 'Poséidon veille sur la', 'naviga…ion', 'navigation', 'des marins.', 'Pense à « navigateur » : on y voit le t. On écrit donc navigation.'),
    N('u8-myt-207', 2, T, 'Tout le monde regarde le bouclier d\'Achille avec', 'admira…ion', 'admiration', '.', 'Pense à « admirateur » : on y voit le t. On écrit donc admiration.'),
    N('u8-myt-208', 2, T, 'Il existe plusieurs', 'ver…ions', 'versions', 'de ce mythe.', 'Ici, après la lettre r, on trouve -sion avec un seul s : une version, l\'exemple de la carte.'),
    N('u8-myt-209', 2, T, 'Chaque matin, les deux corbeaux d\'Odin partent dans toutes les', 'direc…ions', 'directions', '.', 'Pense à « directeur » : on y voit le t. On écrit donc direction.'),
    N('u8-myt-210', 2, T, 'Les mythes sont nés de l\'', 'imagina…ion', 'imagination', 'des anciens Grecs.', 'Pense à « imaginatif » : on y entend le t. On écrit donc imagination.'),

    // Palier 3 : saisie, des mots plus longs
    N('u8-myt-301', 3, T, 'Une longue', 'proce…ion', 'procession', 'monte vers le temple d\'Athéna.', 'Procession est un nom en -ssion à retenir, comme passion. Un seul s ferait « z ».'),
    N('u8-myt-302', 3, T, 'Poséidon et Apollon participent à la', 'construc…ion', 'construction', 'des murs de Troie.', 'Pense à « constructeur » : on y voit le t. On écrit donc construction.'),
    N('u8-myt-303', 3, T, 'Une', 'conversa…ion', 'conversation', 'animée réunit Athéna et Ulysse sur la plage.', '-tion est la fin la plus fréquente : la conversation, comme la récréation.'),
    N('u8-myt-304', 3, T, 'La', 'conclu…ion', 'conclusion', 'de ce mythe est très heureuse.', 'On entend « zion » : c\'est -sion avec un seul s. Pense à « conclure », sans t.'),
    N('u8-myt-305', 3, T, '« Un vrai dédale » est une', 'expre…ion', 'expression', 'venue des mythes grecs.', 'Expression se retient avec deux s, comme « impression », un nom courant de la carte.'),
    N('u8-myt-306', 3, T, 'En', 'récita…ion', 'récitation', ', Tom dit un poème sur Orphée.', 'Pense au verbe « réciter » : on y voit le t. On écrit donc récitation.'),
    N('u8-myt-307', 3, T, 'Dédale et Icare réussissent une audacieuse', 'éva…ion', 'évasion', 'hors du labyrinthe grâce à leurs ailes.', 'On entend « zion » : c\'est -sion avec un seul s, même si le verbe est « s\'évader », avec un d.'),
    N('u8-myt-308', 3, T, 'Le centaure Chiron s\'occupe de l\'', 'éduca…ion', 'éducation', 'de jeunes héros.', 'Pense à « éducateur » : on y voit le t. On écrit donc éducation.'),
    N('u8-myt-309', 3, T, 'Le navire Argo part en', 'explora…ion', 'exploration', 'vers des terres lointaines.', 'Pense à « explorateur » : on y voit le t. On écrit donc exploration.'),
    N('u8-myt-310', 3, T, 'À Delphes, la Pythie annonce les', 'prédic…ions', 'prédictions', 'du dieu Apollon.', 'Après le son « k » du c, on écrit -tion : une prédiction, comme une direction ou une action.'),

    // Palier 4 : pièges, les noms à retenir
    N('u8-myt-401', 4, T, 'Chaque jour, les dieux nordiques ont une', 'discu…ion', 'discussion', 'sous le frêne Yggdrasil.', 'Piège ! « Discuter » a un t, mais on écrit discussion, avec deux s. C\'est un nom de la carte à retenir.'),
    N('u8-myt-402', 4, T, 'Méfiant, Zeus observe le rusé Prométhée avec', 'suspi…ion', 'suspicion', '.', 'Piège ! Ni -tion ni -sion : suspicion s\'écrit -cion, une rare exception. Pense à « suspicieux ».'),
    N('u8-myt-403', 4, T, 'Ce livre aide à la', 'compréhen…ion', 'compréhension', 'des mythes nordiques.', 'Piège ! Pense à « compréhensible » : on y voit le s. On écrit donc compréhension, avec un seul s.'),
    N('u8-myt-404', 4, T, 'Une', 'émi…ion', 'émission', 'de radio raconte les douze travaux d\'Héraclès.', 'Piège ! Le verbe est « émettre ». Avec les verbes en -mettre, on écrit -ssion : une émission.'),
    N('u8-myt-405', 4, T, 'Le mythe de Perséphone explique la', 'succe…ion', 'succession', 'des saisons.', 'Piège ! Pense au verbe « succéder » : comme « concéder » donne « concession », il donne un nom en -ssion.'),
    N('u8-myt-406', 4, T, 'Le marteau de Thor est sa', 'posse…ion', 'possession', 'la plus précieuse.', 'Piège ! Pense à « posséder », qui a déjà deux s. On entend « s » entre deux voyelles : possession.'),
    N('u8-myt-407', 4, T, 'Artémis vise toujours avec une grande', 'préci…ion', 'précision', '.', 'Piège ! On entend « zion » : -sion avec un seul s. Pense à « précise », qui a aussi un s.'),
    N('u8-myt-408', 4, T, 'Devant Thèbes, la Sphinge pose une', 'ques…ion', 'question', 'difficile à Œdipe.', 'Piège ! Après s, le t de -tion se prononce vraiment « t » : une question, comme la digestion.'),
    N('u8-myt-409', 4, T, 'Ulysse trouve toujours une', 'solu…ion', 'solution', 'astucieuse.', 'Piège ! On entend « sion », mais c\'est -tion, la fin la plus fréquente : une solution, comme une addition.'),
    N('u8-myt-410', 4, T, 'Pour les Vikings, le frêne Yggdrasil assure la', 'conne…ion', 'connexion', 'entre les neuf mondes.', 'Piège ! Malgré « connecter », ce n\'est ni -tion ni -sion : on écrit -xion, comme « réflexion ».')
  ]);
})();
