/** Thème inventions : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'inventions';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-inv-101', 1, T, 'L\'inventrice range', 'ses', 'outils et sa blouse dans son casier.', 'On dirait « son outil », comme « sa blouse » : les outils sont à l\'inventrice, ce sont les siens. On écrit « ses ».'),
    CS('h5-inv-102', 1, T, 'Regarde', 'ces', 'engrenages-ci : ils font tourner les aiguilles de l\'horloge.', 'On montre les engrenages du doigt, ceux-ci. Au singulier, on dirait « cet engrenage-ci » : c\'est donc « ces ».'),
    CS('h5-inv-103', 1, T, 'Le robot lève', 'ses', 'deux bras et tourne sa tête vers nous.', 'On dirait « son bras », comme « sa tête » : les bras sont au robot, ce sont les siens. On écrit « ses ».'),
    CS('h5-inv-104', 1, T, '', 'Ces', 'ampoules-là s\'allument dès qu\'on frappe dans les mains.', 'On montre des ampoules précises, celles-là. Au singulier, on dirait « cette ampoule-là » : c\'est « ces ».'),
    CS('h5-inv-105', 1, T, 'Au musée, on admire', 'ces', 'machines-là, construites il y a deux siècles.', 'On montre les machines du doigt, celles-là. Au singulier, on dirait « cette machine-là » : on écrit « ces ».'),
    CS('h5-inv-106', 1, T, 'Ce petit robot ramasse les papiers :', 'c\'est', 'le projet de notre classe.', 'On peut dire « cela est le projet de notre classe » : on présente le robot, c\'est donc « c\'est ».'),
    CS('h5-inv-107', 1, T, '', 'C\'est', 'Gutenberg qui a mis au point l\'imprimerie à caractères mobiles en Europe.', 'On peut dire « cela est Gutenberg qui… » : la phrase présente un inventeur. On écrit « c\'est ».'),
    CS('h5-inv-108', 1, T, 'La machine', 's\'est', 'arrêtée à la fin du programme.', 'Avec « je », on dirait « je me suis arrêté » : c\'est le verbe « s\'arrêter », donc « s\'est ».'),
    CS('h5-inv-109', 1, T, 'Le robot', 's\'est', 'tourné vers la porte du laboratoire.', 'C\'est le verbe « se tourner » : avec « je », on dirait « je me suis tourné ». On écrit donc « s\'est ».'),
    CS('h5-inv-110', 1, T, 'Mon oncle range', 'ses', 'tournevis et sa perceuse après le travail.', 'On dirait « son tournevis », comme « sa perceuse » : ce sont les outils de mon oncle, les siens. C\'est « ses ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-inv-201', 2, T, 'Ce bras articulé peint les voitures :', 'c\'est', 'un robot de l\'usine.', 'On peut dire « cela est un robot de l\'usine » : on présente le bras articulé, donc « c\'est ».'),
    CE('h5-inv-202', 2, T, '', 'C\'est', 'Thomas Edison qui a ouvert un célèbre laboratoire à Menlo Park.', 'On peut dire « cela est Thomas Edison qui… » : la phrase présente une personne. On écrit « c\'est ».'),
    CE('h5-inv-203', 2, T, 'Le plus beau moment de la fête de la science,', 'c\'est', 'le lancement des fusées à eau.', 'On peut dire « le plus beau moment, cela est le lancement » : on présente ce moment, donc « c\'est ».'),
    CE('h5-inv-204', 2, T, 'La chercheuse', 's\'est', 'penchée sur son microscope pendant une heure.', 'Avec « je », on dirait « je me suis penché » : c\'est le verbe « se pencher », donc « s\'est ».'),
    CE('h5-inv-205', 2, T, 'Le drone', 's\'est', 'posé doucement sur le toit de l\'atelier.', 'C\'est le verbe « se poser » : avec « je », on dirait « je me suis posé ». On écrit donc « s\'est ».'),
    CE('h5-inv-206', 2, T, 'Mon cousin', 's\'est', 'inscrit au club de robotique du collège.', 'Avec « je », on dirait « je me suis inscrit » : c\'est le verbe « s\'inscrire », donc « s\'est ».'),
    CE('h5-inv-207', 2, T, 'Lina', 'sait', 'programmer un petit robot qui suit une ligne noire.', 'On peut dire « Lina savait programmer » : c\'est le verbe savoir, on écrit donc « sait ».'),
    CE('h5-inv-208', 2, T, 'Tout le monde', 'sait', 'que Louis Braille a inventé une écriture en relief.', 'On peut dire « tout le monde savait que… » : c\'est le verbe savoir, on écrit « sait ».'),
    CE('h5-inv-209', 2, T, 'L\'horloger nettoie', 'ses', 'pinces et sa loupe avec soin.', 'On dirait « sa pince », comme « sa loupe » : les pinces sont à l\'horloger, les siennes. Devant ce nom pluriel, c\'est « ses ».'),
    CE('h5-inv-210', 2, T, 'Marie Curie notait', 'ses', 'mesures dans son carnet de laboratoire.', 'On dirait « sa mesure », comme « son carnet » : ce sont les mesures de Marie Curie, les siennes. On écrit « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est / sait / ses
    CS('h5-inv-301', 3, T, 'Tu vois', 'ces', 'boutons-ci ? Ils allument chacun une ampoule différente.', 'On montre les boutons du doigt, ceux-ci. Au singulier, on dirait « ce bouton-ci » : c\'est donc « ces ».'),
    CS('h5-inv-302', 3, T, 'Louis Pasteur travaillait avec', 'ses', 'élèves dans son laboratoire.', 'On dirait « son élève », comme « son laboratoire » : ce sont les élèves de Pasteur, les siens. On écrit « ses ».'),
    CS('h5-inv-303', 3, T, 'Cette lampe n\'a pas besoin de piles :', 'c\'est', 'une lampe à dynamo.', 'On peut dire « cela est une lampe à dynamo » : on présente la lampe, c\'est donc « c\'est ».'),
    CS('h5-inv-304', 3, T, 'Le vieux moteur', 's\'est', 'remis à tourner après la réparation.', 'C\'est le verbe « se remettre » : avec « je », on dirait « je me suis remis ». On écrit donc « s\'est ».'),
    CS('h5-inv-305', 3, T, 'Pour la fête de la science, la classe a fabriqué', 'ces', 'maquettes que tu vois là.', 'On montre les maquettes, celles que tu vois là. Au singulier, on dirait « cette maquette » : c\'est « ces ».'),
    CE('h5-inv-306', 3, T, 'Quand l\'ampoule clignote,', 'c\'est', 'que la pile est presque vide.', 'On peut dire « cela est que la pile est presque vide » : la phrase explique ce qui se passe, donc « c\'est ».'),
    CE('h5-inv-307', 3, T, 'L\'imprimante 3D', 's\'est', 'mise en route dès qu\'on a appuyé sur le bouton.', 'Avec « je », on dirait « je me suis mis en route » : c\'est le verbe « se mettre », donc « s\'est ».'),
    CE('h5-inv-308', 3, T, 'Mon grand-père', 'sait', 'réparer les vieilles radios à lampes.', 'On peut dire « mon grand-père savait réparer » : c\'est le verbe savoir, on écrit donc « sait ».'),
    CE('h5-inv-309', 3, T, 'La jeune inventrice range', 'ses', 'croquis et son crayon dans un cahier.', 'On dirait « son croquis », comme « son crayon » : les croquis sont à elle, ce sont les siens. On écrit « ses ».'),
    CE('h5-inv-310', 3, T, 'L\'atelier', 's\'est', 'rempli de visiteurs curieux pendant la fête de la science.', 'C\'est le verbe « se remplir » : avec « je », on dirait « je me suis rempli ». On écrit donc « s\'est ».'),

    // Palier 4 : pièges
    CE('h5-inv-401', 4, T, 'C\'est la fête : notre robot', 's\'est', 'qualifié pour la finale régionale.', 'Le premier « c\'est » veut dire « cela est ». Ici, c\'est le verbe « se qualifier » (je me suis qualifié) : « s\'est ».'),
    CS('h5-inv-402', 4, T, 'Ses lunettes sur le nez, l\'ingénieur vérifie', 'ces', 'circuits-là un par un.', '« Ses lunettes » sont à l\'ingénieur. Mais on montre les circuits-là : au singulier, « ce circuit-là ». C\'est « ces ».'),
    CE('h5-inv-403', 4, T, 'Il', 'sait', 'que c\'est Edison qui a mis au point le phonographe.', 'On peut dire « il savait que… » : c\'est le verbe savoir, donc « sait ». Plus loin, « c\'est » veut dire « cela est ».'),
    CS('h5-inv-404', 4, T, 'Ces ampoules sont les premières que Yanis a fabriquées de', 'ses', 'propres mains.', 'Le premier « ces » montre les ampoules. Mais on dirait « de sa propre main » : ce sont les mains de Yanis, donc « ses ».'),
    CE('h5-inv-405', 4, T, 'Le robot que mes cousins ont monté avec leur professeur', 's\'est', 'allumé du premier coup.', 'Le verbe est loin du « robot » : c\'est « s\'allumer » (je me suis allumé). On écrit donc « s\'est ».'),
    CS('h5-inv-406', 4, T, 'La fusée à eau, après un long moment de pompage,', 's\'est', 'enfin envolée au-dessus de la cour.', 'Le verbe est loin de « la fusée » : c\'est « s\'envoler » (je me suis envolé). On écrit « s\'est ».'),
    CS('h5-inv-407', 4, T, 'Cet engin ressemble à un jouet, mais', 'c\'est', 'un vrai robot d\'exploration.', 'On peut dire « mais cela est un vrai robot » : on présente l\'engin, c\'est donc « c\'est ».'),
    CE('h5-inv-408', 4, T, 'Ma voisine, qui démonte des réveils depuis l\'âge de huit ans,', 'sait', 'tout réparer.', 'Le verbe est loin de « ma voisine » : on peut dire « ma voisine savait tout réparer ». C\'est le verbe savoir : « sait ».'),
    CS('h5-inv-409', 4, T, 'Le prototype s\'est allumé : regarde', 'ces', 'voyants-là qui clignotent !', '« S\'est allumé » vient de « s\'allumer ». Ensuite, on montre les voyants-là : « ce voyant-là ». C\'est « ces ».'),
    CE('h5-inv-410', 4, T, 'Elle range ses outils, car', 'c\'est', 'l\'heure de fermer l\'atelier.', '« Ses outils » sont à elle. Ensuite, on peut dire « car cela est l\'heure » : on écrit donc « c\'est ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-inv-101', 1, T, 'L\'inventeur s\'est levé', 'plus tôt', 'que d\'habitude pour finir son prototype.', 'On peut dire « levé plus tard que d\'habitude » : on parle de l\'heure. On écrit « plus tôt » en deux mots.'),
    PT('h6-inv-102', 1, T, 'Le laboratoire ouvre une heure', 'plus tôt', 'le jour de la fête de la science.', 'On peut dire « une heure plus tard » : on parle du temps. C\'est donc « plus tôt » en deux mots.'),
    PT('h6-inv-103', 1, T, 'Les premières horloges sont apparues bien', 'plus tôt', 'que les premiers téléphones.', 'On peut dire « bien plus tard que » : on compare des dates. On écrit « plus tôt » en deux mots.'),
    PT('h6-inv-104', 1, T, 'Nous avons fini le prototype deux jours', 'plus tôt', 'que prévu.', 'On peut dire « deux jours plus tard que prévu » : on parle du temps. C\'est « plus tôt » en deux mots.'),
    PT('h6-inv-105', 1, T, 'Mon réveil a sonné dix minutes', 'plus tôt', 'à cause d\'une erreur de réglage.', 'On peut dire « dix minutes plus tard » : on parle de l\'heure. On écrit donc « plus tôt » en deux mots.'),
    PT('h6-inv-106', 1, T, 'Ce robot est', 'plutôt', 'lent, mais il ne se trompe jamais.', '« Plutôt lent » veut dire « assez lent ». On ne peut pas dire « plus tard lent » : c\'est « plutôt » en un mot.'),
    PT('h6-inv-107', 1, T, 'Pour éclairer la maquette, prends', 'plutôt', 'cette ampoule que la grosse lampe.', 'On choisit une ampoule de préférence à la lampe. « Prends plus tard cette ampoule que… » ne va pas : « plutôt ».'),
    PT('h6-inv-108', 1, T, 'Ne jette pas ce vieux vélo : transforme-le', 'plutôt', 'en générateur d\'électricité !', 'Cela veut dire « transforme-le de préférence ». On ne parle pas de l\'heure : on écrit « plutôt » en un mot.'),
    PT('h6-inv-109', 1, T, 'Les premiers ordinateurs étaient', 'plutôt', 'énormes : ils remplissaient des salles entières.', '« Plutôt énormes » veut dire « assez énormes ». On ne peut pas dire « plus tard énorme » : c\'est « plutôt ».'),
    PT('h6-inv-110', 1, T, 'Ce prototype marche', 'plutôt', 'bien pour un premier essai.', '« Plutôt bien » veut dire « assez bien ». « Plus tard bien » n\'a pas de sens : on écrit « plutôt » en un mot.'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-inv-201', 2, T, '', 'Quand', 'on appuie sur ce bouton, le robot se met à danser.', 'On peut dire « lorsqu\'on appuie sur ce bouton » : on parle du moment. C\'est donc « quand ».'),
    QQ('h6-inv-202', 2, T, 'Les visiteurs applaudissent', 'quand', 'la fusée à eau décolle.', 'On peut dire « lorsque la fusée décolle » : on parle du moment. On écrit « quand ».'),
    QQ('h6-inv-203', 2, T, '', 'Quand', 'l\'ampoule s\'allume, la classe pousse un cri de joie.', 'On peut dire « lorsque l\'ampoule s\'allume » : c\'est le moment où la classe crie. On écrit « quand ».'),
    QQ('h6-inv-204', 2, T, 'Nous saurons bientôt', 'quand', 'le nouveau laboratoire ouvrira ses portes.', 'On se demande à quel moment le laboratoire ouvrira : c\'est une question de temps, donc « quand ».'),
    QQ('h6-inv-205', 2, T, '', 'Quant', 'aux prototypes ratés, l\'inventrice les garde pour apprendre.', 'Le mot est suivi de « aux » : il veut dire « pour ce qui est des prototypes ». On écrit « quant » avec un t.'),
    QQ('h6-inv-206', 2, T, 'J\'adore les robots ;', 'quant', 'à ma sœur, elle préfère les fusées.', 'Le mot est suivi de « à » : il veut dire « pour ce qui est de ma sœur ». C\'est « quant » avec un t.'),
    QQ('h6-inv-207', 2, T, 'Le moteur est réparé ;', 'quant', 'au câble, il faut encore le changer.', 'Le mot est suivi de « au » : il veut dire « pour ce qui est du câble ». On écrit donc « quant ».'),
    QQ('h6-inv-208', 2, T, 'Pour l\'instant, ce robot ne parle', 'qu\'en', 'anglais.', 'C\'est « ne… que » suivi de « en » : le robot parle seulement en anglais. On écrit « qu\'en ».'),
    QQ('h6-inv-209', 2, T, 'L\'imprimante ne démarre', 'qu\'en', 'appuyant deux fois sur le bouton vert.', 'C\'est « ne… que » suivi de « en appuyant » : elle démarre seulement en appuyant. On écrit « qu\'en ».'),
    QQ('h6-inv-210', 2, T, 'Les frères Wright ont volé en 1903 ;', 'quant', 'à Blériot, il a traversé la Manche en 1909.', 'Le mot est suivi de « à » : il veut dire « pour ce qui est de Blériot ». C\'est « quant » avec un t.'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-inv-301', 3, T, 'Ce matin, le robot du club s\'est allumé dix minutes', 'plus tôt', 'que les ordinateurs.', 'On peut dire « dix minutes plus tard que » : on compare des heures. On écrit « plus tôt » en deux mots.'),
    PT('h6-inv-302', 3, T, 'Pour construire ta cabane à oiseaux, utilise', 'plutôt', 'des planches légères.', 'Cela veut dire « utilise de préférence » des planches légères. Ce n\'est pas une heure : « plutôt » en un mot.'),
    PT('h6-inv-303', 3, T, 'La radio a été inventée', 'plus tôt', 'que la télévision.', 'On peut dire « inventée plus tard que » : on compare deux dates. C\'est donc « plus tôt » en deux mots.'),
    PT('h6-inv-304', 3, T, 'Mon prototype est', 'plutôt', 'petit : il tient dans une boîte à chaussures.', '« Plutôt petit » veut dire « assez petit ». On ne peut pas dire « plus tard petit » : on écrit « plutôt ».'),
    PT('h6-inv-305', 3, T, 'Sans cette panne, notre jeu vidéo aurait été prêt une semaine', 'plus tôt', '.', 'On peut dire « une semaine plus tard » : on parle du temps. On écrit donc « plus tôt » en deux mots.'),
    QQ('h6-inv-306', 3, T, '', 'Quand', 'Edison a testé son ampoule, elle a brillé pendant des heures.', 'On peut dire « lorsqu\'Edison a testé son ampoule » : on parle du moment. C\'est donc « quand ».'),
    QQ('h6-inv-307', 3, T, 'Le robot émet un bip', 'quand', 'sa batterie est presque vide.', 'On peut dire « lorsque sa batterie est presque vide » : on parle du moment. On écrit « quand ».'),
    QQ('h6-inv-308', 3, T, 'Les robots sont prêts ;', 'quant', 'aux juges, ils arrivent à dix heures.', 'Le mot est suivi de « aux » : il veut dire « pour ce qui est des juges ». On écrit « quant » avec un t.'),
    QQ('h6-inv-309', 3, T, 'Cette vieille machine à coudre ne marche', 'qu\'en', 'tournant la manivelle.', 'C\'est « ne… que » suivi de « en tournant » : elle marche seulement ainsi. On écrit « qu\'en ».'),
    QQ('h6-inv-310', 3, T, '', 'Quant', 'à la machine à écrire, l\'ordinateur l\'a remplacée.', 'Le mot est suivi de « à » : il veut dire « pour ce qui est de la machine à écrire ». C\'est « quant ».'),

    // Palier 4 : pièges
    QQ('h6-inv-401', 4, T, 'Quand il pleut, notre robot ne sort', 'qu\'en', 'portant son imperméable en plastique.', 'Le premier « quand » veut dire « lorsque ». Ici, c\'est « ne… que » + « en portant » : on écrit « qu\'en ».'),
    PT('h6-inv-402', 4, T, 'Plutôt que d\'attendre, le club a commencé une heure', 'plus tôt', '.', 'Attention au « plutôt » du début ! Ici, on peut dire « une heure plus tard » : c\'est l\'heure, donc « plus tôt ».'),
    QQ('h6-inv-403', 4, T, 'Je ne sais pas quand le colis arrivera ;', 'quant', 'aux piles, elles sont déjà là.', 'Le premier « quand » parle du moment. Le second est suivi de « aux » : « pour ce qui est des piles ». C\'est « quant ».'),
    PT('h6-inv-404', 4, T, 'Plus tôt dans l\'année, nous avions construit un robot', 'plutôt', 'simple.', 'Le début parle du temps. Mais « un robot plutôt simple » veut dire « assez simple » : on écrit « plutôt ».'),
    QQ('h6-inv-405', 4, T, 'L\'exposition sur les machines de Léonard de Vinci ouvre', 'quand', '?', 'C\'est une question : « à quel moment ouvre-t-elle ? ». On parle du moment, donc « quand ».'),
    PT('h6-inv-406', 4, T, 'La lumière de cette ampoule est', 'plutôt', 'jaune, presque orange.', '« Plutôt jaune » veut dire « assez jaune ». « Plus tard jaune » n\'a pas de sens : on écrit « plutôt ».'),
    QQ('h6-inv-407', 4, T, 'Mon frère invente des jeux de société ;', 'quant', 'à moi, je construis des robots.', 'Le mot est suivi de « à » : il veut dire « pour ce qui est de moi ». C\'est « quant » avec un t.'),
    PT('h6-inv-408', 4, T, 'Si la colle avait séché', 'plus tôt', ', nous aurions fini la maquette avant la récréation.', 'On peut dire « si la colle avait séché plus tard » : on parle du temps. On écrit « plus tôt » en deux mots.'),
    QQ('h6-inv-409', 4, T, 'Ma grand-mère, ancienne chimiste, sourit toujours', 'quand', 'on lui montre nos expériences.', 'Le mot est loin de « ma grand-mère », mais on peut dire « lorsqu\'on lui montre » : c\'est « quand ».'),
    PT('h6-inv-410', 4, T, 'Le phonographe d\'Edison est arrivé', 'plus tôt', 'que les films des frères Lumière.', 'On peut dire « arrivé plus tard que » : on compare deux dates, 1877 et 1895. On écrit « plus tôt ».')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-inv-101', 1, T, 'L\'inventrice a vérifié', 'tous', 'les câbles avant l\'allumage.', 'Le nom « câbles » est masculin et au pluriel : « les câbles ». On écrit donc « tous ».'),
    TT('h7-inv-102', 1, T, 'Le robot a nettoyé', 'toute', 'la cuisine en dix minutes.', 'Le nom « cuisine » est féminin et au singulier : « la cuisine ». On écrit donc « toute ».'),
    TT('h7-inv-103', 1, T, '', 'Toutes', 'les ampoules de la salle sont des LED.', 'Le nom « ampoules » est féminin et au pluriel : « les ampoules ». On écrit donc « toutes ».'),
    TT('h7-inv-104', 1, T, 'Le moteur a tourné', 'tout', 'le week-end sans s\'arrêter.', 'Le nom « week-end » est masculin et au singulier : « le week-end ». On écrit donc « tout ».'),
    TT('h7-inv-105', 1, T, 'Nous avons visité', 'tout', 'le musée des Arts et Métiers à Paris.', 'Le nom « musée » est masculin et au singulier : « le musée ». On écrit donc « tout », sans s.'),
    TT('h7-inv-106', 1, T, 'Le soir,', 'toute', 'la famille teste le jeu inventé par Zoé.', 'Le nom « famille » est féminin et au singulier : « la famille ». On écrit donc « toute ».'),
    TT('h7-inv-107', 1, T, '', 'Tous', 'les élèves du club ont reçu un kit de robotique.', 'Le nom « élèves » est au pluriel, et on parle du groupe des élèves : « les élèves ». On écrit « tous ».'),
    TT('h7-inv-108', 1, T, 'Le panneau solaire charge la batterie', 'toute', 'la journée.', 'Le nom « journée » est féminin et au singulier : « la journée ». On écrit donc « toute ».'),
    TT('h7-inv-109', 1, T, 'Mon cousin collectionne', 'toutes', 'les maquettes de machines volantes.', 'Le nom « maquettes » est féminin et au pluriel : « les maquettes ». On écrit donc « toutes ».'),
    TT('h7-inv-110', 1, T, 'On a rangé', 'toutes', 'les vis neuves dans de petites boîtes.', '« Les vis neuves » : le nom est féminin (« neuves ») et au pluriel (« les »). On écrit donc « toutes ».'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-inv-201', 2, T, '', 'Quel', 'inventeur a déposé le premier brevet du téléphone ?', 'On ne peut pas dire « qu\'il inventeur ». Le mot va avec « inventeur », masculin singulier : « quel ».'),
    QE('h7-inv-202', 2, T, '', 'Quelle', 'machine étonnante : elle épluche les pommes en un instant !', 'On ne peut pas dire « qu\'il machine ». Le mot va avec « machine », féminin singulier : « quelle ».'),
    QE('h7-inv-203', 2, T, 'Sais-tu en', 'quelle', 'année Gutenberg a imprimé sa célèbre Bible ?', 'Le mot va avec « année », un nom féminin singulier. « Qu\'il année » ne va pas : c\'est « quelle ».'),
    QE('h7-inv-204', 2, T, '', 'Quelles', 'couleurs le robot sait-il reconnaître ?', 'Le mot va avec « couleurs », un nom féminin pluriel. On écrit donc « quelles », avec -les.'),
    QE('h7-inv-205', 2, T, 'Dans', 'quelles', 'villes organise-t-on une fête de la science ?', 'Le mot va avec « villes », un nom féminin pluriel. « Qu\'il villes » ne va pas : c\'est « quelles ».'),
    QE('h7-inv-206', 2, T, 'Ma sœur dit', 'qu\'elle', 'construira un robot jardinier.', 'On peut dire « mon frère dit qu\'il construira » : c\'est « que » + « elle ». On écrit « qu\'elle ».'),
    QE('h7-inv-207', 2, T, 'La chercheuse espère', 'qu\'elle', 'trouvera la panne avant ce soir.', 'On peut dire « le chercheur espère qu\'il trouvera » : c\'est « que » + « elle ». On écrit « qu\'elle ».'),
    QE('h7-inv-208', 2, T, 'Voici la lampe', 'qu\'elle', 'a fabriquée avec une boîte de conserve.', 'On peut dire « la lampe qu\'il a fabriquée » : c\'est « que » + « elle ». On écrit donc « qu\'elle ».'),
    QE('h7-inv-209', 2, T, '', 'Quel', 'bruit fait cette vieille presse à imprimer !', 'C\'est une exclamation sur le nom « bruit », masculin singulier. « Qu\'il bruit » ne va pas : « quel ».'),
    QE('h7-inv-210', 2, T, 'Je me demande', 'quel', 'prototype va gagner le concours.', 'Le mot va avec « prototype », un nom masculin singulier. « Qu\'il prototype » ne va pas : « quel ».'),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-inv-301', 3, T, 'Le robot a appris', 'tous', 'les mots de la chanson.', 'Le nom « mots » est masculin et au pluriel : « les mots ». On écrit donc « tous ».'),
    TT('h7-inv-302', 3, T, 'Dans l\'atelier,', 'tous', 'les outils ont leur place sur le mur.', 'Le nom « outils » est masculin et au pluriel : « les outils ». On écrit donc « tous ».'),
    TT('h7-inv-303', 3, T, 'Cette horloge de la mairie sonne', 'toutes', 'les heures.', 'Le nom « heures » est féminin et au pluriel : « les heures ». On écrit donc « toutes ».'),
    TT('h7-inv-304', 3, T, 'Grâce à l\'imprimerie, les livres se sont répandus dans', 'toute', 'l\'Europe.', 'Le nom « Europe » est féminin et au singulier : « la belle Europe ». On écrit donc « toute ».'),
    TT('h7-inv-305', 3, T, 'L\'ingénieure a copié', 'tout', 'le programme sur une clé USB.', 'Le nom « programme » est masculin et au singulier : « le programme ». On écrit donc « tout ».'),
    QE('h7-inv-306', 3, T, 'Ma tante est très fière de la machine', 'qu\'elle', 'a inventée.', 'On peut dire « la machine qu\'il a inventée » : c\'est « que » + « elle ». On écrit « qu\'elle ».'),
    QE('h7-inv-307', 3, T, 'Selon toi,', 'quelle', 'invention a le plus changé notre vie ?', 'Le mot va avec « invention », un nom féminin singulier. « Qu\'il invention » ne va pas : « quelle ».'),
    QE('h7-inv-308', 3, T, 'Je pense', 'qu\'elle', 'aimera notre robot musicien.', 'On peut dire « je pense qu\'il aimera » : c\'est « que » + « elle ». On écrit donc « qu\'elle ».'),
    QE('h7-inv-309', 3, T, '', 'Quelles', 'pièces faut-il pour fabriquer une lampe torche ?', 'Le mot va avec « pièces », un nom féminin pluriel. On écrit donc « quelles », avec -les.'),
    QE('h7-inv-310', 3, T, 'De', 'quel', 'pays venait Marie Curie ?', 'Le mot va avec « pays », un nom masculin singulier. « Qu\'il pays » ne va pas : on écrit « quel ».'),

    // Palier 4 : pièges
    TT('h7-inv-401', 4, T, 'Tous les robots dansent, et', 'toutes', 'les lumières clignotent.', 'Le premier « tous » va avec « robots ». Mais « lumières » est féminin pluriel : on écrit « toutes ».'),
    QE('h7-inv-402', 4, T, 'Quelle chance : Inès dit', 'qu\'elle', 'nous prêtera son imprimante 3D.', 'Le premier « quelle » va avec « chance ». Ici, on peut dire « Paul dit qu\'il prêtera » : c\'est « qu\'elle ».'),
    TT('h7-inv-403', 4, T, '', 'Toute', 'l\'équipe a applaudi quand le prototype a marché.', 'Le « l\' » cache le genre, mais on dit « la belle équipe » : « équipe » est féminin singulier. C\'est « toute ».'),
    QE('h7-inv-404', 4, T, '', 'Quelle', 'idée géniale, cette lampe qui s\'allume quand on tape des mains !', 'C\'est une exclamation sur le nom « idée », féminin singulier. « Qu\'il idée » ne va pas : « quelle ».'),
    TT('h7-inv-405', 4, T, 'Au salon des inventeurs, mon père a voulu essayer', 'toutes', 'les machines.', 'Le mot est loin du début de la phrase, mais il va avec « les machines », féminin pluriel : « toutes ».'),
    QE('h7-inv-406', 4, T, 'Je ne sais pas', 'quelle', 'heure il est : mon cadran solaire est à l\'ombre !', 'Le mot va avec « heure », un nom féminin singulier. « Qu\'il heure » ne va pas : on écrit « quelle ».'),
    TT('h7-inv-407', 4, T, 'Pendant l\'expérience, le laboratoire reste éclairé', 'toute', 'la nuit.', 'Le nom « nuit » est féminin et au singulier : « la nuit ». On écrit donc « toute ».'),
    QE('h7-inv-408', 4, T, 'Cette inventrice répète depuis des années', 'qu\'elle', 'veut créer un robot qui plie le linge.', 'On peut dire « cet inventeur répète qu\'il veut » : c\'est « que » + « elle ». On écrit « qu\'elle ».'),
    TT('h7-inv-409', 4, T, 'Les ingénieurs ont contrôlé', 'tout', 'l\'équipement avant le lancement.', 'Le « l\' » cache le genre, mais on dit « le bel équipement » : masculin singulier. On écrit « tout ».'),
    QE('h7-inv-410', 4, T, 'Parmi tous ces outils,', 'quel', 'est ton préféré ?', 'Le mot va avec « ton préféré », masculin singulier. « Qu\'il est ton préféré » ne va pas : c\'est « quel ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-inv-101', 1, T, 'Ce robot', 'peut', 'soulever une caisse de vingt kilos.', 'On peut dire « ce robot pouvait soulever » : c\'est le verbe pouvoir avec « il ». On écrit « peut ».'),
    PP('h8-inv-102', 1, T, 'Une ampoule LED consomme', 'peu', 'd\'électricité.', 'Cela veut dire « pas beaucoup d\'électricité ». On ne peut pas dire « pouvait d\'électricité » : c\'est « peu ».'),
    PP('h8-inv-103', 1, T, 'Est-ce que je', 'peux', 'tourner la manivelle de la machine ?', 'Avec « je », on dirait « je pouvais » : c\'est le verbe pouvoir. Avec « je », il s\'écrit « peux ».'),
    PP('h8-inv-104', 1, T, 'Tu', 'peux', 'brancher la perceuse sur cette prise.', 'On peut dire « tu pouvais brancher » : c\'est le verbe pouvoir. Avec « tu », il s\'écrit « peux ».'),
    PP('h8-inv-105', 1, T, 'L\'imprimante 3D', 'peut', 'fabriquer une pièce de rechange pour le vélo.', 'On peut dire « l\'imprimante pouvait fabriquer » : c\'est le verbe pouvoir avec « elle ». On écrit « peut ».'),
    PP('h8-inv-106', 1, T, 'Il reste', 'peu', 'de piles dans le tiroir de l\'atelier.', 'Cela veut dire « pas beaucoup de piles ». « Il reste pouvait de piles » ne va pas : on écrit « peu ».'),
    PP('h8-inv-107', 1, T, 'Le premier téléphone portable vendu pesait un', 'peu', 'moins d\'un kilo.', '« Un peu moins » veut dire « légèrement moins ». « Un pouvait moins » ne va pas : on écrit « peu ».'),
    PP('h8-inv-108', 1, T, 'Avec cette loupe, on', 'peut', 'voir les fils minuscules du circuit.', 'On peut dire « on pouvait voir » : c\'est le verbe pouvoir avec « on ». On écrit donc « peut ».'),
    PP('h8-inv-109', 1, T, 'Je', 'peux', 'te montrer comment marche ce moulin à vent.', 'On peut dire « je pouvais te montrer » : c\'est le verbe pouvoir. Avec « je », il s\'écrit « peux ».'),
    PP('h8-inv-110', 1, T, 'Mon robot fait très', 'peu', 'de bruit quand il roule.', 'Cela veut dire « pas beaucoup de bruit ». « Très pouvait de bruit » ne va pas : on écrit « peu ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-inv-201', 2, T, 'Ce robot n\'a', 'ni', 'bras ni jambes : il roule sur des chenilles.', 'On refuse deux choses : les bras et les jambes. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-inv-202', 2, T, 'Je', 'n\'y', 'comprends rien, à ce mode d\'emploi !', 'On peut dire « je ne comprends rien à cela » : « y » veut dire « à ce mode d\'emploi ». C\'est « n\'y ».'),
    NY('h8-inv-203', 2, T, 'Le laboratoire est fermé : on', 'n\'y', 'entre pas le dimanche.', 'On peut dire « on n\'entre pas là » : « y » remplace « le laboratoire ». On écrit donc « n\'y ».'),
    NY('h8-inv-204', 2, T, 'Cette lampe solaire ne demande', 'ni', 'pile ni câble.', 'On refuse deux choses : la pile et le câble. On ne peut pas ajouter « là » : on écrit « ni ».'),
    NY('h8-inv-205', 2, T, 'Il', 'n\'y', 'a plus de papier dans l\'imprimante.', 'C\'est l\'expression « il y a » avec « ne… plus » : il ne reste plus de papier là. On écrit « n\'y ».'),
    NY('h8-inv-206', 2, T, 'Ce prototype n\'est', 'ni', 'lourd ni fragile.', 'On refuse deux choses : lourd et fragile. On ne peut pas dire « n\'est là lourd » : c\'est « ni ».'),
    NY('h8-inv-207', 2, T, 'Mon frère', 'n\'y', 'croyait pas, mais le robot a bien marché !', 'On peut dire « il ne croyait pas à cela » : « y » veut dire « à cela ». On écrit donc « n\'y ».'),
    NY('h8-inv-208', 2, T, 'Cette étagère est trop haute : je', 'n\'y', 'arrive pas sans escabeau.', 'On peut dire « je n\'arrive pas là » : « y » remplace « l\'étagère ». On écrit donc « n\'y ».'),
    NY('h8-inv-209', 2, T, 'Les premiers ordinateurs n\'avaient', 'ni', 'écran ni souris.', 'On refuse deux choses : l\'écran et la souris. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-inv-210', 2, T, '', 'Ni', 'la pluie ni le vent n\'abîment ce robot d\'extérieur.', 'On relie deux choses qui n\'abîment pas le robot : la pluie et le vent. Ce n\'est pas « là » : « ni ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-inv-301', 3, T, 'Grâce à son moteur, ce bateau', 'peut', 'avancer sans voile.', 'On peut dire « ce bateau pouvait avancer » : c\'est le verbe pouvoir avec « il ». On écrit « peut ».'),
    PP('h8-inv-302', 3, T, 'Tu', 'peux', 'éteindre cette lampe en tapant dans tes mains.', 'On peut dire « tu pouvais éteindre » : c\'est le verbe pouvoir. Avec « tu », il s\'écrit « peux ».'),
    PP('h8-inv-303', 3, T, 'Il faut un', 'peu', 'de patience pour souder ces fils.', '« Un peu de patience » veut dire « une petite quantité ». « Un pouvait » ne va pas : on écrit « peu ».'),
    PP('h8-inv-304', 3, T, 'Je ne', 'peux', 'pas lancer le robot : la batterie est vide.', 'On peut dire « je ne pouvais pas » : c\'est le verbe pouvoir. Avec « je », il s\'écrit « peux ».'),
    PP('h8-inv-305', 3, T, 'Mon petit robot à chenilles', 'peut', 'monter les escaliers.', 'On peut dire « mon robot pouvait monter » : c\'est le verbe pouvoir avec « il ». On écrit « peut ».'),
    NY('h8-inv-306', 3, T, 'En 1850, il', 'n\'y', 'avait aucune ampoule électrique dans les maisons.', 'C\'est l\'expression « il y avait » avec « ne… aucune » : aucune ampoule n\'était là. On écrit « n\'y ».'),
    NY('h8-inv-307', 3, T, 'Ce robot ne craint', 'ni', 'le chaud ni le froid.', 'On relie deux choses que le robot ne craint pas : le chaud et le froid. Pas de « là » : c\'est « ni ».'),
    NY('h8-inv-308', 3, T, 'Le hangar est plein : on', 'n\'y', 'trouve que des machines agricoles.', 'On peut dire « on ne trouve là que des machines » : « y » remplace « le hangar ». C\'est « n\'y ».'),
    NY('h8-inv-309', 3, T, 'Cette montre n\'a', 'ni', 'aiguilles ni chiffres : elle annonce l\'heure à voix haute !', 'On refuse deux choses : les aiguilles et les chiffres. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-inv-310', 3, T, 'J\'avais rangé la clé dans la boîte, mais elle', 'n\'y', 'est plus !', 'On peut dire « elle n\'est plus là » : « y » remplace « la boîte ». On écrit donc « n\'y ».'),

    // Palier 4 : pièges
    PP('h8-inv-401', 4, T, 'Peut-être que ce robot', 'peut', 'apprendre à jouer aux échecs.', 'Attention au « peut-être » du début ! Ici, on peut dire « ce robot pouvait apprendre » : c\'est « peut ».'),
    PP('h8-inv-402', 4, T, 'Ce robot parle', 'peu', ', mais il dessine très bien.', 'Cela veut dire « il ne parle pas beaucoup ». On ne peut pas dire « il parle pouvait » : c\'est « peu ».'),
    NY('h8-inv-403', 4, T, 'Il', 'n\'y', 'a ni vis ni clou dans cette maquette en bois.', 'Deux sosies ! « Il y a » avec « ne » donne « n\'y ». Ensuite, « ni vis ni clou » refuse deux choses.'),
    PP('h8-inv-404', 4, T, 'Si tu veux, tu', 'peux', 'peut-être essayer mon casque de réalité virtuelle.', 'On peut dire « tu pouvais essayer » : c\'est le verbe pouvoir avec « tu », donc « peux ». Puis « peut-être ».'),
    NY('h8-inv-405', 4, T, 'Ce vieux télescope n\'a', 'ni', 'moteur ni écran, mais il marche très bien.', 'On refuse deux choses : le moteur et l\'écran. On ne peut pas ajouter « là » : on écrit « ni ».'),
    PP('h8-inv-406', 4, T, 'La machine à calculer que Blaise Pascal a inventée', 'peut', 'additionner et soustraire.', 'Le verbe est loin de « la machine », mais on peut dire « elle pouvait additionner » : c\'est « peut ».'),
    NY('h8-inv-407', 4, T, 'Ce circuit est compliqué : seul, je', 'n\'y', 'arrive pas.', 'On peut dire « je n\'arrive pas à cela » : « y » veut dire « à réparer le circuit ». C\'est « n\'y ».'),
    PP('h8-inv-408', 4, T, 'Avec si', 'peu', 'de pièces, Lucas a construit un robot qui marche !', '« Si peu de pièces » veut dire « pas beaucoup de pièces ». « Si pouvait » ne va pas : c\'est « peu ».'),
    NY('h8-inv-409', 4, T, 'Ni Paul ni Léa ne vont au club ce soir ; Nadia', 'n\'y', 'va pas non plus.', 'Attention aux « ni » du début ! Ici, on peut dire « Nadia ne va pas là » : « y » remplace le club. C\'est « n\'y ».'),
    PP('h8-inv-410', 4, T, 'Le robot que mon frère a programmé pendant les vacances', 'peut', 'trier les déchets.', 'Le verbe est loin du « robot », mais on peut dire « le robot pouvait trier » : c\'est « peut ».')
  ]);
})();
