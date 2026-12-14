/** Thème inventions : phrases des terres 5 à 8 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'inventions';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const V = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, le son « s » ou « z » s'entend bien dans la phrase
    S('u5-inv-101', 1, T, 'Cette', 'bro…e', 'brosse', 'à dents électrique tourne toute seule.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « broze », comme une rose.', ['brose', 'broce', 'broçe']),
    S('u5-inv-102', 1, T, 'Le congélateur fabrique des', 'gla…ons', 'glaçons', 'en quelques heures.', 'Devant le o, le c a besoin d\'une cédille pour faire « s » : des glaçons. Sans elle, on lirait « glakons ».', ['glacons', 'glasons', 'glassons']),
    S('u5-inv-103', 1, T, 'Le bras du robot', 'po…e', 'pose', 'chaque vis à sa place.', 'On entend « z » entre deux voyelles : un seul s suffit, comme dans « une rose ». Poser, posé, même famille.', ['posse', 'poce', 'poçe']),
    S('u5-inv-104', 1, T, 'Willy Wonka trouve une nouvelle', 'fa…on', 'façon', 'de fabriquer des bonbons.', 'Devant le o, le c prend une cédille pour garder le son « s » : une façon. Sans elle, on dirait « fakon ».', ['facon', 'fason', 'fasson']),
    S('u5-inv-105', 1, T, 'Ce petit robot aide les ouvriers à', 'pou…er', 'pousser', 'les chariots lourds.', 'On entend « s » entre deux voyelles : on double le s. Avec un seul s, on lirait « pouzer ».', ['pouser', 'poucer', 'pouçer']),
    S('u5-inv-106', 1, T, 'Les frères Lumière ont présenté le', '…inéma', 'cinéma', 'au public en 1895.', 'Le c fait « s » devant e, i, y : le cinéma, comme une cerise. C\'est un mot à mémoriser, sans cédille devant le i.', ['sinéma', 'ssinéma', 'çinéma']),
    S('u5-inv-107', 1, T, 'Dans cette', 'u…ine', 'usine', ', des machines assemblent les vélos.', 'On entend « z » entre deux voyelles : un seul s suffit, comme dans « une rose » ou « un oiseau ».', ['ussine', 'ucine', 'uçine']),
    S('u5-inv-108', 1, T, 'Le lave-vaisselle a rendu la', 'vai…elle', 'vaisselle', 'beaucoup plus facile.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « vè-zelle ».', ['vaiselle', 'vaicelle', 'vaiçelle']),
    S('u5-inv-109', 1, T, 'Un petit moteur fait', 'avan…er', 'avancer', 'la voiture téléguidée.', 'Le c fait « s » devant e, i, y : avancer. Devant le e, le c n\'a pas besoin de cédille.', ['avanser', 'avansser', 'avançer']),
    S('u5-inv-110', 1, T, 'Cette', 'mai…on', 'maison', 'connectée allume les lampes toute seule.', 'On entend « z » entre deux voyelles : un seul s, comme dans « une rose ». Avec deux s, on lirait « mè-sson ».', ['maisson', 'maicon', 'maiçon']),

    // Palier 2 : saisie, cas simples
    S('u5-inv-201', 2, T, 'Le couturier découpe le tissu avec ses', '…iseaux', 'ciseaux', 'tout neufs.', 'Le c fait « s » devant e, i, y : des ciseaux, comme une cigale. C\'est un mot à mémoriser.'),
    S('u5-inv-202', 2, T, 'Vers 1450, Gutenberg imprime ses livres sur une', 'pre…e', 'presse', 'en bois.', 'On entend « s » entre deux voyelles : il faut deux s. Presser, pressé, même famille, toujours avec ss.'),
    S('u5-inv-203', 2, T, 'Papi se rase chaque matin avec un', 'ra…oir', 'rasoir', 'électrique.', 'On entend « z » entre deux voyelles : un seul s suffit. Pense au verbe « raser », de la même famille.'),
    S('u5-inv-204', 2, T, 'La mécanicienne range ses clés dans une', 'trou…e', 'trousse', 'à outils.', 'On entend « s » entre deux voyelles : on double le s. Avec un seul s, on lirait « trouze ».'),
    S('u5-inv-205', 2, T, 'Ce nouveau moteur a une très grande', 'pui…ance', 'puissance', '.', 'On entend « s » entre deux voyelles : il faut deux s. Puissant, puissance : la même famille garde ss.'),
    S('u5-inv-206', 2, T, 'Mon oncle perce un trou dans le mur avec sa', 'per…euse', 'perceuse', '.', 'Le c fait « s » devant e, i, y : une perceuse. Pense au verbe « percer », avec le même c.'),
    S('u5-inv-207', 2, T, 'Le four à micro-ondes rend la', 'cui…on', 'cuisson', 'plus rapide.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « cui-zon ».'),
    S('u5-inv-208', 2, T, 'La', 'balan…e', 'balance', 'électronique pèse la farine au gramme près.', 'Le c fait « s » devant e, i, y : une balance. Devant le e, pas besoin de cédille.'),
    S('u5-inv-209', 2, T, 'La grande antenne', 're…oit', 'reçoit', 'les signaux du satellite.', 'Devant le o, le c prend une cédille pour faire « s » : elle reçoit, comme un reçu.'),
    S('u5-inv-210', 2, T, 'En 1926, Robert Goddard lance la première', 'fu…ée', 'fusée', 'à carburant liquide.', 'On entend « z » entre deux voyelles : un seul s suffit, comme dans « une rose ».'),

    // Palier 3 : saisie, tous les cas mêlés
    S('u5-inv-301', 3, T, 'Après des mois de calculs, le Gun-Club espère', 'réu…ir', 'réussir', 'son tir vers la Lune.', 'On entend « s » entre deux voyelles : il faut deux s. Réussite, même famille, toujours avec ss.'),
    S('u5-inv-302', 3, T, 'Le robot nettoie toute la', 'surfa…e', 'surface', 'du panneau solaire.', 'Le c fait « s » devant e, i, y : une surface. Devant le e final, le c n\'a pas besoin de cédille.'),
    S('u5-inv-303', 3, T, 'Au bout de son long fil, ce drone de pêche descend un', 'hame…on', 'hameçon', 'sans abîmer le poisson.', 'Devant le o, le c prend une cédille pour faire « s » : un hameçon. Sans elle, on lirait « hamekon ».'),
    S('u5-inv-304', 3, T, 'Ce jouet saute très haut grâce à un', 're…ort', 'ressort', 'caché.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « rezor ».'),
    S('u5-inv-305', 3, T, 'Devant un obstacle imprévu, le robot n\'', 'hé…ite', 'hésite', 'jamais longtemps avant de changer de route.', 'On entend « z » entre deux voyelles : un seul s suffit. Hésitation, même famille, avec le même s.'),
    S('u5-inv-306', 3, T, 'À l\'usine, les robots', 'a…emblent', 'assemblent', 'les pièces des voitures.', 'On entend « s » entre deux voyelles : on double le s. Avec un seul s, on lirait « a-zemblent ».'),
    S('u5-inv-307', 3, T, 'Douglas Engelbart a inventé la', 'sou…is', 'souris', 'de l\'ordinateur.', 'On entend « z » entre deux voyelles : un seul s, comme dans « une rose ». Avec deux s, on dirait « sous-ri ».'),
    S('u5-inv-308', 3, T, 'Malgré sa très faible', 'épai…eur', 'épaisseur', ', le papier d\'aluminium résiste bien à la chaleur du four.', 'On entend « s » entre deux voyelles : il faut deux s. Épais, épaisse, même famille. Avec un seul s, on lirait « épè-zeur ».'),
    S('u5-inv-309', 3, T, 'Sur l\'écran, on voit déjà un', 'aper…u', 'aperçu', 'du prototype.', 'Devant le u, le c prend une cédille pour faire « s » : un aperçu, comme un reçu.'),
    S('u5-inv-310', 3, T, 'Grâce au microscope, Inès distingue chaque', '…ellule', 'cellule', 'de la feuille d\'érable.', 'Le c fait « s » devant e, i, y : une cellule. Rien ne permet de deviner le c du début : c\'est un mot à mémoriser.'),

    // Palier 4 : pièges, une lettre de plus et le mot change de sens
    S('u5-inv-401', 4, T, 'L\'aéroglisseur flotte sur un', 'cou…in', 'coussin', 'd\'air.', 'On entend « s » : il faut deux s. Avec un seul s, on écrirait « cousin », un membre de la famille.'),
    S('u5-inv-402', 4, T, 'Ce robot solaire roule seul dans le', 'dé…ert', 'désert', 'brûlant.', 'On entend « z » : un seul s. Avec deux s, on écrirait « dessert », ce qu\'on mange à la fin du repas.'),
    S('u5-inv-403', 4, T, 'La sorbetière prépare un', 'de…ert', 'dessert', 'glacé en vingt minutes.', 'On entend « s » : il faut deux s. Avec un seul s, on lirait « désert », une étendue de sable.'),
    S('u5-inv-404', 4, T, 'Le petit robot apprend à', 'vi…er', 'visser', 'un boulon.', 'On entend « s » : deux s. Avec un seul s, on écrirait « viser », qui veut dire pointer vers une cible.'),
    S('u5-inv-405', 4, T, 'La machine tourne sur une', 'ba…e', 'base', 'solide en acier.', 'On entend « z » : un seul s. Avec deux s, on écrirait « basse », le contraire de haute.'),
    S('u5-inv-406', 4, T, 'Ce robot a été', 'con…u', 'conçu', 'par une équipe d\'élèves.', 'Devant le u, le c prend une cédille pour faire « s » : conçu. Sans elle, on lirait « conku ».'),
    S('u5-inv-407', 4, T, 'Nous', 'commen…ons', 'commençons', 'le montage du prototype.', 'Devant le o, le c prend une cédille pour garder le son « s » : nous commençons. Devant le e de « commencer », pas besoin de cédille.'),
    S('u5-inv-408', 4, T, 'Ce bateau-robot compte les', 'poi…ons', 'poissons', 'de la rivière sans jamais les déranger.', 'On entend « s » : il faut deux s. Avec un seul s, on écrirait « poisons », un tout autre mot.'),
    S('u5-inv-409', 4, T, 'En 1957, une fusée soviétique', 'lan…a', 'lança', 'Spoutnik, le premier satellite artificiel.', 'Devant le a, le c prend une cédille pour garder le son « s » : elle lança. Au présent, « elle lance » n\'en a pas besoin, car le c est devant un e.'),
    S('u5-inv-410', 4, T, 'Dans la boîte à outils du robot, chaque vis a sa propre', 'ca…e', 'case', '.', 'On entend « z » : un seul s. Avec deux s, on écrirait « casse », du verbe casser.')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g dur, g doux, gu, ge
    G('u6-inv-101', 1, T, 'La première voiture électrique sort du', 'gara…e', 'garage', '.', 'À la fin du mot, devant le e, le g est doux comme un j : un garage, comme un fromage.', ['garague', 'garaje', 'garagee']),
    G('u6-inv-102', 1, T, 'Avant l\'ampoule, on s\'éclairait à la', 'bou…ie', 'bougie', '.', 'Devant le i, le g est doux comme un j : une bougie, comme la girafe. Un simple g suffit.', ['bouguie', 'boujie', 'bougeie']),
    G('u6-inv-103', 1, T, 'La', '…itare', 'guitare', 'électrique est apparue dans les années 1930.', 'Devant le i, le g devient doux. Pour garder un g dur, on ajoute un u : une guitare, comme un guidon.', ['gitare', 'geitare', 'jitare']),
    G('u6-inv-104', 1, T, 'Le drone filme la', 'pla…e', 'plage', 'depuis le ciel.', 'À la fin du mot, devant le e, le g est doux comme un j : une plage, comme un garage.', ['plague', 'plaje', 'plagee']),
    G('u6-inv-105', 1, T, 'La locomotive tire un long', 'wa…on', 'wagon', 'rempli de charbon.', 'Devant le o, le g est dur sans aide : un wagon, comme un gâteau. On l\'écrit avec un simple g.', ['wagueon', 'wageon', 'wajon']),
    G('u6-inv-106', 1, T, 'L\'appareil photo garde chaque', 'ima…e', 'image', 'dans sa mémoire.', 'À la fin du mot, devant le e, le g est doux comme un j : une image. Imaginer, même famille.', ['imague', 'imaje', 'imagee']),
    G('u6-inv-107', 1, T, 'Le cycliste porte un', '…ilet', 'gilet', 'qui brille la nuit.', 'Devant le i, le g est doux comme un j : un gilet, comme la girafe. Un simple g suffit.', ['guilet', 'jilet', 'geilet']),
    G('u6-inv-108', 1, T, 'Ce robot traducteur parle plus d\'une', 'lan…e', 'langue', '.', 'Pour garder un g dur devant le e, on ajoute un u : une langue, comme une bague. Le u ne s\'entend pas.', ['lange', 'lanje', 'langee']),
    G('u6-inv-109', 1, T, 'Le chimiste verse une seule', '…outte', 'goutte', 'dans le tube.', 'Devant le o, le g est dur sans aide : une goutte, comme un gâteau. Un simple g suffit.', ['guoutte', 'geoutte', 'joutte']),
    G('u6-inv-110', 1, T, 'Le crayon d\'Hymen Lipman avait une', '…omme', 'gomme', 'au bout, dès 1858.', 'Devant le o, le g est dur : une gomme, comme un gâteau. On l\'écrit avec un simple g.', ['guomme', 'geomme', 'jomme']),

    // Palier 2 : saisie, cas simples
    G('u6-inv-201', 2, T, 'Quand la batterie est vide, le voyant devient', 'rou…e', 'rouge', '.', 'À la fin du mot, devant le e, le g est doux comme un j : rouge. Rougir, même famille.'),
    G('u6-inv-202', 2, T, 'Le soudeur enfile un', '…ant', 'gant', 'très épais.', 'Devant le a, le g est dur : un gant, comme un gâteau. Un simple g suffit.'),
    G('u6-inv-203', 2, T, 'Ce robot', '…éant', 'géant', 'soulève une voiture entière.', 'Devant le é, le g est doux comme un j : un géant, comme la girafe. Un simple g suffit.'),
    G('u6-inv-204', 2, T, 'Ce bras mécanique travaille la nuit, sans', 'fati…e', 'fatigue', '.', 'Pour garder un g dur devant le e, on ajoute un u : la fatigue, comme une bague.'),
    G('u6-inv-205', 2, T, 'L\'imprimante sort une', 'pa…e', 'page', 'toutes les deux secondes.', 'À la fin du mot, devant le e, le g est doux comme un j : une page. Pagination, même famille.'),
    G('u6-inv-206', 2, T, 'Cette vieille cuisinière de la maison fonctionne au', '…az', 'gaz', '.', 'Devant le a, le g est dur sans aide : le gaz, comme un gâteau. Un simple g suffit.'),
    G('u6-inv-207', 2, T, 'Autrefois, les miroirs des télescopes étaient couverts d\'', 'ar…ent', 'argent', '.', 'Devant le e, le g est doux comme un j : l\'argent. Argenté, même famille, avec le même g.'),
    G('u6-inv-208', 2, T, 'La pelleteuse a une très', 'lon…e', 'longue', 'pince en métal.', 'Pour garder un g dur devant le e, on ajoute un u : longue, comme une bague. Au masculin, on dit « long ».'),
    G('u6-inv-209', 2, T, 'Le drone de la météo vole sous un', 'nua…e', 'nuage', 'gris.', 'À la fin du mot, devant le e, le g est doux comme un j : un nuage. Nuageux, même famille.'),
    G('u6-inv-210', 2, T, 'Ce petit robot de jardin coupe le', '…azon', 'gazon', 'tout seul.', 'Devant le a, le g est dur : le gazon, comme un gâteau. On l\'écrit avec un simple g.'),

    // Palier 3 : saisie, ge devant a ou o, gu devant e ou i
    G('u6-inv-301', 3, T, 'Après l\'atelier, nous', 'ran…ons', 'rangeons', 'tous les outils.', 'Pour garder un g doux devant le o, on glisse un e : nous rangeons, comme nous mangeons.'),
    G('u6-inv-302', 3, T, 'Le bras du robot', 'bou…ait', 'bougeait', 'grâce à de petits moteurs.', 'Pour garder un g doux devant le a, on glisse un e : il bougeait, comme il nageait.'),
    G('u6-inv-303', 3, T, 'Une', '…irlande', 'guirlande', 'lumineuse décore la vitrine du laboratoire.', 'Devant le i, il faut un u pour garder le g dur : une guirlande, comme une guitare.'),
    G('u6-inv-304', 3, T, 'Le', 'catalo…e', 'catalogue', 'présente les nouvelles machines.', 'Pour garder un g dur devant le e, on ajoute un u : un catalogue. Sans lui, on lirait « catalo-je ».'),
    G('u6-inv-305', 3, T, 'Ce voyant a des couleurs', 'chan…antes', 'changeantes', '.', 'Pour garder un g doux devant le a, on glisse un e : changeantes. Pense au verbe « changer ».'),
    G('u6-inv-306', 3, T, 'Au laboratoire, nous', 'mélan…ons', 'mélangeons', 'deux liquides colorés.', 'Pour garder un g doux devant le o, on glisse un e : nous mélangeons, comme nous mangeons.'),
    G('u6-inv-307', 3, T, 'Toute la nuit, la caméra du laboratoire', '…ette', 'guette', 'le moindre mouvement.', 'Devant le e, le g serait doux. Pour qu\'il reste dur, on ajoute un u : elle guette, comme une guêpe.'),
    G('u6-inv-308', 3, T, 'Le', 'diri…able', 'dirigeable', 'd\'Henri Giffard a volé en 1852.', 'Pour garder un g doux devant le a, on glisse un e : un dirigeable. Pense au verbe « diriger ».'),
    G('u6-inv-309', 3, T, 'Le laser mesure la', 'lon…eur', 'longueur', 'de la pièce au millimètre.', 'Pour garder un g dur devant le e, on ajoute un u : la longueur. Pense à « longue », avec le même u.'),
    G('u6-inv-310', 3, T, 'Pour éviter les troncs, le petit drone', 'zigza…e', 'zigzague', 'habilement entre les arbres.', 'Pour garder un g dur devant le e, on ajoute un u : il zigzague. Sans lui, on lirait « zigzaje ».'),

    // Palier 4 : pièges, le u muet et le e glissé
    G('u6-inv-401', 4, T, 'Ce robot est assez', 'intelli…ent', 'intelligent', 'pour trier les déchets.', 'Devant le e, le g est doux comme un j : intelligent. Ici, pas de u, sinon on lirait « gu ».'),
    G('u6-inv-402', 4, T, 'Une', 'man…oire', 'mangeoire', 'automatique nourrit les oiseaux du jardin.', 'Pour garder un g doux devant le o, on glisse un e : une mangeoire. Pense au verbe « manger ».'),
    G('u6-inv-403', 4, T, 'Le GPS aide les marins à', 'navi…er', 'naviguer', 'sur la mer.', 'Devant le e, il faut un u pour garder le g dur : naviguer. Sans lui, on lirait « navijé ».'),
    G('u6-inv-404', 4, T, 'Autrefois, la bougie était posée sur un', 'bou…oir', 'bougeoir', 'en cuivre.', 'Pour garder un g doux devant le o, on glisse un e : un bougeoir. Pense au mot « bougie ».'),
    G('u6-inv-405', 4, T, 'Ce minuscule drone ressemble à une', '…êpe', 'guêpe', '.', 'Devant le ê, il faut un u pour garder le g dur : une guêpe. Sans lui, on lirait « jêpe ».'),
    G('u6-inv-406', 4, T, 'Le chantier a besoin d\'une grue', '…igantesque', 'gigantesque', '.', 'Devant le i, le g est doux comme un j : gigantesque. Pense à « géant » : le même son, un simple g.'),
    G('u6-inv-407', 4, T, 'Ce montage, long et', 'fati…ant', 'fatigant', ', n\'a pas découragé les jeunes inventeurs.', 'L\'adjectif s\'écrit fatigant, sans u : devant le a, le g est déjà dur. Le verbe, lui, garde son u : « en fatiguant ».'),
    G('u6-inv-408', 4, T, 'L\'inventeur est très', 'exi…ant', 'exigeant', 'avec ses prototypes.', 'Pour garder un g doux devant le a, on glisse un e : exigeant. Pense au verbe « exiger ».'),
    G('u6-inv-409', 4, T, 'Ce robot apprend un nouveau', 'lan…age', 'langage', 'de programmation.', 'Devant le a, le g est dur sans aide : un langage. Attention, pas de u comme dans « langue ».'),
    G('u6-inv-410', 4, T, 'Le premier bateau à vapeur', 'tan…ait', 'tanguait', 'sur les vagues, mais son moteur tenait bon.', 'Le verbe tanguer garde son u à toutes les formes : il tanguait. Devant le a, le g serait pourtant dur sans lui, c\'est le piège.')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, ph, th, y, ch et h des mots savants
    V('u7-inv-101', 1, T, 'Nicéphore Niépce a pris la première', '…otographie', 'photographie', 'vers 1827.', 'Photo vient du grec : le son « f » s\'écrit ph. Pense à « photographe », le mot de la même famille.', ['fotographie', 'ffotographie', 'hotographie']),
    V('u7-inv-102', 1, T, 'Le', '…ermomètre', 'thermomètre', 'mesure la température de l\'eau.', 'Le son « t » s\'écrit th dans ce mot savant venu du grec. Pense à « thermique », de la même famille.', ['termomètre', 'ttermomètre', 'hermomètre']),
    V('u7-inv-103', 1, T, 'L\'', '…élicoptère', 'hélicoptère', 'décolle tout droit vers le ciel.', 'Le h du début ne se prononce pas : l\'hélicoptère. Pense à « hélice », le mot de la même famille.', ['élicoptère', 'hhélicoptère', 'yélicoptère']),
    V('u7-inv-104', 1, T, 'La', 'te…nologie', 'technologie', 'change notre façon de vivre.', 'Dans ce mot savant, ch se prononce « k » : technologie. Pense à « technique », de la même famille.', ['tecnologie', 'teknologie', 'tecqnologie']),
    V('u7-inv-105', 1, T, 'Ce robot joue dans une pièce de', '…éâtre', 'théâtre', '.', 'Le son « t » s\'écrit th dans ce mot venu du grec : le théâtre. C\'est un mot à mémoriser.', ['téâtre', 'tthéâtre', 'héâtre']),
    V('u7-inv-106', 1, T, 'Ce', 'télé…one', 'téléphone', 'portable tient dans la poche.', 'Phone veut dire « voix » en grec : le son « f » s\'écrit ph, comme dans microphone.', ['téléfone', 'téléffone', 'téléhone']),
    V('u7-inv-107', 1, T, 'Ce moteur a quatre', 'c…lindres', 'cylindres', 'en acier.', 'Le son « i » s\'écrit ici y : un cylindre. Pense à « cylindrique », le mot de la même famille.', ['cilindres', 'cuilindres', 'ceilindres']),
    V('u7-inv-108', 1, T, 'La', 'd…namo', 'dynamo', 'du vélo allume le phare quand on pédale.', 'Dynamo vient du grec : le son « i » s\'écrit y. Pense à « dynamique », de la même famille.', ['dinamo', 'deinamo', 'dhinamo']),
    V('u7-inv-109', 1, T, 'Le', 'micro…one', 'microphone', 'enregistre la voix de la chanteuse.', 'Phone veut dire « voix » en grec : le son « f » s\'écrit ph, comme dans téléphone.', ['microfone', 'microffone', 'microhone']),
    V('u7-inv-110', 1, T, 'Le robot ASIMO a déjà dirigé un', 'or…estre', 'orchestre', '.', 'Dans ce mot savant, ch se prononce « k » : un orchestre, comme une chorale. C\'est un mot à retenir.', ['orquestre', 'orkestre', 'orcestre']),

    // Palier 2 : saisie, cas simples
    V('u7-inv-201', 2, T, 'Le', '…are', 'phare', 'de la voiture s\'allume tout seul la nuit.', 'Le son « f » s\'écrit ph dans ce mot venu du grec : un phare. C\'est un mot à mémoriser, comme photo.'),
    V('u7-inv-202', 2, T, 'L\'inventeur suit une', 'mé…ode', 'méthode', 'très précise.', 'Le son « t » s\'écrit th dans ce mot savant : une méthode. Pense à « méthodique », même famille.'),
    V('u7-inv-203', 2, T, 'L\'', '…élice', 'hélice', 'du bateau tourne sous l\'eau.', 'Le h du début ne se prononce pas : l\'hélice. Pense à « hélicoptère », le mot de la même famille.'),
    V('u7-inv-204', 2, T, 'Ce', 's…stème', 'système', 'd\'alarme protège le laboratoire.', 'Le son « i » s\'écrit ici y : un système. Pense à « systématique », le mot de la même famille.'),
    V('u7-inv-205', 2, T, 'Le sonar du sous-marin écoute l\'', 'é…o', 'écho', 'des sons.', 'Dans ce mot savant, ch se prononce « k » : un écho. C\'est un mot court, à mémoriser.'),
    V('u7-inv-206', 2, T, 'En 1903, Marie Curie a reçu le prix Nobel de', '…ysique', 'physique', '.', 'Ce mot savant s\'écrit ph pour « f » et y pour « i ». Pense à « physicienne », de la même famille.'),
    V('u7-inv-207', 2, T, 'L\'ordinateur dessine un', 'gra…ique', 'graphique', 'en couleurs.', 'Graphe veut dire « écrire » en grec : le son « f » s\'écrit ph. Pense à « photographie ».'),
    V('u7-inv-208', 2, T, 'Ce robot imite très bien le visage', '…umain', 'humain', '.', 'Le h du début ne se prononce pas : humain. Pense à « humanité », de la même famille, avec le même h.'),
    V('u7-inv-209', 2, T, 'Dès son enfance, Ada Lovelace adorait les', 'ma…ématiques', 'mathématiques', '.', 'Le son « t » s\'écrit th dans ce mot savant venu du grec. Pense à « mathématicienne », même famille.'),
    V('u7-inv-210', 2, T, 'Le', 'st…lo', 'stylo', 'à bille a été inventé par László Bíró.', 'Le son « i » s\'écrit ici y : un stylo. C\'est un mot à mémoriser, comme un cycliste.'),

    // Palier 3 : saisie, mots plus longs
    V('u7-inv-301', 3, T, 'Le bras', '…draulique', 'hydraulique', 'soulève la voiture du garage.', 'Hydro veut dire « eau » en grec : on écrit h muet puis y. Pense à « hydrogène », de la même famille.'),
    V('u7-inv-302', 3, T, 'La', 'te…nicienne', 'technicienne', 'répare le grand écran.', 'Dans ce mot savant, ch se prononce « k » : une technicienne. Pense à « technique », même famille.'),
    V('u7-inv-303', 3, T, 'Un robot range les livres de la', 'biblio…èque', 'bibliothèque', '.', 'Le son « t » s\'écrit th dans ce mot savant : une bibliothèque. C\'est un mot à mémoriser.'),
    V('u7-inv-304', 3, T, 'Les deux ailes de l\'avion sont', 's…métriques', 'symétriques', '.', 'Le son « i » s\'écrit ici y : symétrique. Pense à « symétrie », de la même famille.'),
    V('u7-inv-305', 3, T, 'Thomas Edison invente le', '…onographe', 'phonographe', 'en 1877.', 'Phone veut dire « voix » en grec : le son « f » s\'écrit ph. Il y a un autre ph à la fin : graphe.'),
    V('u7-inv-306', 3, T, 'Albert Einstein a présenté la', '…éorie', 'théorie', 'de la relativité.', 'Le son « t » s\'écrit th dans ce mot savant : une théorie. Pense à « théorique », même famille.'),
    V('u7-inv-307', 3, T, 'Les pare-chocs des vieilles voitures étaient en', 'c…rome', 'chrome', 'brillant.', 'Dans ce mot savant, ch se prononce « k » : le chrome. Pense à « chromé », de la même famille.'),
    V('u7-inv-308', 3, T, 'Ce ballon météo est gonflé à l\'', '…élium', 'hélium', '.', 'Le h du début ne se prononce pas : l\'hélium. Ce mot vient du grec hélios, le soleil. À retenir.'),
    V('u7-inv-309', 3, T, 'Ce véhicule', 'am…ibie', 'amphibie', 'roule sur la route, puis navigue sur le lac.', 'Amphibie vient du grec : le son « f » s\'écrit ph. Il veut dire « qui vit des deux côtés », sur terre et dans l\'eau.'),
    V('u7-inv-310', 3, T, 'À l\'imprimerie, la', 't…pographie', 'typographie', 'choisit la forme des lettres.', 'Le son « i » s\'écrit y : typographie. Pense à « type », et au ph de graphie, qui veut dire « écrire ».'),

    // Palier 4 : pièges, mots savants moins fréquents
    V('u7-inv-401', 4, T, 'La savante vérifie son', '…pothèse', 'hypothèse', 'au laboratoire.', 'Ce mot savant commence par un h muet suivi d\'un y : hypothèse. Il a aussi un th : à mémoriser.'),
    V('u7-inv-402', 4, T, 'Le jury remet un', 'tro…ée', 'trophée', 'à la jeune inventrice.', 'Le son « f » s\'écrit ph au milieu de ce mot : un trophée. C\'est un mot à mémoriser.'),
    V('u7-inv-403', 4, T, 'En 1642, Blaise Pascal invente une machine', 'ari…métique', 'arithmétique', 'qui calcule.', 'Le son « t » s\'écrit th dans ce mot savant : arithmétique. On l\'oublie facilement : retiens-le.'),
    V('u7-inv-404', 4, T, 'Cent drones lumineux dessinent une', '…orégraphie', 'chorégraphie', 'dans le ciel.', 'Dans ce mot savant, ch se prononce « k », comme une chorale. Le son « f » s\'écrit ph, comme graphie.'),
    V('u7-inv-405', 4, T, 'L\'inventrice présente sa machine avec', 'en…ousiasme', 'enthousiasme', '.', 'Le son « t » s\'écrit th, même au milieu du mot : enthousiasme. Enthousiaste, même famille.'),
    V('u7-inv-406', 4, T, 'Dans la brume, on devine la', 'sil…ouette', 'silhouette', 'du robot.', 'Un h muet se cache au milieu de ce mot : silhouette. On ne l\'entend pas, il faut le retenir.'),
    V('u7-inv-407', 4, T, 'La souris mécanique de Claude Shannon sortait seule du', 'lab…rinthe', 'labyrinthe', '.', 'Le son « i » s\'écrit y après le b : labyrinthe. Ce mot savant a aussi un th à la fin : à retenir.'),
    V('u7-inv-408', 4, T, 'Le vieux tourne-disque a une pointe en', 'sa…ir', 'saphir', '.', 'Le son « f » s\'écrit ph dans ce nom de pierre précieuse : un saphir. C\'est un mot à mémoriser.'),
    V('u7-inv-409', 4, T, 'Le grattoir des boîtes d\'allumettes contient du', '…osphore', 'phosphore', '.', 'Ce mot savant a deux ph pour le son « f » : phosphore. Phosphorescent, même famille.'),
    V('u7-inv-410', 4, T, 'Le musée range les inventions dans l\'ordre', 'c…ronologique', 'chronologique', '.', 'Chrono veut dire « temps » en grec : ch se prononce « k ». Pense à « chronomètre », même famille.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion, -ssion, -sion
    N('u8-inv-101', 1, T, 'Le jury admire la nouvelle', 'inven…ion', 'invention', 'de Chloé.', 'Cherche le verbe : inventer contient un t, donc on écrit invention, avec -tion.', ['invenssion', 'invension', 'invencion']),
    N('u8-inv-102', 1, T, 'L\'', 'impre…ion', 'impression', 'du livre prend une heure.', 'Impression fait partie des noms très courants en -ssion, comme passion et discussion : retiens-le.', ['impretion', 'impresion', 'imprecion']),
    N('u8-inv-103', 1, T, 'Grâce à ses caméras, ce robot a une', 'vi…ion', 'vision', 'très nette.', 'On entend « zion » : c\'est -sion avec un seul s, comme la télévision. Pense au mot « visible ».', ['vission', 'vition', 'vicion']),
    N('u8-inv-104', 1, T, 'La', 'créa…ion', 'création', 'du robot a pris deux ans.', 'Cherche le verbe : créer donne création. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.', ['créassion', 'créasion', 'créacion']),
    N('u8-inv-105', 1, T, 'La calculatrice fait une', 'addi…ion', 'addition', 'en un éclair.', '-tion est la fin la plus fréquente : une addition. Le t s\'y prononce « s », comme dans la récréation.', ['addission', 'addision', 'addicion']),
    N('u8-inv-106', 1, T, 'Le musée expose une', 'collec…ion', 'collection', 'de vieilles machines.', 'Après le c qu\'on entend, c\'est -tion : collection. Pense à « collectionner », avec un t.', ['collecssion', 'collecsion', 'colleccion']),
    N('u8-inv-107', 1, T, 'Le petit robot demande la', 'permi…ion', 'permission', 'avant d\'ouvrir la porte.', 'Avec les verbes en -mettre, c\'est -ssion : permettre donne permission.', ['permition', 'permision', 'permicion']),
    N('u8-inv-108', 1, T, 'La', 'répara…ion', 'réparation', 'de la machine est terminée.', 'Cherche le verbe : réparer donne réparation. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.', ['réparassion', 'réparasion', 'réparacion']),
    N('u8-inv-109', 1, T, 'La nouvelle', 'ver…ion', 'version', 'du logiciel est plus rapide.', 'Version est un mot à retenir : on écrit -sion avec un seul s, comme une excursion.', ['vertion', 'verssion', 'vercion']),
    N('u8-inv-110', 1, T, 'Le robot fait', 'atten…ion', 'attention', 'aux obstacles.', '-tion est la fin la plus fréquente : attention. Pense à « attentif », avec le même t.', ['attenssion', 'attension', 'attencion']),

    // Palier 2 : saisie, le verbe de la famille aide
    N('u8-inv-201', 2, T, 'La', 'fabrica…ion', 'fabrication', 'des vélos se fait à la main.', 'Cherche le verbe : fabriquer donne fabrication. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.'),
    N('u8-inv-202', 2, T, 'Les ingénieurs cherchent une', 'solu…ion', 'solution', 'contre la pollution.', '-tion est la fin la plus fréquente : une solution. Le t s\'y prononce « s ».'),
    N('u8-inv-203', 2, T, 'Ce robot a une', 'mi…ion', 'mission', 'importante : nettoyer la plage.', 'Mission est un nom courant en -ssion : on entend « s » et on écrit deux s, comme dans permission.'),
    N('u8-inv-204', 2, T, 'Après l\'expérience, la chimiste écrit sa', 'conclu…ion', 'conclusion', '.', 'On entend « zion » : c\'est -sion avec un seul s, comme une décision.'),
    N('u8-inv-205', 2, T, 'Le savant note chaque', 'observa…ion', 'observation', 'dans son carnet.', 'Cherche le verbe : observer donne observation. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.'),
    N('u8-inv-206', 2, T, 'Le robot change de', 'direc…ion', 'direction', 'devant le mur.', 'Pense à « directeur » ou « direct », avec un t : on écrit la direction, avec -tion.'),
    N('u8-inv-207', 2, T, 'La machine à vapeur avance grâce à la', 'pre…ion', 'pression', '.', 'Pense au verbe « presser », avec deux s : on écrit la pression, avec -ssion.'),
    N('u8-inv-208', 2, T, 'La machine à vapeur a lancé la', 'révolu…ion', 'révolution', 'industrielle.', '-tion est la fin la plus fréquente : la révolution. Le t s\'y prononce « s ».'),
    N('u8-inv-209', 2, T, 'Le robot répète la même', 'ac…ion', 'action', 'cent fois par jour.', 'Pense à « acteur » ou « actif », avec un t : on écrit une action, avec -tion.'),
    N('u8-inv-210', 2, T, 'Chaque printemps, la machine passe une', 'révi…ion', 'révision', 'complète.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « réviser ».'),

    // Palier 3 : saisie, mots plus longs
    N('u8-inv-301', 3, T, 'L\'inventeur fait une', 'démonstra…ion', 'démonstration', 'devant la classe.', 'Cherche le verbe : démontrer donne démonstration. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.'),
    N('u8-inv-302', 3, T, 'Grâce à la', 'compre…ion', 'compression', 'de l\'air, ce moteur gagne en puissance.', 'Pense au verbe « compresser », avec deux s : on écrit la compression, avec -ssion.'),
    N('u8-inv-303', 3, T, 'Le panneau noir chauffe l\'eau par', 'absorp…ion', 'absorption', 'de la lumière du soleil.', 'Absorber donne absorption : le b devient p, puis on écrit -tion. C\'est un mot à retenir.'),
    N('u8-inv-304', 3, T, 'Cette imprimante fabrique des objets en trois', 'dimen…ions', 'dimensions', '.', 'Dimension est un mot à retenir : on entend « sion » et on écrit -sion, avec un seul s.'),
    N('u8-inv-305', 3, T, 'La machine découpe le bois avec', 'préci…ion', 'précision', '.', 'On entend « zion » : c\'est -sion avec un seul s. Pense à « précise », avec le même s.'),
    N('u8-inv-306', 3, T, 'La', 'propul…ion', 'propulsion', 'de la fusée vient de ses moteurs.', 'Après le l, on écrit -sion avec un seul s : la propulsion. Pense à « propulseur », avec le même s.'),
    N('u8-inv-307', 3, T, 'Les ingénieurs ont une longue', 'discu…ion', 'discussion', 'sur le prototype.', 'Discussion fait partie des noms très courants en -ssion, malgré le t de « discuter » : retiens-le.'),
    N('u8-inv-308', 3, T, 'Cette rallonge permet l\'', 'exten…ion', 'extension', 'du câble jusqu\'au fond de l\'atelier.', 'Après le n, on écrit ici -sion : une extension. Pense à « extensible », avec le même s.'),
    N('u8-inv-309', 3, T, 'Dans cette usine, la', 'produc…ion', 'production', 'de vélos double chaque année.', 'Pense à « producteur » ou « productif », avec un t : on écrit la production, avec -tion.'),
    N('u8-inv-310', 3, T, 'Après son', 'admi…ion', 'admission', 'à l\'école d\'ingénieurs, Lina construit son premier drone.', 'Avec les verbes en -mettre, c\'est -ssion : admettre donne admission, comme permettre donne permission.'),

    // Palier 4 : pièges, la fin entendue ne suffit pas
    N('u8-inv-401', 4, T, 'La', 'suspen…ion', 'suspension', 'du vélo rend la route plus douce.', 'Suspension est un mot à retenir : -sion avec un seul s, comme une dimension. Pense au verbe « suspendre ».'),
    N('u8-inv-402', 4, T, 'Ce soir, une', 'émi…ion', 'émission', 'parle des robots de demain.', 'Avec les verbes en -mettre, c\'est -ssion : émettre donne émission, comme permettre donne permission.'),
    N('u8-inv-403', 4, T, 'L\'imprimerie a permis la', 'diffu…ion', 'diffusion', 'rapide des livres.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « diffuser », avec le même s.'),
    N('u8-inv-404', 4, T, 'Ce casque de réalité virtuelle offre une', 'immer…ion', 'immersion', 'totale.', 'Immersion est un mot à retenir : on écrit -sion avec un seul s, comme une version ou une excursion.'),
    N('u8-inv-405', 4, T, 'Les savants suivent la', 'progre…ion', 'progression', 'du robot dans le tunnel.', 'Pense à « progresser », avec deux s : on écrit la progression, avec -ssion.'),
    N('u8-inv-406', 4, T, 'La', 'ten…ion', 'tension', 'de cette petite pile est faible, donc sans danger.', 'Après le n, les deux fins existent : la tension, mais l\'attention. Tension s\'écrit -sion, comme dans « tensiomètre », l\'appareil qui mesure la tension du sang.'),
    N('u8-inv-407', 4, T, 'Dans le four, la', 'fu…ion', 'fusion', 'du métal demande une forte chaleur.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « fusionner », avec le même s.'),
    N('u8-inv-408', 4, T, 'Sur le chantier, le marteau-piqueur fonctionne par', 'percu…ion', 'percussion', '.', 'Percussion est un mot à retenir : on entend « s » et on écrit deux s, comme dans discussion.'),
    N('u8-inv-409', 4, T, 'L\'aimant crée une force d\'', 'attrac…ion', 'attraction', 'sur le fer.', 'Pense à « attractif », avec un t : on écrit une attraction, avec -tion après le c.'),
    N('u8-inv-410', 4, T, 'Le ballon du docteur Fergusson réussit son', 'ascen…ion', 'ascension', 'au-dessus de l\'Afrique.', 'Ascension s\'écrit -sion après le n, avec sc au milieu : un mot à retenir. Pense à « ascenseur », de la même famille.')
  ]);
})();
