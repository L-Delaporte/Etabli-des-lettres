/** Thème espace : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'espace';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-esp-101', 1, T, 'La spationaute protège', 'ses', 'yeux du Soleil grâce à une visière dorée.', 'On peut dire « son œil » : ce sont les yeux de la spationaute, les siens. On écrit donc « ses ».'),
    CS('h5-esp-102', 1, T, 'Pendant la sortie, l\'astronaute bouge lentement', 'ses', 'bras et ses jambes.', 'Au singulier, on dirait « son bras » : les bras sont à l\'astronaute. C\'est « ses », comme dans « ses jambes ».'),
    CS('h5-esp-103', 1, T, 'Regarde', 'ces', 'trois étoiles alignées : c\'est la ceinture d\'Orion !', 'On montre les étoiles du doigt : au singulier, on dirait « cette étoile ». C\'est donc « ces ».'),
    CS('h5-esp-104', 1, T, 'Avant le décollage, l\'astronaute dit au revoir à', 'ses', 'parents et à ses amis.', 'On peut dire « son père » : ce sont les parents de l\'astronaute, les siens. On écrit « ses ».'),
    CS('h5-esp-105', 1, T, '', 'Ces', 'cratères-là ont été creusés par des météorites tombées sur la Lune.', 'On montre des cratères précis, ceux-là. Au singulier, on dirait « ce cratère-là » : c\'est « ces ».'),
    CS('h5-esp-106', 1, T, 'Regarde ce point rouge dans le ciel :', 'c\'est', 'la planète Mars.', 'On peut dire « cela est la planète Mars » : on présente quelque chose, c\'est donc « c\'est ».'),
    CS('h5-esp-107', 1, T, '', 'C\'est', 'en 1969 qu\'on a marché sur la Lune.', 'On peut dire « cela est en 1969 que… » : la phrase présente une date. On écrit « c\'est ».'),
    CS('h5-esp-108', 1, T, 'La fusée', 's\'est', 'élevée dans un nuage de fumée blanche.', 'Avec « je », on dirait « je me suis élevé » : c\'est le verbe « s\'élever », donc « s\'est ».'),
    CS('h5-esp-109', 1, T, 'Après la pluie, le ciel', 's\'est', 'dégagé et les étoiles sont apparues.', 'C\'est le verbe « se dégager » : on dirait « je me suis dégagé ». On écrit donc « s\'est ».'),
    CS('h5-esp-110', 1, T, 'Sur', 'ces', 'photos-ci, on voit la Terre depuis la station spatiale.', 'On montre des photos précises, celles-ci. Au singulier, on dirait « cette photo-ci » : c\'est « ces ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-esp-201', 2, T, 'Vénus brille fort le soir :', 'c\'est', 'souvent le premier astre qu\'on aperçoit.', 'On peut dire « cela est souvent le premier astre » : on présente Vénus, donc « c\'est ».'),
    CE('h5-esp-202', 2, T, '', 'C\'est', 'dans une capsule que les astronautes reviennent sur Terre.', 'On peut dire « cela est dans une capsule que… » : ça marche, on écrit donc « c\'est ».'),
    CE('h5-esp-203', 2, T, 'Mon rêve,', 'c\'est', 'de voir un jour la Terre depuis l\'espace.', 'On peut dire « mon rêve, cela est de voir la Terre » : on présente le rêve, donc « c\'est ».'),
    CE('h5-esp-204', 2, T, 'L\'astronaute', 's\'est', 'glissé dans son sac de couchage accroché au mur.', 'Avec « je », on dirait « je me suis glissé » : c\'est le verbe « se glisser », donc « s\'est ».'),
    CE('h5-esp-205', 2, T, 'La petite sonde européenne', 's\'est', 'posée en douceur sur le sol rouge de Mars.', 'C\'est le verbe « se poser » : on dirait « je me suis posé ». On écrit donc « s\'est ».'),
    CE('h5-esp-206', 2, T, 'Bercé par le silence de la nuit, mon petit frère', 's\'est', 'endormi sous les étoiles.', 'Avec « je », on dirait « je me suis endormi » : c\'est le verbe « s\'endormir », donc « s\'est ».'),
    CE('h5-esp-207', 2, T, 'Ma sœur', 'sait', 'reconnaître les constellations de l\'hiver.', 'On peut dire « ma sœur savait reconnaître » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-esp-208', 2, T, 'Personne ne', 'sait', 'encore s\'il existe de la vie ailleurs dans l\'univers.', 'On peut dire « personne ne savait encore » : c\'est le verbe savoir, on écrit « sait ».'),
    CE('h5-esp-209', 2, T, 'L\'astronome souffle sur', 'ses', 'doigts glacés avant de régler le télescope.', 'On peut dire « son doigt » : ce sont les doigts de l\'astronome, les siens. On écrit « ses ».'),
    CE('h5-esp-210', 2, T, 'Depuis la station, la spationaute appelle', 'ses', 'enfants et son mari chaque dimanche.', 'Au singulier, on dirait « son enfant » : les enfants sont à elle. Devant ce nom pluriel, c\'est « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-esp-301', 3, T, 'Tu distingues, juste au-dessus de l\'horizon,', 'ces', 'points lumineux qui avancent sans clignoter ? Ce sont des satellites.', 'Le nom vient après une longue précision, mais on montre les points : au singulier, « ce point lumineux ». C\'est « ces ».'),
    CS('h5-esp-302', 3, T, 'Fier de son travail, Arthur présente sa maquette de fusée à', 'ses', 'camarades émerveillés.', 'On peut dire « son camarade », comme « sa maquette » : ce sont les camarades d\'Arthur, les siens. On écrit « ses ».'),
    CS('h5-esp-303', 3, T, 'Le Soleil, que l\'on croit unique, n\'a rien d\'exceptionnel :', 'c\'est', 'une étoile parmi des milliards d\'autres.', 'On peut dire « cela est une étoile parmi d\'autres » : on présente le Soleil, c\'est donc « c\'est ».'),
    CS('h5-esp-304', 3, T, 'À l\'approche du Soleil, la glace de la comète', 's\'est', 'transformée en un immense panache de gaz.', 'Le sujet est « la glace », et le verbe est « se transformer » : on dirait « je me suis transformé ». C\'est « s\'est ».'),
    CS('h5-esp-305', 3, T, 'C\'est dans', 'ces', 'sachets hermétiques que les astronautes conservent leurs repas.', '« C\'est » ouvre la phrase, mais ici on montre des sachets : au singulier, « ce sachet hermétique ». On écrit « ces ».'),
    CE('h5-esp-306', 3, T, 'Quand la Lune masque entièrement le disque du Soleil en plein jour,', 'c\'est', 'une éclipse totale.', 'On peut dire « cela est une éclipse totale » : on présente ce qui se passe, donc « c\'est ».'),
    CE('h5-esp-307', 3, T, 'Après des heures de manœuvres délicates, la capsule', 's\'est', 'amarrée à la station spatiale.', 'C\'est le verbe « s\'amarrer » : on dirait « je me suis amarré ». On écrit donc « s\'est ».'),
    CE('h5-esp-308', 3, T, 'Mon grand-père, ancien marin,', 'sait', 'retrouver l\'étoile Polaire sans boussole ni carte.', '« Ancien marin » s\'intercale. On peut dire « mon grand-père savait retrouver » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-esp-309', 3, T, 'En apesanteur, l\'astronaute ne parvient pas à discipliner', 'ses', 'cheveux, qui flottent en tous sens.', 'On peut dire « son cheveu » : ce sont les cheveux de l\'astronaute, les siens. On écrit « ses ».'),
    CE('h5-esp-310', 3, T, '', 'C\'est', 'en mesurant de minuscules baisses de lumière des étoiles qu\'on détecte certaines planètes lointaines.', 'On peut dire « cela est en mesurant… que » : la phrase met en relief une méthode, donc « c\'est ».'),

    // Palier 4 : pièges
    CE('h5-esp-401', 4, T, 'C\'est une grande joie : la petite fusée du club', 's\'est', 'envolée très haut.', 'Le premier « c\'est » veut dire « cela est ». Le second vient de « s\'envoler » (je me suis envolé) : « s\'est ».'),
    CS('h5-esp-402', 4, T, 'Ses jumelles autour du cou, Nina observe', 'ces', 'étoiles-là toute la nuit.', '« Ses jumelles » sont à Nina. Mais on montre les étoiles-là : au singulier, « cette étoile-là ». C\'est « ces ».'),
    CE('h5-esp-403', 4, T, 'Elle', 'sait', 'que c\'est surtout la Lune qui provoque les marées.', 'On peut dire « elle savait que… » : c\'est le verbe savoir, donc « sait ». Plus loin, « c\'est » veut dire « cela est ».'),
    CS('h5-esp-404', 4, T, 'Ces images de la Lune ont tellement plu à Maxime qu\'il les montre à', 'ses', 'grands-parents.', 'Le premier « ces » montre les images. Ici, on dirait « son grand-père » : ce sont ceux de Maxime, donc « ses ».'),
    CE('h5-esp-405', 4, T, '', 'C\'est', 'en regardant ses photos de Saturne que Paul a voulu devenir astronome.', 'On peut dire « cela est en regardant… » : c\'est « c\'est ». Plus loin, « ses photos » sont celles de Paul.'),
    CS('h5-esp-406', 4, T, 'La comète, après des siècles passés loin du Soleil,', 's\'est', 'enfin rapprochée de nous.', 'Le verbe est loin de « la comète » : c\'est « se rapprocher » (je me suis rapproché). On écrit « s\'est ».'),
    CS('h5-esp-407', 4, T, 'Ce qui fascine Léo quand il s\'imagine dans l\'espace,', 'c\'est', 'le silence absolu qui y règne.', '« S\'imagine » vient de « s\'imaginer ». Ici, on peut dire « cela est le silence » : on met en relief, donc « c\'est ».'),
    CE('h5-esp-408', 4, T, 'Mon amie, qui adore les planètes depuis toute petite,', 'sait', 'le nom des deux lunes de Mars.', 'Le verbe est loin de « mon amie » : on peut dire « mon amie savait le nom ». C\'est le verbe savoir : « sait ».'),
    CS('h5-esp-409', 4, T, 'Le brouillard s\'est levé : regarde', 'ces', 'milliers d\'étoiles au-dessus du lac !', '« S\'est levé » vient de « se lever ». Ensuite, on montre les étoiles du doigt : « cette étoile », donc « ces ».'),
    CE('h5-esp-410', 4, T, 'Ces astronautes sont contents : leur mission', 's\'est', 'terminée en beauté.', '« Ces » montre les astronautes. Ici, c\'est le verbe « se terminer » : on dirait « je me suis terminé ». C\'est « s\'est ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-esp-101', 1, T, 'En automne, le Soleil se couche chaque jour un peu', 'plus tôt', '.', 'On peut dire « un peu plus tard » : la phrase parle du moment, donc « plus tôt » en deux mots.'),
    PT('h6-esp-102', 1, T, 'Le jour du lancement, l\'équipage se lève trois heures', 'plus tôt', 'que d\'habitude.', 'On peut dire « trois heures plus tard » : il s\'agit de l\'heure du réveil, donc « plus tôt ».'),
    PT('h6-esp-103', 1, T, 'Le lancement de la fusée a eu lieu une heure', 'plus tôt', 'que prévu.', 'On peut dire « une heure plus tard que prévu » : on parle du temps, donc « plus tôt » en deux mots.'),
    PT('h6-esp-104', 1, T, 'En hiver, la nuit tombe', 'plus tôt', ', alors on voit les étoiles dès dix-huit heures.', 'On peut dire « la nuit tombe plus tard » : c\'est le moment qui change, donc « plus tôt ».'),
    PT('h6-esp-105', 1, T, 'Nous sommes arrivés à l\'observatoire vingt minutes', 'plus tôt', 'pour bien nous installer.', 'On peut dire « vingt minutes plus tard » : la phrase parle de l\'heure d\'arrivée, donc « plus tôt ».'),
    PT('h6-esp-106', 1, T, 'Pour observer les étoiles, choisis', 'plutôt', 'une nuit sans Lune.', 'Ici, cela veut dire « de préférence » : on ne peut pas dire « choisis plus tard une nuit ». En un mot !'),
    PT('h6-esp-107', 1, T, 'Ce soir, le ciel est', 'plutôt', 'clair : on verra bien Jupiter.', 'Cela veut dire « assez clair » : « le ciel est plus tard clair » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-esp-108', 1, T, 'Lina ne dort pas : elle préfère', 'plutôt', 'compter les étoiles filantes.', 'Cela veut dire « de préférence » : « elle préfère plus tard compter » ne veut rien dire. C\'est « plutôt ».'),
    PT('h6-esp-109', 1, T, 'Cette petite planète est', 'plutôt', 'froide, car elle est loin du Soleil.', 'Cela veut dire « assez froide » : on ne peut pas dire « plus tard froide ». On écrit « plutôt ».'),
    PT('h6-esp-110', 1, T, 'Le télescope de l\'école est', 'plutôt', 'lourd à transporter.', 'Cela veut dire « assez lourd » : « plus tard lourd » n\'a pas de sens. On écrit « plutôt » en un mot.'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-esp-201', 2, T, '', 'Quand', 'la fusée décolle, le sol tremble autour du pas de tir.', 'On peut dire « lorsque la fusée décolle » : on parle du moment, donc « quand ».'),
    QQ('h6-esp-202', 2, T, 'Les étoiles apparaissent', 'quand', 'le ciel devient bien noir.', 'On peut dire « lorsque le ciel devient noir » : c\'est le moment où elles apparaissent. On écrit « quand ».'),
    QQ('h6-esp-203', 2, T, 'Sais-tu', 'quand', 'la prochaine éclipse de Lune aura lieu ?', 'La question porte sur le moment : « à quel moment ? ». Dans une question aussi, on écrit « quand ».'),
    QQ('h6-esp-204', 2, T, 'On voit mieux la Voie lactée', 'quand', 'on s\'éloigne des lumières de la ville.', 'On peut dire « lorsqu\'on s\'éloigne des lumières » : ça marche, c\'est donc « quand ».'),
    QQ('h6-esp-205', 2, T, '', 'Quand', 'les astronautes reviendront-ils sur la Lune ?', 'On demande « à quel moment ? » : c\'est une question sur le temps, donc « quand ».'),
    QQ('h6-esp-206', 2, T, '', 'Quant', 'à Saturne, elle est entourée d\'anneaux magnifiques.', 'Le mot est suivi de « à » : on veut dire « pour ce qui est de Saturne ». On écrit « quant » avec un t.'),
    QQ('h6-esp-207', 2, T, 'Mes parents,', 'quant', 'à eux, préfèrent regarder la Lune aux jumelles.', '« Lorsque à eux » ne veut rien dire. Le mot est suivi de « à » : « pour ce qui est d\'eux ». C\'est « quant ».'),
    QQ('h6-esp-208', 2, T, 'Le pilote vérifie les moteurs, et', 'quant', 'aux autres astronautes, ils préparent les expériences.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des autres astronautes ». On écrit « quant ».'),
    QQ('h6-esp-209', 2, T, 'Ce film sur les astronautes est génial :', 'qu\'en', 'penses-tu ?', '« Qu\'en penses-tu ? » veut dire « que penses-tu de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-esp-210', 2, T, 'La comète de Halley ne reviendra', 'qu\'en', '2061 près du Soleil.', 'On peut dire « elle ne reviendra que en 2061 » : c\'est « que » + « en », donc « qu\'en ».'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-esp-301', 3, T, 'Si l\'équipe avait repéré la panne ne serait-ce qu\'une heure', 'plus tôt', ', le lancement n\'aurait pas été reporté.', 'On peut dire « une heure plus tard » : la phrase parle du moment, donc « plus tôt » en deux mots.'),
    PT('h6-esp-302', 3, T, '', 'Plutôt', 'que de rester devant un écran, Emma passe ses soirées à observer le ciel.', '« Plutôt que » veut dire « au lieu de » : « plus tard que de rester » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-esp-303', 3, T, 'Vue au télescope, la planète Mars paraît', 'plutôt', 'orangée, à cause des poussières riches en fer qui couvrent son sol.', 'Cela veut dire « assez orangée » : « paraît plus tard orangée » ne veut rien dire. On écrit « plutôt ».'),
    PT('h6-esp-304', 3, T, 'Pour voir la comète avant l\'aube, il faudra se lever le', 'plus tôt', 'possible.', 'Le contraire est « le plus tard possible » : on parle de l\'heure du réveil, donc « plus tôt » en deux mots.'),
    PT('h6-esp-305', 3, T, 'Le ciel, d\'habitude voilé par les lumières de la ville, est', 'plutôt', 'dégagé ce soir.', 'Le sujet est loin, mais cela veut dire « assez dégagé » : « plus tard dégagé » n\'a pas de sens. C\'est « plutôt ».'),
    QQ('h6-esp-306', 3, T, 'Les ingénieurs retiennent leur souffle', 'quand', ', après des mois de voyage, la sonde touche enfin le sol martien.', 'Un groupe de mots s\'intercale, mais on peut dire « lorsque la sonde touche le sol » : c\'est « quand ».'),
    QQ('h6-esp-307', 3, T, 'Les savants connaissent bien l\'âge du Soleil ;', 'quant', 'à son avenir lointain, il fait encore l\'objet de recherches.', 'Le mot est suivi de « à » : on veut dire « pour ce qui est de son avenir ». On écrit « quant ».'),
    QQ('h6-esp-308', 3, T, 'Personne ne sait encore exactement', 'quand', 'la prochaine supernova illuminera notre ciel.', 'C\'est une question indirecte : on peut dire « à quel moment la supernova illuminera le ciel ». On écrit « quand ».'),
    QQ('h6-esp-309', 3, T, 'La station spatiale ne se voit à l\'œil nu', 'qu\'en', 'début ou en fin de nuit, quand elle reflète la lumière du Soleil.', 'On peut dire « elle ne se voit que en début de nuit » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-esp-310', 3, T, 'Les astronomes ont observé la nouvelle comète :', 'qu\'en', 'disent-ils dans leur dernier article ?', 'Le sujet est inversé. On peut dire « que disent-ils de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),

    // Palier 4 : pièges
    QQ('h6-esp-401', 4, T, 'Je sais quand la fusée décolle, mais', 'quant', 'à l\'heure du retour, mystère !', 'Le premier « quand » parle du moment. Le second est suivi de « à » : « pour ce qui est de l\'heure ». C\'est « quant ».'),
    PT('h6-esp-402', 4, T, 'Je préfère partir', 'plus tôt', 'pour avoir une bonne place à l\'observatoire.', 'Attention à « je préfère » ! On peut dire « partir plus tard » : on parle de l\'heure, donc « plus tôt ».'),
    PT('h6-esp-403', 4, T, 'Plus tard, je serai astronaute, ou', 'plutôt', 'astronome !', '« Plus tard » parle du temps. Ici, « ou plutôt » veut dire « ou mieux » : on change d\'avis. C\'est « plutôt ».'),
    QQ('h6-esp-404', 4, T, 'L\'astronaute ne sort de la station', 'qu\'en', 'portant sa combinaison spatiale.', 'On peut dire « il ne sort que en portant sa combinaison » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-esp-405', 4, T, '', 'Quand', ', selon toi, verra-t-on des humains marcher sur Mars ?', 'La question demande « à quel moment ? », même si « selon toi » coupe la phrase. On écrit « quand ».'),
    PT('h6-esp-406', 4, T, 'Il fait plutôt froid ce soir, mais l\'observation commence une heure', 'plus tôt', 'que d\'habitude.', '« Plutôt froid » veut dire « assez froid ». Mais on peut dire « une heure plus tard » : ici, c\'est « plus tôt ».'),
    QQ('h6-esp-407', 4, T, 'Hubble tourne autour de la Terre, alors que James-Webb,', 'quant', 'à lui, se trouve bien plus loin.', 'Le mot est loin du début, mais il est suivi de « à » : « pour ce qui est de lui ». On écrit « quant ».'),
    PT('h6-esp-408', 4, T, 'Ce soir, les étoiles, qu\'on voit pourtant si mal en ville, brillent', 'plutôt', 'bien.', 'Cela veut dire « assez bien » : « brillent plus tard bien » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-esp-409', 4, T, 'Tu veux voir la Lune se lever ? Viens', 'plus tôt', ', pas plus tard !', 'La phrase oppose le mot à « plus tard » : c\'est son contraire, on parle du moment. On écrit « plus tôt ».'),
    QQ('h6-esp-410', 4, T, 'Qu\'en dis-tu : on regarde les étoiles', 'quand', 'la pluie s\'arrête ?', '« Qu\'en dis-tu » veut dire « que dis-tu de cela ». Ici, on peut dire « lorsque la pluie s\'arrête » : « quand ».')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-esp-101', 1, T, 'Le Soleil se lève', 'tous', 'les matins à l\'est.', 'Le nom « matins » est masculin pluriel, avec « les » devant : on écrit « tous les matins ».'),
    TT('h7-esp-102', 1, T, 'Les astronautes font du sport', 'tous', 'les jours dans la station.', 'Devant « les jours », un nom masculin pluriel, on écrit « tous » avec un s.'),
    TT('h7-esp-103', 1, T, '', 'Tous', 'les garçons du club ont visité le planétarium.', '« Les garçons » est un nom masculin pluriel, avec « les » devant : on écrit « tous les garçons ».'),
    TT('h7-esp-104', 1, T, 'Nous avons observé la Lune pendant', 'tout', 'le week-end.', 'Devant « le week-end », un nom masculin singulier, on écrit « tout » sans s.'),
    TT('h7-esp-105', 1, T, 'Le télescope a photographié', 'tout', 'le ciel de l\'hémisphère nord.', '« Le ciel » est masculin singulier : on écrit « tout le ciel », sans s et sans e.'),
    TT('h7-esp-106', 1, T, '', 'Tout', 'le système solaire tient sur la grande affiche de ma chambre.', '« Le système solaire » est masculin singulier, avec « le » devant : on écrit « tout ».'),
    TT('h7-esp-107', 1, T, 'Les étoiles ont brillé', 'toute', 'la nuit au-dessus du camp.', '« La nuit » est un nom féminin singulier : on écrit « toute la nuit », avec un e.'),
    TT('h7-esp-108', 1, T, '', 'Toute', 'la famille regarde le décollage à la télévision.', '« La famille » est féminin singulier, avec « la » devant : on écrit « toute la famille ».'),
    TT('h7-esp-109', 1, T, 'Ma sœur connaît', 'toutes', 'les planètes du système solaire.', '« Les planètes » est un nom féminin pluriel : on écrit « toutes », avec un e et un s.'),
    TT('h7-esp-110', 1, T, 'J\'ai collé', 'toutes', 'les photos de la mission dans mon cahier.', '« Les photos » est féminin pluriel : on écrit « toutes les photos », avec -es.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-esp-201', 2, T, 'La spationaute raconte', 'qu\'elle', 'dort accrochée au mur de la station.', 'On peut dire « elle raconte qu\'il dort » : ça marche, c\'est donc « que » + « elle », « qu\'elle ».'),
    QE('h7-esp-202', 2, T, 'Ma mère pense', 'qu\'elle', 'verra la comète avant l\'aube.', 'On peut remplacer par « qu\'il verra la comète » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-esp-203', 2, T, 'La fusée est si puissante', 'qu\'elle', 'peut emporter un satellite très lourd.', 'On peut dire « si puissante qu\'il peut » : le test marche, c\'est « que » + « elle », « qu\'elle ».'),
    QE('h7-esp-204', 2, T, '', 'Quelle', 'est la planète la plus proche du Soleil ?', 'On ne peut pas dire « qu\'il est la planète ». Le mot va avec « planète », féminin singulier : « quelle ».'),
    QE('h7-esp-205', 2, T, '', 'Quelle', 'belle nuit pour observer les étoiles !', 'On s\'exclame sur « nuit », un nom féminin singulier : on écrit « quelle », avec -le.'),
    QE('h7-esp-206', 2, T, 'À', 'quelle', 'heure la station spatiale passera-t-elle au-dessus de nous ?', '« Heure » est un nom féminin singulier, et « qu\'il heure » n\'a pas de sens : on écrit « quelle ».'),
    QE('h7-esp-207', 2, T, '', 'Quel', 'est le nom de la plus grande lune de Saturne ?', 'Le mot interroge sur « le nom », masculin singulier : on écrit « quel », sans e.'),
    QE('h7-esp-208', 2, T, 'Sais-tu', 'quel', 'astronaute a marché le premier sur la Lune ?', 'On demande le nom d\'un homme, « le premier » : le mot est masculin singulier, donc « quel ».'),
    QE('h7-esp-209', 2, T, '', 'Quelles', 'planètes peut-on voir à l\'œil nu ce soir ?', '« Planètes » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-esp-210', 2, T, 'Devine', 'quelles', 'couleurs ont les étoiles les plus chaudes !', '« Couleurs » est féminin pluriel, et « qu\'il couleurs » ne veut rien dire : on écrit « quelles ».'),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-esp-301', 3, T, 'Les télescopes du club ? On les a', 'tous', 'rangés dans le grand placard.', 'Le mot remplace « les télescopes », un nom masculin pluriel placé plus tôt : on écrit « tous », avec un s.'),
    TT('h7-esp-302', 3, T, 'En quelques semaines, la comète a traversé', 'toute', 'l\'immense constellation du Lion.', '« L\' » cache le genre, mais on dit « une constellation » : c\'est féminin singulier. On écrit donc « toute ».'),
    TT('h7-esp-303', 3, T, 'Le petit robot a exploré', 'tout', 'l\'intérieur du cratère.', '« L\' » cache le genre, mais on dit « un intérieur » : c\'est masculin singulier. On écrit donc « tout », sans s ni e.'),
    TT('h7-esp-304', 3, T, 'Avant le décollage, les ingénieurs ont contrôlé', 'toutes', 'les soudures du réservoir une par une.', '« Les soudures » est un nom féminin pluriel : on écrit « toutes », avec -es.'),
    TT('h7-esp-305', 3, T, 'Les astronomes du monde entier se réunissent', 'tous', 'les trois ans.', '« Les trois ans » est masculin pluriel : on écrit « tous les trois ans », avec un s.'),
    QE('h7-esp-306', 3, T, 'Ce que la spationaute préfère, c\'est la vue', 'qu\'elle', 'a de la Terre depuis le hublot.', 'On peut dire « la vue qu\'il a de la Terre » : le test marche, c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-esp-307', 3, T, '', 'Quel', 'immense et silencieux spectacle que ce lever de Terre vu depuis la Lune !', 'Deux adjectifs s\'intercalent, mais on s\'exclame sur « spectacle », masculin singulier : on écrit « quel ».'),
    QE('h7-esp-308', 3, T, 'Les élèves se demandent', 'quelle', 'distance sépare la Terre de la Lune.', 'Question indirecte : « qu\'il distance » n\'a pas de sens. Le mot va avec « distance », féminin singulier : « quelle ».'),
    QE('h7-esp-309', 3, T, 'Je me demande', 'quelles', 'découvertes feront les prochaines missions.', '« Découvertes » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-esp-310', 3, T, 'Sophie observe la Lune chaque soir, car elle trouve fascinant', 'qu\'elle', 'change de forme.', 'Ici, « elle » désigne la Lune. On peut dire « elle trouve fascinant qu\'il change » : c\'est « qu\'elle ».'),

    // Palier 4 : pièges
    QE('h7-esp-401', 4, T, 'Quelle chance ! Ma cousine dit', 'qu\'elle', 'a vu une étoile filante.', '« Quelle chance » s\'exclame sur un nom. Ici, on peut dire « elle dit qu\'il a vu » : c\'est « qu\'elle ».'),
    TT('h7-esp-402', 4, T, 'Tout le monde applaudit quand', 'toutes', 'les lumières du planétarium s\'éteignent.', '« Tout le monde » est au singulier. Mais « les lumières » est féminin pluriel : on écrit « toutes ».'),
    TT('h7-esp-403', 4, T, '', 'Tous', 'ces petits cailloux viennent d\'une météorite.', 'Ici, il y a « ces » et non « les », mais « cailloux » est toujours masculin pluriel : « tous ».'),
    TT('h7-esp-404', 4, T, 'Pendant', 'toute', 'cette longue mission, l\'équipage a mené des expériences.', 'Le mot est devant « cette longue mission », féminin singulier : on écrit « toute ».'),
    TT('h7-esp-405', 4, T, 'Les astronautes ont nettoyé', 'tout', 'leur module avant le retour.', 'Attention : « les astronautes » est pluriel, mais le mot va avec « leur module », masculin singulier : « tout ».'),
    QE('h7-esp-406', 4, T, '', 'Quelle', 'est, d\'après toi, la plus belle des planètes ?', 'Le nom est loin : le mot interroge sur « la plus belle des planètes », féminin singulier. C\'est « quelle ».'),
    QE('h7-esp-407', 4, T, 'Vers', 'quelles', 'étoiles lointaines les futures fusées voyageront-elles ?', '« Étoiles » est un nom féminin pluriel, et « qu\'il étoiles » n\'a pas de sens : on écrit « quelles ».'),
    QE('h7-esp-408', 4, T, 'Léna est si curieuse qu\'elle veut savoir', 'quel', 'âge a l\'univers.', '« Qu\'elle veut » se remplace par « qu\'il veut ». Mais ici, le mot va avec « âge », masculin : « quel ».'),
    QE('h7-esp-409', 4, T, 'Quelle surprise pour Chloé : on lui annonce', 'qu\'elle', 'partira dans l\'espace !', '« Quelle surprise » va avec un nom. Ici, on peut dire « on annonce qu\'il partira » : c\'est « qu\'elle ».'),
    TT('h7-esp-410', 4, T, 'Le guide de l\'observatoire répond à', 'toutes', 'nos questions sur les trous noirs.', 'Ici, il y a « nos » et non « les », mais « questions » est féminin pluriel : on écrit « toutes ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-esp-101', 1, T, 'Il y a', 'peu', 'd\'étoiles visibles au-dessus de la ville.', 'On ne peut pas dire « il y a pouvait d\'étoiles ». Cela veut dire « pas beaucoup » : on écrit « peu ».'),
    PP('h8-esp-102', 1, T, 'Les astronautes boivent un', 'peu', 'd\'eau avant de sortir.', '« Un peu d\'eau » veut dire « pas beaucoup d\'eau » : « un pouvait d\'eau » n\'a pas de sens. C\'est « peu ».'),
    PP('h8-esp-103', 1, T, 'Ce petit télescope coûte', 'peu', 'mais montre bien la Lune.', 'Cela veut dire « ne coûte pas beaucoup » : « coûte pouvait » ne veut rien dire. On écrit « peu ».'),
    PP('h8-esp-104', 1, T, 'Attends un', 'peu', ': la station spatiale va passer.', '« Attends un peu » veut dire « attends un petit moment ». Ce n\'est pas le verbe pouvoir : c\'est « peu ».'),
    PP('h8-esp-105', 1, T, 'Par une nuit claire, on', 'peut', 'voir la planète Jupiter à l\'œil nu.', 'On peut dire « on pouvait voir Jupiter » : c\'est le verbe pouvoir avec « on », donc « peut ».'),
    PP('h8-esp-106', 1, T, 'Un astronaute', 'peut', 'grandir de quelques centimètres dans l\'espace.', 'On peut dire « un astronaute pouvait grandir » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-esp-107', 1, T, 'La fusée', 'peut', 'décoller dès que le vent se calme.', 'On peut dire « la fusée pouvait décoller » : c\'est le verbe pouvoir avec « elle », donc « peut ».'),
    PP('h8-esp-108', 1, T, 'Tu', 'peux', 'me prêter tes jumelles pour voir la Lune ?', 'On peut dire « tu pouvais me prêter » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-esp-109', 1, T, 'Je ne', 'peux', 'pas dormir : les étoiles filantes arrivent !', 'On peut dire « je ne pouvais pas dormir » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-esp-110', 1, T, 'Est-ce que je', 'peux', 'regarder dans le télescope à mon tour ?', 'On peut dire « est-ce que je pouvais » : c\'est le verbe pouvoir. Avec « je », c\'est « peux ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-esp-201', 2, T, 'Il', 'n\'y', 'a pas de vent sur la Lune, alors les traces de pas restent.', 'C\'est l\'expression « il y a » avec « ne… pas » : « il n\'y a pas de vent ». On écrit « n\'y ».'),
    NY('h8-esp-202', 2, T, 'Les astronautes adorent la station spatiale, mais ils', 'n\'y', 'restent que quelques mois.', 'On peut dire « ils ne restent là que quelques mois » : c\'est « ne » + « y » (là), donc « n\'y ».'),
    NY('h8-esp-203', 2, T, 'Mars est loin : aucun humain', 'n\'y', 'est encore allé.', 'On peut dire « aucun humain n\'est encore allé là » : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-esp-204', 2, T, 'Le planétarium est si beau que nous', 'n\'y', 'allons jamais sans notre appareil photo.', 'On peut dire « nous n\'allons jamais là sans… » : « y » veut dire « au planétarium ». C\'est « n\'y ».'),
    NY('h8-esp-205', 2, T, 'Sur Vénus, il fait si chaud qu\'aucun robot', 'n\'y', 'résiste longtemps.', 'On peut dire « aucun robot ne résiste là longtemps » : « y » veut dire « sur Vénus ». C\'est « n\'y ».'),
    NY('h8-esp-206', 2, T, 'Dans l\'espace, on n\'entend', 'ni', 'le vent ni la pluie.', 'On refuse deux choses à la suite : ni le vent, ni la pluie. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-esp-207', 2, T, 'La Lune n\'a', 'ni', 'océans ni forêts.', 'Deux choses sont refusées : pas d\'océans et pas de forêts. Le mot les relie, on écrit « ni ».'),
    NY('h8-esp-208', 2, T, 'Ce soir, Hugo ne veut', 'ni', 'dessert ni dessin animé : il veut voir la Lune !', 'Hugo refuse deux choses : le dessert et le dessin animé. Le mot les relie, c\'est « ni ».'),
    NY('h8-esp-209', 2, T, 'Je n\'ai', 'ni', 'télescope ni jumelles, mais je vois la Lune.', 'Deux choses manquent : le télescope et les jumelles. On ne peut pas dire « là » : on écrit « ni ».'),
    NY('h8-esp-210', 2, T, 'Les étoiles ne sont', 'ni', 'petites ni proches : elles sont immenses et très loin.', 'On refuse deux idées : petites et proches. Le mot les relie, on écrit « ni ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-esp-301', 3, T, 'Personne ne', 'peut', 'prévoir au mètre près la trajectoire de ce gros astéroïde.', '« Personne » est le sujet. On peut dire « personne ne pouvait prévoir » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-esp-302', 3, T, 'La capsule est si', 'peu', 'spacieuse que les trois astronautes y voyagent serrés.', '« Si peu spacieuse » veut dire « vraiment pas grande » : « si pouvait spacieuse » n\'a pas de sens. C\'est « peu ».'),
    PP('h8-esp-303', 3, T, 'Ce soir, tu ne', 'peux', 'observer Saturne qu\'après minuit, quand elle sera assez haute.', 'On peut dire « tu ne pouvais observer Saturne » : c\'est le verbe pouvoir. Avec « tu », c\'est « peux ».'),
    PP('h8-esp-304', 3, T, 'Les astronautes dorment', 'peu', 'et mal durant leurs premiers jours en apesanteur.', 'Cela veut dire « pas beaucoup » : « ils dorment pouvait » n\'a pas de sens. On écrit « peu ».'),
    PP('h8-esp-305', 3, T, 'Je ne', 'peux', 'm\'empêcher de rêver devant les photos de nébuleuses.', 'On peut dire « je ne pouvais m\'empêcher » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    NY('h8-esp-306', 3, T, 'Le télescope est rangé au grenier, mais je', 'n\'y', 'monte jamais seul.', 'On peut dire « je ne monte jamais là » : « y » veut dire « au grenier ». C\'est « ne » + « y », « n\'y ».'),
    NY('h8-esp-307', 3, T, 'Sans atmosphère, la Lune ne protège ses visiteurs', 'ni', 'du froid ni des rayons du Soleil.', 'On refuse deux protections : ni du froid, ni des rayons. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-esp-308', 3, T, 'Le sommet est si isolé que les astronomes', 'n\'y', 'montent qu\'une fois par semaine.', 'On peut dire « ils ne montent là qu\'une fois » : « y » veut dire « au sommet ». C\'est « n\'y ».'),
    NY('h8-esp-309', 3, T, '', 'Ni', 'les télescopes ni les sondes n\'ont encore trouvé de trace de vie sur Mars.', 'La phrase commence par le mot, mais on refuse deux choses : ni les télescopes, ni les sondes. C\'est « ni ».'),
    NY('h8-esp-310', 3, T, 'Mon carnet d\'astronomie est complet : il', 'n\'y', 'manque aucune planète.', 'On peut dire « il ne manque là aucune planète » : « y » veut dire « dans le carnet ». C\'est « n\'y ».'),

    // Palier 4 : pièges
    PP('h8-esp-401', 4, T, 'Nous verrons', 'peut', '-être une étoile filante ce soir.', '« Peut-être » s\'écrit avec un t : on pourrait dire « cela pouvait être ». C\'est le verbe pouvoir.'),
    PP('h8-esp-402', 4, T, 'On peut observer Vénus même quand il reste un', 'peu', 'de lumière dans le ciel.', '« On peut » vient de pouvoir. Mais ici, « un peu de lumière » veut dire « pas beaucoup » : « peu ».'),
    PP('h8-esp-403', 4, T, 'Toi qui connais si bien les constellations,', 'peux', '-tu me montrer Cassiopée ?', 'On peut dire « pouvais-tu me montrer » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-esp-404', 4, T, 'Cette fusée, qui mesure plus de cinquante mètres de haut,', 'peut', 'emporter des tonnes de matériel.', 'Le verbe est loin de « cette fusée » : on peut dire « cette fusée pouvait emporter ». C\'est « peut ».'),
    PP('h8-esp-405', 4, T, '', 'Peu', 'à peu, les étoiles apparaissent dans le ciel du soir.', '« Peu à peu » veut dire « petit à petit » : ce n\'est pas le verbe pouvoir. On écrit « peu ».'),
    NY('h8-esp-406', 4, T, 'Il n\'y a', 'ni', 'air ni eau liquide sur la Lune.', '« Il n\'y a » contient « n\'y ». Ensuite, on refuse deux choses, l\'air et l\'eau : c\'est « ni ».'),
    NY('h8-esp-407', 4, T, 'Le musée de l\'espace ? Ni Paul ni Léa', 'n\'y', 'sont encore allés.', '« Ni Paul ni Léa » refuse deux personnes. Ici, on peut dire « ne sont pas allés là » : c\'est « n\'y ».'),
    NY('h8-esp-408', 4, T, 'Sur Jupiter, une énorme planète faite surtout de gaz, il', 'n\'y', 'a pas de sol solide.', 'Le mot est loin de « Jupiter », mais c\'est l\'expression « il y a » avec « ne… pas » : « n\'y ».'),
    NY('h8-esp-409', 4, T, 'Ce n\'est', 'ni', 'une étoile ni une planète : cette tache floue est une galaxie.', 'Le « n\' » est déjà là, dans « ce n\'est ». Ensuite, on refuse deux choses, l\'étoile et la planète : c\'est « ni ».'),
    NY('h8-esp-410', 4, T, 'Grand-père a une cabane sur la colline : on', 'n\'y', 'voit que des étoiles la nuit.', 'On peut dire « on ne voit là que des étoiles » : « y » veut dire « à la cabane ». C\'est « n\'y ».')
  ]);
})();
