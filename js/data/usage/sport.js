/** Thème sport : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'sport';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, le féminin ou un mot de la famille réveille la lettre muette
    M('u1-spo-101', 1, T, 'Le football est mon', 'spor…', 'sport', 'préféré.', 'Pense à « sportif » : on y entend le t. Le mot « sport » finit donc par un t muet.', ['spors', 'spord', 'spor']),
    M('u1-spo-102', 1, T, 'Le capitaine de l\'équipe est toujours', 'sourian…', 'souriant', 'avant le match.', 'Au féminin, on dit « souriante » : le t s\'entend. Le mot « souriant » garde donc un t muet à la fin.', ['sourians', 'souriand', 'sourian']),
    M('u1-spo-103', 1, T, 'Pour s\'échauffer, le nageur commence par un crawl très', 'len…', 'lent', '.', 'Au féminin, on dit « lente » : on y entend le t. Le mot « lent » finit donc par un t muet.', ['lend', 'lens', 'len']),
    M('u1-spo-104', 1, T, 'Pour une balade à vélo, ce chemin bien', 'pla…', 'plat', 'est parfait.', 'Au féminin, on dit « plate » : le t s\'entend. Le mot « plat » garde donc un t muet à la fin.', ['plas', 'plad', 'pla']),
    M('u1-spo-105', 1, T, 'Phileas Fogg est', 'prê…', 'prêt', 'pour sa course autour du monde.', 'Au féminin, on dit « prête » : on entend le t. Le mot « prêt » finit donc par un t muet.', ['prês', 'prêd', 'prê']),
    M('u1-spo-106', 1, T, 'Le skieur descend la piste du slalom', 'géan…', 'géant', 'avec élégance.', 'Au féminin, on dit « géante » : le t s\'entend. Le mot « géant » garde donc un t muet à la fin.', ['géans', 'géand', 'géan']),
    M('u1-spo-107', 1, T, 'Ce joueur de basket est un', 'excellen…', 'excellent', 'passeur.', 'Au féminin, on dit « excellente » : on y entend le t. Le mot « excellent » finit donc par un t muet.', ['excellens', 'excellend', 'excellen']),
    M('u1-spo-108', 1, T, 'Sur le podium, le nageur reçoit un trophée', 'brillan…', 'brillant', '.', 'Au féminin, on dit « brillante » : le t s\'entend. Le mot « brillant » garde donc un t muet à la fin.', ['brillans', 'brilland', 'brillan']),
    M('u1-spo-109', 1, T, 'Pour le ski, Léo enfile un pull très', 'épai…', 'épais', 'et bien chaud.', 'Au féminin, on dit « épaisse » : on entend le s. Le mot « épais » finit donc par un s muet.', ['épait', 'épaix', 'épai']),
    M('u1-spo-110', 1, T, 'Ce grimpeur est très', 'for…', 'fort', 'et très agile sur le mur.', 'Au féminin, on dit « forte » : le t s\'entend. Le mot « fort » garde donc un t muet à la fin.', ['fors', 'ford', 'for']),

    // Palier 2 : saisie, mots de la famille faciles à trouver
    M('u1-spo-201', 2, T, 'Les cyclistes grimpent jusqu\'au sommet du', 'mon…', 'mont', 'en pédalant fort.', 'Pense à « montagne » ou au verbe « monter » : on y entend le t. Le mot « mont » finit par un t muet.'),
    M('u1-spo-202', 2, T, 'Au judo, les deux élèves se saluent avant le', 'comba…', 'combat', '.', 'Pense au verbe « combattre » : on y entend le t. Le mot « combat » finit donc par un t muet.'),
    M('u1-spo-203', 2, T, 'Au football, notre équipe attaque vers le', 'cam…', 'camp', 'adverse.', 'Pense au verbe « camper » : on y entend le p. Le mot « camp » finit donc par un p muet.'),
    M('u1-spo-204', 2, T, 'La gymnaste réussit le grand', 'écar…', 'écart', 'sous les applaudissements.', 'Pense au verbe « écarter » : on y entend le t. Le mot « écart » finit donc par un t muet.'),
    M('u1-spo-205', 2, T, 'Au judo, on commence toujours par un', 'salu…', 'salut', 'respectueux.', 'Pense à « salutation » : on y entend le t. Le mot « salut » finit donc par un t muet.'),
    M('u1-spo-206', 2, T, 'Le coureur', 'gagnan…', 'gagnant', 'sourit sur la ligne d\'arrivée.', 'Au féminin, on dit « gagnante » : le t s\'entend. Le mot « gagnant » garde donc un t muet à la fin.'),
    M('u1-spo-207', 2, T, 'Le sprinteur court tout', 'droi…', 'droit', 'dans son couloir.', 'Au féminin, on dit « droite » : on y entend le t. Le mot « droit » finit donc par un t muet.'),
    M('u1-spo-208', 2, T, 'Le basketteur dribble en gardant le ballon très', 'ba…', 'bas', '.', 'Au féminin, on dit « basse » : le s s\'entend. Le mot « bas » garde donc un s muet à la fin.'),
    M('u1-spo-209', 2, T, 'Notre gardien de but est très', 'adroi…', 'adroit', 'avec ses mains.', 'Au féminin, on dit « adroite » : on entend le t. Le mot « adroit » finit donc par un t muet.'),
    M('u1-spo-210', 2, T, 'Chaque', 'concurren…', 'concurrent', 'du triathlon porte un bonnet de bain.', 'Au féminin, on dit « concurrente » : le t s\'entend. Le mot « concurrent » finit donc par un t muet.'),

    // Palier 3 : saisie, la famille est un peu moins évidente
    M('u1-spo-301', 3, T, 'Le footballeur tire un coup', 'fran…', 'franc', 'juste devant la surface.', 'Au féminin, on dit « franche » : le c devient « ch » et s\'entend. Le mot « franc » garde un c muet.'),
    M('u1-spo-302', 3, T, 'Cette jeune nageuse a un grand', 'talen…', 'talent', 'pour la brasse.', 'Pense à « talentueux » : on y entend le t. Le mot « talent » finit donc par un t muet.'),
    M('u1-spo-303', 3, T, 'Malgré son', 'retar…', 'retard', ', le cycliste rattrape le peloton.', 'Pense au verbe « retarder » : on y entend le d. Le mot « retard » finit donc par un d muet, pas par un t.'),
    M('u1-spo-304', 3, T, 'La skieuse porte un bandeau sur le', 'fron…', 'front', 'pour garder ses oreilles au chaud.', 'Pense à « frontal », comme une lampe frontale : on y entend le t. « Front » finit par un t muet.'),
    M('u1-spo-305', 3, T, 'Après une heure de nage, le nageur arrive au', 'bou…', 'bout', 'de son entraînement.', 'Pense au verbe « aboutir » : on y entend le t. Le mot « bout » finit donc par un t muet.'),
    M('u1-spo-306', 3, T, 'Le public est', 'surpri…', 'surpris', 'par le saut du jeune champion.', 'Au féminin, on dit « surprise » : on entend le s, qui chante « z ». « Surpris » garde un s muet.'),
    M('u1-spo-307', 3, T, 'Après une belle remontée, la cycliste termine au premier', 'ran…', 'rang', '.', 'Pense à « ranger » et à « rangée » : on y entend le g. Le mot « rang » finit donc par un g muet, pas par un t.'),
    M('u1-spo-308', 3, T, 'Le marathonien est un coureur de', 'fon…', 'fond', 'très endurant.', 'Pense à « profond » et à « profondeur » : on y entend le d. Le mot « fond » finit donc par un d muet.'),
    M('u1-spo-309', 3, T, 'L\'arbitre donne un petit coup de', 'siffle…', 'sifflet', 'pour lancer le match.', 'Pense à « siffloter », où l\'on entend un t. Le mot « sifflet », lui, finit par un t muet.'),
    M('u1-spo-310', 3, T, 'Au basket, le ballon fait un grand', 'rebon…', 'rebond', 'sur le panneau.', 'Pense au verbe « rebondir » : on y entend le d. Le mot « rebond » finit donc par un d muet, pas un t.'),

    // Palier 4 : pièges (judo, numéro, sirop, et des lettres muettes autres que t)
    M('u1-spo-401', 4, T, 'Le mercredi, mon cousin va au cours de', 'jud…', 'judo', 'avec ses amis.', 'Piège ! On dit « judoka », avec un k, mais « judo » n\'a pas de lettre muette à la fin. À mémoriser !'),
    M('u1-spo-402', 4, T, 'Sur son dossard, le coureur porte le', 'numér…', 'numéro', 'douze.', 'Piège ! On dit « numéroter », avec un t, mais « numéro » n\'a pas de lettre muette à la fin. À mémoriser !'),
    M('u1-spo-403', 4, T, 'Au judo, les élèves tombent sur un', 'tapi…', 'tapis', 'très moelleux.', 'Piège ! Pense à « tapisser » : on y entend le s. Le mot « tapis » finit donc par un s muet, pas un t.'),
    M('u1-spo-404', 4, T, 'Au vestiaire, Zoé ferme son casier avec un', 'cadena…', 'cadenas', 'à code.', 'Piège ! Pense au verbe « cadenasser » : on y entend le s. « Cadenas » finit donc par un s muet, pas un t.'),
    M('u1-spo-405', 4, T, 'Depuis la rentrée, la jeune nageuse fait de grands', 'progrè…', 'progrès', '.', 'Piège ! Pense au verbe « progresser » : on y entend le s. « Progrès » finit donc par un s muet, pas un t.'),
    M('u1-spo-406', 4, T, 'Après le match, les joueurs boivent un verre de', 'siro…', 'sirop', 'bien frais.', 'Piège ! « Siroter » a un t, mais « sirop » finit par un p muet. C\'est un mot à mémoriser.'),
    M('u1-spo-407', 4, T, 'Le nageur tend les', 'bra…', 'bras', 'devant lui pour glisser dans l\'eau.', 'Piège ! Pense à « brassard » : on y entend le s. Même pour un seul bras, le mot finit par un s muet.'),
    M('u1-spo-408', 4, T, 'Au concours de tir à l\'arc, Robin des Bois est le grand', 'favor…', 'favori', 'de tous les archers.', 'Piège ! Au féminin, on dit « favorite », mais le masculin « favori » n\'a pas de t muet. À mémoriser !'),
    M('u1-spo-409', 4, T, 'Le skieur serre son bâton dans son', 'poin…', 'poing', '.', 'Piège ! Pense à « poignet » et à « poignée » : on y voit le g. « Poing » finit donc par un g muet.'),
    M('u1-spo-410', 4, T, 'La cavalière lance son cheval au', 'galo…', 'galop', 'dans la grande prairie.', 'Piège ! Pense au verbe « galoper » : on y entend le p. « Galop » finit donc par un p muet, pas un t.')
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, ef-, of- et les finales -elle, -ette, -onne
    D('u2-spo-101', 1, T, 'À l\'école, nous allons', 'a…rendre', 'apprendre', 'à nager cette année.', 'Au début du mot, ap- double souvent le p : apprendre, comme apporter et applaudir.', ['aprendre', 'apprandre', 'aprandre']),
    D('u2-spo-102', 1, T, 'Dans la descente, le cycliste n\'ose pas trop', 'a…élérer', 'accélérer', '.', 'Au début du mot, ac- double souvent le c : accélérer, comme accrocher et accompagner.', ['acélérer', 'asélérer', 'accélérrer']),
    D('u2-spo-103', 1, T, 'Pour son anniversaire, je vais', 'o…rir', 'offrir', 'un ballon de basket à mon cousin.', 'Au début du mot, of- double le f : offrir, comme office et officiel.', ['ofrir', 'ofrire', 'hofrir']),
    D('u2-spo-104', 1, T, 'La joueuse de badminton serre sa', 'raque…e', 'raquette', 'à deux mains.', 'La fin -ette double le t : raquette, comme chouette et cadette. On entend « è » devant les deux t.', ['raquete', 'raquète', 'racquette']),
    D('u2-spo-105', 1, T, 'Avant de pédaler, Léo règle la hauteur de sa', 'se…e', 'selle', '.', 'Le mot « selle » finit par -elle : on double le l, comme dans « belle » et « nouvelle ».', ['sèle', 'sele', 'celle']),
    D('u2-spo-106', 1, T, 'Au soleil, le golfeur porte une', 'casque…e', 'casquette', 'blanche.', 'La fin -ette double le t : casquette, comme lunette et chouette. On entend « è » devant les deux t.', ['casquete', 'casquète', 'casqette']),
    D('u2-spo-107', 1, T, 'La', 'champio…e', 'championne', 'de natation salue le public.', 'Pense au masculin « champion » : au féminin, on double le n, donc « championne », comme « bonne ».', ['champione', 'champiaune', 'champiaunne']),
    D('u2-spo-108', 1, T, 'Notre équipe a fait une très', 'bo…e', 'bonne', 'saison de handball.', 'Pense au masculin « bon » : au féminin, on double le n, donc « bonne », comme « championne ».', ['bone', 'baune', 'bonn']),
    D('u2-spo-109', 1, T, 'Au tennis de table, la balle tourne grâce à un', 'e…et', 'effet', 'étonnant.', 'Au début du mot, ef- double le f : effet, comme effort et effacer.', ['éfet', 'efet', 'éffet']),
    D('u2-spo-110', 1, T, 'Pour aller au stade, Lina roule sur sa', 'trottine…e', 'trottinette', 'bleue.', 'La fin -ette double le t : trottinette, comme raquette et chouette. On entend « è » devant les deux t.', ['trottinete', 'trottinète', 'trotinète']),

    // Palier 2 : saisie, les mêmes débuts et les mêmes finales
    D('u2-spo-201', 2, T, 'Le skieur va s\'', 'a…rocher', 'approcher', 'doucement du bord de la piste.', 'Au début du mot, ap- double souvent le p : approcher, comme apprendre et apporter.'),
    D('u2-spo-202', 2, T, 'Grâce à l\'entraînement, l\'équipe va', 'a…omplir', 'accomplir', 'un exploit.', 'Au début du mot, ac- double souvent le c : accomplir, comme accélérer et accrocher.'),
    D('u2-spo-203', 2, T, 'Le capitaine va', 'a…eler', 'appeler', 'tous les joueurs pour la photo.', 'Au début du mot, ap- double souvent le p : appeler, comme apprendre et approcher.'),
    D('u2-spo-204', 2, T, 'Le casque est un', 'a…essoire', 'accessoire', 'indispensable pour faire du vélo.', 'Au début du mot, ac- double souvent le c : accessoire, comme accélérer. Ici, les deux c se disent « ks ».'),
    D('u2-spo-205', 2, T, 'Avant le match, Tom enfile une', 'chausse…e', 'chaussette', 'à chaque pied.', 'La fin -ette double le t : chaussette, comme casquette et raquette. On entend « è » devant les deux t.'),
    D('u2-spo-206', 2, T, 'La', 'seme…e', 'semelle', 'de ma chaussure de course est souple.', 'Le mot « semelle » finit par -elle : on double le l, comme dans « selle » et « belle ».'),
    D('u2-spo-207', 2, T, 'Le dimanche, nous faisons le tour du lac à', 'bicycle…e', 'bicyclette', '.', 'La fin -ette double le t : bicyclette, comme trottinette. On entend « è » devant les deux t.'),
    D('u2-spo-208', 2, T, 'La gymnaste termine son passage par une', 'piroue…e', 'pirouette', 'parfaite.', 'La fin -ette double le t : pirouette, comme chouette et mouette. On entend « è » devant les deux t.'),
    D('u2-spo-209', 2, T, 'Au club, Hugo lance une', 'fléche…e', 'fléchette', 'au centre de la cible.', 'La fin -ette double le t : fléchette, la petite flèche. On entend « è » devant les deux t.'),
    D('u2-spo-210', 2, T, 'La mascotte du club est une petite chèvre très', 'migno…e', 'mignonne', '.', 'Pense au masculin « mignon » : au féminin, on double le n, donc « mignonne », comme « bonne ».'),

    // Palier 3 : saisie, mots plus longs
    D('u2-spo-301', 3, T, 'Les spectateurs savent', 'a…récier', 'apprécier', 'le beau jeu des deux équipes.', 'Au début du mot, ap- double souvent le p : apprécier, comme approcher et appeler.'),
    D('u2-spo-302', 3, T, 'Après la piscine, les enfants ont toujours un grand', 'a…étit', 'appétit', '.', 'Au début du mot, ap- double souvent le p : appétit, comme apprendre et apprécier.'),
    D('u2-spo-303', 3, T, 'L\'arbitre va', 'a…order', 'accorder', 'un penalty à notre équipe.', 'Au début du mot, ac- double souvent le c : accorder, comme accomplir et accélérer.'),
    D('u2-spo-304', 3, T, 'Au fil des tournois, la judoka va', 'a…umuler', 'accumuler', 'les médailles.', 'Au début du mot, ac- double souvent le c : accumuler, comme accorder et accompagner.'),
    D('u2-spo-305', 3, T, 'L\'', 'e…ectif', 'effectif', 'de notre club compte vingt joueurs.', 'Au début du mot, ef- double le f : effectif, comme effet et effort.'),
    D('u2-spo-306', 3, T, 'Le tir puissant du footballeur', 'e…leure', 'effleure', 'le poteau avant de sortir.', 'Au début du mot, ef- double le f : effleurer, comme effort et effacer. Le verbe le garde une fois conjugué.'),
    D('u2-spo-307', 3, T, 'Pour sortir de la piscine, le nageur monte à l\'', 'éche…e', 'échelle', '.', 'Le mot « échelle » finit par -elle : on double le l, comme dans « semelle » et « selle ».'),
    D('u2-spo-308', 3, T, 'Après le match, chaque joueur mange une', 'assie…e', 'assiette', 'de pâtes.', 'La fin -ette double le t : assiette, comme chaussette. On entend « è » devant les deux t.'),
    D('u2-spo-309', 3, T, 'Au loin, on voit la', 'silhoue…e', 'silhouette', 'du coureur qui arrive.', 'La fin -ette double le t : silhouette, comme pirouette. On entend « è » devant les deux t.'),
    D('u2-spo-310', 3, T, 'Notre équipe a gagné une victoire', 'ne…e', 'nette', '.', 'Pense au masculin « net » : au féminin, on double le t, donc « nette », comme « cadette ».'),

    // Palier 4 : pièges (exceptions de la carte, -ète, -ale, -one, honorer, sonore)
    D('u2-spo-401', 4, T, 'Le samedi matin, Inès joue à l\'', 'a…adémie', 'académie', 'de football.', 'Piège ! « Académie » est une exception : il ne prend qu\'un c, malgré son début en ac-.'),
    D('u2-spo-402', 4, T, 'Sous le chapiteau, l\'', 'a…robate', 'acrobate', 'fait trois sauts périlleux.', 'Piège ! « Acrobate » ne prend qu\'un c, malgré son début en ac-. Pense à « acrobatie », pareil.'),
    D('u2-spo-403', 4, T, 'Chaque', 'athlè…e', 'athlète', 's\'échauffe avant la course.', 'Piège ! Avec l\'accent grave sur le è, pas besoin de doubler : « athlète » n\'a qu\'un t.'),
    D('u2-spo-404', 4, T, 'Le cycliste appuie fort sur la', 'péda…e', 'pédale', 'pour démarrer.', 'Piège ! Ce n\'est pas la fin -elle : on entend « a » avant le l, et « pédale » n\'a qu\'un l.'),
    D('u2-spo-405', 4, T, 'Une cloche', 'so…ore', 'sonore', 'annonce le dernier tour de piste.', 'Piège ! On écrit « sonner » avec deux n, mais « sonore » n\'en prend qu\'un. À mémoriser !'),
    D('u2-spo-406', 4, T, 'Le club veut', 'ho…orer', 'honorer', 'sa meilleure nageuse avec un grand repas.', 'Piège ! On écrit « honneur » avec deux n, mais « honorer » n\'en prend qu\'un. À mémoriser !'),
    D('u2-spo-407', 4, T, 'Au rugby, il faut', 'a…latir', 'aplatir', 'le ballon derrière la ligne pour marquer un essai.', 'Piège ! « Aplatir », c\'est rendre plat. Il ne prend qu\'un p, malgré son début en ap-.'),
    D('u2-spo-408', 4, T, 'Au basket, les joueurs défendent en', 'zo…e', 'zone', '.', 'Piège ! Ce n\'est pas la fin -onne : « zone » ne prend qu\'un n, comme « téléphone ».'),
    D('u2-spo-409', 4, T, 'Après la course, un bon massage aide à', 'a…aiser', 'apaiser', 'les muscles.', 'Piège ! « Apaiser » est une exception : il ne prend qu\'un p, malgré son début en ap-.'),
    D('u2-spo-410', 4, T, 'Avant la finale, les joueuses chantent l\'hymne', 'natio…al', 'national', 'en se tenant par l\'épaule.', 'Piège ! On double le n dans « championne » et « traditionnel », mais « national » n\'en prend qu\'un, comme « nation ».')
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é en fin de syllabe, è devant un e muet, ê à mémoriser
    A('u3-spo-101', 1, T, 'Notre', '…quipe', 'équipe', 'de basket a gagné le tournoi.', 'Coupe en syllabes : é-qui-pe. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['èquipe', 'equipe', 'êquipe']),
    A('u3-spo-102', 1, T, 'La nageuse reçoit une', 'm…daille', 'médaille', 'd\'or sur le podium.', 'Coupe : mé-dail-le. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['mèdaille', 'medaille', 'mêdaille']),
    A('u3-spo-103', 1, T, 'Le dimanche, je fais du', 'v…lo', 'vélo', 'avec mon grand-père.', 'Coupe : vé-lo. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['vèlo', 'velo', 'vêlo']),
    A('u3-spo-104', 1, T, 'Chaque', 'él…ve', 'élève', 'de la classe choisit un sport.', 'Coupe : é-lè-ve. Devant la syllabe « ve » au e muet, on écrit è, comme dans « père ».', ['éléve', 'éleve', 'élêve']),
    A('u3-spo-105', 1, T, 'Cet', 'ét…', 'été', ', nous ferons du kayak sur le lac.', 'Coupe : é-té. Chaque e finit sa syllabe et se dit « é » : les deux prennent un accent aigu.', ['étè', 'éte', 'étê']),
    A('u3-spo-106', 1, T, 'Au football, Lucas marque un but de la', 't…te', 'tête', '.', 'C\'est un mot à mémoriser : le e de « tête » porte un petit chapeau, comme celui de « fête ».', ['tète', 'téte', 'tete']),
    A('u3-spo-107', 1, T, 'Le tireur lève son', '…pée', 'épée', 'pour saluer son adversaire.', 'Coupe : é-pée. Le premier e finit la syllabe et se dit « é » : il prend un accent aigu.', ['èpée', 'epée', 'êpée']),
    A('u3-spo-108', 1, T, 'Au tir à l\'arc, Maël vise la cible avec sa', 'fl…che', 'flèche', '.', 'Coupe : flè-che. Devant la syllabe « che » au e muet, on écrit è, comme dans « père ».', ['fléche', 'fleche', 'flêche']),
    A('u3-spo-109', 1, T, 'Lina finit', 'deuxi…me', 'deuxième', 'à la course de ski.', 'Coupe : deu-xiè-me. Devant la syllabe « me » au e muet, on écrit è, comme dans « père ».', ['deuxiéme', 'deuxieme', 'deuxiême']),
    A('u3-spo-110', 1, T, 'Pour courir, Paul enfile un', 'v…tement', 'vêtement', 'léger.', 'L\'accent circonflexe remplace un ancien s : on le retrouve dans « veste », de la même famille.', ['vètement', 'vétement', 'vetement']),

    // Palier 2 : saisie
    A('u3-spo-201', 2, T, 'La course cycliste compte une', '…tape', 'étape', 'dans la montagne chaque jour.', 'Coupe : é-ta-pe. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-spo-202', 2, T, 'La première', '…preuve', 'épreuve', 'du triathlon est la natation.', 'Coupe : é-preu-ve. Le premier e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-spo-203', 2, T, 'Grimper ce mur d\'escalade est un vrai', 'd…fi', 'défi', 'pour moi.', 'Coupe : dé-fi. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-spo-204', 2, T, 'Notre équipe de relais finit', 'troisi…me', 'troisième', 'et monte sur le podium.', 'Coupe : troi-siè-me. Devant la syllabe « me » au e muet, on écrit è, comme dans « deuxième ».'),
    A('u3-spo-205', 2, T, 'Le cheval saute la', 'barri…re', 'barrière', 'sans la toucher.', 'Coupe : bar-riè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « rivière ».'),
    A('u3-spo-206', 2, T, 'Après la balade, la cavalière ramène son poney à l\'', '…curie', 'écurie', '.', 'Coupe : é-cu-rie. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-spo-207', 2, T, 'Au stade, chaque supporteur agite son', '…charpe', 'écharpe', 'aux couleurs du club.', 'Coupe : é-char-pe. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-spo-208', 2, T, 'Au centre équestre, les poneys tournent dans le', 'man…ge', 'manège', '.', 'Coupe : ma-nè-ge. Devant la syllabe « ge » au e muet, on écrit è, comme dans « piège ».'),
    A('u3-spo-209', 2, T, 'L\'équipe du', 'coll…ge', 'collège', 'participe au cross de la ville.', 'Coupe : col-lè-ge. Devant la syllabe « ge » au e muet, on écrit è, comme dans « manège ».'),
    A('u3-spo-210', 2, T, 'Les skieurs s\'arrêtent sur la', 'cr…te', 'crête', 'enneigée pour admirer la vue.', 'C\'est un mot à mémoriser : le e de « crête » porte un petit chapeau, comme dans « tête ».'),

    // Palier 3 : saisie, mots plus longs ou à deux accents
    A('u3-spo-301', 3, T, 'Ce footballeur est', 'cél…bre', 'célèbre', 'dans le monde entier.', 'Coupe : cé-lè-bre. Devant la syllabe « bre » au e muet, on écrit è, comme dans « zèbre ».'),
    A('u3-spo-302', 3, T, 'La skieuse a eu une longue', 'carri…re', 'carrière', 'pleine de victoires.', 'Coupe : car-riè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « barrière ».'),
    A('u3-spo-303', 3, T, 'L\'entraîneur montre la bonne', 'mani…re', 'manière', 'de tenir le guidon.', 'Coupe : ma-niè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « lumière ».'),
    A('u3-spo-304', 3, T, 'Le jury admire la', 'lég…reté', 'légèreté', 'de la gymnaste sur la poutre.', 'Coupe : lé-gè-re-té. Devant la syllabe « re » au e muet, on écrit è ; les e qui finissent leur syllabe en « é » prennent un accent aigu.'),
    A('u3-spo-305', 3, T, 'Ce joueur est', 'honn…te', 'honnête', ': il reconnaît sa faute devant l\'arbitre.', 'C\'est un mot à mémoriser : « honnête » porte un accent circonflexe sur le e, comme « tête ».'),
    A('u3-spo-306', 3, T, 'Au premier', 'arr…t', 'arrêt', ', le cycliste remplit sa gourde.', 'L\'accent circonflexe remplace un ancien s : on le retrouve dans « arrestation », de la même famille.'),
    A('u3-spo-307', 3, T, 'Dans la dernière ligne droite, la coureuse', 'accél…re', 'accélère', 'encore.', 'Coupe : ac-cé-lè-re. Devant la syllabe « re » au e muet, on écrit è, alors que l\'infinitif « accélérer » garde é.'),
    A('u3-spo-308', 3, T, 'Pour bien manier la rapière, d\'Artagnan doit', 'rép…ter', 'répéter', 'souvent le même geste.', 'Coupe : ré-pé-ter. Chaque e qui finit sa syllabe et se dit « é » prend un accent aigu.'),
    A('u3-spo-309', 3, T, 'L\'arbitre est', 'sév…re', 'sévère', 'mais juste avec les deux équipes.', 'Coupe : sé-vè-re. Le premier e finit sa syllabe : é. Le second est devant la syllabe « re » au e muet : è.'),
    A('u3-spo-310', 3, T, 'Ce surfeur adore les sensations', 'extr…mes', 'extrêmes', '.', 'C\'est un mot à mémoriser : « extrême » porte un accent circonflexe sur le e, comme « honnête ».'),

    // Palier 4 : pièges, le e suivi d'une consonne dans sa syllabe n'a pas d'accent
    A('u3-spo-401', 4, T, 'Le mercredi, nous faisons de l\'', '…scalade', 'escalade', 'au gymnase.', 'Piège ! Coupe : es-ca-la-de. Le e est suivi du s dans sa syllabe : « escalade » s\'écrit sans accent.'),
    A('u3-spo-402', 4, T, 'Les joueurs entrent sur le', 't…rrain', 'terrain', 'en courant.', 'Piège ! Coupe : ter-rain. Le e est suivi du r dans sa syllabe : pas d\'accent, même si on entend « è ».'),
    A('u3-spo-403', 4, T, 'Au saut à la', 'p…rche', 'perche', ', l\'athlète s\'envole très haut.', 'Piège ! Coupe : per-che. Le e est suivi du r, prononcé dans la même syllabe : pas d\'accent.'),
    A('u3-spo-404', 4, T, 'Le samedi, Inès joue au', 't…nnis', 'tennis', 'avec sa cousine.', 'Piège ! Le e est suivi de deux n : pas besoin d\'accent. « Tennis » s\'écrit sans accent.'),
    A('u3-spo-405', 4, T, 'Notre gardienne de but a des', 'réfl…xes', 'réflexes', 'très rapides.', 'Piège ! Le premier e finit sa syllabe : é. Le second est suivi du x, qui compte pour deux lettres : pas d\'accent, même si on entend « è ».'),
    A('u3-spo-406', 4, T, 'Au rugby, notre ailier aplatit le ballon et marque un', '…ssai', 'essai', '.', 'Piège ! On entend « é », mais le e est suivi de deux s : es-sai. Devant une consonne double, pas d\'accent.'),
    A('u3-spo-407', 4, T, 'Le coach propose un', '…xercice', 'exercice', 'pour muscler les jambes.', 'Piège ! Le premier e est suivi du x, qui compte pour deux lettres : « exercice » s\'écrit sans accent.'),
    A('u3-spo-408', 4, T, 'En', 'hiv…r', 'hiver', ', toute la famille part faire du ski.', 'Piège ! Coupe : hi-ver. Le e est suivi du r, prononcé dans la même syllabe : pas d\'accent.'),
    A('u3-spo-409', 4, T, 'Au basket, Malik dribble entre ses jambes avec une grande', 'd…xtérité', 'dextérité', '.', 'Piège ! Coupe : dex-té-ri-té. Le premier e est suivi du x : pas d\'accent. Le deuxième finit sa syllabe : é.'),
    A('u3-spo-410', 4, T, 'Après la natation, Emma s\'essuie avec sa', 's…rviette', 'serviette', 'rayée.', 'Piège ! Coupe : ser-viet-te. Le premier e est suivi du r dans sa syllabe : pas d\'accent.')
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant m, b, p
    B('u4-spo-101', 1, T, 'Le', 'cha…pion', 'champion', 'de ski lève sa coupe.', 'Devant le p, on écrit m au lieu de n : un champion, comme une pompe.', ['chanpion', 'chempion', 'chapion']),
    B('u4-spo-102', 1, T, 'Ce matin, Léa porte ses nouveaux', 'cra…pons', 'crampons', 'pour le match de football.', 'Devant le p, on écrit m au lieu de n : des crampons, comme un champion.', ['cranpons', 'crenpons', 'crapons']),
    B('u4-spo-103', 1, T, 'Au gymnase, les enfants sautent sur le', 'tra…poline', 'trampoline', '.', 'Devant le p, on écrit m au lieu de n : un trampoline, comme une lampe.', ['tranpoline', 'trempoline', 'trapoline']),
    B('u4-spo-104', 1, T, 'Notre équipe espère', 're…porter', 'remporter', 'la coupe ce soir.', 'Devant le p, on écrit m au lieu de n : remporter, comme emporter.', ['renporter', 'reporter', 'ramporter']),
    B('u4-spo-105', 1, T, 'Avant la balade, Hugo gonfle ses pneus avec une', 'po…pe', 'pompe', '.', 'Devant le p, on écrit m au lieu de n : une pompe, comme une lampe.', ['ponpe', 'pomppe', 'pope']),
    B('u4-spo-106', 1, T, 'Dans le stade, l\'', 'a…biance', 'ambiance', 'est joyeuse.', 'Devant le b, on écrit m au lieu de n : l\'ambiance, comme une jambe.', ['anbiance', 'embiance', 'enbiance']),
    B('u4-spo-107', 1, T, 'Le coach fait un', 'co…pliment', 'compliment', 'à chaque joueur.', 'Devant le p, on écrit m au lieu de n : un compliment, comme compter.', ['conpliment', 'canpliment', 'connpliment']),
    B('u4-spo-108', 1, T, 'Le plongeur fait un saut', 'i…peccable', 'impeccable', 'devant les juges.', 'Devant le p, on écrit m au lieu de n : impeccable, comme impossible.', ['inpeccable', 'ainpeccable', 'inpecable']),
    B('u4-spo-109', 1, T, 'En', 'nove…bre', 'novembre', ', le club organise un grand cross.', 'Devant le b, on écrit m au lieu de n : novembre, comme décembre.', ['novenbre', 'novanbre', 'novambre']),
    B('u4-spo-110', 1, T, 'Après la course, les coureurs se reposent à l\'', 'o…bre', 'ombre', 'd\'un arbre.', 'Devant le b, on écrit m au lieu de n : l\'ombre, comme le nombre.', ['onbre', 'hombre', 'ommbre']),

    // Palier 2 : saisie
    B('u4-spo-201', 2, T, 'La', 'co…pétition', 'compétition', 'de natation commence à dix heures.', 'Devant le p, on écrit m au lieu de n : une compétition, comme un compliment.'),
    B('u4-spo-202', 2, T, 'Le sauteur prend son', 'i…pulsion', 'impulsion', 'sur une seule jambe.', 'Devant le p, on écrit m au lieu de n : une impulsion, comme impeccable.'),
    B('u4-spo-203', 2, T, 'La nageuse rebondit sur le', 'tre…plin', 'tremplin', 'avant de plonger.', 'Devant le p, on écrit m au lieu de n : un tremplin, comme un trampoline.'),
    B('u4-spo-204', 2, T, 'Notre gymnaste rêve de participer aux Jeux', 'oly…piques', 'olympiques', '.', 'Devant le p, on écrit m au lieu de n : olympique, comme une compétition.'),
    B('u4-spo-205', 2, T, 'Dans la neige, le skieur laisse une', 'e…preinte', 'empreinte', 'profonde.', 'Devant le p, on écrit m au lieu de n : une empreinte, comme emporter.'),
    B('u4-spo-206', 2, T, 'L\'entraîneur va', 'co…poser', 'composer', 'l\'équipe pour le prochain match.', 'Devant le p, on écrit m au lieu de n : composer, comme compter.'),
    B('u4-spo-207', 2, T, 'Le rameur garde le', 'te…po', 'tempo', 'pour que le bateau glisse vite.', 'Devant le p, on écrit m au lieu de n : le tempo, comme le temps.'),
    B('u4-spo-208', 2, T, 'Tu sais', 'co…bien', 'combien', 'de joueurs compte une équipe de basket ?', 'Devant le b, on écrit m au lieu de n : combien, comme un combat.'),
    B('u4-spo-209', 2, T, 'Le chemin de randonnée', 'se…ble', 'semble', 'facile au début.', 'Devant le b, on écrit m au lieu de n : il semble, comme ensemble.'),
    B('u4-spo-210', 2, T, 'Même après sa victoire, la nageuse reste', 'hu…ble', 'humble', '.', 'Devant le b, on écrit m au lieu de n : humble, comme une jambe.'),

    // Palier 3 : saisie, mots plus longs, et m devant m
    B('u4-spo-301', 3, T, 'Le saut de la skieuse est', 'i…pressionnant', 'impressionnant', '.', 'Devant le p, on écrit m au lieu de n : impressionnant, comme une impulsion.'),
    B('u4-spo-302', 3, T, 'Sous la pluie, le coureur porte une cape', 'i…perméable', 'imperméable', '.', 'Devant le p, on écrit m au lieu de n : imperméable, comme impeccable.'),
    B('u4-spo-303', 3, T, 'L\'arbitre répète la règle pour que tout le monde puisse la', 'co…prendre', 'comprendre', '.', 'Devant le p, on écrit m au lieu de n : comprendre, comme composer.'),
    B('u4-spo-304', 3, T, 'Pour', 'co…pléter', 'compléter', 'l\'équipe, il manque encore un gardien.', 'Devant le p, on écrit m au lieu de n : compléter, comme comprendre.'),
    B('u4-spo-305', 3, T, 'Au début de la seconde période, le', 're…plaçant', 'remplaçant', 'entre enfin sur le terrain.', 'Devant le p, on écrit m au lieu de n : remplaçant, de la famille de « remplacer » et de « place ».'),
    B('u4-spo-306', 3, T, 'Le joueur de rugby va', 'e…poigner', 'empoigner', 'le ballon à deux mains.', 'Devant le p, on écrit m au lieu de n : empoigner, comme empiler.'),
    B('u4-spo-307', 3, T, 'Au judo, Sami réussit à', 'i…obiliser', 'immobiliser', 'son partenaire au sol.', 'Devant le m, on écrit m au lieu de n : immobiliser, avec deux m, comme emmener.'),
    B('u4-spo-308', 3, T, 'Le grimpeur range bien sa corde pour ne pas l\'', 'e…êler', 'emmêler', '.', 'Devant le m, on écrit m au lieu de n : emmêler, avec deux m, comme emmener.'),
    B('u4-spo-309', 3, T, 'Le drapeau aux cinq anneaux est le', 'sy…bole', 'symbole', 'des Jeux.', 'Devant le b, on écrit m, même après un y : symbole, comme olympique.'),
    B('u4-spo-310', 3, T, 'Ce gardien est', 'a…bidextre', 'ambidextre', ': il lance aussi bien de la main gauche que de la droite.', 'Devant le b, on écrit m au lieu de n : ambidextre (ambi- veut dire « les deux »), comme l\'ambiance.'),

    // Palier 4 : pièges (n devant les autres lettres, et l'exception bonbon)
    B('u4-spo-401', 4, T, 'Après l\'entraînement, le coach offre un', 'bo…bon', 'bonbon', 'à chaque enfant.', 'Piège ! « Bonbon » est une exception : il garde son n devant le b. C\'est un mot à mémoriser.'),
    B('u4-spo-402', 4, T, 'La', 're…contre', 'rencontre', 'entre les deux équipes commence à midi.', 'Piège ! La lettre suivante est un c, pas m, b ou p : on écrit donc n, comme dans « encore ».'),
    B('u4-spo-403', 4, T, 'Cette saison, notre équipe de volley est', 'i…vincible', 'invincible', '.', 'Piège ! Devant le v, on écrit n, pas m : invincible. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-spo-404', 4, T, 'Le marathon demande beaucoup d\'', 'e…durance', 'endurance', '.', 'Piège ! Devant le d, on écrit n : endurance, comme « endormir ». Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-spo-405', 4, T, 'Le', 'plo…geon', 'plongeon', 'de Clara fait à peine une éclaboussure.', 'Piège ! Devant le g, on écrit n : un plongeon. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-spo-406', 4, T, 'Notre équipe a perdu la finale ;', 'néa…moins', 'néanmoins', ', elle a très bien joué.', 'Piège ! « Néanmoins » est une exception : il garde un n devant le m. C\'est un mot à mémoriser, comme « bonbon ».'),
    B('u4-spo-407', 4, T, 'Mon frère veut s\'', 'i…scrire', 'inscrire', 'au club de natation.', 'Piège ! Devant le s, on écrit n, pas m : inscrire. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-spo-408', 4, T, 'Dès le coup d\'envoi, notre équipe prend la', 'mai…mise', 'mainmise', 'sur le ballon.', 'Piège ! « Mainmise », c\'est la main qu\'on met sur quelque chose : main + mise. Le n de « main » reste devant le m.'),
    B('u4-spo-409', 4, T, 'Avant le match, chaque joueuse va', 'e…filer', 'enfiler', 'son maillot.', 'Piège ! Devant le f, on écrit n, pas m : enfiler. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-spo-410', 4, T, 'Pris à', 'contrete…ps', 'contretemps', ', le défenseur ne peut pas arrêter l\'attaquant.', 'Piège ! Dans « contretemps », on n\'entend pas le p, mais il est là : devant lui, on écrit m, comme dans « le temps ».')
  ]);
})();
