/** Thème animaux : phrases des terres 9 à 12 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'animaux';
  const Q = LettresBank.form('conj-9', 'plus-que-parfait');
  const J = LettresBank.form('conj-10', 'subjonctif');
  const A = LettresBank.form('conj-11', 'participes');
  const EA = 'être ou avoir';

  LettresBank.add('conj-9', [
    // Palier 1 : QCM, l'auxiliaire à l'imparfait (mauvaises : l'autre auxiliaire, une autre personne)
    Q('c9-ani-101', 1, T, 'Quand le vétérinaire est arrivé, la vache', EA, 'avait', 'déjà mis bas.', '« Est arrivé » et « déjà » : la naissance a eu lieu avant, c\'est le plus-que-parfait. « Mettre » se conjugue avec avoir : elle avait.', ['était', 'avaient', 'avais']),
    Q('c9-ani-102', 1, T, 'Quand nous sommes entrés, les hirondelles', EA, 'étaient', 'déjà parties.', 'Le départ a eu lieu avant notre entrée : plus-que-parfait. « Partir » prend être à l\'imparfait : elles étaient parties, avec -es.', ['avaient', 'était', 'étions']),
    Q('c9-ani-103', 1, T, 'Quand le soigneur est arrivé, les zèbres', EA, 'avaient', 'déjà mangé le foin.', '« Déjà » montre une action finie avant l\'arrivée du soigneur. « Manger » prend avoir : à l\'imparfait, ils avaient.', ['étaient', 'avait', 'avions']),
    Q('c9-ani-104', 1, T, 'Quand je suis arrivée au refuge, les chatons', EA, 'étaient', 'déjà nés.', 'Les chatons sont nés avant mon arrivée : plus-que-parfait. « Naître » prend être : ils étaient nés, accordé au masculin pluriel.', ['avaient', 'était', 'étais']),
    Q('c9-ani-105', 1, T, 'Quand tu es arrivé, le berger', EA, 'avait', 'déjà rassemblé son troupeau.', '« Déjà » et « es arrivé » : le berger a fini avant. « Rassembler » prend avoir ; avec « le berger » (il), l\'imparfait fait -ait : il avait.', ['était', 'avais', 'avaient']),
    Q('c9-ani-106', 1, T, 'Quand le soigneur est passé, nous', EA, 'étions', 'déjà repartis vers la volière.', 'Nous sommes repartis avant son passage : plus-que-parfait. « Repartir » prend être ; avec « nous », l\'imparfait fait -ions.', ['avions', 'étaient', 'étais']),
    Q('c9-ani-107', 1, T, 'Quand le garde est venu, nous', EA, 'avions', 'déjà vu le chevreuil.', '« Déjà » montre une action finie avant sa venue. « Voir » prend avoir ; avec « nous », l\'imparfait fait -ions : nous avions.', ['étions', 'avaient', 'avais']),
    Q('c9-ani-108', 1, T, 'Quand la pluie a commencé, tu', EA, 'étais', 'déjà rentré à l\'écurie.', 'Tu es rentré avant la pluie : plus-que-parfait. « Rentrer » prend être ; avec « tu », l\'imparfait fait -ais : tu étais.', ['avais', 'était', 'étions']),
    Q('c9-ani-109', 1, T, 'Quand papa est rentré, j\'', EA, 'avais', 'déjà nourri le chat.', '« Déjà » montre que le chat avait mangé avant son retour. « Nourrir » prend avoir ; avec « je », -ais : j\'avais.', ['étais', 'avait', 'avions']),
    Q('c9-ani-110', 1, T, 'Quand le soleil s\'est levé, le hibou', EA, 'était', 'déjà retourné dans son arbre.', 'Le hibou est rentré avant le lever du soleil : plus-que-parfait. « Retourner » prend être ; avec « il », -ait : il était.', ['avait', 'étaient', 'étais']),

    // Palier 2 : saisie, avoir ou être à toutes les personnes
    Q('c9-ani-201', 2, T, 'Quand Léo a enfin regardé dans le nichoir du jardin, les mésanges', EA, 'avaient', 'pondu cinq minuscules œufs tachetés.', 'La ponte a eu lieu avant que Léo regarde : plus-que-parfait. « Pondre » prend avoir ; avec « elles », l\'imparfait fait -aient : elles avaient.'),
    Q('c9-ani-202', 2, T, 'Au moment où nous sommes arrivés à la ferme, le coq Chantecler', EA, 'avait', 'chanté au moins trois fois.', 'Le coq a chanté avant notre arrivée : plus-que-parfait. « Chanter » prend avoir ; avec « il », -ait : il avait chanté.'),
    Q('c9-ani-203', 2, T, 'Quand la soigneuse est venue avec les bambous, les deux pandas roux', EA, 'étaient', 'tranquillement descendus de leur arbre.', 'Ils sont descendus avant sa venue : plus-que-parfait. « Descendre » prend ici être ; avec « ils », -aient : ils étaient descendus.'),
    Q('c9-ani-204', 2, T, 'Lorsque le vétérinaire a téléphoné, vous', EA, 'aviez', 'soigneusement préparé la cage de transport du chat.', 'L\'action était finie avant l\'appel : plus-que-parfait. « Préparer » prend avoir ; avec « vous », l\'imparfait fait -iez : vous aviez.'),
    Q('c9-ani-205', 2, T, 'Quand tu es arrivée au bord de l\'étang, la cane', EA, 'était', 'partie se cacher dans les roseaux de l\'autre rive.', 'La cane est partie avant ton arrivée. « Partir » prend être, d\'où « partie » au féminin ; avec « elle », -ait : elle était.'),
    Q('c9-ani-206', 2, T, 'Quand nous avons ouvert la ruche avec l\'apicultrice, les abeilles', EA, 'avaient', 'rempli presque tous les cadres de miel.', 'Le miel était fait avant l\'ouverture : plus-que-parfait. « Remplir » prend avoir ; avec « elles », l\'imparfait fait -aient : elles avaient.'),
    Q('c9-ani-207', 2, T, 'Quand le cri rauque du héron a retenti, nous', EA, 'étions', 'sortis de la cabane d\'observation depuis longtemps.', 'Nous sommes sortis avant le cri : plus-que-parfait. « Sortir » sans complément prend être ; avec « nous », -ions : nous étions.'),
    Q('c9-ani-208', 2, T, 'Quand ta sœur s\'est enfin réveillée, tu', EA, 'avais', 'brossé et nourri les deux chevaux.', 'Les chevaux étaient brossés avant son réveil : plus-que-parfait. « Brosser » prend avoir ; avec « tu », l\'imparfait fait -ais : tu avais.'),
    Q('c9-ani-209', 2, T, 'Quand le berger a sifflé ses chiens, vous', EA, 'étiez', 'montés tout en haut de la colline.', 'Vous êtes montés avant le coup de sifflet. « Monter » sans complément prend être ; avec « vous », -iez : vous étiez montés.'),
    Q('c9-ani-210', 2, T, 'Quand la jument a mis bas au milieu de la nuit, j\'', EA, 'étais', 'heureusement arrivée à l\'écurie avec la vétérinaire.', 'Je suis arrivée avant la naissance : plus-que-parfait. « Arriver » prend être ; avec « je », l\'imparfait fait -ais : j\'étais.'),

    // Palier 3 : saisie, verbes en « se », participes irréguliers
    Q('c9-ani-301', 3, T, 'Quand les enfants sont arrivés près du terrier, le lapin s\'', EA, 'était', 'déjà caché tout au fond.', 'Les verbes en « se » prennent toujours être : il s\'était caché. L\'action a eu lieu avant l\'arrivée des enfants.'),
    Q('c9-ani-302', 3, T, 'Quand le soleil s\'est couché, les marmottes s\'', EA, 'étaient', 'déjà installées dans leur terrier.', '« S\'installer » est un verbe en « se » : il prend être. Avec « elles », l\'imparfait fait -aient : elles s\'étaient installées.'),
    Q('c9-ani-303', 3, T, 'Quand le photographe a enfin trouvé le nid, les aiglons', EA, 'avaient', 'déjà appris à voler.', '« Déjà » : ils savaient voler avant que le nid soit trouvé. « Apprendre » prend avoir ; avec « ils », -aient : ils avaient appris.'),
    Q('c9-ani-304', 3, T, 'Quand nous avons revu le petit faon, il', EA, 'avait', 'déjà beaucoup grandi depuis le printemps.', '« Grandir » prend avoir, même s\'il parle d\'un changement : il avait grandi. Avec « il », l\'imparfait fait -ait.'),
    Q('c9-ani-305', 3, T, 'Quand les soigneurs ont ouvert la porte, les jeunes loutres', EA, 'étaient', 'déjà sorties jouer dans la rivière.', 'Elles sont sorties avant l\'ouverture. « Sortir » sans complément prend être ; le participe « sorties » est accordé : elles étaient.'),
    Q('c9-ani-306', 3, T, 'Quand tu es rentrée de l\'école, ta chienne', EA, 'avait', 'déjà eu ses quatre chiots.', 'Les chiots sont nés avant ton retour : plus-que-parfait. Le verbe avoir se conjugue avec avoir : elle avait eu.'),
    Q('c9-ani-307', 3, T, 'Au moment où le vétérinaire est reparti, vous vous', EA, 'étiez', 'déjà occupés du pansement de la chèvre.', '« S\'occuper » est un verbe en « se » : il prend être. Avec « vous », l\'imparfait fait -iez : vous vous étiez occupés.'),
    Q('c9-ani-308', 3, T, 'Quand la cloche a sonné, nous nous', EA, 'étions', 'déjà assis autour de l\'enclos des lémuriens.', '« S\'asseoir » est un verbe en « se » : il prend être. Avec « nous », l\'imparfait fait -ions : nous nous étions assis.'),
    Q('c9-ani-309', 3, T, 'Quand je suis arrivé dans la savane, les gnous s\'', EA, 'étaient', 'déjà mis en route pour leur grande migration.', '« Se mettre en route » est un verbe en « se » : il prend être, avec le participe irrégulier « mis ». Avec « ils », -aient : ils s\'étaient mis.'),
    Q('c9-ani-310', 3, T, 'Quand mamie a ouvert le poulailler, la poule grise', EA, 'était', 'déjà descendue de son perchoir.', '« Descendre » sans complément prend être : le participe « descendue » est accordé au féminin. Avec « elle », -ait : elle était.'),

    // Palier 4 : saisie, pièges : sortir, monter, descendre avec un complément ; sujets composés ; « à peine… que »
    Q('c9-ani-401', 4, T, 'Quand nous sommes arrivés, le fermier', EA, 'avait', 'déjà sorti les vaches dans le pré.', 'Piège : « sortir les vaches » a un complément, donc on prend avoir : il avait sorti. Le participe ne s\'accorde pas.'),
    Q('c9-ani-402', 4, T, 'Le poulain', EA, 'était', 'à peine né qu\'il essayait déjà de se lever sur ses longues pattes.', '« À peine… que » : la naissance précède l\'action « essayait ». « Naître » prend être ; avec « il », l\'imparfait fait -ait.'),
    Q('c9-ani-403', 4, T, 'Quand l\'hiver est arrivé, le berger', EA, 'avait', 'déjà descendu tout son troupeau de l\'alpage.', 'Piège : « descendre son troupeau » a un complément, donc on prend avoir : il avait descendu, sans accord.'),
    Q('c9-ani-404', 4, T, 'Quand Zoé est revenue, les bébés éléphants, si joueurs le matin, s\'', EA, 'étaient', 'déjà endormis à l\'ombre.', 'Le sujet « les bébés éléphants » est loin du verbe. « S\'endormir » prend être ; avec « ils », -aient : ils s\'étaient endormis.'),
    Q('c9-ani-405', 4, T, 'Quand le vétérinaire est arrivé, ma sœur et moi', EA, 'avions', 'déjà installé le veau sur la paille.', '« Ma sœur et moi », c\'est « nous ». « Installer le veau » prend avoir ; avec « nous », l\'imparfait fait -ions : nous avions.'),
    Q('c9-ani-406', 4, T, 'Quand nous avons rejoint mes cousines au parc, elles', EA, 'avaient', 'déjà passé une heure entière devant l\'enclos des loups.', 'Piège : « passer une heure » a un complément, donc on prend avoir, et non être comme dans « elles étaient passées ». Avec « elles », -aient.'),
    Q('c9-ani-407', 4, T, 'Quand la vétérinaire est passée, Hugo et toi', EA, 'aviez', 'déjà nettoyé la cage du perroquet.', '« Hugo et toi », c\'est « vous ». « Nettoyer » prend avoir ; avec « vous », l\'imparfait fait -iez : vous aviez nettoyé.'),
    Q('c9-ani-408', 4, T, 'Quand nous sommes revenus à la serre, les papillons', EA, 'étaient', 'déjà sortis de leur chrysalide.', '« Sortir de » sans complément direct prend être : ils étaient sortis. L\'action a eu lieu avant notre retour.'),
    Q('c9-ani-409', 4, T, 'Quand tu es arrivé au haras, la palefrenière', EA, 'avait', 'déjà monté les selles au grenier.', 'Piège : « monter les selles » a un complément, donc on prend avoir : elle avait monté, sans accord au féminin.'),
    Q('c9-ani-410', 4, T, 'Ce matin-là, quand nous sommes arrivés, la chatte', EA, 'avait', 'déjà caché ses petits sous l\'escalier.', '« Cacher ses petits » a un complément : avoir, et non être. Avec « elle », l\'imparfait fait -ait : elle avait caché.')
  ]);

  LettresBank.add('conj-10', [
    // Palier 1 : QCM, verbes en -er et verbes très courants après « il faut que », « je veux que », « pour que »
    J('c10-ani-101', 1, T, 'Il faut que tu', 'donner', 'donnes', 'de l\'eau fraîche au lapin chaque matin.', '« Il faut que » demande le subjonctif. Avec « tu », un verbe en -er prend -es : que tu donnes.', ['donnais', 'donneras', 'donnez']),
    J('c10-ani-102', 1, T, 'Le vétérinaire veut que nous', 'surveiller', 'surveillions', 'le poulain toute la nuit.', '« Veut que » demande le subjonctif. Avec « nous », la terminaison est -ions, et non -ons : que nous surveillions.', ['surveillons', 'surveillerons', 'surveilliez']),
    J('c10-ani-103', 1, T, 'Il faut que la petite Dachenka', 'être', 'soit', 'sage pendant que son maître la dessine.', '« Il faut que » demande le subjonctif. Le verbe être est irrégulier : qu\'elle soit, avec -t à la 3e personne.', ['est', 'sera', 'sois']),
    J('c10-ani-104', 1, T, 'Je veux que vous', 'venir', 'veniez', 'voir les cigognes sur le clocher.', '« Je veux que » demande le subjonctif. Avec « vous », la terminaison est -iez : que vous veniez.', ['venez', 'viendrez', 'venions']),
    J('c10-ani-105', 1, T, 'Pour que les chevreaux', 'grandir', 'grandissent', 'bien, le fermier leur donne du lait.', '« Pour que » exprime un but et demande le subjonctif. « Grandir » est comme « finir » : qu\'ils grandissent.', ['grandiront', 'grandissaient', 'grandisse']),
    J('c10-ani-106', 1, T, 'Il faut que j\'', 'aller', 'aille', 'nourrir les poules avant l\'école.', '« Il faut que » demande le subjonctif. « Aller » est irrégulier : que j\'aille, avec -e et sans s.', ['allais', 'irai', 'ailles']),
    J('c10-ani-107', 1, T, 'La soigneuse aimerait que tu', 'faire', 'fasses', 'le tour de l\'enclos avec elle.', 'Un souhait, « aimerait que », demande le subjonctif. « Faire » change de radical : que tu fasses, avec -es.', ['fais', 'feras', 'fassent']),
    J('c10-ani-108', 1, T, 'Il faut que les élèves', 'avoir', 'aient', 'des jumelles pour observer les rapaces.', '« Il faut que » demande le subjonctif. Avoir est irrégulier : qu\'ils aient, avec -ent.', ['ont', 'auront', 'ait']),
    J('c10-ani-109', 1, T, 'Nous ouvrons la haie pour que le hérisson', 'pouvoir', 'puisse', 'passer.', '« Pour que » exprime un but : subjonctif. « Pouvoir » change de radical : qu\'il puisse, avec -e.', ['peut', 'pourra', 'puisses']),
    J('c10-ani-110', 1, T, 'Je souhaite que mes parents', 'prendre', 'prennent', 'un chiot au refuge.', '« Je souhaite que » demande le subjonctif. « Prendre » double le n : qu\'ils prennent, avec -ent.', ['prendront', 'prenaient', 'prenne']),

    // Palier 2 : saisie, verbes en -er et verbes courants
    J('c10-ani-201', 2, T, 'Il faut que vous', 'ranger', 'rangiez', 'le foin à l\'abri de la pluie.', '« Il faut que » demande le subjonctif. Avec « vous », -iez ; après le g, pas de e devant le i : que vous rangiez.'),
    J('c10-ani-202', 2, T, 'Maman veut que je', 'brosser', 'brosse', 'le chat avant de partir.', '« Veut que » demande le subjonctif. Avec « je », un verbe en -er prend -e, sans s : que je brosse.'),
    J('c10-ani-203', 2, T, 'Il faut que les abeilles', 'trouver', 'trouvent', 'des fleurs pour fabriquer leur miel.', '« Il faut que » demande le subjonctif. Avec « elles », la terminaison est -ent : qu\'elles trouvent.'),
    J('c10-ani-204', 2, T, 'Pour que le poussin', 'sortir', 'sorte', 'de sa coquille, il faut couver l\'œuf environ vingt et un jours.', '« Pour que » exprime un but : subjonctif. Le radical vient de « ils sortent » : qu\'il sorte, avec -e.'),
    J('c10-ani-205', 2, T, 'Le guide demande que nous', 'parler', 'parlions', 'à voix basse près du nid.', '« Demande que » appelle le subjonctif. Avec « nous », la terminaison est -ions : que nous parlions.'),
    J('c10-ani-206', 2, T, 'Il faut que tu', 'finir', 'finisses', 'de nettoyer l\'aquarium avant midi.', '« Il faut que » demande le subjonctif. « Finir » prend -iss- : que tu finisses, avec -es.'),
    J('c10-ani-207', 2, T, 'Je voudrais que le vétérinaire', 'venir', 'vienne', 'examiner notre vieux cheval.', 'Un souhait, « je voudrais que », demande le subjonctif. « Venir » fait « qu\'il vienne », avec deux n et -e.'),
    J('c10-ani-208', 2, T, 'Le garde forestier aimerait que tu', 'savoir', 'saches', 'reconnaître les empreintes du blaireau.', '« Aimerait que » demande le subjonctif. « Savoir » change de radical : que tu saches, avec -es.'),
    J('c10-ani-209', 2, T, 'Pour que les oiseaux', 'être', 'soient', 'au chaud cet hiver, nous avons posé un nichoir.', '« Pour que » exprime un but : subjonctif. Être est irrégulier : qu\'ils soient, avec -ent.'),
    J('c10-ani-210', 2, T, 'Il faut que j\'', 'avoir', 'aie', 'mes bottes pour entrer dans l\'écurie.', '« Il faut que » demande le subjonctif. Avec « je », avoir s\'écrit « aie » : que j\'aie, à ne pas confondre avec « j\'ai ».'),

    // Palier 3 : saisie, autres déclencheurs (il est important que, avant que, bien que, pourvu que…)
    J('c10-ani-301', 3, T, 'Il est important que le soigneur', 'peser', 'pèse', 'le bébé gorille chaque semaine.', '« Il est important que » demande le subjonctif. Avec « il », -e, et le e du radical prend un accent grave : qu\'il pèse.'),
    J('c10-ani-302', 3, T, 'Avant que les canetons', 'aller', 'aillent', 'sur l\'étang, leur mère les rassemble.', '« Avant que » demande le subjonctif. « Aller » est irrégulier : qu\'ils aillent, avec -ent.'),
    J('c10-ani-303', 3, T, 'Le berger attend que son jeune chien', 'obéir', 'obéisse', 'au premier coup de sifflet.', '« Attendre que » demande le subjonctif. « Obéir » est comme « finir » : qu\'il obéisse, avec -iss- et -e.'),
    J('c10-ani-304', 3, T, 'Il est essentiel que tu', 'prendre', 'prennes', 'soin du nid des mésanges sans jamais toucher aux œufs.', '« Il est essentiel que » demande le subjonctif. « Prendre » double le n : que tu prennes, avec -es.'),
    J('c10-ani-305', 3, T, 'Bien que la tortue', 'avancer', 'avance', 'lentement, elle traverse tout le jardin.', '« Bien que » demande toujours le subjonctif. Avec « elle », un verbe en -er prend -e : qu\'elle avance.'),
    J('c10-ani-306', 3, T, 'Il faudrait que les visiteurs', 'faire', 'fassent', 'moins de bruit près des lionceaux.', '« Il faudrait que » demande le subjonctif. « Faire » change de radical : qu\'ils fassent, avec -ent.'),
    J('c10-ani-307', 3, T, 'Le directeur du parc exige que les apprentis soigneurs', 'savoir', 'sachent', 'préparer seuls le repas des otaries.', '« Exiger que » demande le subjonctif. « Savoir » change de radical : qu\'ils sachent, avec -ent.'),
    J('c10-ani-308', 3, T, 'Il est temps que les marmottes', 'sortir', 'sortent', 'de leur terrier : le printemps est là !', '« Il est temps que » demande le subjonctif. Avec « elles », la terminaison est -ent : qu\'elles sortent.'),
    J('c10-ani-309', 3, T, 'Je suis content que tu', 'venir', 'viennes', 'avec moi au parc des oiseaux.', '« Je suis content que » exprime un sentiment : subjonctif. « Venir » fait « que tu viennes », avec deux n et -es.'),
    J('c10-ani-310', 3, T, 'Pourvu que la cigogne', 'revenir', 'revienne', 'sur notre cheminée au printemps !', '« Pourvu que » exprime un souhait : subjonctif. « Revenir » se conjugue comme « venir » : qu\'elle revienne.'),

    // Palier 4 : saisie, « nous » et « vous », « bien que », « avant que »
    J('c10-ani-401', 4, T, 'Il faut que nous', 'être', 'soyons', 'très calmes pour approcher les chevreuils.', '« Il faut que » demande le subjonctif. Être fait « que nous soyons » : un y et pas de i après lui.'),
    J('c10-ani-402', 4, T, 'Bien que vous', 'avoir', 'ayez', 'peu de place, vous pouvez accueillir deux lapins.', '« Bien que » demande le subjonctif. Avoir fait « que vous ayez » : un y, et pas de i avant -ez.'),
    J('c10-ani-403', 4, T, 'Le soigneur veut que vous', 'aller', 'alliez', 'chercher les seaux de poissons pour les phoques.', '« Veut que » demande le subjonctif. Avec « vous », « aller » reprend le radical « all- » : que vous alliez.'),
    J('c10-ani-404', 4, T, 'Avant que nous', 'faire', 'fassions', 'le tour de la ferme, le fermier nous montre les poussins.', '« Avant que » demande le subjonctif. « Faire » change de radical : que nous fassions, avec -ions.'),
    J('c10-ani-405', 4, T, 'Bien que vous', 'être', 'soyez', 'encore petits, vous pouvez donner le biberon aux agneaux.', '« Bien que » demande le subjonctif. Être fait « que vous soyez » : un y, sans i, puis -ez.'),
    J('c10-ani-406', 4, T, 'Il faut que nous, les apprentis soigneurs,', 'prendre', 'prenions', 'des carottes et du foin pour les ânes.', '« Il faut que » demande le subjonctif, même si le sujet « nous » est séparé du verbe. Avec « nous », le radical est « pren- » (un seul n) : que nous prenions.'),
    J('c10-ani-407', 4, T, 'La vétérinaire souhaite que vous', 'pouvoir', 'puissiez', 'assister à la naissance du veau.', '« Souhaite que » demande le subjonctif. « Pouvoir » fait « que vous puissiez », avec -iss- puis -iez.'),
    J('c10-ani-408', 4, T, 'Avant que nous', 'savoir', 'sachions', 'marcher, nous avions déjà un chat à la maison.', '« Avant que » demande le subjonctif. « Savoir » fait « que nous sachions », avec le radical « sach- » et -ions.'),
    J('c10-ani-409', 4, T, 'Bien que nous', 'avoir', 'ayons', 'déjà vu les éléphants, nous voulons y retourner.', '« Bien que » demande le subjonctif. Avoir fait « que nous ayons » : un y, sans i, puis -ons.'),
    J('c10-ani-410', 4, T, 'Pour que vous', 'voir', 'voyiez', 'les phoques plonger, la soigneuse vous installe au premier rang.', '« Pour que » demande le subjonctif. Avec « vous », on garde le y de « nous voyons » et on ajoute -iez : que vous voyiez, avec y puis i.')
  ]);

  LettresBank.add('conj-11', [
    // Palier 1 : QCM, gérondif invariable ou adjectif accordé
    A('c11-ani-101', 1, T, 'Le chiot traverse le jardin en', 'courir', 'courant', 'vers ses maîtres.', 'Après « en », c\'est un gérondif : le participe présent ne change jamais. On écrit « en courant », sans accord.', ['courants', 'courante', 'courent']),
    A('c11-ani-102', 1, T, 'Les chatons, en', 'jouer', 'jouant', 'avec la pelote, la déroulent entièrement.', 'Après « en », le participe présent est invariable, même si « les chatons » est au pluriel : en jouant.', ['jouants', 'jouent', 'joué']),
    A('c11-ani-103', 1, T, 'Avec leurs glissades sur la berge, les loutres sont', 'amuser', 'amusantes', 'à regarder.', 'Ici le mot décrit une qualité des loutres : c\'est un adjectif. Il s\'accorde au féminin pluriel : amusantes.', ['amusant', 'amusants', 'amusante']),
    A('c11-ani-104', 1, T, 'Le perroquet répète les mots en', 'imiter', 'imitant', 'la voix de son maître.', 'Après « en », c\'est un gérondif : le participe présent est invariable et finit par -ant, en imitant.', ['imitants', 'imitante', 'imite']),
    A('c11-ani-105', 1, T, 'Le documentaire sur les manchots est', 'passionner', 'passionnant', 'du début à la fin.', 'Le mot décrit une qualité du documentaire : c\'est un adjectif. « Le documentaire » est masculin singulier : passionnant.', ['passionnants', 'passionnante', 'passionne']),
    A('c11-ani-106', 1, T, 'Le chien guide le troupeau en', 'obéir', 'obéissant', 'au berger.', 'Après « en », c\'est un gérondif : le participe présent ne change jamais. On écrit « en obéissant », sans accord.', ['obéissants', 'obéissantes', 'obéissent']),
    A('c11-ani-107', 1, T, 'Au zoo, nous avons admiré des poissons aux couleurs', 'briller', 'brillantes', '.', 'Le mot décrit une qualité des couleurs : c\'est un adjectif. « Couleurs » est féminin pluriel : brillantes.', ['brillant', 'brillants', 'brillante']),
    A('c11-ani-108', 1, T, 'En', 'arriver', 'arrivant', 'à la ferme, nous entendons les cochons grogner.', 'Après « en », c\'est un gérondif : le participe présent ne s\'accorde pas avec « nous ». On écrit en arrivant.', ['arrivants', 'arrivante', 'arrivé']),
    A('c11-ani-109', 1, T, 'Les flamants roses dorment souvent en se', 'tenir', 'tenant', 'sur une seule patte.', 'Après « en se », c\'est un gérondif : le participe présent est invariable. On écrit en se tenant, sans s.', ['tenants', 'tenante', 'tiennent']),
    A('c11-ani-110', 1, T, 'Ces bébés pandas sont vraiment', 'attacher', 'attachants', '!', 'Le mot décrit une qualité des bébés pandas : c\'est un adjectif. Il s\'accorde au masculin pluriel : attachants.', ['attachant', 'attachantes', 'attachante']),

    // Palier 2 : saisie, participe présent ou adjectif
    A('c11-ani-201', 2, T, 'Le vieux chat s\'étire longuement sur le rebord de la fenêtre en', 'bâiller', 'bâillant', 'au soleil.', 'Après « en », c\'est un gérondif : le participe présent est invariable. On écrit en bâillant, avec -ant.'),
    A('c11-ani-202', 2, T, 'Les cris des gibbons sont', 'surprendre', 'surprenants', 'pour les visiteurs du zoo.', 'Le mot décrit une qualité des cris : c\'est un adjectif. « Les cris » est masculin pluriel : surprenants.'),
    A('c11-ani-203', 2, T, 'Les poules,', 'picorer', 'picorant', 'les graines, avancent dans la cour.', 'Le mot a un complément, « les graines » : c\'est un participe présent, invariable. On écrit picorant, sans s.'),
    A('c11-ani-204', 2, T, 'Le paon fait la roue : ses plumes sont', 'éclater', 'éclatantes', 'au soleil.', 'Le mot décrit une qualité des plumes : c\'est un adjectif. « Ses plumes » est féminin pluriel : éclatantes.'),
    A('c11-ani-205', 2, T, 'Chaque printemps, les cigognes reviennent d\'Afrique en', 'suivre', 'suivant', 'toujours la même route.', 'Après « en », c\'est un gérondif : le participe présent ne s\'accorde pas. On écrit en suivant.'),
    A('c11-ani-206', 2, T, 'La vétérinaire a une voix très', 'rassurer', 'rassurante', 'pour les animaux.', 'Le mot décrit une qualité de la voix : c\'est un adjectif. « Une voix » est féminin singulier : rassurante.'),
    A('c11-ani-207', 2, T, 'Les hérissons sortent la nuit,', 'chercher', 'cherchant', 'des limaces et des vers.', 'Le mot a un complément, « des limaces » : c\'est un participe présent. Il reste invariable : cherchant.'),
    A('c11-ani-208', 2, T, 'Ces deux chiens sont très', 'obéir', 'obéissants', ', ils viennent dès qu\'on les appelle.', 'Le mot décrit une qualité des chiens : c\'est un adjectif. « Ces deux chiens » est masculin pluriel : obéissants.'),
    A('c11-ani-209', 2, T, 'En', 'nettoyer', 'nettoyant', 'l\'enclos, le soigneur a trouvé une plume de paon.', 'Après « en », c\'est un gérondif : le participe présent est invariable. Le y de « nettoyer » reste : nettoyant.'),
    A('c11-ani-210', 2, T, 'Les marmottes sont des animaux', 'charmer', 'charmants', 'qui sifflent pour communiquer.', 'Le mot décrit une qualité des animaux : c\'est un adjectif. « Des animaux » est masculin pluriel : charmants.'),

    // Palier 3 : saisie, sujets au pluriel et au féminin
    A('c11-ani-301', 3, T, 'Nous avons observé des gazelles', 'bondir', 'bondissant', 'au-dessus des hautes herbes.', 'Le mot montre une action et a un complément, « au-dessus des hautes herbes » : participe présent, invariable malgré « gazelles ».'),
    A('c11-ani-302', 3, T, 'Les vaches,', 'ruminer', 'ruminant', 'tranquillement, se reposent sous le chêne.', 'Le mot montre une action en cours, précisée par « tranquillement » : c\'est un participe présent, invariable.'),
    A('c11-ani-303', 3, T, 'Les fourmis sont des insectes', 'étonner', 'étonnants', ': elles portent des charges très lourdes.', 'Le mot décrit une qualité des insectes : c\'est un adjectif. « Des insectes » est masculin pluriel : étonnants.'),
    A('c11-ani-304', 3, T, 'Les chouettes, en', 'voler', 'volant', 'au ras des champs, ne font presque aucun bruit.', 'Après « en », c\'est un gérondif : le participe présent ne s\'accorde pas avec « les chouettes », même au féminin pluriel. On écrit en volant.'),
    A('c11-ani-305', 3, T, 'Les jeunes chevaux,', 'galoper', 'galopant', 'dans le pré, soulèvent la poussière.', 'Le mot montre une action et a un complément, « dans le pré » : c\'est un participe présent, invariable.'),
    A('c11-ani-306', 3, T, 'Les ailes des libellules sont', 'scintiller', 'scintillantes', 'au soleil.', 'Après « sont », le mot décrit une qualité des ailes : c\'est un adjectif, au féminin pluriel : scintillantes.'),
    A('c11-ani-307', 3, T, 'Les écolières, en', 'observer', 'observant', 'longuement la fourmilière, ont compris comment les ouvrières s\'organisent.', 'Après « en », c\'est un gérondif : le participe présent reste invariable, même avec « les écolières » au féminin pluriel. On écrit en observant.'),
    A('c11-ani-308', 3, T, 'Les histoires de la soigneuse sont', 'intéresser', 'intéressantes', ', surtout celle du bébé hippopotame.', 'Le mot décrit une qualité des histoires : c\'est un adjectif. « Les histoires » est féminin pluriel : intéressantes.'),
    A('c11-ani-309', 3, T, 'Les éléphants,', 'utiliser', 'utilisant', 'leur trompe, s\'aspergent d\'eau.', 'Le mot a un complément, « leur trompe » : c\'est un participe présent. Il ne s\'accorde pas avec « les éléphants ».'),
    A('c11-ani-310', 3, T, 'Le vétérinaire a fait des remarques très', 'encourager', 'encourageantes', 'sur la santé du poulain.', 'Le mot décrit une qualité des remarques : adjectif au féminin pluriel. Le e après le g garde le son doux : encourageantes.'),

    // Palier 4 : saisie, les paires qui changent d'orthographe
    A('c11-ani-401', 4, T, 'La longue marche jusqu\'au nid d\'aigle est', 'fatiguer', 'fatigante', 'pour les jambes.', 'Le mot décrit une qualité de la marche : c\'est l\'adjectif, qui s\'écrit sans u : fatigant, ici au féminin, fatigante.'),
    A('c11-ani-402', 4, T, 'En', 'fatiguer', 'fatiguant', 'le jeune chien avec la balle, tu l\'aideras à bien dormir.', 'Après « en », c\'est le participe présent : il garde le u de « fatiguer » et ne s\'accorde pas, en fatiguant.'),
    A('c11-ani-403', 4, T, 'Le jour', 'précéder', 'précédant', 'la naissance des agneaux, la brebis s\'éloigne du troupeau.', 'Le mot a un complément, « la naissance » : c\'est le participe présent, en -ant. L\'adjectif, lui, s\'écrit précédent.'),
    A('c11-ani-404', 4, T, 'La semaine', 'précéder', 'précédente', ', nous avions vu les premières hirondelles.', 'Le mot décrit la semaine, sans complément : c\'est l\'adjectif précédent, en -ent, accordé au féminin : précédente.'),
    A('c11-ani-405', 4, T, 'La soigneuse a donné des arguments', 'convaincre', 'convaincants', 'pour adopter deux chats ensemble.', 'Le mot décrit une qualité des arguments : c\'est l\'adjectif, écrit avec c : convaincant, ici au masculin pluriel.'),
    A('c11-ani-406', 4, T, 'En', 'convaincre', 'convainquant', 'ses parents, Nina a pu accueillir un lapin.', 'Après « en », c\'est le participe présent : il s\'écrit avec qu, comme « nous convainquons », et reste invariable.'),
    A('c11-ani-407', 4, T, 'Les dauphins,', 'communiquer', 'communiquant', 'par des sifflements, se reconnaissent de loin.', 'Le mot a un complément, « par des sifflements » : participe présent, avec qu comme « communiquer », et invariable.'),
    A('c11-ani-408', 4, T, 'Sous la colline, le terrier du blaireau compte plusieurs salles', 'communiquer', 'communicantes', '.', 'Le mot décrit les salles, sans complément : c\'est l\'adjectif, écrit avec c, communicant, ici au féminin pluriel.'),
    A('c11-ani-409', 4, T, 'Les journées de la vétérinaire sont longues et', 'fatiguer', 'fatigantes', ', mais elle adore son métier.', 'Après « sont », le mot décrit les journées : c\'est l\'adjectif, sans u : fatigant, au féminin pluriel, fatigantes.'),
    A('c11-ani-410', 4, T, 'Les cigognes étaient arrivées le soir', 'précéder', 'précédent', ', juste avant la pluie.', '« Le soir précédent » : le mot décrit le soir, sans complément. C\'est l\'adjectif en -ent, au masculin singulier.')
  ]);

  // conj-12 : toutes les cartes de conjugaison
  const Pr = LettresBank.form('conj-12', 'conj-present');
  const Im = LettresBank.form('conj-12', 'conj-imparfait');
  const Fu = LettresBank.form('conj-12', 'conj-futur');
  const E = LettresBank.form('conj-12', 'e-er');
  const C = LettresBank.form('conj-12', 'passe-compose');
  const D = LettresBank.form('conj-12', 'conditionnel');
  const O = LettresBank.form('conj-12', 'imperatif');
  const S = LettresBank.form('conj-12', 'passe-simple');
  const Q2 = LettresBank.form('conj-12', 'plus-que-parfait');
  const J2 = LettresBank.form('conj-12', 'subjonctif');
  const A2 = LettresBank.form('conj-12', 'participes');

  LettresBank.add('conj-12', [
    // Palier 1 : QCM, un temps par phrase
    Pr('c12-ani-101', 1, T, 'En ce moment, dans Le Vent dans les saules, la Taupe et le Rat', 'chercher', 'cherchent', 'un coin pour pique-niquer.', '« En ce moment » indique le présent. Avec « la Taupe et le Rat » (ils), un verbe en -er prend -ent : ils cherchent.', ['cherche', 'cherchaient', 'chercheront']),
    Im('c12-ani-102', 1, T, 'Quand mon grand-père était petit, il', 'garder', 'gardait', 'les oies de la ferme chaque été.', '« Quand mon grand-père était petit » et « chaque été » : une habitude passée, c\'est l\'imparfait. Avec « il », -ait.', ['garde', 'gardera', 'gardais']),
    Fu('c12-ani-103', 1, T, 'L\'été prochain, quand nous irons en Camargue, nous', 'voir', 'verrons', 'des flamants roses.', '« L\'été prochain » et « nous irons » annoncent le futur. « Voir » change de radical : nous verrons, avec -ons.', ['voyons', 'verrions', 'verront']),
    E('c12-ani-104', 1, T, 'Ce matin, le soigneur va', 'peigner', 'peigner', 'la crinière du poney.', 'Après le verbe « aller » (va), le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['peigné', 'peignait', 'peignez']),
    C('c12-ani-105', 1, T, 'Hier, nous avons', 'apercevoir', 'aperçu', 'un renard roux à l\'orée du bois.', '« Hier » et « avons » forment le passé composé. Le participe d\'« apercevoir » est « aperçu », avec une cédille et -u.', ['aperçus', 'aperçut', 'apercevoir']),
    D('c12-ani-106', 1, T, 'Si j\'avais un grand jardin, j\'', 'adopter', 'adopterais', 'deux tortues.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », la terminaison est -rais.', ['adopterai', 'adopte', 'adopterait']),
    O('c12-ani-107', 1, T, '', 'fermer', 'Ferme', 'la porte du poulailler, s\'il te plaît.', 'On donne un ordre poli à une personne qu\'on tutoie : impératif. Un verbe en -er n\'a pas de s : ferme.', ['Fermes', 'Fermer', 'Fermé']),
    S('c12-ani-108', 1, T, 'Soudain, l\'écureuil', 'sauter', 'sauta', 'sur une branche et disparut dans le feuillage.', '« Soudain » et « disparut » montrent une action brève du récit : passé simple. Avec « il », un verbe en -er fait -a.', ['sautait', 'sautera', 'sautat']),
    J2('c12-ani-109', 1, T, 'Il faut que tu', 'brosser', 'brosses', 'le poney après la balade.', '« Il faut que » demande le subjonctif. Avec « tu », un verbe en -er prend -es : que tu brosses.', ['brossais', 'brosseras', 'brossez']),
    Q2('c12-ani-110', 1, T, 'Quand la soigneuse est arrivée, le bébé girafe', EA, 'avait', 'déjà fait ses premiers pas.', '« Déjà » et « est arrivée » : les premiers pas ont eu lieu avant. Plus-que-parfait avec avoir : il avait fait.', ['était', 'avais', 'avaient']),

    // Palier 2 : saisie, toutes les cartes
    A2('c12-ani-201', 2, T, 'Le chien remue la queue en', 'voir', 'voyant', 'son maître revenir.', 'Après « en », c\'est un gérondif : le participe présent est invariable. « Voir » donne voyant, avec un y.'),
    Pr('c12-ani-202', 2, T, 'Regarde, les castors', 'construire', 'construisent', 'un barrage avec des branches !', '« Regarde » montre que l\'action a lieu maintenant : présent. « Construire » fait « ils construisent », avec -s- et -ent.'),
    Im('c12-ani-203', 2, T, 'Autrefois, les chevaux', 'tirer', 'tiraient', 'les charrues dans les champs.', '« Autrefois » indique un passé qui durait : imparfait. Avec « les chevaux » (ils), la terminaison est -aient.'),
    Fu('c12-ani-204', 2, T, 'Demain, quand le vétérinaire viendra, il', 'vacciner', 'vaccinera', 'les veaux.', '« Demain » et « viendra » annoncent le futur. On garde l\'infinitif et on ajoute -a : il vaccinera.'),
    C('c12-ani-205', 2, T, 'Ce matin, la cane a', 'conduire', 'conduit', 'ses canetons jusqu\'à la mare.', '« Ce matin » et l\'auxiliaire « a » forment le passé composé. Au féminin, « conduite » : le participe finit par -t.'),
    D('c12-ani-206', 2, T, 'Si nous avions des ailes, nous', 'voler', 'volerions', 'avec les oies sauvages.', '« Si nous avions » est à l\'imparfait : la suite est au conditionnel. Avec « nous », -rions : nous volerions.'),
    S('c12-ani-207', 2, T, 'Ce jour-là, les cigognes', 'arriver', 'arrivèrent', 'au village et s\'installèrent sur le clocher.', '« Ce jour-là » et « s\'installèrent » : récit au passé simple. Avec « elles », un verbe en -er fait -èrent.'),
    O('c12-ani-208', 2, T, '', 'prendre', 'Prenez', 'vos graines pour les canards, les enfants !', 'On s\'adresse à plusieurs enfants (« vos graines ») : impératif avec « vous ». « Prendre » fait prenez, sans sujet.'),
    J2('c12-ani-209', 2, T, 'Il faut que le poulain', 'aller', 'aille', 'au pré avec sa mère.', '« Il faut que » demande le subjonctif. « Aller » est irrégulier : qu\'il aille, avec -e.'),
    E('c12-ani-210', 2, T, 'Les élèves ont', 'dessiner', 'dessiné', 'les oiseaux du parc.', 'Après l\'auxiliaire avoir (ont), on écrit le participe passé : remplace par « vendu », c\'est -é.'),

    // Palier 3 : saisie, phrases plus riches
    Q2('c12-ani-301', 3, T, 'Quand le printemps est revenu, les marmottes', EA, 'étaient', 'déjà sorties de leur long sommeil.', 'Elles sont sorties avant le retour du printemps : plus-que-parfait. « Sortir » prend être : elles étaient sorties.'),
    D('c12-ani-302', 3, T, 'À ta place, je', 'prendre', 'prendrais', 'le petit chat noir, il est si câlin !', '« À ta place » donne un conseil : conditionnel. Avec « je », la terminaison est -rais : je prendrais.'),
    Fu('c12-ani-303', 3, T, 'Quand ils seront grands, ces louveteaux', 'courir', 'courront', 'avec la meute dans la forêt.', '« Quand ils seront grands » annonce le futur. « Courir » prend deux r au futur : ils courront.'),
    Im('c12-ani-304', 3, T, 'Quand nous habitions près de la forêt, nous', 'entendre', 'entendions', 'les chouettes chaque nuit.', '« Quand nous habitions » et « chaque nuit » : une habitude passée, c\'est l\'imparfait. Avec « nous », -ions.'),
    S('c12-ani-305', 3, T, 'Tout à coup, les éléphants', 'prendre', 'prirent', 'le chemin de la rivière.', '« Tout à coup » annonce une action soudaine du récit : passé simple. « Prendre » fait « ils prirent », en -irent.'),
    J2('c12-ani-306', 3, T, 'Le soigneur veut que les lionceaux', 'faire', 'fassent', 'une sieste après le repas.', '« Veut que » demande le subjonctif. « Faire » change de radical : qu\'ils fassent, avec -ent.'),
    Pr('c12-ani-307', 3, T, 'En ce moment, au refuge, vous', 'accueillir', 'accueillez', 'trois chiots très joueurs.', '« En ce moment » indique le présent. Avec « vous », « accueillir » se termine par -ez : vous accueillez.'),
    C('c12-ani-308', 3, T, 'Hier, la soigneuse a', 'ouvrir', 'ouvert', 'la volière pour nourrir les perruches.', '« Hier » et l\'auxiliaire « a » forment le passé composé. Le participe d\'« ouvrir » est « ouvert », en -ert.'),
    A2('c12-ani-309', 3, T, 'Les grillons,', 'chanter', 'chantant', 'toute la nuit, animent le jardin en été.', 'Le mot a un complément, « toute la nuit » : c\'est un participe présent, invariable malgré « les grillons ».'),
    E('c12-ani-310', 3, T, 'Sans faire de bruit, nous avons essayé d\'', 'approcher', 'approcher', 'les biches.', 'Après « essayé de », le verbe reste à l\'infinitif, même si « avons » est tout près : remplace par « vendre », c\'est -er.'),

    // Palier 4 : saisie, pièges
    Fu('c12-ani-401', 4, T, 'Demain, c\'est promis, j\'', 'emmener', 'emmènerai', 'mon petit frère voir les poneys et nous leur donnerons des carottes.', '« Demain, c\'est promis » et « donnerons » : futur certain. Avec « je », -rai sans s ; le e du radical prend un accent grave : emmènerai.'),
    D('c12-ani-402', 4, T, 'Si nous avions un grand jardin, je', 'vouloir', 'voudrais', 'adopter deux lapins nains.', '« Si nous avions » est à l\'imparfait : la suite est au conditionnel. « Vouloir » change de radical, voudr-, et avec « je » on écrit -rais, pas -rai.'),
    Im('c12-ani-403', 4, T, 'Chaque été, il y a longtemps, mes cousins et moi', 'observer', 'observions', 'les castors au bord de la rivière.', '« Il y a longtemps » et « chaque été » : imparfait d\'habitude. « Mes cousins et moi », c\'est « nous » : -ions.'),
    Pr('c12-ani-404', 4, T, 'En ce moment, chaque matin, le fermier', 'appeler', 'appelle', 'ses vaches pour la traite.', '« En ce moment » indique le présent. « Appeler » double le l devant un e muet : il appelle.'),
    S('c12-ani-405', 4, T, 'Alors, le faon', 'venir', 'vint', 'boire au ruisseau, puis il repartit dans les bois.', '« Alors » et « repartit » marquent des actions du récit : passé simple. « Venir » fait « il vint », en -int.'),
    O('c12-ani-406', 4, T, 'Ces graines sont pour les poules :', 'lancer', 'lances', '-en une poignée près du poulailler, Tom.', 'On parle à Tom : impératif. Devant « en », un verbe en -er prend un s pour la liaison : lances-en.'),
    J2('c12-ani-407', 4, T, 'Avant que vous', 'partir', 'partiez', 'du parc, allez dire au revoir aux loutres.', '« Avant que » demande le subjonctif. Avec « vous », la terminaison est -iez : que vous partiez.'),
    Q2('c12-ani-408', 4, T, 'Quand nous sommes arrivés, la lionne et ses petits', EA, 'étaient', 'déjà partis se reposer à l\'ombre.', '« La lionne et ses petits » = ils. « Partir » prend être : ils étaient partis, avant notre arrivée.'),
    A2('c12-ani-409', 4, T, 'Les petites chèvres, très', 'obéir', 'obéissantes', ', suivent la bergère partout.', '« Très » montre une qualité : c\'est un adjectif, accordé avec « les petites chèvres », au féminin pluriel : obéissantes.'),
    C('c12-ani-410', 4, T, 'Hier soir, les vaches sont', 'rentrer', 'rentrées', 'seules à l\'étable.', 'Passé composé avec être : le participe s\'accorde avec « les vaches », féminin pluriel : rentrées.')
  ]);
})();
