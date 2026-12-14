/** Thème voyages : phrases des terres 5 à 8 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'voyages';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const H = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, s, ss, c ou ç dans des mots bien connus
    S('u5-voy-101', 1, T, 'Ma', 'vali…e', 'valise', 'rouge est prête pour le départ.', 'Entre deux voyelles, un seul s chante « z » : vali-se. Avec deux s, on lirait « valisse ».', ['valisse', 'valice', 'valiçe']),
    S('u5-voy-102', 1, T, 'Cet été, nous faisons une', 'croi…ière', 'croisière', 'en Méditerranée.', 'On entend « z » entre oi et i : un seul s suffit. Avec deux s, on lirait « croissière ».', ['croissière', 'croicière', 'croiçière']),
    S('u5-voy-103', 1, T, 'À Suez, Phileas Fogg fait viser son', 'pa…eport', 'passeport', 'au consulat.', 'On entend « s » entre a et e : il faut doubler le s. Avec un seul s, on lirait « pazeport ».', ['paseport', 'paceport', 'paçeport']),
    S('u5-voy-104', 1, T, 'Dans l\'avion, j\'attache ma', '…einture', 'ceinture', 'avant le décollage.', 'Devant le e, le c chante déjà « s » : une ceinture. C\'est un mot à mémoriser, il commence par c.', ['seinture', 'sseinture', 'çeinture']),
    S('u5-voy-105', 1, T, 'Nous', 'commen…ons', 'commençons', 'notre voyage par la ville de Rome.', 'Devant le o, le c ferait « k » : « commencons » se lirait « commenkons ». La cédille garde le son « s ».', ['commencons', 'commenssons', 'commensons']),
    S('u5-voy-106', 1, T, 'Depuis le train, nous admirons un', 'pay…age', 'paysage', 'de champs et de collines.', 'Entre deux voyelles, un seul s chante « z » : pay-sage. Avec deux s, on lirait « payssage ».', ['payssage', 'paycage', 'payçage']),
    S('u5-voy-107', 1, T, 'Pendant les', 'vacan…es', 'vacances', ', nous partons au bord de la mer.', 'Devant le e, le c chante « s » sans cédille : les vacances. Pas besoin de s ni de ss ici.', ['vacanses', 'vacansses', 'vacançes']),
    S('u5-voy-108', 1, T, 'Nous déjeunons sur la grande', 'pla…e', 'place', 'de la vieille ville.', 'Devant le e, le c fait déjà « s » : une place. On ne met ni cédille ni deux s.', ['plasse', 'plase', 'plaçe']),
    S('u5-voy-109', 1, T, 'J\'ai', 're…u', 'reçu', 'une carte postale de Venise.', 'Devant le u, le c ferait « k » : il faut une cédille pour entendre « s ». J\'ai reçu, comme un garçon.', ['recu', 'ressu', 'resu']),
    S('u5-voy-110', 1, T, 'Pour la randonnée, je mets mes', 'chau…ures', 'chaussures', 'de marche.', 'On entend « s » entre au et u : il faut deux s. Avec un seul s, on lirait « chauzures ».', ['chausures', 'chaucures', 'chauçures']),

    // Palier 2 : saisie, mots courants du voyage
    S('u5-voy-201', 2, T, 'Ce matin, nous faisons la', 'vi…ite', 'visite', 'du château avec un guide.', 'Entre deux i, un seul s chante « z » : la visite. Deux s feraient entendre « s », ce qui ne va pas ici.'),
    S('u5-voy-202', 2, T, 'J\'écris l\'', 'adre…e', 'adresse', 'de l\'hôtel dans mon carnet.', 'Entre e et e, on entend « s » : il faut doubler le s. Avec un seul s, on lirait « adreze ».'),
    S('u5-voy-203', 2, T, 'La', 'traver…ée', 'traversée', 'de la Manche en ferry se fait sous un beau soleil.', 'Après une consonne comme le r, un seul s suffit pour faire « s ». Pense au verbe « traverser ».'),
    S('u5-voy-204', 2, T, 'Le serveur ajoute un', 'gla…on', 'glaçon', 'dans mon jus de pomme.', 'Devant le o, le c ferait « k ». La cédille garde le son « s », comme dans la glace.'),
    S('u5-voy-205', 2, T, 'En Bretagne, nous visitons une vieille', 'égli…e', 'église', 'en pierre.', 'Entre i et e, un seul s chante « z » : une église. Avec deux s, on lirait « églisse ».'),
    S('u5-voy-206', 2, T, 'Le', '…iel', 'ciel', 'est tout bleu au-dessus des Alpes.', 'Devant le i, le c chante déjà « s » : le ciel. C\'est un mot à mémoriser, il commence par un c.'),
    S('u5-voy-207', 2, T, 'Dans le train, on nous sert une', 'boi…on', 'boisson', 'bien glacée.', 'On entend « s » entre oi et o : il faut doubler le s. Pense au verbe « boire » pour le sens.'),
    S('u5-voy-208', 2, T, 'La', 'fa…ade', 'façade', 'du musée est décorée de statues.', 'Devant le a, le c ferait « k ». Il faut une cédille pour entendre « s » : une façade.'),
    S('u5-voy-209', 2, T, 'Nous louons une petite', 'mai…on', 'maison', 'près de la plage.', 'Entre ai et o, un seul s chante « z » : une maison. Avec deux s, on lirait « maisson ».'),
    S('u5-voy-210', 2, T, 'Au café de la gare, je bois une', 'ta…e', 'tasse', 'de chocolat chaud.', 'On entend « s » entre a et e : il faut deux s. Avec un seul s, on lirait « taze ».'),

    // Palier 3 : saisie, mots plus longs
    S('u5-voy-301', 3, T, 'Je laisse la clé de la chambre à la', 'ré…eption', 'réception', 'de l\'hôtel.', 'Devant le e, le c chante « s » : la réception. Pense au verbe « recevoir », qui garde le c.'),
    S('u5-voy-302', 3, T, 'Ce soir, nous découvrons la cuisine', 'fran…aise', 'française', 'dans un petit restaurant.', 'Devant le a, le c ferait « k ». La cédille garde le son « s » de France : française.'),
    S('u5-voy-303', 3, T, 'Dans la jungle épaisse et humide, nous', 'avan…ions', 'avancions', 'lentement derrière notre guide.', 'Devant le i, le c chante déjà « s » : pas de cédille, nous avancions. Mais devant o : nous avançons.'),
    S('u5-voy-304', 3, T, 'Nous faisons le tour du lac à', 'bi…yclette', 'bicyclette', '.', 'Devant le y, le c chante « s », comme devant e et i : une bicyclette. Pense à « cycliste ».'),
    S('u5-voy-305', 3, T, 'Un voyageur très', 'pre…é', 'pressé', 'court vers le quai numéro trois.', 'Entre e et é, on entend « s » : il faut deux s. Pense au verbe « presser », qui garde ss.'),
    S('u5-voy-306', 3, T, 'Notre bateau traverse l\'', 'o…éan', 'océan', 'Atlantique en six jours.', 'Devant le é, le c chante déjà « s » : l\'océan. Pense à « océanique », qui garde le c.'),
    S('u5-voy-307', 3, T, 'L\'', 'hôte…e', 'hôtesse', 'de l\'air nous apporte un plateau-repas.', 'On entend « s » entre e et e : il faut doubler le s. Retiens aussi « princesse », qui finit pareil.'),
    S('u5-voy-308', 3, T, 'Du haut de la tour, on', 'aper…oit', 'aperçoit', 'toute la baie.', 'Devant le o, le c ferait « k ». La cédille garde le son « s » du verbe apercevoir : on aperçoit.'),
    S('u5-voy-309', 3, T, 'Nous montons sur le bateau par une', 'pa…erelle', 'passerelle', 'en bois.', 'On entend « s » entre a et e : il faut deux s. Avec un seul s, on lirait « pazerelle ».'),
    S('u5-voy-310', 3, T, 'Je pars en Espagne avec mon', 'cou…in', 'cousin', 'Hugo et ma tante.', 'Entre ou et i, un seul s chante « z » : mon cousin. Un coussin, avec deux s, c\'est pour s\'asseoir !'),

    // Palier 4 : pièges
    S('u5-voy-401', 4, T, 'Nous traversons le', 'dé…ert', 'désert', 'du Sahara à dos de dromadaire.', 'Piège ! On entend « z » : un seul s, désert. Avec deux s, le dessert est ce qu\'on mange à la fin du repas.'),
    S('u5-voy-402', 4, T, 'Au port, nous mangeons du', 'poi…on', 'poisson', 'grillé.', 'Piège ! On entend « s » : il faut deux s, poisson. Avec un seul s, on lirait « poizon », un tout autre mot.'),
    S('u5-voy-403', 4, T, 'Les voyageurs', 're…oivent', 'reçoivent', 'leur carte d\'embarquement.', 'Piège ! « Recevoir » s\'écrit sans cédille, mais devant le o, il en faut une : ils reçoivent.'),
    S('u5-voy-404', 4, T, 'Au Brésil, nous apprenons une', 'dan…e', 'danse', 'joyeuse au son des tambours.', 'Piège ! Après une consonne comme le n, un seul s suffit pour faire « s » : une danse.'),
    S('u5-voy-405', 4, T, 'Un', 'commer…ant', 'commerçant', 'du marché nous offre une figue.', 'Piège ! On pense au verbe « commercer », mais devant le a, le c a besoin d\'une cédille : commerçant.'),
    S('u5-voy-406', 4, T, 'Sur le lac de Genève nage un', '…ygne', 'cygne', 'tout blanc.', 'Piège ! L\'oiseau s\'écrit avec un c, qui chante « s » devant le y. Un signe, avec s, c\'est un geste.'),
    S('u5-voy-407', 4, T, 'Du pont du ferry, à travers la brume, nous', 'aper…evons', 'apercevons', 'enfin les lumières du port.', 'Piège ! On pense à « il aperçoit », mais devant le e, le c chante déjà « s » : pas de cédille, nous apercevons.'),
    S('u5-voy-408', 4, T, 'Sur la plage, papa plante un grand', 'para…ol', 'parasol', 'jaune.', 'Piège ! Un seul s, et pourtant on entend « s » : parasol est fait de « para » et de « sol », le soleil.'),
    S('u5-voy-409', 4, T, 'Le hamac se', 'balan…ait', 'balançait', 'doucement entre deux palmiers.', 'Piège ! « Balancer » n\'a pas de cédille, mais devant le a, il en faut une : il se balançait.'),
    S('u5-voy-410', 4, T, 'Selon notre guide, cette vieille légende de pirates est tout à fait', 'vrai…emblable', 'vraisemblable', '.', 'Piège ! Un seul s entre deux voyelles, et pourtant on entend « s » : le mot est fait de « vrai » et de « semblable ».')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g, ge ou gu
    G('u6-voy-101', 1, T, 'Je pose mon', 'baga…e', 'bagage', 'dans le filet au-dessus du siège.', 'Devant le e, le g chante « j » : un bagage. Le premier g, devant a, reste dur.', ['bagaje', 'bagague', 'bagagge']),
    G('u6-voy-102', 1, T, 'Notre', '…ide', 'guide', 'nous raconte l\'histoire du château.', 'Devant le i, un g seul ferait « j ». Pour garder le g dur, on ajoute un u : un guide.', ['gide', 'ghide', 'gguide']),
    G('u6-voy-103', 1, T, 'Dans le train de nuit, nous ne', 'bou…ons', 'bougeons', 'pas de nos couchettes.', 'Devant le o, le g serait dur. On glisse un e pour garder le son « j » : nous bougeons.', ['bougons', 'boujons', 'bouguons']),
    G('u6-voy-104', 1, T, 'Le train de Michel Strogoff entre en', '…are', 'gare', '.', 'Devant le a, le g est déjà dur : la gare. On n\'ajoute pas de u ici.', ['guare', 'jare', 'ghare']),
    G('u6-voy-105', 1, T, 'Nous jouons au ballon sur la', 'pla…e', 'plage', 'de sable fin.', 'Devant le e, le g devient doux comme un j : la plage. Pas besoin de j ni de u.', ['plaje', 'plague', 'plagge']),
    G('u6-voy-106', 1, T, 'Une grande', 'va…e', 'vague', 'arrive sur le sable.', 'Sans le u, on lirait « vaje ». Le u, qu\'on n\'entend pas, garde le g dur devant le e : une vague.', ['vage', 'vaghe', 'vaje']),
    G('u6-voy-107', 1, T, 'Au Kenya, une', '…irafe', 'girafe', 'mange les feuilles d\'un arbre.', 'Devant le i, le g chante « j » : la girafe. C\'est l\'exemple de la carte, à retenir.', ['jirafe', 'guirafe', 'ggirafe']),
    G('u6-voy-108', 1, T, 'Sur la place Saint-Marc, un', 'pi…on', 'pigeon', 'picore des miettes.', 'Devant le o, le g serait dur. On glisse un e pour entendre « j » : un pigeon.', ['pigon', 'pijon', 'piguon']),
    G('u6-voy-109', 1, T, 'À Rome, les habitants parlent la', 'lan…e', 'langue', 'italienne.', 'Le u ne s\'entend pas, mais sans lui on lirait « lanje ». Il garde le g dur : la langue.', ['lange', 'lanje', 'langhe']),
    G('u6-voy-110', 1, T, 'À Venise, nous montons dans une', '…ondole', 'gondole', 'noire.', 'Devant le o, le g est déjà dur : une gondole. On n\'ajoute ni u ni h.', ['guondole', 'jondole', 'ghondole']),

    // Palier 2 : saisie
    G('u6-voy-201', 2, T, 'Le bateau s\'approche doucement du', 'riva…e', 'rivage', '.', 'Devant le e, le g chante « j » : le rivage. Pense à la rive, au bord de l\'eau.'),
    G('u6-voy-202', 2, T, 'Notre chambre d\'hôtel est au troisième', 'éta…e', 'étage', '.', 'Devant le e, le g devient doux comme un j : un étage. On n\'écrit pas de j ici.'),
    G('u6-voy-203', 2, T, 'Le soir, sur la plage, mon oncle joue de la', '…itare', 'guitare', '.', 'Devant le i, il faut un u pour garder le g dur : une guitare. C\'est l\'exemple de la carte.'),
    G('u6-voy-204', 2, T, 'Nous', 'na…ons', 'nageons', 'dans un lac de montagne tout bleu.', 'Devant le o, on glisse un e pour garder le son « j » du verbe nager : nous nageons.'),
    G('u6-voy-205', 2, T, 'Nous dormons dans une', 'auber…e', 'auberge', 'au bord du lac.', 'Devant le e, le g chante « j » : une auberge. On n\'écrit pas de j ici, c\'est à retenir.'),
    G('u6-voy-206', 2, T, 'Au marché, nous achetons une', 'ba…ette', 'baguette', 'encore chaude.', 'Sans le u, on lirait « bajette ». Le u garde le g dur devant le e : une baguette.'),
    G('u6-voy-207', 2, T, 'Au Canada, nous voyons un arbre', '…éant', 'géant', '.', 'Devant le é, le g chante « j » : géant. Pense à « gigantesque », qui garde le g.'),
    G('u6-voy-208', 2, T, 'Je remplis ma', '…ourde', 'gourde', 'avant la randonnée.', 'Devant le o, le g est déjà dur : une gourde. On n\'ajoute pas de u devant le o.'),
    G('u6-voy-209', 2, T, 'À Naples, nous', 'parta…ons', 'partageons', 'une grande pizza.', 'Devant le o, on glisse un e pour garder le son « j » du verbe partager : nous partageons.'),
    G('u6-voy-210', 2, T, 'Cet été, nous visitons plusieurs', 'ré…ions', 'régions', 'de France.', 'Devant le i, le g chante « j » : une région. On n\'a besoin ni de e ni de u.'),

    // Palier 3 : saisie, mots plus longs
    G('u6-voy-301', 3, T, 'Le dromadaire', 'man…ait', 'mangeait', 'tranquillement près de l\'oasis.', 'Devant le a, le g serait dur. On glisse un e pour garder le son « j » de manger : il mangeait.'),
    G('u6-voy-302', 3, T, 'Le train traverse une', 'lon…e', 'longue', 'vallée verte.', 'Sans le u, on lirait « lonje ». Le u garde le g dur, comme dans « long » : une longue vallée.'),
    G('u6-voy-303', 3, T, 'Sur le bateau, chacun porte un', '…ilet', 'gilet', 'de sauvetage orange.', 'Devant le i, le g chante « j » : un gilet. On n\'écrit pas de j ici, c\'est à retenir.'),
    G('u6-voy-304', 3, T, 'À Lyon, nous', 'chan…ons', 'changeons', 'de train pour aller à Marseille.', 'Devant le o, on glisse un e pour garder le son « j » du verbe changer : nous changeons.'),
    G('u6-voy-305', 3, T, 'Nous descendons les', 'gor…es', 'gorges', 'du Verdon en canoë.', 'Devant le e, le g chante « j » : les gorges. Le premier g, devant o, reste dur.'),
    G('u6-voy-306', 3, T, 'Au Kenya, un', '…épard', 'guépard', 'court très vite dans la savane.', 'Devant le é, un g seul ferait « j ». On ajoute un u pour garder le g dur : un guépard.'),
    G('u6-voy-307', 3, T, 'Avant chaque escale, le commandant du voilier', 'interro…e', 'interroge', 'longuement la météo.', 'Devant le e, le g chante « j » : il interroge. Pense à « interrogation », où le g devant a reste dur.'),
    G('u6-voy-308', 3, T, 'Dans une crêperie de Quimper, nous nous', 'ré…alons', 'régalons', 'de galettes au fromage.', 'Devant le a, le g est déjà dur : nous nous régalons. Rien à ajouter, ni e ni u, à la différence de « nous mangeons ».'),
    G('u6-voy-309', 3, T, 'Avec nos sacs à dos, nous nous', 'diri…ons', 'dirigeons', 'vers le port.', 'Devant le o, on glisse un e pour garder le son « j » du verbe diriger : nous nous dirigeons.'),
    G('u6-voy-310', 3, T, 'Au loin, la silhouette', 'élé…ante', 'élégante', 'd\'un voilier glisse sur la mer calme.', 'Devant le a, le g est dur : élégante. N\'ajoute pas de e, qui ferait entendre « éléjante ».'),

    // Palier 4 : pièges
    G('u6-voy-401', 4, T, 'Nous marchons avec un guide sur un', '…lacier', 'glacier', 'des Alpes.', 'Piège ! Devant le l, le g est toujours dur : un glacier. Le u ne sert à rien ici.'),
    G('u6-voy-402', 4, T, 'En Grèce, je mange une', 'fi…e', 'figue', 'bien sucrée.', 'Piège ! On n\'entend pas le u, mais il est indispensable : sans lui, on lirait « fije ».'),
    G('u6-voy-403', 4, T, 'Ma grand-mère', 'voya…ait', 'voyageait', 'souvent en bateau.', 'Piège ! Devant le a, on glisse un e pour garder le son « j » du verbe voyager : elle voyageait.'),
    G('u6-voy-404', 4, T, 'Sur la terrasse, je bois une', 'oran…ade', 'orangeade', 'bien froide.', 'Piège ! Devant le a, le g serait dur. On garde le e d\'orange pour entendre « j » : une orangeade.'),
    G('u6-voy-405', 4, T, 'Au Brésil, les habitants parlent', 'portu…ais', 'portugais', '.', 'Piège ! Devant le a, le g est déjà dur : portugais. On n\'ajoute pas de u devant le a.'),
    G('u6-voy-406', 4, T, 'Perdus dans le brouillard, nous suivons l\'', 'ai…ille', 'aiguille', 'de la boussole, qui indique le nord.', 'Piège ! Ici, on entend le u : ai-gu-ille. Mais il s\'écrit comme dans guide, gu devant le i.'),
    G('u6-voy-407', 4, T, 'Nous traversons la petite rivière à', '…é', 'gué', ', en sautant sur les pierres.', 'Piège ! Un g seul devant le é ferait « jé ». Le u, qu\'on n\'entend pas, garde le g dur : à gué.'),
    G('u6-voy-408', 4, T, 'Un douanier très', '…entil', 'gentil', 'vérifie nos papiers.', 'Piège ! On entend « j », mais gentil s\'écrit avec un g, doux devant le e. Pense à « gentillesse ».'),
    G('u6-voy-409', 4, T, 'À Kyoto, nous pique-niquons dans un', '…ardin', 'jardin', 'japonais.', 'Piège ! Devant le a, un g serait dur et ferait « gardin ». Le son « j » s\'écrit ici avec un j.'),
    G('u6-voy-410', 4, T, 'Nous nous promenons sur la', 'di…e', 'digue', 'qui protège le port.', 'Piège ! Le u ne s\'entend pas, mais sans lui on lirait « dije ». Il garde le g dur : une digue.')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, h, ph, th, y et ch des mots savants
    H('u7-voy-101', 1, T, 'En lisant Le Rayon vert, je rêve d\'un', '…ôtel', 'hôtel', 'face à la mer.', 'Le h du début ne se prononce pas : l\'hôtel. Pense à « hôtelier », qui garde aussi le h.', ['ôtel', 'otel', 'hôtell']),
    H('u7-voy-102', 1, T, 'Devant la tour Eiffel, je prends une', '…oto', 'photo', 'de ma sœur.', 'Le ph se prononce « f », il vient du grec. Pense à « photographe », qui garde le ph.', ['foto', 'fotho', 'ffoto']),
    H('u7-voy-103', 1, T, 'Grâce à nos voyages, j\'adore la', 'géogra…ie', 'géographie', '.', 'Le ph se prononce « f » : géographie. Pense à « géographique », de la même famille.', ['géografie', 'géograffie', 'géogrrafie']),
    H('u7-voy-104', 1, T, 'À Londres, nous allons voir un spectacle au', '…éâtre', 'théâtre', '.', 'Le th se prononce « t » : théâtre. Pense à « théâtral », de la même famille, qui garde le th.', ['téâtre', 'ttéâtre', 'théattre']),
    H('u7-voy-105', 1, T, 'Un', 'c…cliste', 'cycliste', 'traverse les Pays-Bas à vélo.', 'Ici, le son « i » s\'écrit y : cycliste. Pense à « bicyclette », qui garde aussi le y.', ['cicliste', 'sicliste', 'cyccliste']),
    H('u7-voy-106', 1, T, 'Sur la grande place, un', 'or…estre', 'orchestre', 'joue de la musique.', 'Ici, ch se prononce « k », comme dans une chorale. C\'est un mot savant, à retenir.', ['orkestre', 'orquestre', 'orcestre']),
    H('u7-voy-107', 1, T, 'Un', '…élicoptère', 'hélicoptère', 'survole le glacier.', 'Le h du début ne se prononce pas : un hélicoptère. Cette lettre vient du grec, à retenir.', ['élicoptère', 'ellicoptère', 'éhlicoptère']),
    H('u7-voy-108', 1, T, 'En Égypte, nous admirons une', 'p…ramide', 'pyramide', 'immense.', 'Ici, le son « i » s\'écrit y, une lettre venue du grec : pyramide. Pense à « pyramidal ».', ['piramide', 'pyrramide', 'pirramide']),
    H('u7-voy-109', 1, T, 'Prendre le train est une', '…abitude', 'habitude', 'pour mon oncle.', 'Le h ne s\'entend pas : une habitude. Pense à « habituel » et à « s\'habituer », qui gardent le h.', ['abitude', 'abbitude', 'habbitude']),
    H('u7-voy-110', 1, T, 'Dans une église de Vienne, une', '…orale', 'chorale', 'chante.', 'Ici, ch se prononce « k » : une chorale. C\'est l\'exemple de la carte, à retenir.', ['corale', 'korale', 'quorale']),

    // Palier 2 : saisie
    H('u7-voy-201', 2, T, 'Sur la côte bretonne, nous visitons un vieux', '…are', 'phare', 'blanc et rouge.', 'Ici, le son « f » s\'écrit ph, comme dans photo : un phare. C\'est un mot à mémoriser.'),
    H('u7-voy-202', 2, T, 'À Londres, nous buvons du', '…é', 'thé', 'avec un nuage de lait.', 'Le th se prononce « t » : du thé. Pense à « théière », de la même famille, qui garde le th.'),
    H('u7-voy-203', 2, T, 'Le train part dans une', '…eure', 'heure', 'exactement.', 'Le h du début ne se prononce pas : une heure. C\'est l\'exemple de la carte, à retenir.'),
    H('u7-voy-204', 2, T, 'J\'appelle ma grand-mère avec mon', 'télé…one', 'téléphone', '.', 'Le ph se prononce « f » : téléphone. Pense au verbe « téléphoner », qui garde le ph.'),
    H('u7-voy-205', 2, T, 'Cet', '…iver', 'hiver', ', nous partons skier en Norvège.', 'Le h du début ne se prononce pas : l\'hiver. Pense à « hivernal », qui garde aussi le h.'),
    H('u7-voy-206', 2, T, 'Au Brésil, tout le monde danse au', 'r…thme', 'rythme', 'de la samba.', 'Le son « i » s\'écrit y : le rythme. Pense à « rythmique », de la même famille.'),
    H('u7-voy-207', 2, T, 'Depuis le bateau, nous voyons sauter un', 'dau…in', 'dauphin', '.', 'Ici, le son « f » s\'écrit ph : un dauphin. C\'est un mot à mémoriser, comme un phare.'),
    H('u7-voy-208', 2, T, 'Depuis le pont du bateau, on ne voit que la mer jusqu\'à l\'', '…orizon', 'horizon', '.', 'Le h ne se prononce pas : l\'horizon. Pense à « horizontal », de la même famille.'),
    H('u7-voy-209', 2, T, 'Dans la montagne, notre voix revient en', 'é…o', 'écho', '.', 'Ici, ch se prononce « k » : un écho. C\'est un mot savant venu du grec, à retenir.'),
    H('u7-voy-210', 2, T, 'Nous visitons la', 'ca…édrale', 'cathédrale', 'de Strasbourg.', 'Le th se prononce « t » : cathédrale. C\'est un mot savant, à retenir avec son th.'),

    // Palier 3 : saisie, mots plus longs
    H('u7-voy-301', 3, T, 'Sur le fleuve, un', '…ippopotame', 'hippopotame', 'ouvre grand la bouche.', 'Le h du début ne s\'entend pas : un hippopotame. C\'est un mot grec qui veut dire « cheval du fleuve ».'),
    H('u7-voy-302', 3, T, 'En Grèce, les panneaux utilisent un autre', 'al…abet', 'alphabet', '.', 'Le ph se prononce « f » : alphabet. Pense à « alphabétique », de la même famille.'),
    H('u7-voy-303', 3, T, 'La tour Eiffel est le', 's…mbole', 'symbole', 'de Paris.', 'Le son « i » s\'écrit y : un symbole. Pense à « symbolique », qui garde aussi le y.'),
    H('u7-voy-304', 3, T, 'Nous nous amusons dans un', 'lab…rinthe', 'labyrinthe', 'de maïs.', 'Le son « i » s\'écrit y : un labyrinthe. Retiens que ce mot savant a un y puis un th.'),
    H('u7-voy-305', 3, T, 'En Égypte, une', 'ar…éologue', 'archéologue', 'nous montre une statue.', 'Ici, ch se prononce « k » : archéologue. Pense à « archéologie », de la même famille.'),
    H('u7-voy-306', 3, T, 'À Kyoto, les jardins de pierres et de mousse invitent au calme et à l\'', '…armonie', 'harmonie', '.', 'Le h du début ne s\'entend pas : l\'harmonie. Pense à « harmonieux », de la même famille, qui garde le h.'),
    H('u7-voy-307', 3, T, 'Avant le départ, maman achète de la crème solaire à la', '…armacie', 'pharmacie', '.', 'Le ph se prononce « f » : pharmacie. Pense à « pharmacien », qui garde aussi le ph.'),
    H('u7-voy-308', 3, T, 'Nous mangeons un plat', 't…pique', 'typique', 'de la région.', 'Le son « i » s\'écrit y : typique. Pense à « type », de la même famille, qui garde le y.'),
    H('u7-voy-309', 3, T, 'Les enfants découvrent la mer avec', 'en…ousiasme', 'enthousiasme', '.', 'Le th se prononce « t » : enthousiasme. Pense à « enthousiaste », de la même famille.'),
    H('u7-voy-310', 3, T, 'Au musée d\'Athènes, une statue représente un héros de la', 'm…thologie', 'mythologie', 'grecque.', 'Le son « i » s\'écrit y, et le « t » s\'écrit th : mythologie. Pense à « mythe », de la même famille.'),

    // Palier 4 : pièges
    H('u7-voy-401', 4, T, 'En Mongolie, nous montons sur un', '…ameau', 'chameau', 'à deux bosses.', 'Piège ! Ce n\'est pas un mot savant : ici, ch se prononce « ch », comme dans chocolat.'),
    H('u7-voy-402', 4, T, 'L\'avion attend dans le', '…angar', 'hangar', 'de l\'aéroport.', 'Piège ! On dit « le hangar » et pas « l\'angar » : ce h empêche d\'écrire l\'. C\'est un h aspiré.'),
    H('u7-voy-403', 4, T, 'Dans la serre du jardin botanique, une', 'or…idée', 'orchidée', 'fleurit.', 'Piège ! On entend « k », mais c\'est un mot savant : il s\'écrit avec ch, comme orchestre.'),
    H('u7-voy-404', 4, T, 'À Nîmes, nous visitons les arènes, un ancien', 'am…ithéâtre', 'amphithéâtre', 'romain encore debout.', 'Piège ! Ce mot savant a deux lettres grecques : le ph du son « f », puis le th de théâtre. Ne les oublie pas.'),
    H('u7-voy-405', 4, T, 'En Égypte, les murs des temples sont couverts de', 'hiérogl…phes', 'hiéroglyphes', 'gravés.', 'Piège ! Après le l, le son « i » s\'écrit y : hiéroglyphes. Ce mot réunit trois lettres grecques : h, y et ph.'),
    H('u7-voy-406', 4, T, 'Au-dessus de la gare, les', '…irondelles', 'hirondelles', 'tournent en criant de joie.', 'Piège ! On fait la liaison, « les-z-hirondelles », mais le h est bien là au début. À retenir.'),
    H('u7-voy-407', 4, T, 'Dans une réserve du Kenya, un', 'r…inocéros', 'rhinocéros', 'se roule dans la boue pour se protéger du soleil.', 'Piège ! Le h ne se cache pas toujours au début : ici, il suit le r. C\'est un mot grec qui veut dire « nez à corne ».'),
    H('u7-voy-408', 4, T, 'Un', 'ar…itecte', 'architecte', 'a dessiné ce pont très moderne.', 'Piège ! Ici, ch se prononce « ch » et pas « k » : un architecte. Pense à « architecture ».'),
    H('u7-voy-409', 4, T, 'À Dublin, nous visitons une très vieille', 'biblio…èque', 'bibliothèque', '.', 'Piège ! On entend « t », mais c\'est th : bibliothèque. Pense à « bibliothécaire », qui garde le th.'),
    H('u7-voy-410', 4, T, 'Au sommet de la montagne, on respire moins d\'', 'ox…gène', 'oxygène', '.', 'Piège ! On entend « i » après le x, mais c\'est un y : oxygène. C\'est un mot savant à retenir.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion, -ssion ou -sion
    N('u8-voy-101', 1, T, 'Quelle est la', 'destina…', 'destination', 'de ce train rouge ?', '-tion est la fin la plus fréquente : destination. Le t s\'y prononce « s », comme dans natation.', ['destinassion', 'destinasion', 'destinacion']),
    N('u8-voy-102', 1, T, 'Papa a fait la', 'réserva…', 'réservation', 'de l\'hôtel sur internet.', 'Pense au verbe « réserver » : on dit réservation, avec la fin -tion, la plus fréquente.', ['réservassion', 'réservasion', 'réservacion']),
    N('u8-voy-103', 1, T, 'Demain, nous partons en', 'excur…', 'excursion', 'en bateau.', 'Ici, après le r, on trouve -sion : une excursion. C\'est l\'exemple de la carte, à retenir.', ['excurtion', 'excurssion', 'excurcion']),
    N('u8-voy-104', 1, T, 'Le capitaine nous donne la', 'permi…', 'permission', 'de visiter sa cabine.', 'Le verbe est « permettre » : avec les verbes en -mettre, on écrit -ssion : permission.', ['permition', 'permision', 'permicion']),
    N('u8-voy-105', 1, T, 'Nous attendons le métro à la', 'sta…', 'station', 'Opéra.', '-tion est la fin la plus courante : la station. Le t s\'y prononce « s », comme dans récréation.', ['stassion', 'stasion', 'stacion']),
    N('u8-voy-106', 1, T, 'Dans notre chambre d\'hôtel, il y a une', 'télévi…', 'télévision', '.', 'On entend « zion » : c\'est -sion avec un seul s. C\'est l\'exemple de la carte.', ['télévition', 'télévission', 'télévizion']),
    N('u8-voy-107', 1, T, 'Ce bus part en', 'direc…', 'direction', 'du centre-ville.', 'Pense à « directeur » : on y trouve un t. On écrit donc -tion : direction.', ['direcsion', 'direcssion', 'direccion']),
    N('u8-voy-108', 1, T, 'Mon oncle a une grande', 'pa…', 'passion', 'pour les vieux trains.', 'Passion est un des noms courants en -ssion : retiens-le. Avec un seul s, on lirait « pazion ».', ['pation', 'pasion', 'pacion']),
    N('u8-voy-109', 1, T, 'À l\'aéroport, un écran donne chaque', 'informa…', 'information', 'sur les vols.', 'Pense au verbe « informer » : la fin la plus fréquente est -tion, comme dans information.', ['informassion', 'informasion', 'informacion']),
    N('u8-voy-110', 1, T, 'Voir la mer pour la première fois est une belle', 'émo…', 'émotion', '.', '-tion est la fin la plus fréquente : émotion. Le t s\'y prononce « s », comme dans addition.', ['émossion', 'émosion', 'émocion']),

    // Palier 2 : saisie
    N('u8-voy-201', 2, T, 'Nous recevons une', 'invita…', 'invitation', 'pour une fête en Italie.', 'Pense au verbe « inviter » : il contient un t, donc on écrit -tion : invitation.'),
    N('u8-voy-202', 2, T, 'Je fais une', 'collec…', 'collection', 'de cartes postales du monde entier.', 'Pense à « collectionner » et à « collecte » : on y trouve un t. On écrit donc -tion.'),
    N('u8-voy-203', 2, T, 'Les explorateurs préparent une', 'expédi…', 'expédition', 'au pôle Nord.', '-tion est la fin la plus fréquente : expédition. Le t s\'y prononce « s ».'),
    N('u8-voy-204', 2, T, 'Partir en Écosse cet été est une très bonne', 'déci…', 'décision', '.', 'On entend « zion » : c\'est -sion avec un seul s. C\'est l\'exemple de la carte.'),
    N('u8-voy-205', 2, T, 'Je pose une', 'ques…', 'question', 'au guide du musée.', 'Après le s, on écrit -tion : une question. Le t s\'y prononce « t », c\'est un mot à mémoriser.'),
    N('u8-voy-206', 2, T, 'À la fin du repas, papa demande l\'', 'addi…', 'addition', 'au serveur.', '-tion est la fin la plus fréquente : addition. C\'est un exemple de la carte, à retenir.'),
    N('u8-voy-207', 2, T, 'Les touristes regardent la cascade avec', 'admira…', 'admiration', '.', 'Pense au verbe « admirer » : on dit admiration, avec la fin -tion, la plus fréquente.'),
    N('u8-voy-208', 2, T, 'Ce voyage est l\'', 'occa…', 'occasion', 'de revoir mes cousins.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans décision et télévision.'),
    N('u8-voy-209', 2, T, 'Au musée, une', 'exposi…', 'exposition', 'présente des masques d\'Afrique.', 'Pense au verbe « exposer » : on dit exposition, avec la fin -tion, la plus fréquente.'),
    N('u8-voy-210', 2, T, 'La ville de Venise me laisse une', 'impre…', 'impression', 'magique.', 'Impression est un nom courant en -ssion. C\'est un exemple de la carte, à retenir.'),

    // Palier 3 : saisie, mots plus longs
    N('u8-voy-301', 3, T, 'Il y a beaucoup de', 'circula…', 'circulation', 'sur la route des vacances.', 'Pense au verbe « circuler » : on dit circulation, avec la fin -tion, la plus fréquente.'),
    N('u8-voy-302', 3, T, 'Dans le train, j\'ai une longue', 'discu…', 'discussion', 'avec ma voisine.', 'Discussion est un nom courant en -ssion. Pense au verbe « discuter » pour le sens, mais retiens ss.'),
    N('u8-voy-303', 3, T, 'Au cinéma de Londres, le film passe en', 'ver…', 'version', 'anglaise.', 'Ici, après le r, on trouve -sion : une version. C\'est un exemple de la carte, à retenir.'),
    N('u8-voy-304', 3, T, 'Le capitaine du voilier utilise une carte de', 'naviga…', 'navigation', '.', 'Pense au verbe « naviguer » : on dit navigation, avec la fin -tion, la plus fréquente.'),
    N('u8-voy-305', 3, T, 'Pour la longue randonnée dans les Pyrénées, chacun emporte des', 'provi…', 'provisions', 'd\'eau et de fruits secs.', 'On entend « zion » : c\'est -sion avec un seul s, au pluriel ici : des provisions, comme une occasion.'),
    N('u8-voy-306', 3, T, 'Ce séjour au soleil est un vrai moment d\'', 'éva…', 'évasion', '.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans occasion.'),
    N('u8-voy-307', 3, T, 'Je remplis ma fiche d\'', 'inscrip…', 'inscription', 'pour la colonie de vacances.', 'Après le p, on écrit -tion : inscription. Le t s\'y prononce « s », comme dans adoption.'),
    N('u8-voy-308', 3, T, 'Hier, j\'ai regardé une', 'émi…', 'émission', 'sur le Japon.', 'Le verbe est « émettre » : avec les verbes en -mettre, on écrit -ssion : émission.'),
    N('u8-voy-309', 3, T, 'Dans la vallée enneigée, la', 'progre…', 'progression', 'des randonneurs devient plus lente.', 'Pense au verbe « progresser », qui a déjà deux s : on écrit -ssion, une progression.'),
    N('u8-voy-310', 3, T, 'Le guide nous donne la', 'traduc…', 'traduction', 'en français.', 'Après le c, on écrit -tion : traduction. Pense à « traducteur », qui contient un t.'),

    // Palier 4 : pièges
    N('u8-voy-401', 4, T, 'Nous dormons dans une', 'pen…', 'pension', 'tenue par une famille grecque.', 'Piège ! On entend « sion » après le n : c\'est -sion avec un seul s, une pension. À retenir.'),
    N('u8-voy-402', 4, T, '« Bon voyage ! » est une', 'expre…', 'expression', 'très utilisée.', 'Piège ! On pense à -tion, mais c\'est un nom en -ssion. Pense à « expressif », qui garde déjà ss.'),
    N('u8-voy-403', 4, T, 'Une semaine à Londres, c\'est une vraie', 'immer…', 'immersion', 'dans l\'anglais.', 'Piège ! Ici, après le r, on trouve -sion avec un seul s : une immersion, comme une excursion.'),
    N('u8-voy-404', 4, T, 'Au restaurant, on nous sert une grosse', 'por…', 'portion', 'de frites.', 'Piège ! Après le r, on trouve parfois -sion (version), mais ici c\'est -tion : une portion.'),
    N('u8-voy-405', 4, T, 'Au Sénégal, un groupe joue des', 'percu…', 'percussions', 'sur la plage.', 'Piège ! C\'est un nom en -ssion, au pluriel : des percussions. Pense au verbe « percuter » pour le sens.'),
    N('u8-voy-406', 4, T, 'En', 'conclu…', 'conclusion', ', ce voyage était parfait !', 'Piège ! On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « conclure », sans t.'),
    N('u8-voy-407', 4, T, 'À cause des turbulences, le pilote annonce une courte', 'interrup…', 'interruption', 'du service à bord.', 'Piège ! Le verbe « interrompre » n\'a pas de t, et pourtant on écrit -tion : après le p, c\'est toujours -ption.'),
    N('u8-voy-408', 4, T, 'L\'', 'ascen…', 'ascension', 'du mont Blanc demande souvent deux jours.', 'Piège ! Après le n, c\'est -sion avec un seul s : une ascension. C\'est un mot à retenir, comme pension.'),
    N('u8-voy-409', 4, T, 'Au bureau de change de l\'aéroport, la', 'conver…', 'conversion', 'de nos euros en dollars est rapide.', 'Piège ! Malgré le t de « convertir », on écrit -sion : une conversion, comme une version. C\'est un mot à retenir.'),
    N('u8-voy-410', 4, T, 'Au Japon, enlever ses souliers à l\'entrée est une', 'tradi…', 'tradition', '.', 'Piège ! Ce n\'est pas -ssion : c\'est -tion. Pense à « traditionnel », qui garde le t.')
  ]);
})();
