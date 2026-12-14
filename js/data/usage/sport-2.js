/** Thème sport : phrases des terres 5 à 8 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'sport';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const V = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, le son « s » ou « z » s'entend bien dans la phrase
    S('u5-spo-101', 1, T, 'Le samedi, ma sœur va au cours de', 'dan…e', 'danse', '.', 'Après une consonne comme le n, un seul s suffit pour faire « s » : la danse, comme une course.', ['dansse', 'dance', 'dançe']),
    S('u5-spo-102', 1, T, 'Hans Brinker et sa sœur aiment', 'gli…er', 'glisser', 'sur les canaux gelés.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « gli-zer ».', ['gliser', 'glicer', 'gliçer']),
    S('u5-spo-103', 1, T, 'Le petit', 'gar…on', 'garçon', 'marque son premier but au football.', 'Devant le o, le c a besoin d\'une cédille pour faire « s » : un garçon. Sans elle, on lirait « garcon » avec un son « k ».', ['garcon', 'garson', 'garsson']),
    S('u5-spo-104', 1, T, 'Phileas Fogg commence une', 'cour…e', 'course', 'contre la montre autour du monde.', 'Après une consonne comme le r, un seul s suffit pour faire « s » : une course, comme une danse.', ['coursse', 'cource', 'courçe']),
    S('u5-spo-105', 1, T, 'Le skieur prend de la', 'vite…e', 'vitesse', 'dans la descente.', 'On entend « s » entre deux voyelles : on double le s. Avec un seul s, on lirait « vi-tèze ».', ['vitese', 'vitece', 'viteçe']),
    S('u5-spo-106', 1, T, 'Nager dans le lac est un vrai', 'plai…ir', 'plaisir', 'en été.', 'On entend « z » entre deux voyelles : un seul s suffit, comme dans « une rose ». Plaisir, plaisant, même famille.', ['plaissir', 'plaicir', 'plaiçir']),
    S('u5-spo-107', 1, T, 'Au basket, Tom apprend à bien', 'lan…er', 'lancer', 'le ballon vers le panier.', 'Le c fait « s » devant e, i, y : lancer. Devant le e, pas besoin de cédille.', ['lanser', 'lansser', 'lançer']),
    S('u5-spo-108', 1, T, 'Ce matin, nous avons notre première', 'le…on', 'leçon', 'de natation.', 'Devant le o, le c prend une cédille pour garder le son « s » : une leçon. Sans elle, on dirait « lecon » avec « k ».', ['lecon', 'leson', 'lesson']),
    S('u5-spo-109', 1, T, 'À la piscine, Malo nage la', 'bra…e', 'brasse', 'avec ses bras et ses jambes.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « braze ».', ['brase', 'brace', 'braçe']),
    S('u5-spo-110', 1, T, 'Notre club de ski ouvre la', 'sai…on', 'saison', 'en décembre.', 'On entend « z » entre deux voyelles : un seul s suffit, comme dans « une rose ».', ['saisson', 'saicon', 'saiçon']),

    // Palier 2 : saisie, cas simples
    S('u5-spo-201', 2, T, 'Les joueurs de football courent sur la', 'pelou…e', 'pelouse', 'bien verte du stade.', 'On entend « z » entre deux voyelles : un seul s suffit, comme dans « une rose ».'),
    S('u5-spo-202', 2, T, 'Au football, Nina fait une belle', 'pa…e', 'passe', 'à son coéquipier.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « paze ».'),
    S('u5-spo-203', 2, T, 'L\'archer vise le centre de la', '…ible', 'cible', 'avec beaucoup de calme.', 'Le c fait « s » devant e, i, y : une cible, comme une cerise. C\'est un mot à retenir.'),
    S('u5-spo-204', 2, T, 'Notre équipe', 're…oit', 'reçoit', 'la coupe sous les applaudissements.', 'Devant le o, le c prend une cédille pour faire « s » : il reçoit, comme un reçu.'),
    S('u5-spo-205', 2, T, 'Chaque coureur accroche son', 'do…ard', 'dossard', 'sur son tee-shirt avant le départ.', 'On entend « s » entre deux voyelles : on double le s. Avec un seul s, on lirait « dozar ».'),
    S('u5-spo-206', 2, T, 'Au judo, Sacha a gagné une nouvelle', '…einture', 'ceinture', 'jaune.', 'Le c fait « s » devant e, i, y : une ceinture. C\'est un mot à mémoriser, comme une cerise.'),
    S('u5-spo-207', 2, T, 'Après la course, la championne se', 'repo…e', 'repose', 'sur un banc.', 'On entend « z » entre deux voyelles : un seul s, comme dans « une rose ». Repos, reposer, même famille.'),
    S('u5-spo-208', 2, T, 'Les patineurs dansent sur la', 'gla…e', 'glace', 'en musique.', 'Le c fait « s » devant e, i, y : la glace. Devant le e, le c n\'a pas besoin de cédille.'),
    S('u5-spo-209', 2, T, 'Le champion', 'fran…ais', 'français', 'gagne la course de vélo.', 'Devant le a, le c prend une cédille pour faire « s » : français. Sans elle, on lirait « frankais ».'),
    S('u5-spo-210', 2, T, 'La gymnaste montre une grande', 'souple…e', 'souplesse', 'sur la poutre.', 'On entend « s » entre deux voyelles : il faut deux s, comme dans « vitesse » ou « politesse ».'),

    // Palier 3 : saisie, tous les cas mêlés
    S('u5-spo-301', 3, T, 'Ballon au pied, nous', 'avan…ons', 'avançons', 'vers le but adverse.', 'Devant le o, le c prend une cédille pour garder le son « s » : nous avançons, comme avancer.'),
    S('u5-spo-302', 3, T, 'Au rugby, Jules marque un', 'e…ai', 'essai', 'magnifique.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « ézai ».'),
    S('u5-spo-303', 3, T, 'Après l\'effort, le cycliste prend une', 'boi…on', 'boisson', 'bien fraîche.', 'On entend « s » entre deux voyelles : deux s. Avec un seul s, on lirait « boizon ». Boire, boisson : même famille.'),
    S('u5-spo-304', 3, T, 'Au bout de trois heures de course, le marathonien,', 'épui…é', 'épuisé', 'mais fier, franchit la ligne.', 'On entend « z » entre deux voyelles : un seul s, comme dans « une rose ». Épuiser, épuisement : même famille.'),
    S('u5-spo-305', 3, T, 'Au tennis, Emma serre la main de son', 'adver…aire', 'adversaire', 'après le match.', 'Après une consonne comme le r, un seul s suffit pour faire « s » : adversaire, comme une danse.'),
    S('u5-spo-306', 3, T, 'Toujours en tête de la course, la nageuse ne', 'fai…ait', 'faisait', 'aucune erreur de rythme.', 'On entend « z » entre deux voyelles : un seul s. Nous faisons, elle faisait : le s reste seul.'),
    S('u5-spo-307', 3, T, 'Sans relâche, les rameuses', 'pou…ent', 'poussent', 'leur bateau vers la ligne d\'arrivée.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « pouzent ». Pousser, poussée : même famille.'),
    S('u5-spo-308', 3, T, 'Boueux et très', 'gli…ant', 'glissant', ', le parcours de cross épuise les coureurs.', 'On entend « s » entre deux voyelles : deux s, comme dans glisser. Avec un seul s, on lirait « glizant ».'),
    S('u5-spo-309', 3, T, 'Au hockey, le joueur tient sa', 'cro…e', 'crosse', 'à deux mains.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « croze ».'),
    S('u5-spo-310', 3, T, 'Dans la dernière ligne droite, l\'athlète accélère et', 'dépa…e', 'dépasse', 'toutes ses rivales.', 'On entend « s » entre deux voyelles : il faut deux s. Dépasser vient de passer, qui en a déjà deux.'),

    // Palier 4 : pièges, une lettre de plus et le mot change de sens
    S('u5-spo-401', 4, T, 'Dans la piscine, Lina nage comme un petit', 'poi…on', 'poisson', 'rouge.', 'On entend « s » : deux s. Avec un seul s, on écrit « poison », un tout autre mot. Lis à voix haute.'),
    S('u5-spo-402', 4, T, 'Après le match, toute l\'équipe partage un', 'de…ert', 'dessert', 'au chocolat.', 'On entend « s » : deux s pour le dessert qu\'on mange. Avec un seul s, c\'est le désert de sable.'),
    S('u5-spo-403', 4, T, 'Au bord du terrain, mon', 'cou…in', 'cousin', 'Théo encourage notre équipe de rugby.', 'On entend « z » : un seul s, c\'est mon cousin. Avec deux s, on écrirait « coussin », l\'objet sur lequel on s\'assoit.'),
    S('u5-spo-404', 4, T, 'Pendant l\'escalade, Sam', 'a…ure', 'assure', 'son amie avec la corde.', 'On entend « s » entre deux voyelles : deux s. Avec un seul s, on lirait « azure », comme le ciel d\'azur.'),
    S('u5-spo-405', 4, T, 'Sous les applaudissements, la skieuse', 're…ut', 'reçut', 'le trophée des mains du maire.', 'Devant le u aussi, le c prend une cédille pour faire « s » : elle reçut. Sans elle, on lirait « rekut ».'),
    S('u5-spo-406', 4, T, 'Le match', 'commen…ait', 'commençait', 'quand le soleil est sorti.', 'Devant le a, le c prend une cédille pour garder le son « s » : il commençait. Mais on écrit « commencer ».'),
    S('u5-spo-407', 4, T, 'Au bas de la piste, le skieur', 'aper…oit', 'aperçoit', 'le drapeau d\'arrivée.', 'Devant le o, le c prend une cédille pour faire « s » : il aperçoit. Sans elle, on lirait « aperkoit ».'),
    S('u5-spo-408', 4, T, 'Le meneur de jeu, très', 'ru…é', 'rusé', ', trompe la défense avec une feinte.', 'On entend « z » entre deux voyelles : un seul s, comme dans « une ruse ». Avec deux s, on lirait « russé ».'),
    S('u5-spo-409', 4, T, 'Au baseball, le coureur atteint la deuxième', 'ba…e', 'base', 'avant le lancer suivant.', 'On entend « z » : un seul s, c\'est la base. Avec deux s, on écrirait « basse », le contraire de haute.'),
    S('u5-spo-410', 4, T, 'Le cycliste aborde le dernier', 'tron…on', 'tronçon', 'de la montée, le plus raide de tous.', 'Devant le o, le c prend une cédille pour faire « s » : un tronçon, comme un garçon. Sans elle, on lirait « tronkon ».')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g dur, g doux, gu, ge
    G('u6-spo-101', 1, T, 'Le cycliste tient bien son', '…idon', 'guidon', 'à deux mains.', 'Devant le i, le g devient doux. Pour garder un g dur, on ajoute un u : un guidon, comme une guitare.', ['gidon', 'geidon', 'jidon']),
    G('u6-spo-102', 1, T, 'Chaque mercredi, nous', 'na…ons', 'nageons', 'à la piscine.', 'Pour garder un g doux devant le o, on glisse un e : nous nageons, comme nous mangeons.', ['nagons', 'naguons', 'najons']),
    G('u6-spo-103', 1, T, 'Au', 'ru…by', 'rugby', ', le ballon a une forme ovale.', 'Devant le b, le g reste dur sans aide : rugby. Le u et le e ne servent à rien ici.', ['rugeby', 'ruguby', 'rujby']),
    G('u6-spo-104', 1, T, 'Le', '…ardien', 'gardien', 'de but plonge et attrape le ballon.', 'Devant le a, le g est dur : un gardien, comme un gâteau. On l\'écrit avec un simple g.', ['geardien', 'guardien', 'jardien']),
    G('u6-spo-105', 1, T, 'Notre équipe joue dans la', 'li…e', 'ligue', 'régionale de basket.', 'Pour garder un g dur devant le e, on ajoute un u : une ligue, comme une bague. Le u ne s\'entend pas.', ['lige', 'ligee', 'lije']),
    G('u6-spo-106', 1, T, 'Pour le roller, Léo protège chaque', '…enou', 'genou', 'avec une genouillère.', 'Devant le e, le g est doux comme un j : un genou, comme une girafe. Genouillère, même famille.', ['guenou', 'jenou', 'geenou']),
    G('u6-spo-107', 1, T, 'La grimpeuse est très', 'a…ile', 'agile', 'sur le mur.', 'Devant le i, le g est doux comme un j : agile, comme la girafe. Un simple g suffit.', ['aguile', 'ajile', 'ageile']),
    G('u6-spo-108', 1, T, 'La patineuse réussit une', 'fi…ure', 'figure', 'parfaite sur la glace.', 'Devant le u, le g est dur sans aide : une figure, comme un légume. On l\'écrit avec un simple g.', ['figeure', 'figuure', 'fijure']),
    G('u6-spo-109', 1, T, 'Le nageur montre beaucoup de', 'coura…e', 'courage', 'pendant la longue traversée.', 'À la fin du mot, devant le e, le g est doux comme un j : le courage. Courageux, même famille.', ['courague', 'couraje', 'couragee']),
    G('u6-spo-110', 1, T, 'Les footballeurs s\'entraînent sur le', '…azon', 'gazon', 'du stade.', 'Devant le a, le g est dur : le gazon, comme un gâteau. Un simple g suffit.', ['geazon', 'guazon', 'jazon']),

    // Palier 2 : saisie, cas simples
    G('u6-spo-201', 2, T, 'Le marathon est une course très', 'lon…e', 'longue', '.', 'Pour garder un g dur devant le e, on ajoute un u : longue, comme une bague. Au masculin : long.'),
    G('u6-spo-202', 2, T, 'Le sac du randonneur est', 'lé…er', 'léger', 'comme une plume.', 'Devant le e, le g est doux comme un j : léger. Légère, légèreté, même famille.'),
    G('u6-spo-203', 2, T, 'Le cycliste remplit sa', '…ourde', 'gourde', 'avant de grimper la côte.', 'Devant le o, le g est dur sans aide : une gourde, comme un gâteau. Un simple g suffit.'),
    G('u6-spo-204', 2, T, 'Après le cross, Hugo est', 'fati…é', 'fatigué', 'mais très heureux.', 'Pour garder un g dur devant le é, on ajoute un u : fatigué. Sans lui, on lirait « fatijé ».'),
    G('u6-spo-205', 2, T, 'Cet été, nous jouons au volley sur la', 'pla…e', 'plage', '.', 'À la fin du mot, devant le e, le g est doux comme un j : une plage, comme une page.'),
    G('u6-spo-206', 2, T, 'Le surfeur glisse sur une grande', 'va…e', 'vague', 'bleue.', 'Pour garder un g dur devant le e, on ajoute un u : une vague. Le u ne s\'entend pas, mais il est indispensable.'),
    G('u6-spo-207', 2, T, 'La cycliste penche son vélo dans le', 'vira…e', 'virage', '.', 'À la fin du mot, devant le e, le g est doux comme un j : un virage. Virer, virage, même famille.'),
    G('u6-spo-208', 2, T, 'Avant la sortie en kayak, chacun enfile son', '…ilet', 'gilet', 'de sauvetage.', 'Devant le i, le g est doux comme un j : un gilet, comme la girafe. Un simple g suffit.'),
    G('u6-spo-209', 2, T, 'Papa range nos vélos dans le', 'gara…e', 'garage', 'après la balade.', 'À la fin du mot, devant le e, le g est doux comme un j : un garage. Au début, devant a, il est dur.'),
    G('u6-spo-210', 2, T, 'Notre équipe porte un maillot', 'rou…e', 'rouge', 'et blanc.', 'Devant le e, le g est doux comme un j : rouge. Rougir, rougeur, même famille.'),

    // Palier 3 : saisie, ge devant a ou o, gu devant e ou i
    G('u6-spo-301', 3, T, 'Le gardien', 'bou…ait', 'bougeait', 'sans arrêt sur sa ligne.', 'Pour garder un g doux devant le a, on glisse un e : il bougeait, comme il nageait. Sans lui : « bougait ».'),
    G('u6-spo-302', 3, T, 'Pour le carnaval du club, les nageurs sont', 'dé…isés', 'déguisés', 'en pirates.', 'Pour garder un g dur devant le i, on ajoute un u : déguisés. Sans lui, on lirait « déjisés ».'),
    G('u6-spo-303', 3, T, 'Après la finale, les deux équipes,', 'lon…ement', 'longuement', 'applaudies, saluent le public.', 'Pour garder un g dur devant le e, on ajoute un u : longuement, comme longue. Sans lui, on lirait « lonjement ».'),
    G('u6-spo-304', 3, T, 'Les judokas dépensent leur', 'éner…ie', 'énergie', 'pendant le cours.', 'Devant le i, le g est doux comme un j : l\'énergie, comme la girafe. Énergique, même famille.'),
    G('u6-spo-305', 3, T, 'Au football, Adam', '…ongle', 'jongle', 'avec le ballon sans le faire tomber.', 'Devant le o, un g serait dur. Le son « j » s\'écrit ici avec la lettre j : il jongle, un jongleur.'),
    G('u6-spo-306', 3, T, 'Nous achetons nos billets au', '…ichet', 'guichet', 'du stade.', 'Pour garder un g dur devant le i, on ajoute un u : un guichet. Le u ne s\'entend pas.'),
    G('u6-spo-307', 3, T, 'Après la victoire, nous', 'parta…ons', 'partageons', 'un goûter avec l\'autre équipe.', 'Pour garder un g doux devant le o, on glisse un e : nous partageons, comme nous mangeons.'),
    G('u6-spo-308', 3, T, 'En', 'plon…ant', 'plongeant', 'vers sa gauche, le gardien détourne le tir.', 'Pour garder un g doux devant le a, on glisse un e : en plongeant, comme en mangeant. Sans lui : « plongant ».'),
    G('u6-spo-309', 3, T, 'Pendant tout le match, le gardien reste', 'vi…ilant', 'vigilant', '.', 'Devant le i, le g est doux comme un j : vigilant. Un simple g suffit, sans u.'),
    G('u6-spo-310', 3, T, 'Debout dans les tribunes, les supporters', 'a…itent', 'agitent', 'leurs écharpes.', 'Devant le i, le g est doux comme un j : ils agitent. Un simple g suffit, ni u ni e.'),

    // Palier 4 : pièges, le u muet et le e glissé
    G('u6-spo-401', 4, T, 'Cette longue montée à vélo est vraiment', 'fati…ante', 'fatigante', '.', 'Piège : l\'adjectif s\'écrit fatigante, sans u, car devant a le g est déjà dur. Le u reste dans le verbe : « en se fatiguant ».'),
    G('u6-spo-402', 4, T, 'Pour le tournoi, nous', 'voya…ons', 'voyageons', 'en car jusqu\'à Lyon.', 'Pour garder un g doux devant le o, on glisse un e : nous voyageons. Sans lui, on lirait « voyagons » avec un g dur.'),
    G('u6-spo-403', 4, T, 'L\'entraîneuse', 'diri…ait', 'dirigeait', 'l\'équipe avec bonne humeur.', 'Pour garder un g doux devant le a, on glisse un e : elle dirigeait. Sans lui, on lirait « dirigait ».'),
    G('u6-spo-404', 4, T, 'Le skieur', 'zigza…e', 'zigzague', 'entre les piquets du slalom.', 'Pour garder un g dur devant le e, on ajoute un u : il zigzague. Sans lui, on lirait « zigzaje ».'),
    G('u6-spo-405', 4, T, 'Le gardien', '…ette', 'guette', 'le tir de l\'attaquant.', 'Pour garder un g dur devant le e, on ajoute un u : il guette. Sans lui, on lirait « jette ».'),
    G('u6-spo-406', 4, T, 'Le dribbleur se faufile comme une', 'an…ille', 'anguille', 'entre les défenseurs.', 'Pour garder un g dur devant le i, on ajoute un u : une anguille. Le u ne s\'entend pas.'),
    G('u6-spo-407', 4, T, 'Le nouveau stade de la ville est', 'gi…antesque', 'gigantesque', '.', 'Le premier g est doux devant i. Le second est devant a : il est dur, un simple g suffit, comme dans « gâteau ».'),
    G('u6-spo-408', 4, T, 'Inès saute dans le bassin depuis le', 'plon…oir', 'plongeoir', '.', 'Pour garder un g doux devant le o, on glisse un e : un plongeoir. Sans lui, on lirait « plongoir ».'),
    G('u6-spo-409', 4, T, 'Notre entraîneur est', 'exi…ant', 'exigeant', 'mais toujours gentil.', 'Pour garder un g doux devant le a, on glisse un e : exigeant. Sans lui, on lirait « exigant » avec un g dur.'),
    G('u6-spo-410', 4, T, 'En finale, nous', 'conju…ons', 'conjuguons', 'nos efforts pour l\'emporter.', 'Piège : devant le o, le g serait dur sans aide, mais le verbe conjuguer garde son u dans toute sa conjugaison : nous conjuguons.')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, ph, th, y, ch et h des mots savants
    V('u7-spo-101', 1, T, 'Les danseurs suivent le', 'r…thme', 'rythme', 'de la musique.', 'Rythme vient du grec : le son « i » s\'écrit avec un y. Pense à « rythmique », le mot de la même famille.', ['rithme', 'rhithme', 'rhythme']),
    V('u7-spo-102', 1, T, 'Toute l\'équipe pose pour la', '…oto', 'photo', 'avec la coupe.', 'Photo vient du grec : le son « f » s\'écrit ph. Pense à « photographe », le mot de la même famille.', ['foto', 'ffoto', 'hoto']),
    V('u7-spo-103', 1, T, 'Notre équipe de basket arrive en', '…ase', 'phase', 'finale.', 'Phase vient du grec : le son « f » s\'écrit ph. C\'est un mot à mémoriser, comme photo.', ['fase', 'ffase', 'hase']),
    V('u7-spo-104', 1, T, 'L\'entraîneur déclenche son', '…ronomètre', 'chronomètre', 'au départ.', 'Dans ce mot savant, ch se prononce « k » : chronomètre, comme une chorale. Chrono veut dire « temps » en grec.', ['cronomètre', 'kronomètre', 'quronomètre']),
    V('u7-spo-105', 1, T, 'Mon oncle court un', 'mara…on', 'marathon', 'chaque printemps.', 'Le son « t » s\'écrit ici th, comme dans théâtre. Marathon est un mot à retenir, avec son th.', ['maraton', 'maratton', 'marahon']),
    V('u7-spo-106', 1, T, 'Le', 'c…cliste', 'cycliste', 'monte la côte en souriant.', 'Le son « i » s\'écrit ici y : un cycliste. Pense à « cyclisme » ou « bicyclette », même famille.', ['cicliste', 'cuicliste', 'ceicliste']),
    V('u7-spo-107', 1, T, 'Au golf, la balle se cache dans les', '…erbes', 'herbes', 'hautes.', 'Le h du début ne se prononce pas : une herbe, l\'herbe. Pense à « herbier », toujours avec un h.', ['erbes', 'yerbes', 'hyerbes']),
    V('u7-spo-108', 1, T, 'Pour muscler ses bras, Max soulève un petit', '…altère', 'haltère', 'léger.', 'Ce mot commence par un h qu\'on n\'entend pas : un haltère. On dit aussi « haltérophilie », avec un h.', ['altère', 'altèrre', 'haltèrre']),
    V('u7-spo-109', 1, T, 'Avant le match, les joueurs', '…issent', 'hissent', 'le drapeau du club.', 'Ce verbe commence par un h aspiré, qui ne s\'entend pas mais empêche la liaison : ils hissent.', ['issent', 'yssent', 'hyssent']),
    V('u7-spo-110', 1, T, 'Le', 'tria…lon', 'triathlon', 'mêle natation, vélo et course à pied.', 'Le son « t » s\'écrit th, comme dans athlète : triathlon. Pense à « athlète », le même mot grec.', ['triatlon', 'triattlon', 'triahlon']),

    // Palier 2 : saisie, cas simples
    V('u7-spo-201', 2, T, 'Le mercredi, ma sœur fait de la', 'g…mnastique', 'gymnastique', 'au club.', 'Le son « i » s\'écrit ici y : la gymnastique. Pense à « gymnase » ou « gymnaste », même famille.'),
    V('u7-spo-202', 2, T, 'Le sprinteur a une allure très', 'a…létique', 'athlétique', 'sur la piste.', 'Le son « t » s\'écrit th : athlétique. Pense à « athlète », le mot de la même famille.'),
    V('u7-spo-203', 2, T, 'Ce grand', '…ippodrome', 'hippodrome', 'accueille une course de chevaux.', 'Le h du début ne se prononce pas : un hippodrome. Hippo veut dire « cheval » en grec.'),
    V('u7-spo-204', 2, T, 'Le match de handball dure une', '…eure', 'heure', '.', 'Le h du début ne se prononce pas : une heure, l\'heure. C\'est un mot à mémoriser.'),
    V('u7-spo-205', 2, T, 'Le sport entretient notre forme', '…ysique', 'physique', '.', 'Le son « f » s\'écrit ph : physique. Pense à « physiquement », le mot de la même famille.'),
    V('u7-spo-206', 2, T, 'Pendant la sortie en kayak, nous voyons un', 'dau…in', 'dauphin', 'joueur.', 'Le son « f » s\'écrit ph : un dauphin. C\'est un mot à mémoriser, avec son ph au milieu.'),
    V('u7-spo-207', 2, T, 'Les patineuses répètent leur', '…orégraphie', 'chorégraphie', 'sur la glace.', 'Dans ce mot savant, ch se prononce « k » : une chorégraphie, comme une chorale.'),
    V('u7-spo-208', 2, T, 'Ce jeune basketteur est très', '…abile', 'habile', 'avec le ballon.', 'Le h du début ne se prononce pas : habile. Pense à « habileté », le mot de la même famille.'),
    V('u7-spo-209', 2, T, 'Les acrobates forment une', 'p…ramide', 'pyramide', 'humaine.', 'Le son « i » s\'écrit ici y : une pyramide. C\'est un mot savant à retenir.'),
    V('u7-spo-210', 2, T, 'Au judo, Sacha apprend une nouvelle', 'te…nique', 'technique', '.', 'Dans ce mot savant, ch se prononce « k » : une technique. Pense à « technicien », même famille.'),

    // Palier 3 : saisie, mots plus longs
    V('u7-spo-301', 3, T, 'Le vainqueur du Tour de France fait une arrivée en', 'triom…e', 'triomphe', '.', 'Le son « f » s\'écrit ph : un triomphe. Pense à « triompher » ou « triomphal », même famille.'),
    V('u7-spo-302', 3, T, 'Avant la finale, les joueurs chantent un', '…mne', 'hymne', 'joyeux.', 'Ce mot savant commence par hy, avec un h muet et un y qui fait « i » : un hymne. À retenir.'),
    V('u7-spo-303', 3, T, 'Notre entraîneur a une bonne', 'mé…ode', 'méthode', 'pour apprendre à nager.', 'Le son « t » s\'écrit th : une méthode. Pense à « méthodique », le mot de la même famille.'),
    V('u7-spo-304', 3, T, 'Pendant l\'effort, le coureur pense à sa bonne', '…dratation', 'hydratation', '.', 'Ce mot savant commence par hy : hydratation. Hydro veut dire « eau » en grec, comme dans hydravion.'),
    V('u7-spo-305', 3, T, 'La coureuse saute la', '…aie', 'haie', 'sans la toucher.', 'Ce mot commence par un h aspiré : on dit « la haie » et « les haies » sans liaison. Le h est à retenir.'),
    V('u7-spo-306', 3, T, 'Après sa blessure au genou, le joueur suit des séances chez le', 'kinési…érapeute', 'kinésithérapeute', '.', 'Le son « t » s\'écrit th : thérapeute vient du grec et veut dire « celui qui soigne ». On dit souvent « le kiné ».'),
    V('u7-spo-307', 3, T, 'Arrivés au sommet, les alpinistes, épuisés, sont gagnés par l\'', 'eu…orie', 'euphorie', '.', 'Le son « f » s\'écrit ph : l\'euphorie, une joie très forte. C\'est un mot savant venu du grec, comme photo.'),
    V('u7-spo-308', 3, T, 'À la piscine, on sent l\'odeur du', '…lore', 'chlore', 'dans l\'eau.', 'Dans ce mot savant, ch se prononce « k » : le chlore, comme une chorale. À retenir.'),
    V('u7-spo-309', 3, T, 'Dans les tribunes, les supporters applaudissent avec', 'en…ousiasme', 'enthousiasme', '.', 'Le son « t » s\'écrit th : l\'enthousiasme. Pense à « enthousiaste », le mot de la même famille.'),
    V('u7-spo-310', 3, T, 'Le public chante pour les championnes en leur', '…onneur', 'honneur', '.', 'Le h du début ne se prononce pas : en leur honneur. Pense à « honorer », toujours avec un h.'),

    // Palier 4 : pièges, mots savants moins fréquents
    V('u7-spo-401', 4, T, 'Ce jeune nageur est un vrai', '…énomène', 'phénomène', 'dans le bassin.', 'Le son « f » s\'écrit ph : un phénomène. C\'est un mot savant venu du grec, à retenir.'),
    V('u7-spo-402', 4, T, 'Le capitaine de notre équipe est très', 'sympa…ique', 'sympathique', '.', 'Le son « t » s\'écrit th : sympathique. Pense à « sympathie », le mot de la même famille.'),
    V('u7-spo-403', 4, T, 'Un', 'or…estre', 'orchestre', 'joue avant le début du match.', 'Dans ce mot savant, ch se prononce « k » : un orchestre. Ce n\'est pas le ch de chocolat.'),
    V('u7-spo-404', 4, T, 'Les supporters applaudissent les', '…éros', 'héros', 'du match.', 'Le h aspiré ne s\'entend pas, mais il empêche la liaison : on dit « les / héros ». Le h est à retenir.'),
    V('u7-spo-405', 4, T, 'Grâce à son traitement, Lou court le cross sans crise d\'', 'as…me', 'asthme', '.', 'Piège : on prononce « asme », mais on écrit asthme, avec un th muet. Asthmatique garde aussi ce th.'),
    V('u7-spo-406', 4, T, 'Malgré un gros', 'r…ume', 'rhume', ', la coureuse termine l\'épreuve en souriant.', 'Piège : le h se cache après le r, sans s\'entendre : un rhume, comme rhinocéros. Enrhumé garde ce h.'),
    V('u7-spo-407', 4, T, 'Sous un soleil de plomb, le coureur qui ne boit pas risque la', 'dés…dratation', 'déshydratation', '.', 'Piège : dés- s\'ajoute devant hydrater, et le mot garde son h et son y : déshydratation. Hydro veut dire « eau ».'),
    V('u7-spo-408', 4, T, 'Dans la montagne, un', 'é…o', 'écho', 'répète les cris joyeux des skieurs.', 'Dans ce mot savant, ch se prononce « k » : un écho. C\'est un mot venu du grec, à mémoriser.'),
    V('u7-spo-409', 4, T, 'La flamme est un', 's…mbole', 'symbole', 'des Jeux olympiques.', 'Le son « i » s\'écrit ici y : un symbole. Pense à « symbolique », le mot de la même famille.'),
    V('u7-spo-410', 4, T, 'Notre meneuse de jeu est rapide et', 'd…namique', 'dynamique', '.', 'Le son « i » s\'écrit ici y : dynamique. Il vient d\'un mot grec qui veut dire « force », comme dynamite.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion, -ssion, -sion
    N('u8-spo-101', 1, T, 'Le mardi soir, Léna va à la', 'nata…ion', 'natation', 'avec sa sœur.', '-tion est la fin la plus fréquente : la natation, comme la récréation. Le t s\'y prononce « s ».', ['natassion', 'natasion', 'natacion']),
    N('u8-spo-102', 1, T, 'La victoire donne une grande', 'émo…ion', 'émotion', 'à toute l\'équipe.', '-tion est la fin la plus fréquente : une émotion. Le t s\'y prononce « s ». Pense à « émotif », avec un t.', ['émossion', 'émosion', 'émocion']),
    N('u8-spo-103', 1, T, 'Avant le match, le coach donne une', 'explica…ion', 'explication', 'très claire.', '-tion est la fin la plus fréquente : une explication. Le son « assion » s\'écrit presque toujours -ation, avec un t.', ['explicassion', 'explicasion', 'explicacion']),
    N('u8-spo-104', 1, T, 'Le tir à l\'arc est la grande', 'pa…ion', 'passion', 'de Robin des Bois.', 'Passion fait partie des noms très courants en -ssion, avec impression et discussion : il faut le retenir.', ['pation', 'pasion', 'pacion']),
    N('u8-spo-105', 1, T, 'Sans hésiter, l\'arbitre prend la bonne', 'déci…ion', 'décision', '.', 'On entend « zion » : c\'est -sion avec un seul s, comme une décision. Pense au verbe « décider ».', ['décission', 'décition', 'décicion']),
    N('u8-spo-106', 1, T, 'Le gardien se place en bonne', 'posi…ion', 'position', 'devant le but.', '-tion est la fin la plus fréquente : la position. Le t s\'y prononce « s ». Pense à « positif ».', ['posission', 'posision', 'posicion']),
    N('u8-spo-107', 1, T, 'Les athlètes finissent leur', 'prépara…ion', 'préparation', 'avant la course.', 'Cherche le verbe : préparer donne préparation. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.', ['préparassion', 'préparasion', 'préparacion']),
    N('u8-spo-108', 1, T, 'Cet hiver, nous skions dans une petite', 'sta…ion', 'station', 'de montagne.', '-tion est la fin la plus fréquente : une station. Pense à « stationner », avec le même t.', ['stassion', 'stasion', 'stacion']),
    N('u8-spo-109', 1, T, 'Papi regarde le match de rugby à la', 'télévi…ion', 'télévision', '.', 'On entend « zion » : c\'est -sion avec un seul s, comme la télévision. Pense à « téléviser ».', ['télévission', 'télévition', 'télévicion']),
    N('u8-spo-110', 1, T, 'À la radio, j\'écoute une', 'émi…ion', 'émission', 'sur le football.', 'Avec les verbes en -mettre, c\'est -ssion : émettre donne émission, comme permettre donne permission.', ['émition', 'émision', 'émicion']),

    // Palier 2 : saisie, le verbe de la famille aide
    N('u8-spo-201', 2, T, 'Mila fait partie de la', 'sélec…ion', 'sélection', 'de football de sa ville.', 'Pense au mot « sélectif » : il contient un t. On écrit donc la sélection, avec -tion.'),
    N('u8-spo-202', 2, T, 'Le coureur part dans la bonne', 'direc…ion', 'direction', '.', 'Pense au mot « directeur » : il contient un t. On écrit donc la direction, avec -tion.'),
    N('u8-spo-203', 2, T, 'Dimanche, notre club organise une', 'excur…ion', 'excursion', 'à vélo.', 'Après le r, on trouve aussi -sion : une excursion, comme une version. C\'est un mot à retenir.'),
    N('u8-spo-204', 2, T, 'L\'entraîneur nous donne la', 'permi…ion', 'permission', 'de jouer encore.', 'Avec les verbes en -mettre, c\'est -ssion : permettre donne la permission.'),
    N('u8-spo-205', 2, T, 'Avant la finale, notre équipe déborde de', 'motiva…ion', 'motivation', '.', 'Cherche le verbe : motiver donne motivation. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.'),
    N('u8-spo-206', 2, T, 'À la', 'récréa…ion', 'récréation', ', nous jouons au ballon.', '-tion est la fin la plus fréquente : la récréation. Le t s\'y prononce « s ».'),
    N('u8-spo-207', 2, T, 'L\'archère tire avec une grande', 'préci…ion', 'précision', '.', 'On entend « zion » : c\'est -sion avec un seul s. Pense à « précis » : pas de t dans la famille.'),
    N('u8-spo-208', 2, T, 'Le nageur garde une', 'respira…ion', 'respiration', 'calme et régulière.', 'Cherche le verbe : respirer donne respiration. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.'),
    N('u8-spo-209', 2, T, 'La gymnaste réussit la', 'récep…ion', 'réception', 'de son saut.', '-tion est la fin la plus fréquente : la réception. Pense à « réceptif », avec un t.'),
    N('u8-spo-210', 2, T, 'Le professeur de judo note la', 'progre…ion', 'progression', 'de chaque élève.', 'Pense à « progresser » : on y entend « s » avec deux s. On écrit donc la progression, avec -ssion.'),

    // Palier 3 : saisie, mots plus longs
    N('u8-spo-301', 3, T, 'Avant de tirer, la joueuse se met en pleine', 'concentra…ion', 'concentration', '.', 'Cherche le verbe : concentrer donne concentration. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.'),
    N('u8-spo-302', 3, T, 'Les judokas font une', 'démonstra…ion', 'démonstration', 'devant les parents.', 'Le son « assion » s\'écrit presque toujours -ation : une démonstration. Pense à « démonstratif », avec un t.'),
    N('u8-spo-303', 3, T, 'Après le match, une joyeuse', 'discu…ion', 'discussion', 'commence entre les joueurs.', 'Discussion fait partie des noms très courants en -ssion, avec passion et impression : il faut le retenir.'),
    N('u8-spo-304', 3, T, 'Notre attaquant ne rate pas cette belle', 'occa…ion', 'occasion', 'de but.', 'On entend « zion » : c\'est -sion avec un seul s, comme une décision. Occasion est un mot à retenir.'),
    N('u8-spo-305', 3, T, 'Notre club de football joue en première', 'divi…ion', 'division', '.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « diviser », avec un seul s.'),
    N('u8-spo-306', 3, T, 'Après la victoire, la ville prépare une grande', 'célébra…ion', 'célébration', '.', 'Cherche le verbe : célébrer donne célébration. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.'),
    N('u8-spo-307', 3, T, 'Le saut de la patineuse fait une forte', 'impre…ion', 'impression', 'sur le public.', 'Impression fait partie des noms très courants en -ssion, avec passion et discussion : il faut le retenir.'),
    N('u8-spo-308', 3, T, 'Au rugby, Jules réussit la', 'conver…ion', 'conversion', 'de l\'essai.', 'Après le r, on trouve aussi -sion : une conversion, comme une version. C\'est un mot à retenir.'),
    N('u8-spo-309', 3, T, 'Notre équipe monte en ligue supérieure : c\'est la', 'promo…ion', 'promotion', '!', '-tion est la fin la plus fréquente : la promotion. Le t s\'y prononce « s ».'),
    N('u8-spo-310', 3, T, 'Avant le plongeon, le nageur prend une grande', 'inspira…ion', 'inspiration', '.', 'Cherche le verbe : inspirer donne inspiration. Le son « assion » s\'écrit presque toujours -ation, sauf dans passion et compassion.'),

    // Palier 4 : pièges, la fin entendue ne suffit pas
    N('u8-spo-401', 4, T, 'Le gardien fait très', 'atten…ion', 'attention', 'au ballon.', 'Après le n, on pourrait hésiter. Pense à « attentif » : il contient un t, donc on écrit attention.'),
    N('u8-spo-402', 4, T, 'Au football, notre équipe garde la', 'posse…ion', 'possession', 'du ballon.', 'Pense au verbe « posséder » : on y entend « s » avec deux s. On écrit donc la possession, avec -ssion.'),
    N('u8-spo-403', 4, T, 'Le gymnaste fait une', 'exten…ion', 'extension', 'des bras vers le ciel.', 'Après le n, on trouve ici -sion : pense à « extensible », sans t. On écrit donc extension.'),
    N('u8-spo-404', 4, T, 'Avant de sauter, la gymnaste fait une lente', 'fle…ion', 'flexion', 'des genoux.', 'Piège : on entend « ksion », et ce son s\'écrit avec un x : une flexion, comme une réflexion. Pense à « flexible ».'),
    N('u8-spo-405', 4, T, 'En 2024, le breaking a fait une', 'appari…ion', 'apparition', 'remarquée aux Jeux olympiques de Paris.', 'Piège : le verbe « apparaître » ne donne pas d\'indice sûr, mais on écrit bien une apparition, avec -tion, la fin la plus fréquente.'),
    N('u8-spo-406', 4, T, 'Pour la', 'conclu…ion', 'conclusion', 'du tournoi, tous les enfants reçoivent une médaille.', 'On entend « zion » : c\'est -sion avec un seul s, comme une décision. C\'est un mot à retenir.'),
    N('u8-spo-407', 4, T, 'Après des heures d\'effort, la cordée réussit l\'', 'ascen…ion', 'ascension', 'du mont Blanc.', 'Piège : après le n, on entend « sion » avec un son « s », et on écrit -sion : l\'ascension. Le sc du début est à retenir aussi.'),
    N('u8-spo-408', 4, T, 'Au relais, la', 'transmi…ion', 'transmission', 'du témoin est parfaite.', 'Avec les verbes en -mettre, c\'est -ssion : transmettre donne transmission, comme permettre donne permission.'),
    N('u8-spo-409', 4, T, 'Sur la poutre, la gymnaste enchaîne une', 'succe…ion', 'succession', 'de sauts parfaits.', 'Piège : on entend « sion », mais pense à « successeur » : on y entend « s » avec deux s. On écrit donc la succession, avec -ssion.'),
    N('u8-spo-410', 4, T, 'Ma tante a fait du ski sa', 'profe…ion', 'profession', '.', 'Pense à « professeur » : on y entend « s » avec deux s. On écrit donc la profession, avec -ssion.')
  ]);
})();
