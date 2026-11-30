/** Thème océans : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'oceans';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, le féminin réveille la lettre muette
    M('u1-oce-101', 1, T, 'La fosse des Mariannes est l\'endroit le plus', 'profon…', 'profond', 'de l\'océan.', 'Au féminin, on dit « profonde » : on y entend le d. Le mot « profond » garde donc un d muet à la fin.', ['profont', 'profons', 'profon']),
    M('u1-oce-102', 1, T, 'Le soleil', 'chau…', 'chaud', 'brille sur la plage.', 'Au féminin, on dit « chaude » : le d s\'entend. Au masculin, « chaud » garde ce d muet à la fin.', ['chaut', 'chaux', 'chau']),
    M('u1-oce-103', 1, T, 'Un', 'gro…', 'gros', 'crabe se cache sous le rocher.', 'Au féminin, on dit « grosse » : on entend le s. Le mot « gros » finit donc par un s muet.', ['grot', 'grod', 'gro']),
    M('u1-oce-104', 1, T, 'Le scaphandre des plongeurs d\'autrefois était très', 'lour…', 'lourd', '.', 'Au féminin, on dit « lourde » : on y entend le d. Le mot « lourd » finit donc par un d muet.', ['lourt', 'lours', 'lour']),
    M('u1-oce-105', 1, T, 'Le phare du port est peint en', 'ver…', 'vert', 'et blanc.', 'Pense au féminin « verte » : le t s\'entend. Le mot « vert » finit donc par un t muet.', ['verd', 'vers', 'ver']),
    M('u1-oce-106', 1, T, 'La sole est un poisson', 'pla…', 'plat', 'qui se cache dans le sable.', 'Au féminin, on dit « plate » : on y entend le t. Le mot « plat » garde donc un t muet à la fin.', ['plas', 'plad', 'pla']),
    M('u1-oce-107', 1, T, 'Un vent', 'for…', 'fort', 'gonfle les voiles du bateau.', 'Au féminin, on dit « forte » : le t s\'entend. Au masculin, « fort » garde ce t muet à la fin.', ['ford', 'fors', 'for']),
    M('u1-oce-108', 1, T, 'Malo est très', 'conten…', 'content', 'de voir les dauphins sauter.', 'Au féminin, on dit « contente » : on entend le t. Le mot « content » finit donc par un t muet.', ['contend', 'contens', 'conten']),
    M('u1-oce-109', 1, T, 'La tortue marine avance d\'un pas', 'len…', 'lent', 'sur la plage.', 'Au féminin, on dit « lente » : le t s\'entend. Le mot « lent » finit donc par un t muet.', ['lend', 'lens', 'len']),
    M('u1-oce-110', 1, T, 'Les enfants bâtissent un château dans le sable', 'blon…', 'blond', '.', 'Au féminin, on dit « blonde » : on y entend le d. Le mot « blond » garde donc un d muet à la fin.', ['blont', 'blons', 'blon']),

    // Palier 2 : saisie, un verbe de la famille réveille la lettre muette
    M('u1-oce-201', 2, T, 'Le dauphin fait un', 'sau…', 'saut', 'hors de l\'eau.', 'Pense au verbe « sauter » : on y entend le t. Le mot « saut » finit donc par un t muet.'),
    M('u1-oce-202', 2, T, 'D\'un', 'bon…', 'bond', 'joyeux, le phoque plonge dans les vagues.', 'Pense au verbe « bondir » : on y entend le d. Le mot « bond » finit donc par un d muet.'),
    M('u1-oce-203', 2, T, 'Le', 'chan…', 'chant', 'des baleines s\'entend très loin sous l\'eau.', 'Pense au verbe « chanter » ou au « chanteur » : on y entend le t. Le mot « chant » finit donc par un t muet.'),
    M('u1-oce-204', 2, T, 'Les enfants ramassent des coquillages au', 'bor…', 'bord', 'de l\'eau.', 'Pense à « border » ou à « bordure » : on y entend le d. Le mot « bord » finit donc par un d muet.'),
    M('u1-oce-205', 2, T, 'Le petit bateau danse sur les', 'flo…s', 'flots', '.', 'Pense au verbe « flotter » : on y entend le t. « Un flot » prend un t muet, et « les flots » un s en plus.'),
    M('u1-oce-206', 2, T, 'Le phare lance un', 'écla…', 'éclat', 'de lumière toutes les cinq secondes.', 'Pense au verbe « éclater » : on y entend le t. Le mot « éclat » finit donc par un t muet.'),
    M('u1-oce-207', 2, T, 'Le', 'regar…', 'regard', 'du jeune phoque est doux et curieux.', 'Pense au verbe « regarder » : on y entend le d. Le mot « regard » finit donc par un d muet.'),
    M('u1-oce-208', 2, T, 'Le', 'dépar…', 'départ', 'du bateau pour l\'île est prévu à midi.', 'Pense au verbe « partir » : on y entend le t. Le mot « départ » finit donc par un t muet.'),
    M('u1-oce-209', 2, T, 'Après la plongée, Lina prend un peu de', 'repo…', 'repos', 'sur la plage.', 'Pense au verbe « reposer » : on y entend le s, qui se dit « z ». Le mot « repos » finit donc par un s muet.'),
    M('u1-oce-210', 2, T, 'Un', 'couran…', 'courant', 'marin chaud traverse l\'océan Atlantique.', 'Pense à « l\'eau courante » : au féminin, le t s\'entend. Le mot « courant » finit donc par un t muet.'),

    // Palier 3 : saisie, la famille est un peu moins évidente
    M('u1-oce-301', 3, T, 'Le soir, les bateaux de pêche rentrent au', 'por…', 'port', '.', 'Pense à « portuaire », qui parle du port : on y entend le t. Le mot « port » finit donc par un t muet.'),
    M('u1-oce-302', 3, T, 'La pieuvre a huit', 'bra…', 'bras', 'longs et souples.', 'Pense à la « brasse », la nage où l\'on tend les bras : on y entend le s. « Bras » finit par un s muet.'),
    M('u1-oce-303', 3, T, 'Un brouillard', 'épai…', 'épais', 'flotte sur la baie ce matin.', 'Au féminin, on dit « épaisse » : on y entend le s. Le mot « épais » finit donc par un s muet.'),
    M('u1-oce-304', 3, T, 'Le plongeur attache une ceinture de', 'plom…', 'plomb', 'autour de sa taille.', 'Pense au « plombier » ou au verbe « plomber » : on y entend le b. Le mot « plomb » finit par un b muet.'),
    M('u1-oce-305', 3, T, 'Un', 'mon…', 'mont', 'sous-marin s\'élève au fond de l\'océan.', 'Pense à « montagne » ou au verbe « monter » : on y entend le t. Le mot « mont » finit donc par un t muet.'),
    M('u1-oce-306', 3, T, 'Pendant un', 'instan…', 'instant', ', la baleine montre sa grande queue.', 'Pense à « instantané », ce qui se fait en un instant : on y entend le t. « Instant » finit par un t muet.'),
    M('u1-oce-307', 3, T, 'L\'', 'éléphan…', 'éléphant', 'de mer se repose sur la plage.', 'Pense au petit de l\'éléphant, « l\'éléphanteau » : on y entend le t. « Éléphant » finit par un t muet.'),
    M('u1-oce-308', 3, T, 'Le', 'marchan…', 'marchand', 'de glaces passe sur la plage à midi.', 'Pense à « marchande » ou à « marchandise » : on y entend le d. « Marchand » finit donc par un d muet.'),
    M('u1-oce-309', 3, T, 'Les marins lavent le', 'pon…', 'pont', 'du bateau avec un balai.', 'Pense au « ponton », où l\'on attache les bateaux : on y entend le t. Le mot « pont » finit par un t muet.'),
    M('u1-oce-310', 3, T, 'En nageant, le dauphin montre la nageoire de son', 'do…', 'dos', '.', 'Pense au « dossier » de la chaise, où l\'on pose son dos : on y entend le s. « Dos » finit par un s muet.'),

    // Palier 4 : pièges (abri, favori, paix) et mots à mémoriser
    M('u1-oce-401', 4, T, 'Le petit poisson trouve un', 'abr…', 'abri', 'dans le corail.', 'Piège ! On dit « abriter », avec un t, mais « abri » s\'écrit sans t à la fin. C\'est un mot à mémoriser.'),
    M('u1-oce-402', 4, T, 'Le requin-baleine est le poisson', 'favor…', 'favori', 'de ma petite sœur.', 'Piège ! Au féminin, on dit « favorite », mais au masculin « favori » s\'écrit sans t. Le test trompe ici.'),
    M('u1-oce-403', 4, T, 'Le', 'cor…', 'corps', 'du dauphin glisse très vite dans l\'eau.', 'Pense à « corporel » : on y entend le p. Mais « corps » prend aussi un s muet après le p, à mémoriser.'),
    M('u1-oce-404', 4, T, 'Le', 'tem…', 'temps', 'est doux, idéal pour une sortie en bateau.', 'Pense à « temporaire » : on y entend le p. Mais « temps » prend aussi un s muet après le p, à mémoriser.'),
    M('u1-oce-405', 4, T, 'Le', 'poi…', 'poids', 'd\'une baleine bleue peut dépasser cent tonnes.', 'C\'est un mot à mémoriser : « poids » prend un d et un s muets. Ne le confonds pas avec le « pois », le petit légume.'),
    M('u1-oce-406', 4, T, 'Les tortues marines nagent en', 'pai…', 'paix', 'dans la baie.', 'Piège ! Dans « paisible », on entend un s qui se dit « z », mais « paix » s\'écrit avec un x muet. C\'est un mot à mémoriser.'),
    M('u1-oce-407', 4, T, 'Un banc de', 'haren…s', 'harengs', 'brille sous la surface de l\'eau.', 'Aucun mot de la famille n\'aide : c\'est à mémoriser. « Hareng » finit par -ng, comme « rang » ou « étang ».'),
    M('u1-oce-408', 4, T, 'Par le', 'hublo…', 'hublot', ', Tom voit passer des poissons de toutes les couleurs.', 'C\'est un mot à mémoriser : « hublot » finit par un t muet, comme « matelot », un autre mot de marin.'),
    M('u1-oce-409', 4, T, 'Un', 'goélan…', 'goéland', 'se pose sur le toit du phare.', 'Aucun mot de la famille n\'aide ici : c\'est à mémoriser. « Goéland » finit par un d muet, comme « grand ».'),
    M('u1-oce-410', 4, T, 'Le', 'homar…', 'homard', 'avance lentement avec ses grosses pinces.', 'C\'est un mot à mémoriser : « homard » finit par -ard avec un d muet, comme « canard » ou « renard ».')
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, ef-, of- et les finales -elle, -ette, -onne
    D('u2-oce-101', 1, T, 'Une', 'moue…e', 'mouette', 'se pose sur le mât du bateau.', 'Le son « ète » à la fin s\'écrit souvent -ette, avec deux t, comme dans « chouette » : une mouette.', ['mouete', 'mouète', 'mouaite']),
    D('u2-oce-102', 1, T, 'Sous le rocher, une petite', 'creve…e', 'crevette', 'agite ses antennes.', 'La fin « ète » s\'écrit ici -ette, avec deux t, comme dans « chouette » ou « galette » : une crevette.', ['crevete', 'crevète', 'crevaite']),
    D('u2-oce-103', 1, T, 'La mer est', 'be…e', 'belle', 'et calme ce matin.', 'Pense au masculin « bel », comme dans « un bel été » : au féminin, on double le l. Bel → belle.', ['bele', 'bèle', 'bell']),
    D('u2-oce-104', 1, T, 'Lina est une très', 'bo…e', 'bonne', 'nageuse.', 'Pense au masculin « bon » : au féminin, on double le n et on ajoute un e. Bon → bonne.', ['bone', 'bône', 'bonn']),
    D('u2-oce-105', 1, T, 'Tu peux', 'a…orter', 'apporter', 'ton masque et ton tuba à la plage.', 'Au début du mot, ap- double souvent le p : apporter, comme « apprendre » ou « applaudir ».', ['aporter', 'aportter', 'apportter']),
    D('u2-oce-106', 1, T, 'Le marin va', 'a…rocher', 'accrocher', 'la voile au mât.', 'Au début du mot, ac- double souvent le c : accrocher, comme « accourir » ou « accompagner ».', ['acrocher', 'akrocher', 'acrrocher']),
    D('u2-oce-107', 1, T, 'Je vais', 'o…rir', 'offrir', 'ce joli coquillage à ma grand-mère.', 'Au début du mot, of- double le f : offrir, comme « offrande ». Les deux f ne changent pas le son.', ['ofrir', 'ofrire', 'offrire']),
    D('u2-oce-108', 1, T, 'La marée montante va', 'e…acer', 'effacer', 'nos traces dans le sable.', 'Au début du mot, ef- double le f : effacer, comme « effort » ou « efficace ». On n\'écrit pas d\'accent.', ['efacer', 'éfacer', 'éffacer']),
    D('u2-oce-109', 1, T, 'Avec sa', 'pe…e', 'pelle', ', Tom creuse un grand trou dans le sable.', 'On entend « è » devant le l : il faut deux l, comme dans « belle » ou « vaisselle ». Une pelle.', ['pele', 'pèle', 'pell']),
    D('u2-oce-110', 1, T, 'Après la baignade, je m\'enroule dans ma', 'servie…e', 'serviette', '.', 'La fin « ète » s\'écrit ici -ette, avec deux t, comme dans « assiette » : une serviette de plage.', ['serviete', 'serviète', 'serviaite']),

    // Palier 2 : saisie
    D('u2-oce-201', 2, T, 'Pour plonger, Nina ajuste ses', 'lune…es', 'lunettes', 'et son tuba.', 'La fin « ète » s\'écrit ici -ette, avec deux t, comme dans « chouette » : des lunettes de plongée.'),
    D('u2-oce-202', 2, T, 'Avec son', 'épuise…e', 'épuisette', ', Hugo observe les petits poissons de la flaque.', 'La fin « ète » s\'écrit -ette, avec deux t, comme dans « casquette » : une épuisette, un petit filet à manche.'),
    D('u2-oce-203', 2, T, 'Avec des', 'jume…es', 'jumelles', ', on voit les baleines au loin.', 'Pense à « jumeau » → « jumelle », comme « beau » → « belle » : la fin -elle prend deux l.'),
    D('u2-oce-204', 2, T, 'Les passagers montent à bord par la', 'passere…e', 'passerelle', '.', 'On entend « è » devant le l à la fin : il faut deux l, comme dans « belle » ou « échelle ».'),
    D('u2-oce-205', 2, T, 'Autrefois, les', 'carave…es', 'caravelles', 'traversaient l\'océan à la voile.', 'On entend « è » devant le l à la fin : -elle prend deux l, comme dans « belle ». Une caravelle.'),
    D('u2-oce-206', 2, T, 'Ce gros cargo transporte des', 'to…es', 'tonnes', 'de bananes.', 'La fin « onne » prend deux n, comme dans « bonne » ou « couronne » : une tonne, des tonnes.'),
    D('u2-oce-207', 2, T, 'Le bateau va', 'a…oster', 'accoster', 'tout près du phare.', 'Au début du mot, ac- double souvent le c : accoster, comme « accrocher » ou « accompagner ».'),
    D('u2-oce-208', 2, T, 'Mia veut', 'a…rendre', 'apprendre', 'à plonger avec un masque.', 'Au début du mot, ap- double souvent le p : apprendre, comme « apporter » ou « applaudir ».'),
    D('u2-oce-209', 2, T, 'Le nageur fait un grand', 'e…ort', 'effort', 'pour atteindre la bouée.', 'Au début du mot, ef- double le f : effort, comme « effacer ». On n\'écrit pas d\'accent sur le e.'),
    D('u2-oce-210', 2, T, 'Léa porte une', 'couro…e', 'couronne', 'de coquillages pour la fête de la mer.', 'La fin « onne » prend deux n, comme dans « bonne » ou « personne » : une couronne.'),

    // Palier 3 : saisie, mots plus longs
    D('u2-oce-301', 3, T, 'Une', 'goéle…e', 'goélette', 'blanche glisse sur la mer calme.', 'La goélette est un voilier. Sa fin « ète » s\'écrit -ette, avec deux t, comme dans « chouette ».'),
    D('u2-oce-302', 3, T, 'Le plongeur remonte sur le bateau par l\'', 'éche…e', 'échelle', '.', 'On entend « è » devant le l à la fin : il faut deux l, comme dans « belle » ou « pelle ». Une échelle.'),
    D('u2-oce-303', 3, T, 'Le dauphin fait une', 'piroue…e', 'pirouette', 'dans les airs.', 'La fin « ète » s\'écrit ici -ette, avec deux t, comme dans « mouette » : une pirouette.'),
    D('u2-oce-304', 3, T, 'Les enfants', 'a…laudissent', 'applaudissent', 'quand la baleine saute.', 'Au début du mot, ap- double souvent le p : applaudir, comme « apporter ». Ils applaudissent.'),
    D('u2-oce-305', 3, T, 'Les oiseaux de mer aiment', 'a…ompagner', 'accompagner', 'les bateaux.', 'Au début du mot, ac- double souvent le c : accompagner, comme « accrocher » ou « accoster ».'),
    D('u2-oce-306', 3, T, 'L\'', 'o…icier', 'officier', 'de marine guide le navire dans le port.', 'Au début du mot, of- double le f : officier, comme « offrir ». On écrit deux f.'),
    D('u2-oce-307', 3, T, 'La crème solaire est', 'e…icace', 'efficace', 'pour protéger la peau.', 'Au début du mot, ef- double le f : efficace, comme « effort » ou « effacer ». Pas d\'accent sur le e.'),
    D('u2-oce-308', 3, T, 'Ma cousine est', 'champio…e', 'championne', 'de natation.', 'Pense au masculin « champion » : au féminin, on double le n, comme « bon » → « bonne ».'),
    D('u2-oce-309', 3, T, 'Une petite', 'vede…e', 'vedette', 'emmène les touristes jusqu\'à l\'île.', 'Une vedette est un petit bateau rapide. Sa fin « ète » s\'écrit -ette, avec deux t, comme « mouette ».'),
    D('u2-oce-310', 3, T, 'Cette jeune otarie est vraiment', 'migno…e', 'mignonne', '.', 'Pense au masculin « mignon » : au féminin, on double le n, comme « bon » → « bonne ». Mignonne.'),

    // Palier 4 : pièges, les mots qui ne doublent pas
    D('u2-oce-401', 4, T, 'Du haut du phare, on peut', 'a…ercevoir', 'apercevoir', 'des baleines.', 'Piège ! « Apercevoir » commence par ap- mais n\'a qu\'un p. C\'est une exception à connaître.'),
    D('u2-oce-402', 4, T, 'Le bruit doux des vagues', 'a…aise', 'apaise', 'le bébé phoque.', 'Piège ! « Apaiser » commence par ap- mais n\'a qu\'un p : c\'est une exception de la carte. Il apaise.'),
    D('u2-oce-403', 4, T, 'Les dauphins font des', 'a…robaties', 'acrobaties', 'devant le bateau.', 'Piège ! « Acrobatie » commence par ac- mais n\'a qu\'un c, comme « académie ». C\'est à mémoriser.'),
    D('u2-oce-404', 4, T, 'La barre du vieux voilier est en', 'a…ajou', 'acajou', '.', 'Piège ! L\'acajou est un bois précieux. Il commence par ac- mais n\'a qu\'un c, comme « acacia ».'),
    D('u2-oce-405', 4, T, 'Le poisson-clown se cache dans une', 'anémo…e', 'anémone', 'de mer.', 'Piège ! « Anémone » finit par -one avec un seul n, comme « téléphone ». Ce n\'est pas un féminin en -onne.'),
    D('u2-oce-406', 4, T, 'La pieuvre est', 'discrè…e', 'discrète', ': elle change de couleur pour se cacher.', 'Piège ! Au masculin, on dit « discret ». Comme « complet » → « complète », on écrit un seul t et un accent.'),
    D('u2-oce-407', 4, T, 'Le village veut', 'ho…orer', 'honorer', 'les sauveteurs en mer.', 'Piège ! On écrit « honneur » avec deux n, mais « honorer » n\'en prend qu\'un. C\'est à mémoriser.'),
    D('u2-oce-408', 4, T, 'La corne de brume du phare est très', 'so…ore', 'sonore', '.', 'Piège ! On écrit « sonner » avec deux n, mais « sonore » n\'en prend qu\'un, comme « honorer ».'),
    D('u2-oce-409', 4, T, 'Une grosse vague', 'a…latit', 'aplatit', 'le château de sable.', 'Piège ! « Aplatir » vient de « plat » : il commence par ap- mais n\'a qu\'un p. La vague aplatit.'),
    D('u2-oce-410', 4, T, 'Pour les marins, le phare est un ami', 'fidè…e', 'fidèle', '.', 'Piège ! « Fidèle » finit par -èle avec un seul l, comme « modèle ». On entend « è », écrit ici avec un accent grave.')
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é en fin de syllabe, è devant un e muet, ê à retrouver
    A('u3-oce-101', 1, T, 'À', 'mar…e', 'marée', 'basse, on trouve des crabes dans les flaques.', 'Coupe en syllabes : ma-rée. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['marèe', 'marêe', 'maree']),
    A('u3-oce-102', 1, T, 'Pendant la', 'plong…e', 'plongée', ', Léo admire les poissons du récif.', 'Coupe en syllabes : plon-gée. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['plongèe', 'plongêe', 'plongee']),
    A('u3-oce-103', 1, T, 'La baleine', 'm…re', 'mère', 'nage tout près de son petit.', 'On entend « è » devant une syllabe avec un e muet, « re » : on écrit è, comme dans « père ».', ['mére', 'mêre', 'mere']),
    A('u3-oce-104', 1, T, 'La', 'lumi…re', 'lumière', 'du phare guide les bateaux la nuit.', 'Coupe en syllabes : lu-miè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « rivière ».', ['lumiére', 'lumiêre', 'lumiere']),
    A('u3-oce-105', 1, T, 'Une', 'm…duse', 'méduse', 'transparente flotte près du bateau.', 'Coupe en syllabes : mé-du-se. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['mèduse', 'mêduse', 'meduse']),
    A('u3-oce-106', 1, T, 'La', 'rivi…re', 'rivière', 'se jette dans la mer près du village.', 'Coupe en syllabes : ri-viè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « père ».', ['riviére', 'riviêre', 'riviere']),
    A('u3-oce-107', 1, T, 'Tout le village prépare la', 'f…te', 'fête', 'de la mer.', 'Pense à « festin » et à « festival » : le s ancien y est encore. Dans « fête », l\'accent circonflexe le remplace.', ['féte', 'fète', 'fete']),
    A('u3-oce-108', 1, T, 'Les loutres de mer vivent dans une', 'for…t', 'forêt', 'd\'algues géantes.', 'Pense à « forestier » : on y voit un s. Dans « forêt », l\'accent circonflexe remplace ce s ancien.', ['forét', 'forèt', 'foret']),
    A('u3-oce-109', 1, T, 'L\'', '…cume', 'écume', 'blanche des vagues couvre le sable.', 'Coupe en syllabes : é-cu-me. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['ècume', 'êcume', 'ecume']),
    A('u3-oce-110', 1, T, 'Avant la baignade, Papa met de la', 'cr…me', 'crème', 'solaire sur mes épaules.', 'On entend « è » devant la syllabe « me » au e muet : on écrit è, comme dans « problème ».', ['créme', 'crême', 'creme']),

    // Palier 2 : saisie
    A('u3-oce-201', 2, T, 'Le', 'r…cif', 'récif', 'de corail abrite des milliers de poissons.', 'Coupe en syllabes : ré-cif. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-oce-202', 2, T, 'L\'', '…ponge', 'éponge', 'de mer est un animal, pas une plante.', 'Coupe en syllabes : é-pon-ge. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-oce-203', 2, T, 'L\'', 'h…lice', 'hélice', 'du bateau tourne très vite dans l\'eau.', 'Coupe en syllabes : hé-li-ce. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-oce-204', 2, T, 'Cet été, nous partons en', 'croisi…re', 'croisière', 'sur la Méditerranée.', 'Coupe en syllabes : croi-siè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « rivière ».'),
    A('u3-oce-205', 2, T, 'Une', 'barri…re', 'barrière', 'de corail protège la plage des grosses vagues.', 'Coupe en syllabes : bar-riè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « lumière ».'),
    A('u3-oce-206', 2, T, 'Dans le conte, une', 'sir…ne', 'sirène', 'chante sur un rocher.', 'On entend « è » devant la syllabe « ne » au e muet : on écrit è, comme dans « elle se promène ».'),
    A('u3-oce-207', 2, T, 'Une', '…toile', 'étoile', 'de mer est accrochée au rocher.', 'Coupe en syllabes : é-toi-le. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-oce-208', 2, T, 'La plume de la mouette est très', 'lég…re', 'légère', '.', 'Coupe en syllabes : lé-gè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « mère ».'),
    A('u3-oce-209', 2, T, 'Tout l\'', '…quipage', 'équipage', 'salue les passagers du bateau.', 'Coupe en syllabes : é-qui-pa-ge. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-oce-210', 2, T, 'Mon', 'fr…re', 'frère', 'adore observer les tortues marines.', 'On entend « è » devant la syllabe « re » au e muet : on écrit è, comme dans « père » et « mère ».'),

    // Palier 3 : saisie, l'accent circonflexe et des mots plus longs
    A('u3-oce-301', 3, T, 'Le plongeur enfile un', 'v…tement', 'vêtement', 'spécial pour ne pas avoir froid.', 'Pense à « veste » et à « vestiaire » : on y voit un s. Dans « vêtement », l\'accent circonflexe le remplace.'),
    A('u3-oce-302', 3, T, 'Le voilier navigue le long de la', 'c…te', 'côte', '.', 'Pense à « accoster », s\'approcher de la côte : on y voit un s. Dans « côte », l\'accent circonflexe le remplace.'),
    A('u3-oce-303', 3, T, 'Les élèves écoutent le guide du musée de la mer avec', 'intér…t', 'intérêt', '.', 'Pense au verbe « intéresser » : on y voit un s. Dans « intérêt », l\'accent circonflexe remplace ce s ancien.'),
    A('u3-oce-304', 3, T, 'Le bernard-l\'ermite est une petite', 'b…te', 'bête', 'très curieuse.', 'Pense à « bestiole », une petite bête : on y voit un s. Dans « bête », l\'accent circonflexe le remplace.'),
    A('u3-oce-305', 3, T, 'Pour son', 'bapt…me', 'baptême', 'de plongée, Zoé nage près d\'une tortue.', 'Pense au verbe « baptiser » : on y voit un s. Dans « baptême », l\'accent circonflexe remplace ce s ancien.'),
    A('u3-oce-306', 3, T, 'C\'est la', 'premi…re', 'première', 'fois que Noah voit un dauphin.', 'Coupe en syllabes : pre-miè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « lumière ».'),
    A('u3-oce-307', 3, T, 'Ce vieux phare est', 'cél…bre', 'célèbre', 'dans toute la région.', 'Coupe en syllabes : cé-lè-bre. Devant la syllabe « bre » au e muet, on écrit è, comme dans « zèbre ».'),
    A('u3-oce-308', 3, T, 'Les plongeurs sont', '…merveillés', 'émerveillés', 'par les couleurs du corail.', 'Coupe en syllabes : é-mer-veil-lés. Le premier e finit la syllabe et se dit « é » : accent aigu.'),
    A('u3-oce-309', 3, T, 'Les marées sont un', 'phénom…ne', 'phénomène', 'lié à la Lune.', 'Coupe en syllabes : phé-no-mè-ne. Devant la syllabe « ne » au e muet, on écrit è, comme dans « sirène ».'),
    A('u3-oce-310', 3, T, 'Les', '…cailles', 'écailles', 'du poisson brillent au soleil.', 'Coupe en syllabes : é-cail-les. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),

    // Palier 4 : pièges, les e sans accent
    A('u3-oce-401', 4, T, 'Le soleil se couche sur la', 'm…r', 'mer', 'calme.', 'Piège ! Le e est suivi d\'un r qu\'on prononce dans la même syllabe : pas d\'accent. On écrit « mer ».'),
    A('u3-oce-402', 4, T, 'L\'eau de l\'océan contient beaucoup de', 's…l', 'sel', '.', 'Piège ! Le e est suivi d\'un l qu\'on prononce dans la même syllabe : pas d\'accent, comme dans « ciel ».'),
    A('u3-oce-403', 4, T, 'Le plongeur découvre une', 'p…rle', 'perle', 'dans une grosse huître.', 'Piège ! Coupe en syllabes : per-le. Le e est suivi d\'un r dans la même syllabe : pas d\'accent.'),
    A('u3-oce-404', 4, T, 'Le pélican attrape un poisson avec son grand', 'b…c', 'bec', '.', 'Piège ! Le e est suivi d\'un c qu\'on prononce dans la même syllabe : pas d\'accent, comme dans « sec ».'),
    A('u3-oce-405', 4, T, 'Les enfants s\'assoient sur le sable', 's…c', 'sec', '.', 'Piège ! Le e est suivi d\'un c prononcé dans la même syllabe : pas d\'accent. La carte cite ce mot.'),
    A('u3-oce-406', 4, T, 'L\'', '…spadon', 'espadon', 'a un long nez pointu comme une épée.', 'Piège ! Le e est suivi de deux consonnes, s et p : pas d\'accent. Coupe : es-pa-don.'),
    A('u3-oce-407', 4, T, 'Le paquebot fait', '…scale', 'escale', 'dans un petit port.', 'Piège ! Le e est suivi de deux consonnes, s et c : pas d\'accent. Coupe en syllabes : es-ca-le.'),
    A('u3-oce-408', 4, T, 'Notre classe part en', '…xcursion', 'excursion', 'au bord de la mer.', 'Piège ! Le x compte comme deux consonnes, « ks » : le e devant lui ne prend pas d\'accent.'),
    A('u3-oce-409', 4, T, 'Après la croisière, les passagers retrouvent la', 't…rre', 'terre', 'ferme.', 'Piège ! Le e est suivi de deux r : il se dit « è », mais ne prend pas d\'accent, comme dans « verre ».'),
    A('u3-oce-410', 4, T, 'Ce matin, les bénévoles vont', 'n…ttoyer', 'nettoyer', 'la plage.', 'Piège ! Le e est suivi de deux t : il se dit « è », mais ne prend pas d\'accent, comme dans « belle ».')
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant m, b, p
    B('u4-oce-101', 1, T, 'La', 'la…pe', 'lampe', 'du phare tourne toute la nuit.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : une lampe.', ['lanpe', 'lempe', 'lenpe']),
    B('u4-oce-102', 1, T, 'Les crabes se reposent à l\'', 'o…bre', 'ombre', 'du rocher.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m et non n : l\'ombre.', ['onbre', 'honbre', 'hombre']),
    B('u4-oce-103', 1, T, 'Pour nager la brasse, on plie les', 'ja…bes', 'jambes', '.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m : les jambes, comme dans la carte.', ['janbes', 'jembes', 'jenbes']),
    B('u4-oce-104', 1, T, 'Les passagers vont', 'e…barquer', 'embarquer', 'sur le grand bateau blanc.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m et non n : embarquer.', ['enbarquer', 'ambarquer', 'anbarquer']),
    B('u4-oce-105', 1, T, 'L\'océan Pacifique est', 'i…mense', 'immense', '.', 'Regarde la lettre qui suit : c\'est un m. Devant m, on écrit m : immense, comme « emmener ».', ['inmense', 'imense', 'immanse']),
    B('u4-oce-106', 1, T, 'Papa gonfle le canot avec une', 'po…pe', 'pompe', '.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : une pompe.', ['ponpe', 'pomppe', 'ponppe']),
    B('u4-oce-107', 1, T, 'Tout au fond de l\'océan, l\'eau est très', 'so…bre', 'sombre', '.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m et non n : sombre.', ['sonbre', 'sambre', 'sanbre']),
    B('u4-oce-108', 1, T, 'De', 'no…breux', 'nombreux', 'poissons vivent autour du récif.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m : nombreux, comme « nombre ».', ['nonbreux', 'nombreus', 'nonbreus']),
    B('u4-oce-109', 1, T, 'Jules aime', 'tre…per', 'tremper', 'ses pieds dans les vagues.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : tremper.', ['trenper', 'tramper', 'tranper']),
    B('u4-oce-110', 1, T, 'En', 'septe…bre', 'septembre', ', la mer est encore agréable pour nager.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m : septembre, comme « novembre ».', ['septenbre', 'septambre', 'septanbre']),

    // Palier 2 : saisie
    B('u4-oce-201', 2, T, 'Sur le sable, on voit les', 'e…preintes', 'empreintes', 'd\'une tortue.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : des empreintes.'),
    B('u4-oce-202', 2, T, 'Les', 'e…bruns', 'embruns', 'salés mouillent le visage des marins.', 'Les embruns sont les gouttes d\'eau des vagues. Devant le b, on écrit m et non n : embruns.'),
    B('u4-oce-203', 2, T, 'Pour plonger, Léa enfile sa', 'co…binaison', 'combinaison', '.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m et non n : une combinaison.'),
    B('u4-oce-204', 2, T, 'Le capitaine trace sa route sur la carte avec un', 'co…pas', 'compas', '.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : un compas.'),
    B('u4-oce-205', 2, T, 'La', 'te…pérature', 'température', 'de l\'eau est de vingt degrés.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : la température.'),
    B('u4-oce-206', 2, T, 'Les enfants vont', 're…plir', 'remplir', 'le seau d\'eau de mer.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : remplir.'),
    B('u4-oce-207', 2, T, 'Les', 'me…bres', 'membres', 'de l\'équipage hissent les voiles.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m et non n : les membres.'),
    B('u4-oce-208', 2, T, 'Sur le bateau, le marin porte un', 'i…perméable', 'imperméable', 'jaune.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : un imperméable.'),
    B('u4-oce-209', 2, T, 'Le phoque reste', 'i…mobile', 'immobile', 'sur le rocher, au soleil.', 'Regarde la lettre qui suit : c\'est un m. Devant m, on écrit m : immobile, comme « immense ».'),
    B('u4-oce-210', 2, T, 'Les dauphins nagent toujours', 'ense…ble', 'ensemble', '.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m : ensemble. Au début, devant s, c\'est n.'),

    // Palier 3 : saisie, mots plus longs
    B('u4-oce-301', 3, T, 'Le', 'conco…bre', 'concombre', 'de mer vit tout au fond de l\'eau.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m : concombre. Au début, devant c, c\'est n.'),
    B('u4-oce-302', 3, T, 'Le', 'co…mandant', 'commandant', 'du navire salue les passagers.', 'Regarde la lettre qui suit : c\'est un m. Devant m, on écrit m : commandant, comme « emmener ».'),
    B('u4-oce-303', 3, T, 'Le guide va nous', 'e…mener', 'emmener', 'voir les phoques.', 'Regarde la lettre qui suit : c\'est un m. Devant m, on écrit m : emmener, comme dans la carte.'),
    B('u4-oce-304', 3, T, 'Les enfants sont', 'i…patients', 'impatients', 'de voir les baleines.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : impatients.'),
    B('u4-oce-305', 3, T, 'Le phare joue un rôle', 'i…portant', 'important', 'pour les marins.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : important.'),
    B('u4-oce-306', 3, T, 'Une petite', 'e…barcation', 'embarcation', 'glisse vers le récif.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m : embarcation, comme « embarquer ».'),
    B('u4-oce-307', 3, T, 'À la nage, ma sœur est', 'i…battable', 'imbattable', '.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m et non n : imbattable.'),
    B('u4-oce-308', 3, T, 'Le chien de Paul est son', 'co…pagnon', 'compagnon', 'de balade sur la plage.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : un compagnon.'),
    B('u4-oce-309', 3, T, 'Le manchot', 'e…pereur', 'empereur', 'vit sur la glace de l\'Antarctique.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : un empereur.'),
    B('u4-oce-310', 3, T, 'Les élèves aiment', 'co…parer', 'comparer', 'les coquillages ramassés.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et non n : comparer.'),

    // Palier 4 : pièges, les exceptions et le n devant les autres lettres
    B('u4-oce-401', 4, T, 'Après la baignade, chaque enfant reçoit un', 'bo…bon', 'bonbon', '.', 'Piège ! « Bonbon » est une exception : il garde son n devant le b. C\'est un mot à mémoriser.'),
    B('u4-oce-402', 4, T, 'L\'eau est un peu froide,', 'néa…moins', 'néanmoins', 'Léo se baigne avec joie.', 'Piège ! « Néanmoins » est une exception : il garde son n devant le m. C\'est un mot à mémoriser.'),
    B('u4-oce-403', 4, T, 'Grâce à son', 'embo…point', 'embonpoint', ', le phoque supporte l\'eau glacée.', 'Piège ! « Embonpoint » est une exception : on écrit m devant le b, mais le n reste devant le p.'),
    B('u4-oce-404', 4, T, 'Sur le voilier, une', 'bo…bonne', 'bonbonne', 'd\'eau douce attend l\'équipage.', 'Piège ! « Bonbonne » est une exception, comme « bonbon » : il garde son n devant le b.'),
    B('u4-oce-405', 4, T, 'Certaines baleines se nourrissent de', 'pla…cton', 'plancton', '.', 'Piège ! La lettre suivante est un c, pas m, b ou p : on écrit donc n, comme dans « blanc ».'),
    B('u4-oce-406', 4, T, 'Le marin jette l\'', 'a…cre', 'ancre', 'dans la baie.', 'Piège ! La lettre suivante est un c, pas m, b ou p : on écrit donc n. L\'ancre retient le bateau.'),
    B('u4-oce-407', 4, T, 'La méduse a de longs', 'te…tacules', 'tentacules', '.', 'Piège ! La lettre suivante est un t, pas m, b ou p : on écrit donc n. Des tentacules.'),
    B('u4-oce-408', 4, T, 'Une', 'la…gouste', 'langouste', 'se cache entre deux rochers.', 'Piège ! La lettre suivante est un g, pas m, b ou p : on écrit donc n, comme dans « ange ».'),
    B('u4-oce-409', 4, T, 'Le cormoran fait un', 'plo…geon', 'plongeon', 'pour attraper un poisson.', 'Piège ! La lettre suivante est un g, pas m, b ou p : on écrit donc n, comme dans « plonger ».'),
    B('u4-oce-410', 4, T, 'Le', 'ma…chot', 'manchot', 'glisse sur le ventre jusqu\'à l\'eau.', 'Piège ! La lettre suivante est un c, pas m, b ou p : on écrit donc n. Un manchot, comme « blanc ».')
  ]);
})();
