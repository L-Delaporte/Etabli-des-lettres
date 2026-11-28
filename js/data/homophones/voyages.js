/** Thème voyages : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'voyages';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : QCM a / à / as / ah
    A('h1-voy-101', 1, T, 'Ma grand-mère', 'a', 'envoyé une carte postale de Rome.'),
    A('h1-voy-102', 1, T, 'Le guide', 'a', 'montré aux touristes les canaux d\'Amsterdam.'),
    A('h1-voy-103', 1, T, 'Notre train arrive', 'à', 'Bruxelles dans une heure.'),
    A('h1-voy-104', 1, T, 'Nous dormirons', 'à', 'l\'auberge de jeunesse ce soir.'),
    A('h1-voy-105', 1, T, 'Cet été, nous irons', 'à', 'Montréal pour voir nos cousins.'),
    A('h1-voy-106', 1, T, 'Tu', 'as', 'déjà préparé ta valise ?'),
    A('h1-voy-107', 1, T, 'Est-ce que tu', 'as', 'ton passeport dans ton sac ?'),
    A('h1-voy-108', 1, T, '', 'Ah', '! Voici enfin les célèbres gondoles de Venise.'),
    A('h1-voy-109', 1, T, 'Mon oncle', 'a', 'gravi le mont Fuji au lever du soleil.'),

    // Palier 2 : QCM et / est / es / ai
    E('h1-voy-201', 2, T, 'La tour Eiffel', 'est', 'illuminée chaque soir.'),
    E('h1-voy-202', 2, T, 'Le Mont-Saint-Michel', 'est', 'construit sur un îlot rocheux.'),
    E('h1-voy-203', 2, T, 'Le Sahara', 'est', 'le plus grand désert chaud du monde.'),
    E('h1-voy-204', 2, T, 'Nous avons visité Prague', 'et', 'Vienne en train.'),
    E('h1-voy-205', 2, T, 'J\'ai emporté un maillot de bain', 'et', 'une serviette pour la plage.'),
    E('h1-voy-206', 2, T, 'Au marché de Marrakech, on trouve des épices', 'et', 'des lanternes colorées.'),
    E('h1-voy-207', 2, T, 'Tu', 'es', 'déjà allé en Écosse ?'),
    E('h1-voy-208', 2, T, 'J\'', 'ai', 'acheté un guide de voyage sur le Pérou.'),
    E('h1-voy-209', 2, T, 'Le ferry pour la Corse', 'est', 'à l\'heure ce matin.'),

    // Palier 3 : saisie, a / à et et / est mélangés
    A('h1-voy-301', 3, T, 'Ma cousine', 'a', 'rapporté du sirop d\'érable du Québec.'),
    A('h1-voy-302', 3, T, 'Nous prendrons le bus', 'à', 'la sortie de l\'aéroport.'),
    E('h1-voy-303', 3, T, 'La Grande Muraille de Chine', 'est', 'longue de plusieurs milliers de kilomètres.'),
    E('h1-voy-304', 3, T, 'Nous avons pris un tuk-tuk', 'et', 'traversé tout Bangkok.'),
    A('h1-voy-305', 3, T, 'Le capitaine', 'a', 'annoncé une escale à Naples.'),
    E('h1-voy-306', 3, T, 'Avant de partir, j\'ai vérifié les horaires', 'et', 'réservé les billets.'),
    A('h1-voy-307', 3, T, 'Tu', 'as', 'pensé à prendre ton appareil photo ?'),
    E('h1-voy-308', 3, T, 'Tu', 'es', 'la première de la famille à visiter le Canada !'),
    E('h1-voy-309', 3, T, 'Notre hôtel', 'est', 'au bord du lac Léman.'),

    // Palier 4 : saisie, pièges
    A('h1-voy-401', 4, T, 'Papa', 'a', 'à porter la grosse tente jusqu\'au camping.'),
    A('h1-voy-402', 4, T, '', 'À', 'Kyoto, les temples sont entourés de jardins splendides.'),
    E('h1-voy-403', 4, T, 'C\'', 'est', 'en Norvège que nous avons vu les plus beaux fjords.'),
    A('h1-voy-404', 4, T, 'Ce voyage était', 'à', 'la fois long et passionnant.'),
    E('h1-voy-405', 4, T, 'La route qui mène au village', 'est', 'étroite et sinueuse.'),
    A('h1-voy-406', 4, T, 'Il nous reste une heure', 'à', 'attendre avant l\'embarquement.'),
    E('h1-voy-407', 4, T, 'Le guide parle lentement', 'et', 'tout le groupe le comprend.'),
    A('h1-voy-408', 4, T, 'Qui', 'a', 'oublié son chapeau dans le train ?'),
    E('h1-voy-409', 4, T, 'Où', 'est', 'la gare routière, s\'il vous plaît ?')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : QCM son / sont / on / ont
    S('h2-voy-101', 1, T, 'Le randonneur ajuste', 'son', 'sac à dos avant la montée.'),
    S('h2-voy-102', 1, T, 'Les maisons de Burano', 'sont', 'peintes de couleurs vives.'),
    O('h2-voy-103', 1, T, 'Mes parents', 'ont', 'réservé une chambre avec vue sur la mer.'),
    O('h2-voy-104', 1, T, 'À Tokyo,', 'on', 'prend le métro pour aller presque partout.'),
    S('h2-voy-105', 1, T, 'Mon grand-père colle chaque ticket dans', 'son', 'carnet de voyage.'),
    S('h2-voy-106', 1, T, 'Les gares de Londres', 'sont', 'très animées le matin.'),
    O('h2-voy-107', 1, T, 'Les voyageurs', 'ont', 'admiré le coucher de soleil sur Santorin.'),
    O('h2-voy-108', 1, T, 'Au Japon,', 'on', 'retire ses chaussures avant d\'entrer dans une maison.'),
    S('h2-voy-109', 1, T, 'Les pyramides de Gizeh', 'sont', 'situées près du Caire.'),

    // Palier 2 : saisie, son / sont
    S('h2-voy-201', 2, T, 'Les gondoles de Venise', 'sont', 'noires et élégantes.'),
    S('h2-voy-202', 2, T, 'La photographe range', 'son', 'objectif après la visite du temple.'),
    S('h2-voy-203', 2, T, 'Les fjords norvégiens', 'sont', 'bordés de hautes falaises.'),
    S('h2-voy-204', 2, T, 'Chaque soir, Inès écrit dans', 'son', 'journal de bord.'),
    S('h2-voy-205', 2, T, 'Nos billets de train', 'sont', 'imprimés et rangés dans la pochette.'),
    S('h2-voy-206', 2, T, 'Au retour, Hugo montre', 'son', 'album de photos à toute la classe.'),
    S('h2-voy-207', 2, T, 'Les ruelles de Bruges', 'sont', 'pavées et pleines de charme.'),
    S('h2-voy-208', 2, T, 'Le chauffeur du car connaît', 'son', 'chemin par cœur.'),
    S('h2-voy-209', 2, T, 'Les temples d\'Angkor', 'sont', 'entourés par la forêt cambodgienne.'),

    // Palier 3 : saisie, on / ont
    O('h2-voy-301', 3, T, 'Les enfants', 'ont', 'construit un château de sable sur la plage de Biarritz.'),
    O('h2-voy-302', 3, T, 'En Écosse,', 'on', 'joue parfois de la cornemuse lors des fêtes.'),
    O('h2-voy-303', 3, T, 'Mes grands-parents', 'ont', 'fait une croisière sur le Nil.'),
    O('h2-voy-304', 3, T, 'Du haut de Montmartre,', 'on', 'aperçoit tout Paris.'),
    O('h2-voy-305', 3, T, 'Les touristes', 'ont', 'goûté des spécialités au marché de Hanoï.'),
    O('h2-voy-306', 3, T, 'En Inde,', 'on', 'fête Diwali avec des lampes et des bougies.'),
    O('h2-voy-307', 3, T, 'Nos voisins', 'ont', 'loué un camping-car pour visiter la Nouvelle-Zélande.'),
    O('h2-voy-308', 3, T, 'Dans l\'avion,', 'on', 'peut regarder un film pendant le vol.'),
    O('h2-voy-309', 3, T, 'Les randonneurs', 'ont', 'atteint le refuge avant midi.'),

    // Palier 4 : saisie, pièges
    S('h2-voy-401', 4, T, 'Tes cousins', 'sont', '-ils déjà revenus du Maroc ?'),
    O('h2-voy-402', 4, T, '', 'Ont', '-ils aimé leur séjour en Irlande ?'),
    S('h2-voy-403', 4, T, 'Léo et Sami', 'sont', 'allés en Égypte avec leur classe.'),
    S('h2-voy-404', 4, T, 'La cycliste a terminé', 'son', 'étape à Annecy.'),
    O('h2-voy-405', 4, T, 'Ma sœur et moi,', 'on', 'a pris le téléphérique pour la première fois.'),
    O('h2-voy-406', 4, T, 'Le guide nous explique qu\'', 'on', 'traverse la frontière espagnole dans dix minutes.'),
    O('h2-voy-407', 4, T, '', 'On', 'a enfin trouvé le petit port de pêche.'),
    S('h2-voy-408', 4, T, 'Est-ce que les bagages', 'sont', 'déjà dans la soute ?'),
    O('h2-voy-409', 4, T, 'Les membres de l\'équipage', 'ont', 'été très accueillants.')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : QCM ou / où / ce / se
    U('h3-voy-101', 1, T, 'Tu préfères partir à la mer', 'ou', 'à la montagne ?'),
    U('h3-voy-102', 1, T, 'Voici le village', 'où', 'ma mère a grandi.'),
    C('h3-voy-103', 1, T, 'Regarde', 'ce', 'magnifique coucher de soleil sur la baie.'),
    C('h3-voy-104', 1, T, 'Mon frère', 'se', 'réveille tôt pour voir le lever du soleil.'),
    U('h3-voy-105', 1, T, '', 'Où', 'as-tu rangé les billets d\'avion ?'),
    C('h3-voy-106', 1, T, 'Les voyageurs', 'se', 'reposent à l\'ombre des palmiers.'),
    C('h3-voy-107', 1, T, 'Nous prendrons', 'ce', 'train de nuit jusqu\'à Vienne.'),
    U('h3-voy-108', 1, T, 'On peut visiter Rome en bus', 'ou', 'à pied.'),
    U('h3-voy-109', 1, T, 'Le marché', 'où', 'nous achetons des fruits est sur le port.'),
    C('h3-voy-110', 1, T, 'La petite ville', 'se', 'trouve au pied des Alpes.'),

    // Palier 2 : saisie, ou / où
    U('h3-voy-201', 2, T, 'Nous partirons en juillet', 'ou', 'en août.'),
    U('h3-voy-202', 2, T, 'La plage', 'où', 'nous allons est couverte de coquillages.'),
    U('h3-voy-203', 2, T, 'Veux-tu un siège côté hublot', 'ou', 'côté couloir ?'),
    U('h3-voy-204', 2, T, 'Montre-moi sur la carte', 'où', 'est Madagascar.'),
    U('h3-voy-205', 2, T, 'Pour aller à Londres, on prend l\'Eurostar', 'ou', 'l\'avion.'),
    U('h3-voy-206', 2, T, 'Je me souviens de l\'auberge', 'où', 'nous avons dormi en Suisse.'),
    U('h3-voy-207', 2, T, 'Prends ton imperméable', 'ou', 'un parapluie : il pleut souvent en Irlande.'),
    U('h3-voy-208', 2, T, 'Le guide nous indique', 'où', 'acheter des souvenirs.'),
    U('h3-voy-209', 2, T, 'Ce soir, nous dînerons au restaurant', 'ou', 'sur la terrasse de l\'hôtel.'),
    U('h3-voy-210', 2, T, 'Le Pérou est le pays', 'où', 'se trouve le Machu Picchu.'),

    // Palier 3 : saisie, ce / se
    C('h3-voy-301', 3, T, 'Le soir, les randonneurs', 'se', 'retrouvent autour du feu de camp.'),
    C('h3-voy-302', 3, T, 'J\'ai adoré', 'ce', 'musée consacré aux Vikings.'),
    C('h3-voy-303', 3, T, 'Le TGV', 'se', 'faufile entre les collines de Provence.'),
    C('h3-voy-304', 3, T, '', 'Ce', 'pont, long de plusieurs kilomètres, relie le Danemark à la Suède.'),
    C('h3-voy-305', 3, T, 'Les touristes', 'se', 'pressent pour voir la relève de la garde à Londres.'),
    C('h3-voy-306', 3, T, 'Mon père a acheté', 'ce', 'chapeau sur un marché du Mexique.'),
    C('h3-voy-307', 3, T, 'Le Danube', 'se', 'jette dans la mer Noire.'),
    C('h3-voy-308', 3, T, 'Pendant tout', 'ce', 'voyage, nous avons tenu un carnet.'),
    C('h3-voy-309', 3, T, 'Ma cousine', 'se', 'prépare pour son premier voyage en Asie.'),
    C('h3-voy-310', 3, T, 'Nous reviendrons dans', 'ce', 'petit village de Toscane.'),

    // Palier 4 : saisie, pièges
    U('h3-voy-401', 4, T, 'Je me rappelle le jour', 'où', 'nous avons vu notre premier glacier.'),
    U('h3-voy-402', 4, T, '', 'Où', 'allons-nous passer les vacances de printemps ?'),
    C('h3-voy-403', 4, T, 'Les marcheurs font une pause pour', 'se', 'reposer près de la source.'),
    C('h3-voy-404', 4, T, 'Raconte-moi', 'ce', 'que tu as préféré au Maroc.'),
    C('h3-voy-405', 4, T, 'Voici', 'ce', 'qui m\'a le plus plu à Lisbonne : les tramways jaunes.'),
    U('h3-voy-406', 4, T, 'L\'été', 'où', 'nous sommes partis en Islande, il faisait jour même à minuit.'),
    C('h3-voy-407', 4, T, 'Après la randonnée, Tom a hâte de', 'se', 'baigner dans le lac.'),
    U('h3-voy-408', 4, T, 'Que tu choisisses le train', 'ou', 'le car, le trajet dure trois heures.'),
    C('h3-voy-409', 4, T, 'Tout', 'ce', 'que nous avons vu à New York nous a émerveillés.'),
    U('h3-voy-410', 4, T, 'Nous visiterons le temple d\'Angkor Vat à l\'heure', 'où', 'le soleil se lève.')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : QCM la / l'a / là / las
    L('h4-voy-101', 1, T, 'Nous avons pris', 'la', 'route des vins en Alsace.'),
    L('h4-voy-102', 1, T, 'Le passeport ? Papa', 'l\'a', 'rangé dans la pochette.'),
    L('h4-voy-103', 1, T, 'Pose ton sac', 'là', ', près de la porte.'),
    L('h4-voy-104', 1, T, 'Après cette longue journée de visite, Paul se sent', 'las', ', mais très content.'),
    L('h4-voy-105', 1, T, 'Ce vieux phare, ma tante', 'l\'a', 'photographié au lever du soleil.'),
    L('h4-voy-106', 1, T, 'Tu vois cette montagne ? Nous', 'la', 'gravirons demain.'),
    L('h4-voy-107', 1, T, 'Nous dormirons', 'là', 'trois nuits avant de repartir.'),
    L('h4-voy-108', 1, T, 'Ma grand-mère connaît bien', 'la', 'Norvège : elle y est allée cinq fois.'),
    L('h4-voy-109', 1, T, 'Est-ce que le musée est par', 'là', '?'),
    L('h4-voy-110', 1, T, 'Le guide montre', 'la', 'cathédrale de Cologne aux visiteurs.'),

    // Palier 2 : saisie, la / l'a / là
    L('h4-voy-201', 2, T, 'Le sac de couchage est prêt, car Maman', 'l\'a', 'roulé ce matin.'),
    L('h4-voy-202', 2, T, 'Nous avons traversé', 'la', 'Manche en ferry.'),
    L('h4-voy-203', 2, T, 'Attends-moi', 'là', ', je vais chercher les billets.'),
    L('h4-voy-204', 2, T, 'Ce petit restaurant, mon père', 'l\'a', 'trouvé par hasard à Séville.'),
    L('h4-voy-205', 2, T, 'La carte de la ville ? Je', 'la', 'garde dans ma poche.'),
    L('h4-voy-206', 2, T, 'Le château de Chambord se trouve', 'là', ', au milieu de la forêt.'),
    L('h4-voy-207', 2, T, 'Le mont Blanc ? Mon grand-père', 'l\'a', 'gravi à trente ans.'),
    L('h4-voy-208', 2, T, 'Nous admirons', 'la', 'baie d\'Ha Long depuis le pont du bateau.'),
    L('h4-voy-209', 2, T, 'Ici et', 'là', ', des moulins se dressent dans la campagne néerlandaise.'),
    L('h4-voy-210', 2, T, 'Mon frère avait égaré son chapeau, mais il', 'l\'a', 'retrouvé à la gare.'),

    // Palier 3 : saisie, leur / leurs
    R('h4-voy-301', 3, T, 'Le guide', 'leur', 'explique l\'histoire du château.'),
    R('h4-voy-302', 3, T, 'Nos amis anglais arrivent demain : nous', 'leur', 'ferons visiter Lyon.'),
    R('h4-voy-303', 3, T, 'Quand les touristes cherchent la gare, un habitant', 'leur', 'indique le chemin.'),
    R('h4-voy-304', 3, T, 'Mes cousins sont à Rome, alors je', 'leur', 'envoie une carte postale.'),
    R('h4-voy-305', 3, T, 'Les voyageurs posent', 'leurs', 'valises dans le hall de l\'hôtel.'),
    R('h4-voy-306', 3, T, 'Les randonneurs remplissent', 'leurs', 'gourdes à la fontaine du village.'),
    R('h4-voy-307', 3, T, 'Au retour, les élèves montrent', 'leurs', 'photos du Sénégal.'),
    R('h4-voy-308', 3, T, 'Mes voisins ont garé', 'leur', 'caravane au bord du lac.', 'Devant un nom au singulier (une seule caravane), « leur » ne prend pas de s.'),
    R('h4-voy-309', 3, T, 'Les deux sœurs partagent', 'leur', 'cabine sur le bateau.', 'Devant un nom au singulier (une seule cabine), « leur » ne prend pas de s.'),
    R('h4-voy-310', 3, T, 'Nos correspondants espagnols nous font visiter', 'leur', 'ville natale, Valence.', 'Devant un nom au singulier (une seule ville), « leur » ne prend pas de s.'),

    // Palier 4 : saisie, pièges
    L('h4-voy-401', 4, T, 'Ce temple, Mia', 'l\'a', 'dessiné dans son carnet.'),
    L('h4-voy-402', 4, T, 'La tour de Pise penche tellement que Zoé', 'la', 'regarde, bouche bée.'),
    L('h4-voy-403', 4, T, 'Le car nous attend', 'là', '-bas, sur le parking.'),
    R('h4-voy-404', 4, T, 'Pour remercier nos hôtes, je', 'leur', 'ai offert un bouquet de fleurs.'),
    R('h4-voy-405', 4, T, 'Les familles déplient', 'leurs', 'nappes pour pique-niquer au bord de la Loire.'),
    L('h4-voy-406', 4, T, 'Où est le plan du métro ? Je crois que Nina', 'l\'a', 'emporté.'),
    R('h4-voy-407', 4, T, 'Les jumeaux accrochent', 'leur', 'grande carte du monde au-dessus du bureau.', 'Devant un nom au singulier (une seule carte), « leur » ne prend pas de s.'),
    R('h4-voy-408', 4, T, 'À l\'arrivée, le capitaine', 'leur', 'souhaite un excellent séjour.'),
    L('h4-voy-409', 4, T, 'Notre cousine habite au Portugal et nous', 'la', 'retrouvons chaque été à Porto.'),
    R('h4-voy-410', 4, T, 'Mes grands-parents ont rangé', 'leurs', 'souvenirs du Japon dans une jolie boîte.')
  ]);
})();
