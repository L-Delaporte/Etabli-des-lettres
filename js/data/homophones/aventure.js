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
    A('h1-ave-103', 1, T, 'Jim Hawkins', 'a', 'trouvé la carte d\'une île au trésor.'),
    A('h1-ave-104', 1, T, 'Les randonneurs arrivent', 'à', 'la cabane avant le coucher du soleil.'),
    A('h1-ave-105', 1, T, 'Nous descendons la rivière', 'à', 'bord d\'un petit radeau.'),
    A('h1-ave-106', 1, T, 'La grotte se trouve', 'à', 'deux heures de marche du village.'),
    A('h1-ave-107', 1, T, 'Tu', 'as', 'trouvé la sortie du labyrinthe de maïs !'),
    A('h1-ave-108', 1, T, 'Tu', 'as', 'bien rangé la boussole dans ton sac ?'),
    A('h1-ave-109', 1, T, '', 'Ah', '! Voici enfin le sommet de la montagne.'),
    // Palier 2 : QCM et / est / es / ai
    E('h1-ave-201', 2, T, 'Le sentier qui longe la falaise', 'est', 'bordé de fougères géantes.'),
    E('h1-ave-202', 2, T, 'Notre cabane en planches', 'est', 'perchée en haut d\'un grand chêne.'),
    E('h1-ave-203', 2, T, 'La nuit, le désert', 'est', 'immense et silencieux sous le ciel étoilé.'),
    E('h1-ave-204', 2, T, 'Sacha allume sa lampe frontale', 'et', 'entre prudemment dans la grotte.'),
    E('h1-ave-205', 2, T, 'Au cœur de la jungle, l\'air reste chaud', 'et', 'très humide.'),
    E('h1-ave-206', 2, T, 'Dans nos sacs, nous avons glissé une gourde, une corde solide', 'et', 'une boussole.'),
    E('h1-ave-207', 2, T, 'Avec ta carte et ta boussole, tu', 'es', 'la première à atteindre le refuge !'),
    E('h1-ave-208', 2, T, 'En escaladant les rochers, j\'', 'ai', 'découvert une source d\'eau fraîche.'),
    E('h1-ave-209', 2, T, 'La vieille boussole de mon grand-père', 'est', 'toujours aussi précise qu\'autrefois.'),
    // Palier 3 : saisie, a / à et et / est mélangés
    A('h1-ave-301', 3, T, 'Malgré le vent, le pont de lianes suspendu au-dessus du ravin', 'a', 'résisté au passage de toute l\'équipe.'),
    A('h1-ave-302', 3, T, 'Chaque soir, blottis sous nos couvertures, nous racontons des légendes', 'à', 'la lueur vacillante du feu de camp.'),
    E('h1-ave-303', 3, T, 'La vue qu\'on découvre depuis le col, après six heures de montée,', 'est', 'tout simplement grandiose.'),
    E('h1-ave-304', 3, T, 'Surpris par l\'orage, les singes hurlent', 'et', 'bondissent de branche en branche.'),
    A('h1-ave-305', 3, T, 'Léo, qui aime laisser un souvenir de son passage,', 'a', 'inscrit nos prénoms dans le livre d\'or du refuge.'),
    E('h1-ave-306', 3, T, 'Le coffre que les plongeurs ont remonté est lourd', 'et', 'incrusté de vieux coquillages.'),
    A('h1-ave-307', 3, T, 'Pour admirer le lever du soleil sur les dunes, nous partirons', 'à', 'l\'aube.'),
    E('h1-ave-308', 3, T, 'Depuis quand', 'es', '-tu aussi douée pour déchiffrer les cartes anciennes ?'),
    A('h1-ave-309', 3, T, '', 'As', '-tu déjà dormi sous une tente, en pleine montagne ?'),
    // Palier 4 : saisie, pièges
    A('h1-ave-401', 4, T, 'Maya', 'a', 'à traverser encore un pont de cordes avant le campement.'),
    A('h1-ave-402', 4, T, 'Notre groupe a', 'à', 'escalader une dernière dune avant la pause.'),
    E('h1-ave-403', 4, T, 'C\'', 'est', 'ici que les pirates enterraient leurs trésors.'),
    A('h1-ave-404', 4, T, '', 'À', 'la fin de la randonnée, nous avons vu des chamois.'),
    A('h1-ave-405', 4, T, 'Cette carte nous sert', 'à', 'la fois de guide et de souvenir.'),
    E('h1-ave-406', 4, T, 'Le trésor n\'', 'est', 'pas loin : suivez les flèches tracées à la craie !'),
    E('h1-ave-407', 4, T, 'Ma sœur', 'et', 'moi avons construit une cabane au fond du jardin.'),
    A('h1-ave-408', 4, T, 'En vingt ans d\'expéditions, notre guide n\'', 'a', 'jamais contemplé une aurore boréale aussi éclatante.'),
    E('h1-ave-409', 4, T, 'Le refuge où nous dormirons ce soir', 'est', 'à deux pas du lac gelé.')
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
    O('h2-ave-108', 1, T, 'Tom Sawyer et Huckleberry Finn', 'ont', 'joué aux pirates.'),
    O('h2-ave-109', 1, T, 'Mes parents', 'ont', 'loué un canoë pour la journée.'),
    // Palier 2 : saisie son / sont
    S('h2-ave-201', 2, T, 'Avant chaque randonnée, le jeune guide remplit', 'son', 'sac à dos de provisions.'),
    S('h2-ave-202', 2, T, 'Les pentes de ce volcan endormi', 'sont', 'couvertes de fleurs sauvages.'),
    S('h2-ave-203', 2, T, 'Nos tentes, plantées à l\'abri du vent,', 'sont', 'prêtes pour la nuit.'),
    S('h2-ave-204', 2, T, 'Inès montre fièrement à la classe', 'son', 'premier fossile d\'ammonite.'),
    S('h2-ave-205', 2, T, 'Bien emmitouflées, les deux alpinistes', 'sont', 'parties à l\'aube vers le glacier.'),
    S('h2-ave-206', 2, T, 'Dans une expédition réussie, chaque membre a', 'son', 'rôle à jouer.'),
    S('h2-ave-207', 2, T, 'Les ruines du vieux temple', 'sont', 'cachées sous la végétation.'),
    S('h2-ave-208', 2, T, 'Grâce à', 'son', 'sens de l\'orientation, Malik retrouve vite le chemin.'),
    S('h2-ave-209', 2, T, 'Où', 'sont', 'les jumelles ? Je veux observer les aigles.'),
    // Palier 3 : saisie on / ont
    O('h2-ave-301', 3, T, 'Au sommet, quand le brouillard se lève enfin,', 'on', 'voit trois pays à la fois.'),
    O('h2-ave-302', 3, T, 'Les enfants du village, aidés par un vieux pêcheur,', 'ont', 'construit un radeau avec des branches.'),
    O('h2-ave-303', 3, T, 'Ce soir, si le ciel reste dégagé,', 'on', 'dormira à la belle étoile.'),
    O('h2-ave-304', 3, T, 'Partis bien avant nous, les guides', 'ont', 'balisé le chemin avec des rubans rouges.'),
    O('h2-ave-305', 3, T, 'Si', 'on', 'suit la rivière jusqu\'à son embouchure, on arrivera au village.'),
    O('h2-ave-306', 3, T, 'Du haut du belvédère, mes cousines', 'ont', 'aperçu un arc-en-ciel au-dessus de la cascade.'),
    O('h2-ave-307', 3, T, 'Une fois le campement installé,', 'on', 'partage le goûter au pied du grand baobab.'),
    O('h2-ave-308', 3, T, 'Après des heures de progression sous terre, les spéléologues', 'ont', 'découvert une salle tapissée de stalactites.'),
    O('h2-ave-309', 3, T, 'Dans cette cabane perdue au fond des bois,', 'on', 'trouve des lampes et des couvertures pour tout le monde.'),
    // Palier 4 : saisie, pièges
    S('h2-ave-401', 4, T, 'Les randonneurs', 'sont', '-ils arrivés au refuge ?'),
    O('h2-ave-402', 4, T, '', 'Ont', '-ils vraiment trouvé la grotte secrète ?'),
    S('h2-ave-403', 4, T, 'Fatigués mais ravis, les grimpeurs', 'sont', 'redescendus avant la nuit.', 'Devant un participe passé (redescendus), « sont » est l\'auxiliaire être : on peut dire « étaient redescendus ».'),
    S('h2-ave-404', 4, T, 'Elle prépare', 'son', 'expédition dans le Grand Nord.'),
    O('h2-ave-405', 4, T, '', 'On', 'a enfin trouvé le passage entre les rochers !'),
    O('h2-ave-406', 4, T, 'Mes amis et moi,', 'on', 'adore explorer les sentiers de la colline.'),
    O('h2-ave-407', 4, T, 'Il faut qu\'', 'on', 'plie la tente avant la pluie.'),
    S('h2-ave-408', 4, T, 'Comme', 'sont', 'beaux, au lever du jour, les sommets enneigés !', 'Le sujet « les sommets » est placé après le verbe : « Comme étaient beaux les sommets » marche, donc « sont ».'),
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
    C('h3-ave-109', 1, T, 'Le hobbit Bilbon', 'se', 'met en route avec treize nains.'),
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
    C('h3-ave-301', 3, T, 'Épuisés par la traversée des dunes, les explorateurs', 'se', 'reposent enfin à l\'ombre d\'un palmier.'),
    C('h3-ave-302', 3, T, '', 'Ce', 'long pont de cordes, tendu au-dessus des gorges, mène à l\'autre rive.'),
    C('h3-ave-303', 3, T, 'Des années plus tard, Mathis ne', 'se', 'lasse pas de raconter ce voyage.'),
    C('h3-ave-304', 3, T, 'Avec nos chameaux chargés d\'eau, nous traverserons', 'ce', 'vaste désert en trois jours.'),
    C('h3-ave-305', 3, T, 'Arrivées au sommet, les deux amies', 'se', 'partagent fièrement la dernière barre de céréales.'),
    C('h3-ave-306', 3, T, 'Grâce à', 'ce', 'plan griffonné par l\'ancien gardien du phare, nous avons trouvé la sortie.'),
    C('h3-ave-307', 3, T, 'Au loin, la montagne enneigée', 'se', 'cache derrière d\'épais nuages.'),
    C('h3-ave-308', 3, T, 'Personne au village ne connaissait', 'ce', 'sentier secret qui serpente entre les rochers.'),
    C('h3-ave-309', 3, T, 'Lentement, au-dessus de la canopée, le soleil', 'se', 'lève sur la jungle encore endormie.'),
    C('h3-ave-310', 3, T, 'Après une longue marche, le guide nous emmène vers', 'ce', 'lac aux eaux turquoise que peu de voyageurs connaissent.'),
    // Palier 4 : saisie, pièges
    U('h3-ave-401', 4, T, 'Je me souviens du jour', 'où', 'nous avons vu notre premier volcan.'),
    U('h3-ave-402', 4, T, '', 'Où', 'allons-nous planter la tente ce soir ?'),
    C('h3-ave-403', 4, T, 'Les marcheurs font une pause pour', 'se', 'rafraîchir près de la source.'),
    C('h3-ave-404', 4, T, 'Raconte-nous', 'ce', 'que tu as vu au fond de la grotte !'),
    C('h3-ave-405', 4, T, 'Voilà', 'ce', 'qui rend cette île si spéciale.'),
    U('h3-ave-406', 4, T, 'À l\'instant', 'où', 'le soleil est apparu, tout le groupe a applaudi.'),
    C('h3-ave-407', 4, T, 'Il est temps de', 'se', 'mettre en route vers le sommet.'),
    U('h3-ave-408', 4, T, 'D\'', 'où', 'vient cette drôle de musique dans la forêt ?'),
    U('h3-ave-409', 4, T, 'Le coffre se trouve-t-il au fond de la grotte', 'ou', 'sous le sable de la plage ?', 'On parle de lieux, mais la phrase propose un choix entre deux endroits : « ou bien » marche, donc pas d\'accent.'),
    C('h3-ave-410', 4, T, 'Quand nous atteindrons enfin le sommet,', 'ce', 'sera le plus beau jour de l\'expédition.', 'Devant le verbe « sera », « ce » veut dire « cela » (cela sera…) : « me sera » ne veut rien dire ici, donc « ce ».')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : QCM la / l'a / là / las
    L('h4-ave-101', 1, T, 'Nina déplie', 'la', 'carte de l\'île.'),
    L('h4-ave-102', 1, T, 'Le sifflet ? Hugo', 'l\'a', 'accroché à son sac.'),
    L('h4-ave-103', 1, T, 'Notre campement se trouve juste', 'là', ', derrière les dunes.'),
    L('h4-ave-104', 1, T, 'Ce petit chemin passe par', 'là', 'pour rejoindre la cascade.'),
    L('h4-ave-105', 1, T, 'Ce vieux phare, mon grand-père', 'l\'a', 'visité quand il était petit.'),
    L('h4-ave-106', 1, T, 'Nous gravissons', 'la', 'colline avant le lever du soleil.'),
    L('h4-ave-107', 1, T, 'Le trésor est caché', 'là', ', sous le gros rocher.'),
    L('h4-ave-108', 1, T, 'Lou attache', 'la', 'corde autour du tronc.'),
    L('h4-ave-109', 1, T, 'Un peu', 'las', ', le marcheur s\'assoit sur un rocher.'),
    L('h4-ave-110', 1, T, 'Le randonneur traverse', 'la', 'forêt de bambous.'),
    // Palier 2 : saisie la / l'a / là
    L('h4-ave-201', 2, T, 'Ce rocher pointu, Inès', 'l\'a', 'escaladé en dix minutes.'),
    L('h4-ave-202', 2, T, 'Attendez-moi', 'là', ', je reviens avec les gourdes !'),
    L('h4-ave-203', 2, T, 'Le guide pousse doucement', 'la', 'lourde porte de la vieille cabane.'),
    L('h4-ave-204', 2, T, 'Le sentier des crêtes est superbe : notre guide', 'l\'a', 'choisi pour nous.'),
    L('h4-ave-205', 2, T, 'De', 'là', ', on aperçoit toute la vallée.'),
    L('h4-ave-206', 2, T, 'Au détour du chemin, Zoé aperçoit', 'la', 'magnifique cascade dont parlait le guide.'),
    L('h4-ave-207', 2, T, 'Cette lanterne éclaire bien : je', 'la', 'garde pour la grotte.'),
    L('h4-ave-208', 2, T, 'Ce raccourci, personne ne', 'l\'a', 'jamais emprunté.'),
    L('h4-ave-209', 2, T, 'Le refuge se trouve', 'là', '-haut, près du glacier.'),
    L('h4-ave-210', 2, T, 'Toute', 'la', 'troupe chante en marchant vers le lac.'),
    // Palier 3 : saisie leur / leurs
    R('h4-ave-301', 3, T, 'Pour réchauffer les campeurs, la guide', 'leur', 'montre comment allumer un feu de camp.'),
    R('h4-ave-302', 3, T, 'Depuis le désert, nous', 'leur', 'écrivons de longues lettres pleines de dessins.', '« leur » est devant le verbe « écrivons » : on peut dire « nous lui écrivons », donc pas de s, même si « lettres » est au pluriel.'),
    R('h4-ave-303', 3, T, 'Pour rejoindre la cascade, un vieux pêcheur', 'leur', 'indique les sentiers les plus sûrs.', '« leur » est devant le verbe « indique » : on peut dire « lui indique », donc pas de s, même si « sentiers » est au pluriel.'),
    R('h4-ave-304', 3, T, 'Dès notre retour, je', 'leur', 'raconterai toutes nos aventures.', '« leur » est devant le verbe « raconterai » : on peut dire « je lui raconterai », donc pas de s.'),
    R('h4-ave-305', 3, T, 'Avant la descente dans la grotte, les spéléologues vérifient', 'leurs', 'nombreux mousquetons un par un.'),
    R('h4-ave-306', 3, T, 'À la source glacée, les enfants remplissent', 'leurs', 'petites gourdes métalliques.'),
    R('h4-ave-307', 3, T, 'Pour la sieste, mes cousins ont accroché', 'leurs', 'hamacs colorés entre deux palmiers.'),
    R('h4-ave-308', 3, T, 'Les exploratrices encouragent', 'leur', 'équipe jusqu\'au bout du sentier.', 'Devant un nom au singulier (une seule équipe), « leur » ne prend pas de s.'),
    R('h4-ave-309', 3, T, 'Les quatre amis préparent', 'leur', 'expédition depuis des semaines.', 'Devant un nom au singulier (une seule expédition), « leur » ne prend pas de s.'),
    R('h4-ave-310', 3, T, 'Les randonneurs atteignent enfin', 'leur', 'destination : un lac turquoise.', 'Devant un nom au singulier (une seule destination), « leur » ne prend pas de s.'),
    // Palier 4 : saisie, pièges
    L('h4-ave-401', 4, T, 'Quand Léon voit la montagne, il', 'la', 'regarde avec des étoiles dans les yeux.'),
    L('h4-ave-402', 4, T, 'Grand-mère connaît ce sentier : elle', 'l\'a', 'parcouru mille fois.'),
    L('h4-ave-403', 4, T, 'Nos amis nous attendent', 'là', '-bas, près du feu.'),
    R('h4-ave-404', 4, T, 'Je', 'leur', 'ai donné ma plus belle photo du glacier.'),
    R('h4-ave-405', 4, T, 'Le chef de l\'expédition', 'leur', 'a confié la boussole.'),
    R('h4-ave-406', 4, T, 'Les deux sœurs rangent', 'leurs', 'jumelles dans un étui.', '« jumelles » (l\'instrument pour voir loin) s\'emploie presque toujours au pluriel : même pour une seule paire, on écrit « leurs jumelles ».'),
    R('h4-ave-407', 4, T, 'Les campeurs ont monté', 'leur', 'grande tente commune près de la rivière.', 'Devant un nom au singulier (une seule tente), « leur » ne prend pas de s.'),
    L('h4-ave-408', 4, T, 'La pirogue glisse sur l\'eau : Sam', 'la', 'dirige avec une longue perche.'),
    L('h4-ave-409', 4, T, 'Retrouvons-nous', 'là', 'où le sentier se sépare en deux.'),
    R('h4-ave-410', 4, T, 'Les visiteurs posent mille questions, et les guides', 'leur', 'donnent volontiers des réponses détaillées.', '« leur » est devant le verbe « donnent » : on peut dire « lui donnent », donc pas de s, malgré « visiteurs », « guides » et « réponses » au pluriel.')
  ]);
})();
