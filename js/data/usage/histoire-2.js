/** Thème histoire : phrases des terres 5 à 8 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'histoire';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const K = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, s, ss, c ou ç
    S('u5-his-101', 1, T, 'Monsieur Jourdain prend des leçons de', 'mu…ique', 'musique', 'et de danse.', 'Entre deux voyelles, un seul s se prononce « z » : la musique, comme une rose.', ['mussique', 'muzique', 'muçique']),
    S('u5-his-102', 1, T, 'Au temps de Jules Ferry, chaque village a sa', 'cla…e', 'classe', '.', 'Entre deux voyelles, il faut deux s pour entendre « s ». Avec un seul s, on lirait « claze ».', ['clase', 'clace', 'claçe']),
    S('u5-his-103', 1, T, 'Saint Louis est connu pour sa', 'sage…e', 'sagesse', '.', 'Entre deux voyelles, il faut deux s pour entendre « s ». Avec un seul s, on lirait « sageze ».', ['sagese', 'sagece', 'sageçe']),
    S('u5-his-104', 1, T, 'La cathédrale de Chartres a une grande', 'ro…e', 'rose', 'de vitraux.', 'Entre deux voyelles, un seul s chante « z » : une rose. Ici, c\'est le grand vitrail rond de la cathédrale.', ['rosse', 'roce', 'roze']),
    S('u5-his-105', 1, T, 'Il faut de la', 'for…e', 'force', 'pour tailler les pierres des cathédrales.', 'Devant e, le c se prononce « s » sans cédille : la force. Pense à « forcer ».', ['forse', 'forsse', 'forçe']),
    S('u5-his-106', 1, T, 'Le jeune Louis Braille est un', 'gar…on', 'garçon', 'très curieux.', 'Devant o, le c ferait « k ». La cédille lui garde le son « s » : un garçon.', ['garcon', 'garsson', 'garson']),
    S('u5-his-107', 1, T, 'À Lascaux, les peintres travaillent loin du', '…oleil', 'soleil', '.', 'Au début d\'un mot, un seul s suffit pour faire « s » : le soleil, comme un sac.', ['ssoleil', 'çoleil', 'coleil']),
    S('u5-his-108', 1, T, 'Le Gaulois vit dans une', 'mai…on', 'maison', 'au toit de paille.', 'Entre deux voyelles, un seul s se prononce « z » : une maison. Avec deux s, on lirait « maisson ».', ['maisson', 'maiçon', 'maizon']),
    S('u5-his-109', 1, T, 'Le train à vapeur file à toute', 'vite…e', 'vitesse', '.', 'Entre deux voyelles, il faut deux s pour entendre « s ». Avec un seul s, on lirait « viteze ».', ['vitese', 'vitece', 'viteçe']),
    S('u5-his-110', 1, T, 'Le Machu Picchu est une', '…ité', 'cité', 'bâtie par les Incas dans les Andes.', 'Devant i, le c se prononce « s » : une cité. C\'est un mot à mémoriser, comme une cerise.', ['sité', 'ssité', 'çité']),

    // Palier 2 : saisie, le son s'entend bien
    S('u5-his-201', 2, T, 'Au Moyen Âge, tout le village participe à la', 'moi…on', 'moisson', 'du blé en été.', 'Entre deux voyelles, il faut deux s pour entendre « s ». Avec un seul s, on lirait « moizon ».'),
    S('u5-his-202', 2, T, 'Le troubadour compose une', 'chan…on', 'chanson', 'pour la fête du château.', 'Après la consonne n, un seul s suffit pour faire « s » : une chanson, comme une danse.'),
    S('u5-his-203', 2, T, 'Le célèbre', 'va…e', 'vase', 'de Vix, en bronze, mesure plus d\'un mètre et demi de haut.', 'Entre deux voyelles, un seul s se prononce « z » : un vase. Avec deux s, on lirait « vasse ».'),
    S('u5-his-204', 2, T, 'Le sculpteur Bartholdi donne à la statue de la Liberté un', 'vi…age', 'visage', 'calme et fier.', 'Entre deux voyelles, un seul s se prononce « z » : un visage. « Vissage » est un tout autre mot.'),
    S('u5-his-205', 2, T, 'Jules Ferry veut instruire toute la', 'jeune…e', 'jeunesse', 'de France.', 'Entre deux voyelles, il faut deux s pour entendre « s » : la jeunesse, comme la sagesse.'),
    S('u5-his-206', 2, T, 'Le druide connaît les plantes qui soignent, leurs feuilles et leurs', 'ra…ines', 'racines', '.', 'Devant i, le c se prononce « s » sans cédille : des racines. La cédille ne sert jamais devant e, i, y.'),
    S('u5-his-207', 2, T, 'En Chine, l\'empereur demande souvent', 'con…eil', 'conseil', 'à ses lettrés.', 'Après la consonne n, un seul s suffit pour faire « s » : un conseil.'),
    S('u5-his-208', 2, T, 'Chaque moteur du Concorde est très', 'pui…ant', 'puissant', 'et l\'avion vole plus vite que le son.', 'Entre deux voyelles, il faut deux s pour entendre « s ». Avec un seul s, on lirait « puizant ».'),
    S('u5-his-209', 2, T, 'Au', 'mu…ée', 'musée', 'du Louvre, les élèves admirent la Joconde de Léonard de Vinci.', 'Entre deux voyelles, un seul s se prononce « z » : un musée. Le mot vient des Muses, avec un s.'),
    S('u5-his-210', 2, T, 'Les Gauloises portent souvent de longues', 'tre…es', 'tresses', '.', 'Entre deux voyelles, il faut deux s pour entendre « s ». Avec un seul s, on lirait « trèzes ».'),

    // Palier 3 : saisie, c, ç et le son « z »
    S('u5-his-301', 3, T, 'Sur le Grand Canal de Versailles, des', '…ygnes', 'cygnes', 'glissent près des gondoles du roi.', 'Devant y, le c se prononce « s » : un cygne. C\'est un mot à mémoriser.'),
    S('u5-his-302', 3, T, 'Après sa traversée de la Manche en 1909, Louis Blériot', 're…oit', 'reçoit', 'les applaudissements de la foule.', 'Devant o, le c ferait « k ». La cédille garde le son « s » du verbe recevoir : il reçoit.'),
    S('u5-his-303', 3, T, 'Selon la tradition, la', 'nai…ance', 'naissance', 'des Jeux olympiques remonte à 776 avant J.-C., à Olympie.', 'Entre deux voyelles, il faut deux s pour entendre « s ». Avec un seul s, on lirait « nèzance ».'),
    S('u5-his-304', 3, T, 'Au XIXe siècle, le', 'croi…ant', 'croissant', 'venu de Vienne régale les clients des boulangeries parisiennes.', 'Entre deux voyelles, il faut deux s pour entendre « s ». Avec un seul s, on lirait « croizant ».'),
    S('u5-his-305', 3, T, 'Dans le potager de La Quintinie, à Versailles, les poires', 'mûri…ent', 'mûrissent', 'au soleil.', 'Entre deux voyelles, il faut deux s, comme dans « ils grandissent ». Avec un seul, on lirait « mûrizent ».'),
    S('u5-his-306', 3, T, 'Dans la Chine ancienne, on', 'lan…ait', 'lançait', 'déjà des cerfs-volants de soie.', 'Devant a, le c ferait « k ». Pour garder le son « s » de lancer, on ajoute une cédille : on lançait.'),
    S('u5-his-307', 3, T, 'En Inde, le cornac', 'care…e', 'caresse', 'la trompe de son éléphant.', 'Entre deux voyelles, il faut deux s pour entendre « s ». Avec un seul s, on lirait « carèze ».'),
    S('u5-his-308', 3, T, 'Marie Curie, toujours', 'curieu…e', 'curieuse', ', passe ses journées dans son laboratoire.', 'Entre deux voyelles, un seul s se prononce « z », comme dans tous les féminins en -euse : curieuse, heureuse.'),
    S('u5-his-309', 3, T, 'Le tailleur de pierre frappe son ciseau avec une lourde', 'ma…e', 'masse', '.', 'Entre deux voyelles, il faut deux s pour entendre « s ». Avec un seul s, on lirait « maze ».'),
    S('u5-his-310', 3, T, 'Sur les bords de la Loire, chaque château semble plus beau que le', 'pré…édent', 'précédent', '.', 'Devant é, le c se prononce « s » sans cédille : précédent, de la famille de « précéder ».'),

    // Palier 4 : pièges, une lettre de plus change tout
    S('u5-his-401', 4, T, 'Dans le Roman de Renart, écrit au Moyen Âge, le renard est célèbre pour sa', 'ru…e', 'ruse', '.', 'Piège ! On entend « z » : un seul s. Avec deux s, on écrirait « russe », un tout autre mot.'),
    S('u5-his-402', 4, T, 'Au', 'de…ert', 'dessert', ', Malo goûte une tarte aux poires du Potager du roi, à Versailles.', 'Piège ! On entend « s » : deux s, un dessert. Avec un seul s et un accent, on écrirait « désert », une étendue de sable.'),
    S('u5-his-403', 4, T, 'Du haut de la tour Eiffel, les premiers visiteurs', 'aper…evaient', 'apercevaient', 'tout Paris.', 'Piège ! Devant e, le c se prononce déjà « s » : pas de cédille. On n\'en met que devant a, o, u : il aperçoit.'),
    S('u5-his-404', 4, T, 'Devant la Joconde, beaucoup de visiteurs', 're…entent', 'ressentent', 'une vive émotion.', 'Piège ! On entend « s » après re- : il faut deux s. Avec un seul s, on lirait « rezentent ».'),
    S('u5-his-405', 4, T, 'Chaque matin, nous', 'commen…ions', 'commencions', 'la visite par un nouveau château de la Loire.', 'Piège ! Devant i, le c se prononce déjà « s » : pas de cédille, même si l\'on écrit « nous commençons » devant o.'),
    S('u5-his-406', 4, T, 'Sous un', 'para…ol', 'parasol', ', Hugo lit un livre devant le château de Chambord.', 'Piège ! Un seul s entre deux voyelles, et pourtant on entend « s » : c\'est « para » + « sol », le soleil, comme dans « tournesol ».'),
    S('u5-his-407', 4, T, 'Selon la tradition, saint Louis rendait la justice', 'a…is', 'assis', 'sous un chêne, à Vincennes.', 'Piège ! On entend « s » entre deux voyelles : deux s. Avec un seul, on lirait « azi ».'),
    S('u5-his-408', 4, T, 'Le 5 mai, au Japon, des manches à air en forme de', 'poi…on', 'poisson', 'flottent pour la fête des enfants.', 'Piège ! On entend « s » : deux s, un poisson. Avec un seul s, on entendrait « z » et on écrirait « poison », un tout autre mot.'),
    S('u5-his-409', 4, T, 'Grâce au système métrique, on mesure', 'dé…ormais', 'désormais', 'les longueurs en mètres dans toute la France.', 'Piège ! Après dé-, un seul s entre deux voyelles chante « z » : désormais, comme « désordre ». Deux s feraient « s ».'),
    S('u5-his-410', 4, T, 'En 1678, Madame de La Fayette publie un roman dont l\'héroïne est une', 'prince…e', 'princesse', '.', 'Piège ! Le c se prononce « s » devant e, mais à la fin on entend « s » entre deux voyelles : il faut deux s.')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g, ge ou gu
    G('u6-his-101', 1, T, 'Les navires de Jacques Cartier traversent les', 'va…es', 'vagues', 'de l\'Atlantique.', 'Devant e, le g serait doux. Le u lui garde le son dur : des vagues.', ['vages', 'vagges', 'vaghes']),
    G('u6-his-102', 1, T, 'À Chambord, un', '…ide', 'guide', 'montre le célèbre escalier à double révolution.', 'Devant i, le g se prononcerait comme un j. Le u lui garde le son dur : un guide.', ['gide', 'ghide', 'jide']),
    G('u6-his-103', 1, T, 'Athos, Porthos et Aramis admirent le', 'coura…e', 'courage', 'du jeune d\'Artagnan.', 'Devant e, le g se prononce comme un j : le courage. Pas besoin de j ni de u.', ['couraje', 'couragge', 'courague']),
    G('u6-his-104', 1, T, 'Le jour de l\'Épiphanie, on partage un', '…âteau', 'gâteau', ': la galette des rois.', 'Devant a, le g est dur tout seul : un gâteau. Pas besoin de u.', ['guâteau', 'jâteau', 'geâteau']),
    G('u6-his-105', 1, T, 'En Amérique, Benjamin Franklin étudie la foudre pendant un', 'ora…e', 'orage', '.', 'Devant e, le g se prononce comme un j : un orage. Le j n\'est pas utile ici.', ['oraje', 'oragge', 'orague']),
    G('u6-his-106', 1, T, 'Selon la', 'lé…ende', 'légende', ', le roi Arthur réunit ses chevaliers autour d\'une table ronde.', 'Devant e, le g se prononce comme un j : une légende. Avec gu, on lirait « léguende ».', ['léjende', 'léguende', 'légeende']),
    G('u6-his-107', 1, T, 'En 1936, grâce aux congés payés, des ouvriers découvrent la', 'pla…e', 'plage', '.', 'Devant e, le g se prononce comme un j : une plage. Avec gu, on entendrait « plague ».', ['plaje', 'plague', 'plagge']),
    G('u6-his-108', 1, T, 'Au Japon, le mont Fuji se couvre de', 'nei…e', 'neige', 'en hiver.', 'Devant e, le g se prononce comme un j : la neige. Pas besoin de j.', ['neije', 'neigue', 'neigge']),
    G('u6-his-109', 1, T, 'Avec François Ier, le français devient la', 'lan…e', 'langue', 'des actes officiels.', 'Devant e, le g serait doux. Le u lui garde le son dur : une langue. Sans u, on lirait « lange ».', ['lange', 'langge', 'langhe']),
    G('u6-his-110', 1, T, 'En 1783, la montgolfière monte vers les', 'nua…es', 'nuages', '.', 'Devant e, le g se prononce comme un j : des nuages. Avec gu, on lirait « nuagues ».', ['nuajes', 'nuagues', 'nuagges']),

    // Palier 2 : saisie, le son s'entend bien
    G('u6-his-201', 2, T, 'Pour le 14 Juillet, les rues se parent de', '…irlandes', 'guirlandes', 'tricolores.', 'Devant i, le g serait doux. Pour entendre le son dur, on ajoute un u : une guirlande.'),
    G('u6-his-202', 2, T, 'Au Moyen Âge, chacun boit dans un', '…obelet', 'gobelet', 'en étain ou en bois.', 'Devant o, le g est dur tout seul : un gobelet. Pas besoin de u.'),
    G('u6-his-203', 2, T, 'Le jeune apprenti charpentier est', 'a…ile', 'agile', 'sur les échafaudages de la cathédrale.', 'Devant i, le g se prononce comme un j : agile. Le j n\'est pas utile ici, comme dans « girafe ».'),
    G('u6-his-204', 2, T, 'Dans le jardin de l\'abbaye, les moines cultivent des plantes pour', '…érir', 'guérir', 'les petits maux.', 'Devant é, le g serait doux. Pour garder le son dur, on ajoute un u : guérir.'),
    G('u6-his-205', 2, T, 'Avant le cinéma, les lanternes', 'ma…iques', 'magiques', 'projetaient des images colorées sur un mur.', 'Devant i, le g se prononce comme un j : magique. Pense à « la magie », qui garde le g.'),
    G('u6-his-206', 2, T, 'À Florence, Laurent de Médicis est', '…énéreux', 'généreux', 'avec les peintres et les sculpteurs.', 'Devant é, le g se prononce comme un j : généreux. Pense à « la générosité ».'),
    G('u6-his-207', 2, T, 'Les dames du Moyen Âge portent de', 'lon…es', 'longues', 'robes brodées.', 'Devant e, le g serait doux. Le u lui garde le son dur : longues, comme « une langue ».'),
    G('u6-his-208', 2, T, 'Vers 1827, Nicéphore Niépce réussit à fixer une', 'ima…e', 'image', 'grâce à la lumière.', 'Devant e, le g se prononce comme un j : une image. Pas besoin de j.'),
    G('u6-his-209', 2, T, 'Après sa traversée de la Manche, l\'aviateur Blériot est', 'fati…é', 'fatigué', 'mais très fier.', 'Devant é, le g serait doux. Le u lui garde le son dur : fatigué, comme « la fatigue ».'),
    G('u6-his-210', 2, T, 'Les orfèvres gaulois travaillent l\'or et l\'', 'ar…ent', 'argent', 'avec talent.', 'Devant e, le g se prononce comme un j : l\'argent. Le j n\'est pas utile ici.'),

    // Palier 3 : saisie, le e qui garde le g doux
    G('u6-his-301', 3, T, 'Au XIIIe siècle, le marchand vénitien Marco Polo', 'voya…ait', 'voyageait', 'jusqu\'en Chine.', 'Devant a, le g serait dur. Pour garder le son doux de voyager, on glisse un e : il voyageait.'),
    G('u6-his-302', 3, T, 'Vers 1900, les enfants font de joyeux', 'plon…ons', 'plongeons', 'dans la Marne.', 'Devant o, le g serait dur. Pour garder le son doux de plonger, on glisse un e : des plongeons.'),
    G('u6-his-303', 3, T, 'Au printemps, dans les jardins de Le Nôtre, chaque', 'bour…on', 'bourgeon', 's\'ouvre au soleil.', 'Devant o, le g serait dur. Pour entendre le son doux, on glisse un e : un bourgeon, comme un pigeon.'),
    G('u6-his-304', 3, T, 'Au carnaval de Venise, les habitants,', 'dé…isés', 'déguisés', ', portent de superbes masques.', 'Devant i, le g serait doux. Pour garder le son dur, on ajoute un u : déguisés.'),
    G('u6-his-305', 3, T, 'À la cour, les dames suivent la mode en', 'chan…ant', 'changeant', 'souvent de coiffure.', 'Devant a, le g serait dur. Pour garder le son doux de changer, on glisse un e : en changeant.'),
    G('u6-his-306', 3, T, 'Les navires vikings', 'vo…aient', 'voguaient', 'jusqu\'en Islande et au Groenland.', 'Le verbe est « voguer » : son u reste dans toutes les formes, même devant a : ils voguaient.'),
    G('u6-his-307', 3, T, 'Gustave Eiffel', 'diri…ait', 'dirigeait', 'le chantier de sa tour avec ses ingénieurs.', 'Devant a, le g serait dur. Pour garder le son doux de diriger, on glisse un e : il dirigeait.'),
    G('u6-his-308', 3, T, 'Dans la Grèce antique, le', '…ymnase', 'gymnase', 'était aussi un lieu où l\'on venait écouter les philosophes.', 'Devant y, le g se prononce comme un j : un gymnase. C\'est un mot à mémoriser, venu du grec.'),
    G('u6-his-309', 3, T, 'En 1852, le savant Léon Foucault construit et baptise le', '…yroscope', 'gyroscope', '.', 'Devant y, le g se prononce comme un j : un gyroscope. Le mot vient du grec « guros », le cercle.'),
    G('u6-his-310', 3, T, 'Du dernier étage de la tour Eiffel, la vue est', 'verti…ineuse', 'vertigineuse', '.', 'Devant i, le g se prononce comme un j : vertigineuse, de la famille de « vertige ».'),

    // Palier 4 : pièges, le u muet et le e qui ne s'entend pas
    G('u6-his-401', 4, T, 'Au XXe siècle, la', 'ba…ette', 'baguette', 'devient le pain préféré des Français.', 'Piège ! On n\'entend pas le u, mais il est indispensable : sans lui, on lirait « bajette ».'),
    G('u6-his-402', 4, T, 'La Grande Muraille de Chine est un ouvrage', '…igantesque', 'gigantesque', 'qui serpente sur les montagnes.', 'Piège ! On entend « ji », mais c\'est un g, doux devant i. Pense à « un géant », de la même famille.'),
    G('u6-his-403', 4, T, 'Dans les salons du XVIIIe siècle, on pose les tasses de chocolat sur un', '…éridon', 'guéridon', '.', 'Piège ! Devant é, le g serait doux. Le u muet lui garde le son dur : un guéridon.'),
    G('u6-his-404', 4, T, 'Selon la tradition, au café Procope, à Paris, Voltaire savoure une', 'gor…ée', 'gorgée', 'de café en discutant.', 'Piège ! Le premier g est dur devant o, le second est doux devant é : une gorgée, sans u.'),
    G('u6-his-405', 4, T, 'La dentellière d\'Alençon manie l\'', 'ai…ille', 'aiguille', 'avec une adresse étonnante.', 'Piège ! Ici, le u se prononce : ai-gu-ille. On écrit pourtant gu devant i, comme dans « guide ».'),
    G('u6-his-406', 4, T, 'Grâce à la boussole venue de Chine, les marins peuvent', 'navi…er', 'naviguer', 'loin des côtes.', 'Piège ! On n\'entend pas le u, mais sans lui on lirait « navijer ». Il garde le g dur devant e.'),
    G('u6-his-407', 4, T, 'Au musée, on apprend à', 'distin…er', 'distinguer', 'une voûte romane d\'une voûte gothique.', 'Piège ! Le u ne s\'entend pas, mais il garde le g dur devant e. Sans lui, on lirait « distinjer ».'),
    G('u6-his-408', 4, T, 'Le roi François Ier', 'encoura…ait', 'encourageait', 'les artistes italiens à venir en France.', 'Piège ! Devant a, le g serait dur. On glisse un e muet pour garder le son doux d\'encourager.'),
    G('u6-his-409', 4, T, 'Dans la marge de son manuscrit, le moine copiste peint un poisson à la', 'na…oire', 'nageoire', 'dorée.', 'Piège ! Devant o, le g serait dur. On glisse un e pour garder le son doux de nager : une nageoire.'),
    G('u6-his-410', 4, T, 'L\'été dernier, nous', 'na…ions', 'nagions', 'près du pont du Gard, dans les eaux du Gardon.', 'Piège ! Devant i, le g est déjà doux : pas de e, même si l\'on écrit « nous nageons » devant o.')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, h, ph, th, y, ch
    K('u7-his-101', 1, T, 'Les Mayas bâtissent de grandes', 'p…ramides', 'pyramides', 'à degrés.', 'Le son « i » s\'écrit y dans ce mot venu du grec. Pense à « pyramidal », de la même famille.', ['piramides', 'pirramides', 'pyramydes']),
    K('u7-his-102', 1, T, 'En Grèce antique, les poètes chantent avec une', 'l…re', 'lyre', '.', 'Le son « i » s\'écrit y dans ce mot grec : la lyre. Avec un i, on écrirait le verbe « lire ».', ['lire', 'lirre', 'lhyre']),
    K('u7-his-103', 1, T, 'La maîtresse raconte l\'', '…istoire', 'histoire', 'de la grotte de Lascaux.', 'Histoire commence par un h muet : on fait l\'élision, l\'histoire. Pense à « historien ».', ['istoire', 'hystoire', 'ystoire']),
    K('u7-his-104', 1, T, 'Le fils aîné du roi de France porte le titre de', 'dau…in', 'dauphin', '.', 'Le son « f » s\'écrit ph dans ce mot à mémoriser : le dauphin, comme le phoque.', ['daufin', 'dauffin', 'dofin']),
    K('u7-his-105', 1, T, 'Le baron de Sigognac part avec une troupe de', '…éâtre', 'théâtre', '.', 'Le son « t » s\'écrit th dans ce mot venu du grec : le théâtre. Pense à « théâtral ».', ['téâtre', 'tthéâtre', 'théattre']),
    K('u7-his-106', 1, T, 'Les enfants de la', '…orale', 'chorale', 'chantent dans la cathédrale.', 'Dans ce mot savant, ch se prononce « k » : une chorale.', ['corale', 'korale', 'qorale']),
    K('u7-his-107', 1, T, 'En Chine, le', '…énix', 'phénix', 'brodé sur la soie est un symbole de bonheur.', 'Le son « f » s\'écrit ph dans ce mot venu du grec : le phénix. C\'est un mot à mémoriser.', ['fénix', 'ffénix', 'fénics']),
    K('u7-his-108', 1, T, 'L\'', '…ippodrome', 'hippodrome', 'accueille les courses de chevaux.', 'Ce mot grec commence par un h muet : l\'hippodrome. « Hippos » veut dire « cheval ».', ['ippodrome', 'hyppodrome', 'ipodrome']),
    K('u7-his-109', 1, T, 'Au XIXe siècle, on achète ses remèdes à la', '…armacie', 'pharmacie', '.', 'Le son « f » s\'écrit ph dans ce mot venu du grec : la pharmacie. Pense à « pharmacien ».', ['farmacie', 'fharmacie', 'ffarmacie']),
    K('u7-his-110', 1, T, 'Dans les jardins de Le Nôtre, tout respire l\'', '…armonie', 'harmonie', '.', 'Harmonie commence par un h muet : on dit « l\'harmonie ». Pense à « harmonieux ».', ['armonie', 'harmonnie', 'armonnie']),

    // Palier 2 : saisie, un mot de la famille aide
    K('u7-his-201', 2, T, 'Les Romains écrivent sur du', 'pap…rus', 'papyrus', 'ou sur des tablettes de cire.', 'Le son « i » s\'écrit y dans ce mot ancien : le papyrus. C\'est un mot à mémoriser.'),
    K('u7-his-202', 2, T, 'Les premiers', '…umains', 'humains', 'apprennent à entretenir le feu.', 'Humain commence par un h muet : on dit « l\'humain ». Pense à « humanité ».'),
    K('u7-his-203', 2, T, 'Pierre de Coubertin relance les Jeux olympiques pour réunir les', 'a…lètes', 'athlètes', 'du monde entier.', 'Le son « t » s\'écrit th dans ce mot grec : un athlète. Pense à « athlétisme ».'),
    K('u7-his-204', 2, T, 'Le sol de la cathédrale de Chartres est orné d\'un grand', 'lab…rinthe', 'labyrinthe', '.', 'Le son « i » s\'écrit y dans ce mot grec : un labyrinthe. Il garde aussi le th du grec.'),
    K('u7-his-205', 2, T, 'Dans la Gaule romaine, on transporte l\'', '…uile', 'huile', 'd\'olive dans des amphores.', 'Huile commence par un h muet : on fait l\'élision, l\'huile. C\'est un mot à mémoriser.'),
    K('u7-his-206', 2, T, 'Avant le système métrique, les mesures étaient un vrai', '…aos', 'chaos', ': chaque région avait les siennes.', 'Dans ce mot savant, ch se prononce « k » : le chaos. Pense à « chaotique ».'),
    K('u7-his-207', 2, T, 'L\'« Ode à la joie » de Beethoven est devenue l\'', 'h…mne', 'hymne', 'de l\'Europe.', 'Le son « i » s\'écrit y dans ce mot grec, qui commence aussi par un h muet : un hymne.'),
    K('u7-his-208', 2, T, 'Le forgeron gaulois est très', '…abile', 'habile', 'de ses mains.', 'Habile commence par un h muet : on dit « l\'habile forgeron ». Pense à « habileté ».'),
    K('u7-his-209', 2, T, 'Au Moyen Âge, les savants savent déjà que la Terre est une', 's…ère', 'sphère', '.', 'Le son « f » s\'écrit ph dans ce mot venu du grec : une sphère. Pense à « hémisphère ».'),
    K('u7-his-210', 2, T, 'À la cour, les danseurs suivent le', 'r…thme', 'rythme', 'du menuet.', 'Le son « i » s\'écrit y dans ce mot grec : le rythme. Pense à « rythmique ».'),

    // Palier 3 : saisie, mots savants plus longs
    K('u7-his-301', 3, T, 'Les Mayas gravent des', 'gl…phes', 'glyphes', 'sur la pierre pour noter les dates de leur calendrier.', 'Le son « i » s\'écrit y dans ce mot grec, qui garde aussi le ph : des glyphes.'),
    K('u7-his-302', 3, T, 'Un', 'ar…éologue', 'archéologue', 'étudie les peintures de la grotte de Lascaux.', 'Dans ce mot savant, ch se prononce « k » : un archéologue. Pense à « archéologie ».'),
    K('u7-his-303', 3, T, 'Au XIXe siècle, avec ses grands boulevards, Paris connaît une véritable', 'métamor…ose', 'métamorphose', '.', 'Le son « f » s\'écrit ph dans ce mot grec qui veut dire « changement de forme ».'),
    K('u7-his-304', 3, T, 'Diderot travaille pendant des années à l\'Encyclopédie avec', 'en…ousiasme', 'enthousiasme', '.', 'Le son « t » s\'écrit th dans ce mot grec, qui voulait dire « avoir un dieu en soi ».'),
    K('u7-his-305', 3, T, 'Le roi Charles V installe ses précieux manuscrits dans une', 'biblio…èque', 'bibliothèque', 'au Louvre.', 'Le son « t » s\'écrit th dans ce mot grec : une bibliothèque. C\'est un mot à mémoriser.'),
    K('u7-his-306', 3, T, 'En 1903, les', 'c…clistes', 'cyclistes', 'du premier Tour de France prennent le départ.', 'Le son « i » s\'écrit y dans ce mot venu du grec « kuklos », le cercle. Le c se prononce « s » devant y.'),
    K('u7-his-307', 3, T, 'Les découvertes de Pasteur montrent l\'importance de l\'', '…giène', 'hygiène', '.', 'Ce mot savant combine deux lettres grecques : un h muet, puis un y pour le son « i ».'),
    K('u7-his-308', 3, T, 'Les verriers de Chartres maîtrisent la', 'te…nique', 'technique', 'du vitrail.', 'Dans ce mot savant, ch se prononce « k » : la technique. Pense à « technicien ».'),
    K('u7-his-309', 3, T, 'Le cinématographe des frères Lumière remporte un', 'triom…e', 'triomphe', 'auprès du public.', 'Le son « f » s\'écrit ph dans ce mot à mémoriser : un triomphe. Pense à « triompher ».'),
    K('u7-his-310', 3, T, 'À Versailles, l\'', 'or…estre', 'orchestre', 'de Lully joue pour le roi.', 'Dans ce mot savant, ch se prononce « k » : un orchestre.'),

    // Palier 4 : pièges, h aspiré et ch [k]
    K('u7-his-401', 4, T, 'En Irlande, au Moyen Âge, le barde accompagne ses récits à la', '…arpe', 'harpe', '.', 'Piège ! Le h ne se prononce pas, mais il est aspiré : on dit « la harpe », sans apostrophe.'),
    K('u7-his-402', 4, T, 'Dans les serres du Jardin des Plantes, une', 'or…idée', 'orchidée', 'fleurit en plein hiver.', 'Piège ! Ici, ch se prononce « k » : une orchidée est un mot savant, comme un orchestre.'),
    K('u7-his-403', 4, T, 'Dans ce roman pour la jeunesse, l\'', '…éroïne', 'héroïne', 'est une apprentie verrière du Moyen Âge.', 'Piège ! On dit « le héros » (h aspiré), mais « l\'héroïne » (h muet). Les deux mots gardent pourtant leur h.'),
    K('u7-his-404', 4, T, 'Les Romains utilisent l\'énergie', '…draulique', 'hydraulique', 'pour faire tourner des moulins.', 'Piège ! Deux lettres grecques se suivent : un h muet, puis un y. Le mot vient du grec « hydor », l\'eau.'),
    K('u7-his-405', 4, T, 'Les premiers', 'l…cées', 'lycées', 'ouvrent en France en 1802, sous Napoléon Bonaparte.', 'Piège ! Le son « i » s\'écrit y : le mot vient du Lycée, une école d\'Athènes où enseignait le philosophe Aristote.'),
    K('u7-his-406', 4, T, 'À l\'arrivée du Tour de France, le vainqueur brandit un', 'tro…ée', 'trophée', '.', 'Piège ! Le son « f » s\'écrit ph dans ce mot venu du grec : un trophée. C\'est un mot à mémoriser.'),
    K('u7-his-407', 4, T, 'Sous la voûte de la cathédrale, l\'', 'é…o', 'écho', 'des chants résonne longtemps.', 'Piège ! Ici, ch se prononce « k » : un écho, mot venu du grec.'),
    K('u7-his-408', 4, T, 'Dans l\'abbaye, les moines chantent en', '…œur', 'chœur', 'chaque matin.', 'Piège ! Ici, ch se prononce « k » : chanter en chœur, c\'est chanter ensemble. Le cœur est un autre mot.'),
    K('u7-his-409', 4, T, 'À la fin du XIXe siècle se développe une science nouvelle, la', 'ps…ologie', 'psychologie', '.', 'Piège ! Le son « i » s\'écrit y, puis ch se prononce « k » : psy-cho-logie. « Psyché » veut dire « l\'âme » en grec.'),
    K('u7-his-410', 4, T, 'Le jeune Louis XIV danse lui-même dans une', '…orégraphie', 'chorégraphie', 'de ballet.', 'Piège ! Ici, ch se prononce « k », comme dans « chorale », et le son « f » s\'écrit ph.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion, -ssion ou -sion
    N('u8-his-101', 1, T, 'La', 'créa…ion', 'création', 'de l\'Académie française date de 1635.', 'Pense à « créateur » : on y voit le t. On écrit donc création, avec la fin la plus fréquente.', ['créassion', 'créasion', 'créacion']),
    N('u8-his-102', 1, T, 'Les nymphéas de Giverny donnent l\'', 'inspira…ion', 'inspiration', 'au peintre Claude Monet.', '-tion est la fin la plus fréquente, et on dit « inspirateur » avec un t : inspiration.', ['inspirassion', 'inspirasion', 'inspiracion']),
    N('u8-his-103', 1, T, 'Deux savants ont une', 'mi…ion', 'mission', ': mesurer la Terre pour créer le mètre.', 'Mission est un nom courant en -ssion, à retenir, comme passion. Avec un seul s, on entendrait « z ».', ['mition', 'mision', 'micion']),
    N('u8-his-104', 1, T, 'En 1944, les Françaises obtiennent le droit de vote : quelle belle', 'déci…ion', 'décision', '!', 'On entend « zion » : c\'est -sion avec un seul s. Une décision, comme une division.', ['décition', 'décission', 'décizion']),
    N('u8-his-105', 1, T, 'Le pont du Gard est aujourd\'hui sous la', 'protec…ion', 'protection', 'de l\'Unesco.', 'Pense à « protecteur » : on y voit le t. On écrit donc protection.', ['protecsion', 'protecssion', 'proteccion']),
    N('u8-his-106', 1, T, 'Les élèves de Jules Ferry écoutent le maître avec', 'atten…ion', 'attention', '.', 'Pense à « attentif » : on y entend le t. On écrit donc attention.', ['attension', 'attenssion', 'attencion']),
    N('u8-his-107', 1, T, 'Le 14 Juillet est l\'', 'occa…ion', 'occasion', 'd\'un grand bal populaire.', 'On entend « zion » : c\'est -sion avec un seul s. Deux s feraient le son « s ».', ['occation', 'occassion', 'occazion']),
    N('u8-his-108', 1, T, 'Les Parisiens découvrent la tour Eiffel avec', 'émo…ion', 'émotion', '.', 'Pense à « émotif » : on y entend le t. On écrit donc émotion, avec la fin la plus fréquente.', ['émossion', 'émosion', 'émocion']),
    N('u8-his-109', 1, T, 'Louis Pasteur a une grande', 'pa…ion', 'passion', 'pour la science.', 'Passion est un nom très courant en -ssion, à retenir.', ['pation', 'pasion', 'pacion']),
    N('u8-his-110', 1, T, 'En 1950, peu de familles françaises ont la', 'télévi…ion', 'télévision', '.', 'On entend « zion » : c\'est -sion avec un seul s, comme « une vision ».', ['télévition', 'télévission', 'télévizion']),

    // Palier 2 : saisie, le verbe de la famille aide
    N('u8-his-201', 2, T, 'Chaque courtisan espère une', 'invita…ion', 'invitation', 'aux fêtes de Versailles.', 'Pense au verbe « inviter » : on y voit le t. On écrit donc invitation.'),
    N('u8-his-202', 2, T, 'Au musée Guimet, à Paris, on admire une', 'collec…ion', 'collection', 'd\'objets venus de Chine et du Japon.', 'Pense au verbe « collecter » : on y voit le t. On écrit donc collection.'),
    N('u8-his-203', 2, T, 'Au XVIe siècle, l\'imprimeur doit obtenir la', 'permi…ion', 'permission', 'du roi pour publier un livre.', 'Le verbe est « permettre ». Avec les verbes en -mettre, on écrit -ssion : la permission.'),
    N('u8-his-204', 2, T, 'La classe part en', 'excur…ion', 'excursion', 'au pont du Gard.', 'Ici, après la lettre r, on trouve -sion avec un seul s : une excursion.'),
    N('u8-his-205', 2, T, 'Selon la', 'tradi…ion', 'tradition', 'japonaise, on admire les cerisiers en fleurs au printemps.', '-tion est la fin la plus fréquente : la tradition, comme une addition ou la natation.'),
    N('u8-his-206', 2, T, 'Le phare de Cordouan guide la', 'naviga…ion', 'navigation', 'à l\'entrée de la Gironde.', 'Pense à « navigateur » : on y voit le t. On écrit donc navigation.'),
    N('u8-his-207', 2, T, 'Les visiteurs regardent la galerie des Glaces avec', 'admira…ion', 'admiration', '.', 'Pense à « admirateur » : on y voit le t. On écrit donc admiration.'),
    N('u8-his-208', 2, T, 'Il existe plusieurs', 'ver…ions', 'versions', 'du conte de Cendrillon, dont celle de Charles Perrault.', 'Ici, après la lettre r, on trouve -sion avec un seul s : une version.'),
    N('u8-his-209', 2, T, 'Sur les cartes anciennes, la rose des vents indique toutes les', 'direc…ions', 'directions', '.', 'Pense à « directeur » : on y voit le t. On écrit donc direction.'),
    N('u8-his-210', 2, T, 'Les romans de Jules Verne montrent une incroyable', 'imagina…ion', 'imagination', '.', 'Pense à « imaginatif » : on y entend le t. On écrit donc imagination.'),

    // Palier 3 : saisie, des mots plus longs
    N('u8-his-301', 3, T, 'En Inde, une longue', 'proce…ion', 'procession', 'd\'éléphants décorés anime certaines fêtes.', 'Procession est un nom en -ssion à retenir, comme passion. Un seul s ferait « z ».'),
    N('u8-his-302', 3, T, 'La', 'construc…ion', 'construction', 'de Notre-Dame de Paris commence en 1163.', 'Pense à « constructeur » : on y voit le t. On écrit donc construction.'),
    N('u8-his-303', 3, T, 'Dans les salons du XVIIIe siècle, l\'art de la', 'conversa…ion', 'conversation', 'est très apprécié.', '-tion est la fin la plus fréquente : la conversation, comme la récréation.'),
    N('u8-his-304', 3, T, 'La', 'conclu…ion', 'conclusion', 'de mon exposé porte sur l\'invention de Louis Braille.', 'On entend « zion » : c\'est -sion avec un seul s. Pense à « conclure », sans t.'),
    N('u8-his-305', 3, T, '« Bâtir des châteaux en Espagne » est une', 'expre…ion', 'expression', 'déjà connue au Moyen Âge.', 'Expression se retient avec deux s, comme « impression ».'),
    N('u8-his-306', 3, T, 'Pour la', 'récita…ion', 'récitation', ', Jade apprend une fable de La Fontaine.', 'Pense au verbe « réciter » : on y voit le t. On écrit donc récitation.'),
    N('u8-his-307', 3, T, 'Au XVe siècle, l\'imprimerie permet la', 'diffu…ion', 'diffusion', 'rapide des livres.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « diffuser », qui a aussi un s.'),
    N('u8-his-308', 3, T, 'Jules Ferry veut offrir une', 'éduca…ion', 'éducation', 'à tous les enfants.', 'Pense à « éducateur » : on y voit le t. On écrit donc éducation.'),
    N('u8-his-309', 3, T, 'Le commandant Cousteau consacre sa vie à l\'', 'explora…ion', 'exploration', 'des océans.', 'Pense à « explorateur » : on y voit le t. On écrit donc exploration.'),
    N('u8-his-310', 3, T, 'Les astronomes mayas faisaient des', 'prédic…ions', 'prédictions', 'précises sur les éclipses.', 'Après le son « k » du c, on écrit -tion : une prédiction, comme une direction ou une action.'),

    // Palier 4 : pièges, les noms à retenir
    N('u8-his-401', 4, T, 'Dans le salon de Madame Geoffrin, une', 'discu…ion', 'discussion', 'animée réunit savants et artistes.', 'Piège ! « Discuter » a un t, mais on écrit discussion, avec deux s. C\'est un nom à retenir.'),
    N('u8-his-402', 4, T, 'Le public accueille d\'abord le chemin de fer avec un peu de', 'suspi…ion', 'suspicion', ', puis l\'adopte avec joie.', 'Piège ! Ni -tion ni -sion : suspicion s\'écrit -cion, une rare exception. Pense à « suspicieux ».'),
    N('u8-his-403', 4, T, 'Le dictionnaire d\'Émile Littré aide à la', 'compréhen…ion', 'compréhension', 'des mots anciens.', 'Piège ! Pense à « compréhensible » : on y voit le s. On écrit donc compréhension, avec un seul s.'),
    N('u8-his-404', 4, T, 'Une', 'émi…ion', 'émission', 'de radio raconte la vie de Marie Curie.', 'Piège ! Le verbe est « émettre ». Avec les verbes en -mettre, on écrit -ssion : une émission.'),
    N('u8-his-405', 4, T, 'Les vitraux de la cathédrale racontent une', 'succe…ion', 'succession', 'de scènes en couleurs.', 'Piège ! Pense au verbe « succéder » : comme « concéder » donne « concession », il donne un nom en -ssion.'),
    N('u8-his-406', 4, T, 'Ce manuscrit enluminé est la', 'posse…ion', 'possession', 'la plus précieuse de l\'abbaye.', 'Piège ! Pense à « posséder », qui a déjà deux s. On entend « s » entre deux voyelles : possession.'),
    N('u8-his-407', 4, T, 'Les savants de 1799 fixent la longueur du mètre avec une grande', 'préci…ion', 'précision', '.', 'Piège ! On entend « zion » : -sion avec un seul s. Pense à « précise », qui a aussi un s.'),
    N('u8-his-408', 4, T, 'Au Moyen Âge, les étudiants de la Sorbonne débattent d\'une', 'ques…ion', 'question', 'difficile.', 'Piège ! Après s, le t de -tion se prononce vraiment « t » : une question, comme la digestion.'),
    N('u8-his-409', 4, T, 'Louis Braille trouve une', 'solu…ion', 'solution', 'ingénieuse : des points en relief que l\'on lit du bout des doigts.', 'Piège ! On entend « sion », mais c\'est -tion, la fin la plus fréquente : une solution, comme une addition.'),
    N('u8-his-410', 4, T, 'Depuis 1994, le tunnel sous la Manche assure la', 'conne…ion', 'connexion', 'entre la France et l\'Angleterre.', 'Piège ! Malgré « connecter », ce n\'est ni -tion ni -sion : on écrit -xion, comme « réflexion ».')
  ]);
})();
