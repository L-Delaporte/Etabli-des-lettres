/** Thème voyages : phrases des terres 1 à 4 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'voyages';
  const P = LettresBank.form('conj-1', 'conj-present');
  const I = LettresBank.form('conj-2', 'conj-imparfait');
  const F = LettresBank.form('conj-3', 'conj-futur');
  const E = LettresBank.form('conj-4', 'e-er');

  LettresBank.add('conj-1', [
    // Palier 1 : QCM, verbes en -er, dont -cer et -ger avec nous
    P('c1-voy-101', 1, T, 'Chaque été, nous', 'voyager', 'voyageons', 'en train jusqu\'à Marseille.', '« Chaque été » montre une habitude : c\'est le présent. Avec « nous », on garde le e après le g pour le son doux : nous voyageons.', ['voyagons', 'voyageont', 'voyage']),
    P('c1-voy-102', 1, T, 'En ce moment, je', 'préparer', 'prépare', 'ma valise pour le voyage à Lisbonne.', '« En ce moment » indique le présent. Avec « je », les verbes en -er prennent la terminaison -e : je prépare.', ['prépares', 'préparent', 'préparerai']),
    P('c1-voy-103', 1, T, 'Regarde : par le hublot, tu', 'admirer', 'admires', 'les sommets enneigés des Alpes.', '« Regarde » montre que l\'action se passe maintenant : c\'est le présent. Avec « tu », la terminaison est -es.', ['admire', 'admirent', 'admirais']),
    P('c1-voy-104', 1, T, 'Chaque matin, Phileas Fogg', 'quitter', 'quitte', 'sa maison à heure fixe.', '« Chaque matin » montre une habitude : c\'est le présent. Le sujet « Phileas Fogg » est comme « il » : -e.', ['quittes', 'quittent', 'quitté']),
    P('c1-voy-105', 1, T, 'Aujourd\'hui, nous', 'commencer', 'commençons', 'la visite de Rome par le Colisée.', '« Aujourd\'hui » indique le présent. Avec « nous », on ajoute -ons et une cédille pour garder le son [s] : nous commençons.', ['commencons', 'commençont', 'commencez']),
    P('c1-voy-106', 1, T, 'Depuis ce matin, vous', 'marcher', 'marchez', 'sur les sentiers des Pyrénées.', '« Depuis ce matin » : l\'action dure encore maintenant, c\'est le présent. Avec « vous », la terminaison est -ez.', ['marcher', 'marchent', 'marché']),
    P('c1-voy-107', 1, T, 'En ce moment, les voyageurs', 'chercher', 'cherchent', 'le numéro du quai sur le grand panneau.', '« En ce moment » indique le présent. Avec « les voyageurs », comme avec « ils », la terminaison est -ent.', ['cherche', 'cherchez', 'chercheront']),
    P('c1-voy-108', 1, T, 'À chaque voyage, nous', 'échanger', 'échangeons', 'des cartes postales avec nos cousins.', '« À chaque voyage » montre une habitude : présent. Avec « nous », on garde le e après le g : nous échangeons.', ['échangons', 'échangeont', 'échangez']),
    P('c1-voy-109', 1, T, 'Écoute : dans la gare, une voix', 'annoncer', 'annonce', 'le départ du train pour Lyon.', '« Écoute » montre que cela se passe maintenant : c\'est le présent. Le sujet « une voix » est comme « elle » : -e.', ['annonces', 'annoncent', 'annonçait']),
    P('c1-voy-110', 1, T, 'Tous les étés, mes grands-parents', 'visiter', 'visitent', 'une nouvelle ville d\'Europe.', '« Tous les étés » montre une habitude : présent. Avec « mes grands-parents », comme avec « ils », la terminaison est -ent.', ['visite', 'visitez', 'visitons']),

    // Palier 2 : saisie, verbes en -er à toutes les personnes et verbes comme « finir »
    P('c1-voy-201', 2, T, 'Chaque soir, tu', 'raconter', 'racontes', 'ta journée dans un carnet de voyage que tu illustres.', '« Tu illustres », au présent, montre le présent. Avec « tu », les verbes en -er se terminent par -es.'),
    P('c1-voy-202', 2, T, 'En été, les champs de lavande', 'fleurir', 'fleurissent', 'en Provence.', '« En été » dit ce qui arrive chaque année : présent. « Fleurir » se conjugue comme « finir » ; avec un sujet pluriel : -issent.'),
    P('c1-voy-203', 2, T, 'À chaque vol, nous', 'choisir', 'choisissons', 'un film sur le petit écran : nous adorons ce moment !', '« Nous adorons », au présent, montre le présent. « Choisir » se conjugue comme « finir » : nous choisissons.'),
    P('c1-voy-204', 2, T, 'Aujourd\'hui, après six heures de marche, vous', 'finir', 'finissez', 'enfin la randonnée au sommet du volcan.', '« Aujourd\'hui » indique le présent. « Finir » est du 2e groupe ; avec « vous », la terminaison est -issez.'),
    P('c1-voy-205', 2, T, 'En ce moment, à Amsterdam, je', 'rouler', 'roule', 'à vélo le long des canaux chaque matin.', '« En ce moment » indique le présent. Avec « je », les verbes en -er se terminent par -e : je roule.'),
    P('c1-voy-206', 2, T, 'Regarde par le hublot : depuis une heure, l\'avion', 'survoler', 'survole', 'l\'océan Atlantique.', '« Regarde » montre que cela se passe maintenant : présent. Avec « l\'avion » (il), on écrit -e : il survole.'),
    P('c1-voy-207', 2, T, 'Regarde : le train', 'ralentir', 'ralentit', 'à l\'approche de la gare.', '« Regarde » montre que cela se passe maintenant : présent. « Ralentir » se conjugue comme « finir » : il ralentit, avec un t.'),
    P('c1-voy-208', 2, T, 'En ce moment, au bord de la source, tu', 'remplir', 'remplis', 'ta gourde avant de reprendre la randonnée.', '« En ce moment » indique le présent. « Remplir » se conjugue comme « finir » ; avec « tu », la terminaison est -is.'),
    P('c1-voy-209', 2, T, 'Chaque printemps, les cerisiers du Japon', 'attirer', 'attirent', 'des visiteurs du monde entier.', '« Chaque printemps » montre une habitude : présent. Le sujet « les cerisiers » est au pluriel : la terminaison est -ent.'),
    P('c1-voy-210', 2, T, 'Chaque matin, le guide', 'réunir', 'réunit', 'le groupe devant l\'hôtel, puis nous partons.', '« Nous partons », au présent, montre le présent. « Réunir » se conjugue comme « finir » : il réunit.'),

    // Palier 3 : saisie, verbes fréquents du 3e groupe
    P('c1-voy-301', 3, T, 'Aujourd\'hui, comme la mer est calme, nous', 'prendre', 'prenons', 'le ferry de Marseille pour la Corse.', '« Aujourd\'hui » indique le présent. « Prendre » perd son d avec « nous » : nous prenons, avec un seul n.'),
    P('c1-voy-302', 3, T, 'Chaque été, mes cousins', 'venir', 'viennent', 'camper avec nous au bord du lac, et nous les attendons !', '« Nous les attendons », au présent, montre le présent. « Venir » change de radical : ils viennent.'),
    P('c1-voy-303', 3, T, 'Regarde : du haut de Montmartre, on', 'voir', 'voit', 'toute la ville et la tour Eiffel qui scintille.', '« Regarde » montre que cela se passe maintenant : présent. Avec « on », comme avec « il », « voir » donne : on voit.'),
    P('c1-voy-304', 3, T, 'En ce moment, pour préparer notre séjour, je', 'lire', 'lis', 'un guide passionnant sur les volcans d\'Islande.', '« En ce moment » indique le présent. Avec « je », « lire » se termine par -s : je lis.'),
    P('c1-voy-305', 3, T, 'Depuis hier, vous', 'être', 'êtes', 'en vacances à Lisbonne, et vous en profitez.', '« Vous en profitez », au présent, montre que cela dure encore. « Être » est irrégulier : vous êtes.'),
    P('c1-voy-306', 3, T, 'Aujourd\'hui, à l\'escale, tu', 'écrire', 'écris', 'une carte postale à ta grand-mère.', '« Aujourd\'hui » indique le présent. Avec « tu », « écrire » se termine par -s : tu écris.'),
    P('c1-voy-307', 3, T, 'Regarde : après la randonnée, les marcheurs', 'boire', 'boivent', 'beaucoup d\'eau fraîche.', '« Regarde » montre que cela se passe maintenant : présent. Au pluriel, « boire » donne : ils boivent.'),
    P('c1-voy-308', 3, T, 'Chaque fois que je prends le train de nuit, je', 'dormir', 'dors', 'sur la couchette du haut.', '« Chaque fois que je prends » montre une habitude au présent. « Dormir » perd son m avec « je » : je dors.'),
    P('c1-voy-309', 3, T, 'Aujourd\'hui, grâce à ses voyages, ma tante', 'savoir', 'sait', 'dire bonjour en six langues.', '« Aujourd\'hui » indique le présent. « Savoir » change de radical : je sais, il sait ; avec « ma tante » (elle) : sait.'),
    P('c1-voy-310', 3, T, 'Maintenant, nous', 'pouvoir', 'pouvons', 'embarquer : la porte est ouverte.', '« Maintenant » indique le présent. Avec « nous », « pouvoir » garde son radical pouv- et prend -ons : nous pouvons.'),

    // Palier 4 : saisie, pièges (appeler, jeter, acheter, lever, -yer, vous faites, ils vont, je peux)
    P('c1-voy-401', 4, T, 'Je viens d\'arriver à l\'hôtel : j\'', 'appeler', 'appelle', 'mes parents pour les rassurer.', '« Je viens d\'arriver » est au présent. « Appeler » double le l devant un e muet : j\'appelle.'),
    P('c1-voy-402', 4, T, 'Regarde, au bord du lac, Léo', 'jeter', 'jette', 'des cailloux pour faire des ricochets.', '« Regarde » montre que l\'action se passe maintenant : présent. « Jeter » double le t devant un e muet : il jette.'),
    P('c1-voy-403', 4, T, 'Dans chaque ville que je visite, j\'', 'acheter', 'achète', 'un petit aimant pour le frigo.', '« Que je visite », au présent, montre le présent. « Acheter » prend un accent grave devant un e muet : j\'achète.'),
    P('c1-voy-404', 4, T, 'Chaque fois que le guide compte le groupe, Lina', 'lever', 'lève', 'la main.', '« Chaque fois que le guide compte » montre une habitude au présent. « Lever » prend un accent grave : elle lève.'),
    P('c1-voy-405', 4, T, 'En ce moment, l\'agent de la gare', 'nettoyer', 'nettoie', 'les vitres du train.', '« En ce moment » indique le présent. Les verbes en -oyer changent le y en i devant un e muet : il nettoie.'),
    P('c1-voy-406', 4, T, 'En ce moment, vous', 'faire', 'faites', 'la queue pour monter dans le téléphérique.', '« En ce moment » indique le présent. « Faire » est irrégulier avec « vous » : vous faites, et jamais « vous faisez ».'),
    P('c1-voy-407', 4, T, 'Quand vous arrivez à Madrid, vous', 'dire', 'dites', '« hola » au chauffeur de taxi.', 'Le verbe « arrivez » est au présent, le second aussi. « Dire » est irrégulier avec « vous » : vous dites, pas « disez ».'),
    P('c1-voy-408', 4, T, 'Chaque été, mes voisins', 'aller', 'vont', 'en Grèce en bateau, et ils reviennent bronzés.', '« Ils reviennent », au présent, montre le présent. « Aller » est irrégulier : avec un sujet pluriel, ils vont.'),
    P('c1-voy-409', 4, T, 'À chaque étape, tu', 'envoyer', 'envoies', 'une photo du paysage à tes amis, qui te répondent vite.', '« Qui te répondent », au présent, montre le présent. Le y d\'« envoyer » devient i devant un e muet : tu envoies.'),
    P('c1-voy-410', 4, T, 'Maintenant que j\'ai ce passeport, je', 'pouvoir', 'peux', 'voyager dans de nombreux pays.', '« Maintenant » indique le présent. Avec « je », « pouvoir » change de radical et finit par x : je peux.')
  ]);

  LettresBank.add('conj-2', [
    // Palier 1 : QCM, verbes en -er à toutes les personnes
    I('c2-voy-101', 1, T, 'Autrefois, les voyageurs', 'traverser', 'traversaient', 'l\'océan en bateau pendant des semaines.', '« Autrefois » indique un passé qui durait : c\'est l\'imparfait. Avec « les voyageurs » (ils), la terminaison est -aient.', ['traversait', 'traversent', 'traverseront']),
    I('c2-voy-102', 1, T, 'Quand j\'étais petit, je', 'collectionner', 'collectionnais', 'les tickets de métro de chaque ville.', '« Quand j\'étais petit » parle d\'une habitude passée : imparfait. Avec « je », la terminaison est -ais.', ['collectionnait', 'collectionne', 'collectionnerai']),
    I('c2-voy-103', 1, T, 'À cette époque, le train à vapeur', 'siffler', 'sifflait', 'en entrant dans chaque gare.', '« À cette époque » indique un passé qui se répétait : imparfait. Avec « le train » (il), la terminaison est -ait.', ['sifflaient', 'siffle', 'sifflera']),
    I('c2-voy-104', 1, T, 'Quand tu étais petite, tu', 'dessiner', 'dessinais', 'des avions sur toutes tes feuilles.', '« Quand tu étais petite » parle d\'une habitude passée : imparfait. Avec « tu », la terminaison est -ais, avec un s.', ['dessinait', 'dessines', 'dessineras']),
    I('c2-voy-105', 1, T, 'Autrefois, chaque été, nous', 'camper', 'campions', 'au bord d\'un lac suédois.', '« Autrefois, chaque été » montre une habitude passée : imparfait. Avec « nous », la terminaison est -ions.', ['campiez', 'campons', 'camperons']),
    I('c2-voy-106', 1, T, 'Il y a longtemps, vous', 'explorer', 'exploriez', 'les ruelles de Marrakech chaque été.', '« Il y a longtemps » et « chaque été » : une habitude passée, c\'est l\'imparfait. Avec « vous », la terminaison est -iez.', ['explorions', 'explorez', 'explorerez']),
    I('c2-voy-107', 1, T, 'Au Moyen Âge, les pèlerins', 'marcher', 'marchaient', 'des mois pour arriver à Saint-Jacques-de-Compostelle.', '« Au Moyen Âge » décrit une habitude d\'autrefois : imparfait. Avec « les pèlerins » (ils), la terminaison est -aient.', ['marchait', 'marchent', 'marcheront']),
    I('c2-voy-108', 1, T, 'Autrefois, ma grand-mère', 'voyager', 'voyageait', 'en 2 CV à travers l\'Espagne.', '« Autrefois » indique l\'imparfait. Avec « elle », -ait ; on garde le e après le g pour le son doux : voyageait.', ['voyageaient', 'voyage', 'voyagera']),
    I('c2-voy-109', 1, T, 'Quand il était enfant, mon père', 'rêver', 'rêvait', 'de prendre l\'Orient-Express.', '« Quand il était enfant » décrit un passé qui durait : imparfait. Avec « mon père » (il), la terminaison est -ait.', ['rêvais', 'rêve', 'rêvera']),
    I('c2-voy-110', 1, T, 'Chaque été, quand j\'étais enfant, j\'', 'aimer', 'aimais', 'regarder les avions décoller.', '« Quand j\'étais enfant » parle d\'une habitude passée : imparfait. Avec « je », la terminaison est -ais : j\'aimais.', ['aimait', 'aime', 'aimerai']),

    // Palier 2 : saisie, verbes des 2e et 3e groupes
    I('c2-voy-201', 2, T, 'Autrefois, le trajet de Paris à Marseille', 'prendre', 'prenait', 'plusieurs jours en diligence.', '« Autrefois » indique l\'imparfait. On part de « nous prenons » : radical pren-, et -ait avec « le trajet » (il).'),
    I('c2-voy-202', 2, T, 'Quand nous étions petits, nous', 'finir', 'finissions', 'chaque randonnée par un pique-nique.', '« Quand nous étions petits » : habitude passée, imparfait. On part de « nous finissons » : radical finiss-, puis -ions.'),
    I('c2-voy-203', 2, T, 'À cette époque, les marins', 'suivre', 'suivaient', 'les étoiles pour se repérer en mer.', '« À cette époque » indique l\'imparfait. On part de « nous suivons » : radical suiv-, et -aient avec « les marins ».'),
    I('c2-voy-204', 2, T, 'Autrefois, je', 'faire', 'faisais', 'toujours ma valise au dernier moment.', '« Autrefois » et « toujours » : une habitude passée, imparfait. On part de « nous faisons » : je faisais.'),
    I('c2-voy-205', 2, T, 'Quand il était petit, Hugo', 'dormir', 'dormait', 'pendant tous les trajets en voiture.', '« Quand il était petit » indique l\'imparfait. On part de « nous dormons » : radical dorm-, et -ait avec « Hugo ».'),
    I('c2-voy-206', 2, T, 'Chaque été, il y a longtemps, vous', 'partir', 'partiez', 'camper en Bretagne.', '« Il y a longtemps » et « chaque été » : habitude passée, imparfait. Radical de « nous partons », part-, puis -iez.'),
    I('c2-voy-207', 2, T, 'Quand tu étais petit, tu', 'choisir', 'choisissais', 'la place près de la fenêtre.', '« Quand tu étais petit » indique l\'imparfait. On part de « nous choisissons » : radical choisiss-, puis -ais.'),
    I('c2-voy-208', 2, T, 'Autrefois, les habitants du village', 'venir', 'venaient', 'chercher le courrier à la gare.', '« Autrefois » indique l\'imparfait. On part de « nous venons » : radical ven-, et -aient avec « les habitants ».'),
    I('c2-voy-209', 2, T, 'Quand ma mère était étudiante, elle', 'écrire', 'écrivait', 'des lettres à ses amis du monde entier.', '« Quand ma mère était étudiante » indique l\'imparfait. On part de « nous écrivons » : elle écrivait.'),
    I('c2-voy-210', 2, T, 'Il y a cent ans, peu de familles', 'connaître', 'connaissaient', 'les voyages en avion.', '« Il y a cent ans » décrit un état passé : imparfait. On part de « nous connaissons » : radical connaiss-, puis -aient.'),

    // Palier 3 : saisie, être et avoir, -cer et -ger, -ier et -yer avec nous et vous
    I('c2-voy-301', 3, T, 'Autrefois, la gare de mon village', 'être', 'était', 'toute petite et entourée de champs.', '« Autrefois » indique l\'imparfait. « Être » est le seul verbe dont l\'imparfait ne se forme pas à partir de « nous …ons » : radical ét-, puis -ait, elle était.'),
    I('c2-voy-302', 3, T, 'À cette époque, nous', 'avoir', 'avions', 'une vieille caravane bleue.', '« À cette époque » indique l\'imparfait. On part de « nous avons » : radical av-, puis -ions : nous avions.'),
    I('c2-voy-303', 3, T, 'Chaque été, il y a longtemps, nous', 'étudier', 'étudiions', 'la carte avant chaque randonnée.', 'Habitude passée : imparfait. Le radical « étudi- » finit par i, puis vient -ions : deux i, nous étudiions.'),
    I('c2-voy-304', 3, T, 'Autrefois, vous', 'oublier', 'oubliiez', 'votre brosse à dents dans chaque hôtel.', '« Autrefois » indique l\'imparfait. Le radical « oubli- » finit par i, puis vient -iez : deux i, vous oubliiez.'),
    I('c2-voy-305', 3, T, 'Quand il était petit, mon cousin', 'commencer', 'commençait', 'chaque voyage en chantant dans la voiture.', '« Quand il était petit » indique l\'imparfait. Devant -ait, le c prend une cédille pour garder le son [s] : commençait.'),
    I('c2-voy-306', 3, T, 'Autrefois, les familles', 'manger', 'mangeaient', 'des sandwichs sur le quai de la gare.', '« Autrefois » indique l\'imparfait. Devant -aient, on garde le e après le g pour le son doux : ils mangeaient.'),
    I('c2-voy-307', 3, T, 'Il y a longtemps, nous', 'nettoyer', 'nettoyions', 'nos chaussures de marche après chaque sortie.', 'Habitude passée : imparfait. Le radical « nettoy- » finit par y, puis vient -ions : nous nettoyions.'),
    I('c2-voy-308', 3, T, 'Quand vous étiez en colonie, vous', 'envoyer', 'envoyiez', 'une lettre à vos parents chaque semaine.', '« Quand vous étiez en colonie » indique l\'imparfait. Radical « envoy- », puis -iez : un y suivi d\'un i, vous envoyiez.'),
    I('c2-voy-309', 3, T, 'Autrefois, les voyages en avion', 'être', 'étaient', 'beaucoup plus rares.', '« Autrefois » décrit un état passé : imparfait. « Être » prend le radical ét- ; avec un sujet pluriel : étaient.'),
    I('c2-voy-310', 3, T, 'Autrefois, nous', 'avancer', 'avancions', 'lentement sur les routes de montagne.', '« Autrefois » indique l\'imparfait. Devant -ions, le c se prononce déjà [s] : pas de cédille, nous avancions.'),

    // Palier 4 : saisie, pièges (habitude, sujet éloigné ou inversé, nous et vous mélangés)
    I('c2-voy-401', 4, T, 'Quand j\'étais petit, chaque été, mes parents et moi', 'partir', 'partions', 'vers la mer en train de nuit.', 'Habitude passée : imparfait. « Mes parents et moi », c\'est « nous » : la terminaison est -ions, nous partions.'),
    I('c2-voy-402', 4, T, 'Autrefois, ta sœur et toi', 'prendre', 'preniez', 'le car pour aller chez vos grands-parents.', '« Autrefois » indique l\'imparfait. « Ta sœur et toi », c\'est « vous » : radical pren-, puis -iez.'),
    I('c2-voy-403', 4, T, 'À cette époque, les porteurs de la gare, en casquette rouge,', 'porter', 'portaient', 'les malles des voyageurs.', '« À cette époque » indique l\'imparfait. Le sujet est loin : qui portait ? les porteurs (ils), donc -aient.'),
    I('c2-voy-404', 4, T, 'Autrefois, au port de Marseille,', 'accoster', 'accostaient', 'des paquebots venus du monde entier.', 'Le sujet est après le verbe : qui accostait ? des paquebots (ils). « Autrefois » indique l\'imparfait : -aient.'),
    I('c2-voy-405', 4, T, 'Quand nous habitions à Montréal, vous', 'venir', 'veniez', 'nous voir chaque hiver.', 'Habitude passée : imparfait. Le sujet du verbe est « vous », pas « nous » : la terminaison est -iez, vous veniez.'),
    I('c2-voy-406', 4, T, 'Chaque dimanche, autrefois, nous', 'aller', 'allions', 'saluer les bateaux sur le port.', '« Chaque dimanche, autrefois » : habitude passée, imparfait. On part de « nous allons » : radical all-, puis -ions.'),
    I('c2-voy-407', 4, T, 'À cette époque, l\'oncle de Sarah, qui parlait trois langues,', 'accompagner', 'accompagnait', 'des groupes en Italie.', 'Imparfait d\'habitude. Le sujet est loin du verbe : qui accompagnait ? l\'oncle de Sarah (il), donc -ait.'),
    I('c2-voy-408', 4, T, 'Il y a longtemps, chaque soir au refuge, les randonneurs', 'raconter', 'racontaient', 'des histoires de montagne autour du feu.', '« Il y a longtemps, chaque soir » : habitude passée, imparfait. Avec « les randonneurs » (ils) : -aient.'),
    I('c2-voy-409', 4, T, 'À cette époque, vous et moi, nous', 'faire', 'faisions', 'des cabanes au camping chaque été.', '« Vous et moi », c\'est « nous » : la terminaison est -ions. « À cette époque » indique l\'imparfait : nous faisions.'),
    I('c2-voy-410', 4, T, 'Quand j\'étais petite, je', 'croire', 'croyais', 'que les avions dormaient dans les nuages.', '« Quand j\'étais petite » indique l\'imparfait. On part de « nous croyons » : radical croy-, avec un y, puis -ais.')
  ]);

  LettresBank.add('conj-3', [
    // Palier 1 : QCM, verbes en -er
    F('c3-voy-101', 1, T, 'Demain, nous', 'visiter', 'visiterons', 'le château de Versailles.', '« Demain » indique le futur. On garde l\'infinitif « visiter » et on ajoute -ons : nous visiterons.', ['visiterions', 'visitions', 'visiteront']),
    F('c3-voy-102', 1, T, 'L\'été prochain, je', 'traverser', 'traverserai', 'le Canada en train.', '« L\'été prochain » indique le futur. Infinitif + -ai avec « je » : je traverserai, sans s à la fin.', ['traverserais', 'traversais', 'traversera']),
    F('c3-voy-103', 1, T, 'Dans quelques minutes, le docteur Fergusson', 'décoller', 'décollera', 'de Zanzibar.', '« Dans quelques minutes » indique le futur. Infinitif + -a avec « le docteur Fergusson » (il) : il décollera.', ['décollerait', 'décollait', 'décolleront']),
    F('c3-voy-104', 1, T, 'Dans dix ans, tu', 'parler', 'parleras', 'peut-être trois langues.', '« Dans dix ans » indique le futur. Infinitif + -as avec « tu » : tu parleras.', ['parlerais', 'parles', 'parlera']),
    F('c3-voy-105', 1, T, 'La semaine prochaine, vous', 'monter', 'monterez', 'en haut de la tour de Pise.', '« La semaine prochaine » indique le futur. Infinitif + -ez avec « vous » : vous monterez.', ['monteriez', 'montiez', 'monterons']),
    F('c3-voy-106', 1, T, 'Demain matin, les randonneurs', 'grimper', 'grimperont', 'jusqu\'au refuge.', '« Demain matin » indique le futur. Infinitif + -ont avec « les randonneurs » (ils) : ils grimperont.', ['grimperaient', 'grimpaient', 'grimpera']),
    F('c3-voy-107', 1, T, 'Quand tu seras grande, tu', 'piloter', 'piloteras', 'un avion de ligne.', '« Quand tu seras grande » parle de l\'avenir : futur. Infinitif + -as avec « tu » : tu piloteras.', ['piloterais', 'pilotes', 'pilotera']),
    F('c3-voy-108', 1, T, 'L\'an prochain, ma classe', 'voyager', 'voyagera', 'en Écosse.', '« L\'an prochain » indique le futur. Infinitif + -a avec « ma classe » (elle) : elle voyagera.', ['voyagerait', 'voyageait', 'voyageront']),
    F('c3-voy-109', 1, T, 'Demain, je', 'déguster', 'dégusterai', 'des gaufres à Bruxelles.', '« Demain » indique le futur. Infinitif + -ai avec « je » : je dégusterai ; -rais serait le conditionnel.', ['dégusterais', 'dégustais', 'dégusteras']),
    F('c3-voy-110', 1, T, 'Dans deux jours, nos correspondants anglais', 'arriver', 'arriveront', 'à la gare du Nord.', '« Dans deux jours » indique le futur. Infinitif + -ont avec un sujet pluriel : ils arriveront.', ['arriveraient', 'arrivaient', 'arrivera']),

    // Palier 2 : saisie, 2e groupe, verbes en -re, verbes en -ier et -ouer
    F('c3-voy-201', 2, T, 'Dans une heure, quand le ciel sera dégagé, nous', 'atterrir', 'atterrirons', 'à Rome.', '« Quand le ciel sera dégagé » est au futur. On garde l\'infinitif « atterrir » et on ajoute -ons : nous atterrirons.'),
    F('c3-voy-202', 2, T, 'L\'été prochain, quand tu partiras en Irlande, tu', 'écrire', 'écriras', 'un carnet de voyage illustré.', '« Quand tu partiras » est au futur. Le e final d\'« écrire » tombe : écrir- + -as, tu écriras.'),
    F('c3-voy-203', 2, T, 'Demain, quand il fera beau, les touristes', 'prendre', 'prendront', 'le bateau-mouche sur la Seine.', '« Quand il fera beau » est au futur. Le e final de « prendre » tombe : prendr- + -ont, ils prendront.'),
    F('c3-voy-204', 2, T, 'Demain soir, quand nous serons au refuge, je', 'jouer', 'jouerai', 'aux cartes avec les autres marcheurs.', '« Quand nous serons au refuge » est au futur. « Jouer » garde son e muet : je jouerai, avec -ai.'),
    F('c3-voy-205', 2, T, 'Quand il verra la mer, mon petit frère', 'crier', 'criera', 'de joie.', '« Quand il verra » parle de l\'avenir : futur. « Crier » garde son e muet : crier- + -a, il criera.'),
    F('c3-voy-206', 2, T, 'La semaine prochaine, quand vous réserverez, vous', 'choisir', 'choisirez', 'votre place dans l\'avion.', '« Quand vous réserverez » est au futur. Infinitif « choisir » + -ez avec « vous » : vous choisirez.'),
    F('c3-voy-207', 2, T, 'L\'hiver prochain, dès que la neige tombera, nous', 'descendre', 'descendrons', 'les pistes de ski en Suisse.', '« Dès que la neige tombera » est au futur. Le e final de « descendre » tombe : descendr- + -ons.'),
    F('c3-voy-208', 2, T, 'Demain, à Tokyo, quand nous partirons, mes parents', 'remercier', 'remercieront', 'notre hôte pour son accueil.', '« Quand nous partirons » est au futur. « Remercier » garde son e muet : remercier- + -ont.'),
    F('c3-voy-209', 2, T, 'Dès que le vent se calmera, le bateau', 'rejoindre', 'rejoindra', 'le port de Bastia.', '« Dès que le vent se calmera » est au futur. Le e final de « rejoindre » tombe : il rejoindra.'),
    F('c3-voy-210', 2, T, 'Demain, quand vous aurez ce plan, vous', 'réussir', 'réussirez', 'à trouver le musée sans vous perdre.', '« Quand vous aurez ce plan » est au futur. Infinitif « réussir » + -ez avec « vous » : vous réussirez.'),

    // Palier 3 : saisie, futurs irréguliers
    F('c3-voy-301', 3, T, 'Demain, quand le train arrivera, nous', 'être', 'serons', 'à Barcelone, prêts pour la visite.', '« Quand le train arrivera » est au futur. « Être » change de radical : ser-, puis -ons : nous serons.'),
    F('c3-voy-302', 3, T, 'Dans un mois, quand tu iras à la mairie, tu', 'avoir', 'auras', 'ton premier passeport.', '« Quand tu iras » est au futur. « Avoir » change de radical : aur-, puis -as : tu auras.'),
    F('c3-voy-303', 3, T, 'Dans trois jours, quand l\'école sera finie, j\'', 'aller', 'irai', 'à Venise.', '« Quand l\'école sera finie » est au futur. « Aller » change de radical : ir-, puis -ai : j\'irai.'),
    F('c3-voy-304', 3, T, 'Demain, quand vous aurez loué des vélos, vous', 'faire', 'ferez', 'le tour du lac.', '« Quand vous aurez loué » est au futur. « Faire » change de radical : fer-, puis -ez : vous ferez.'),
    F('c3-voy-305', 3, T, 'Dès que juillet arrivera, mes cousins du Québec', 'venir', 'viendront', 'chez nous pour l\'été.', '« Dès que juillet arrivera » est au futur. « Venir » change de radical : viendr-, puis -ont : ils viendront.'),
    F('c3-voy-306', 3, T, 'Demain, quand nous monterons dans la tour, tu', 'voir', 'verras', 'la ville de Prague.', '« Quand nous monterons » est au futur. « Voir » change de radical : verr-, avec deux r, puis -as.'),
    F('c3-voy-307', 3, T, 'Quand le brouillard sera parti, nous', 'pouvoir', 'pourrons', 'admirer le paysage.', '« Quand le brouillard sera parti » parle de l\'avenir : futur. Radical pourr-, avec deux r, puis -ons.'),
    F('c3-voy-308', 3, T, 'Dans un an, quand j\'aurai pris des cours, je', 'savoir', 'saurai', 'commander mon repas en espagnol.', '« Quand j\'aurai pris des cours » est au futur. « Savoir » change de radical : saur-, puis -ai : je saurai.'),
    F('c3-voy-309', 3, T, 'L\'an prochain, quand le départ sera donné, des milliers de coureurs', 'courir', 'courront', 'à travers New York.', '« Quand le départ sera donné » est au futur. « Courir » prend deux r au futur : courr-, puis -ont.'),
    F('c3-voy-310', 3, T, 'Demain, quand je serai à Athènes, j\'', 'envoyer', 'enverrai', 'une carte postale à mes grands-parents.', '« Quand je serai à Athènes » est au futur. « Envoyer » change de radical : enverr-, puis -ai : j\'enverrai.'),

    // Palier 4 : saisie, pièges (-rai ou -rais, sujet éloigné, nous et vous)
    F('c3-voy-401', 4, T, 'L\'an prochain, quand je serai en CM2, je', 'partir', 'partirai', 'en voyage scolaire à Londres.', '« Quand je serai en CM2 » annonce un futur certain : avec « je », c\'est -rai, sans s ; -rais serait le conditionnel.'),
    F('c3-voy-402', 4, T, 'Quand je serai grand, je', 'faire', 'ferai', 'le tour du monde en voilier.', '« Quand je serai grand » annonce le futur : radical fer-, puis -ai, sans s. « Je ferais » serait le conditionnel.'),
    F('c3-voy-403', 4, T, 'Demain, dès que j\'arriverai à la gare, j\'', 'acheter', 'achèterai', 'un billet pour Bordeaux.', '« Dès que j\'arriverai » est au futur. « Acheter » prend un accent grave : j\'achèterai, avec -ai, sans s.'),
    F('c3-voy-404', 4, T, 'Demain, quand nous visiterons Kyoto, le guide qui parle japonais', 'accompagner', 'accompagnera', 'notre groupe au temple.', '« Quand nous visiterons » est au futur. Le sujet est loin : qui accompagnera ? le guide (il), donc -a.'),
    F('c3-voy-405', 4, T, 'Quand vous arriverez à Nice, nous', 'être', 'serons', 'sur le quai pour vous accueillir.', '« Quand vous arriverez » annonce le futur. Le sujet de ce verbe est « nous » : ser- + -ons, nous serons.'),
    F('c3-voy-406', 4, T, 'Demain, quand le bus partira, ton frère et toi', 'avoir', 'aurez', 'les meilleures places.', '« Ton frère et toi », c\'est « vous ». « Quand le bus partira » est au futur : aur- + -ez, vous aurez.'),
    F('c3-voy-407', 4, T, 'Dans dix ans, mes amis et moi', 'voir', 'verrons', 'les aurores boréales en Norvège.', '« Dans dix ans » indique le futur. « Mes amis et moi », c\'est « nous » : verr- + -ons, nous verrons.'),
    F('c3-voy-408', 4, T, 'Demain, lorsque nous serons au sommet, je', 'prendre', 'prendrai', 'une photo du paysage.', '« Lorsque nous serons » annonce un futur certain : avec « je », -rai, sans s. Le e de « prendre » tombe.'),
    F('c3-voy-409', 4, T, 'Dès que le train arrivera, les voyageurs qui attendent sur le quai', 'monter', 'monteront', 'dans les wagons.', '« Dès que le train arrivera » annonce le futur. Le sujet est loin : qui montera ? les voyageurs (ils), donc -ont.'),
    F('c3-voy-410', 4, T, 'Dimanche prochain, quand la marée sera basse, je', 'courir', 'courrai', 'le long de la plage de Biarritz.', '« Quand la marée sera basse » est au futur. « Courir » prend deux r : courr- + -ai, sans s, je courrai.')
  ]);

  LettresBank.add('conj-4', [
    // Palier 1 : QCM, les quatre formes
    E('c4-voy-101', 1, T, 'Demain, Léa va', 'visiter', 'visiter', 'le musée du Prado à Madrid.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : on peut dire « va vendre », c\'est -er.', ['visité', 'visitait', 'visitez']),
    E('c4-voy-102', 1, T, 'Hier, mon oncle a', 'réserver', 'réservé', 'une chambre avec vue sur la mer.', 'Après l\'auxiliaire « a », c\'est le participe passé : on peut dire « a vendu », c\'est -é.', ['réserver', 'réservait', 'réservez']),
    E('c4-voy-103', 1, T, 'Autrefois, Gulliver', 'voyager', 'voyageait', 'en bateau comme médecin de marine.', '« Autrefois » indique l\'imparfait : on peut dire « il vendait », c\'est -ait avec « Gulliver » (il).', ['voyager', 'voyagé', 'voyagez']),
    E('c4-voy-104', 1, T, 'Aujourd\'hui, vous', 'porter', 'portez', 'un grand sac à dos pour la randonnée.', 'Le sujet est « vous » et l\'action se passe aujourd\'hui : on dirait « vous prenez », c\'est -ez.', ['porter', 'porté', 'portait']),
    E('c4-voy-105', 1, T, 'Tom aime', 'photographier', 'photographier', 'les monuments de chaque ville.', 'Après le verbe « aime », le second verbe reste à l\'infinitif : on peut dire « aime vendre », c\'est -er.', ['photographié', 'photographiait', 'photographiez']),
    E('c4-voy-106', 1, T, 'Le pilote a', 'annoncer', 'annoncé', 'l\'arrivée à Montréal.', 'Après l\'auxiliaire « a », c\'est le participe passé : on peut dire « a vendu », c\'est -é.', ['annoncer', 'annonçait', 'annoncez']),
    E('c4-voy-107', 1, T, 'Quand elle était petite, ma mère', 'adorer', 'adorait', 'les longs voyages en voiture.', '« Quand elle était petite » indique l\'imparfait : on peut dire « elle vendait », c\'est -ait.', ['adorer', 'adoré', 'adorez']),
    E('c4-voy-108', 1, T, 'Regardez : vous', 'approcher', 'approchez', 'du sommet !', 'Le sujet est « vous » et cela se passe maintenant : on dirait « vous prenez », c\'est donc -ez.', ['approcher', 'approché', 'approchait']),
    E('c4-voy-109', 1, T, 'Il faut un passeport pour', 'entrer', 'entrer', 'au Japon.', 'Après la préposition « pour », le verbe reste à l\'infinitif : on peut dire « pour vendre », c\'est -er.', ['entré', 'entrait', 'entrez']),
    E('c4-voy-110', 1, T, 'Ce matin, le guide nous a', 'expliquer', 'expliqué', 'l\'histoire du pont du Gard.', 'Après l\'auxiliaire « a », c\'est le participe passé : on peut dire « nous a vendu », c\'est -é.', ['expliquer', 'expliquait', 'expliquez']),

    // Palier 2 : saisie, -er ou -é
    E('c4-voy-201', 2, T, 'Au marché de Florence, nous avons', 'acheter', 'acheté', 'des souvenirs en cuir pour toute la famille.', 'Après l\'auxiliaire « avons », c\'est le participe passé : on peut dire « avons vendu », c\'est -é.'),
    E('c4-voy-202', 2, T, 'Mes parents veulent', 'explorer', 'explorer', 'les fjords de Norvège.', 'Après le verbe « veulent », le second verbe reste à l\'infinitif : on peut dire « veulent vendre », c\'est -er.'),
    E('c4-voy-203', 2, T, 'Tu as bien', 'ranger', 'rangé', 'ton billet de train dans ta poche.', 'Après l\'auxiliaire « as », même avec « bien » au milieu, c\'est le participe passé : « as vendu », c\'est -é.'),
    E('c4-voy-204', 2, T, 'Pour', 'admirer', 'admirer', 'le coucher du soleil, nous montons sur la colline.', 'Après la préposition « pour », le verbe reste à l\'infinitif : on peut dire « pour vendre », c\'est -er.'),
    E('c4-voy-205', 2, T, 'Entre Paris et Lille, le contrôleur a', 'vérifier', 'vérifié', 'les billets de tout le wagon.', 'Après l\'auxiliaire « a », c\'est le participe passé : on peut dire « a vendu », c\'est -é.'),
    E('c4-voy-206', 2, T, 'À midi, nous pouvons', 'déjeuner', 'déjeuner', 'sur une terrasse au bord du lac de Côme.', 'Après le verbe « pouvons », le second verbe reste à l\'infinitif : on peut dire « pouvons vendre », c\'est -er.'),
    E('c4-voy-207', 2, T, 'Ma correspondante allemande m\'a', 'envoyer', 'envoyé', 'une jolie carte postale.', 'Après l\'auxiliaire « a », c\'est le participe passé : on peut dire « m\'a vendu », c\'est -é.'),
    E('c4-voy-208', 2, T, 'Avant de', 'monter', 'monter', 'dans l\'avion, on montre sa carte d\'embarquement.', 'Après la préposition « de », le verbe reste à l\'infinitif : on peut dire « avant de vendre », c\'est -er.'),
    E('c4-voy-209', 2, T, 'Hier soir, nous avons', 'dîner', 'dîné', 'sur une terrasse à Athènes.', 'Après l\'auxiliaire « avons », c\'est le participe passé : on peut dire « avons vendu », c\'est -é.'),
    E('c4-voy-210', 2, T, 'Il faut', 'arriver', 'arriver', 'à l\'aéroport deux heures avant le vol.', 'Après « il faut », le verbe reste à l\'infinitif : on peut dire « il faut vendre », c\'est -er.'),

    // Palier 3 : saisie, -er, -é ou -ez
    E('c4-voy-301', 3, T, 'En ce moment, dans le train, vous', 'jouer', 'jouez', 'aux cartes avec vos cousins.', '« En ce moment » montre le présent. Avec « vous », la terminaison est -ez : on dirait « vous prenez ».'),
    E('c4-voy-302', 3, T, 'Après des semaines de préparation, l\'exploratrice a enfin', 'traverser', 'traversé', 'le désert du Sahara à dos de dromadaire.', '« Enfin » s\'intercale, mais le verbe suit l\'auxiliaire « a » : on peut dire « a enfin vendu », c\'est le participe passé -é.'),
    E('c4-voy-303', 3, T, 'Demain, si le temps le permet, nous allons tous', 'grimper', 'grimper', 'jusqu\'au cratère du volcan.', '« Tous » s\'intercale, mais le verbe suit « allons » : il reste à l\'infinitif. On peut dire « allons tous vendre », c\'est -er.'),
    E('c4-voy-304', 3, T, 'Chaque matin, vous', 'préparer', 'préparez', 'les sandwichs pendant que je remplis les gourdes.', '« Pendant que je remplis » est au présent : avec « vous », on écrit -ez. On dirait « vous prenez ».'),
    E('c4-voy-305', 3, T, 'Au camping, ma sœur et moi avons', 'rencontrer', 'rencontré', 'une famille très gentille venue du Portugal.', 'Le verbe suit l\'auxiliaire « avons » : c\'est le participe passé. On peut dire « avons vendu », c\'est -é.'),
    E('c4-voy-306', 3, T, 'Le guide nous demande de', 'rester', 'rester', 'ensemble devant le monument.', 'Après la préposition « de », le verbe reste à l\'infinitif : on peut dire « demande de vendre », c\'est -er.'),
    E('c4-voy-307', 3, T, 'En ce moment, depuis la fenêtre, vous', 'observer', 'observez', 'les gondoles qui glissent sur le Grand Canal.', '« En ce moment » et « qui glissent » montrent le présent. Avec « vous », c\'est -ez : on dirait « vous prenez ».'),
    E('c4-voy-308', 3, T, 'Avant le décollage, chaque passager a', 'attacher', 'attaché', 'sa ceinture.', 'Après l\'auxiliaire « a », c\'est le participe passé : on peut dire « a vendu », c\'est -é.'),
    E('c4-voy-309', 3, T, 'Le soir, quand la chaleur tombe, nous aimons', 'marcher', 'marcher', 'sans but dans les ruelles de Lisbonne.', 'Le verbe suit « aimons », un verbe conjugué : il reste à l\'infinitif. On peut dire « aimons vendre », c\'est -er.'),
    E('c4-voy-310', 3, T, 'Pendant leur long séjour en Asie, mes amis ont aussi', 'visiter', 'visité', 'la Grande Muraille de Chine.', '« Aussi » s\'intercale, mais le verbe suit l\'auxiliaire « ont » : on peut dire « ont aussi vendu », c\'est -é.'),

    // Palier 4 : saisie, les quatre formes avec des pièges
    E('c4-voy-401', 4, T, 'Autrefois, les voyageurs devaient', 'changer', 'changer', 'de cheval à chaque relais.', 'Malgré « autrefois », le verbe suit « devaient » : il reste à l\'infinitif. On peut dire « devaient vendre », c\'est -er.'),
    E('c4-voy-402', 4, T, 'En ce moment, avant de partir, vous', 'vérifier', 'vérifiez', 'que votre passeport est dans le sac.', '« En ce moment » montre le présent ; le sujet est « vous » : -ez. « Avant de » commande « partir », pas lui.'),
    E('c4-voy-403', 4, T, 'À cette époque, mon arrière-grand-père, qui avait appris le métier de marin,', 'naviguer', 'naviguait', 'sur les fleuves d\'Afrique.', 'Ne te laisse pas piéger par « avait appris » : le sujet de ce verbe est loin, c\'est « mon arrière-grand-père » (il). On peut dire « il vendait », c\'est -ait.'),
    E('c4-voy-404', 4, T, 'Ces cartes, quand vous partez en randonnée, vous les', 'emporter', 'emportez', 'toujours dans une pochette étanche.', '« Les » s\'intercale entre « vous » et le verbe, qui ne suit pas un auxiliaire : au présent, on dirait « vous les prenez », c\'est -ez.'),
    E('c4-voy-405', 4, T, 'Sans', 'hésiter', 'hésiter', ', nous avons choisi la plage.', 'Après la préposition « sans », le verbe reste à l\'infinitif : on peut dire « sans vendre », c\'est -er.'),
    E('c4-voy-406', 4, T, 'Enfant, mon père, que ses parents avaient inscrit au club de ski,', 'passer', 'passait', 'tous ses hivers dans les Alpes.', 'Ne te laisse pas piéger par « avaient inscrit » : le sujet de ce verbe est « mon père » (il), et « enfant » situe l\'habitude dans le passé. On dirait « il vendait », c\'est -ait.'),
    E('c4-voy-407', 4, T, 'Nous avons décidé de', 'loger', 'loger', 'chez l\'habitant à Hanoï.', 'Le verbe vient après la préposition « de », pas après « avons » : il reste à l\'infinitif, « de vendre », c\'est -er.'),
    E('c4-voy-408', 4, T, 'Le car a longtemps', 'rouler', 'roulé', 'sur une route de montagne.', 'Malgré « longtemps » au milieu, le verbe suit l\'auxiliaire « a » : on peut dire « a longtemps vendu », c\'est -é.'),
    E('c4-voy-409', 4, T, 'Chaque été, ta sœur et toi', 'camper', 'campez', 'au bord de l\'océan, où vous retrouvez vos amis.', '« Ta sœur et toi », c\'est « vous ». « Vous retrouvez » est au présent : on dirait « vous prenez », c\'est -ez.'),
    E('c4-voy-410', 4, T, 'Vous avez', 'photographier', 'photographié', 'le Mont-Saint-Michel au lever du soleil.', 'Le sujet est « vous », mais le verbe suit l\'auxiliaire « avez » : on dit « avez vendu », c\'est le participe passé -é.')
  ]);
})();
