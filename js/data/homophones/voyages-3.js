/** Thème voyages : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'voyages';
  const SS = LettresBank.maker('homo-9', 'sans-sen'), DD = LettresBank.maker('homo-9', 'dans-den');
  const MM = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QU = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SS('h9-voy-101', 1, T, 'Mon grand-père voyage toujours', 'sans', 'valise, avec un simple sac à dos.', 'Le contraire serait « avec une valise » : ce n\'est ni un verbe ni un nombre. On écrit donc « sans ».'),
    SS('h9-voy-102', 1, T, 'Le petit train de montagne grimpe', 'sans', 'effort jusqu\'au sommet.', 'On peut dire le contraire : « grimpe avec effort ». Le mot n\'est pas un verbe : on écrit « sans ».'),
    SS('h9-voy-103', 1, T, 'Le premier dimanche du mois, on visite ce musée', 'sans', 'billet.', 'Le contraire serait « avec un billet » : cela marche. Ce n\'est pas le verbe « s\'en aller », c\'est « sans ».'),
    SS('h9-voy-104', 1, T, 'Le bateau quitte le port et', 's\'en', 'va vers les îles grecques.', 'Avec « je », on dirait « je m\'en vais » : c\'est le verbe « s\'en aller ». On écrit donc « s\'en ».'),
    SS('h9-voy-105', 1, T, 'Le chamois aperçoit les randonneurs et', 's\'en', 'éloigne d\'un bond léger.', 'Avec « je », on dirait « je m\'en éloigne » : c\'est le verbe « s\'éloigner ». On écrit donc « s\'en ».'),
    SS('h9-voy-106', 1, T, 'Papa adore les cartes postales et il', 's\'en', 'achète une dans chaque ville.', 'Avec « je », on dirait « je m\'en achète une » : « s\'en » devient « m\'en ». On écrit donc « s\'en ».'),
    SS('h9-voy-107', 1, T, 'Dans le train de nuit, Lina', 'sent', 'le wagon se balancer doucement.', 'On peut dire « Lina sentait le wagon se balancer » : c\'est le verbe sentir. On écrit donc « sent ».'),
    SS('h9-voy-108', 1, T, 'En arrivant au marché de Marrakech, on', 'sent', 'l\'odeur des épices.', 'On peut dire « on sentait l\'odeur des épices » : c\'est le verbe sentir, avec le nez. On écrit « sent ».'),
    SS('h9-voy-109', 1, T, 'La tour Eiffel a été construite il y a plus de', 'cent', 'ans.', 'On compte les années : plus de 100 ans, car elle date de 1889. C\'est le nombre, on écrit « cent ».'),
    SS('h9-voy-110', 1, T, 'Chaque jour, plus de', 'cent', 'trains partent de cette grande gare parisienne.', 'On compte les trains : plus de 100. Ce n\'est ni un verbe ni le contraire de « avec » : on écrit « cent ».'),

    // Palier 2 : saisie dans / d'en / dent
    DD('h9-voy-201', 2, T, 'Nous rangeons nos maillots de bain', 'dans', 'la grande valise bleue.', '« dans » dit où on range les maillots : à l\'intérieur de la valise. Aucun verbe ne suit : c\'est « dans ».'),
    DD('h9-voy-202', 2, T, 'Notre avion pour Montréal décolle', 'dans', 'une heure.', '« dans » dit dans combien de temps l\'avion part. On ne peut pas dire « de cela une heure » : c\'est « dans ».'),
    DD('h9-voy-203', 2, T, 'Les voyageurs attendent le car', 'dans', 'le hall de la gare routière.', '« dans » indique le lieu où attendent les voyageurs. Le mot suivant est un nom, pas un verbe : on écrit « dans ».'),
    DD('h9-voy-204', 2, T, 'Le métro de Londres circule souvent', 'dans', 'des tunnels très anciens.', '« dans » dit où roule le métro : à l\'intérieur des tunnels. Aucun verbe ne suit, ce n\'est pas « d\'en ».'),
    DD('h9-voy-205', 2, T, 'J\'ai adoré la glace du marché et j\'ai envie', 'd\'en', 'reprendre une.', 'On peut dire « envie de reprendre une de ces glaces » : c\'est « de » + « en », devant le verbe « reprendre ».'),
    DD('h9-voy-206', 2, T, 'Ces petits musées sont charmants : nous avons le temps', 'd\'en', 'visiter deux.', 'On peut dire « le temps de visiter deux de ces musées » : « d\'en » = « de » + « en », devant un verbe.'),
    DD('h9-voy-207', 2, T, 'Le refuge vend des myrtilles et nous venons', 'd\'en', 'acheter un panier.', 'On peut dire « nous venons d\'acheter un panier de myrtilles » : c\'est « de » + « en », suivi d\'un verbe.'),
    DD('h9-voy-208', 2, T, 'Les cartes postales de Lisbonne sont si jolies que je suis content', 'd\'en', 'envoyer.', 'On peut dire « content d\'envoyer de ces cartes » : « d\'en » = « de » + « en », devant le verbe « envoyer ».'),
    DD('h9-voy-209', 2, T, 'Au restaurant de la gare, Hugo a perdu une', 'dent', 'de lait en croquant une pomme.', '« une dent de lait » est un nom : c\'est la petite dent qui tombe. Ce n\'est ni un lieu ni « de » + « en ».'),
    DD('h9-voy-210', 2, T, 'Vu du train, ce rocher pointu ressemble à une', 'dent', 'géante.', 'Le rocher ressemble à « une dent » : c\'est un nom, avec « une » devant. On écrit donc « dent », avec un t.'),

    // Palier 3 : saisie, 5 sans / s'en / sent / cent puis 5 dans / d'en / dent
    SS('h9-voy-301', 3, T, 'À la gare de Tokyo, les voyageurs, pourtant très nombreux, montent dans le train', 'sans', 'la moindre bousculade.', 'Le contraire serait « avec une bousculade » : cela marche. Le verbe « montent » est loin et n\'a rien à voir : on écrit « sans ».'),
    SS('h9-voy-302', 3, T, 'Privé de son plan de la ville, le touriste, qui connaît Rome par cœur,', 's\'en', 'passe sans difficulté.', 'Le sujet « le touriste » est loin du trou. Avec « je », on dirait « je m\'en passe » : c\'est « se passer de ». On écrit « s\'en ».'),
    SS('h9-voy-303', 3, T, 'Au sommet du col, Inès, glacée par la bise,', 'sent', 'ses doigts s\'engourdir.', '« glacée par la bise » sépare le sujet du verbe. On peut dire « Inès sentait ses doigts s\'engourdir » : verbe sentir, « sent ».'),
    SS('h9-voy-304', 3, T, 'En une seule journée, notre guide a parcouru près de', 'cent', 'kilomètres à vélo le long du canal.', 'On compte les kilomètres : près de 100. « près de » veut dire « presque » ; le trou est le nombre, on écrit « cent ».'),
    SS('h9-voy-305', 3, T, 'Épuisés par la longue marche, les randonneurs se sont endormis au refuge', 'sans', 'même dîner.', 'Un verbe suit, mais avec « je », « je m\'en même dîner » n\'a pas de sens. « sans dîner » est le contraire de « après avoir dîné » : « sans ».'),
    DD('h9-voy-306', 3, T, 'Le passeport que je croyais perdu était glissé', 'dans', 'la doublure de mon sac.', '« dans » dit où se trouvait le passeport : à l\'intérieur de la doublure, le tissu qui garnit le sac. C\'est « dans ».'),
    DD('h9-voy-307', 3, T, 'Si les douaniers ne nous retiennent pas trop longtemps, nous atteindrons Barcelone', 'dans', 'moins de trois heures.', '« dans » dit dans combien de temps nous arriverons. Aucun verbe ne suit le trou : on écrit « dans ».'),
    DD('h9-voy-308', 3, T, 'Le pâtissier de Lisbonne m\'a fait goûter ses gâteaux à la crème ; je rêve', 'd\'en', 'rapporter une boîte entière.', '« en » reprend les gâteaux, loin au début : « je rêve de rapporter une boîte de ces gâteaux ». « de » + « en », devant un verbe.'),
    DD('h9-voy-309', 3, T, 'Le vieux pont de pierre est si beau que mon père prend le temps', 'd\'en', 'faire un dessin.', 'On peut dire « le temps de faire un dessin du pont » : c\'est « de » + « en », suivi du verbe « faire ».'),
    DD('h9-voy-310', 3, T, 'Le petit train à crémaillère grimpe grâce à une roue dont chaque', 'dent', 's\'accroche au rail central.', 'Ici, « dent » est un nom : c\'est une pointe de la roue, comme les dents d\'un peigne. On dit « chaque dent ».'),

    // Palier 4 : pièges
    SS('h9-voy-401', 4, T, 'Le ferry s\'en va', 'sans', 'bruit vers l\'île d\'Yeu.', '« s\'en va » est déjà écrit. Pour le trou, le contraire « avec du bruit » marche : on écrit « sans ».'),
    SS('h9-voy-402', 4, T, 'Le randonneur aperçoit le chalet au loin et', 's\'en', 'approche sans se presser.', 'Avec « je », on dirait « je m\'en approche » : c\'est « s\'en ». Le « sans » qui suit est le contraire de « avec ».'),
    DD('h9-voy-403', 4, T, 'Pour le pique-nique, nous choisissons la colline : la vue', 'd\'en', 'haut sur le village est splendide.', '« d\'en haut », comme « d\'en face », est une expression : aucun verbe ne suit, mais « dans haut » n\'a pas de sens. On écrit « d\'en ».'),
    DD('h9-voy-404', 4, T, 'Les places du train de nuit partaient vite : nous sommes soulagés', 'd\'en', 'avoir obtenu deux.', 'Après le trou vient l\'auxiliaire « avoir » : « soulagés d\'avoir obtenu deux de ces places ». C\'est « de » + « en ».'),
    SS('h9-voy-405', 4, T, 'Loin de son village pour la première fois, le jeune voyageur se', 'sent', 'un peu perdu.', '« se » est déjà écrit : c\'est le verbe « se sentir ». On peut dire « il se sentait perdu » : on écrit « sent », pas « s\'en ».'),
    DD('h9-voy-406', 4, T, 'Le dernier bateau pour l\'île part', 'dans', 'dix minutes : inutile d\'en attendre un autre.', '« dans dix minutes » dit dans combien de temps il part : un nombre suit, pas un verbe. Le « d\'en » de la fin précède « attendre ».'),
    SS('h9-voy-407', 4, T, 'Pour rejoindre le lac, il nous reste encore deux', 'cent', 'cinquante mètres de montée.', 'C\'est le nombre. « deux cents » prend un s, mais pas quand un autre nombre suit : deux cent cinquante. On écrit « cent ».'),
    SS('h9-voy-408', 4, T, 'Mon frère avait promis de porter ma valise, et il', 's\'en', 'est chargé sans râler.', 'Au passé composé, avec « je », on dirait « je m\'en suis chargé » : c\'est « se charger de ». « s\'en », même devant « est ».'),
    DD('h9-voy-409', 4, T, 'Dans le wagon-restaurant, les crêpes sentent bon : j\'ai hâte', 'd\'en', 'goûter une.', 'Le verbe « goûter » suit : « hâte de goûter une de ces crêpes ». On écrit « d\'en », pas « dans ».'),
    DD('h9-voy-410', 4, T, 'Dans le train, le petit garçon sourit fièrement : il vient de perdre sa première', 'dent', 'et s\'en souviendra longtemps.', '« sa première dent » : c\'est un nom, avec « sa » devant. « Dans » et « s\'en », ailleurs dans la phrase, sont d\'autres sosies.')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    MM('h10-voy-101', 1, T, 'Je range', 'mes', 'billets de train et mon passeport dans ma pochette.', 'Au singulier, on dirait « mon billet », comme « mon passeport » : ce sont les miens. On écrit « mes ».'),
    MM('h10-voy-102', 1, T, 'Pour la randonnée, j\'emporte', 'mes', 'jumelles et ma gourde.', 'Ce sont les jumelles à moi, comme « ma gourde » : ce sont les miennes. Devant ce nom au pluriel, on écrit « mes ».'),
    MM('h10-voy-103', 1, T, 'Au retour, je montre', 'mes', 'photos de Lisbonne à toute la classe.', 'Ce sont les miennes : au singulier, on dirait « ma photo ». Devant un nom au pluriel, on écrit « mes ».'),
    MM('h10-voy-104', 1, T, 'Le chemin est raide,', 'mais', 'la vue sur le lac est magnifique.', 'On peut dire « pourtant la vue est magnifique » : les deux idées s\'opposent. On écrit donc « mais ».'),
    MM('h10-voy-105', 1, T, 'Paris est une très grande ville,', 'mais', 'le métro permet d\'aller partout.', 'On peut dire « pourtant le métro permet d\'aller partout » : ça marche. On écrit donc « mais ».'),
    MM('h10-voy-106', 1, T, 'Dans Le Rayon vert, le ciel d\'Écosse est nuageux,', 'mais', 'Helena Campbell guette le soleil couchant.', 'On peut remplacer par « pourtant » : « pourtant Helena Campbell guette le soleil couchant ». On écrit donc « mais ».'),
    MM('h10-voy-107', 1, T, 'Dans Sans famille, Rémi', 'met', 'son sac au dos et suit Vitalis.', 'On peut dire « Rémi mettait son sac » : c\'est le verbe mettre, avec « il ». On écrit « met ».'),
    MM('h10-voy-108', 1, T, 'Le pilote', 'met', 'sa casquette avant d\'entrer dans le cockpit.', 'On peut dire « le pilote mettait sa casquette » : c\'est le verbe mettre, avec « il ». On écrit « met ».'),
    MM('h10-voy-109', 1, T, 'Je', 'mets', 'un bonnet chaud pour marcher sur le glacier.', 'On peut dire « je mettais un bonnet » : c\'est le verbe mettre. Avec « je », il s\'écrit « mets ».'),
    MM('h10-voy-110', 1, T, 'Tu', 'mets', 'ton maillot pour te baigner dans la Méditerranée ?', 'On peut dire « tu mettais ton maillot » : c\'est le verbe mettre. Avec « tu », il s\'écrit « mets ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-voy-201', 2, T, 'Notre hôtel se trouve', 'près', 'de la gare centrale.', 'L\'hôtel n\'est pas préparé, il est proche de la gare : on dit « près de ». Ce mot ne change jamais.'),
    PR('h10-voy-202', 2, T, 'Nous avons pique-niqué', 'près', 'du lac d\'Annecy.', 'On parle d\'un endroit pas loin du lac : « près de », qu\'on ne peut pas mettre au féminin. C\'est « près ».'),
    PR('h10-voy-203', 2, T, 'Notre tente est plantée', 'près', 'de la plage de sable fin.', 'La tente est proche de la plage, pas préparée : « près de ». On ne pourrait pas dire « prête de la plage ».'),
    PR('h10-voy-204', 2, T, 'Nous logeons chez un pêcheur, tout', 'près', 'du port.', '« tout près du port » veut dire « pas loin du port ». On ne parle pas d\'être préparé : on écrit « près ».'),
    PR('h10-voy-205', 2, T, 'Le voyageur est', 'prêt', 'à monter dans le premier train.', 'Il est préparé : au féminin, on dirait « la voyageuse est prête ». Pour un garçon, on écrit « prêt ».'),
    PR('h10-voy-206', 2, T, 'Mon frère est', 'prêt', 'à porter le gros sac à dos.', 'Mon frère est préparé : « prêt à ». Au féminin, on dirait « ma sœur est prête ». On écrit donc « prêt ».'),
    PR('h10-voy-207', 2, T, 'Ma tante est', 'prête', 'à partir pour le Japon.', 'Ma tante est préparée : c\'est « prêt à », au féminin car « ma tante » est une femme. On écrit « prête ».'),
    PR('h10-voy-208', 2, T, 'Ma sœur, très organisée, est déjà', 'prête', 'pour le départ.', 'Ma sœur est préparée pour le départ : c\'est « prêt », au féminin. On écrit donc « prête », avec un e.'),
    PR('h10-voy-209', 2, T, 'Les randonneurs sont', 'prêts', 'à grimper jusqu\'au refuge.', 'Les randonneurs sont préparés : « prêt à ». Ils sont plusieurs, on met un s : on écrit « prêts ».'),
    PR('h10-voy-210', 2, T, 'Les enfants sont', 'prêts', 'à embarquer sur le ferry.', 'Les enfants sont préparés à embarquer : « prêt à », au pluriel. On écrit donc « prêts », avec un s.'),

    // Palier 3 : saisie, 5 mes / mais / met / mets puis 5 près / prêt
    MM('h10-voy-301', 3, T, 'Voici le coffret où grand-mère', 'met', 'les coquillages ramassés sur les plages bretonnes.', 'Le sujet est « grand-mère », après « où ». On peut dire « grand-mère mettait » : verbe mettre avec « elle », on écrit « met ».'),
    MM('h10-voy-302', 3, T, 'Le ciel de Londres est resté gris toute la semaine,', 'mais', 'nous avons profité des musées, souvent gratuits.', 'On peut dire « pourtant nous avons profité des musées » : les deux idées s\'opposent. On écrit donc « mais ».'),
    MM('h10-voy-303', 3, T, 'Grand-mère m\'a offert un carnet pour noter', 'mes', 'plus beaux souvenirs de voyage.', '« plus beaux » s\'intercale avant le nom. Au singulier, on dirait « mon plus beau souvenir » : ce sont les miens, « mes ».'),
    MM('h10-voy-304', 3, T, 'Avant de visiter les pyramides sous ce soleil brûlant,', 'mets', 'ta casquette et ta crème solaire !', 'C\'est un ordre donné à « tu », sans le pronom : « tu mets ta casquette ». Verbe mettre avec « tu » : on écrit « mets ».'),
    MM('h10-voy-305', 3, T, 'Cet avion à hélices paraît minuscule sur la piste,', 'mais', 'il relie chaque jour des îles très éloignées.', 'On peut dire « pourtant il relie des îles très éloignées » : les deux idées s\'opposent. On écrit donc « mais ».'),
    PR('h10-voy-306', 3, T, 'Le Mont-Saint-Michel, célèbre pour ses grandes marées, se dresse tout', 'près', 'de la côte normande.', 'Le Mont est proche de la côte, il n\'est pas préparé : « près de ». On ne pourrait pas dire « prête de la côte ».'),
    PR('h10-voy-307', 3, T, 'Dans Voyage avec un âne dans les Cévennes, le voyageur est enfin', 'prêt', 'à partir avec son ânesse Modestine.', 'Le voyageur est préparé : « prêt à ». Au féminin, on dirait « la voyageuse est prête ». On écrit « prêt ».'),
    PR('h10-voy-308', 3, T, 'La valise que ma mère a bouclée hier soir est', 'prête', 'pour le départ.', 'Ce qui est préparé, c\'est « la valise », loin du trou, pas « ma mère ». Nom féminin : on écrit « prête ».'),
    PR('h10-voy-309', 3, T, 'Papa et moi, nous sommes', 'prêts', 'pour la longue marche dans les dunes du désert.', 'Papa et moi sommes préparés : c\'est « prêt ». Nous sommes deux et papa est un homme : on écrit « prêts », avec un s.'),
    PR('h10-voy-310', 3, T, 'Le refuge où nous dormirons ce soir est situé assez', 'près', 'du glacier pour l\'entendre craquer la nuit.', '« près du glacier » veut dire « pas loin du glacier ». Le refuge n\'est pas préparé : « près », qui ne change jamais.'),

    // Palier 4 : pièges
    MM('h10-voy-401', 4, T, 'Je', 'mets', 'mes lunettes de soleil, mais le ciel reste gris.', 'Trois sosies ! Le trou suit « je » : « je mettais mes lunettes ». C\'est le verbe mettre, on écrit « mets ».'),
    MM('h10-voy-402', 4, T, 'Mon père met la carte dans la boîte à gants,', 'mais', 'il connaît la route par cœur.', '« met » est déjà écrit. Pour le trou, on peut dire « pourtant il connaît la route » : on écrit « mais ».'),
    PR('h10-voy-403', 4, T, 'Le bus est', 'prêt', 'à partir, et l\'arrêt est tout près.', 'Le bus est préparé à partir : « prêt à ». Le « près » de la fin veut dire « pas loin ». On écrit « prêt ».'),
    PR('h10-voy-404', 4, T, 'Ma cousine, qui adore les longs voyages en train, est toujours', 'prête', 'à repartir.', 'Le mot est loin de « ma cousine », mais c\'est elle qui est préparée : « prêt à », au féminin. On écrit « prête ».'),
    MM('h10-voy-405', 4, T, 'Tu peux prendre', 'mes', 'jumelles, mais rends-les-moi avant la descente.', 'Ce sont les jumelles à moi, les miennes. Le « mais » de la suite veut dire « pourtant ». On écrit « mes ».'),
    PR('h10-voy-406', 4, T, 'Ma sœur et mon cousin, après une bonne nuit à l\'hôtel, sont', 'prêts', 'à visiter Florence.', 'Une fille et un garçon sont préparés : ensemble, on accorde au masculin pluriel. On écrit « prêts », pas « prêtes ».'),
    PR('h10-voy-407', 4, T, 'À la réception de l\'hôtel, le', 'prêt', 'de vélos est gratuit pour tous les clients.', 'Ici, « prêt » est un nom : le fait de prêter, d\'où le t. Ce n\'est pas « près », qui veut dire « pas loin ».'),
    MM('h10-voy-408', 4, T, 'La quenelle est un', 'mets', 'que l\'on goûte souvent à Lyon.', 'Ici, le mot est un nom : « un mets » est un plat. Il garde son s, même au singulier : on écrit « mets ».'),
    PR('h10-voy-409', 4, T, 'Dépêchons-nous : le dernier bus de la journée est', 'près', 'de partir !', '« près de partir » veut dire « sur le point de partir ». On dit « prêt à » partir, pas « prêt de » : on écrit « près ».'),
    MM('h10-voy-410', 4, T, 'Le voyage est long,', 'mais', 'je mets mes écouteurs et le temps passe vite.', 'Trois sosies ! Le trou peut se remplacer par « pourtant » : « pourtant je mets mes écouteurs ». C\'est « mais ».')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QU('h11-voy-101', 1, T, 'Nous partons à la plage,', 'quoique', 'le ciel soit un peu gris.', 'On peut dire « bien que le ciel soit un peu gris » : ça marche. On écrit donc « quoique » en un seul mot.'),
    QU('h11-voy-102', 1, T, 'Le refuge de montagne est confortable,', 'quoique', 'très simple.', 'On peut dire « bien que très simple » : le sens ne change pas. On écrit « quoique » en un seul mot.'),
    QU('h11-voy-103', 1, T, 'Mon oncle adore prendre l\'avion,', 'quoique', 'les vols soient souvent longs.', 'On peut dire « bien que les vols soient longs » : ça marche. On écrit donc « quoique » en un mot.'),
    QU('h11-voy-104', 1, T, 'Ce petit village corse reste calme,', 'quoique', 'les touristes y viennent en été.', 'On peut remplacer par « bien que les touristes y viennent » : le sens reste le même. C\'est « quoique ».'),
    QU('h11-voy-105', 1, T, 'La gare de Strasbourg a l\'air moderne,', 'quoique', 'son bâtiment soit très ancien.', 'On peut dire « bien que son bâtiment soit ancien » : ça marche. On écrit « quoique » en un seul mot.'),
    QU('h11-voy-106', 1, T, '', 'Quoi que', 'tu choisisses, ce voyage en Italie sera génial.', 'Cela veut dire « peu importe ce que tu choisisses ». « Bien que » ne marche pas ici : on écrit en deux mots.'),
    QU('h11-voy-107', 1, T, '', 'Quoi que', 'nous visitions à Rome, tout nous émerveille.', 'Cela veut dire « n\'importe quelle chose que nous visitions ». « Bien que » ne marche pas : en deux mots.'),
    QU('h11-voy-108', 1, T, 'Le guide reste souriant,', 'quoi que', 'les touristes lui demandent.', 'Cela veut dire « n\'importe quelle chose que les touristes demandent ». « Bien que » n\'a pas de sens : deux mots.'),
    QU('h11-voy-109', 1, T, '', 'Quoi que', 'tu mettes dans ta valise, n\'oublie pas ton passeport.', 'Cela veut dire « n\'importe quelle chose que tu mettes ». On ne peut pas dire « bien que » : en deux mots.'),
    QU('h11-voy-110', 1, T, 'Mon frère goûte avec joie les plats du pays,', 'quoi que', 'le cuisinier prépare.', 'Il goûte n\'importe quelle chose que le cuisinier prépare. « Bien que » ne marche pas : on écrit « quoi que ».'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-voy-201', 2, T, 'Cet été, nous passerons', 'quelques', 'jours à Amsterdam.', '« jours » est un nom au pluriel : « quelques jours » veut dire « un petit nombre de jours ». On met un s.'),
    QL('h11-voy-202', 2, T, 'Le randonneur s\'arrête', 'quelques', 'minutes au bord du torrent.', 'Devant « minutes », un nom au pluriel, on parle d\'un petit nombre de minutes : on écrit « quelques ».'),
    QL('h11-voy-203', 2, T, 'Nous avons envoyé', 'quelques', 'cartes postales depuis Dublin.', '« cartes » est au pluriel : un petit nombre de cartes. Aucun verbe « être » ne suit : on écrit « quelques ».'),
    QL('h11-voy-204', 2, T, 'Mon cousin habite à Montréal depuis', 'quelque', 'temps.', '« quelque temps » veut dire « un certain temps » : « temps » est au singulier ici. On écrit « quelque » sans s.'),
    QL('h11-voy-205', 2, T, 'J\'ai rangé mon billet', 'quelque', 'part dans mon sac.', '« quelque part » veut dire « à un endroit ». Ce n\'est pas devant « soit » : on écrit « quelque » en un mot.'),
    QL('h11-voy-206', 2, T, 'Dans chaque ville, nous achetons', 'quelque', 'chose de typique.', 'Dans « quelque chose » (une chose qu\'on ne précise pas), « quelque » s\'écrit en un seul mot, sans s. Aucun « soit » ne suit : c\'est « quelque ».'),
    QL('h11-voy-207', 2, T, 'Nous irons au sommet à pied,', 'quel que', 'soit le temps demain.', 'Devant « soit », on écrit en deux mots. « le temps » est masculin singulier : on écrit « quel que ».'),
    QL('h11-voy-208', 2, T, 'Le ferry part toujours à l\'heure,', 'quel que', 'soit le nombre de passagers.', 'Devant « soit », on écrit en deux mots, accordé avec « le nombre », masculin singulier : « quel que ».'),
    QL('h11-voy-209', 2, T, 'Nous adorons voyager,', 'quelle que', 'soit la saison.', 'Devant « soit », on écrit en deux mots. « la saison » est féminin singulier : on écrit « quelle que ».'),
    QL('h11-voy-210', 2, T, 'Le guide trouve toujours son chemin,', 'quelle que', 'soit la ville.', 'Devant « soit », on écrit en deux mots, accordé avec « la ville », un nom féminin : « quelle que ».'),

    // Palier 3 : saisie, 5 quoique / quoi que puis 5 quelque / quel que
    QU('h11-voy-301', 3, T, 'Les voyageurs,', 'quoique', 'épuisés par un très long vol, sourient en apercevant Sydney.', 'On peut dire « bien qu\'épuisés par un long vol » : ça marche, même sans verbe conjugué. On écrit « quoique » en un mot.'),
    QU('h11-voy-302', 3, T, 'Ta photo de Venise sera réussie,', 'quoi que', 'tu choisisses de cadrer : un canal, un pont ou une gondole.', 'Cela veut dire « n\'importe quelle chose que tu choisisses ». « Bien que tu choisisses » n\'a pas ce sens : deux mots.'),
    QU('h11-voy-303', 3, T, '', 'Quoique', 'les ruelles de Lisbonne soient raides et pavées, nous les parcourons à pied avec plaisir.', 'En tête de phrase aussi, on peut dire « Bien que les ruelles soient raides » : ça marche. On écrit « Quoique » en un mot.'),
    QU('h11-voy-304', 3, T, 'Le pilote, très expérimenté, garde son sang-froid,', 'quoi que', 'lui réserve la météo au-dessus de l\'océan.', 'Le sujet « la météo » est placé après le verbe. Cela veut dire « n\'importe quelle chose que la météo lui réserve » : deux mots.'),
    QU('h11-voy-305', 3, T, 'Le pont du Golden Gate est célèbre,', 'quoique', 'le brouillard le cache souvent.', 'On peut dire « bien que le brouillard le cache souvent » : ça marche. On écrit « quoique » en un mot.'),
    QL('h11-voy-306', 3, T, 'Dans le désert d\'Atacama, on ne croise que', 'quelques', 'rares voyageurs à vélo.', '« rares » s\'intercale, mais le nom « voyageurs » est au pluriel : un petit nombre de voyageurs. On écrit « quelques ».'),
    QL('h11-voy-307', 3, T, 'Après six heures de car, les voyageurs sont', 'quelque', 'peu fatigués.', '« quelque peu » veut dire « un peu » : devant « peu », on écrit « quelque » sans s, même si « fatigués » est au pluriel.'),
    QL('h11-voy-308', 3, T, 'J\'emporte toujours mon appareil photo,', 'quel que', 'soit l\'itinéraire choisi.', 'Devant « soit », en deux mots. « l\'itinéraire » cache son genre : on dit « un itinéraire », masculin. On écrit « quel que ».'),
    QL('h11-voy-309', 3, T, 'Le vieux phare breton guide les voiliers,', 'quelle que', 'soit l\'heure de la nuit.', 'Devant « soit », en deux mots. « l\'heure » cache son genre : on dit « une heure », féminin. On écrit « quelle que ».'),
    QL('h11-voy-310', 3, T, 'Le car pour Bordeaux est presque complet : seules', 'quelques', 'places, tout au fond, restent libres.', '« places » est au pluriel : un petit nombre de places. Aucun « soit » ne suit : on écrit « quelques », avec un s.'),

    // Palier 4 : pièges
    QL('h11-voy-401', 4, T, 'Quoi que tu en penses, il faut', 'quelques', 'heures de bateau pour aller en Corse.', '« heures » est au pluriel : un petit nombre d\'heures. Le « quoi que » du début est un autre sosie.'),
    QU('h11-voy-402', 4, T, 'Ce col est difficile à gravir,', 'quoique', 'quelques randonneurs le montent en courant.', 'On peut dire « bien que quelques randonneurs le montent » : ça marche. On écrit « quoique » en un mot.'),
    QL('h11-voy-403', 4, T, 'Ma grand-mère, qui adore les trains de nuit, part toujours,', 'quelle que', 'soit la distance.', 'Devant « soit », on écrit en deux mots. On accorde avec « la distance », féminin, pas avec « grand-mère ».'),
    QU('h11-voy-404', 4, T, 'Si tu as besoin de', 'quoi que', 'ce soit pendant la visite, demande au guide.', '« quoi que ce soit » veut dire « n\'importe quelle chose ». « Bien que ce soit » n\'a pas de sens ici : on écrit en deux mots.'),
    QL('h11-voy-405', 4, T, 'Dans le désert, emporte un pull pour la nuit,', 'quelle que', 'puisse être la chaleur du jour.', 'Pas de « soit », mais « puisse être » : c\'est encore le verbe être. En deux mots, accordé avec « la chaleur » : « quelle que ».'),
    QL('h11-voy-406', 4, T, 'Le Transsibérien parcourt', 'quelque', 'neuf mille kilomètres entre Moscou et Vladivostok.', 'Devant un nombre, « quelque » veut dire « environ » : il ne prend pas de s, même devant « kilomètres ». On écrit « quelque ».'),
    QU('h11-voy-407', 4, T, 'Je garderai un beau souvenir de ce voyage,', 'quoi que', 'je découvre ensuite.', 'Cela veut dire « n\'importe quelle chose que je découvre ». « Bien que je découvre » n\'a pas de sens : deux mots.'),
    QL('h11-voy-408', 4, T, 'Quoique le ciel soit gris, nous marcherons,', 'quel que', 'soit le temps.', 'Devant « soit », on écrit en deux mots, accordé avec « le temps », masculin singulier : « quel que ».'),
    QU('h11-voy-409', 4, T, 'Quelque chose me dit que ce voyage sera super,', 'quoique', 'le départ soit pluvieux.', 'On peut dire « bien que le départ soit pluvieux » : ça marche. On écrit donc « quoique » en un mot.'),
    QU('h11-voy-410', 4, T, 'Quelle que soit la ville, le guide sourit,', 'quoi que', 'nous lui demandions.', 'Il sourit, n\'importe quelle chose que nous demandions. « Bien que » ne marche pas : on écrit « quoi que ».')
  ]);

  // Terre 12 : toutes les cartes, en saisie dès le palier 1
  const ZA = LettresBank.maker('homo-12', 'a-a'), ZE = LettresBank.maker('homo-12', 'et-est');
  const ZS = LettresBank.maker('homo-12', 'son-sont'), ZO = LettresBank.maker('homo-12', 'on-ont');
  const ZU = LettresBank.maker('homo-12', 'ou-ou'), ZC = LettresBank.maker('homo-12', 'ce-se');
  const ZL = LettresBank.maker('homo-12', 'la-la'), ZR = LettresBank.maker('homo-12', 'leur-leurs');
  const ZK = LettresBank.maker('homo-12', 'ces-ses'), ZT = LettresBank.maker('homo-12', 'cest-sest');
  const ZP = LettresBank.maker('homo-12', 'plus-tot'), ZQ = LettresBank.maker('homo-12', 'quand-quant');
  const ZX = LettresBank.maker('homo-12', 'tout-tous'), ZY = LettresBank.maker('homo-12', 'quel-quelle');
  const ZV = LettresBank.maker('homo-12', 'peu-peut'), ZN = LettresBank.maker('homo-12', 'ni-ny');
  const ZM = LettresBank.maker('homo-12', 'sans-sen'), ZD = LettresBank.maker('homo-12', 'dans-den');
  const ZB = LettresBank.maker('homo-12', 'mes-mais'), ZG = LettresBank.maker('homo-12', 'pres-pret');
  const ZW = LettresBank.maker('homo-12', 'quoique'), ZH = LettresBank.maker('homo-12', 'quelque');

  LettresBank.add('homo-12', [
    // Palier 1
    ZA('h12-voy-101', 1, T, 'Le train', 'a', 'quitté la gare à huit heures.', 'On peut dire « le train avait quitté la gare » : c\'est le verbe avoir. On écrit donc « a », sans accent.'),
    ZE('h12-voy-102', 1, T, 'Le lac Baïkal, en Sibérie,', 'est', 'le lac le plus profond du monde.', 'On peut dire « le lac Baïkal était le lac le plus profond » : c\'est le verbe être. On écrit donc « est ».'),
    ZS('h12-voy-103', 1, T, 'Nos valises', 'sont', 'déjà dans le coffre de la voiture.', 'On peut dire « nos valises étaient déjà dans le coffre » : c\'est le verbe être. On écrit « sont ».'),
    ZO('h12-voy-104', 1, T, 'Mes cousins', 'ont', 'traversé le Canada en train.', 'On peut dire « mes cousins avaient traversé le Canada » : c\'est le verbe avoir. On écrit donc « ont ».'),
    ZU('h12-voy-105', 1, T, 'Tu veux partir en avion', 'ou', 'en bateau ?', 'On peut dire « en avion ou bien en bateau » : c\'est un choix. On écrit « ou », sans accent.'),
    ZC('h12-voy-106', 1, T, 'Le randonneur', 'se', 'repose à l\'ombre d\'un grand chêne.', 'Avec « je », on dirait « je me repose » : c\'est le verbe « se reposer ». On écrit donc « se ».'),
    ZX('h12-voy-107', 1, T, '', 'Toute', 'la famille monte dans le petit train jaune.', 'Le mot est devant « la famille », un nom féminin singulier : on écrit « toute », avec un e.'),
    ZV('h12-voy-108', 1, T, 'Il y a', 'peu', 'de monde sur la plage ce matin.', 'Cela veut dire « pas beaucoup de monde » : « il y a pouvait » n\'a pas de sens. On écrit donc « peu ».'),
    ZN('h12-voy-109', 1, T, 'Ce village est loin : le bus', 'n\'y', 'passe qu\'une fois par jour.', 'On peut dire « le bus ne passe là qu\'une fois » : c\'est « ne » + « y ». On écrit donc « n\'y ».'),
    ZD('h12-voy-110', 1, T, 'Les passagers patientent', 'dans', 'la salle d\'embarquement.', '« dans » dit où patientent les passagers : à l\'intérieur de la salle. Aucun verbe ne suit : c\'est « dans ».'),

    // Palier 2
    ZR('h12-voy-201', 2, T, 'Les voyageurs tirent', 'leurs', 'grosses valises sur le quai.', 'Le mot est devant « grosses valises », un nom au pluriel. Il n\'est pas devant un verbe : on écrit « leurs ».'),
    ZL('h12-voy-202', 2, T, 'Le car nous attend', 'là', ', devant la fontaine.', 'On montre un endroit : on peut dire « le car nous attend ici ». C\'est un lieu, on écrit « là », avec un accent.'),
    ZK('h12-voy-203', 2, T, 'Regarde', 'ces', 'montgolfières-là, au-dessus de la vallée !', 'On montre des montgolfières précises, celles-là. Au singulier, on dirait « cette montgolfière » : c\'est « ces ».'),
    ZT('h12-voy-204', 2, T, '', 'C\'est', 'à Venise que les gondoles glissent sur les canaux.', 'On peut dire « cela est à Venise que… » : on présente une ville. On écrit donc « c\'est ».'),
    ZP('h12-voy-205', 2, T, 'Pour admirer le lever du soleil sur la dune, nous partirons', 'plus tôt', 'que prévu.', 'On peut dire le contraire, « plus tard que prévu » : on parle de l\'heure. On écrit « plus tôt » en deux mots.'),
    ZQ('h12-voy-206', 2, T, '', 'Quand', 'l\'avion décolle, mes oreilles se bouchent.', 'On peut dire « lorsque l\'avion décolle » : cela parle du moment. On écrit « quand », avec un d.'),
    ZY('h12-voy-207', 2, T, '', 'Quel', 'beau paysage depuis le sommet !', 'On s\'exclame sur « paysage », un nom masculin singulier. On ne peut pas dire « qu\'il » : on écrit « quel ».'),
    ZM('h12-voy-208', 2, T, 'Nous avons pris le ferry', 'sans', 'réservation.', 'Le contraire serait « avec une réservation » : ce n\'est pas un verbe. On écrit donc « sans ».'),
    ZB('h12-voy-209', 2, T, 'Le musée est fermé le lundi,', 'mais', 'le jardin reste ouvert.', 'On peut dire « pourtant le jardin reste ouvert » : les deux idées s\'opposent. On écrit donc « mais ».'),
    ZW('h12-voy-210', 2, T, '', 'Quoi que', 'tu dises, je veux voir les aurores boréales.', 'Cela veut dire « n\'importe quelle chose que tu dises ». « Bien que » ne marche pas : en deux mots.'),

    // Palier 3
    ZH('h12-voy-301', 3, T, 'Nous avons marché', 'quelques', 'kilomètres le long de la côte.', '« kilomètres » est au pluriel : un petit nombre de kilomètres. Pas de « soit » après : on écrit « quelques ».'),
    ZA('h12-voy-302', 3, T, 'Le bateau qui relie Marseille', 'à', 'la Corse a quitté le port avec une heure de retard.', '« relie Marseille avait la Corse » n\'a pas de sens : c\'est la préposition « à ». Le « a » de « a quitté » est le verbe avoir.'),
    ZE('h12-voy-303', 3, T, 'Notre guide est né à Florence', 'et', 'il connaît chaque ruelle du vieux quartier.', 'On peut dire « et puis il connaît chaque ruelle » : le mot relie deux idées. Le « est » du début est le verbe être.'),
    ZO('h12-voy-304', 3, T, 'Au sommet du phare, d\'où', 'on', 'aperçoit les îles au loin, le vent souffle très fort.', 'On peut dire « d\'où il aperçoit les îles » : le mot désigne des gens, c\'est le sujet. On écrit « on », sans t.'),
    ZS('h12-voy-305', 3, T, 'Le chameau avance lentement dans les dunes, chargé de', 'son', 'lourd ballot de tissus.', '« lourd » s\'intercale avant le nom. On peut dire « mon lourd ballot » : c\'est celui du chameau. On écrit « son ».'),
    ZU('h12-voy-306', 3, T, 'La ville', 'où', 'nous dormons ce soir est au bord de la mer.', '« ou bien » ne marche pas : le mot parle d\'un lieu, la ville. On écrit « où », avec un accent.'),
    ZC('h12-voy-307', 3, T, '', 'Ce', 'qui m\'a le plus plu à Lisbonne, ce sont les tramways jaunes.', '« Ce qui » veut dire « la chose qui ». Avec « je », « me qui » n\'a pas de sens : ce n\'est pas un verbe en « se ». On écrit « Ce ».'),
    ZX('h12-voy-308', 3, T, 'Les fleurs de la prairie, les randonneurs les ont', 'toutes', 'photographiées.', '« toutes » reprend « les fleurs », un nom féminin pluriel placé loin, au début de la phrase. On écrit « toutes ».'),
    ZG('h12-voy-309', 3, T, 'Dès l\'aube, l\'équipage et le capitaine sont', 'prêts', 'à hisser les voiles.', 'L\'équipage et le capitaine : deux sujets, donc pluriel. Ils sont préparés, « prêt à » : on écrit « prêts ».'),
    ZV('h12-voy-310', 3, T, 'Depuis le belvédère, par temps clair, le regard', 'peut', 'porter jusqu\'aux sommets enneigés.', 'Le sujet « le regard » est loin du début. On peut dire « le regard pouvait porter » : verbe pouvoir, on écrit « peut ».'),

    // Palier 4
    ZL('h12-voy-401', 4, T, 'Cette jolie valise rouge, papa', 'l\'a', 'achetée à Istanbul.', 'On peut dire « papa l\'avait achetée » : c\'est le verbe avoir, avec « l\' » devant. On écrit « l\'a ».'),
    ZR('h12-voy-402', 4, T, 'Les guides aiment les touristes curieux : ils', 'leur', 'montrent des coins secrets.', 'Devant le verbe « montrent », on peut dire « ils lui montrent » : le pronom personnel « leur », devant un verbe, ne prend jamais de s.'),
    ZT('h12-voy-403', 4, T, 'La randonneuse', 's\'est', 'arrêtée pour admirer le glacier.', 'Avec « je », on dirait « je me suis arrêtée » : c\'est le verbe « s\'arrêter ». On écrit donc « s\'est ».'),
    ZQ('h12-voy-404', 4, T, '', 'Quant', 'à moi, je préfère les trains de nuit.', '« Lorsque à moi » ne marche pas. Le mot est suivi de « à » : on écrit « quant », avec un t.'),
    ZP('h12-voy-405', 4, T, 'Pour aller à Bruxelles, prenons', 'plutôt', 'le train que la voiture.', 'Cela veut dire « de préférence le train ». « plus tard le train » n\'a pas de sens : on écrit « plutôt ».'),
    ZY('h12-voy-406', 4, T, 'Ma tante adore le Portugal : je sais', 'qu\'elle', 'y retourne chaque été.', 'On peut dire « je sais qu\'il y retourne » : ça marche, c\'est « que » + « elle ». On écrit « qu\'elle ».'),
    ZN('h12-voy-407', 4, T, 'Il', 'n\'y', 'a ni bus ni taxi dans ce petit village de montagne.', 'Deux sosies ! Le trou est devant « a » : « il n\'y a » = « ne » + « y ». Les deux « ni » relient bus et taxi.'),
    ZK('h12-voy-408', 4, T, 'Arrivé à l\'hôtel, le voyageur range', 'ses', 'chemises dans ces vieux tiroirs en bois.', 'Les chemises sont au voyageur : on dirait « sa chemise ». On écrit « ses ». Le « ces » de la fin montre des tiroirs précis.'),
    ZE('h12-voy-409', 4, T, 'Toi qui', 'es', 'déjà allé trois fois en Islande, tu nous conseilleras.', '« qui » remplace « toi » : le verbe être s\'accorde comme avec « tu ». On peut dire « toi qui étais » : on écrit « es ».'),
    ZH('h12-voy-410', 4, T, 'Les guides de haute montagne gardent le sourire,', 'quelle que', 'soit l\'altitude du sommet visé.', 'Devant « soit », en deux mots. « l\'altitude » cache son genre : on dit « une altitude », féminin. On écrit « quelle que ».')
  ]);
})();
