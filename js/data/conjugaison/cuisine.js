/** Thème cuisine : phrases des terres 1 à 4 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'cuisine';
  const P = LettresBank.form('conj-1', 'conj-present');
  const I = LettresBank.form('conj-2', 'conj-imparfait');
  const F = LettresBank.form('conj-3', 'conj-futur');
  const E = LettresBank.form('conj-4', 'e-er');

  LettresBank.add('conj-1', [
    // Palier 1 : QCM, verbes en -er (dont -cer et -ger avec nous)
    P('c1-cui-101', 1, T, 'Aujourd\'hui, nous', 'mélanger', 'mélangeons', 'la farine et les œufs dans un grand saladier.', 'Avec « nous », le présent prend -ons ; on garde un e après le g pour le son [ʒ] : nous mélangeons.', ['mélangons', 'mélangeont', 'mélange']),
    P('c1-cui-102', 1, T, 'En ce moment, je', 'couper', 'coupe', 'les carottes en rondelles pour la soupe.', '« En ce moment » indique le présent. Avec « je », un verbe en -er prend la terminaison -e : je coupe.', ['coupes', 'coupent', 'couperai']),
    P('c1-cui-103', 1, T, 'Au marché, tu', 'goûter', 'goûtes', 'une fraise avant de remplir ton panier.', 'Avec « tu », un verbe en -er prend toujours un s au présent : tu goûtes, avec la terminaison -es.', ['goûte', 'goûtent', 'goûtez']),
    P('c1-cui-104', 1, T, 'Chaque matin, le boulanger', 'enfourner', 'enfourne', 'ses baguettes à cinq heures.', '« Chaque matin » montre une habitude au présent. Le sujet « le boulanger » est comme « il » : terminaison -e.', ['enfournes', 'enfournent', 'enfourné']),
    P('c1-cui-105', 1, T, 'Ce soir, nous', 'placer', 'plaçons', 'les bougies sur le gâteau d\'anniversaire.', 'Avec « nous », le présent prend -ons ; on ajoute une cédille pour garder le son [s] : nous plaçons.', ['placons', 'plaçont', 'place']),
    P('c1-cui-106', 1, T, 'Aujourd\'hui, vous', 'préparer', 'préparez', 'une salade de fruits pour le goûter des enfants.', 'Avec « vous », un verbe en -er prend la terminaison -ez au présent : vous préparez.', ['préparer', 'préparons', 'préparent']),
    P('c1-cui-107', 1, T, 'Regarde : les pâtissiers', 'décorer', 'décorent', 'les éclairs avec un glaçage au chocolat.', '« Regarde » montre que l\'action se passe maintenant. Le sujet « les pâtissiers » est pluriel : terminaison -ent.', ['décore', 'décores', 'décorons']),
    P('c1-cui-108', 1, T, 'Chaque dimanche, ma tante', 'cuisiner', 'cuisine', 'un couscous aux légumes pour la famille.', '« Chaque dimanche » indique une habitude au présent. Avec « ma tante » (elle), la terminaison est -e.', ['cuisines', 'cuisinent', 'cuisinez']),
    P('c1-cui-109', 1, T, 'En ce moment, tu', 'remuer', 'remues', 'la pâte à crêpes avec un fouet.', 'Au présent, avec « tu », on garde le radical « remu- » et on ajoute -es : tu remues.', ['remue', 'remuent', 'remus']),
    P('c1-cui-110', 1, T, 'En ce moment, au jardin, nous', 'partager', 'partageons', 'les sandwichs et les tomates.', 'Avec « nous », le présent prend -ons ; après le g, on garde un e pour le son [ʒ] : nous partageons.', ['partagons', 'partageont', 'partage']),

    // Palier 2 : saisie, verbes en -er et verbes comme « finir »
    P('c1-cui-201', 2, T, 'En ce moment, Willy Wonka', 'remplir', 'remplit', 'des chocolats de crème à la vanille.', '« En ce moment » indique le présent. « Remplir » se conjugue comme « finir » : avec « il », on écrit -it.'),
    P('c1-cui-202', 2, T, 'Aujourd\'hui, nous', 'garnir', 'garnissons', 'les tartelettes de framboises fraîches.', '« Garnir » est du 2e groupe, comme « finir » : avec « nous », on ajoute -iss- puis -ons.'),
    P('c1-cui-203', 2, T, 'En ce moment, les pêches', 'mûrir', 'mûrissent', 'doucement dans la corbeille de fruits.', 'Le sujet « les pêches » est au pluriel. « Mûrir » fait comme « finir » : la terminaison est -issent.', { variants: ['murissent'] }),
    P('c1-cui-204', 2, T, 'Avant de les équeuter, chaque fois, je', 'laver', 'lave', 'soigneusement les fraises du jardin.', 'C\'est une habitude au présent. « Équeuter » est à l\'infinitif après « de » ; avec « je », « laver » prend -e, sans s : je lave.'),
    P('c1-cui-205', 2, T, 'Chaque semaine, vous', 'choisir', 'choisissez', 'vos fruits au marché, et vous aimez ce moment.', '« Vous aimez », au présent, montre le présent. « Choisir » est comme « finir » : vous choisissez.'),
    P('c1-cui-206', 2, T, 'Le four est enfin chaud : avec précaution, tu', 'glisser', 'glisses', 'le lourd plat de lasagnes à l\'intérieur.', '« Le four est chaud » montre le présent. Avec « tu », un verbe en -er se termine par -es : tu glisses.'),
    P('c1-cui-207', 2, T, 'À feu doux, les oignons', 'blondir', 'blondissent', 'pendant que nous parlons.', '« Pendant que nous parlons » indique le présent. Avec « les oignons » (ils), « blondir » fait -issent.'),
    P('c1-cui-208', 2, T, 'En ce moment, ma sœur et moi', 'verser', 'versons', 'la pâte dans les moules à muffins.', '« Ma sœur et moi », c\'est « nous » : au présent, un verbe en -er prend la terminaison -ons.'),
    P('c1-cui-209', 2, T, 'Avant de cuire les pâtes, papa', 'saler', 'sale', 'toujours l\'eau qui bout.', 'Le verbe « bout » est au présent, donc « saler » aussi. Avec « papa » (il), la terminaison est -e.'),
    P('c1-cui-210', 2, T, 'Chaque mercredi, les enfants', 'engloutir', 'engloutissent', 'des crêpes au sucre, et ils en redemandent.', '« Ils en redemandent », au présent, montre le présent. « Engloutir » est comme « finir » : ils engloutissent.'),

    // Palier 3 : saisie, verbes fréquents du 3e groupe
    P('c1-cui-301', 3, T, 'Depuis que j\'ai un presse-agrumes, je', 'boire', 'bois', 'un jus d\'orange chaque matin.', '« Depuis que j\'ai », au présent, montre que l\'habitude dure encore. « Boire » est irrégulier : je bois.'),
    P('c1-cui-302', 3, T, 'Aujourd\'hui, nous', 'faire', 'faisons', 'une pizza maison aux champignons.', '« Faire » est irrégulier. Avec « nous », le présent est « nous faisons », avec la terminaison -ons.'),
    P('c1-cui-303', 3, T, 'En ce moment, le pâtissier', 'mettre', 'met', 'une fraise sur chaque tartelette.', 'Au présent, « mettre » fait « il met » : un seul t, et pas de t de terminaison en plus.'),
    P('c1-cui-304', 3, T, 'On sonne : ce sont mes cousins qui', 'venir', 'viennent', 'dîner à la maison.', 'Le sujet « qui » remplace « mes cousins », au pluriel : au présent, « venir » fait ils viennent.'),
    P('c1-cui-305', 3, T, 'Tu', 'lire', 'lis', 'la recette à voix haute pendant que je pèse la farine.', '« Pendant que je pèse » indique le présent. Avec « tu », « lire » fait tu lis, avec un s à la fin.'),
    P('c1-cui-306', 3, T, 'Regarde, la boulangère', 'prendre', 'prend', 'une baguette toute chaude dans la panière.', '« Regarde » montre le présent. « Prendre » avec « elle » fait elle prend : un d à la fin, sans t.'),
    P('c1-cui-307', 3, T, 'Vous', 'pouvoir', 'pouvez', 'ajouter un peu de cannelle dans la compote si vous voulez.', 'Avec « vous », « pouvoir » fait « vous pouvez » au présent : radical pouv- et terminaison -ez.'),
    P('c1-cui-308', 3, T, 'Grand-père', 'dire', 'dit', 'que le secret de sa purée, c\'est le beurre.', '« C\'est » montre le présent. Avec « grand-père » (il), « dire » fait il dit, avec un t à la fin.'),
    P('c1-cui-309', 3, T, 'Aujourd\'hui, les cuisiniers de la cantine', 'avoir', 'ont', 'trois cents repas à préparer.', '« Aujourd\'hui » indique le présent. Avec « les cuisiniers » (ils), « avoir » fait ils ont.'),
    P('c1-cui-310', 3, T, 'En ce moment, les cerises du verger', 'être', 'sont', 'rouges et bien sucrées.', '« En ce moment » indique le présent. Avec « les cerises » (elles), « être » fait elles sont.'),

    // Palier 4 : saisie, pièges (appeler, jeter, acheter, lever, -oyer, vous faites, ils vont, je peux)
    P('c1-cui-401', 4, T, 'Le repas est prêt : j\'', 'appeler', 'appelle', 'toute ma famille à table.', 'Au présent, « appeler » double le l devant un e muet : avec « je », on écrit j\'appelle.'),
    P('c1-cui-402', 4, T, 'Aujourd\'hui, après la recette, tu', 'jeter', 'jettes', 'les épluchures dans le composteur.', '« Aujourd\'hui » indique le présent. « Jeter » double le t devant un e muet : avec « tu », on écrit tu jettes.'),
    P('c1-cui-403', 4, T, 'En ce moment, au marché, j\'', 'acheter', 'achète', 'des poivrons rouges et des aubergines.', '« En ce moment » indique le présent. « Acheter » prend un accent grave sur le e devant une syllabe muette : j\'achète.'),
    P('c1-cui-404', 4, T, 'Regarde : grâce à la levure, la pâte à pain', 'lever', 'lève', 'doucement sous le torchon.', '« Regarde » montre que ça se passe maintenant. « Lever » prend un accent grave devant un e muet : elle lève.'),
    P('c1-cui-405', 4, T, 'En ce moment, après le service, le cuisinier', 'nettoyer', 'nettoie', 'ses plans de travail.', '« En ce moment » indique le présent. Les verbes en -oyer changent le y en i devant un e muet : il nettoie.'),
    P('c1-cui-406', 4, T, 'Depuis que nous habitons en ville, mes grands-parents nous', 'envoyer', 'envoient', 'des pots de confiture d\'abricot.', '« Nous habitons » est au présent. Le sujet est « mes grands-parents » (ils), pas « nous » : ils envoient.'),
    P('c1-cui-407', 4, T, 'Aujourd\'hui, vous', 'faire', 'faites', 'des madeleines toutes dorées.', 'Avec « vous », « faire » est irrégulier au présent : on écrit « vous faites », jamais « vous faisez ».'),
    P('c1-cui-408', 4, T, 'À la fin du repas, vous', 'dire', 'dites', 'toujours merci au chef, et il vous sourit.', '« Il vous sourit », au présent, montre le présent. « Dire » est irrégulier : on écrit « vous dites », jamais « disez ».'),
    P('c1-cui-409', 4, T, 'Le marché couvert, où', 'aller', 'vont', 'flâner mes parents chaque samedi, sent bon les fraises.', 'Le sujet est placé après le verbe : qui va flâner ? « Mes parents » (ils). Au présent, « aller » change de radical : ils vont.'),
    P('c1-cui-410', 4, T, 'Si tu veux, je', 'pouvoir', 'peux', 't\'aider maintenant à rouler les sushis.', '« Maintenant » indique le présent. Avec « je », « pouvoir » fait « je peux », avec un x à la fin.')
  ]);

  LettresBank.add('conj-2', [
    // Palier 1 : QCM, verbes en -er à toutes les personnes
    I('c2-cui-101', 1, T, 'Autrefois, dans son chalet, le grand-père de Heidi', 'cuisiner', 'cuisinait', 'sur un feu de bois.', '« Autrefois » indique un passé qui durait : c\'est l\'imparfait. Avec « le grand-père » (il) : -ait.', ['cuisinais', 'cuisine', 'cuisinera']),
    I('c2-cui-102', 1, T, 'Quand j\'étais petit, je', 'lécher', 'léchais', 'toujours la cuillère du gâteau.', '« Quand j\'étais petit » montre une habitude passée : l\'imparfait. Avec « je », la terminaison est -ais.', ['léchait', 'lèche', 'lécherai']),
    I('c2-cui-103', 1, T, 'À cette époque, nous', 'récolter', 'récoltions', 'les tomates du jardin chaque soir d\'été.', '« À cette époque » montre un passé qui se répétait : l\'imparfait. Avec « nous », la terminaison est -ions.', ['récoltons', 'récoltiez', 'récolterons']),
    I('c2-cui-104', 1, T, 'Autrefois, les boulangers', 'porter', 'portaient', 'le pain dans les fermes en charrette.', '« Autrefois » indique une habitude passée : l\'imparfait. Avec « les boulangers » (ils), c\'est -aient.', ['portait', 'portent', 'porteront']),
    I('c2-cui-105', 1, T, 'Quand tu étais petite, tu', 'adorer', 'adorais', 'les tartines de beurre et de miel.', '« Quand tu étais petite » indique un passé qui durait : l\'imparfait. Avec « tu », la terminaison est -ais.', ['adorait', 'adores', 'adoreras']),
    I('c2-cui-106', 1, T, 'À cette époque, vous', 'déguster', 'dégustiez', 'des gaufres chaque dimanche au marché.', '« À cette époque » indique une habitude passée : l\'imparfait. Avec « vous », la terminaison est -iez.', ['dégustez', 'dégustions', 'dégusterez']),
    I('c2-cui-107', 1, T, 'Il y a cent ans, on', 'conserver', 'conservait', 'les légumes dans une cave fraîche.', '« Il y a cent ans » montre une habitude passée : l\'imparfait. Avec « on », comme avec « il », c\'est -ait.', ['conservais', 'conserve', 'conservera']),
    I('c2-cui-108', 1, T, 'Autrefois, nous', 'aider', 'aidions', 'papa à préparer la pâte à pizza.', '« Autrefois » indique une habitude passée : l\'imparfait. Avec « nous », la terminaison est -ions.', ['aidons', 'aidiez', 'aiderons']),
    I('c2-cui-109', 1, T, 'Autrefois, les marchands d\'épices', 'transporter', 'transportaient', 'le poivre sur de grands voiliers.', '« Autrefois » indique un passé qui durait : l\'imparfait. Avec « les marchands » (ils), c\'est -aient.', ['transportait', 'transportent', 'transporteront']),
    I('c2-cui-110', 1, T, 'Quand il était enfant, mon oncle', 'grignoter', 'grignotait', 'des radis en rentrant du potager.', '« Quand il était enfant » indique une habitude passée : l\'imparfait. Avec « mon oncle » (il) : -ait.', ['grignotais', 'grignote', 'grignotera']),

    // Palier 2 : saisie, verbes des 2e et 3e groupes
    I('c2-cui-201', 2, T, 'Quand j\'étais petit, je', 'finir', 'finissais', 'toujours mon assiette de purée.', '« Quand j\'étais petit » appelle l\'imparfait. « Finir » garde -iss- (nous finissons) et prend -ais avec « je ».'),
    I('c2-cui-202', 2, T, 'À cette époque, nous', 'prendre', 'prenions', 'le goûter sous le vieux cerisier.', 'Imparfait : pars de « nous prenons », garde le radical pren- et ajoute la terminaison -ions.'),
    I('c2-cui-203', 2, T, 'Autrefois, les villageois', 'faire', 'faisaient', 'cuire le pain dans le four commun.', '« Autrefois » appelle l\'imparfait. On part de « nous faisons » : radical fais- et terminaison -aient.'),
    I('c2-cui-204', 2, T, 'Quand elle était petite, ma mère', 'boire', 'buvait', 'un bol de chocolat chaud chaque matin.', 'Habitude passée : l\'imparfait. On part de « nous buvons » : radical buv- et terminaison -ait.'),
    I('c2-cui-205', 2, T, 'Il y a longtemps, chaque automne, vous', 'cueillir', 'cueilliez', 'des pommes dans le verger.', 'Habitude passée : l\'imparfait. On part de « nous cueillons » : radical cueill- et terminaison -iez.'),
    I('c2-cui-206', 2, T, 'Autrefois, le marchand de glaces', 'venir', 'venait', 'dans notre rue tous les dimanches.', '« Autrefois » appelle l\'imparfait. On part de « nous venons » : radical ven- et terminaison -ait.'),
    I('c2-cui-207', 2, T, 'À cette époque, tu', 'mettre', 'mettais', 'toujours trop de sucre dans tes crêpes.', 'Habitude passée : l\'imparfait. On part de « nous mettons » : radical mett- et, avec « tu », -ais.'),
    I('c2-cui-208', 2, T, 'Quand ils étaient enfants, mes cousins', 'voir', 'voyaient', 'le boulanger travailler la nuit.', 'Habitude passée : l\'imparfait. On part de « nous voyons » : radical voy- et terminaison -aient.'),
    I('c2-cui-209', 2, T, 'Autrefois, les cuisiniers', 'écrire', 'écrivaient', 'les recettes à la plume dans de grands cahiers.', '« Autrefois » appelle l\'imparfait. On part de « nous écrivons » : radical écriv- et terminaison -aient.'),
    I('c2-cui-210', 2, T, 'Chaque été, il y a longtemps, grand-mère', 'remplir', 'remplissait', 'des dizaines de pots de confiture.', '« Il y a longtemps » appelle l\'imparfait. « Remplir » garde -iss- (nous remplissons) et prend -ait.'),

    // Palier 3 : saisie, être et avoir, -cer et -ger, -ier et -yer avec nous et vous
    I('c2-cui-301', 3, T, 'Autrefois, la cuisine de la ferme', 'être', 'était', 'la pièce la plus chaude de la maison.', '« Autrefois » appelle l\'imparfait. « Être » est le seul verbe dont l\'imparfait ne se forme pas à partir de « nous …ons » : radical ét-, puis -ait : elle était.'),
    I('c2-cui-302', 3, T, 'Autrefois, les fermiers', 'avoir', 'avaient', 'des vaches pour faire le beurre et la crème.', '« Autrefois » appelle l\'imparfait. On part de « nous avons » : radical av- et terminaison -aient.'),
    I('c2-cui-303', 3, T, 'À cette époque, vous', 'être', 'étiez', 'les meilleurs pâtissiers du quartier.', '« À cette époque » appelle l\'imparfait. « Être » prend le radical ét- ; avec « vous », c\'est -iez.'),
    I('c2-cui-304', 3, T, 'Autrefois, mon grand-père', 'commencer', 'commençait', 'sa journée par une tartine de confiture.', 'Imparfait avec « il » : -ait. Devant le a, on met une cédille pour garder le son [s] : il commençait.'),
    I('c2-cui-305', 3, T, 'Quand nous étions en vacances chez Mamie, nous', 'manger', 'mangions', 'des pêches juteuses au dessert.', 'Imparfait avec « nous » : -ions. Devant le i, le g garde le son [ʒ] : pas besoin de e, nous mangions.'),
    I('c2-cui-306', 3, T, 'Il y a longtemps, nous', 'étudier', 'étudiions', 'les recettes dans un vieux livre de cuisine.', 'Imparfait avec « nous » : le radical étudi- plus -ions donne deux i à la suite, nous étudiions.'),
    I('c2-cui-307', 3, T, 'Autrefois, vous', 'trier', 'triiez', 'les lentilles à la main avant de les cuire.', 'Imparfait avec « vous » : le radical tri- plus -iez donne deux i à la suite, vous triiez.'),
    I('c2-cui-308', 3, T, 'Quand nous habitions à la campagne, nous', 'nettoyer', 'nettoyions', 'les légumes au robinet du jardin.', 'Imparfait avec « nous » : on garde le y du radical nettoy-, puis on ajoute -ions : nous nettoyions.'),
    I('c2-cui-309', 3, T, 'Chaque Noël, autrefois, vous', 'essayer', 'essayiez', 'une nouvelle recette de bûche.', 'Imparfait avec « vous » : on garde le y du radical essay-, puis on ajoute -iez : vous essayiez.'),
    I('c2-cui-310', 3, T, 'Autrefois, chaque soir, les marchandes', 'ranger', 'rangeaient', 'les cagettes de fruits sous les halles.', 'Imparfait avec « elles » : -aient. Devant le a, on garde un e après le g pour le son [ʒ] : elles rangeaient.'),

    // Palier 4 : saisie, pièges (habitude, sujet éloigné ou inversé, nous et vous mélangés)
    I('c2-cui-401', 4, T, 'Autrefois, dans la vieille boulangerie,', 'travailler', 'travaillaient', 'trois apprentis très habiles.', 'Le sujet est après le verbe : qui travaillait ? « Trois apprentis », au pluriel. Imparfait : -aient.'),
    I('c2-cui-402', 4, T, 'Autrefois, les tartes aux pommes de ma voisine, toujours bien dorées,', 'sentir', 'sentaient', 'bon dans la rue.', 'Le sujet « les tartes » est loin du verbe. « Autrefois » appelle l\'imparfait : -aient au pluriel.'),
    I('c2-cui-403', 4, T, 'À cette époque, vous nous', 'apporter', 'apportiez', 'des paniers de figues fraîches.', 'Le sujet est « vous » ; « nous » reçoit les figues. Imparfait avec « vous » : la terminaison est -iez.'),
    I('c2-cui-404', 4, T, 'Quand nous allions camper, vous', 'griller', 'grilliez', 'des épis de maïs sur le barbecue.', '« Nous allions » montre l\'imparfait, mais le sujet de « griller » est « vous » : la terminaison est -iez.'),
    I('c2-cui-405', 4, T, 'Autrefois, chaque dimanche, la famille entière', 'déjeuner', 'déjeunait', 'chez mon arrière-grand-mère.', '« Chaque dimanche, autrefois » montre une habitude passée. « La famille » est au singulier : -ait.'),
    I('c2-cui-406', 4, T, 'Quand tu étais petit, c\'était toi qui', 'pétrir', 'pétrissais', 'la pâte des brioches avec ton père.', '« Qui » reprend « toi » : le verbe est à la 2e personne, pas « il ». Imparfait de « pétrir » : -iss- puis -ais, tu pétrissais.'),
    I('c2-cui-407', 4, T, 'Chaque hiver, autrefois, mes parents et moi', 'préparer', 'préparions', 'une grande soupe au potiron.', '« Mes parents et moi », c\'est « nous ». Habitude passée, donc imparfait : la terminaison est -ions.'),
    I('c2-cui-408', 4, T, 'À cette époque, les marchands qui rentraient de la ville', 'vendre', 'vendaient', 'les derniers fruits à petit prix.', 'Qui vendait ? « Les marchands », pas « la ville » : au pluriel, l\'imparfait se termine par -aient.'),
    I('c2-cui-409', 4, T, 'Il y a longtemps, en Italie, ma grand-mère et toi', 'rouler', 'rouliez', 'les raviolis à la main.', '« Ma grand-mère et toi », c\'est « vous ». « Il y a longtemps » appelle l\'imparfait : -iez.'),
    I('c2-cui-410', 4, T, 'Autrefois, les pommes de terre de la cantine, c\'était le jeune apprenti qui les', 'éplucher', 'épluchait', 'chaque matin.', '« Les » est complément, pas sujet : « qui » reprend « le jeune apprenti », au singulier. Imparfait : -ait.')
  ]);

  LettresBank.add('conj-3', [
    // Palier 1 : QCM, verbes en -er
    F('c3-cui-101', 1, T, 'Demain, quand tu rentreras, je', 'cuisiner', 'cuisinerai', 'un gratin de courgettes.', '« Quand tu rentreras » est au futur, donc « cuisiner » aussi : on garde l\'infinitif et on ajoute -ai avec « je ».', ['cuisinerais', 'cuisine', 'cuisinera']),
    F('c3-cui-102', 1, T, 'L\'été prochain, nous', 'planter', 'planterons', 'des tomates sur le balcon.', '« L\'été prochain » annonce le futur : l\'infinitif « planter » suivi de -ons avec « nous ».', ['planterions', 'plantons', 'planterez']),
    F('c3-cui-103', 1, T, 'Quand tu viendras chez nous, tu', 'goûter', 'goûteras', 'la tarte aux mirabelles de Mamie.', '« Quand tu viendras » est au futur, donc « goûter » aussi : l\'infinitif suivi de -as avec « tu ».', ['goûterais', 'goûtes', 'goûtera']),
    F('c3-cui-104', 1, T, 'Lorsque le thé sera prêt, les nains', 'arriver', 'arriveront', 'chez Bilbon pour le goûter.', '« Sera » est au futur, donc « arriver » aussi. Avec « les nains » (ils), on ajoute -ont à l\'infinitif.', ['arriveraient', 'arrivent', 'arrivera']),
    F('c3-cui-105', 1, T, 'Demain, vous', 'décorer', 'décorerez', 'la pièce montée avec des fleurs en sucre.', '« Demain » annonce le futur : l\'infinitif « décorer » suivi de -ez avec « vous ».', ['décoreriez', 'décorez', 'décorerons']),
    F('c3-cui-106', 1, T, 'Demain, le boulanger', 'façonner', 'façonnera', 'des croissants pour la fête de l\'école.', '« Demain » annonce le futur. Avec « le boulanger » (il), on ajoute -a.', ['façonnerait', 'façonne', 'façonneras']),
    F('c3-cui-107', 1, T, 'Quand nous fêterons la fin de l\'année, j\'', 'apporter', 'apporterai', 'un gâteau pour la classe.', '« Quand nous fêterons » est au futur, donc « apporter » aussi : l\'infinitif suivi de -ai avec « je ».', ['apporterais', 'apporte', 'apportera']),
    F('c3-cui-108', 1, T, 'Quand tu seras grand, tu', 'inventer', 'inventeras', 'des desserts incroyables.', '« Quand tu seras grand » annonce le futur : l\'infinitif « inventer » suivi de -as avec « tu ».', ['inventerais', 'inventes', 'inventera']),
    F('c3-cui-109', 1, T, 'Cet été, mes cousins', 'organiser', 'organiseront', 'un pique-nique au bord du lac.', '« Cet été » annonce ici le futur. Avec « mes cousins » (ils), on ajoute -ont.', ['organiseraient', 'organisent', 'organisera']),
    F('c3-cui-110', 1, T, 'Au prochain Noël, nous', 'confectionner', 'confectionnerons', 'des sablés à la cannelle.', '« Au prochain Noël » annonce le futur : l\'infinitif « confectionner » suivi de -ons avec « nous ».', ['confectionnerions', 'confectionnons', 'confectionnerez']),

    // Palier 2 : saisie, 2e groupe, verbes en -re, verbes en -ier et -ouer
    F('c3-cui-201', 2, T, 'Demain, quand il sortira du four, le pain', 'refroidir', 'refroidira', 'sur la grille avant d\'être coupé.', '« Quand il sortira du four » est au futur, donc « refroidir » aussi : on ajoute -a, il refroidira.'),
    F('c3-cui-202', 2, T, 'L\'an prochain, quand nous serons au collège, nous', 'prendre', 'prendrons', 'des cours de pâtisserie le mercredi.', '« Quand nous serons au collège » est au futur. « Prendre » perd son e final : prendr- et -ons.'),
    F('c3-cui-203', 2, T, 'Quand tu seras grande, tu', 'écrire', 'écriras', 'ton propre livre de recettes.', '« Quand tu seras grande » annonce le futur. Le e de « écrire » tombe : écrir- et -as avec « tu ».'),
    F('c3-cui-204', 2, T, 'Quand les clients arriveront, le marchand', 'crier', 'criera', 'le prix de ses melons sur la place.', '« Quand les clients arriveront » est au futur. « Crier » garde son e muet : l\'infinitif entier puis -a.'),
    F('c3-cui-205', 2, T, 'Dimanche prochain, quand mon petit frère sera réveillé, je', 'jouer', 'jouerai', 'au restaurant avec lui.', '« Quand mon petit frère sera réveillé » est au futur. « Jouer » garde son e muet, puis -ai : je jouerai.'),
    F('c3-cui-206', 2, T, 'Dans quelques jours, quand le soleil reviendra, les abricots', 'mûrir', 'mûriront', 'sur les branches du verger.', '« Quand le soleil reviendra » est au futur, donc « mûrir » aussi : on ajoute -ont, ils mûriront.', { variants: ['muriront'] }),
    F('c3-cui-207', 2, T, 'La semaine prochaine, quand vous ferez ce gâteau, vous', 'lire', 'lirez', 'la recette en entier avant de commencer.', '« Quand vous ferez » est au futur. Le e de « lire » tombe : lir- et -ez avec « vous », vous lirez.'),
    F('c3-cui-208', 2, T, 'Demain soir, quand les invités seront à table, ma sœur', 'servir', 'servira', 'la soupe dans des bols en bois.', '« Quand les invités seront à table » est au futur. On ajoute -a à « servir » : elle servira.'),
    F('c3-cui-209', 2, T, 'Quand le feu sera prêt, les marrons', 'cuire', 'cuiront', 'dans une poêle percée.', '« Quand le feu sera prêt » est au futur. Le e de « cuire » tombe : cuir- et -ont, ils cuiront.'),
    F('c3-cui-210', 2, T, 'L\'été prochain, quand ils reviendront à la ferme, mes amis', 'remercier', 'remercieront', 'le fermier pour ses fraises.', '« Quand ils reviendront » est au futur. « Remercier » garde son e muet : l\'infinitif entier, puis -ont.'),

    // Palier 3 : saisie, futurs irréguliers
    F('c3-cui-301', 3, T, 'Demain, quand nos amis arriveront, le gâteau d\'anniversaire', 'être', 'sera', 'prêt pour la fête.', '« Quand nos amis arriveront » est au futur. « Être » change de radical : ser-, puis -a, il sera.'),
    F('c3-cui-302', 3, T, 'L\'an prochain, quand le maçon aura fini, nous', 'avoir', 'aurons', 'un four à pain dans le jardin.', '« Quand le maçon aura fini » est au futur. « Avoir » change de radical : aur-, puis -ons, nous aurons.'),
    F('c3-cui-303', 3, T, 'Samedi prochain, dès que je serai prêt, j\'', 'aller', 'irai', 'au marché avec ma voisine.', '« Dès que je serai prêt » est au futur. « Aller » change complètement de radical : ir-, puis -ai, j\'irai.'),
    F('c3-cui-304', 3, T, 'Bientôt, quand tu sauras bien mesurer, tu', 'faire', 'feras', 'des macarons sans aide.', '« Quand tu sauras » est au futur. « Faire » change de radical : fer-, puis -as avec « tu », tu feras.'),
    F('c3-cui-305', 3, T, 'L\'été prochain, quand la paella sera prête, mes grands-parents', 'venir', 'viendront', 'chez nous pour la goûter.', '« Quand la paella sera prête » est au futur. « Venir » change de radical : viendr-, puis -ont.'),
    F('c3-cui-306', 3, T, 'Quand le soleil se lèvera, vous', 'voir', 'verrez', 'les maraîchers déballer les cagettes.', '« Se lèvera » est au futur, donc « voir » aussi. Son radical devient verr-, puis -ez avec « vous ».'),
    F('c3-cui-307', 3, T, 'Dès qu\'elle aura dix ans, ma cousine', 'pouvoir', 'pourra', 'utiliser le four sans aide.', '« Dès qu\'elle aura dix ans » est au futur. « Pouvoir » change de radical : pourr-, puis -a, elle pourra.'),
    F('c3-cui-308', 3, T, 'Demain, quand ils se réveilleront, les enfants', 'vouloir', 'voudront', 'sûrement encore des crêpes.', '« Quand ils se réveilleront » est au futur. « Vouloir » change de radical : voudr-, puis -ont.'),
    F('c3-cui-309', 3, T, 'Dans dix ans, je', 'savoir', 'saurai', 'préparer des sushis comme un vrai chef.', '« Dans dix ans » annonce le futur. « Savoir » change de radical : saur-, puis -ai avec « je ».'),
    F('c3-cui-310', 3, T, 'La semaine prochaine, quand elle sera en Provence, Mamie nous', 'envoyer', 'enverra', 'un colis de calissons.', 'Le sujet est « Mamie », pas « nous ». « Quand elle sera » est au futur : « envoyer » devient enverr-, puis -a.'),

    // Palier 4 : saisie, pièges (-rai ou -rais, sujet éloigné, nous et vous)
    F('c3-cui-401', 4, T, 'Demain matin, avant l\'arrivée de Mamie, j\'', 'acheter', 'achèterai', 'des pommes pour la compote.', 'Au futur, « acheter » prend un accent grave : j\'achèterai. Avec « je », on écrit -rai, sans s (-rais serait le conditionnel).'),
    F('c3-cui-402', 4, T, 'Quand je serai grand, j\'', 'ouvrir', 'ouvrirai', 'une boulangerie près de la mer.', '« Quand je serai grand » annonce le futur : avec « je », on écrit -rai, sans s (-rais serait le conditionnel).'),
    F('c3-cui-403', 4, T, 'L\'an prochain, quand ma tante viendra, j\'', 'apprendre', 'apprendrai', 'à faire des nems avec elle.', '« Quand ma tante viendra » est au futur. Le e de « apprendre » tombe, et avec « je » on écrit -rai, sans s.'),
    F('c3-cui-404', 4, T, 'Quand l\'été arrivera, les cerises de notre vieux cerisier', 'remplir', 'rempliront', 'des paniers entiers.', 'Le sujet « les cerises » est loin du verbe. « Quand l\'été arrivera » annonce le futur : remplir + -ont.'),
    F('c3-cui-405', 4, T, 'Demain, quand nous viendrons chez vous, vous nous', 'montrer', 'montrerez', 'comment plier des raviolis chinois.', 'Le sujet est « vous » ; « nous » reçoit l\'explication. « Quand nous viendrons » est au futur : -ez.'),
    F('c3-cui-406', 4, T, 'Dès que nous aurons les épices, toi et moi', 'préparer', 'préparerons', 'un tajine aux légumes.', '« Toi et moi », c\'est « nous ». « Dès que nous aurons » annonce le futur : l\'infinitif « préparer » suivi de -ons.'),
    F('c3-cui-407', 4, T, 'Ce soir, après le repas, c\'est moi qui', 'nettoyer', 'nettoierai', 'la grande marmite, promis !', '« Qui » reprend « moi » : c\'est la 1re personne. Au futur, les verbes en -oyer changent le y en i : je nettoierai.'),
    F('c3-cui-408', 4, T, 'Demain, quand le goûter sera servi, ton frère et toi', 'partager', 'partagerez', 'une grande galette.', '« Ton frère et toi », c\'est « vous ». « Quand le goûter sera servi » annonce le futur : -ez.'),
    F('c3-cui-409', 4, T, 'L\'hiver prochain, les marrons que nous ramasserons', 'sentir', 'sentiront', 'bon dans la maison.', 'Qui sentira bon ? « Les marrons », pas « nous » : au futur et au pluriel, sentir + -ont.'),
    F('c3-cui-410', 4, T, 'Après-demain, quand le réveil sonnera, je', 'courir', 'courrai', 'à la boulangerie dès son ouverture.', '« Quand le réveil sonnera » annonce le futur. « Courir » prend deux r, et -ai sans s : je courrai.')
  ]);

  LettresBank.add('conj-4', [
    // Palier 1 : QCM, les quatre formes
    E('c4-cui-101', 1, T, 'Le chef va', 'goûter', 'goûter', 'la sauce tomate.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : on dirait « va vendre », c\'est -er.', ['goûté', 'goûtait', 'goûtez']),
    E('c4-cui-102', 1, T, 'Hier, Paul a', 'cuisiner', 'cuisiné', 'une omelette aux champignons.', 'Après « a » (avoir), on met le participe passé : on dirait « a vendu », donc -é : il a cuisiné.', ['cuisiner', 'cuisinait', 'cuisinez']),
    E('c4-cui-103', 1, T, 'Autrefois, ma tante', 'récolter', 'récoltait', 'les olives en novembre.', '« Autrefois » indique l\'imparfait : on dirait « elle vendait », donc -ait : elle récoltait.', ['récolter', 'récolté', 'récoltez']),
    E('c4-cui-104', 1, T, 'Vous', 'éplucher', 'épluchez', 'les pommes de terre pour la purée.', 'Avec « vous », le présent se termine par -ez : on dirait « vous prenez », donc vous épluchez.', ['éplucher', 'épluché', 'épluchait']),
    E('c4-cui-105', 1, T, 'Pour faire une crêpe, il faut', 'casser', 'casser', 'un œuf dans la farine.', 'Après « il faut », le verbe reste à l\'infinitif : on dirait « il faut vendre », c\'est -er.', ['cassé', 'cassait', 'cassez']),
    E('c4-cui-106', 1, T, 'Tu as', 'acheter', 'acheté', 'des abricots bien mûrs au marché.', 'Après « as » (avoir), on met le participe passé : on dirait « tu as vendu », donc -é.', ['acheter', 'achetais', 'achetez']),
    E('c4-cui-107', 1, T, 'Quand il était petit, Tom', 'dévorer', 'dévorait', 'les tartines au miel.', '« Quand il était petit » indique l\'imparfait : on dirait « il vendait », donc -ait : il dévorait.', ['dévorer', 'dévoré', 'dévorez']),
    E('c4-cui-108', 1, T, 'Avec la balance, vous', 'peser', 'pesez', 'la farine et le sucre.', 'Avec « vous », le présent se termine par -ez : on dirait « vous prenez », donc vous pesez.', ['peser', 'pesé', 'pesait']),
    E('c4-cui-109', 1, T, 'Mon frère aime', 'préparer', 'préparer', 'des gâteaux au yaourt.', 'Après le verbe « aimer », le second verbe reste à l\'infinitif : on dirait « aime vendre », c\'est -er.', ['préparé', 'préparait', 'préparez']),
    E('c4-cui-110', 1, T, 'Le boulanger a', 'saupoudrer', 'saupoudré', 'les beignets de sucre glace.', 'Après « a » (avoir), on met le participe passé : on dirait « a vendu », donc -é : il a saupoudré.', ['saupoudrer', 'saupoudrait', 'saupoudrez']),

    // Palier 2 : saisie, -er ou -é
    E('c4-cui-201', 2, T, 'Ce soir, nous allons enfin', 'dîner', 'dîner', 'dans le restaurant italien du quartier.', '« Enfin » se glisse après « allons » (aller), mais le verbe reste à l\'infinitif : on dirait « allons enfin vendre », c\'est -er.'),
    E('c4-cui-202', 2, T, 'Pour la kermesse, ma cousine a patiemment', 'fabriquer', 'fabriqué', 'des sucettes au caramel.', '« Patiemment » se glisse après « a » (avoir), mais c\'est le participe passé : on dirait « a patiemment vendu », donc -é.'),
    E('c4-cui-203', 2, T, 'Dans un grand bol, j\'ai doucement', 'mélanger', 'mélangé', 'le chocolat fondu et le beurre.', '« Doucement » se glisse après « ai » (avoir), mais c\'est le participe passé : on dirait « j\'ai doucement vendu », donc -é.'),
    E('c4-cui-204', 2, T, 'Avant de les équeuter, tu dois toujours', 'laver', 'laver', 'les fraises du jardin.', '« Toujours » se glisse après « dois » (devoir), mais le verbe reste à l\'infinitif : on dirait « tu dois toujours vendre », c\'est -er.'),
    E('c4-cui-205', 2, T, 'Les enfants ont', 'savourer', 'savouré', 'les beignets de la fête foraine.', 'Après « ont » (avoir), c\'est le participe passé : on dirait « ont vendu », donc -é : ils ont savouré.'),
    E('c4-cui-206', 2, T, 'Ce week-end, nous voulons absolument', 'tester', 'tester', 'la nouvelle recette de cookies.', '« Absolument » se glisse après « voulons » (vouloir), mais le verbe reste à l\'infinitif : on dirait « voulons vendre », c\'est -er.'),
    E('c4-cui-207', 2, T, 'Mamie m\'apprend à', 'rouler', 'rouler', 'des feuilles de vigne farcies.', 'Après la préposition « à », le verbe reste à l\'infinitif : on dirait « à vendre », c\'est -er.'),
    E('c4-cui-208', 2, T, 'Hier, pour la fête, le pâtissier a soigneusement', 'glacer', 'glacé', 'un grand gâteau au citron.', '« Soigneusement » se glisse après « a » (avoir), mais c\'est le participe passé : on dirait « a soigneusement vendu », donc -é.'),
    E('c4-cui-209', 2, T, 'Vous avez', 'ajouter', 'ajouté', 'une pincée de cannelle dans la compote.', 'Après « avez » (avoir), c\'est le participe passé, même avec « vous » : on dirait « avez vendu », donc -é.'),
    E('c4-cui-210', 2, T, 'Le serveur vient d\'', 'apporter', 'apporter', 'les crêpes au chocolat.', 'Après la préposition « de » (ici « d\' »), le verbe reste à l\'infinitif : on dirait « vient de vendre », c\'est -er.'),

    // Palier 3 : saisie, -er, -é ou -ez
    E('c4-cui-301', 3, T, 'Pendant que je prépare la sauce, ton frère et vous', 'couper', 'coupez', 'le concombre en fines rondelles.', '« Ton frère et vous », c\'est « vous ». Au présent, avec « vous », c\'est -ez : on dirait « vous prenez », donc vous coupez.'),
    E('c4-cui-302', 3, T, 'Le marchand de fruits a, comme chaque matin,', 'peser', 'pesé', 'les cerises sur sa vieille balance.', '« Comme chaque matin » sépare « a » (avoir) du verbe, mais c\'est bien le participe passé : on dirait « a vendu », donc -é.'),
    E('c4-cui-303', 3, T, 'Le dimanche, mes parents et moi aimons beaucoup', 'cuisiner', 'cuisiner', 'les légumes du jardin.', '« Mes parents et moi », c\'est « nous » : « aimons » est conjugué, et le verbe qui le suit reste à l\'infinitif. On dirait « aimons vendre », c\'est -er.'),
    E('c4-cui-304', 3, T, 'Depuis que vous habitez en ville, est-ce que vous', 'goûter', 'goûtez', 'souvent des plats d\'autres pays ?', '« Vous habitez » est au présent : avec « vous », c\'est -ez. On dirait « vous prenez », donc vous goûtez.'),
    E('c4-cui-305', 3, T, 'Ce matin, avant de partir, elle a', 'griller', 'grillé', 'des tranches de pain pour toute la famille.', '« Partir » est à l\'infinitif après « de », mais « griller » suit « a » (avoir) : c\'est le participe passé, on dirait « a vendu », donc -é.'),
    E('c4-cui-306', 3, T, 'Vous pouvez', 'verser', 'verser', 'le lait petit à petit.', 'Après « pouvez », le second verbe reste à l\'infinitif, même avec « vous » : on dirait « vendre », c\'est -er.'),
    E('c4-cui-307', 3, T, 'Dans le grenier de Mamie, tu as enfin', 'trouver', 'trouvé', 'sa vieille recette de pain d\'épices.', '« Enfin » se glisse après « as » (avoir), mais c\'est le participe passé : on dirait « tu as enfin vendu », donc -é.'),
    E('c4-cui-308', 3, T, 'En ce moment, chaque soir, vous', 'arroser', 'arrosez', 'les tomates du potager.', '« En ce moment » montre le présent. Avec « vous », on écrit -ez : on dirait « vous prenez », donc vous arrosez.'),
    E('c4-cui-309', 3, T, 'Lina a acheté des meringues pour', 'décorer', 'décorer', 'la bûche de Noël.', 'Le verbe ne suit pas « a » mais la préposition « pour » : il reste à l\'infinitif, on dirait « pour vendre », c\'est -er.'),
    E('c4-cui-310', 3, T, 'Vous avez', 'préparer', 'préparé', 'un délicieux curry de légumes.', 'Après « avez » (avoir), c\'est le participe passé, même avec « vous » : on dirait « avez vendu », donc -é.'),

    // Palier 4 : saisie, les quatre formes et des pièges
    E('c4-cui-401', 4, T, 'Autrefois, chaque soir, la boulangère nous', 'donner', 'donnait', 'les croissants qui restaient.', '« Nous » n\'est pas le sujet : c\'est « la boulangère » qui donnait. Imparfait au singulier : on dirait « elle vendait », donc -ait.'),
    E('c4-cui-402', 4, T, 'Pour éviter les grumeaux, les apprentis ont dû', 'tamiser', 'tamiser', 'la farine deux fois.', 'Le participe passé, c\'est « dû » (devoir) ; le verbe qui suit reste à l\'infinitif : on dirait « ont dû vendre », c\'est -er.'),
    E('c4-cui-403', 4, T, 'Noé reprend une part de tarte sans', 'hésiter', 'hésiter', '.', 'Après la préposition « sans », le verbe reste à l\'infinitif : on dirait « sans vendre », c\'est -er.'),
    E('c4-cui-404', 4, T, 'Ma sœur veut aller', 'chercher', 'chercher', 'des brioches à la boulangerie.', 'Deux verbes suivent « veut » : « aller » puis « chercher », tous deux à l\'infinitif. On dirait « aller vendre ».'),
    E('c4-cui-405', 4, T, 'Le dimanche, vous', 'mitonner', 'mitonnez', 'un pot-au-feu, et la famille se régale.', '« La famille se régale » est au présent : avec « vous », c\'est -ez. On dirait « vous prenez », donc vous mitonnez.'),
    E('c4-cui-406', 4, T, 'Lina sort le fouet pour bien', 'mélanger', 'mélanger', 'les blancs et le sucre.', 'La préposition « pour » est séparée du verbe par « bien », mais le verbe reste à l\'infinitif : -er.'),
    E('c4-cui-407', 4, T, 'Ce soir, c\'est vous qui', 'cuisiner', 'cuisinez', 'le dîner, et nous mettons la table.', '« Qui » reprend « vous » : le verbe s\'accorde avec « vous ». On dirait « c\'est vous qui prenez », donc -ez.'),
    E('c4-cui-408', 4, T, 'Le pâtissier a longuement', 'fouetter', 'fouetté', 'la crème.', '« Longuement » se glisse entre « a » et le verbe, mais c\'est le participe passé : on dirait « a vendu », -é.'),
    E('c4-cui-409', 4, T, 'Avant de servir le plat, le chef a', 'parsemer', 'parsemé', 'des herbes fraîches sur le dessus.', 'Après « a » (avoir), c\'est le participe passé, malgré « de servir » avant : on dirait « a vendu », -é.'),
    E('c4-cui-410', 4, T, 'Autrefois, les étals du marché, c\'était le vieux primeur qui les', 'installer', 'installait', 'dès l\'aube.', '« Les » est complément ; « qui » reprend « le vieux primeur », au singulier. « C\'était » indique l\'imparfait : on dirait « il vendait », -ait.')
  ]);
})();
