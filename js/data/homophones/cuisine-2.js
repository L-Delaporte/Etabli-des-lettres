/** Thème cuisine : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'cuisine';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-cui-101', 1, T, 'Le boulanger enfile son tablier et', 'ses', 'gants avant d\'ouvrir le four.', '« Son tablier et ses gants » sont au boulanger. Au singulier, on dirait « son gant » : on écrit « ses ».'),
    CS('h5-cui-102', 1, T, 'Mamie sort du placard sa vieille cocotte et', 'ses', 'moules à gâteau.', 'Comme « sa cocotte », les moules sont à Mamie : au singulier, « son moule ». On écrit donc « ses ».'),
    CS('h5-cui-103', 1, T, 'Au marché, Lucas aide son oncle à vendre', 'ses', 'propres légumes.', '« Ses propres légumes » sont ceux de l\'oncle, les siens. Au singulier, on dirait « son légume » : « ses ».'),
    CS('h5-cui-104', 1, T, 'Goûte', 'ces', 'framboises-ci : elles viennent du jardin !', 'On montre les framboises, celles-ci. Au singulier, on dirait « cette framboise-ci » : c\'est « ces ».'),
    CS('h5-cui-105', 1, T, '', 'Ces', 'croissants que tu vois là sortent tout juste du four.', 'On montre les croissants du doigt : au singulier, on dirait « ce croissant que tu vois là ». C\'est « ces ».'),
    CS('h5-cui-106', 1, T, 'Pour la tarte, choisis', 'ces', 'pommes-là : elles sont plus sucrées.', 'On montre des pommes précises, celles-là. Au singulier, on dirait « cette pomme-là » : on écrit « ces ».'),
    CS('h5-cui-107', 1, T, 'Le gâteau sent bon la vanille :', 'c\'est', 'mon dessert préféré.', 'On peut dire « cela est mon dessert préféré » : on présente le gâteau, c\'est donc « c\'est ».'),
    CS('h5-cui-108', 1, T, '', 'C\'est', 'à Naples, en Italie, que la pizza margherita est née.', 'On peut dire « cela est à Naples que la pizza est née » : la phrase présente un lieu. On écrit « c\'est ».'),
    CS('h5-cui-109', 1, T, 'La pâte à brioche', 's\'est', 'levée doucement près du radiateur.', 'Avec « je », on dirait « je me suis levé » : c\'est le verbe « se lever », donc « s\'est ».'),
    CS('h5-cui-110', 1, T, 'Le hobbit Bilbon', 's\'est', 'régalé d\'un bon goûter dans son fauteuil.', 'C\'est le verbe « se régaler » : on dirait « je me suis régalé ». On écrit donc « s\'est ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-cui-201', 2, T, '', 'C\'est', 'avec du lait, des œufs et de la farine qu\'on fait les crêpes.', 'On peut dire « cela est avec du lait… qu\'on fait les crêpes » : ça marche, on écrit donc « c\'est ».'),
    CE('h5-cui-202', 2, T, 'Ce fruit jaune que les singes épluchent si adroitement,', 'c\'est', 'la banane.', 'On peut dire « ce fruit, cela est la banane » : on présente le fruit, c\'est donc « c\'est ».'),
    CE('h5-cui-203', 2, T, 'Le plus amusant en cuisine,', 'c\'est', 'de casser les œufs.', 'On peut dire « le plus amusant, cela est de casser les œufs » : le test marche, on écrit « c\'est ».'),
    CE('h5-cui-204', 2, T, 'Sur les pâtes encore fumantes, le gruyère râpé', 's\'est', 'mis à fondre doucement.', 'C\'est le verbe « se mettre » : avec « je », on dirait « je me suis mis à… ». On écrit donc « s\'est ».'),
    CE('h5-cui-205', 2, T, 'Ce matin, Inès', 's\'est', 'levée de bonne heure pour aller au marché.', 'Avec « je », on dirait « je me suis levé » : c\'est le verbe « se lever », donc « s\'est ».'),
    CE('h5-cui-206', 2, T, 'En refroidissant dans le moule, le caramel blond', 's\'est', 'durci comme du verre.', 'C\'est le verbe « se durcir » : on dirait « je me suis durci ». On écrit donc « s\'est ».'),
    CE('h5-cui-207', 2, T, 'Depuis l\'été dernier, mon cousin Malo', 'sait', 'préparer une omelette aux herbes sans aide.', 'On peut dire « mon cousin savait préparer une omelette » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-cui-208', 2, T, 'Le fromager', 'sait', 'reconnaître chaque fromage à son odeur.', 'On peut dire « le fromager savait reconnaître » : c\'est le verbe savoir, on écrit « sait ».'),
    CE('h5-cui-209', 2, T, 'Le pâtissier lave', 'ses', 'mains et son plan de travail avant de commencer.', 'Comme « son plan de travail », les mains sont au pâtissier : au singulier, « sa main ». C\'est « ses ».'),
    CE('h5-cui-210', 2, T, 'Chaque été, Noé vend', 'ses', 'confitures et son miel à la fête du village.', 'Comme « son miel », les confitures sont à Noé, les siennes : au singulier, « sa confiture ». C\'est « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-cui-301', 3, T, 'Pour la salade de ce soir, prends plutôt', 'ces', 'tomates-ci, bien plus mûres que les autres.', 'On montre des tomates précises, celles-ci. Au singulier, on dirait « cette tomate-ci » : c\'est « ces ».'),
    CS('h5-cui-302', 3, T, 'Après le service, la cuisinière essuie sa poêle préférée, puis elle range', 'ses', 'casseroles en cuivre sur l\'étagère.', 'Comme « sa poêle », les casseroles sont à la cuisinière : au singulier, « sa casserole ». On écrit « ses ».'),
    CS('h5-cui-303', 3, T, 'Long, doré et croustillant à souhait, ce pain que tout le monde réclame,', 'c\'est', 'la baguette.', '« Ce pain » est loin du verbe, mais on peut dire « ce pain, cela est la baguette » : on écrit « c\'est ».'),
    CS('h5-cui-304', 3, T, 'Oublié au soleil sur la nappe du pique-nique, le beurre', 's\'est', 'ramolli en quelques minutes.', 'C\'est le verbe « se ramollir » : on dirait « je me suis ramolli ». On écrit donc « s\'est ».'),
    CS('h5-cui-305', 3, T, 'Parmi tous les biscuits de la boîte, les enfants réclament toujours', 'ces', 'petites étoiles-là, saupoudrées de sucre.', 'On montre des biscuits précis, ces étoiles-là. Au singulier, on dirait « cette étoile-là » : on écrit « ces ».'),
    CE('h5-cui-306', 3, T, 'Battue énergiquement au fouet pendant dix minutes, la crème', 's\'est', 'transformée en une chantilly légère.', 'C\'est le verbe « se transformer » : on dirait « je me suis transformé ». On écrit donc « s\'est ».'),
    CE('h5-cui-307', 3, T, 'Chaque samedi matin, sur la place, les étals débordent de fruits :', 'c\'est', 'le jour du marché.', 'On peut dire « cela est le jour du marché » : on présente le jour, c\'est donc « c\'est ».'),
    CE('h5-cui-308', 3, T, 'Dans la famille, personne ne', 'sait', 'rouler la semoule du couscous aussi bien que ma grand-mère.', 'On peut dire « personne ne savait rouler la semoule » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-cui-309', 3, T, 'Léo prête', 'ses', 'emporte-pièces et son rouleau à pâtisserie à sa sœur.', 'Comme « son rouleau », les emporte-pièces sont à Léo : au singulier, « son emporte-pièce ». C\'est « ses ».'),
    CE('h5-cui-310', 3, T, 'Mon père ne', 'sait', 'pas encore faire le pain, mais il apprend.', 'On peut dire « mon père ne savait pas encore faire le pain » : c\'est le verbe savoir, donc « sait ».'),

    // Palier 4 : pièges
    CE('h5-cui-401', 4, T, 'C\'est la fête : le gâteau au chocolat', 's\'est', 'gonflé comme un ballon dans le four.', 'Le premier « c\'est » veut dire « cela est ». Le second vient de « se gonfler » (je me suis gonflé) : « s\'est ».'),
    CS('h5-cui-402', 4, T, 'Avec ses copains, Paul décore', 'ces', 'petits gâteaux-ci de vermicelles colorés.', '« Ses copains » sont ceux de Paul. Mais on montre les gâteaux-ci : au singulier, « ce gâteau-ci ». C\'est « ces ».'),
    CE('h5-cui-403', 4, T, 'Lila', 'sait', 'que c\'est la levure qui fait gonfler le pain.', 'On peut dire « Lila savait que… » : c\'est le verbe savoir, donc « sait ». Plus loin, « c\'est » veut dire « cela est ».'),
    CS('h5-cui-404', 4, T, 'Ces oranges sont si juteuses que Jade en offre à', 'ses', 'voisins et à son cousin.', '« Ces oranges » sont montrées. Ici, comme « son cousin », les voisins sont ceux de Jade : « son voisin », donc « ses ».'),
    CE('h5-cui-405', 4, T, 'Hugo démoule son premier flan sans le casser :', 'c\'est', 'réussi, et toute la famille applaudit !', '« Réussi » ressemble à un participe, mais « se réussir » n\'existe pas. On peut dire « cela est réussi » : « c\'est ».'),
    CS('h5-cui-406', 4, T, 'La mayonnaise, que Tom fouette depuis cinq minutes,', 's\'est', 'enfin épaissie.', 'Le verbe est loin de « la mayonnaise » : c\'est « s\'épaissir » (je me suis épaissi). On écrit « s\'est ».'),
    CS('h5-cui-407', 4, T, 'Le pique-nique sous la pluie ? Finalement, ça', 's\'est', 'très bien passé, avec des crêpes à l\'abri.', '« Ça » fait penser à « c\'est », mais ici c\'est le verbe « se passer » (ça se passe bien). On écrit « s\'est ».'),
    CE('h5-cui-408', 4, T, 'Mon oncle, qui tient une boulangerie près de la gare,', 'sait', 'faire plus de dix sortes de pains.', 'Le verbe est loin de « mon oncle » : on peut dire « mon oncle savait faire… ». C\'est le verbe savoir : « sait ».'),
    CS('h5-cui-409', 4, T, 'Le soleil s\'est levé sur le marché : admire', 'ces', 'paniers de cerises là-bas !', '« S\'est levé » vient de « se lever ». Ensuite, on montre les paniers là-bas : « ce panier », donc « ces ».'),
    CE('h5-cui-410', 4, T, 'Ces crêpes sont réussies : la pâte', 's\'est', 'bien étalée dans la poêle.', '« Ces » montre les crêpes. Ici, c\'est le verbe « s\'étaler » : on dirait « je me suis étalé ». C\'est « s\'est ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-cui-101', 1, T, 'Le boulanger se lève bien', 'plus tôt', 'que tout le monde pour cuire le pain.', 'On peut dire « bien plus tard que tout le monde » : on parle de l\'heure du réveil, donc « plus tôt ».'),
    PT('h6-cui-102', 1, T, 'Le samedi, le marché ouvre une heure', 'plus tôt', 'que la semaine.', 'On peut dire « une heure plus tard » : la phrase parle du moment de l\'ouverture, donc « plus tôt ».'),
    PT('h6-cui-103', 1, T, 'Si tu avais sorti la tarte cinq minutes', 'plus tôt', ', elle serait moins dorée.', 'On peut dire « cinq minutes plus tard » : on parle du moment où sort la tarte, donc « plus tôt » en deux mots.'),
    PT('h6-cui-104', 1, T, 'Cette année, les cerises sont mûres deux semaines', 'plus tôt', 'que d\'habitude.', 'On peut dire « deux semaines plus tard que d\'habitude » : c\'est une question de date, donc « plus tôt ».'),
    PT('h6-cui-105', 1, T, 'Les invités arrivent à midi : commence la soupe un peu', 'plus tôt', '.', 'On peut dire « un peu plus tard » : la phrase parle du moment où l\'on cuisine, donc « plus tôt ».'),
    PT('h6-cui-106', 1, T, 'Pour le goûter, Emma prend', 'plutôt', 'une pomme qu\'un gâteau.', 'Cela veut dire « de préférence » : Emma choisit la pomme. « Prend plus tard une pomme » n\'a pas de sens.'),
    PT('h6-cui-107', 1, T, 'Cette soupe de potiron est', 'plutôt', 'épaisse.', 'Cela veut dire « assez épaisse » : « la soupe est plus tard épaisse » ne veut rien dire. On écrit « plutôt ».'),
    PT('h6-cui-108', 1, T, 'Pour fouetter la crème, utilise', 'plutôt', 'un fouet électrique.', 'Cela veut dire « de préférence » : on ne peut pas dire « utilise plus tard un fouet ». En un mot : « plutôt ».'),
    PT('h6-cui-109', 1, T, 'Les tomates du jardin poussent', 'plutôt', 'bien cette année.', 'Cela veut dire « assez bien » : « poussent plus tard bien » n\'a pas de sens. On écrit « plutôt » en un mot.'),
    PT('h6-cui-110', 1, T, 'Ces macarons à la pistache sont', 'plutôt', 'réussis pour un premier essai !', 'Cela veut dire « assez réussis » : « plus tard réussis » ne veut rien dire. On écrit donc « plutôt ».'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-cui-201', 2, T, '', 'Quand', 'de grosses bulles apparaissent à la surface de l\'eau, on y verse les pâtes.', 'On peut dire « lorsque de grosses bulles apparaissent » : on parle du moment où l\'on verse les pâtes, donc « quand ».'),
    QQ('h6-cui-202', 2, T, 'Le chocolat fond', 'quand', 'on le chauffe doucement au bain-marie.', 'On peut dire « lorsqu\'on le chauffe doucement » : c\'est le moment où il fond. On écrit « quand ».'),
    QQ('h6-cui-203', 2, T, '', 'Quand', 'les clémentines arrivent-elles sur les étals ?', 'On demande « à quel moment ? » : c\'est une question sur le temps, donc « quand ».'),
    QQ('h6-cui-204', 2, T, 'Les crêpes de la Chandeleur sont bien meilleures', 'quand', 'on les déguste encore chaudes.', 'On peut dire « lorsqu\'on les déguste encore chaudes » : le test marche, c\'est donc « quand ».'),
    QQ('h6-cui-205', 2, T, 'Préviens-moi, s\'il te plaît,', 'quand', 'le dessus du gâteau commencera à dorer.', 'On peut dire « préviens-moi lorsque le dessus du gâteau commencera à dorer » : on parle du moment, donc « quand ».'),
    QQ('h6-cui-206', 2, T, 'L\'entrée et le plat sont prêts ;', 'quant', 'au dessert, ce sera une surprise du chef.', 'Le mot est suivi de « au » : on veut dire « pour ce qui est du dessert ». On écrit « quant » avec un t.'),
    QQ('h6-cui-207', 2, T, 'Moi, je prends une gaufre ;', 'quant', 'à Lucas, il veut une crêpe.', '« Lorsque à Lucas » ne veut rien dire. Le mot est suivi de « à » : « pour ce qui est de Lucas ». C\'est « quant ».'),
    QQ('h6-cui-208', 2, T, 'Les haricots cuisent à la vapeur ;', 'quant', 'aux pommes de terre, elles dorent au four.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des pommes de terre ». On écrit « quant ».'),
    QQ('h6-cui-209', 2, T, 'Le chef a goûté ta sauce :', 'qu\'en', 'pense-t-il ?', '« Qu\'en pense-t-il ? » veut dire « que pense-t-il de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-cui-210', 2, T, 'Ce marchand de glaces n\'ouvre', 'qu\'en', 'été, près de la plage.', 'On peut dire « il n\'ouvre que en été » : c\'est « que » + « en », donc « qu\'en ».'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-cui-301', 3, T, 'Hier, le pâtissier a fermé sa boutique deux heures', 'plus tôt', 'pour préparer un grand gâteau de mariage.', 'On peut dire « il a fermé plus tard » : la phrase parle de l\'heure de fermeture, donc « plus tôt ».'),
    PT('h6-cui-302', 3, T, 'Pour réussir une pâte brisée bien friable, prends', 'plutôt', 'du beurre qui sort tout juste du réfrigérateur.', 'Cela veut dire « de préférence » : « prends plus tard du beurre » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-cui-303', 3, T, 'Malgré son nom qui impressionne, cette sauce au curry est', 'plutôt', 'douce : même les petits l\'apprécient.', 'Cela veut dire « assez douce » : « plus tard douce » ne veut rien dire. On écrit « plutôt » en un mot.'),
    PT('h6-cui-304', 3, T, 'Grâce au climat ensoleillé, les cerises de Provence mûrissent', 'plus tôt', 'que celles de Normandie.', 'On peut dire « elles mûrissent plus tard que celles de Normandie » : c\'est une question de moment, donc « plus tôt ».'),
    PT('h6-cui-305', 3, T, 'Au lieu du sucre blanc, mets', 'plutôt', 'du miel dans ton yaourt.', '« Au lieu de » montre un choix : cela veut dire « de préférence ». On ne dit pas « mets plus tard du miel ».'),
    QQ('h6-cui-306', 3, T, 'Toute la tablée applaudit', 'quand', ', fier de lui, le chef apporte enfin la paella.', 'Le sujet « le chef » est séparé du mot, mais on peut dire « lorsque, fier de lui, le chef apporte la paella » : c\'est le moment des applaudissements, donc « quand ».'),
    QQ('h6-cui-307', 3, T, 'Les tomates sont rouges ;', 'quant', 'aux poivrons, ils sont verts ou jaunes.', 'Le mot est suivi de « aux » : « pour ce qui est des poivrons ». « Lorsque aux poivrons » n\'a pas de sens : « quant ».'),
    QQ('h6-cui-308', 3, T, 'Les châtaignes fraîches, on ne les trouve guère', 'qu\'en', 'automne, quand elles tombent des arbres.', '« Ne… guère que » veut dire « presque seulement » : « on ne les trouve guère que en automne ». C\'est « que » + « en », « qu\'en ».'),
    QQ('h6-cui-309', 3, T, '', 'Quand', 'viendra enfin la saison des fraises, nous ferons des confitures.', 'Le sujet est inversé (« la saison viendra »), mais on peut dire « lorsque viendra la saison » : c\'est le moment, donc « quand ».'),
    QQ('h6-cui-310', 3, T, 'Grand-père se demande', 'quand', 'les premières asperges arriveront au marché.', 'Il se demande « à quel moment » elles arriveront : on parle du temps, on écrit donc « quand ».'),

    // Palier 4 : pièges
    QQ('h6-cui-401', 4, T, 'Quand le four est chaud, on enfourne le poulet ;', 'quant', 'aux légumes, ils attendent un peu.', 'Le premier « quand » veut dire « lorsque ». Le second est suivi de « aux » : « pour ce qui est des légumes ». « Quant ».'),
    PT('h6-cui-402', 4, T, 'Le gâteau est plutôt réussi, même s\'il est sorti du four dix minutes', 'plus tôt', '.', '« Plutôt réussi » veut dire « assez réussi ». Mais on peut dire « dix minutes plus tard » : ici, c\'est « plus tôt ».'),
    PT('h6-cui-403', 4, T, 'Ce gâteau a cuit plus tôt que le pain, et il est', 'plutôt', 'moelleux.', '« Plus tôt que le pain » parle du temps. Ici, cela veut dire « assez moelleux » : on écrit « plutôt ».'),
    QQ('h6-cui-404', 4, T, '', 'Qu\'en', 'feras-tu, de toutes ces belles cerises : une tarte ou un clafoutis ?', 'On ne demande pas « à quel moment », mais « que feras-tu de ces cerises ? » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-cui-405', 4, T, 'Quant au pain, on l\'achète', 'quand', 'la boulangerie ouvre, à sept heures.', '« Quant au pain » veut dire « pour ce qui est du pain ». Ici, on peut dire « lorsque la boulangerie ouvre » : « quand ».'),
    PT('h6-cui-406', 4, T, 'D\'habitude, on dîne plutôt tard, mais pour l\'anniversaire de Mamie, on mange', 'plus tôt', '.', '« Plutôt tard » veut dire « assez tard ». Mais ici, on peut dire « on mange plus tard » : c\'est l\'heure, donc « plus tôt ».'),
    QQ('h6-cui-407', 4, T, 'Les élèves se pressent vers la cantine', 'quand', ', à midi, la cloche sonne enfin.', 'Attention, « à » vient juste après le mot ! Mais on peut dire « lorsque, à midi, la cloche sonne » : c\'est le moment, donc « quand ».'),
    QQ('h6-cui-408', 4, T, 'Mon père cuisine les légumes ; mon grand frère,', 'quant', 'à lui, prépare le dessert.', 'Le mot est loin du début, mais il est suivi de « à » : « pour ce qui est de lui ». On écrit « quant ».'),
    PT('h6-cui-409', 4, T, 'La boulangerie, qui ferme d\'habitude à vingt heures, fermera deux heures', 'plus tôt', 'ce soir.', 'Le mot est loin de « la boulangerie », mais on peut dire « deux heures plus tard » : c\'est l\'heure, donc « plus tôt ».'),
    PT('h6-cui-410', 4, T, 'Papa préfère pétrir sa pâte à pizza lui-même', 'plutôt', 'que de l\'acheter toute prête.', 'Attention au « que » qui suit ! « Plus tôt que » comparerait deux moments ; ici, cela veut dire « au lieu de » : « plutôt ».')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-cui-101', 1, T, 'Le maraîcher vient au marché', 'tous', 'les mercredis.', 'Le nom « mercredis » est masculin pluriel, avec « les » devant : on écrit « tous les mercredis ».'),
    TT('h7-cui-102', 1, T, 'Marcovaldo guette', 'tous', 'les champignons de la ville.', 'Devant « les champignons », un nom masculin pluriel, on écrit « tous » avec un s.'),
    TT('h7-cui-103', 1, T, '', 'Tous', 'les gâteaux de la vitrine ont l\'air délicieux.', '« Les gâteaux » est un nom masculin pluriel, avec « les » devant : on écrit « tous les gâteaux ».'),
    TT('h7-cui-104', 1, T, 'Mon frère a mangé', 'tout', 'le paquet de biscuits.', 'Devant « le paquet », un nom masculin singulier, on écrit « tout » sans s et sans e.'),
    TT('h7-cui-105', 1, T, '', 'Tout', 'le quartier sent le pain chaud le matin.', '« Le quartier » est masculin singulier, avec « le » devant : on écrit « tout le quartier ».'),
    TT('h7-cui-106', 1, T, 'Il a fallu', 'tout', 'un week-end pour préparer ce repas de fête.', '« Un week-end » est un nom masculin singulier : on écrit « tout un week-end », sans s et sans e.'),
    TT('h7-cui-107', 1, T, 'Nous avons cuisiné', 'toute', 'la matinée avec Mamie.', '« La matinée » est un nom féminin singulier : on écrit « toute la matinée », avec un e.'),
    TT('h7-cui-108', 1, T, '', 'Toute', 'la classe a préparé une salade de fruits.', '« La classe » est féminin singulier, avec « la » devant : on écrit « toute la classe ».'),
    TT('h7-cui-109', 1, T, 'Range', 'toutes', 'les épices sur la petite étagère.', '« Les épices » est un nom féminin pluriel : on écrit « toutes », avec un e et un s.'),
    TT('h7-cui-110', 1, T, 'Lou a cueilli', 'toutes', 'les framboises du jardin.', '« Les framboises » est féminin pluriel : on écrit « toutes les framboises », avec -es.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-cui-201', 2, T, 'Maman dit', 'qu\'elle', 'fera une tarte aux poires dimanche.', 'On peut dire « Maman dit qu\'il fera une tarte » : ça marche, c\'est donc « que » + « elle », « qu\'elle ».'),
    QE('h7-cui-202', 2, T, 'Avant de servir ses invités, Léa goûte la soupe pour vérifier', 'qu\'elle', 'est assez salée.', 'On peut remplacer par « pour vérifier qu\'il est salé » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-cui-203', 2, T, 'La pâtissière espère', 'qu\'elle', 'gagnera le concours de gâteaux.', 'On peut dire « elle espère qu\'il gagnera » : le test marche, c\'est « que » + « elle », « qu\'elle ».'),
    QE('h7-cui-204', 2, T, '', 'Quelle', 'bonne odeur de cannelle dans la cuisine !', 'On s\'exclame sur « odeur », un nom féminin singulier : on écrit « quelle », avec -le.'),
    QE('h7-cui-205', 2, T, 'Dans', 'quelle', 'casserole faut-il faire fondre le beurre ?', '« Casserole » est un nom féminin singulier, et « qu\'il casserole » n\'a pas de sens : on écrit « quelle ».'),
    QE('h7-cui-206', 2, T, '', 'Quelle', 'est ta recette préférée pour le goûter ?', 'On ne peut pas dire « qu\'il est ta recette ». Le mot va avec « recette », féminin singulier : « quelle ».'),
    QE('h7-cui-207', 2, T, '', 'Quel', 'délicieux parfum de vanille et de beurre fondu, Mamie !', 'On s\'exclame sur « parfum », masculin singulier, et non sur « vanille » : on écrit « quel », sans e.'),
    QE('h7-cui-208', 2, T, 'Devine', 'quel', 'fruit on écrase pour faire le guacamole !', 'Le mot va avec « fruit », un nom masculin singulier (c\'est l\'avocat) : on écrit « quel ».'),
    QE('h7-cui-209', 2, T, '', 'Quelles', 'épices parfumées mets-tu dans ton couscous du dimanche ?', '« Épices » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-cui-210', 2, T, 'Regarde', 'quelles', 'jolies couleurs ont ces poivrons !', 'Le mot va avec « couleurs », féminin pluriel, et non avec « poivrons » : on écrit « quelles ».'),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-cui-301', 3, T, 'Dès onze heures, le boulanger du village avait vendu', 'toutes', 'ses baguettes aux céréales.', 'Ici, c\'est « ses » et non « les », mais « baguettes » est un nom féminin pluriel : on écrit « toutes ».'),
    TT('h7-cui-302', 3, T, 'Pendant que nous marchions dans les bois, le bouillon de légumes a mijoté', 'tout', 'le temps de notre promenade.', '« Temps » finit par un s, mais il est singulier : on voit « le » devant. On écrit « tout le temps », sans s.'),
    TT('h7-cui-303', 3, T, 'Grâce aux variétés qui se conservent bien, on trouve des pommes au marché', 'toute', 'l\'année.', 'Avec « l\' », on ne voit pas le genre : on dit « une année », féminin singulier. On écrit « toute l\'année ».'),
    TT('h7-cui-304', 3, T, 'Après le service, les commis récurent un à un', 'tous', 'les plats et toutes les casseroles.', 'Le mot est devant « les plats », masculin pluriel : on écrit « tous ». Devant « les casseroles », féminin pluriel, on écrit « toutes ».'),
    TT('h7-cui-305', 3, T, 'Pour ce flan onctueux, il faudra casser', 'tous', 'ces œufs frais de la ferme.', 'Ici, c\'est « ces » et non « les », mais « œufs » est un nom masculin pluriel : on écrit « tous ».'),
    QE('h7-cui-306', 3, T, 'Clara range la farine dès', 'qu\'elle', 'a fini sa pâte.', 'On peut dire « dès qu\'il a fini sa pâte » : le test marche, c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-cui-307', 3, T, 'Ces tartines de miel au petit déjeuner,', 'quel', 'bonheur !', 'Le mot va avec « bonheur », masculin singulier, et non avec « tartines », plus haut : on écrit « quel ».'),
    QE('h7-cui-308', 3, T, '', 'Quelle', 'est donc la fête pour laquelle on prépare la galette des rois ?', 'Le nom vient après le verbe : « la fête », féminin singulier. « Qu\'il est la fête » n\'a pas de sens : « quelle ».'),
    QE('h7-cui-309', 3, T, 'Le chef nous montre', 'quelles', 'herbes il cueille dans son jardin.', '« Herbes » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-cui-310', 3, T, 'Ma tante connaît tant de recettes', 'qu\'elle', 'pourrait écrire un livre.', 'On peut dire « tant de recettes qu\'il pourrait écrire » : c\'est « que » + « elle », donc « qu\'elle ».'),

    // Palier 4 : pièges
    QE('h7-cui-401', 4, T, 'Quelle tarte choisit Lina ? Je crois', 'qu\'elle', 'prendra celle aux abricots.', '« Quelle tarte » va avec un nom. Ici, on peut dire « je crois qu\'il prendra » : c\'est « qu\'elle ».'),
    TT('h7-cui-402', 4, T, 'Tout le gâteau a été mangé, mais', 'toutes', 'les bougies sont restées sur la table.', '« Tout le gâteau » est au singulier. Mais « les bougies » est féminin pluriel : on écrit « toutes ».'),
    TT('h7-cui-403', 4, T, 'Mon grand-père a planté', 'tous', 'ses pieds de tomates en mai.', 'Attention à « tomates » ! Le mot va avec « ses pieds », masculin pluriel : on écrit « tous ».'),
    TT('h7-cui-404', 4, T, 'La tarte aux pommes sort du four', 'toute', 'dorée et fumante.', 'Ici, le mot veut dire « tout à fait ». Il reste « tout », sauf devant un adjectif féminin qui commence par une consonne : « toute dorée ».'),
    TT('h7-cui-405', 4, T, 'Les deux sœurs ont partagé', 'tout', 'le gâteau au yaourt.', 'Attention : « les deux sœurs » est pluriel, mais le mot va avec « le gâteau », masculin singulier : « tout ».'),
    QE('h7-cui-406', 4, T, 'Elle se demande', 'quel', 'fromage ira le mieux avec cette salade.', 'Le mot « elle » est tout près, mais « qu\'il fromage » n\'a pas de sens. Il va avec « fromage », masculin : « quel ».'),
    QE('h7-cui-407', 4, T, 'Les crêpes sont prêtes : avec', 'quelles', 'garnitures veux-tu les manger ?', '« Garnitures » est un nom féminin pluriel, et « qu\'il garnitures » n\'a pas de sens : on écrit « quelles ».'),
    QE('h7-cui-408', 4, T, 'Quel plaisir pour Inès : sa maman dit', 'qu\'elle', 'peut lécher le bol de chocolat !', '« Quel plaisir » va avec un nom. Ici, on peut dire « sa maman dit qu\'il peut » : c\'est « qu\'elle ».'),
    QE('h7-cui-409', 4, T, 'Ma mère, qui adore les légumes du marché, pense', 'qu\'elle', 'achètera des poireaux.', 'Le mot est loin de « ma mère », mais on peut dire « pense qu\'il achètera » : c\'est « que » + « elle ».'),
    TT('h7-cui-410', 4, T, 'Pour la fête du village, le boulanger prépare', 'toutes', 'sortes de pains.', 'Il n\'y a pas de « les », mais « sortes » est un nom féminin pluriel : on écrit « toutes sortes ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-cui-101', 1, T, 'Ajoute un', 'peu', 'de sel dans la soupe.', '« Un peu de sel » veut dire « pas beaucoup de sel » : « un pouvait de sel » n\'a pas de sens. C\'est « peu ».'),
    PP('h8-cui-102', 1, T, 'Cette recette demande', 'peu', 'de temps : vingt minutes suffisent.', 'Cela veut dire « pas beaucoup de temps » : « demande pouvait de temps » ne veut rien dire. On écrit « peu ».'),
    PP('h8-cui-103', 1, T, 'Ce petit restaurant a', 'peu', 'de tables, mais il est toujours plein.', 'Cela veut dire « pas beaucoup de tables » : ce n\'est pas le verbe pouvoir. On écrit « peu ».'),
    PP('h8-cui-104', 1, T, 'Laisse reposer la pâte un', 'peu', 'avant de faire les crêpes.', '« Un peu » veut dire « un petit moment » : « reposer un pouvait » n\'a pas de sens. On écrit « peu ».'),
    PP('h8-cui-105', 1, T, 'Avec des pommes, on', 'peut', 'faire une compote ou une tarte.', 'On peut dire « on pouvait faire une compote » : c\'est le verbe pouvoir avec « on », donc « peut ».'),
    PP('h8-cui-106', 1, T, 'Dans Le Festin de Babette, Babette', 'peut', 'préparer un dîner.', 'On peut dire « Babette pouvait préparer » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-cui-107', 1, T, 'Une banane bien mûre', 'peut', 'remplacer une partie du sucre dans un gâteau.', 'On peut dire « une banane pouvait remplacer le sucre » : c\'est le verbe pouvoir avec « elle », donc « peut ».'),
    PP('h8-cui-108', 1, T, 'Tu', 'peux', 'couper le pain pendant que je mets la table ?', 'On peut dire « tu pouvais couper le pain » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-cui-109', 1, T, 'Je ne', 'peux', 'plus avaler une bouchée : quel bon repas !', 'On peut dire « je ne pouvais plus avaler » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-cui-110', 1, T, 'Si tu veux, tu', 'peux', 'ajouter des pépites de chocolat.', 'On peut dire « tu pouvais ajouter des pépites » : c\'est le verbe pouvoir. Avec « tu », c\'est « peux ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-cui-201', 2, T, 'Pour les crêpes de ce soir, il', 'n\'y', 'a malheureusement plus une goutte de lait.', 'C\'est l\'expression « il y a » avec « ne… plus » : « il n\'y a plus de lait ». On écrit « n\'y ».'),
    NY('h8-cui-202', 2, T, 'Le marché est fermé le lundi : on', 'n\'y', 'trouve aucun marchand.', 'On peut dire « on ne trouve là aucun marchand » : « y » veut dire « au marché ». C\'est « n\'y ».'),
    NY('h8-cui-203', 2, T, 'Cette pâtisserie est loin, alors nous', 'n\'y', 'allons que le dimanche.', 'On peut dire « nous n\'allons là que le dimanche » : c\'est « ne » + « y » (à la pâtisserie), donc « n\'y ».'),
    NY('h8-cui-204', 2, T, 'Ce plat est très épicé ; mon petit frère', 'n\'y', 'touche pas.', 'On peut dire « il ne touche pas à cela » : c\'est « ne » + « y » (au plat), donc « n\'y ».'),
    NY('h8-cui-205', 2, T, 'Le sucre est rangé en haut du placard, et Léo', 'n\'y', 'arrive pas sans un tabouret.', 'On peut dire « Léo n\'arrive pas là sans un tabouret » : « y » veut dire « en haut du placard ». C\'est « n\'y ».'),
    NY('h8-cui-206', 2, T, 'Ce gâteau spécial, préparé pour mon amie allergique, ne contient', 'ni', 'œufs ni lait.', 'On refuse deux choses à la suite : pas d\'œufs, pas de lait. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-cui-207', 2, T, 'Dans mon sandwich au jambon, je ne veux', 'ni', 'moutarde piquante ni cornichons.', 'Je refuse deux choses : la moutarde et les cornichons. Le mot les relie, on écrit « ni ».'),
    NY('h8-cui-208', 2, T, 'Ce matin, le boulanger n\'avait', 'ni', 'croissants ni pains au lait.', 'Deux choses manquent : les croissants et les pains au lait. On ne peut pas dire « là » : on écrit « ni ».'),
    NY('h8-cui-209', 2, T, 'Pour alléger sa sauce, le chef n\'ajoute', 'ni', 'beurre ni crème fraîche.', 'Deux ingrédients sont refusés : le beurre et la crème. Le mot les relie, on écrit « ni ».'),
    NY('h8-cui-210', 2, T, 'Pour ce pique-nique, on n\'a besoin', 'ni', 'de couteaux ni de fourchettes.', 'On refuse deux choses : les couteaux et les fourchettes. Le mot les relie, c\'est « ni ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-cui-301', 3, T, 'Robuste et lourde, cette vieille cocotte en fonte', 'peut', 'passer directement du feu au four.', 'Le sujet « cette cocotte » est précédé de deux adjectifs : on peut dire « elle pouvait passer au four ». C\'est « peut ».'),
    PP('h8-cui-302', 3, T, 'Pour garder le goût du fruit, Mamie met', 'peu', 'de sucre dans sa compote de rhubarbe.', 'Cela veut dire « pas beaucoup de sucre » : « met pouvait de sucre » n\'a pas de sens. On écrit « peu ».'),
    PP('h8-cui-303', 3, T, 'Avec ce mixeur, en une minute à peine,', 'peux', '-tu préparer un smoothie ?', 'Le sujet « tu » est placé après le verbe : « pouvais-tu préparer… ? » marche. Avec « tu », on écrit « peux ».'),
    PP('h8-cui-304', 3, T, 'Si tu t\'occupes de la soupe, moi, je', 'peux', 'éplucher et râper les carottes.', 'On peut dire « moi, je pouvais éplucher les carottes » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-cui-305', 3, T, 'Au cœur de l\'été, quand elles abondent, les courgettes coûtent', 'peu', 'cher au marché.', '« Coûtent peu cher » veut dire « ne coûtent pas beaucoup » : ce n\'est pas le verbe pouvoir. On écrit « peu ».'),
    NY('h8-cui-306', 3, T, 'Le potager est au fond du jardin ; Papi', 'n\'y', 'va que le matin.', 'On peut dire « Papi ne va là que le matin » : « y » veut dire « au potager ». C\'est « ne » + « y », « n\'y ».'),
    NY('h8-cui-307', 3, T, 'Ce dessert léger, à base de fromage blanc, n\'est', 'ni', 'trop sucré ni trop gras.', 'On refuse deux idées : trop sucré et trop gras. Le « n\' » est déjà devant « est » : le mot les relie, c\'est « ni ».'),
    NY('h8-cui-308', 3, T, 'Les enfants ont tout rangé : sur la table, il', 'n\'y', 'a plus la moindre miette !', '« Il n\'y a plus la moindre miette » : c\'est l\'expression « il y a » avec « ne… plus ». On écrit « n\'y ».'),
    NY('h8-cui-309', 3, T, 'Pour cette salade de fruits exotiques, on n\'utilise', 'ni', 'sucre ajouté ni sirop : les fruits suffisent.', 'Deux choses sont refusées : le sucre et le sirop. Le « n\' » est déjà devant « utilise » : c\'est « ni ».'),
    NY('h8-cui-310', 3, T, 'La cuisine est rangée : il', 'n\'y', 'traîne plus aucun bol sale.', 'On peut dire « il ne traîne plus là aucun bol » : « y » veut dire « dans la cuisine ». C\'est « n\'y ».'),

    // Palier 4 : pièges
    PP('h8-cui-401', 4, T, 'Ce soir, nous mangerons', 'peut', '-être des lasagnes.', '« Peut-être » s\'écrit avec un t : on pourrait dire « cela pouvait être ». C\'est le verbe pouvoir.'),
    PP('h8-cui-402', 4, T, 'On peut faire une bonne sauce avec très', 'peu', 'd\'ingrédients.', '« On peut » vient de pouvoir. Mais ici, « très peu d\'ingrédients » veut dire « pas beaucoup » : « peu ».'),
    PP('h8-cui-403', 4, T, 'Si tu as encore un peu faim, tu', 'peux', 'prendre une clémentine.', '« Un peu faim » veut dire « pas très faim ». Ici, on dit « tu pouvais prendre » : avec « tu », c\'est « peux ».'),
    PP('h8-cui-404', 4, T, 'Le saladier en verre, que Mamie a reçu en cadeau,', 'peut', 'contenir deux litres de compote.', 'Le verbe est loin du « saladier » : on peut dire « le saladier pouvait contenir ». C\'est « peut ».'),
    PP('h8-cui-405', 4, T, 'Verse le lait', 'peu', 'à peu en remuant la pâte à crêpes.', '« Peu à peu » veut dire « petit à petit » : ce n\'est pas le verbe pouvoir. On écrit « peu ».'),
    NY('h8-cui-406', 4, T, 'Il n\'y a plus de pain, alors on ne fera', 'ni', 'tartines ni sandwichs.', '« Il n\'y a » contient « n\'y ». Ensuite, on refuse deux choses, les tartines et les sandwichs : c\'est « ni ».'),
    NY('h8-cui-407', 4, T, 'Ni le pâtissier ni son apprenti', 'n\'y', 'croyaient, mais le soufflé a bien gonflé !', '« Ni le pâtissier ni son apprenti » relie deux personnes. Ici, on peut dire « ne croyaient pas à cela » : « n\'y ».'),
    NY('h8-cui-408', 4, T, 'Ce marché couvert, plein de fruits du monde, est si grand qu\'on', 'n\'y', 'trouve jamais vite la sortie !', 'Le mot est loin de « ce marché », mais on peut dire « on ne trouve jamais vite la sortie là-dedans » : c\'est « n\'y ».'),
    NY('h8-cui-409', 4, T, 'Mamie assaisonne sa purée sans sel', 'ni', 'poivre, juste avec une pincée de muscade.', 'Il n\'y a pas de « ne » ici, mais « sans… ni » relie deux choses refusées, le sel et le poivre : on écrit « ni ».'),
    NY('h8-cui-410', 4, T, 'Mes cousins adorent la cuisine de Mamie, mais ils', 'n\'y', 'entrent jamais sans se laver les mains.', 'On peut dire « ils n\'entrent jamais là » : « y » veut dire « dans la cuisine ». C\'est « ne » + « y », « n\'y ».')
  ]);
})();
