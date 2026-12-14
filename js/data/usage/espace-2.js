/** Thème espace : phrases des terres 5 à 8 de la route de l'orthographe d'usage. Textes originaux. */
(function () {
  const T = 'espace';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const H = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, le son est bien net dans le mot
    S('u5-esp-101', 1, T, 'La', 'fu…ée', 'fusée', 'décolle et file vers les étoiles.', 'Entre deux voyelles, un seul s chante « z » : fu-sée. Avec deux s, on lirait « fussée ».', ['fussée', 'fucée', 'fuzée']),
    S('u5-esp-102', 1, T, 'Une fine', 'pou…ière', 'poussière', 'recouvre le sol de la Lune.', 'On entend « s » entre deux voyelles (ou et i) : il faut doubler le s. Avec un seul s, on lirait « pouzière ».', ['pousière', 'poucière', 'pouçière']),
    S('u5-esp-103', 1, T, 'La fusée prend de la', 'vite…e', 'vitesse', 'en traversant les nuages.', 'Entre deux voyelles, il faut ss pour entendre « s ». Avec un seul s, on lirait « vitèze ».', ['vitese', 'vitece', 'viteçe']),
    S('u5-esp-104', 1, T, 'Les astronautes flottent dans l\'', 'espa…e', 'espace', 'sans jamais toucher le sol.', 'Devant le e, le c fait déjà « s » : espace. Pas besoin de cédille ni de deux s ici.', ['espasse', 'espase', 'espaçe']),
    S('u5-esp-105', 1, T, 'Le jeune', 'gar…on', 'garçon', 'rêve de devenir astronaute.', 'Devant le o, le c ferait « k » : « garcon » se lirait « garkon ». La cédille lui garde le son « s ».', ['garcon', 'garsson', 'garson']),
    S('u5-esp-106', 1, T, 'Sur Mars, les pôles sont couverts de', 'gla…e', 'glace', '.', 'Devant le e, le c chante déjà « s » : la glace. On ne met ni cédille ni deux s.', ['glasse', 'glase', 'glaçe']),
    S('u5-esp-107', 1, T, 'Le pilote nous montre la', 'ba…e', 'base', 'de lancement des fusées.', 'Entre deux voyelles, un seul s chante « z » : une base. Avec deux s, on lirait « basse », un autre mot.', ['basse', 'bace', 'baçe']),
    S('u5-esp-108', 1, T, 'Un', 'me…age', 'message', 'de la station arrive au centre de contrôle.', 'Entre deux voyelles (e et a), il faut ss pour entendre « s ». Un seul s ferait « mézage ».', ['mesage', 'mecage', 'meçage']),
    S('u5-esp-109', 1, T, 'Le compte à rebours est fini : nous', 'lan…ons', 'lançons', 'la fusée !', 'Devant le o, le c ferait « k ». La cédille garde le son « s » de lancer : nous lançons.', ['lancons', 'lanssons', 'lansons']),
    S('u5-esp-110', 1, T, 'Le télescope a', 'aper…u', 'aperçu', 'une nouvelle comète.', 'Devant le u, il faut une cédille pour que le c chante « s » : aperçu, comme reçu.', ['apercu', 'aperssu', 'apersu']),

    // Palier 2 : saisie, mots courants
    S('u5-esp-201', 2, T, 'Dans la fusée, chaque', 'pa…ager', 'passager', 'attache sa ceinture.', 'Entre deux voyelles, on double le s pour entendre « s » : pa-ssa-ger. Un seul s ferait « pazager ».'),
    S('u5-esp-202', 2, T, 'Le Soleil est une étoile très', 'pui…ante', 'puissante', '.', 'Entre ui et a, il faut deux s pour entendre « s ». Avec un seul, on lirait « puizante ».'),
    S('u5-esp-203', 2, T, 'Le', 'lan…ement', 'lancement', 'de la fusée est prévu demain matin.', 'Devant le e, le c chante « s » sans cédille. Pense au verbe « lancer », qui s\'écrit aussi avec un c.'),
    S('u5-esp-204', 2, T, 'Dans l\'espace, il règne un grand', 'silen…e', 'silence', '.', 'Devant le e, le c fait « s » : le silence. Pense à « silencieux », qui garde le c.'),
    S('u5-esp-205', 2, T, 'Mon amie a', 're…u', 'reçu', 'un livre sur les planètes.', 'Devant le u, le c ferait « k ». Il faut la cédille pour entendre « s » : elle a reçu.'),
    S('u5-esp-206', 2, T, 'La', 'surfa…e', 'surface', 'de Mars est couverte de cailloux rouges.', 'Devant le e, le c chante « s » : la surface. La cédille ne sert que devant a, o et u.'),
    S('u5-esp-207', 2, T, 'Au planétarium, nous apprenons une', 'le…on', 'leçon', 'sur les étoiles.', 'Devant le o, le c ferait « k ». La cédille lui garde le son « s » : une leçon.'),
    S('u5-esp-208', 2, T, 'Vénus est une planète', 'voi…ine', 'voisine', 'de la Terre.', 'Entre deux voyelles, un seul s chante « z » : voisine. Avec deux s, on lirait « voissine ».'),
    S('u5-esp-209', 2, T, 'Le', 'vi…age', 'visage', 'de l\'astronaute sourit derrière la vitre du casque.', 'Entre deux voyelles, un seul s fait « z » : vi-sage. Deux s donneraient le son « s ».'),
    S('u5-esp-210', 2, T, 'Au', 'mu…ée', 'musée', 'de l\'air et de l\'espace, nous voyons une vraie fusée.', 'Entre u et é, un seul s chante « z » : un musée, comme une fusée ou une rose.'),

    // Palier 3 : saisie, mots un peu plus longs
    S('u5-esp-301', 3, T, 'La', 'distan…e', 'distance', 'entre la Terre et la Lune est immense.', 'Devant le e, le c fait « s » : la distance. Les noms en -ance s\'écrivent souvent avec c, comme la chance.'),
    S('u5-esp-302', 3, T, 'Ce télescope a été', 'con…u', 'conçu', 'pour voir des galaxies lointaines.', 'Devant le u, le c ferait « k ». La cédille garde le son « s » : conçu, comme reçu.'),
    S('u5-esp-303', 3, T, 'Ce matin, nous', 'commen…ons', 'commençons', 'notre carnet d\'observation du ciel.', 'Devant le o, le c ferait « k ». La cédille garde le son « s » de commencer : nous commençons.'),
    S('u5-esp-304', 3, T, 'Loin derrière Neptune, les astronomes ont repéré une comète d\'une taille', 'colo…ale', 'colossale', '.', 'Entre o et a, il faut ss pour entendre « s » : colossale, comme un colosse. Avec un seul s, on lirait « colozale ».'),
    S('u5-esp-305', 3, T, 'Pour réparer la station, l\'astronaute emporte tout le matériel', 'néce…aire', 'nécessaire', '.', 'Deux sons « s » à combiner : le premier s\'écrit c devant le e, le second ss entre e et ai : nécessaire.'),
    S('u5-esp-306', 3, T, 'Avant chaque sortie, l\'astronaute vérifie que sa', 'combinai…on', 'combinaison', 'est bien étanche.', 'Entre ai et o, un seul s chante « z » : combinaison, comme la maison. Avec ss, on lirait « combinaisson ».'),
    S('u5-esp-307', 3, T, 'Pendant toute la nuit, les techniciens remplissent les', 'ré…ervoirs', 'réservoirs', 'de la fusée.', 'Entre é et e, un seul s chante « z » : un réservoir, comme une réserve. Avec ss, on entendrait « s ».'),
    S('u5-esp-308', 3, T, 'La lumière de cette étoile est très', 'inten…e', 'intense', '.', 'Après une consonne (ici n), un seul s suffit pour faire « s » : intense, comme une danse.'),
    S('u5-esp-309', 3, T, 'Le pilote suit un calcul', 'pré…is', 'précis', 'pour se poser sur la Lune.', 'Devant le i, le c chante « s » sans cédille : précis. Au féminin, on garde le c : précise.'),
    S('u5-esp-310', 3, T, 'Sur Mars, une tempête de sable', 'effa…ait', 'effaçait', 'peu à peu les traces du robot.', 'Devant le a, le c ferait « k ». La cédille garde le son « s » du verbe effacer : elle effaçait.'),

    // Palier 4 : pièges (désert / dessert, base / basse, un seul s après une consonne)
    S('u5-esp-401', 4, T, 'Mars ressemble à un grand', 'dé…ert', 'désert', 'rouge et sec.', 'Piège ! Ici, on entend « z » : un désert, sans eau. Avec ss, le « dessert » se mange à la fin du repas.'),
    S('u5-esp-402', 4, T, 'Au', 'de…ert', 'dessert', ', les astronautes partagent une compote de pommes.', 'Piège ! Le dessert se mange : on entend « s », donc ss. Avec un seul s, ce serait le désert.'),
    S('u5-esp-403', 4, T, 'La station tourne sur une orbite', 'ba…e', 'basse', 'autour de la Terre.', 'Piège ! On entend « s » : une orbite basse, avec ss. Avec un seul s, on lirait « base ».'),
    S('u5-esp-404', 4, T, 'Pour mieux voir, nous', 'ob…ervons', 'observons', 'Jupiter avec des jumelles.', 'Piège ! Après la consonne b, un seul s suffit pour faire « s » : observer. On ne double pas le s.'),
    S('u5-esp-405', 4, T, 'Chaque', 'per…onne', 'personne', 'du club regarde la pluie d\'étoiles filantes.', 'Piège ! Après le r, un seul s suffit pour faire « s » : personne. On ne double le s qu\'entre deux voyelles.'),
    S('u5-esp-406', 4, T, 'Cette nuit-là, au-dessus des montagnes enneigées, nous', 'aper…ûmes', 'aperçûmes', 'une étoile filante.', 'Piège ! Même dans ce passé simple rare, le verbe apercevoir garde son son « s » : devant le û, il faut la cédille, nous aperçûmes.'),
    S('u5-esp-407', 4, T, 'Le retour des astronautes est une belle', 'réu…ite', 'réussite', '.', 'Piège ! Entre u et i, il faut ss pour entendre « s ». Pense à « réussir », qui a déjà deux s.'),
    S('u5-esp-408', 4, T, 'En', 'ape…anteur', 'apesanteur', ', les gouttes d\'eau flottent comme de petites billes.', 'Piège ! Malgré le a- du début, on entend « z » entre e et a : un seul s, apesanteur, comme pesanteur.'),
    S('u5-esp-409', 4, T, 'Une forme de vie minuscule sur Mars ? Pour certains savants, c\'est', 'vrai…emblable', 'vraisemblable', '.', 'Piège ! Entre deux voyelles, on entend pourtant « s » : le mot est formé de vrai + semblable et garde le s unique de « semblable ».'),
    S('u5-esp-410', 4, T, 'Les savants', 'pla…ent', 'placent', 'le télescope tout en haut de la montagne.', 'Piège ! Devant le e, le c chante déjà « s » : ils placent. La cédille ne sert que devant a, o, u : nous plaçons.')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g dur ou g doux selon la lettre qui suit
    G('u6-esp-101', 1, T, 'Dans Train de nuit dans la Voie lactée, deux amis traversent notre', '…alaxie', 'galaxie', '.', 'Devant le a, le g est dur : une galaxie. Pas besoin d\'ajouter un u, il ne sert que devant e ou i.', ['jalaxie', 'gualaxie', 'ghalaxie']),
    G('u6-esp-102', 1, T, 'La fusée traverse un gros', 'nua…e', 'nuage', 'blanc.', 'Devant le e, le g est doux comme un j : un nuage. Les mots en -age s\'écrivent avec g, jamais avec j.', ['nuaje', 'nuague', 'nuagge']),
    G('u6-esp-103', 1, T, 'Le', 'voya…e', 'voyage', 'vers la Lune dure trois jours.', 'Devant le e, le g chante « j » : un voyage. Pense à « voyageur », qui garde le g.', ['voyaje', 'voyague', 'voyagge']),
    G('u6-esp-104', 1, T, 'Le', '…ide', 'guide', 'de l\'observatoire nous montre les étoiles.', 'Devant le i, le g serait doux : « gide » se lirait « jide ». Le u garde le g dur : un guide.', ['gide', 'gyde', 'jide']),
    G('u6-esp-105', 1, T, 'La comète a une', 'lon…e', 'longue', 'queue brillante.', 'Sans u, on lirait « lonje ». Le u garde le g dur devant le e : une longue queue, comme une bague.', ['longe', 'longgue', 'lonje']),
    G('u6-esp-106', 1, T, 'Mars est appelée la planète', 'rou…e', 'rouge', '.', 'Devant le e, le g est doux comme un j : rouge. Pense à « rougir », qui garde aussi le g.', ['rouje', 'rougue', 'roughe']),
    G('u6-esp-107', 1, T, 'Nous regardons une belle', 'ima…e', 'image', 'de Saturne et de ses anneaux.', 'Devant le e, le g fait « j » : une image. Pense à « imagination », de la même famille, qui garde le g.', ['imaje', 'imague', 'imagge']),
    G('u6-esp-108', 1, T, 'Ce soir, nous', 'man…ons', 'mangeons', 'au pied du télescope.', 'Pour garder un g doux devant le o, on glisse un e : nous mangeons. Sans ce e, on lirait « mangon ».', ['mangons', 'manjons', 'manguons']),
    G('u6-esp-109', 1, T, 'Bételgeuse est une étoile', '…éante', 'géante', 'très lumineuse.', 'Devant le é, le g est doux comme un j. Ce mot s\'écrit avec g, comme « géant » et « gigantesque ».', ['jéante', 'guéante', 'ghéante']),
    G('u6-esp-110', 1, T, 'Pour sortir, l\'astronaute enfile ses', '…ants', 'gants', 'épais.', 'Devant le a, le g est dur : des gants. Pas besoin du u, il ne sert que devant e ou i.', ['guants', 'jants', 'ghants']),

    // Palier 2 : saisie
    G('u6-esp-201', 2, T, 'Saturne est une planète', '…igantesque', 'gigantesque', '.', 'Devant le i, le g est doux comme un j : gigantesque. Pense à « géant », de la même famille.'),
    G('u6-esp-202', 2, T, 'La fusée attend dans son', 'han…ar', 'hangar', 'avant le départ.', 'Devant le a, le g reste dur : un hangar. On n\'ajoute pas de u devant a, o ou u.'),
    G('u6-esp-203', 2, T, 'Le', 'dialo…e', 'dialogue', 'entre la station et la Terre dure longtemps.', 'Sans u, on lirait « dialoje ». Le u garde le g dur devant le e : un dialogue.'),
    G('u6-esp-204', 2, T, 'Le', 'catalo…e', 'catalogue', 'des étoiles compte des milliers de noms.', 'Le u garde le g dur devant le e : un catalogue. Sans lui, on lirait « cataloje ».'),
    G('u6-esp-205', 2, T, 'Un', 'in…énieur', 'ingénieur', 'vérifie les moteurs de la fusée.', 'Devant le é, le g est doux comme un j : ingénieur. Pense à « ingénieux », qui garde le g.'),
    G('u6-esp-206', 2, T, 'Les panneaux solaires fournissent de l\'', 'éner…ie', 'énergie', 'à la station.', 'Devant le i, le g chante « j » : l\'énergie. Pense à « énergique », de la même famille.'),
    G('u6-esp-207', 2, T, 'Les aurores polaires sont un spectacle', 'ma…ique', 'magique', '.', 'Devant le i, le g est doux comme un j : magique. Pense à « magie », qui garde le g.'),
    G('u6-esp-208', 2, T, 'L\'astronaute tourne la', 'pa…e', 'page', 'de son carnet de bord.', 'Devant le e, le g fait « j » : une page. Ce son s\'écrit g, et jamais j, à la fin de ce mot.'),
    G('u6-esp-209', 2, T, 'L\'astronaute, très', 'a…ile', 'agile', ', se faufile entre les modules.', 'Devant le i, le g est doux comme un j : agile. Pense à « agilité », qui garde le g.'),
    G('u6-esp-210', 2, T, 'Ce soir, nous', '…ettons', 'guettons', 'le passage de la comète.', 'Sans u, on lirait « jettons ». Le u garde le g dur devant le e : nous guettons.'),

    // Palier 3 : saisie, e ou u à glisser
    G('u6-esp-301', 3, T, 'Une', '…irlande', 'guirlande', 'd\'étoiles brille au-dessus de l\'observatoire.', 'Le u garde le g dur devant le i : une guirlande. Sans lui, on lirait « jirlande ».'),
    G('u6-esp-302', 3, T, 'Le Soleil se couche : le ciel devient', 'oran…e', 'orange', '.', 'Devant le e, le g est doux comme un j : orange. Pense à « orangé », qui garde le g.'),
    G('u6-esp-303', 3, T, 'Sur sa carte, le Gun-Club note la latitude et la', 'lon…itude', 'longitude', 'de son canon géant.', 'Devant le i, le g est doux comme un j : longitude. On écrit g, et non j, comme dans « gigantesque ».'),
    G('u6-esp-304', 3, T, 'Depuis la cabine, nous', 'diri…ons', 'dirigeons', 'la fusée vers la Lune.', 'Pour garder le g doux devant le o, on glisse un e : nous dirigeons, comme nous mangeons.'),
    G('u6-esp-305', 3, T, 'Hier, l\'astronaute', 'ran…ait', 'rangeait', 'ses outils dans un tiroir.', 'Devant le a, on glisse un e pour garder le g doux : il rangeait, du verbe ranger.'),
    G('u6-esp-306', 3, T, 'La sonde', 'plon…ait', 'plongeait', 'doucement vers Jupiter.', 'Pour garder le son « j » devant le a, on ajoute un e : elle plongeait, du verbe plonger.'),
    G('u6-esp-307', 3, T, 'Pendant les longs mois de la mission, les astronautes', 'parta…aient', 'partageaient', 'tous leurs repas.', 'Devant le a, on glisse un e pour garder le g doux : ils partageaient, du verbe partager.'),
    G('u6-esp-308', 3, T, 'Dans la station, une machine fabrique l\'', 'oxy…ène', 'oxygène', 'que respirent les astronautes.', 'Devant le è, le g est doux comme un j : l\'oxygène. Ce son s\'écrit g, et non j, dans ce mot savant.'),
    G('u6-esp-309', 3, T, 'Le Petit Prince, un peu', 'fati…é', 'fatigué', ', s\'endort loin de sa planète.', 'Sans u, on lirait « fatijé ». Le u garde le g dur devant le é : fatigué.'),
    G('u6-esp-310', 3, T, 'Soudain, une comète à la longue chevelure', 'sur…issait', 'surgissait', 'derrière la Lune.', 'Devant le i, le g est doux comme un j : elle surgissait, du verbe surgir. Aucun e n\'est à glisser devant i.'),

    // Palier 4 : pièges (u muet mais indispensable, e glissé, g déjà dur)
    G('u6-esp-401', 4, T, 'Pour la mission, les astronautes préparent leurs', 'baga…es', 'bagages', '.', 'Piège ! Le premier g est dur devant a, le second doux devant e : des bagages. Aucun u n\'est utile.'),
    G('u6-esp-402', 4, T, 'Nous', 'chan…ons', 'changeons', 'de place pour mieux voir la Lune.', 'Piège ! Devant le o, il faut un e pour garder le g doux : nous changeons. Sinon, on lirait « changon ».'),
    G('u6-esp-403', 4, T, 'La', 'navi…ation', 'navigation', 'de la fusée est réglée par ordinateur.', 'Piège ! Devant le a, le g est dur sans u : navigation. Le u de « naviguer » disparaît ici.'),
    G('u6-esp-404', 4, T, 'Près de l\'aimant de la cabine, l\'', 'ai…ille', 'aiguille', 'de la boussole s\'affole.', 'Piège ! Dans aiguille, le u se prononce (ai-gu-ille) : il garde le g dur devant le i et s\'écrit, même s\'il semble se fondre dans le son.'),
    G('u6-esp-405', 4, T, 'Une fusée', 'ar…entée', 'argentée', 'brille au soleil.', 'Piège ! On entend « j », mais devant le e, c\'est un g : argentée, comme l\'argent.'),
    G('u6-esp-406', 4, T, 'Les savants découvrent une planète', 'étran…e', 'étrange', '.', 'Piège ! Devant le e, le son « j » s\'écrit g : étrange. Pense à « étrangeté », qui garde le g.'),
    G('u6-esp-407', 4, T, 'Dans la station, rien ne', 'bou…ait', 'bougeait', 'pendant la nuit.', 'Piège ! Devant le a, on glisse un e pour garder le son « j » : il bougeait, du verbe bouger.'),
    G('u6-esp-408', 4, T, 'Comme les marins d\'autrefois, nous', 'navi…ons', 'naviguons', 'en nous repérant aux étoiles.', 'Piège ! Devant le o, le g serait dur même sans u, mais le verbe naviguer garde son u à toutes ses formes : nous naviguons. Le nom navigation, lui, n\'en a pas.'),
    G('u6-esp-409', 4, T, 'Le pilote porte une', 'ba…e', 'bague', 'en forme d\'étoile.', 'Piège ! On n\'entend pas le u, mais il est indispensable : sans lui, on lirait « baje ».'),
    G('u6-esp-410', 4, T, 'L\'entraînement des futurs astronautes, avec ses longues séances de course, est très', 'fati…ant', 'fatigant', '.', 'Piège ! L\'adjectif s\'écrit sans u : un entraînement fatigant. Avec un u, « fatiguant » est une forme du verbe : en se fatiguant.')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, ph, th, y, ch et h des mots savants
    H('u7-esp-101', 1, T, 'La Terre est entourée d\'une', 'atmo…ère', 'atmosphère', 'qui nous protège.', 'Le ph se prononce « f » : il vient du grec. Retiens atmosphère avec « atmosphérique », de la même famille.', ['atmosfère', 'atmosffère', 'atmospère']),
    H('u7-esp-102', 1, T, 'Notre planète tourne autour du Soleil, dans le', 's…stème', 'système', 'solaire.', 'Ici, le son « i » s\'écrit y, une lettre venue du grec : système. Retiens-le avec « systématique ».', ['sistème', 'systtème', 'cistème']),
    H('u7-esp-103', 1, T, 'Le', '…ermomètre', 'thermomètre', 'de la station indique la température.', 'Le th se prononce « t » : thermomètre. Pense à « thermique » et à « thermos », de la même famille.', ['termomètre', 'ttermomètre', 'tthermomètre']),
    H('u7-esp-104', 1, T, 'Un satellite envoie une', '…oto', 'photo', 'de la Terre.', 'Dans photo, le ph se prononce « f ». Pense à « photographe », de la même famille, qui garde le ph.', ['foto', 'fotho', 'ffoto']),
    H('u7-esp-105', 1, T, 'Le', '…ronomètre', 'chronomètre', 'mesure la durée de la sortie dans l\'espace.', 'Ici, ch se prononce « k », comme dans une chorale. Pense à « chronologie », de la même famille.', ['cronomètre', 'kronomètre', 'khronomètre']),
    H('u7-esp-106', 1, T, 'Le Soleil se couche à l\'', '…orizon', 'horizon', '.', 'Le h du début ne se prononce pas, mais il s\'écrit : l\'horizon. Pense à « horizontal », qui garde le h.', ['orizon', 'aurizon', 'oryzon']),
    H('u7-esp-107', 1, T, 'Le', 'c…cle', 'cycle', 'de la Lune dure environ un mois.', 'Dans cycle, le son « i » s\'écrit y. Pense à « bicyclette », de la même famille, qui garde le y.', ['cicle', 'sicle', 'cyccle']),
    H('u7-esp-108', 1, T, 'Le Soleil contient surtout de l\'', 'h…drogène', 'hydrogène', '.', 'Le y se prononce « i » et le h ne s\'entend pas : hydrogène. Pense à « hydravion », qui commence aussi par hy.', ['hidrogène', 'idrogène', 'hydrojène']),
    H('u7-esp-109', 1, T, 'Une éclipse de Soleil est un', '…énomène', 'phénomène', 'magnifique.', 'Le ph se prononce « f » : phénomène. C\'est un mot savant venu du grec, à mémoriser avec son ph.', ['fénomène', 'ffénomène', 'fhénomène']),
    H('u7-esp-110', 1, T, 'Les noms des planètes viennent souvent de la', 'm…thologie', 'mythologie', '.', 'Le y fait « i » et le th fait « t » : mythologie. Pense à « mythe », de la même famille.', ['mithologie', 'mytologie', 'mittologie']),

    // Palier 2 : saisie
    H('u7-esp-201', 2, T, 'Par le', '…ublot', 'hublot', ', l\'astronaute voit la Terre toute bleue.', 'Le h du début ne se prononce pas, mais il s\'écrit : un hublot. C\'est un mot à mémoriser.'),
    H('u7-esp-202', 2, T, 'L\'', '…élium', 'hélium', 'est le deuxième gaz le plus présent dans le Soleil.', 'Le h ne s\'entend pas, mais il s\'écrit : l\'hélium. Ce nom vient de « hélios », le Soleil en grec.'),
    H('u7-esp-203', 2, T, 'Le', 'gra…ique', 'graphique', 'montre la vitesse de la fusée.', 'Le ph se prononce « f » : graphique. Pense à « photographie », qui contient aussi -graph-.'),
    H('u7-esp-204', 2, T, 'Neil Armstrong est le premier être', '…umain', 'humain', 'à marcher sur la Lune.', 'Le h du début ne s\'entend pas : humain. Pense à « humanité », de la même famille, qui garde le h.'),
    H('u7-esp-205', 2, T, 'Le Soleil est une étoile d\'un', 't…pe', 'type', 'assez commun.', 'Le son « i » s\'écrit y : un type. Pense à « typique », de la même famille, qui garde le y.'),
    H('u7-esp-206', 2, T, 'La station est faite de modules en forme de', 'c…lindre', 'cylindre', '.', 'Le son « i » s\'écrit y : un cylindre. C\'est un mot savant venu du grec, à retenir avec son y.'),
    H('u7-esp-207', 2, T, 'Grâce au', 'télé…one', 'téléphone', 'satellite, l\'astronaute parle à sa famille.', 'Le ph se prononce « f » : téléphone. Pense à « microphone », qui finit aussi par -phone.'),
    H('u7-esp-208', 2, T, 'Les élèves applaudissent avec', 'en…ousiasme', 'enthousiasme', 'au décollage.', 'Le th se prononce « t » : enthousiasme. Retiens-le avec « enthousiaste », de la même famille.'),
    H('u7-esp-209', 2, T, 'L\'', '…iver', 'hiver', 'est une belle saison pour observer Orion.', 'Le h du début ne se prononce pas : l\'hiver. Pense à « hivernal », de la même famille, qui garde le h.'),
    H('u7-esp-210', 2, T, 'L\'astronaute est en forme comme un', 'a…lète', 'athlète', '.', 'Le th se prononce « t » : athlète. Pense à « athlétisme », de la même famille, qui garde le th.'),

    // Palier 3 : saisie, mots savants plus longs
    H('u7-esp-301', 3, T, 'Le radar capte l\'', 'é…o', 'écho', 'de ses ondes sur la Lune.', 'Ici, ch se prononce « k » : un écho. C\'est un mot savant à mémoriser, comme une chorale.'),
    H('u7-esp-302', 3, T, 'Cette sortie dans l\'espace est un exploit', 'te…nique', 'technique', '.', 'Le ch se prononce « k » : technique. Pense à « technologie », de la même famille.'),
    H('u7-esp-303', 3, T, 'Les savants proposent une', 'h…pothèse', 'hypothèse', 'sur l\'origine de la Lune.', 'Le son « i » s\'écrit y, et le h du début ne s\'entend pas : hypothèse. C\'est un mot savant venu du grec.'),
    H('u7-esp-304', 3, T, 'Les astronomes nomment certaines étoiles avec l\'', 'al…abet', 'alphabet', 'grec.', 'Le ph se prononce « f » : alphabet. Ce mot vient des deux premières lettres grecques, alpha et bêta.'),
    H('u7-esp-305', 3, T, 'Pendant les longues missions, un', 'ps…chologue', 'psychologue', 'aide les astronautes à garder le moral.', 'Le son « i » s\'écrit y, et ch se prononce « k » : psychologue. Pense à « psychologie », de la même famille.'),
    H('u7-esp-306', 3, T, 'Nous étudions la', 'géogra…ie', 'géographie', 'de Mars, avec ses volcans et ses vallées.', 'Le ph se prononce « f » : géographie. Pense à « géographe », de la même famille, qui garde le ph.'),
    H('u7-esp-307', 3, T, 'Chaque planète tourne autour du Soleil à son propre', 'r…thme', 'rythme', '.', 'Le y fait « i » et le th fait « t » : rythme. Pense à « rythmique », de la même famille.'),
    H('u7-esp-308', 3, T, 'Vue depuis la Lune, la Terre ressemble à une', 's…ère', 'sphère', 'bleue suspendue dans le noir.', 'Le ph se prononce « f » : une sphère. On le retrouve à la fin d\'atmosphère, de la même famille.'),
    H('u7-esp-309', 3, T, 'Les trous noirs gardent encore bien des', 'm…stères', 'mystères', '.', 'Le son « i » s\'écrit y : un mystère. Pense à « mystérieux », qui garde aussi le y.'),
    H('u7-esp-310', 3, T, 'La', '…ysique', 'physique', 'explique pourquoi les planètes tournent.', 'Le ph se prononce « f » : la physique. Pense à « physicien », le savant qui l\'étudie.'),

    // Palier 4 : pièges (h aspiré, ch « k », deux difficultés dans le même mot)
    H('u7-esp-401', 4, T, 'Un', 'or…estre', 'orchestre', 'joue la musique du film sur l\'espace.', 'Piège ! Ici, ch se prononce « k » : un orchestre. On n\'écrit ni k ni qu dans ce mot savant.'),
    H('u7-esp-402', 4, T, 'Les astronautes sont les', '…éros', 'héros', 'de la journée.', 'Piège ! Le h ne se prononce pas, mais il empêche la liaison : les / héros. Il s\'écrit donc bien.'),
    H('u7-esp-403', 4, T, 'Les deux ailes de la navette sont', 's…métriques', 'symétriques', '.', 'Piège ! Le son « i » s\'écrit y : symétrique. Pense à « symétrie », de la même famille.'),
    H('u7-esp-404', 4, T, 'Par', '…asard', 'hasard', ', la sonde a découvert une petite lune de Saturne.', 'Piège ! On n\'entend pas le h du début, mais il s\'écrit : par hasard. C\'est un mot à mémoriser.'),
    H('u7-esp-405', 4, T, 'Les élèves écoutent l\'astronome dans un grand', 'am…ithéâtre', 'amphithéâtre', '.', 'Piège ! Deux lettres savantes : ph se prononce « f » et th « t ». Amphithéâtre se termine comme théâtre.'),
    H('u7-esp-406', 4, T, 'L\'', '…ôtesse', 'hôtesse', 'nous accueille au planétarium.', 'Piège ! Le h du début ne s\'entend pas : l\'hôtesse. Il s\'écrit, comme dans « hôtel », de la même famille.'),
    H('u7-esp-407', 4, T, 'Pour les Grecs anciens, au début du monde, tout était un grand', '…aos', 'chaos', '.', 'Piège ! Ici, ch se prononce « k » : le chaos. Pense à « chaotique », de la même famille.'),
    H('u7-esp-408', 4, T, 'Dans la station, où chaque goutte d\'eau est recyclée, l\'', '…giène', 'hygiène', 'demande beaucoup de soin.', 'Piège ! Deux lettres savantes au début : un h qu\'on n\'entend pas et un y qui fait « i » : l\'hygiène.'),
    H('u7-esp-409', 4, T, 'Les savants ont une', 'mé…ode', 'méthode', 'pour peser les planètes.', 'Piège ! On entend « t », mais on écrit th : une méthode. C\'est un mot savant à mémoriser.'),
    H('u7-esp-410', 4, T, 'Les astronautes rentrent sur Terre en', 'triom…e', 'triomphe', '.', 'Piège ! On entend « f », mais on écrit ph : un triomphe. Pense à « triompher », de la même famille.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion, -ssion ou -sion
    N('u8-esp-101', 1, T, 'L\'', 'explora…', 'exploration', 'de Mars commence avec de petits robots.', '-tion est la fin la plus fréquente : exploration, comme récréation. Le t s\'y prononce « s ».', ['explorassion', 'explorasion', 'exploracion']),
    N('u8-esp-102', 1, T, 'Les astronautes vivent dans la', 'sta…', 'station', 'spatiale pendant six mois.', '-tion est la fin la plus courante : la station. Ici, le t se prononce « s », comme dans « natation ».', ['stassion', 'stasion', 'stacion']),
    N('u8-esp-103', 1, T, 'La', 'mi…', 'mission', 'de l\'équipage commence ce matin.', 'Mission est un nom très courant en -ssion, comme passion : retiens-le. Un seul s ferait « mizion ».', ['mition', 'mision', 'micion']),
    N('u8-esp-104', 1, T, 'Grâce à cette', 'inven…', 'invention', ', les astronautes boivent de l\'eau propre.', 'Pense au verbe « inventer » : il contient un t, donc on écrit -tion : invention.', ['invension', 'invenssion', 'invencion']),
    N('u8-esp-105', 1, T, 'La', 'déci…', 'décision', 'de partir est prise ce matin.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « décider ».', ['décition', 'décission', 'décicion']),
    N('u8-esp-106', 1, T, 'Ce soir, la', 'télévi…', 'télévision', 'montre le décollage de la fusée.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans « décision ».', ['télévition', 'télévission', 'télévicion']),
    N('u8-esp-107', 1, T, 'Le directeur donne la', 'permi…', 'permission', 'de lancer la fusée.', 'Le verbe est « permettre » : avec les verbes en -mettre, on écrit -ssion : permission.', ['permition', 'permision', 'permicion']),
    N('u8-esp-108', 1, T, 'L\'', 'observa…', 'observation', 'des étoiles se fait la nuit.', '-tion est la fin la plus fréquente : observation. Pense aussi à « observateur », qui contient un t.', ['observassion', 'observasion', 'observacion']),
    N('u8-esp-109', 1, T, 'Les élèves écoutent l\'astronaute avec', 'atten…', 'attention', '.', 'Le t s\'entend dans « attentif » : on écrit donc -tion, comme dans attention.', ['attension', 'attenssion', 'attencion']),
    N('u8-esp-110', 1, T, 'L\'astronome parle de sa', 'pa…', 'passion', 'pour les comètes.', 'Passion est un des noms très courants en -ssion : retiens-le. Un seul s ferait « pazion ».', ['pation', 'pasion', 'pacion']),

    // Palier 2 : saisie
    N('u8-esp-201', 2, T, 'La', 'rota…', 'rotation', 'de la Terre sur elle-même dure un jour.', '-tion est la fin la plus fréquente : rotation. Pense aussi à « rotatif », qui garde le t.'),
    N('u8-esp-202', 2, T, 'Le pilote vérifie la', 'direc…', 'direction', 'de la fusée.', 'Pense à « directeur » : on y trouve un t. On écrit donc -tion : direction.'),
    N('u8-esp-203', 2, T, 'La', 'pre…', 'pression', 'de l\'air est contrôlée dans la cabine.', 'Pression est un nom courant en -ssion. Pense au verbe « presser », qui s\'écrit déjà avec ss.'),
    N('u8-esp-204', 2, T, 'Une', 'émi…', 'émission', 'de radio parle des pluies d\'étoiles.', 'Le verbe est « émettre » : avec les verbes en -mettre, on écrit -ssion : émission.'),
    N('u8-esp-205', 2, T, 'Notre classe part en', 'excur…', 'excursion', 'à l\'observatoire.', 'Ici, après le r, on trouve -sion : une excursion, comme une version. Ce n\'est ni -tion ni -ssion.'),
    N('u8-esp-206', 2, T, 'Le pilote calcule la', 'posi…', 'position', 'de la station.', '-tion est la fin la plus fréquente : position. Pense aussi à « positionner », qui garde le t.'),
    N('u8-esp-207', 2, T, 'Pendant la', 'récréa…', 'récréation', ', nous jouons aux astronautes.', '-tion est la fin la plus courante : la récréation. Le t s\'y prononce « s ».'),
    N('u8-esp-208', 2, T, 'Le centre envoie une', 'informa…', 'information', 'importante à la station.', '-tion est la fin la plus fréquente : information. Le t s\'y prononce « s », comme dans station.'),
    N('u8-esp-209', 2, T, 'La', 'construc…', 'construction', 'de la station a pris plusieurs années.', 'Pense à « constructeur » : on y entend un t. On écrit donc -tion : construction.'),
    N('u8-esp-210', 2, T, 'La', 'prépara…', 'préparation', 'du voyage dure plusieurs années.', '-tion est la fin la plus fréquente : préparation. Pense à « préparatif », qui garde le t.'),

    // Palier 3 : saisie, mots plus longs
    N('u8-esp-301', 3, T, 'Le Soleil brille grâce à la', 'fu…', 'fusion', 'de minuscules atomes.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « fusionner ».'),
    N('u8-esp-302', 3, T, 'La fusée avance grâce à la', 'propul…', 'propulsion', 'de ses moteurs.', 'Après le l, on écrit -sion : propulsion. Pense au verbe « propulser », avec un seul s.'),
    N('u8-esp-303', 3, T, 'C\'est une', 'occa…', 'occasion', 'unique de voir passer la comète.', 'On entend « zion » : c\'est -sion avec un seul s. Pense à « occasionnel », qui garde un seul s.'),
    N('u8-esp-304', 3, T, 'Une supernova est l\'', 'explo…', 'explosion', 'gigantesque d\'une étoile en fin de vie.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « exploser », qui s\'écrit aussi avec un seul s.'),
    N('u8-esp-305', 3, T, 'Une', 'érup…', 'éruption', 'de volcan a lieu sur Io, une lune de Jupiter.', '-tion est la fin la plus courante : éruption. Pense à « éruptif », qui garde le t.'),
    N('u8-esp-306', 3, T, 'Après des années de mesures, les chercheurs tirent une', 'conclu…', 'conclusion', 'prudente sur l\'eau de Mars.', 'On entend « zion » : c\'est -sion avec un seul s. Pense à « inclusion », qui se termine de la même façon.'),
    N('u8-esp-307', 3, T, 'La station reçoit une nouvelle', 'ver…', 'version', 'de son logiciel.', 'Ici, après le r, on trouve -sion : une version, comme une excursion.'),
    N('u8-esp-308', 3, T, 'Le centre de contrôle assure la', 'transmi…', 'transmission', 'des images.', 'Le verbe est « transmettre » : avec les verbes en -mettre, on écrit -ssion : transmission.'),
    N('u8-esp-309', 3, T, 'Grâce à leur', 'suspen…', 'suspension', 'souple, les roues du robot franchissent les cailloux martiens.', 'Pense au verbe « suspendre » : aucun t ne s\'y entend. On écrit -sion : suspension, comme « suspensif ».'),
    N('u8-esp-310', 3, T, 'Sur la Lune, les astronautes font une', 'démonstra…', 'démonstration', 'de saut en hauteur.', 'Pense au mot « démonstrateur » : il contient un t. On écrit donc -tion : démonstration.'),

    // Palier 4 : pièges (noms en -ssion à retenir, verbes en -mettre, -sion après r)
    N('u8-esp-401', 4, T, 'Nous avons une', 'discu…', 'discussion', 'avec un astronaute par vidéo.', 'Piège ! Malgré le verbe « discuter », on écrit -ssion : discussion. C\'est un nom très courant à retenir.'),
    N('u8-esp-402', 4, T, 'Le décollage laisse une forte', 'impre…', 'impression', 'aux élèves.', 'Piège ! C\'est un nom courant en -ssion : impression. Pense au verbe « impressionner », avec ss.'),
    N('u8-esp-403', 4, T, 'Près de l\'horizon, la Lune paraît plus grosse : c\'est une', 'illu…', 'illusion', '.', 'Piège ! On entend « zion » : c\'est donc -sion, avec un seul s. Pense à « illusionniste ».'),
    N('u8-esp-404', 4, T, 'L\'', 'admi…', 'admission', 'à l\'école des astronautes demande beaucoup de travail.', 'Piège ! Le verbe « admettre » contient un t, mais c\'est un verbe en -mettre : on écrit donc -ssion.'),
    N('u8-esp-405', 4, T, 'Ce schéma en couleurs facilite la', 'compréhen…', 'compréhension', 'des phases de la Lune.', 'Piège ! Après le n, on pourrait attendre -tion comme dans invention, mais on écrit -sion : compréhension, comme « compréhensible ».'),
    N('u8-esp-406', 4, T, 'Pour Léa, astronaute est une', 'profe…', 'profession', 'passionnante.', 'Piège ! On entend « sion » : profession s\'écrit avec ss, comme « professeur », de la même famille.'),
    N('u8-esp-407', 4, T, 'Cette année-là, une', 'succe…', 'succession', 'd\'éclipses a ravi les astronomes amateurs.', 'Piège ! On entend « sion » après le e : succession s\'écrit avec ss, comme « successeur », de la même famille.'),
    N('u8-esp-408', 4, T, 'Avant le départ, nous faisons une', 'révi…', 'révision', 'de tout le matériel.', 'Piège ! On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « réviser ».'),
    N('u8-esp-409', 4, T, 'Sur le visage de l\'astronaute, on lit une', 'expre…', 'expression', 'de joie.', 'Piège ! Expression s\'écrit avec ss, comme impression. Pense à « expressif », de la même famille.'),
    N('u8-esp-410', 4, T, 'Portée par ses puissants moteurs, l\'', 'ascen…', 'ascension', 'de la fusée ne dure que quelques minutes.', 'Piège ! Après le n, on écrit ici -sion : ascension, comme « ascenseur », qui garde le s. Rien à voir avec attention ou invention.')
  ]);
})();
