/** Thème mystere : phrases des terres 1 à 4 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'mystere';
  const P = LettresBank.form('conj-1', 'conj-present');
  const I = LettresBank.form('conj-2', 'conj-imparfait');
  const F = LettresBank.form('conj-3', 'conj-futur');
  const E = LettresBank.form('conj-4', 'e-er');

  LettresBank.add('conj-1', [
    // Palier 1 : QCM, verbes en -er, dont -cer et -ger avec nous
    P('c1-mys-101', 1, T, 'En ce moment, Sherlock Holmes', 'observer', 'observe', 'les traces sous sa loupe.', '« En ce moment » indique le présent. Avec « Sherlock Holmes » (il), un verbe en -er prend -e : il observe.', ['observes', 'observent', 'observait']),
    P('c1-mys-102', 1, T, 'Chaque soir, nous', 'tracer', 'traçons', 'un plan du quartier.', 'C\'est une habitude au présent. Avec « nous », on ajoute -ons et une cédille garde le son [s] : nous traçons.', ['tracons', 'traçont', 'trace']),
    P('c1-mys-103', 1, T, 'Aujourd\'hui, tu', 'chercher', 'cherches', 'la clé du coffre dans le grenier.', '« Aujourd\'hui » indique le présent. Avec « tu », un verbe en -er prend la terminaison -es : tu cherches.', ['cherche', 'cherchent', 'cherchez']),
    P('c1-mys-104', 1, T, 'Depuis ce matin, nous', 'partager', 'partageons', 'les indices avec toute la classe.', 'Avec « nous », le présent prend -ons ; on garde le e après le g pour entendre « je » : nous partageons.', ['partagons', 'partageont', 'partage']),
    P('c1-mys-105', 1, T, 'Maintenant, vous', 'décoder', 'décodez', 'le message secret de grand-père.', '« Maintenant » indique le présent. Avec « vous », un verbe en -er prend la terminaison -ez : vous décodez.', ['décoder', 'décodé', 'décodent']),
    P('c1-mys-106', 1, T, 'Dans le salon, les enquêteurs', 'examiner', 'examinent', 'chaque empreinte avec patience.', 'L\'action se passe maintenant : présent. Avec « les enquêteurs » (ils), on écrit -ent : ils examinent.', ['examine', 'examines', 'examinons']),
    P('c1-mys-107', 1, T, 'Je', 'noter', 'note', 'chaque détail dans mon carnet à spirale.', 'Le verbe décrit une action d\'aujourd\'hui : présent. Avec « je », un verbe en -er prend -e : je note.', ['notes', 'notent', 'noté']),
    P('c1-mys-108', 1, T, 'Cette année, Léo', 'cacher', 'cache', 'chaque jour un mot codé dans la bibliothèque.', '« Cette année » indique le présent. Avec « Léo » (il), un verbe en -er prend la terminaison -e : il cache.', ['caches', 'cachent', 'cacher']),
    P('c1-mys-109', 1, T, 'Chaque samedi, nous', 'lancer', 'lançons', 'un nouveau jeu de piste dans le parc.', '« Chaque samedi » indique une habitude au présent. Avec « nous », on écrit -ons et une cédille : nous lançons.', ['lancons', 'lançont', 'lance']),
    P('c1-mys-110', 1, T, 'Pendant la récréation, nous', 'échanger', 'échangeons', 'nos codes secrets.', 'Avec « nous », le présent prend -ons ; on garde le e après le g pour entendre « je » : nous échangeons.', ['échangons', 'échangeont', 'échange']),

    // Palier 2 : saisie, verbes en -er et verbes comme « finir »
    P('c1-mys-201', 2, T, 'Regarde ! Avec sa lampe, Zoé', 'éclairer', 'éclaire', 'le fond du placard.', '« Regarde ! » montre que l\'action se passe maintenant : présent. Avec « Zoé » (elle), on écrit -e : elle éclaire.'),
    P('c1-mys-202', 2, T, 'Depuis une heure, vous', 'réfléchir', 'réfléchissez', 'à cette énigme, et vous approchez du but.', '« Vous approchez », au présent, montre que l\'action continue maintenant. « Réfléchir » est comme « finir » : vous réfléchissez.'),
    P('c1-mys-203', 2, T, 'Depuis lundi, le mystère', 'grandir', 'grandit', 'un peu plus chaque jour, et le quartier en parle.', '« Le quartier en parle », au présent, montre que ça dure encore. « Grandir » est comme « finir » : il grandit.'),
    P('c1-mys-204', 2, T, 'Depuis dix minutes, tu', 'rassembler', 'rassembles', 'les indices sur la table, et tu souris déjà.', '« Tu souris », au présent, montre que l\'action dure encore. Avec « tu », un verbe en -er prend -es : tu rassembles.'),
    P('c1-mys-205', 2, T, 'En ce moment, les enquêteurs', 'réunir', 'réunissent', 'leurs carnets dans la cabane.', '« En ce moment » indique le présent. « Réunir » est comme « finir » : avec « les enquêteurs », on écrit -issent.'),
    P('c1-mys-206', 2, T, 'Maintenant, je', 'choisir', 'choisis', 'la bonne clé parmi les trois.', '« Maintenant » indique le présent. « Choisir » se conjugue comme « finir » : avec « je », la terminaison est -is.'),
    P('c1-mys-207', 2, T, 'Actuellement, nous', 'interroger', 'interrogeons', 'le jardinier sur la brouette disparue.', '« Actuellement » indique le présent. Avec « nous », on garde le e après le g et on ajoute -ons : nous interrogeons.'),
    P('c1-mys-208', 2, T, 'Depuis la rentrée, Malo et Inès', 'vérifier', 'vérifient', 'chaque matin la boîte aux lettres secrète, et ils continuent.', '« Ils continuent », au présent, montre que l\'habitude dure encore. Avec « Malo et Inès » (ils), on écrit -ent.'),
    P('c1-mys-209', 2, T, 'Chut ! Tu', 'remplir', 'remplis', 'ton carnet d\'indices en silence.', '« Chut ! » montre que l\'action se passe maintenant : présent. Comme « finir », « remplir » fait -is avec « tu ».'),
    P('c1-mys-210', 2, T, 'Écoute ! Le vieux parquet', 'grincer', 'grince', 'sous les pattes du chat.', '« Écoute ! » montre que ça se passe maintenant : présent. Avec « le parquet » (il), un verbe en -er prend -e.'),

    // Palier 3 : saisie, verbes fréquents du 3e groupe
    P('c1-mys-301', 3, T, 'Maintenant, nous', 'être', 'sommes', 'sur la piste d\'un objet disparu.', '« Maintenant » indique le présent. « Être » est un verbe irrégulier : avec « nous », on écrit « sommes ».'),
    P('c1-mys-302', 3, T, 'Ça y est, tu', 'avoir', 'as', 'toutes les pièces du puzzle !', '« Ça y est » montre que c\'est vrai maintenant : présent. « Avoir » est irrégulier : avec « tu », on écrit « as ».'),
    P('c1-mys-303', 3, T, 'En ce moment, Nina', 'aller', 'va', 'à la bibliothèque chercher des énigmes.', '« En ce moment » indique le présent. « Aller » est irrégulier : avec « Nina » (elle), on écrit « va ».'),
    P('c1-mys-304', 3, T, 'Attends, je', 'prendre', 'prends', 'une photo de l\'empreinte mystérieuse.', '« Attends » montre que l\'action se fait maintenant : présent. « Prendre » garde son d : je prends, avec -ds.'),
    P('c1-mys-305', 3, T, 'De nos jours, beaucoup d\'enfants', 'lire', 'lisent', 'des romans d\'enquête.', '« De nos jours » indique le présent. « Lire » prend un s au pluriel : ils lisent, avec la terminaison -ent.'),
    P('c1-mys-306', 3, T, 'Avec cette loupe, regarde : on', 'voir', 'voit', 'très bien les lettres minuscules !', '« Regarde » montre que l\'action se passe maintenant : présent. Avec « on », « voir » fait « voit », avec un t.'),
    P('c1-mys-307', 3, T, 'Depuis ce matin, tu', 'écrire', 'écris', 'des messages à l\'encre invisible, et tu t\'amuses beaucoup.', '« Tu t\'amuses », au présent, montre que l\'action dure encore. Avec « tu », « écrire » fait « écris », avec un s.'),
    P('c1-mys-308', 3, T, 'Bonne nouvelle : en ce moment, mes cousins', 'venir', 'viennent', 'vers la cabane pour nous aider.', '« En ce moment » indique le présent. « Venir » double le n avec « ils » : ils viennent, avec -ent.'),
    P('c1-mys-309', 3, T, 'Depuis hier soir, Max', 'savoir', 'sait', 'qui a emprunté le vélo bleu.', '« Depuis hier soir » : il le sait encore maintenant, c\'est le présent. « Savoir » fait « sait » avec « il ».'),
    P('c1-mys-310', 3, T, 'Depuis le début de l\'enquête, nous', 'boire', 'buvons', 'du lait chaud à chaque pause, et nous adorons ça.', '« Nous adorons », au présent, montre que l\'habitude continue. « Boire » change de radical avec « nous » : nous buvons.'),

    // Palier 4 : saisie, pièges (appeler, jeter, acheter, -yer, vous faites, ils font, je peux)
    P('c1-mys-401', 4, T, 'En ce moment, j\'', 'appeler', 'appelle', 'mon équipe pour lui montrer l\'indice.', '« En ce moment » indique le présent. « Appeler » double le l devant un e muet : j\'appelle.'),
    P('c1-mys-402', 4, T, 'Regarde, Lou', 'jeter', 'jette', 'un coup d\'œil par le trou de la serrure.', '« Regarde » montre le présent. « Jeter » double le t devant un e muet : avec « Lou » (elle), elle jette.'),
    P('c1-mys-403', 4, T, 'En ce moment même, à la papeterie, j\'', 'acheter', 'achète', 'une loupe toute neuve.', '« En ce moment même » indique le présent. « Acheter » prend un accent grave devant un e muet : j\'achète.'),
    P('c1-mys-404', 4, T, 'Silence ! Le détective', 'soulever', 'soulève', 'lentement le tapis du salon.', '« Silence ! » montre que l\'action se passe maintenant. « Soulever » prend un accent grave devant un e muet : il soulève.'),
    P('c1-mys-405', 4, T, 'Regarde : depuis une heure, Amir', 'nettoyer', 'nettoie', 'la vieille boîte trouvée au grenier.', '« Regarde » montre que l\'action se passe maintenant : présent. Le y de « nettoyer » devient i devant un e muet : il nettoie.'),
    P('c1-mys-406', 4, T, 'Depuis lundi, les enquêteurs', 'envoyer', 'envoient', 'chaque jour un message codé, et ils attendent la réponse.', '« Ils attendent », au présent, montre que l\'habitude dure encore. Le y devient i devant -ent : ils envoient.'),
    P('c1-mys-407', 4, T, 'Actuellement, vous', 'faire', 'faites', 'des recherches sur la statue disparue.', '« Actuellement » indique le présent. « Faire » est irrégulier avec « vous » : on écrit « faites », sans -ez.'),
    P('c1-mys-408', 4, T, 'Si je comprends bien, vous', 'dire', 'dites', 'que la bague est dans le pot de fleurs ?', 'On parle de ce qui se dit maintenant : présent. « Dire » est irrégulier avec « vous » : on écrit « dites », pas -ez.'),
    P('c1-mys-409', 4, T, 'En ce moment, les enfants du club', 'faire', 'font', 'le tour du jardin avec des loupes.', '« En ce moment » indique le présent. « Faire » est irrégulier : avec « les enfants » (ils), on écrit « font ».'),
    P('c1-mys-410', 4, T, 'J\'ai trouvé le code : maintenant, je', 'pouvoir', 'peux', 'ouvrir le coffre !', '« Maintenant » indique le présent. « Pouvoir » est irrégulier : avec « je », on écrit « peux », avec un x.')
  ]);

  LettresBank.add('conj-2', [
    // Palier 1 : QCM, verbes en -er à toutes les personnes
    I('c2-mys-101', 1, T, 'Autrefois, les enquêteurs', 'utiliser', 'utilisaient', 'des pigeons pour envoyer leurs messages.', '« Autrefois » montre une habitude ancienne : imparfait. Avec « les enquêteurs » (ils), on écrit -aient.', ['utilisait', 'utilisent', 'utiliseront']),
    I('c2-mys-102', 1, T, 'Quand j\'étais petit, j\'', 'adorer', 'adorais', 'les livres de devinettes.', '« Quand j\'étais petit » indique un passé qui durait : imparfait. Avec « je », la terminaison est -ais.', ['adorait', 'adore', 'adorerai']),
    I('c2-mys-103', 1, T, 'À cette époque, tu', 'collectionner', 'collectionnais', 'les cartes de chasse au trésor.', '« À cette époque » indique un passé qui durait : imparfait. Avec « tu », on écrit -ais, avec un s.', ['collectionnait', 'collectionnes', 'collectionneras']),
    I('c2-mys-104', 1, T, 'Il y a longtemps, ce vieux phare', 'guider', 'guidait', 'les bateaux chaque nuit.', '« Il y a longtemps » et « chaque nuit » montrent une habitude passée : imparfait. Avec « il », on écrit -ait.', ['guidaient', 'guide', 'guidera']),
    I('c2-mys-105', 1, T, 'Chaque été, autrefois, nous', 'organiser', 'organisions', 'un jeu de piste dans la forêt.', '« Autrefois » et « chaque été » montrent une habitude passée : imparfait. Avec « nous », on écrit -ions.', ['organisons', 'organisiez', 'organiserons']),
    I('c2-mys-106', 1, T, 'Quand vous étiez enfants, vous', 'deviner', 'deviniez', 'toutes les énigmes de grand-mère.', '« Quand vous étiez enfants » indique un passé qui durait : imparfait. Avec « vous », on écrit -iez.', ['devinions', 'devinez', 'devinerez']),
    I('c2-mys-107', 1, T, 'Autrefois, Mamie', 'cacher', 'cachait', 'ses lettres dans une boîte à biscuits.', '« Autrefois » indique une habitude passée : imparfait. Avec « Mamie » (elle), la terminaison est -ait.', ['cachais', 'cache', 'cachera']),
    I('c2-mys-108', 1, T, 'Quand j\'étais dans mon ancienne école, les élèves', 'échanger', 'échangeaient', 'des messages codés à la récré.', '« Quand j\'étais » : un passé qui durait, c\'est l\'imparfait. Avec « ils », on écrit -aient, après le e du g.', ['échangeait', 'échangent', 'échangeront']),
    I('c2-mys-109', 1, T, 'À l\'époque des chevaliers, on', 'garder', 'gardait', 'les trésors dans des coffres en bois.', '« À l\'époque des chevaliers » parle d\'un passé lointain qui durait : imparfait. Avec « on », on écrit -ait.', ['gardaient', 'garde', 'gardera']),
    I('c2-mys-110', 1, T, 'Lorsque nous habitions à la mer, nous', 'ramasser', 'ramassions', 'des coquillages pour décorer notre cabane secrète.', '« Lorsque nous habitions » indique un passé qui durait : imparfait. Avec « nous », la terminaison est -ions.', ['ramassons', 'ramassiez', 'ramasserons']),

    // Palier 2 : saisie, verbes des 2e et 3e groupes
    I('c2-mys-201', 2, T, 'Autrefois, le vieux jardinier', 'connaître', 'connaissait', 'toutes les aventures d\'Arsène Lupin.', '« Autrefois » indique un état qui durait : imparfait. On part de « nous connaissons » : il connaissait, avec -ait.'),
    I('c2-mys-202', 2, T, 'Quand il était petit, Hugo', 'finir', 'finissait', 'toujours ses énigmes avant le goûter.', '« Quand il était petit » montre une habitude passée : imparfait. On part de « nous finissons » : il finissait.'),
    I('c2-mys-203', 2, T, 'À cette époque, nous', 'prendre', 'prenions', 'le train pour rejoindre le club d\'enquête.', '« À cette époque » indique une habitude passée : imparfait. On part de « nous prenons » : nous prenions.'),
    I('c2-mys-204', 2, T, 'Autrefois, du haut de la tour, les gardiens', 'voir', 'voyaient', 'tout le village.', '« Autrefois » indique un état qui durait : imparfait. On part de « nous voyons » : ils voyaient, avec un y.'),
    I('c2-mys-205', 2, T, 'Quand j\'étais en CM1, je', 'faire', 'faisais', 'des codes secrets avec des chiffres.', '« Quand j\'étais en CM1 » indique un passé qui durait : imparfait. On part de « nous faisons » : je faisais.'),
    I('c2-mys-206', 2, T, 'À l\'époque, tu', 'écrire', 'écrivais', 'tes messages à l\'encre de citron.', '« À l\'époque » indique une habitude passée : imparfait. On part de « nous écrivons » : tu écrivais, avec -ais.'),
    I('c2-mys-207', 2, T, 'Il y a longtemps, vous', 'choisir', 'choisissiez', 'toujours la carte la plus mystérieuse.', '« Il y a longtemps » montre une habitude passée : imparfait. On part de « nous choisissons » : vous choisissiez.'),
    I('c2-mys-208', 2, T, 'Autrefois, chaque soir, ma grand-mère', 'lire', 'lisait', 'une enquête de détective à voix haute.', '« Autrefois » et « chaque soir » : une habitude passée, c\'est l\'imparfait. De « nous lisons » : elle lisait.'),
    I('c2-mys-209', 2, T, 'Quand nous étions au camp, nous', 'dormir', 'dormions', 'sous une tente pleine de cartes au trésor.', '« Quand nous étions au camp » indique un passé qui durait : imparfait. De « nous dormons » : nous dormions.'),
    I('c2-mys-210', 2, T, 'Dans ce temps-là, les enfants du quartier', 'courir', 'couraient', 'partout pour trouver les indices.', '« Dans ce temps-là » parle d\'une habitude passée : imparfait. On part de « nous courons » : ils couraient.'),

    // Palier 3 : saisie, être et avoir, -cer et -ger, -ier et -yer avec nous et vous
    I('c2-mys-301', 3, T, 'Autrefois, cette cabane', 'être', 'était', 'le quartier général des détectives.', '« Autrefois » décrit un état passé : imparfait. « Être » change de radical : elle était, avec -ait.'),
    I('c2-mys-302', 3, T, 'Quand nous étions petits, nous', 'avoir', 'avions', 'une seule loupe pour deux.', '« Quand nous étions petits » indique un passé qui durait : imparfait. Avec « nous », « avoir » donne « avions ».'),
    I('c2-mys-303', 3, T, 'Il y a longtemps, vous', 'être', 'étiez', 'les meilleurs enquêteurs de l\'école.', '« Il y a longtemps » décrit un état passé : imparfait. « Être » devient « ét- » : vous étiez, avec -iez.'),
    I('c2-mys-304', 3, T, 'À cette époque, le club', 'commencer', 'commençait', 'chaque réunion par une devinette.', '« À cette époque » montre une habitude passée : imparfait. Devant -ait, on met une cédille : il commençait.'),
    I('c2-mys-305', 3, T, 'Autrefois, les explorateurs', 'voyager', 'voyageaient', 'avec des cartes dessinées à la main.', '« Autrefois » montre une habitude passée : imparfait. Devant -aient, on garde le e après le g : ils voyageaient.'),
    I('c2-mys-306', 3, T, 'Quand nous jouions aux espions, nous', 'étudier', 'étudiions', 'chaque trace de pas.', 'Un passé qui durait : imparfait. Avec « nous », le radical « étudi- » plus -ions donne deux i : étudiions.'),
    I('c2-mys-307', 3, T, 'À l\'époque, vous', 'crier', 'criiez', 'de joie à chaque indice trouvé.', '« À l\'époque » montre une habitude passée : imparfait. Le radical « cri- » plus -iez donne deux i : vous criiez.'),
    I('c2-mys-308', 3, T, 'Lors de nos anciennes enquêtes, nous', 'nettoyer', 'nettoyions', 'chaque objet retrouvé avant de le rendre.', 'Les « anciennes enquêtes » sont un passé qui durait : imparfait. Avec « nous », on écrit y puis -ions : nettoyions.'),
    I('c2-mys-309', 3, T, 'Quand vous habitiez près du port, vous', 'envoyer', 'envoyiez', 'des messages en code morse.', '« Quand vous habitiez » indique un passé qui durait : imparfait. Avec « vous », on écrit y puis -iez : envoyiez.'),
    I('c2-mys-310', 3, T, 'Autrefois, nous', 'placer', 'placions', 'nos indices sous une pierre plate.', '« Autrefois » indique une habitude passée : imparfait. Devant -ions, pas besoin de cédille : nous placions.'),

    // Palier 4 : saisie, pièges (habitude, sujet éloigné ou inversé, nous et vous)
    I('c2-mys-401', 4, T, 'Chaque été, quand j\'étais petit, mon oncle et moi', 'explorer', 'explorions', 'le grenier à la recherche d\'objets oubliés.', 'Une habitude ancienne demande l\'imparfait. « Mon oncle et moi », c\'est « nous » : la terminaison est -ions.'),
    I('c2-mys-402', 4, T, 'Autrefois, dans la maison du bout de la rue,', 'habiter', 'habitait', 'une inventrice pleine de secrets.', 'Le sujet est placé après : qui habitait ? « une inventrice » (elle). « Autrefois » appelle l\'imparfait : -ait.'),
    I('c2-mys-403', 4, T, 'À cette époque, les cartes de mon grand-père', 'montrer', 'montraient', 'des chemins secrets.', 'Qui montrait ? « les cartes », pas « mon grand-père ». « À cette époque » appelle l\'imparfait : -aient.'),
    I('c2-mys-404', 4, T, 'Autrefois, toi et moi', 'inventer', 'inventions', 'des alphabets secrets.', '« Toi et moi », c\'est « nous ». « Autrefois » appelle l\'imparfait : avec « nous », on écrit -ions.'),
    I('c2-mys-405', 4, T, 'Autrefois, ton frère et toi', 'dessiner', 'dessiniez', 'des cartes au trésor pour toute la famille.', '« Ton frère et toi », c\'est « vous ». « Autrefois » appelle l\'imparfait : avec « vous », on écrit -iez.'),
    I('c2-mys-406', 4, T, 'Quand j\'étais petite, chaque dimanche, j\'', 'aider', 'aidais', 'mon père à remplir les mots croisés.', 'Une habitude d\'enfance : imparfait. Avec « je », la terminaison est -ais, avec un s, et non -ait.'),
    I('c2-mys-407', 4, T, 'Chaque été, il y a longtemps, le carillon des deux églises du village', 'sonner', 'sonnait', 'pour annoncer le grand jeu de piste.', 'Qui sonnait ? « le carillon », pas « les églises ». « Il y a longtemps » et « chaque été » appellent l\'imparfait : avec « il », -ait.'),
    I('c2-mys-408', 4, T, 'Autrefois, dans le parc de notre enfance,', 'pousser', 'poussaient', 'de grands arbres creux.', 'Qui poussait ? « de grands arbres », placés après le verbe. « Autrefois » appelle l\'imparfait : -aient.'),
    I('c2-mys-409', 4, T, 'Autrefois, le chat de nos voisins', 'emporter', 'emportait', 'nos balles dans son panier.', 'Qui emportait ? « le chat », pas « nos voisins ». « Autrefois » appelle l\'imparfait : avec « il », -ait.'),
    I('c2-mys-410', 4, T, 'À cette époque, nous vous', 'raconter', 'racontions', 'nos enquêtes chaque soir.', 'Le sujet est « nous » ; « vous » est le complément. « À cette époque » appelle l\'imparfait : -ions.')
  ]);

  LettresBank.add('conj-3', [
    // Palier 1 : QCM, verbes en -er
    F('c3-mys-101', 1, T, 'Demain, nous', 'chercher', 'chercherons', 'le chat disparu dans tout le quartier.', '« Demain » indique le futur. On garde l\'infinitif « chercher » et on ajoute -ons : nous chercherons.', ['chercherions', 'cherchions', 'chercheront']),
    F('c3-mys-102', 1, T, 'L\'été prochain, je', 'visiter', 'visiterai', 'le musée des codes secrets.', '« L\'été prochain » indique le futur. Avec « je », on ajoute -ai à l\'infinitif : je visiterai.', ['visiterais', 'visitais', 'visitera']),
    F('c3-mys-103', 1, T, 'Bientôt, tu', 'trouver', 'trouveras', 'la clé du dernier coffre.', '« Bientôt » indique le futur. Avec « tu », on ajoute -as à l\'infinitif : tu trouveras.', ['trouverais', 'trouvais', 'trouvera']),
    F('c3-mys-104', 1, T, 'Dans une heure, l\'enquêtrice', 'révéler', 'révélera', 'qui a mangé le gâteau.', '« Dans une heure » indique le futur. Avec « l\'enquêtrice » (elle), on ajoute -a à l\'infinitif : elle révélera.', ['révélerait', 'révélait', 'révéleront']),
    F('c3-mys-105', 1, T, 'La semaine prochaine, vous', 'préparer', 'préparerez', 'un jeu de piste pour les petits.', '« La semaine prochaine » indique le futur. Avec « vous », on ajoute -ez à l\'infinitif : vous préparerez.', ['prépareriez', 'prépariez', 'préparerons']),
    F('c3-mys-106', 1, T, 'Demain soir, les détectives', 'présenter', 'présenteront', 'leurs découvertes au club.', '« Demain soir » indique le futur. Avec « ils », on ajoute -ont à l\'infinitif : ils présenteront.', ['présenteraient', 'présentaient', 'présentera']),
    F('c3-mys-107', 1, T, 'Bientôt, Lina', 'déchiffrer', 'déchiffrera', 'le message caché dans le livre.', '« Bientôt » annonce le futur. Avec « Lina » (elle), on ajoute -a à l\'infinitif : elle déchiffrera.', ['déchiffrerait', 'déchiffrait', 'déchiffreras']),
    F('c3-mys-108', 1, T, 'Dans dix ans, je', 'diriger', 'dirigerai', 'ma propre agence de détectives.', '« Dans dix ans » indique le futur. Avec « je », on ajoute -ai à l\'infinitif : je dirigerai.', ['dirigerais', 'dirigeais', 'dirigera']),
    F('c3-mys-109', 1, T, 'Samedi prochain, nous', 'fouiller', 'fouillerons', 'le grenier de fond en comble.', '« Samedi prochain » indique le futur. On ajoute -ons à l\'infinitif « fouiller » : nous fouillerons.', ['fouillerions', 'fouillions', 'fouilleront']),
    F('c3-mys-110', 1, T, 'Demain matin, les jumeaux', 'rapporter', 'rapporteront', 'le livre disparu à la bibliothèque.', '« Demain matin » indique le futur. Avec « les jumeaux » (ils), on ajoute -ont : ils rapporteront.', ['rapporteraient', 'rapportaient', 'rapportera']),

    // Palier 2 : saisie, 2e groupe, verbes en -re, -ier et -ouer
    F('c3-mys-201', 2, T, 'Quand tu seras grand, tu', 'écrire', 'écriras', 'des romans pleins d\'énigmes.', '« Quand tu seras grand » annonce le futur. « Écrire » perd son e final et prend -as : tu écriras.'),
    F('c3-mys-202', 2, T, 'Dans dix ans, nous', 'prendre', 'prendrons', 'encore le temps de jouer aux détectives.', '« Dans dix ans » indique le futur. « Prendre » perd son e final : nous prendrons, avec -ons.'),
    F('c3-mys-203', 2, T, 'Quand elle aura la bonne clé, la petite enquêtrice', 'réussir', 'réussira', 'à ouvrir le coffre mystérieux.', '« Quand elle aura », au futur, montre que l\'autre verbe est aussi au futur. On ajoute -a à « réussir » : elle réussira.'),
    F('c3-mys-204', 2, T, 'Quand le code sera trouvé, Tom', 'crier', 'criera', '« Victoire ! » dans tout le jardin.', 'Le verbe « sera » montre le futur. « Crier » garde son e muet, qu\'on n\'entend pas : il criera.'),
    F('c3-mys-205', 2, T, 'L\'an prochain, quand j\'aurai dix ans, je', 'jouer', 'jouerai', 'au grand jeu de piste de la ville.', '« Quand j\'aurai dix ans » est au futur, donc « jouer » aussi : il garde son e muet et prend -ai.'),
    F('c3-mys-206', 2, T, 'Dans quelques jours, quand ils liront la lettre, les élèves', 'découvrir', 'découvriront', 'le nom de son auteur.', '« Quand ils liront » est au futur, donc « découvrir » aussi. On ajoute -ont à l\'infinitif : ils découvriront.'),
    F('c3-mys-207', 2, T, 'Quand vous aurez la dernière réponse, vous', 'remplir', 'remplirez', 'la grille des énigmes jusqu\'au bout.', '« Quand vous aurez » est au futur, donc « remplir » aussi : on ajoute -ez à l\'infinitif, vous remplirez.'),
    F('c3-mys-208', 2, T, 'Quand nous aurons la carte, nous', 'suivre', 'suivrons', 'le chemin des cailloux blancs.', '« Quand nous aurons » montre le futur. « Suivre » perd son e final : nous suivrons, avec -ons.'),
    F('c3-mys-209', 2, T, 'Dans un mois, quand l\'hiver sera là, Léa', 'étudier', 'étudiera', 'les traces d\'animaux autour du lac.', '« Quand l\'hiver sera là » est au futur. « Étudier » garde son e muet : elle étudiera, avec -a.'),
    F('c3-mys-210', 2, T, 'Pendant les vacances, quand tu auras du temps, tu', 'lire', 'liras', 'les romans de détectives de la bibliothèque.', '« Quand tu auras du temps » est au futur, donc « lire » aussi : il perd son e final, tu liras.'),

    // Palier 3 : saisie, futurs irréguliers
    F('c3-mys-301', 3, T, 'Dans quelques années, nous', 'être', 'serons', 'les meilleurs détectives de la ville.', '« Dans quelques années » indique le futur. « Être » change de radical au futur : nous serons.'),
    F('c3-mys-302', 3, T, 'Pour ton anniversaire, qui tombera dimanche, tu', 'avoir', 'auras', 'ta propre mallette d\'enquêteur.', '« Tombera », au futur, montre que l\'autre verbe l\'est aussi. « Avoir » change de radical : tu auras.'),
    F('c3-mys-303', 3, T, 'L\'été prochain, quand ils seront en vacances, mes cousins', 'aller', 'iront', 'aux grottes du Périgord.', '« Quand ils seront en vacances » est au futur. « Aller » change complètement de radical : ils iront.'),
    F('c3-mys-304', 3, T, 'Quand tu seras détective, tu', 'faire', 'feras', 'des enquêtes passionnantes.', 'Le verbe « seras » annonce le futur. « Faire » devient « fer- » au futur : tu feras, avec -as.'),
    F('c3-mys-305', 3, T, 'Quand nous aurons fini l\'enquête, grand-père', 'venir', 'viendra', 'chez nous pour fêter ça.', '« Quand nous aurons fini » parle de l\'avenir : futur. « Venir » devient « viendr- » : il viendra.'),
    F('c3-mys-306', 3, T, 'Quand la brume sera partie, vous', 'voir', 'verrez', 'enfin le vieux phare.', '« Sera partie » montre le futur. « Voir » devient « verr- », avec deux r : vous verrez.'),
    F('c3-mys-307', 3, T, 'Dans deux jours, quand j\'aurai le code, je', 'pouvoir', 'pourrai', 'enfin ouvrir la boîte à secrets.', '« Quand j\'aurai le code » est au futur. « Pouvoir » devient « pourr- » : je pourrai, avec -ai.'),
    F('c3-mys-308', 3, T, 'Quand la chasse au trésor commencera, les enfants', 'vouloir', 'voudront', 'tous participer.', '« Commencera » est au futur, donc l\'autre verbe aussi. « Vouloir » devient « voudr- » : ils voudront.'),
    F('c3-mys-309', 3, T, 'Dans une semaine, quand elle aura lu les messages, Lucie', 'savoir', 'saura', 'qui est l\'auteur.', '« Quand elle aura lu » est au futur. « Savoir » devient « saur- » au futur : elle saura.'),
    F('c3-mys-310', 3, T, 'La semaine prochaine, dès que tu auras son adresse, tu', 'envoyer', 'enverras', 'une carte codée à ta correspondante.', '« Dès que tu auras » est au futur. « Envoyer » devient « enverr- » au futur : tu enverras.'),

    // Palier 4 : saisie, pièges (-rai contre -rais, sujet éloigné, nous et vous)
    F('c3-mys-401', 4, T, 'Demain, quand j\'aurai fini mes devoirs, je', 'ranger', 'rangerai', 'les indices dans ma boîte secrète.', '« Quand j\'aurai fini » annonce un futur certain : je rangerai, avec -ai. Avec -ais, ce serait le conditionnel.'),
    F('c3-mys-402', 4, T, 'Quand je serai grande, je', 'devenir', 'deviendrai', 'détective comme ma tante.', '« Quand je serai grande » annonce le futur : je deviendrai, avec -ai et sans s à la fin.'),
    F('c3-mys-403', 4, T, 'L\'an prochain, pour mon anniversaire qui tombera en mai, j\'', 'organiser', 'organiserai', 'une grande chasse au trésor.', '« Tombera », au futur, montre un futur certain : j\'organiserai, avec -ai, sans s final.'),
    F('c3-mys-404', 4, T, 'Dès qu\'ils auront la clé, les enquêteurs du club de mon école', 'résoudre', 'résoudront', 'l\'énigme du tableau.', 'Qui résoudra ? « les enquêteurs », pas « mon école ». « Dès qu\'ils auront » annonce le futur : ils résoudront.'),
    F('c3-mys-405', 4, T, 'Quand nous rentrerons, le perroquet de mes voisins', 'siffler', 'sifflera', 'le mot de passe secret.', 'Qui sifflera ? « le perroquet », pas « mes voisins ». « Quand nous rentrerons » annonce le futur : il sifflera.'),
    F('c3-mys-406', 4, T, 'Quand il fera jour, toi et moi', 'marcher', 'marcherons', 'jusqu\'au vieux moulin.', '« Toi et moi », c\'est « nous ». « Quand il fera jour » annonce le futur : nous marcherons, avec -ons.'),
    F('c3-mys-407', 4, T, 'Quand la clé sera retrouvée, ta sœur et toi', 'ouvrir', 'ouvrirez', 'enfin la boîte à musique.', '« Ta sœur et toi », c\'est « vous ». « Quand la clé sera retrouvée » annonce le futur : vous ouvrirez.'),
    F('c3-mys-408', 4, T, 'Demain, quand vous viendrez, nous vous', 'montrer', 'montrerons', 'le chemin du passage secret.', 'Le sujet est « nous » ; « vous » est le complément. « Quand vous viendrez » annonce le futur : nous montrerons.'),
    F('c3-mys-409', 4, T, 'Dès que j\'aurai la loupe, j\'', 'examiner', 'examinerai', 'les empreintes du jardin.', '« Dès que j\'aurai » annonce le futur : j\'examinerai, avec -ai. Pas de s, car ce n\'est pas le conditionnel.'),
    F('c3-mys-410', 4, T, 'Lorsque l\'enquête reprendra, les indices de ton carnet', 'aider', 'aideront', 'l\'équipe à trouver la solution.', 'Qui aidera ? « les indices », pas « ton carnet ». « Lorsque l\'enquête reprendra » annonce le futur : ils aideront.')
  ]);

  LettresBank.add('conj-4', [
    // Palier 1 : QCM, les quatre formes
    E('c4-mys-101', 1, T, 'Rouletabille va', 'examiner', 'examiner', 'la serrure de la chambre jaune.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : on peut dire « va vendre », donc -er.', ['examiné', 'examinait', 'examinez']),
    E('c4-mys-102', 1, T, 'Hier, Clara a', 'trouver', 'trouvé', 'un message sous la porte.', 'Après l\'auxiliaire « avoir » (a), on écrit le participe passé : on peut dire « a vendu », donc -é.', ['trouver', 'trouvait', 'trouvez']),
    E('c4-mys-103', 1, T, 'Autrefois, le gardien', 'fermer', 'fermait', 'le musée à clé chaque soir.', '« Autrefois » indique une habitude passée : imparfait. On dirait « il vendait », donc -ait.', ['fermer', 'fermé', 'fermez']),
    E('c4-mys-104', 1, T, 'En ce moment, avec vos loupes, vous', 'observer', 'observez', 'chaque détail de la photo.', '« En ce moment » montre le présent. Avec « vous », la terminaison est -ez : on dirait « vous prenez ».', ['observer', 'observé', 'observiez']),
    E('c4-mys-105', 1, T, 'Nous devons', 'décoder', 'décoder', 'ce message avant midi.', 'Après le verbe « devoir », le second verbe reste à l\'infinitif : on dirait « devons vendre », donc -er.', ['décodé', 'décodait', 'décodez']),
    E('c4-mys-106', 1, T, 'Ce matin, le chat a', 'emporter', 'emporté', 'la pelote de laine rouge.', 'Après « a », l\'auxiliaire avoir, c\'est le participe passé : on dirait « a vendu », donc -é.', ['emporter', 'emportait', 'emportez']),
    E('c4-mys-107', 1, T, 'À cette époque, les enfants', 'jouer', 'jouaient', 'aux détectives dans la cour.', '« À cette époque » indique une habitude passée : imparfait. On dirait « ils vendaient », donc -aient.', ['jouer', 'joué', 'jouez']),
    E('c4-mys-108', 1, T, 'Nina part pour', 'chercher', 'chercher', 'le carnet oublié au parc.', 'Après la préposition « pour », le verbe reste à l\'infinitif : on dirait « pour vendre », donc -er.', ['cherché', 'cherchait', 'cherchez']),
    E('c4-mys-109', 1, T, 'Maintenant, vous', 'deviner', 'devinez', 'le nom de l\'objet disparu ?', '« Maintenant » montre le présent. Avec « vous », la terminaison est -ez : on dirait « vous prenez ».', ['deviner', 'deviné', 'deviniez']),
    E('c4-mys-110', 1, T, 'Grand-mère a', 'dessiner', 'dessiné', 'une carte avec une croix rouge.', 'Après l\'auxiliaire « avoir » (a), on écrit le participe passé : on dirait « a vendu », donc -é.', ['dessiner', 'dessinait', 'dessinez']),

    // Palier 2 : saisie, -er contre -é
    E('c4-mys-201', 2, T, 'Mon frère a déjà', 'fouiller', 'fouillé', 'toute la maison pour retrouver sa montre.', 'Après « a », l\'auxiliaire avoir, même séparé par « déjà », c\'est le participe passé : « il a déjà vendu », donc -é.'),
    E('c4-mys-202', 2, T, 'Ce matin, les enquêteurs vont longuement', 'interroger', 'interroger', 'le facteur du quartier.', 'Après « vont » (le verbe aller), même avec « longuement » entre les deux, le verbe reste à l\'infinitif : « vont vendre », donc -er.'),
    E('c4-mys-203', 2, T, 'Nous avons', 'repérer', 'repéré', 'des traces de pattes dans la boue.', 'Après « avons », l\'auxiliaire avoir, on écrit le participe passé : « nous avons vendu », donc -é.'),
    E('c4-mys-204', 2, T, 'Le soir, ma sœur aime beaucoup', 'inventer', 'inventer', 'des énigmes pour ses amis.', 'Après le verbe « aimer », même suivi de « beaucoup », le second verbe reste à l\'infinitif : « elle aime vendre », donc -er.'),
    E('c4-mys-205', 2, T, 'Tu as', 'oublier', 'oublié', 'ton écharpe sur le banc du parc.', 'Après « as », l\'auxiliaire avoir, c\'est le participe passé : on dirait « tu as vendu », donc -é.'),
    E('c4-mys-206', 2, T, 'Pour retrouver la clé, il faut bien', 'regarder', 'regarder', 'sous le tapis du salon.', 'Après « il faut », même suivi de « bien », le verbe reste à l\'infinitif : on dirait « il faut bien vendre », donc -er.'),
    E('c4-mys-207', 2, T, 'Ils ont', 'découper', 'découpé', 'des lettres dans un vieux journal.', 'Après « ont », l\'auxiliaire avoir, on écrit le participe passé : « ils ont vendu », donc -é.'),
    E('c4-mys-208', 2, T, 'Je veux', 'percer', 'percer', 'le secret de cette vieille boîte.', 'Après « veux » (le verbe vouloir), le verbe reste à l\'infinitif : « je veux vendre », donc -er.'),
    E('c4-mys-209', 2, T, 'Le club a', 'signaler', 'signalé', 'la disparition du ballon au gardien.', 'Après « a », l\'auxiliaire avoir, c\'est le participe passé : on dirait « le club a vendu », donc -é.'),
    E('c4-mys-210', 2, T, 'Sam sort sans', 'réveiller', 'réveiller', 'le chat endormi.', 'Après la préposition « sans », le verbe reste à l\'infinitif : on dirait « sans vendre », donc -er.'),

    // Palier 3 : saisie, -er, -é ou -ez
    E('c4-mys-301', 3, T, 'En ce moment, debout devant le tableau, vous', 'raconter', 'racontez', 'à toute la classe les étapes de votre enquête.', 'Le sujet est « vous » et « en ce moment » indique le présent. La terminaison est -ez, comme dans « vous prenez ».'),
    E('c4-mys-302', 3, T, 'Nous avons soigneusement', 'photographier', 'photographié', 'les empreintes laissées près de la fontaine.', '« Avons » est l\'auxiliaire avoir, séparé du verbe par « soigneusement » : c\'est le participe passé, « nous avons vendu », donc -é.'),
    E('c4-mys-303', 3, T, 'Vous pouvez maintenant', 'entrer', 'entrer', 'dans la salle des énigmes.', 'Le verbe conjugué est « pouvez » ; le second verbe reste à l\'infinitif, même avec « vous » : « vous pouvez vendre », donc -er.'),
    E('c4-mys-304', 3, T, 'Voici la clé du coffre : doucement, vous la', 'tourner', 'tournez', 'trois fois vers la droite.', '« La » reprend la clé ; le sujet est « vous », au présent : -ez, comme dans « vous la prenez ».'),
    E('c4-mys-305', 3, T, 'Grâce au code trouvé dans le grenier, Lou a enfin', 'déverrouiller', 'déverrouillé', 'le vieux cadenas.', '« A » est l\'auxiliaire avoir, séparé du verbe par « enfin » : c\'est le participe passé, « Lou a enfin vendu », donc -é.'),
    E('c4-mys-306', 3, T, 'Pour', 'trouver', 'trouver', 'la sortie, suivez les flèches vertes.', 'Après la préposition « pour », le verbe reste à l\'infinitif : on dirait « pour vendre », donc -er.'),
    E('c4-mys-307', 3, T, 'Bravo, vous avez enfin', 'retrouver', 'retrouvé', 'le collier que la voisine cherchait !', '« Avez » est l\'auxiliaire avoir : c\'est le participe passé, même avec « vous » et « enfin » entre les deux, « vous avez vendu ».'),
    E('c4-mys-308', 3, T, 'Depuis ce matin, vous', 'enquêter', 'enquêtez', 'sur la disparition du gâteau, et vous cherchez encore.', '« Vous cherchez encore », au présent, montre que l\'action dure. Avec « vous », on écrit -ez, comme dans « vous prenez ».'),
    E('c4-mys-309', 3, T, 'Le messager doit, avant la tombée de la nuit,', 'déposer', 'déposer', 'le message dans le creux de l\'arbre.', 'Le verbe conjugué est « doit », éloigné par « avant la tombée de la nuit » : le second verbe reste à l\'infinitif, « il doit vendre », donc -er.'),
    E('c4-mys-310', 3, T, 'Vous allez sûrement', 'adorer', 'adorer', 'ce nouveau jeu de piste !', 'Le verbe conjugué est « allez » ; le second verbe reste à l\'infinitif, même avec « vous » : « vous allez vendre », donc -er.'),

    // Palier 4 : saisie, les quatre formes et des pièges
    E('c4-mys-401', 4, T, 'Autrefois, du haut de la falaise, les gardiens du vieux phare', 'guetter', 'guettaient', 'les voiles au loin.', 'Aucun auxiliaire avant le verbe : ce n\'est pas un participe passé. « Autrefois » montre une habitude passée et le sujet est « les gardiens » : « ils vendaient », donc -aient.'),
    E('c4-mys-402', 4, T, 'Ces recoins du grenier, il faut les', 'vérifier', 'vérifier', 'un par un avant de partir.', '« Les » reprend les recoins, ce n\'est pas un article. Après « il faut », le verbe reste à l\'infinitif : « il faut les vendre », donc -er.'),
    E('c4-mys-403', 4, T, 'Venez avec nous', 'explorer', 'explorer', 'les vieilles ruelles du village !', '« Venez » est déjà le verbe conjugué en -ez. Le second verbe reste à l\'infinitif : « venez vendre », donc -er.'),
    E('c4-mys-404', 4, T, 'Le chat du voisin a traversé la cuisine sans même', 'toucher', 'toucher', 'au gâteau !', '« A » va avec « traversé ». « Toucher » suit la préposition « sans » : il reste à l\'infinitif, « sans vendre », donc -er.'),
    E('c4-mys-405', 4, T, 'Hier soir, au fond du jardin, mes cousins ont tout de suite', 'remarquer', 'remarqué', 'une lumière dans la cabane.', '« Ont » est l\'auxiliaire avoir, séparé du verbe par « tout de suite » : c\'est le participe passé, « ils ont vendu », donc -é.'),
    E('c4-mys-406', 4, T, 'Cette boîte à musique, si vous l\'', 'écouter', 'écoutez', 'attentivement, vous livrera un message secret.', 'Le sujet de ce verbe est « vous » ; « l\' » reprend la boîte. Après « si », on met le présent : -ez, comme dans « si vous la prenez ».'),
    E('c4-mys-407', 4, T, 'Le détective nous a demandé de', 'questionner', 'questionner', 'un par un tous les voisins.', '« A » va avec « demandé ». Après la préposition « de », le verbe reste à l\'infinitif : « de vendre », donc -er.'),
    E('c4-mys-408', 4, T, 'Quand elle était petite, ma tante, qui habite aujourd\'hui à la montagne,', 'collectionner', 'collectionnait', 'les cartes postales anciennes.', 'Le sujet « ma tante » est éloigné du verbe et il n\'y a pas d\'auxiliaire. « Quand elle était petite » montre une habitude passée : « elle vendait », donc -ait.'),
    E('c4-mys-409', 4, T, 'En fouillant le tapis avec vos loupes, vous avez finalement', 'dénicher', 'déniché', 'la pièce manquante du puzzle.', '« Avez » est l\'auxiliaire avoir : c\'est le participe passé, même si le sujet est « vous » et que « finalement » s\'intercale, donc -é.'),
    E('c4-mys-410', 4, T, 'Pour ouvrir le coffre, je vous conseille d\'', 'appuyer', 'appuyer', 'sur le bouton caché.', 'Le sujet est « je » et « vous » est complément. Après « d\' » (de), le verbe reste à l\'infinitif : « de vendre », donc -er.')
  ]);
})();
