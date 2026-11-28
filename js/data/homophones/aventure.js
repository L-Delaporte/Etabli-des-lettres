/** Thème aventure : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'aventure';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : QCM a / à / as / ah
    A('h1-ave-101', 1, T, 'La guide', 'a', 'repéré des traces de pas dans le sable.'),
    A('h1-ave-102', 1, T, 'Notre équipe', 'a', 'installé le campement au bord du lac.'),
    A('h1-ave-103', 1, T, 'Mon cousin', 'a', 'dessiné une carte de l\'île avec des crayons de couleur.'),
    A('h1-ave-104', 1, T, 'Les randonneurs arrivent', 'à', 'la cabane avant le coucher du soleil.'),
    A('h1-ave-105', 1, T, 'Nous descendons la rivière', 'à', 'bord d\'un petit radeau.'),
    A('h1-ave-106', 1, T, 'La grotte se trouve', 'à', 'deux heures de marche du village.'),
    A('h1-ave-107', 1, T, 'Tu', 'as', 'trouvé la sortie du labyrinthe de maïs !'),
    A('h1-ave-108', 1, T, 'Tu', 'as', 'bien rangé la boussole dans ton sac ?'),
    A('h1-ave-109', 1, T, '', 'Ah', '! Voici enfin le sommet de la montagne.'),
    // Palier 2 : QCM et / est / es / ai
    E('h1-ave-201', 2, T, 'Le sentier', 'est', 'bordé de fougères géantes.'),
    E('h1-ave-202', 2, T, 'Notre cabane', 'est', 'perchée en haut d\'un grand chêne.'),
    E('h1-ave-203', 2, T, 'Le désert', 'est', 'immense sous le ciel étoilé.'),
    E('h1-ave-204', 2, T, 'Sacha prend sa lampe frontale', 'et', 'entre dans la grotte.'),
    E('h1-ave-205', 2, T, 'Il fait chaud', 'et', 'humide au cœur de la jungle.'),
    E('h1-ave-206', 2, T, 'Nous avons pris une gourde, une corde', 'et', 'une boussole.'),
    E('h1-ave-207', 2, T, 'Tu', 'es', 'la première à atteindre le refuge !'),
    E('h1-ave-208', 2, T, 'J\'', 'ai', 'découvert une source d\'eau fraîche derrière les rochers.'),
    E('h1-ave-209', 2, T, 'La boussole de grand-père', 'est', 'toujours aussi précise.'),
    // Palier 3 : saisie, a / à et et / est mélangés
    A('h1-ave-301', 3, T, 'Le pont de lianes', 'a', 'résisté au passage de toute l\'équipe.'),
    A('h1-ave-302', 3, T, 'Chaque soir, nous racontons des histoires', 'à', 'la lueur du feu de camp.'),
    E('h1-ave-303', 3, T, 'La vue depuis le col', 'est', 'magnifique.'),
    E('h1-ave-304', 3, T, 'Les singes crient', 'et', 'sautent de branche en branche.'),
    A('h1-ave-305', 3, T, 'Léo', 'a', 'gravé nos prénoms sur le livre d\'or du refuge.'),
    E('h1-ave-306', 3, T, 'Le coffre est lourd', 'et', 'couvert de vieux coquillages.'),
    A('h1-ave-307', 3, T, 'Nous partirons', 'à', 'l\'aube pour voir le soleil se lever sur les dunes.'),
    E('h1-ave-308', 3, T, 'Tu', 'es', 'vraiment douée pour lire les cartes !'),
    A('h1-ave-309', 3, T, 'Tu', 'as', 'déjà dormi sous une tente ?'),
    // Palier 4 : saisie, pièges
    A('h1-ave-401', 4, T, 'Maya', 'a', 'à traverser encore un pont de cordes avant le campement.'),
    A('h1-ave-402', 4, T, 'Notre groupe a', 'à', 'escalader une dernière dune avant la pause.'),
    E('h1-ave-403', 4, T, 'C\'', 'est', 'ici que les pirates enterraient leurs trésors.'),
    A('h1-ave-404', 4, T, '', 'À', 'la fin de la randonnée, nous avons vu des chamois.'),
    A('h1-ave-405', 4, T, 'Cette carte nous sert', 'à', 'la fois de guide et de souvenir.'),
    E('h1-ave-406', 4, T, 'Le trésor n\'', 'est', 'pas loin : suivez les flèches tracées à la craie !'),
    E('h1-ave-407', 4, T, 'Ma sœur', 'et', 'moi avons construit une cabane au fond du jardin.'),
    A('h1-ave-408', 4, T, 'L\'explorateur pense déjà', 'à', 'sa prochaine expédition.'),
    E('h1-ave-409', 4, T, 'Le refuge', 'est', 'à deux pas du lac.')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : QCM son / sont / on / ont
    S('h2-ave-101', 1, T, 'L\'aventurier ajuste', 'son', 'chapeau de paille avant le départ.'),
    S('h2-ave-102', 1, T, 'Clara a oublié', 'son', 'bonnet au campement.'),
    S('h2-ave-103', 1, T, 'Les dunes du désert', 'sont', 'dorées au coucher du soleil.'),
    S('h2-ave-104', 1, T, 'Les grimpeurs', 'sont', 'heureux d\'avoir atteint le sommet.'),
    S('h2-ave-105', 1, T, 'Ces cartes anciennes', 'sont', 'pleines de symboles mystérieux.'),
    O('h2-ave-106', 1, T, 'Dans la forêt,', 'on', 'entend chanter mille oiseaux.'),
    O('h2-ave-107', 1, T, '', 'On', 'allume une lanterne pour explorer la grotte.'),
    O('h2-ave-108', 1, T, 'Les explorateurs', 'ont', 'traversé le désert à dos de chameau.'),
    O('h2-ave-109', 1, T, 'Mes parents', 'ont', 'loué un canoë pour la journée.'),
    // Palier 2 : saisie son / sont
    S('h2-ave-201', 2, T, 'Le randonneur remplit', 'son', 'sac à dos de provisions.'),
    S('h2-ave-202', 2, T, 'Les pentes de ce volcan', 'sont', 'couvertes de fleurs.'),
    S('h2-ave-203', 2, T, 'Nos tentes', 'sont', 'prêtes pour la nuit.'),
    S('h2-ave-204', 2, T, 'Inès montre fièrement', 'son', 'premier fossile.'),
    S('h2-ave-205', 2, T, 'Les deux amies', 'sont', 'parties à l\'aube vers le glacier.'),
    S('h2-ave-206', 2, T, 'Chaque explorateur a', 'son', 'rôle dans l\'expédition.'),
    S('h2-ave-207', 2, T, 'Les ruines du vieux temple', 'sont', 'cachées sous la végétation.'),
    S('h2-ave-208', 2, T, 'Grâce à', 'son', 'sens de l\'orientation, Malik retrouve vite le chemin.'),
    S('h2-ave-209', 2, T, 'Où', 'sont', 'les jumelles ? Je veux observer les aigles.'),
    // Palier 3 : saisie on / ont
    O('h2-ave-301', 3, T, 'Au sommet,', 'on', 'voit trois pays à la fois.'),
    O('h2-ave-302', 3, T, 'Les enfants', 'ont', 'construit un radeau avec des branches.'),
    O('h2-ave-303', 3, T, 'Ce soir,', 'on', 'dormira à la belle étoile.'),
    O('h2-ave-304', 3, T, 'Les guides', 'ont', 'balisé le chemin avec des rubans rouges.'),
    O('h2-ave-305', 3, T, 'Si', 'on', 'suit la rivière, on arrivera au village.'),
    O('h2-ave-306', 3, T, 'Mes cousines', 'ont', 'aperçu un arc-en-ciel au-dessus de la cascade.'),
    O('h2-ave-307', 3, T, '', 'On', 'partage le goûter au pied du grand baobab.'),
    O('h2-ave-308', 3, T, 'Les spéléologues', 'ont', 'découvert une salle pleine de stalactites.'),
    O('h2-ave-309', 3, T, 'Dans cette cabane,', 'on', 'trouve des lampes pour tout le monde.'),
    // Palier 4 : saisie, pièges
    S('h2-ave-401', 4, T, 'Les randonneurs', 'sont', '-ils arrivés au refuge ?'),
    O('h2-ave-402', 4, T, '', 'Ont', '-ils vraiment trouvé la grotte secrète ?'),
    S('h2-ave-403', 4, T, 'Ils', 'sont', 'allés camper près du lac.'),
    S('h2-ave-404', 4, T, 'Elle prépare', 'son', 'expédition dans le Grand Nord.'),
    O('h2-ave-405', 4, T, '', 'On', 'a enfin trouvé le passage entre les rochers !'),
    O('h2-ave-406', 4, T, 'Mes amis et moi,', 'on', 'adore explorer les sentiers de la colline.'),
    O('h2-ave-407', 4, T, 'Il faut qu\'', 'on', 'plie la tente avant la pluie.'),
    S('h2-ave-408', 4, T, 'Nina encourage', 'son', 'équipe jusqu\'au sommet.'),
    O('h2-ave-409', 4, T, 'Les guides nous', 'ont', 'appris à lire les étoiles.')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : QCM ou / où / ce / se
    U('h3-ave-101', 1, T, 'Prends-tu la carte', 'ou', 'la boussole ?'),
    U('h3-ave-102', 1, T, 'On passe par le pont', 'ou', 'par le gué ?'),
    U('h3-ave-103', 1, T, 'Le trésor est enterré sous le vieux chêne', 'ou', 'près du puits.'),
    U('h3-ave-104', 1, T, 'Voici la plage', 'où', 'nous avons trouvé le coffre.'),
    U('h3-ave-105', 1, T, 'Sais-tu', 'où', 'mène ce sentier ?'),
    C('h3-ave-106', 1, T, '', 'Ce', 'matin, nous partons explorer la grotte.'),
    C('h3-ave-107', 1, T, 'Regarde', 'ce', 'drôle de rocher en forme de tortue !'),
    C('h3-ave-108', 1, T, 'Le soir, les randonneurs', 'se', 'réchauffent autour du feu.'),
    C('h3-ave-109', 1, T, 'Le petit groupe', 'se', 'faufile entre les lianes.'),
    C('h3-ave-110', 1, T, 'Nous adorons', 'ce', 'campement au bord de la rivière.'),
    // Palier 2 : saisie ou / où
    U('h3-ave-201', 2, T, 'Tu préfères dormir sous la tente', 'ou', 'dans la cabane ?'),
    U('h3-ave-202', 2, T, 'Voilà le sommet', 'où', 'flotte notre drapeau.'),
    U('h3-ave-203', 2, T, 'Nous irons au lac', 'ou', 'à la cascade, selon la météo.'),
    U('h3-ave-204', 2, T, 'La vallée', 'où', 'vivent les bouquetins est magnifique.'),
    U('h3-ave-205', 2, T, 'Faut-il tourner à gauche', 'ou', 'à droite au prochain carrefour ?'),
    U('h3-ave-206', 2, T, 'Je connais un endroit', 'où', 'les lucioles brillent la nuit.'),
    U('h3-ave-207', 2, T, 'Emporte une veste', 'ou', 'un pull, il fera frais là-haut.'),
    U('h3-ave-208', 2, T, 'Dis-moi', 'où', 'tu as caché la carte au trésor !'),
    U('h3-ave-209', 2, T, 'Pour la pause, on prend du chocolat', 'ou', 'des biscuits ?'),
    U('h3-ave-210', 2, T, 'Nous arrivons au refuge', 'où', 'une soupe chaude nous attend.'),
    // Palier 3 : saisie ce / se
    C('h3-ave-301', 3, T, 'Les explorateurs', 'se', 'reposent à l\'ombre d\'un palmier.'),
    C('h3-ave-302', 3, T, '', 'Ce', 'pont de cordes mène à l\'autre rive.'),
    C('h3-ave-303', 3, T, 'Mathis', 'se', 'souvient de chaque détail du voyage.'),
    C('h3-ave-304', 3, T, 'Nous traverserons', 'ce', 'désert en trois jours.'),
    C('h3-ave-305', 3, T, 'Les deux amies', 'se', 'partagent la dernière barre de céréales.'),
    C('h3-ave-306', 3, T, 'Grâce à', 'ce', 'vieux plan, nous avons trouvé la sortie.'),
    C('h3-ave-307', 3, T, 'Au loin, la montagne', 'se', 'cache derrière les nuages.'),
    C('h3-ave-308', 3, T, 'Personne ne connaissait', 'ce', 'sentier secret.'),
    C('h3-ave-309', 3, T, 'Le soleil', 'se', 'lève sur la jungle.'),
    C('h3-ave-310', 3, T, 'Le guide nous emmène vers', 'ce', 'lac aux eaux turquoise.'),
    // Palier 4 : saisie, pièges
    U('h3-ave-401', 4, T, 'Je me souviens du jour', 'où', 'nous avons vu notre premier volcan.'),
    U('h3-ave-402', 4, T, '', 'Où', 'allons-nous planter la tente ce soir ?'),
    C('h3-ave-403', 4, T, 'Les marcheurs font une pause pour', 'se', 'rafraîchir près de la source.'),
    C('h3-ave-404', 4, T, 'Raconte-nous', 'ce', 'que tu as vu au fond de la grotte !'),
    C('h3-ave-405', 4, T, 'Voilà', 'ce', 'qui rend cette île si spéciale.'),
    U('h3-ave-406', 4, T, 'À l\'instant', 'où', 'le soleil est apparu, tout le groupe a applaudi.'),
    C('h3-ave-407', 4, T, 'Il est temps de', 'se', 'mettre en route vers le sommet.'),
    U('h3-ave-408', 4, T, 'D\'', 'où', 'vient cette drôle de musique dans la forêt ?'),
    U('h3-ave-409', 4, T, 'Veux-tu marcher', 'ou', 'pédaler jusqu\'au lac ?'),
    C('h3-ave-410', 4, T, 'Les enfants adorent', 'se', 'cacher dans les hautes herbes de la savane.')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : QCM la / l'a / là / las
    L('h4-ave-101', 1, T, 'Nina déplie', 'la', 'carte de l\'île.'),
    L('h4-ave-102', 1, T, 'Le sifflet ? Hugo', 'l\'a', 'accroché à son sac.'),
    L('h4-ave-103', 1, T, 'Notre campement se trouve juste', 'là', ', derrière les dunes.'),
    L('h4-ave-104', 1, T, 'Ce petit chemin passe par', 'là', 'pour rejoindre la cascade.'),
    L('h4-ave-105', 1, T, 'Ce vieux phare, mon grand-père', 'l\'a', 'visité quand il était petit.'),
    L('h4-ave-106', 1, T, 'Nous gravissons', 'la', 'colline avant le lever du soleil.'),
    L('h4-ave-107', 1, T, 'Le trésor est caché', 'là', 'où la croix est dessinée.'),
    L('h4-ave-108', 1, T, 'La corde est solide : Lou', 'la', 'noue autour du tronc.'),
    L('h4-ave-109', 1, T, 'Un peu', 'las', ', le marcheur s\'assoit sur un rocher.'),
    L('h4-ave-110', 1, T, 'Le randonneur traverse', 'la', 'forêt de bambous.'),
    // Palier 2 : saisie la / l'a / là
    L('h4-ave-201', 2, T, 'Ce rocher pointu, Inès', 'l\'a', 'escaladé en dix minutes.'),
    L('h4-ave-202', 2, T, 'Attendez-moi', 'là', ', je reviens avec les gourdes !'),
    L('h4-ave-203', 2, T, 'Le guide ouvre', 'la', 'porte de la vieille cabane.'),
    L('h4-ave-204', 2, T, 'Le sentier des crêtes est superbe : notre guide', 'l\'a', 'choisi pour nous.'),
    L('h4-ave-205', 2, T, 'De', 'là', ', on aperçoit toute la vallée.'),
    L('h4-ave-206', 2, T, 'Elle aperçoit', 'la', 'cascade au détour du chemin.'),
    L('h4-ave-207', 2, T, 'Cette lanterne éclaire bien : je', 'la', 'garde pour la grotte.'),
    L('h4-ave-208', 2, T, 'Ce raccourci, personne ne', 'l\'a', 'jamais emprunté.'),
    L('h4-ave-209', 2, T, 'Le refuge se trouve', 'là', '-haut, près du glacier.'),
    L('h4-ave-210', 2, T, 'Toute', 'la', 'troupe chante en marchant vers le lac.'),
    // Palier 3 : saisie leur / leurs
    R('h4-ave-301', 3, T, 'La guide', 'leur', 'montre comment allumer un feu de camp.'),
    R('h4-ave-302', 3, T, 'Nous', 'leur', 'envoyons une carte postale depuis le désert.'),
    R('h4-ave-303', 3, T, 'Le vieux pêcheur', 'leur', 'indique le chemin de la cascade.'),
    R('h4-ave-304', 3, T, 'Je', 'leur', 'raconterai notre aventure en rentrant.'),
    R('h4-ave-305', 3, T, 'Les explorateurs vérifient', 'leurs', 'lampes frontales avant d\'entrer dans la grotte.'),
    R('h4-ave-306', 3, T, 'Les enfants remplissent', 'leurs', 'gourdes à la source.'),
    R('h4-ave-307', 3, T, 'Mes cousins ont accroché', 'leurs', 'hamacs entre deux palmiers.'),
    R('h4-ave-308', 3, T, 'Les exploratrices encouragent', 'leur', 'équipe jusqu\'au bout du sentier.', 'Devant un nom au singulier (une seule équipe), « leur » ne prend pas de s.'),
    R('h4-ave-309', 3, T, 'Les quatre amis préparent', 'leur', 'expédition depuis des semaines.', 'Devant un nom au singulier (une seule expédition), « leur » ne prend pas de s.'),
    R('h4-ave-310', 3, T, 'Les randonneurs atteignent enfin', 'leur', 'destination : un lac turquoise.', 'Devant un nom au singulier (une seule destination), « leur » ne prend pas de s.'),
    // Palier 4 : saisie, pièges
    L('h4-ave-401', 4, T, 'Quand Léon voit la montagne, il', 'la', 'regarde avec des étoiles dans les yeux.'),
    L('h4-ave-402', 4, T, 'Grand-mère connaît ce sentier : elle', 'l\'a', 'parcouru mille fois.'),
    L('h4-ave-403', 4, T, 'Nos amis nous attendent', 'là', '-bas, près du feu.'),
    R('h4-ave-404', 4, T, 'Je', 'leur', 'ai donné ma plus belle photo du glacier.'),
    R('h4-ave-405', 4, T, 'Le chef de l\'expédition', 'leur', 'a confié la boussole.'),
    R('h4-ave-406', 4, T, 'Les deux sœurs rangent', 'leurs', 'jumelles dans un étui.'),
    R('h4-ave-407', 4, T, 'Les campeurs ont monté', 'leur', 'grande tente commune près de la rivière.', 'Devant un nom au singulier (une seule tente), « leur » ne prend pas de s.'),
    L('h4-ave-408', 4, T, 'La pirogue glisse sur l\'eau : Sam', 'la', 'dirige avec une longue perche.'),
    L('h4-ave-409', 4, T, 'Retrouvons-nous', 'là', 'où le sentier se sépare en deux.'),
    R('h4-ave-410', 4, T, 'Les exploratrices notent', 'leurs', 'découvertes dans un grand carnet.')
  ]);
})();
