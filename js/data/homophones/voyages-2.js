/** Thème voyages : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'voyages';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-voy-101', 1, T, 'Le randonneur serre les lacets de', 'ses', 'chaussures et ajuste son sac à dos.', 'Au singulier, on dirait « sa chaussure », comme « son sac » : les chaussures sont au randonneur. On écrit « ses ».'),
    CS('h5-voy-102', 1, T, 'Dans le train de nuit, Léa pose', 'ses', 'livres près de son oreiller.', 'Au singulier, on dirait « son livre », comme « son oreiller » : ce sont les livres de Léa, les siens. On écrit « ses ».'),
    CS('h5-voy-103', 1, T, 'Mon oncle colle dans son album', 'ses', 'billets de train et ses cartes postales.', 'On peut dire « son billet » : les billets sont à mon oncle, ce sont les siens. On écrit « ses ».'),
    CS('h5-voy-104', 1, T, 'Regarde', 'ces', 'sommets enneigés, là-bas : ce sont les Alpes !', 'On montre les sommets du doigt, ceux-là. Au singulier, on dirait « ce sommet » : c\'est donc « ces ».'),
    CS('h5-voy-105', 1, T, '', 'Ces', 'valises-ci sont à nous ; les rouges sont à nos voisins.', 'On montre des valises précises, celles-ci. Au singulier, on dirait « cette valise-ci » : on écrit « ces ».'),
    CS('h5-voy-106', 1, T, 'Tu vois', 'ces', 'maisons colorées, là-bas, au bord du port ?', 'On montre les maisons au loin, celles-là. Au singulier, on dirait « cette maison » : c\'est « ces ».'),
    CS('h5-voy-107', 1, T, 'Ce grand pont orange,', 'c\'est', 'le Golden Gate de San Francisco.', 'On peut dire « cela est le Golden Gate » : on présente le pont, c\'est donc « c\'est ».'),
    CS('h5-voy-108', 1, T, '', 'C\'est', 'en train que nous traverserons la Suisse cet été.', 'On peut dire « cela est en train que… » : la phrase met en avant le moyen de transport. On écrit « c\'est ».'),
    CS('h5-voy-109', 1, T, 'Le train', 's\'est', 'arrêté en pleine campagne pour laisser passer des vaches.', 'Avec « je », on dirait « je me suis arrêté » : c\'est le verbe « s\'arrêter », donc « s\'est ».'),
    CS('h5-voy-110', 1, T, 'Ma petite sœur', 's\'est', 'endormie sur mon épaule pendant le vol.', 'C\'est le verbe « s\'endormir » : on dirait « je me suis endormie ». On écrit donc « s\'est ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-voy-201', 2, T, 'Ce bâtiment en forme de voiles blanches,', 'c\'est', 'l\'opéra de Sydney.', 'On peut dire « cela est l\'opéra de Sydney » : on présente le monument, donc « c\'est ».'),
    CE('h5-voy-202', 2, T, '', 'C\'est', 'à Lisbonne que roulent les célèbres tramways jaunes.', 'On peut dire « cela est à Lisbonne que… » : ça marche, on écrit donc « c\'est ».'),
    CE('h5-voy-203', 2, T, 'Mon voyage préféré,', 'c\'est', 'la traversée de la Norvège en bateau.', 'On peut dire « mon voyage préféré, cela est la traversée… » : on présente le voyage, donc « c\'est ».'),
    CE('h5-voy-204', 2, T, 'Arrivé sur la place, le guide','s\'est', 'tourné vers le groupe pour montrer le Colisée.', 'Avec « je », on dirait « je me suis tourné » : c\'est le verbe « se tourner », donc « s\'est ».'),
    CE('h5-voy-205', 2, T, 'Dans Cinq semaines en ballon, le Victoria du docteur Fergusson', 's\'est', 'envolé au-dessus de l\'Afrique.', 'C\'est le verbe « s\'envoler » : on dirait « je me suis envolé ». On écrit donc « s\'est ».'),
    CE('h5-voy-206', 2, T, 'Mon cousin Théo', 's\'est', 'longuement baigné dans une source d\'eau chaude en Islande.', 'Avec « je », on dirait « je me suis baigné » : c\'est le verbe « se baigner », donc « s\'est ».'),
    CE('h5-voy-207', 2, T, 'Ma tante', 'sait', 'dire bonjour dans plus de dix langues.', 'On peut dire « ma tante savait dire bonjour » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-voy-208', 2, T, 'Le chauffeur du car', 'sait', 'exactement où se trouve notre hôtel.', 'On peut dire « le chauffeur savait où se trouve l\'hôtel » : c\'est le verbe savoir, on écrit « sait ».'),
    CE('h5-voy-209', 2, T, 'Pressée, la voyageuse glisse', 'ses', 'tickets de métro au fond de la poche de son manteau.', 'On peut dire « son ticket » : ce sont les tickets de la voyageuse, les siens. On écrit « ses ».'),
    CE('h5-voy-210', 2, T, 'Au retour, Hugo montre', 'ses', 'photos de Kyoto et son kimono à toute la classe.', 'Au singulier, on dirait « sa photo », comme « son kimono » : ce sont les photos d\'Hugo. On écrit « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-voy-301', 3, T, 'Approche-toi de la fenêtre :', 'ces', 'lumières qui scintillent au loin sont celles de la tour Eiffel.', 'Personne ne possède ces lumières : on les montre, au loin. Au singulier, on dirait « cette lumière » : on écrit « ces ».'),
    CS('h5-voy-302', 3, T, 'Après une longue baignade dans le lac, Nora étend sur une branche', 'ses', 'serviettes et son maillot de bain.', 'On peut dire « sa serviette », comme « son maillot » : ce sont les affaires de Nora, les siennes. On écrit « ses ».'),
    CS('h5-voy-303', 3, T, 'Perché dans les Andes, à plus de deux mille mètres d\'altitude, le Machu Picchu,', 'c\'est', 'l\'ancienne cité inca la plus célèbre du Pérou.', 'Le Machu Picchu est loin, au début de la phrase. On peut dire « le Machu Picchu, cela est l\'ancienne cité inca… » : on le présente, donc « c\'est ».'),
    CS('h5-voy-304', 3, T, 'Le ciel, chargé de nuages depuis notre arrivée à Tokyo,', 's\'est', 'enfin éclairci : le mont Fuji est apparu.', 'Le verbe est loin de « le ciel » : c\'est le verbe « s\'éclaircir » (je me suis éclairci). On écrit donc « s\'est ».'),
    CS('h5-voy-305', 3, T, '', 'Ces', 'cartes postales aux maisons blanches et aux volets bleus, nous les avons toutes achetées sur une île grecque.', 'Personne ne possède ces cartes dans la phrase : on les désigne. Au singulier, on dirait « cette carte » : on écrit « ces ».'),
    CE('h5-voy-306', 3, T, 'S\'endormir à Paris et se réveiller au milieu des montagnes,', 'c\'est', 'tout le charme du train de nuit.', '« S\'endormir » et « se réveiller » sont des verbes en « se », mais ici on peut dire « cela est tout le charme du train de nuit » : on écrit « c\'est ».'),
    CE('h5-voy-307', 3, T, 'Le car qui nous ramenait de Tolède', 's\'est', 'garé devant la gare routière de Madrid.', 'Le verbe est loin de « le car » : c\'est le verbe « se garer » (je me suis garé). On écrit donc « s\'est ».'),
    CE('h5-voy-308', 3, T, 'Michel Strogoff, courrier du tsar,', 'sait', 'qu\'il doit traverser la Sibérie.', 'Le verbe est séparé de « Michel Strogoff » : on peut dire « Michel Strogoff savait qu\'il devait traverser ». C\'est le verbe savoir, donc « sait ».'),
    CE('h5-voy-309', 3, T, 'Avant d\'attaquer le col, le cycliste vérifie une dernière fois', 'ses', 'sacoches, son casque et ses freins.', 'On peut dire « sa sacoche », comme « son casque » : ce sont les affaires du cycliste, les siennes. On écrit « ses ».'),
    CE('h5-voy-310', 3, T, 'Des mangues juteuses et du riz gluant :', 'c\'est', 'au marché flottant, près de Bangkok, que nous les avons goûtés.', 'On peut dire « cela est au marché flottant que nous les avons goûtés » : la phrase met le lieu en avant. On écrit « c\'est ».'),

    // Palier 4 : pièges
    CE('h5-voy-401', 4, T, 'Ses valises bouclées, Paul', 's\'est', 'couché tôt pour le départ.', '« Ses valises » sont à Paul. Ici, c\'est le verbe « se coucher » : je me suis couché. On écrit « s\'est ».'),
    CS('h5-voy-402', 4, T, 'C\'est le guide qui a pris', 'ces', 'photos-là du Grand Canyon.', '« C\'est » veut dire « cela est ». Ensuite, on montre les photos, celles-là : « cette photo-là ». C\'est « ces ».'),
    CE('h5-voy-403', 4, T, 'Mon grand-père, qui a voyagé partout,', 'sait', 'parler un peu japonais.', 'Le verbe est loin de « mon grand-père » : on peut dire « mon grand-père savait parler ». C\'est « sait ».'),
    CS('h5-voy-404', 4, T, 'Devant ces pyramides, Inès sort', 'ses', 'crayons et son carnet de croquis.', '« Ces pyramides », on les montre. Mais les crayons sont à Inès : on dirait « son crayon ». On écrit « ses ».'),
    CE('h5-voy-405', 4, T, 'Sa valise est prête :', 'c\'est', 'demain que Malo s\'envole pour Dakar.', '« Sa valise » est à Malo. Ensuite, on peut dire « cela est demain que… » : on écrit « c\'est ».'),
    CS('h5-voy-406', 4, T, 'La caravane, après trois longues journées dans le désert,', 's\'est', 'enfin installée près d\'une oasis.', 'Le verbe est loin de « la caravane » : c\'est « s\'installer » (je me suis installé). On écrit « s\'est ».'),
    CE('h5-voy-407', 4, T, 'Il sait que', 'ses', 'amis et sa marraine l\'attendent à la gare de Lille.', '« Il sait » vient de savoir. Ici, on dirait « son ami », comme « sa marraine » : ce sont les siens. C\'est « ses ».'),
    CS('h5-voy-408', 4, T, 'Ce qui me plaît le plus à Venise, quand la ville s\'est vidée de ses touristes,', 'c\'est', 'le silence des canaux.', 'La phrase contient déjà « s\'est vidée » et « ses touristes ». Mais ici, on peut dire « cela est le silence des canaux » : on écrit « c\'est ».'),
    CE('h5-voy-409', 4, T, 'Ma cousine, qui adore les volcans d\'Islande,', 's\'est', 'approchée d\'un geyser avec le guide.', 'Le verbe est loin de « ma cousine » : c\'est « s\'approcher » (je me suis approchée). On écrit « s\'est ».'),
    CS('h5-voy-410', 4, T, 'Le ciel s\'est dégagé : admire', 'ces', 'dunes dorées, là, devant toi !', '« S\'est dégagé » vient de « se dégager ». Ensuite, on montre les dunes, celles-là : « cette dune ». C\'est « ces ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-voy-101', 1, T, 'Le train pour Bordeaux est parti dix minutes', 'plus tôt', 'que prévu.', 'On peut dire « dix minutes plus tard que prévu » : on parle de l\'heure, donc « plus tôt » en deux mots.'),
    PT('h6-voy-102', 1, T, 'En Norvège, l\'hiver, le soleil se couche bien', 'plus tôt', '.', 'On peut dire « bien plus tard » : on parle de l\'heure du coucher du soleil, donc « plus tôt » en deux mots.'),
    PT('h6-voy-103', 1, T, 'Au Taj Mahal, arrive une heure', 'plus tôt', 'pour éviter la foule.', 'On peut dire « une heure plus tard » : c\'est le moment de l\'arrivée qui compte. On écrit « plus tôt ».'),
    PT('h6-voy-104', 1, T, 'Notre avion a atterri un quart d\'heure', 'plus tôt', 'à Nice.', 'On peut dire « un quart d\'heure plus tard » : on parle de l\'heure d\'arrivée, donc « plus tôt ».'),
    PT('h6-voy-105', 1, T, 'Nous sommes partis en vacances une semaine', 'plus tôt', 'que nos voisins.', 'On peut dire « une semaine plus tard que nos voisins » : on parle de la date, donc « plus tôt ».'),
    PT('h6-voy-106', 1, T, 'Pour visiter Amsterdam, prends', 'plutôt', 'un vélo qu\'une voiture.', 'Cela veut dire « de préférence » : « prends plus tard un vélo » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-voy-107', 1, T, 'Ce petit hôtel près de la gare est', 'plutôt', 'calme.', 'Cela veut dire « assez calme » : « plus tard calme » ne veut rien dire. On écrit « plutôt » en un mot.'),
    PT('h6-voy-108', 1, T, 'Mon frère aime', 'plutôt', 'la montagne que la plage.', 'On choisit entre deux lieux : « plutôt… que » veut dire « de préférence ». On écrit « plutôt » en un mot.'),
    PT('h6-voy-109', 1, T, 'Le sentier jusqu\'au refuge est', 'plutôt', 'facile pour les enfants.', 'Cela veut dire « assez facile » : on ne peut pas dire « plus tard facile ». On écrit « plutôt ».'),
    PT('h6-voy-110', 1, T, 'Le bus est plein : nous prendrons', 'plutôt', 'le tramway.', 'Cela veut dire « de préférence » : on choisit le tramway à la place du bus. On écrit « plutôt » en un mot.'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-voy-201', 2, T, '', 'Quand', 'le ferry quitte lentement le port de Marseille, des dizaines de mouettes le suivent.', 'On peut dire « lorsque le ferry quitte le port » : on parle du moment, donc « quand ».'),
    QQ('h6-voy-202', 2, T, 'Nous achèterons des babouches et des épices', 'quand', 'nous serons dans les souks de Marrakech.', 'On peut dire « lorsque nous serons à Marrakech » : ça marche, on écrit donc « quand ».'),
    QQ('h6-voy-203', 2, T, 'Le contrôleur nous dit', 'quand', 'le train arrivera à Genève.', 'On peut dire « il nous dit à quel moment le train arrivera » : on parle du moment, donc « quand ».'),
    QQ('h6-voy-204', 2, T, '', 'Quand', 'partons-nous voir les chutes du Niagara ?', 'La question demande « à quel moment ? » : même dans une question, on écrit « quand ».'),
    QQ('h6-voy-205', 2, T, 'Le soir, à l\'hôtel, je pense à toi','quand', 'j\'écris mes cartes postales.', 'On peut dire « lorsque j\'écris mes cartes postales » : c\'est le moment, donc « quand ».'),
    QQ('h6-voy-206', 2, T, '', 'Quant', 'à Rome, nous la visiterons l\'an prochain.', 'Le mot est suivi de « à » : on veut dire « pour ce qui est de Rome ». On écrit « quant » avec un t.'),
    QQ('h6-voy-207', 2, T, 'Papa veut voir la mer ;', 'quant', 'à moi, je rêve de montagnes.', '« Lorsque à moi » ne veut rien dire. Le mot est suivi de « à » : « pour ce qui est de moi ». C\'est « quant ».'),
    QQ('h6-voy-208', 2, T, 'Les adultes iront au musée et,', 'quant', 'aux enfants, ils feront une balade en bateau.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des enfants ». On écrit « quant ».'),
    QQ('h6-voy-209', 2, T, 'Tu as goûté les pâtes de Naples :', 'qu\'en', 'dis-tu ?', '« Qu\'en dis-tu ? » veut dire « que dis-tu de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-voy-210', 2, T, 'On ne peut rejoindre ce petit village', 'qu\'en', 'bateau.', 'On peut dire « on ne peut le rejoindre que en bateau » : c\'est « que » + « en », donc « qu\'en ».'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-voy-301', 3, T, 'Pour admirer le lever du soleil sur les dunes, nous nous sommes réveillés bien', 'plus tôt', 'que d\'habitude.', 'On peut dire « bien plus tard que d\'habitude » : on parle de l\'heure du réveil, donc « plus tôt » en deux mots.'),
    PT('h6-voy-302', 3, T, 'Contrairement à ce que l\'on raconte, le climat de Londres est', 'plutôt', 'doux et la neige y est rare.', 'Cela veut dire « assez doux » : « le climat est plus tard doux » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-voy-303', 3, T, 'Le sentier qui grimpe au refuge est caillouteux : enfile', 'plutôt', 'tes chaussures de montagne que tes sandales neuves.', 'Le « que » est loin, mais on choisit les chaussures « de préférence » aux sandales : c\'est « plutôt… que », en un mot.'),
    PT('h6-voy-304', 3, T, 'Poussé par un vent favorable pendant toute la traversée, le voilier a rejoint les Açores bien', 'plus tôt', 'que prévu.', 'On peut dire « bien plus tard que prévu » : on parle du moment de l\'arrivée, donc « plus tôt » en deux mots.'),
    PT('h6-voy-305', 3, T, 'Pour admirer les paysages et moins polluer, nous irons à Lyon en train', 'plutôt', 'qu\'en avion.', 'On choisit le train « de préférence » à l\'avion : « plutôt que » s\'écrit en un mot. Ensuite, « qu\'en » veut dire « que en ».'),
    QQ('h6-voy-306', 3, T, 'Chaque soir, à l\'heure pile, les touristes rassemblés sur le Champ-de-Mars applaudissent', 'quand', 'la tour Eiffel se met à scintiller.', 'Le verbe est loin, mais on peut dire « lorsque la tour Eiffel se met à scintiller » : c\'est le moment, donc « quand ».'),
    QQ('h6-voy-307', 3, T, 'Les grosses valises voyageront en soute ;', 'quant', 'aux sacs à dos, ils resteront avec nous dans la cabine.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des sacs à dos ». On écrit « quant ».'),
    QQ('h6-voy-308', 3, T, 'Dans ce temple de Kyoto, on ne se promène', 'qu\'en', 'chaussettes et l\'on ne parle qu\'à voix basse.', 'On peut dire « on ne se promène que en chaussettes » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-voy-309', 3, T, 'Promets-moi de m\'envoyer une photo de la Sagrada Família', 'quand', 'tu seras enfin à Barcelone.', 'On peut dire « lorsque tu seras à Barcelone » : on parle du moment, donc « quand ».'),
    QQ('h6-voy-310', 3, T, 'Avant de faire la queue devant la pyramide de verre, demande au gardien', 'quand', 'ouvre l\'aile où se trouve la Joconde.', 'On demande le moment : « à quel moment ouvre l\'aile ? ». C\'est une question cachée dans la phrase : on écrit « quand ».'),

    // Palier 4 : pièges
    QQ('h6-voy-401', 4, T, 'Quand il pleut, je lis ;', 'quant', 'à ma sœur, elle visite les musées.', 'Le premier « quand » veut dire « lorsque ». Le second est suivi de « à » : « pour ce qui est de ma sœur ». C\'est « quant ».'),
    PT('h6-voy-402', 4, T, 'Plutôt que de rater l\'avion, je préfère arriver à l\'aéroport deux heures', 'plus tôt', '.', '« Plutôt que » et « je préfère » parlent de préférence. Mais ici, on peut dire « deux heures plus tard » : on parle de l\'heure, donc « plus tôt ».'),
    PT('h6-voy-403', 4, T, 'Plus tôt dans la journée, il faisait gris ; maintenant, le ciel est', 'plutôt', 'bleu.', '« Plus tôt » parle du moment. Ici, on veut dire « assez bleu » : « plus tard bleu » n\'a pas de sens. C\'est « plutôt ».'),
    QQ('h6-voy-404', 4, T, 'Quand on arrive à Venise, on ne se déplace', 'qu\'en', 'bateau ou à pied.', '« Quand » veut dire « lorsque ». Ensuite, on dit « on ne se déplace que en bateau » : c\'est « qu\'en ».'),
    QQ('h6-voy-405', 4, T, 'Le capitaine nous préviendra, comme toujours,', 'quand', 'le bateau sera prêt.', 'Le mot est loin de « préviendra », mais on peut dire « lorsque le bateau sera prêt ». On écrit « quand ».'),
    PT('h6-voy-406', 4, T, 'Le chemin du refuge est plutôt long : partons trente minutes', 'plus tôt', '!', '« Plutôt long » veut dire « assez long ». Mais on peut dire « trente minutes plus tard » : c\'est « plus tôt ».'),
    QQ('h6-voy-407', 4, T, 'Mon père adore les gares anciennes, et ma mère,', 'quant', 'à elle, collectionne les tickets de métro.', 'Le mot est suivi de « à elle » : on veut dire « pour ce qui est d\'elle ». On écrit « quant », avec un t.'),
    PT('h6-voy-408', 4, T, 'Après six heures de marche, le panorama est', 'plutôt', 'impressionnant !', '« Six heures » parle du temps, mais ici on veut dire « assez impressionnant » : on écrit « plutôt ».'),
    PT('h6-voy-409', 4, T, 'Postée le même jour que la mienne, ta lettre de Tokyo est pourtant arrivée', 'plus tôt', ': la poste japonaise est plutôt rapide !', 'Pas de durée ici, mais on peut dire « arrivée plus tard » : on compare deux moments, donc « plus tôt ». Le « plutôt » de la fin veut dire « assez ».'),
    QQ('h6-voy-410', 4, T, 'Quant au pique-nique, nous le ferons', 'quand', 'nous serons au sommet.', '« Quant au » veut dire « pour ce qui est du ». Ici, on peut dire « lorsque nous serons au sommet » : c\'est « quand ».')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-voy-101', 1, T, 'Les trains pour Lyon partent', 'tous', 'les quarts d\'heure.', 'Devant « les quarts d\'heure », un nom masculin pluriel, on écrit « tous » avec un s.'),
    TT('h7-voy-102', 1, T, 'Nous avons envoyé une carte postale à', 'tous', 'nos cousins.', '« Nos cousins » est un nom masculin pluriel : on écrit « tous », avec un s.'),
    TT('h7-voy-103', 1, T, '', 'Tous', 'les passagers attachent leur ceinture avant le décollage.', '« Les passagers » est un nom masculin pluriel, avec « les » devant : on écrit « tous ».'),
    TT('h7-voy-104', 1, T, 'Nous avons visité', 'tout', 'le vieux quartier de Lisbonne à pied.', '« Le vieux quartier » est masculin singulier, avec « le » devant : on écrit « tout », sans s.'),
    TT('h7-voy-105', 1, T, 'Notre guide connaît', 'tout', 'le musée par cœur.', '« Le musée » est un nom masculin singulier : on écrit « tout le musée », sans s et sans e.'),
    TT('h7-voy-106', 1, T, 'Monté sur Rossinante, Don Quichotte parcourt', 'toute', 'la campagne espagnole en quête d\'aventures.', '« La campagne » est un nom féminin singulier : on écrit « toute la campagne », avec un e.'),
    TT('h7-voy-107', 1, T, '', 'Toute', 'la classe a visité le château de Chambord.', '« La classe » est féminin singulier, avec « la » devant : on écrit « toute la classe ».'),
    TT('h7-voy-108', 1, T, 'Ma tante a gardé', 'toutes', 'ses cartes d\'embarquement.', '« Ses cartes » est un nom féminin pluriel : on écrit « toutes », avec un e et un s.'),
    TT('h7-voy-109', 1, T, 'À Rome,', 'toutes', 'les rues semblent mener à une fontaine.', '« Les rues » est un nom féminin pluriel : on écrit « toutes les rues », avec -es.'),
    TT('h7-voy-110', 1, T, 'Le chauffeur a rangé', 'tout', 'le matériel de camping dans le coffre.', '« Le matériel » est masculin singulier : on écrit « tout le matériel », sans s.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-voy-201', 2, T, 'Ma sœur dit', 'qu\'elle', 'veut visiter le Japon au printemps.', 'On peut dire « ma sœur dit qu\'il veut… » : le test marche, c\'est « que » + « elle », « qu\'elle ».'),
    QE('h7-voy-202', 2, T, 'Cette gare est si grande', 'qu\'elle', 'possède plus de trente quais.', 'On peut dire « si grande qu\'il possède » : le test marche, c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-voy-203', 2, T, 'Mamie aime tant Venise', 'qu\'elle', 'y retourne chaque année.', 'On peut remplacer par « qu\'il y retourne » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-voy-204', 2, T, '', 'Quelle', 'est la capitale de l\'Australie ?', 'On ne peut pas dire « qu\'il est la capitale ». Le mot va avec « capitale », féminin singulier : « quelle ».'),
    QE('h7-voy-205', 2, T, '', 'Quelle', 'vue magnifique depuis le sommet de la tour !', 'On s\'exclame sur « vue », un nom féminin singulier : « qu\'il vue » n\'a pas de sens. On écrit « quelle ».'),
    QE('h7-voy-206', 2, T, 'Par', 'quelle', 'porte entre-t-on dans le château ?', '« Porte » est un nom féminin singulier, et « qu\'il porte » n\'a pas de sens ici : on écrit « quelle ».'),
    QE('h7-voy-207', 2, T, '', 'Quel', 'train faut-il prendre pour aller à Strasbourg ?', 'Le mot accompagne « train », un nom masculin singulier : on écrit « quel », sans e.'),
    QE('h7-voy-208', 2, T, 'Dis-moi dans', 'quel', 'pays tu aimerais vivre une année.', 'Le mot accompagne « pays », un nom masculin singulier : on écrit « quel », sans e.'),
    QE('h7-voy-209', 2, T, '', 'Quelles', 'langues entend-on dans les rues de Genève et de Zurich ?', '« Langues » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-voy-210', 2, T, 'Le guide nous explique', 'quelles', 'règles respecter dans le parc national.', '« Règles » est un nom féminin pluriel, et « qu\'il règles » n\'a pas de sens : on écrit « quelles ».'),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-voy-301', 3, T, 'Au marché de Genève, le fromager nous a fait goûter', 'tous', 'ses fromages d\'alpage, des plus doux aux plus corsés.', 'Ici, c\'est « ses » et non « les », mais « fromages » est un nom masculin pluriel : on écrit « tous », avec un s.'),
    TT('h7-voy-302', 3, T, 'De Saint-Malo jusqu\'à Brest, notre petit voilier a longé', 'toute', 'la côte nord de la Bretagne.', 'Le mot va avec « la côte », un nom féminin singulier, et non avec « notre petit voilier » : on écrit « toute », avec un e.'),
    TT('h7-voy-303', 3, T, 'Avant le départ, le contrôleur passe dans le couloir et vérifie une à une', 'toutes', 'les réservations du wagon.', '« Le contrôleur » et « le couloir » sont au singulier, mais le mot va avec « les réservations », féminin pluriel : on écrit « toutes ».'),
    TT('h7-voy-304', 3, T, 'Du haut de la grande roue de Londres, on embrasse du regard', 'tout', 'le centre historique de la ville.', '« La grande roue » est féminine, mais le mot va avec « le centre », masculin singulier : on écrit « tout », sans s.'),
    TT('h7-voy-305', 3, T, 'Depuis sa retraite, mon grand-père repart sillonner l\'Italie', 'tous', 'les étés avec ma grand-mère.', '« Les étés » est un nom masculin pluriel : on écrit « tous les étés », avec un s. « Sa retraite » et « l\'Italie » ne comptent pas.'),
    QE('h7-voy-306', 3, T, 'Inès range son passeport dans la poche', 'qu\'elle', 'ferme avec un bouton.', 'On peut dire « la poche qu\'il ferme » : le test marche, c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-voy-307', 3, T, 'Après six nuits de bivouac dans la montagne,', 'quel', 'plaisir de retrouver un vrai lit !', 'On s\'exclame sur « plaisir », un nom masculin singulier, même si « la montagne » est féminin : on écrit « quel ».'),
    QE('h7-voy-308', 3, T, 'Sais-tu de', 'quelle', 'gare parisienne partent les trains pour Bruxelles ?', '« Gare » est féminin singulier, et « qu\'il gare » n\'a pas de sens ici. Le verbe « partent » est au pluriel à cause des trains : on écrit « quelle ».'),
    QE('h7-voy-309', 3, T, 'Parmi toutes celles que tu as rapportées de Grèce, montre-moi', 'quelles', 'cartes postales tu préfères.', '« Cartes postales » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-voy-310', 3, T, 'Julia apprend l\'italien parce', 'qu\'elle', 'part bientôt vivre à Florence.', 'On peut dire « parce qu\'il part bientôt » : le test marche. C\'est « que » + « elle », donc « qu\'elle ».'),

    // Palier 4 : pièges
    QE('h7-voy-401', 4, T, 'Quel voyage ! Ma mère raconte', 'qu\'elle', 'a dormi dans un igloo.', '« Quel voyage » s\'exclame sur un nom. Ici, on peut dire « elle raconte qu\'il a dormi » : c\'est « qu\'elle ».'),
    TT('h7-voy-402', 4, T, 'Toute la famille attend sur le quai, avec', 'tous', 'les bagages.', '« Toute la famille » est féminin singulier. Mais « les bagages » est masculin pluriel : on écrit « tous ».'),
    TT('h7-voy-403', 4, T, '', 'Toutes', 'ces petites rues mènent à la place centrale.', 'Ici, il y a « ces » et non « les », mais « rues » est féminin pluriel : on écrit « toutes ».'),
    TT('h7-voy-404', 4, T, 'Les touristes ont photographié', 'tout', 'ce paysage de rizières.', '« Les touristes » est pluriel, mais le mot va avec « ce paysage », masculin singulier : on écrit « tout ».'),
    TT('h7-voy-405', 4, T, 'Après la tempête de la nuit, au petit matin, la mer était', 'toute', 'calme et lisse comme un miroir.', 'Ici, le mot veut dire « tout à fait », devant l\'adjectif « calme ». Devant un adjectif féminin qui commence par une consonne, il s\'accorde quand même : « toute calme ».'),
    QE('h7-voy-406', 4, T, 'La pilote nous annonce à', 'quelle', 'heure elle compte se poser à Dakar.', '« Elle » est déjà dans la phrase, mais ici le mot accompagne « heure », un nom féminin singulier : « qu\'il heure » n\'a pas de sens. On écrit « quelle ».'),
    QE('h7-voy-407', 4, T, 'Par', 'quelles', 'villes le Transsibérien passe-t-il avant d\'arriver à Vladivostok ?', 'Le verbe est loin, mais le mot va avec « villes », un nom féminin pluriel : on écrit « quelles ».'),
    QE('h7-voy-408', 4, T, 'Lou est si contente qu\'elle se demande', 'quel', 'souvenir rapporter à son frère.', '« Qu\'elle se demande » se remplace par « qu\'il se demande ». Ici, le mot va avec « souvenir », masculin : « quel ».'),
    QE('h7-voy-409', 4, T, 'La plage de sable rose ? Marie dit', 'qu\'elle', 'en garde un souvenir merveilleux.', 'On peut dire « Marie dit qu\'il en garde un souvenir » : le test marche, c\'est « que » + « elle ».'),
    TT('h7-voy-410', 4, T, 'En Islande, nous avons admiré', 'toutes', 'sortes de cascades.', 'Il n\'y a pas de « les », mais « sortes » est un nom féminin pluriel : on écrit « toutes sortes ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-voy-101', 1, T, 'Ce village de montagne compte', 'peu', 'd\'habitants.', 'Cela veut dire « pas beaucoup d\'habitants » : « compte pouvait d\'habitants » n\'a pas de sens. C\'est « peu ».'),
    PP('h8-voy-102', 1, T, 'Je parle un', 'peu', 'd\'anglais avec les autres voyageurs.', '« Un peu d\'anglais » veut dire « pas beaucoup » : « un pouvait d\'anglais » ne veut rien dire. C\'est « peu ».'),
    PP('h8-voy-103', 1, T, 'Cette petite valise pèse', 'peu', ', on peut la porter d\'une main.', 'Cela veut dire « ne pèse pas beaucoup » : « pèse pouvait » n\'a pas de sens. On écrit « peu ».'),
    PP('h8-voy-104', 1, T, 'Repose-toi un', 'peu', 'avant la prochaine étape de la randonnée.', '« Repose-toi un peu » veut dire « un petit moment ». Ce n\'est pas le verbe pouvoir : c\'est « peu ».'),
    PP('h8-voy-105', 1, T, 'Par beau temps, on', 'peut', 'voir l\'Angleterre depuis le cap Gris-Nez.', 'On peut dire « on pouvait voir les côtes » : c\'est le verbe pouvoir avec « on », donc « peut ».'),
    PP('h8-voy-106', 1, T, 'Ce TGV', 'peut', 'rouler à plus de trois cents kilomètres à l\'heure.', 'On peut dire « ce TGV pouvait rouler » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-voy-107', 1, T, 'Le voyageur', 'peut', 'laisser sa valise à la consigne de la gare.', 'On peut dire « le voyageur pouvait laisser sa valise » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-voy-108', 1, T, 'Tu', 'peux', 'garder ma place pendant que je vais au wagon-bar ?', 'On peut dire « tu pouvais garder ma place » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-voy-109', 1, T, 'Je', 'peux', 'voir la mer depuis la fenêtre de ma chambre !', 'On peut dire « je pouvais voir la mer » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-voy-110', 1, T, 'Grâce à ce plan, tu', 'peux', 'trouver ton chemin dans le métro de Paris.', 'On peut dire « tu pouvais trouver ton chemin » : c\'est le verbe pouvoir. Avec « tu », c\'est « peux ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-voy-201', 2, T, 'Désolé, il', 'n\'y', 'a plus une seule place dans le car pour Grenade ce matin.', 'C\'est l\'expression « il y a » avec « ne… plus » : « il n\'y a plus de place ». On écrit « n\'y ».'),
    NY('h8-voy-202', 2, T, 'Ce musée est fermé le mardi : nous', 'n\'y', 'entrerons que demain.', 'On peut dire « nous n\'entrerons là que demain » : « y » veut dire « au musée ». C\'est « n\'y ».'),
    NY('h8-voy-203', 2, T, 'On dit que le Grand Canyon est magnifique, mais je', 'n\'y', 'suis jamais allé.', 'On peut dire « je ne suis jamais allé là » : « y » veut dire « au Grand Canyon ». C\'est « ne » + « y ».'),
    NY('h8-voy-204', 2, T, 'Ma grand-mère adore Naples, mais elle', 'n\'y', 'va qu\'en été.', 'On peut dire « elle ne va là qu\'en été » : « y » veut dire « à Naples ». C\'est « ne » + « y », « n\'y ».'),
    NY('h8-voy-205', 2, T, 'Cette grotte est si sombre qu\'on', 'n\'y', 'voit rien sans lampe.', 'On peut dire « on ne voit rien là » : « y » veut dire « dans la grotte ». C\'est « ne » + « y », « n\'y ».'),
    NY('h8-voy-206', 2, T, 'Dans ce désert, il n\'y a', 'ni', 'route ni village.', 'On refuse deux choses à la suite : ni route, ni village. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-voy-207', 2, T, 'Je n\'ai oublié', 'ni', 'mon passeport ni mon billet.', 'Deux choses ne sont pas oubliées : le passeport et le billet. Le mot les relie, on écrit « ni ».'),
    NY('h8-voy-208', 2, T, 'Ce petit hôtel n\'a', 'ni', 'ascenseur ni télévision, mais la vue est superbe.', 'Deux choses manquent : l\'ascenseur et la télévision. Le mot les relie, on écrit « ni ».'),
    NY('h8-voy-209', 2, T, 'Pour ce voyage, Léo ne prend', 'ni', 'valise ni sac à roulettes : juste un sac à dos.', 'Léo refuse deux choses : la valise et le sac à roulettes. Le mot les relie, c\'est « ni ».'),
    NY('h8-voy-210', 2, T, 'Le sentier du lac n\'est', 'ni', 'long ni difficile.', 'On refuse deux idées : long et difficile. On ne peut pas ajouter « là » : on écrit « ni ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-voy-301', 3, T, 'Ce passe, que l\'on achète au guichet de la gare,', 'peut', 'servir dans tous les bus de la ville.', 'Le verbe est loin de « ce passe » : on peut dire « ce passe pouvait servir ». C\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-voy-302', 3, T, 'Très tôt le matin, il y a encore', 'peu', 'de visiteurs au sommet de la tour : profites-en !', 'Cela veut dire « pas beaucoup de visiteurs » : « il y a encore pouvait de visiteurs » n\'a pas de sens. C\'est « peu ».'),
    PP('h8-voy-303', 3, T, 'Toi qui n\'as pas peur de grimper à l\'échelle, tu', 'peux', 'dormir sur la couchette du haut.', 'On peut dire « tu pouvais dormir » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux », avec un x.'),
    PP('h8-voy-304', 3, T, 'Capables de tenir des jours sans boire, les dromadaires transpirent très', 'peu', 'sous le soleil du désert.', 'Cela veut dire « pas beaucoup » : « transpirent très pouvait » n\'a pas de sens. Ce n\'est pas le verbe pouvoir : c\'est « peu ».'),
    PP('h8-voy-305', 3, T, 'J\'ai beau m\'asseoir dessus, je ne', 'peux', 'toujours pas fermer cette valise trop pleine !', 'On peut dire « je ne pouvais toujours pas fermer » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    NY('h8-voy-306', 3, T, 'La plage de sable blanc est superbe, mais, en plein midi, il', 'n\'y', 'a pas un seul coin d\'ombre.', 'C\'est l\'expression « il y a » avec « ne… pas » : « il n\'y a pas un seul coin d\'ombre ». On écrit « n\'y ».'),
    NY('h8-voy-307', 3, T, 'Pour rejoindre le port, nous ne prendrons', 'ni', 'le taxi ni le bus : la promenade le long des quais est trop belle.', 'On refuse deux choses : le taxi et le bus. On ne peut pas ajouter « là » : le mot les relie, on écrit « ni ».'),
    NY('h8-voy-308', 3, T, 'Le château est sur une île : on', 'n\'y', 'arrive pas sans prendre le bac.', 'On peut dire « on n\'arrive pas là sans le bac » : « y » veut dire « au château ». C\'est « ne » + « y », « n\'y ».'),
    NY('h8-voy-309', 3, T, 'À l\'aube, la grande gare de Milan n\'est encore', 'ni', 'bruyante ni bondée : on y entend presque les pigeons.', 'On refuse deux idées : bruyante et pleine. Le mot les relie, on écrit « ni ».'),
    NY('h8-voy-310', 3, T, 'Nous avons adoré ce camping, même s\'il', 'n\'y', 'avait pas de piscine.', 'C\'est « il y avait » avec « ne… pas » : « il n\'y avait pas de piscine ». On écrit « n\'y ».'),

    // Palier 4 : pièges
    PP('h8-voy-401', 4, T, 'Le train aura', 'peut', '-être un peu de retard à cause de la neige.', '« Peut-être » s\'écrit avec un t : on pourrait dire « pouvait être ». Plus loin, « un peu » veut dire « pas beaucoup ».'),
    PP('h8-voy-402', 4, T, 'On peut visiter la ville à pied, car elle est', 'peu', 'étendue.', '« On peut » vient de pouvoir. Ici, « peu étendue » veut dire « pas très étendue » : c\'est « peu ».'),
    PP('h8-voy-403', 4, T, 'Dis-moi,', 'peux', '-tu m\'aider à lire ce plan de métro ?', 'On peut dire « pouvais-tu m\'aider » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-voy-404', 4, T, 'Le guide, même quand il pleut très fort,', 'peut', 'nous emmener jusqu\'à la cascade.', 'Le verbe est loin de « le guide » : on peut dire « le guide pouvait nous emmener ». C\'est « peut ».'),
    NY('h8-voy-405', 4, T, 'Il', 'n\'y', 'a ni gare ni aéroport sur cette petite île.', 'On a « il y a » avec « ne » : « il n\'y a ». Ensuite, « ni gare ni aéroport » refuse deux choses.'),
    NY('h8-voy-406', 4, T, 'Il n\'y a', 'ni', 'nuage ni vent : parfait pour voler en montgolfière !', '« Il n\'y a » vient de « il y a ». Ici, on refuse deux choses, le nuage et le vent : c\'est « ni ».'),
    NY('h8-voy-407', 4, T, 'Ce village sur pilotis, je', 'n\'y', 'avais jamais pensé avant de voir tes photos.', 'On peut dire « je n\'avais jamais pensé à cela » : « y » remplace « à ce village ». C\'est « n\'y ».'),
    PP('h8-voy-408', 4, T, 'Si je marche un peu plus vite, je', 'peux', 'attraper le bus de midi.', '« Un peu » veut dire « pas beaucoup ». Ici, on peut dire « je pouvais attraper » : avec « je », c\'est « peux ».'),
    NY('h8-voy-409', 4, T, 'Mon frère, qui n\'y connaît rien en voile, n\'aime', 'ni', 'le bateau ni l\'avion : il ne voyage qu\'en train.', '« N\'y connaît rien » contient bien « y ». Mais ici, on refuse deux choses, le bateau et l\'avion : on ne peut pas ajouter « là ». C\'est « ni ».'),
    NY('h8-voy-410', 4, T, 'Ni la pluie ni le froid ne nous gênent : il', 'n\'y', 'a rien de mieux qu\'une randonnée !', '« Ni… ni » refuse deux choses. Ici, c\'est « il y a » avec « ne » : « il n\'y a rien de mieux ». C\'est « n\'y ».')
  ]);
})();
