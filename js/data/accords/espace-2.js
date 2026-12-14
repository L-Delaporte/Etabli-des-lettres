/** Thème espace : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'espace';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-esp-101', 1, T, 'Cette nuit, les comètes sont', 'passer', 'passées', 'tout près du Soleil.', 'Avec « être », le participe s\'accorde avec le sujet « les comètes », féminin pluriel : on ajoute -es, passées.', ['passé', 'passés', 'passer']),
    E('a5-esp-102', 1, T, 'Le vaisseau cargo est', 'arriver', 'arrivé', 'à la station spatiale ce matin.', 'Le sujet « le vaisseau cargo » est masculin singulier : avec « être », le participe reste « arrivé », sans e ni s.', ['arrivée', 'arrivés', 'arriver']),
    E('a5-esp-103', 1, T, 'La fusée est', 'partir', 'partie', 'de la base de Kourou à l\'heure prévue.', 'Qui est-ce qui est parti ? « La fusée », féminin singulier : le participe prend un e, partie.', ['parti', 'partis', 'partir']),
    E('a5-esp-104', 1, T, 'Les deux satellites sont', 'monter', 'montés', 'très haut au-dessus de la Terre.', 'Le sujet « les deux satellites » est masculin pluriel : avec « être », le participe prend un s, montés.', ['monté', 'montées', 'monter']),
    E('a5-esp-105', 1, T, 'Ma grande sœur est', 'devenir', 'devenue', 'ingénieure dans un centre spatial.', 'Le sujet « ma grande sœur » est féminin singulier : avec « être », on ajoute un e au participe, devenue.', ['devenu', 'devenues', 'devenir']),
    E('a5-esp-106', 1, T, 'Mes deux frères sont', 'rester', 'restés', 'dehors pour observer les étoiles filantes.', 'Qui est-ce qui est resté ? « Mes deux frères », masculin pluriel : le participe prend un s, restés.', ['resté', 'restées', 'rester']),
    E('a5-esp-107', 1, T, 'Une petite météorite est', 'tomber', 'tombée', 'dans un champ près du village.', 'Le sujet « une petite météorite » est féminin singulier : avec « être », le participe prend un e, tombée.', ['tombé', 'tombées', 'tomber']),
    E('a5-esp-108', 1, T, 'L\'astronaute Thomas est', 'sortir', 'sorti', 'de la station pour réparer un panneau solaire.', 'Le sujet est « Thomas », un garçon, masculin singulier : avec « être », le participe reste « sorti ».', ['sortie', 'sortis', 'sortir']),
    E('a5-esp-109', 1, T, 'Les jeunes ingénieures sont', 'entrer', 'entrées', 'dans la salle de contrôle.', 'Le sujet « les jeunes ingénieures » est féminin pluriel : avec « être », on ajoute -es, entrées.', ['entré', 'entrés', 'entrer']),
    E('a5-esp-110', 1, T, 'Le petit robot est', 'descendre', 'descendu', 'lentement jusqu\'au fond du cratère.', 'Qui est-ce qui est descendu ? « Le petit robot », masculin singulier : le participe s\'écrit « descendu ».', ['descendue', 'descendus', 'descendre']),

    // Palier 2 : saisie, sujet clair, verbes de mouvement et d'état
    E('a5-esp-201', 2, T, 'Les fusées réutilisables sont', 'revenir', 'revenues', 'sur leur plateforme d\'atterrissage.', 'Le sujet « les fusées réutilisables » est féminin pluriel : avec « être », le participe prend -es, revenues.'),
    E('a5-esp-202', 2, T, 'Hier, Lucie est enfin', 'aller', 'allée', 'au planétarium avec toute sa classe.', 'Le petit mot « enfin » s\'intercale, mais le sujet reste « Lucie », une fille : avec « être », le participe prend un e, allée.'),
    E('a5-esp-203', 2, T, 'Les premiers hommes sur la Lune sont', 'arriver', 'arrivés', 'en juillet 1969.', 'Le sujet « les premiers hommes » est masculin pluriel : avec « être », on ajoute un s au participe, arrivés.'),
    E('a5-esp-204', 2, T, 'La sonde est', 'entrer', 'entrée', 'dans l\'atmosphère de Mars sans problème.', 'Qui est-ce qui est entré ? « La sonde », féminin singulier : avec « être », le participe prend un e, entrée.'),
    E('a5-esp-205', 2, T, 'Nos amis du club d\'astronomie sont', 'venir', 'venus', 'observer la Lune avec notre télescope.', 'Qui est-ce qui est venu ? « Nos amis », masculin pluriel, et non « le club » : avec « être », le participe prend un s, venus.'),
    E('a5-esp-206', 2, T, 'Cette étoile est', 'naître', 'née', 'il y a plusieurs millions d\'années.', 'Le sujet « cette étoile » est féminin singulier : le participe de « naître » est « né », et il prend un e, née.'),
    E('a5-esp-207', 2, T, 'Les deux comètes sont', 'devenir', 'devenues', 'visibles à l\'œil nu au mois de mars.', 'Le sujet « les deux comètes » est féminin pluriel : avec « être », on ajoute -es au participe, devenues.'),
    E('a5-esp-208', 2, T, 'Le télescope spatial est', 'partir', 'parti', 'vers un point très éloigné de la Terre.', 'Le sujet « le télescope spatial » est masculin singulier : avec « être », le participe reste « parti ».'),
    E('a5-esp-209', 2, T, 'Mes cousines sont', 'monter', 'montées', 'en haut de l\'observatoire pour voir les planètes.', 'Qui est-ce qui est monté ? « Mes cousines », féminin pluriel : le participe prend -es, montées.'),
    E('a5-esp-210', 2, T, 'La capsule est', 'tomber', 'tombée', 'doucement dans la mer sous ses grands parachutes.', 'Le sujet « la capsule » est féminin singulier : avec « être », le participe prend un e, tombée.'),

    // Palier 3 : saisie, sujet plus loin, « je », « nous », « vous »
    E('a5-esp-301', 3, T, 'Ma cousine et moi, nous sommes', 'aller', 'allées', 'toutes les deux à la nuit des étoiles.', '« Nous » désigne deux filles : « toutes les deux » le montre. Le participe est au féminin pluriel, allées.'),
    E('a5-esp-302', 3, T, 'Les images du télescope spatial sont', 'arriver', 'arrivées', 'au centre de contrôle pendant la nuit.', 'Le sujet est « les images », pas « télescope » : il est féminin pluriel, donc le participe s\'écrit « arrivées ».'),
    E('a5-esp-303', 3, T, '« Je suis', 'monter', 'montée', 'tout en haut de l\'observatoire ! » s\'écrie Jade.', '« Je », c\'est Jade, une fille : avec « être », le participe se met au féminin singulier, montée.'),
    E('a5-esp-304', 3, T, 'Madame la commandante, vous êtes', 'revenir', 'revenue', 'sur Terre après six mois dans la station.', 'Ici, « vous » désigne une seule personne, une femme : le participe est au féminin singulier, revenue.'),
    E('a5-esp-305', 3, T, 'Les amies d\'Hugo sont', 'venir', 'venues', 'voir le lancement de la fusée.', 'Le sujet est « les amies », pas « Hugo » : il est féminin pluriel, donc le participe s\'écrit « venues ».'),
    E('a5-esp-306', 3, T, 'Nous, les garçons de la classe, nous sommes', 'entrer', 'entrés', 'les premiers dans le planétarium.', '« Nous » désigne les garçons de la classe, masculin pluriel : avec « être », le participe prend un s, entrés.'),
    E('a5-esp-307', 3, T, 'La station spatiale, avec ses grands panneaux, est', 'passer', 'passée', 'au-dessus de notre maison hier soir.', 'Le sujet est « la station spatiale », pas « panneaux » : il est féminin singulier, donc on écrit « passée ».'),
    E('a5-esp-308', 3, T, 'Les morceaux de glace de la comète sont', 'devenir', 'devenus', 'une longue traînée brillante.', 'Le sujet est « les morceaux », masculin pluriel, pas « glace » ni « comète » : le participe s\'écrit « devenus ».'),
    E('a5-esp-309', 3, T, 'Paul et sa sœur sont', 'partir', 'partis', 'tôt pour voir l\'éclipse de Lune.', 'Un garçon et une fille forment le sujet : on accorde au masculin pluriel, partis.'),
    E('a5-esp-310', 3, T, 'Au crépuscule, Vénus est', 'apparaître', 'apparue', 'la première dans le ciel.', 'Le sujet « Vénus » est une planète, féminin singulier : le participe de « apparaître » est « apparu », ici apparue.'),

    // Palier 4 : saisie, pièges (inversion, « qui », sujet double, formes difficiles)
    E('a5-esp-401', 4, T, 'Voici les sondes qui sont', 'arriver', 'arrivées', 'le plus loin dans le système solaire.', '« Qui » remplace « les sondes », féminin pluriel : avec « être », le participe s\'écrit « arrivées ».'),
    E('a5-esp-402', 4, T, 'Dans le ciel du soir est', 'apparaître', 'apparue', 'une magnifique comète verte.', 'Le sujet est placé après le verbe : c\'est « une comète », féminin singulier. Le participe s\'écrit « apparue ».'),
    E('a5-esp-403', 4, T, 'Mesdames, vous êtes', 'venir', 'venues', 'nombreuses à la soirée d\'observation.', '« Vous » désigne ici des dames, féminin pluriel : avec « être », le participe prend -es, venues.'),
    E('a5-esp-404', 4, T, 'Les deux sondes, après un voyage de plusieurs dizaines d\'années, sont', 'sortir', 'sorties', 'de la grande bulle qui entoure le Soleil.', 'Le sujet « les deux sondes » est loin du verbe, et « un voyage » s\'intercale : on accorde au féminin pluriel, sorties.'),
    E('a5-esp-405', 4, T, 'Chloé, Inès et moi, trois passionnées d\'étoiles, nous sommes', 'arriver', 'arrivées', 'en avance.', '« Nous », ce sont trois filles, « trois passionnées » : le participe est au féminin pluriel, arrivées.'),
    E('a5-esp-406', 4, T, 'La sonde et son robot sont', 'descendre', 'descendus', 'ensemble sur la surface de la comète.', 'Le sujet réunit un nom féminin, « la sonde », et un nom masculin, « son robot » : on accorde au masculin pluriel.'),
    E('a5-esp-407', 4, T, 'Il y a environ 4,6 milliards d\'années est', 'naître', 'né', 'notre Soleil, au cœur d\'un immense nuage de gaz.', 'Le sujet est placé après le verbe : « notre Soleil », masculin singulier. « Années » n\'est pas le sujet : le participe s\'écrit « né ».'),
    E('a5-esp-408', 4, T, 'Au lever du jour, la Lune et les planètes sont', 'devenir', 'devenues', 'invisibles.', 'Le sujet réunit deux noms féminins, « la Lune » et « les planètes » : on accorde au féminin pluriel, devenues.'),
    E('a5-esp-409', 4, T, 'Sur la Lune, où sont', 'aller', 'allés', 'douze hommes, il n\'y a pas de vent.', 'Le sujet est placé après le verbe : « douze hommes », masculin pluriel. Le participe prend un s, allés.'),
    E('a5-esp-410', 4, T, 'Après six mois en orbite, la spationaute est', 'retourner', 'retournée', 'avec joie auprès de sa famille.', 'Le petit mot « la » montre que « la spationaute » est une femme : le participe prend un e, retournée.')
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, la réponse à « quoi ? » est après le verbe, ou il n'y en a pas : pas d'accord
    H('a6-esp-101', 1, T, 'Hier soir, Léa a', 'observer', 'observé', 'Saturne, où s\'arrête Micromégas.', 'Avec « avoir », on ne regarde pas le sujet. Léa a observé quoi ? « Saturne », placé après : pas d\'accord.', ['observée', 'observés', 'observer']),
    H('a6-esp-102', 1, T, 'Les astronautes ont', 'réparer', 'réparé', 'le bras robotique de la station.', 'Ils ont réparé quoi ? « le bras robotique », placé après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['réparés', 'réparée', 'réparer']),
    H('a6-esp-103', 1, T, 'Ma sœur a', 'dessiner', 'dessiné', 'une carte du ciel pour son exposé.', 'Elle a dessiné quoi ? « une carte », placée après le verbe : avec « avoir », le participe reste « dessiné ».', ['dessinée', 'dessinés', 'dessiner']),
    H('a6-esp-104', 1, T, 'Les élèves ont', 'construire', 'construit', 'une fusée à eau dans la cour.', 'Ils ont construit quoi ? « une fusée », placée après : avec « avoir », pas d\'accord, on écrit « construit ».', ['construite', 'construits', 'construire']),
    H('a6-esp-105', 1, T, 'La sonde a', 'photographier', 'photographié', 'les volcans de la planète Mars.', 'Elle a photographié quoi ? « les volcans », placés après le verbe : avec « avoir », le participe ne change pas.', ['photographiée', 'photographiés', 'photographier']),
    H('a6-esp-106', 1, T, 'Nous avons', 'compter', 'compté', 'vingt étoiles filantes en une heure.', 'Nous avons compté quoi ? « vingt étoiles », placées après le verbe : avec « avoir », pas d\'accord.', ['comptés', 'comptées', 'compter']),
    H('a6-esp-107', 1, T, 'Les ingénieures ont', 'travailler', 'travaillé', 'toute la nuit avant le lancement.', 'Avec « avoir », le participe ne s\'accorde jamais avec le sujet « les ingénieures » : on écrit « travaillé ».', ['travaillées', 'travaillés', 'travailler']),
    H('a6-esp-108', 1, T, 'Mon grand-père a', 'offrir', 'offert', 'un petit télescope à ma cousine.', 'Il a offert quoi ? « un petit télescope », placé après le verbe : avec « avoir », le participe reste « offert ».', ['offerte', 'offerts', 'offrir']),
    H('a6-esp-109', 1, T, 'La fusée a', 'décoller', 'décollé', 'sous les applaudissements du public.', 'Il n\'y a pas de réponse à « quoi ? », et avec « avoir » on n\'accorde pas avec le sujet : décollé.', ['décollée', 'décollés', 'décoller']),
    H('a6-esp-110', 1, T, 'Les astronomes ont', 'découvrir', 'découvert', 'une nouvelle lune autour de Jupiter.', 'Ils ont découvert quoi ? « une nouvelle lune », placée après : avec « avoir », le participe ne change pas.', ['découverte', 'découverts', 'découvrir']),

    // Palier 2 : saisie, toujours sans accord, sujets féminins ou pluriels pour tenter l'élève
    H('a6-esp-201', 2, T, 'Les spationautes Emma et Zoé ont', 'dormir', 'dormi', 'dans des sacs de couchage fixés au mur.', 'Avec « avoir », on n\'accorde pas avec le sujet « Emma et Zoé », et rien ne répond à « quoi ? » : dormi.'),
    H('a6-esp-202', 2, T, 'Les filles de ma classe ont', 'écrire', 'écrit', 'une lettre aux astronautes de la station.', 'Elles ont écrit quoi ? « une lettre », placée après le verbe : avec « avoir », le participe reste « écrit ».'),
    H('a6-esp-203', 2, T, 'La comète a', 'traverser', 'traversé', 'le ciel pendant plusieurs semaines.', 'Elle a traversé quoi ? « le ciel », placé après le verbe : avec « avoir », pas d\'accord, on écrit « traversé ».'),
    H('a6-esp-204', 2, T, 'Cette nuit-là, les étoiles de la Voie lactée ont', 'briller', 'brillé', 'au-dessus des dunes du désert.', 'Avec « avoir », on n\'accorde pas avec le sujet « les étoiles », et rien ne répond à « quoi ? » : on écrit « brillé ».'),
    H('a6-esp-205', 2, T, 'Mes amies ont', 'prendre', 'pris', 'de superbes photos de la Lune.', 'Elles ont pris quoi ? « de superbes photos », placées après le verbe : avec « avoir », le participe reste « pris ».'),
    H('a6-esp-206', 2, T, 'Aujourd\'hui, la station spatiale a', 'faire', 'fait', 'environ seize fois le tour de la Terre.', 'Elle a fait quoi ? « le tour de la Terre », placé après le verbe : avec « avoir », pas d\'accord, on écrit « fait ».'),
    H('a6-esp-207', 2, T, 'Pendant les vacances, elles ont', 'voir', 'vu', 'une éclipse de Soleil.', 'Elles ont vu quoi ? « une éclipse », placée après le verbe : avec « avoir », le participe reste « vu ».'),
    H('a6-esp-208', 2, T, 'Les fusées ont', 'transporter', 'transporté', 'des vivres jusqu\'à la station.', 'Elles ont transporté quoi ? « des vivres », placés après le verbe : avec « avoir », le participe ne change pas.'),
    H('a6-esp-209', 2, T, 'Ma grand-mère a', 'lire', 'lu', 'un livre passionnant : De la Terre à la Lune.', 'Elle a lu quoi ? « un livre », placé après le verbe : avec « avoir », on n\'accorde pas avec le sujet, on écrit « lu ».'),
    H('a6-esp-210', 2, T, 'La sonde New Horizons a', 'mettre', 'mis', 'plus de neuf ans pour atteindre Pluton.', 'La sonde a mis quoi ? « plus de neuf ans », placés après le verbe : avec « avoir », le participe reste « mis ».'),

    // Palier 3 : saisie, la réponse à « quoi ? » est placée avant (que, la, l', les) : accord
    H('a6-esp-301', 3, T, 'Les étoiles que nous avons', 'observer', 'observées', 'brillaient très fort.', 'Nous avons observé quoi ? « que », c\'est-à-dire « les étoiles », placé avant : accord au féminin pluriel.'),
    H('a6-esp-302', 3, T, 'La fusée que les élèves ont', 'construire', 'construite', 'monte à vingt mètres de haut.', 'Ils ont construit quoi ? « que », qui remplace « la fusée », placé avant : accord au féminin singulier.'),
    H('a6-esp-303', 3, T, 'Cette comète, je l\'ai', 'voir', 'vue', 'grâce au télescope de mon oncle.', 'J\'ai vu quoi ? « l\' », qui remplace « cette comète », placé avant : accord au féminin singulier, vue.'),
    H('a6-esp-304', 3, T, 'Les photos de Mars, Léo les a', 'imprimer', 'imprimées', 'pour décorer sa chambre.', 'Léo a imprimé quoi ? « les », qui remplace « les photos », placé avant : accord au féminin pluriel.'),
    H('a6-esp-305', 3, T, 'Les planètes que tu as', 'dessiner', 'dessinées', 'ressemblent à celles du Petit Prince.', 'Tu as dessiné quoi ? « que », qui remplace « les planètes », placé avant : accord au féminin pluriel, dessinées.'),
    H('a6-esp-306', 3, T, 'Le satellite que les ingénieurs ont', 'lancer', 'lancé', 'observe les nuages.', 'Ils ont lancé quoi ? « que », c\'est-à-dire « le satellite », masculin singulier : le participe reste « lancé ».'),
    H('a6-esp-307', 3, T, 'Les cailloux lunaires que les astronautes ont', 'rapporter', 'rapportés', 'sont au musée.', 'Ils ont rapporté quoi ? « que », c\'est-à-dire « les cailloux », placé avant : accord au masculin pluriel.'),
    H('a6-esp-308', 3, T, 'La station spatiale, nous l\'avons', 'apercevoir', 'aperçue', 'au-dessus de l\'école.', 'Nous avons aperçu quoi ? « l\' », qui remplace « la station », placé avant : accord au féminin singulier.'),
    H('a6-esp-309', 3, T, 'Les cartes du ciel que Maman a', 'acheter', 'achetées', 'brillent dans le noir.', 'Maman a acheté quoi ? « que », c\'est-à-dire « les cartes », placé avant : accord au féminin pluriel.'),
    H('a6-esp-310', 3, T, 'Ces deux télescopes, mon club les a', 'recevoir', 'reçus', 'en cadeau.', 'Le club a reçu quoi ? « les », qui remplace « ces deux télescopes », placé avant : accord au masculin pluriel.'),

    // Palier 4 : saisie, participes difficiles (pris, fait, écrit, mis, offert) et chefs éloignés
    H('a6-esp-401', 4, T, 'Les mesures que la sonde a', 'prendre', 'prises', 'aident les savants à comprendre Mars.', 'La sonde a pris quoi ? « que », c\'est-à-dire « les mesures », placé avant : pris devient « prises ».'),
    H('a6-esp-402', 4, T, 'La découverte que les astronomes ont', 'faire', 'faite', 'surprend le monde entier.', 'Ils ont fait quoi ? « que », qui remplace « la découverte », placé avant : fait devient « faite ».'),
    H('a6-esp-403', 4, T, 'Les lettres que nous avons', 'écrire', 'écrites', 'à la spationaute la font sourire.', 'Nous avons écrit quoi ? « que », c\'est-à-dire « les lettres », placé avant : écrit devient « écrites ».'),
    H('a6-esp-404', 4, T, 'Cette nébuleuse colorée, le télescope spatial l\'a', 'photographier', 'photographiée', 'en grand détail.', 'Le télescope a photographié quoi ? « l\' », qui remplace « cette nébuleuse », placé avant : accord au féminin.'),
    H('a6-esp-405', 4, T, 'Les combinaisons, les astronautes les ont', 'mettre', 'mises', 'avant la sortie dans l\'espace.', 'Ils ont mis quoi ? « les », qui remplace « les combinaisons », placé avant : mis devient « mises ».'),
    H('a6-esp-406', 4, T, 'La lunette que Papi m\'a', 'offrir', 'offerte', 'grossit cinquante fois.', 'Papi a offert quoi ? « que », c\'est-à-dire « la lunette » (« m\' » veut dire « à moi ») : offert devient « offerte ».'),
    H('a6-esp-407', 4, T, 'Les astronomes annoncent que la sonde a', 'photographier', 'photographié', 'deux petites lunes inconnues.', 'Piège : ce « que » ne remplace aucun nom, il annonce la nouvelle. La sonde a photographié quoi ? « deux petites lunes », placées après : pas d\'accord.'),
    H('a6-esp-408', 4, T, 'Ces images de Saturne, qui les a', 'prendre', 'prises', '?', 'On a pris quoi ? « les », qui remplace « ces images », placé avant le verbe : pris devient « prises ».'),
    H('a6-esp-409', 4, T, 'La maquette du système solaire que mes frères ont', 'fabriquer', 'fabriquée', 'tourne toute seule.', '« Que » remplace « la maquette », pas « le système solaire » : accord au féminin singulier, fabriquée.'),
    H('a6-esp-410', 4, T, 'Avant le départ, la directrice de la mission leur a', 'souhaiter', 'souhaité', 'bonne chance.', 'Piège : « leur » veut dire « à eux » et répond à « à qui ? », pas à « quoi ? ». Elle a souhaité quoi ? « bonne chance », placée après : pas d\'accord.')
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples qui s'accordent et quelques couleurs venant d'un nom
    K('a7-esp-101', 1, T, 'Vue de loin, Neptune ressemble à une bille', 'bleu', 'bleue', 'qui brille dans le noir.', '« Bleu » est une couleur simple : elle s\'accorde avec « une bille », féminin singulier, et prend un e.', ['bleu', 'bleus', 'bleues']),
    K('a7-esp-102', 1, T, 'Les combinaisons des astronautes sont', 'blanc', 'blanches', 'pour renvoyer la lumière du Soleil.', '« Blanc » s\'accorde avec « les combinaisons », féminin pluriel : au féminin, il devient « blanche », ici blanches.', ['blancs', 'blanche', 'blanc']),
    K('a7-esp-103', 1, T, 'Au planétarium, j\'achète des autocollants', 'orange', 'orange', 'en forme de fusée.', '« Orange » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des autocollants ».', ['oranges', 'orangées', 'orangent']),
    K('a7-esp-104', 1, T, 'Mon frère peint sa fusée en carton avec des bandes', 'vert', 'vertes', 'et jaunes.', '« Vert » est une couleur simple : elle s\'accorde avec « des bandes », féminin pluriel, et prend -es.', ['verts', 'vert', 'verte']),
    K('a7-esp-105', 1, T, 'Ma cousine a un pyjama couvert d\'étoiles', 'argent', 'argent', 'et de lunes dorées.', '« Argent » est le nom d\'un métal : cette couleur vient d\'un nom et ne s\'accorde pas avec « étoiles ».', ['argents', 'argentes', 'argente']),
    K('a7-esp-106', 1, T, 'Les aurores polaires dessinent dans le ciel des rubans', 'violet', 'violets', 'et verts.', '« Violet » est une couleur simple : il s\'accorde avec « des rubans », masculin pluriel, et prend un s.', ['violet', 'violettes', 'violette']),
    K('a7-esp-107', 1, T, 'Au musée, on voit des météorites', 'noir', 'noires', 'et très lourdes.', '« Noir » est une couleur simple : elle s\'accorde avec « des météorites », féminin pluriel, et prend -es.', ['noirs', 'noir', 'noire']),
    K('a7-esp-108', 1, T, 'Au coucher du soleil, les nuages deviennent', 'jaune', 'jaunes', 'au-dessus de l\'observatoire.', '« Jaune » est une couleur simple : il s\'accorde avec « les nuages », au pluriel, et prend un s.', ['jaune', 'jaunis', 'jaunies']),
    K('a7-esp-109', 1, T, 'Les poussières de cette comète forment des taches', 'marron', 'marron', 'sur la photo.', '« Marron » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des taches ».', ['marrons', 'marronnes', 'marronne']),
    K('a7-esp-110', 1, T, 'Sur Jupiter, on voit de larges bandes', 'brun', 'brunes', 'et blanches.', '« Brun » est une couleur simple : il s\'accorde avec « de larges bandes », féminin pluriel, et prend -es.', ['bruns', 'brun', 'brune']),

    // Palier 2 : saisie, couleurs simples et couleurs venant d'un nom
    K('a7-esp-201', 2, T, 'Mon petit frère dort sous une couette pleine de planètes', 'jaune', 'jaunes', '.', '« Jaune » est une couleur simple : il s\'accorde avec « planètes », au pluriel, et prend un s.'),
    K('a7-esp-202', 2, T, 'Les astronautes rangent leurs outils dans des sacs', 'orange', 'orange', 'faciles à repérer.', '« Orange » vient du nom d\'un fruit : cette couleur reste invariable, même avec « des sacs » au pluriel.'),
    K('a7-esp-203', 2, T, 'Sur la photo, les mers de la Lune sont des taches', 'gris', 'grises', 'très sombres.', '« Gris » est une couleur simple : il s\'accorde avec « des taches », féminin pluriel, et devient « grises ».'),
    K('a7-esp-204', 2, T, 'Dans ma bande dessinée, la fusée a des ailes', 'rouge', 'rouges', 'et un nez pointu.', '« Rouge » est une couleur simple : il s\'accorde avec « des ailes », au pluriel, et prend un s.'),
    K('a7-esp-205', 2, T, 'Les futurs astronautes s\'entraînent en tenues', 'kaki', 'kaki', 'dans la forêt.', '« Kaki » vient d\'un nom : cette couleur reste invariable, même avec « tenues » au pluriel.'),
    K('a7-esp-206', 2, T, 'Pour la nuit des étoiles, nous posons des coussins', 'turquoise', 'turquoise', 'sur la pelouse.', '« Turquoise » est le nom d\'une pierre : cette couleur ne s\'accorde pas avec « des coussins ».'),
    K('a7-esp-207', 2, T, 'Bételgeuse et Antarès sont des étoiles', 'rouge', 'rouges', 'très brillantes.', '« Rouge » est une couleur simple : il s\'accorde avec « des étoiles », au pluriel, et prend un s.'),
    K('a7-esp-208', 2, T, 'Au planétarium, des milliers de points', 'blanc', 'blancs', 'brillent sur la coupole.', '« Blanc » est une couleur simple : il s\'accorde avec « points », masculin pluriel, et prend un s.'),
    K('a7-esp-209', 2, T, 'Sur ce poster, Saturne est entourée d\'anneaux', 'ocre', 'ocre', 'et dorés.', '« Ocre » est le nom d\'une terre colorée : cette couleur reste invariable, même avec « anneaux » au pluriel.'),
    K('a7-esp-210', 2, T, 'Ma sœur porte des baskets', 'violet', 'violettes', 'décorées de comètes.', '« Violet » s\'accorde avec « des baskets », féminin pluriel : au féminin, il double le t, violette, ici violettes.'),

    // Palier 3 : saisie, couleurs composées, et rose, mauve, pourpre, fauve, écarlate qui s'accordent
    K('a7-esp-301', 3, T, 'Sur cette image, la nébuleuse forme des nuages', 'rose', 'roses', 'et bleus.', '« Rose » vient d\'une fleur, mais il s\'accorde quand même : avec « des nuages », il prend un s.'),
    K('a7-esp-302', 3, T, 'Vue de l\'espace, la Terre montre des océans', 'bleu foncé', 'bleu foncé', 'et des déserts jaunes.', 'Une couleur faite de deux mots, comme « bleu foncé », ne s\'accorde pas, même avec « des océans ».'),
    K('a7-esp-303', 3, T, 'Au coucher du soleil, le ciel de la base se couvre de lueurs', 'écarlate', 'écarlates', '.', '« Écarlate » fait partie des couleurs qui s\'accordent : avec « lueurs », au pluriel, il prend un s.'),
    K('a7-esp-304', 3, T, 'Les étoiles les plus chaudes brillent d\'une lumière', 'bleu clair', 'bleu clair', '.', '« Bleu clair » est une couleur faite de deux mots : elle ne s\'accorde pas avec « une lumière ».'),
    K('a7-esp-305', 3, T, 'Au décollage, les moteurs crachent des flammes', 'orange', 'orange', 'et jaunes.', '« Orange » vient du nom d\'un fruit : il reste invariable, alors que « jaunes », couleur simple, s\'accorde.'),
    K('a7-esp-306', 3, T, 'Les panneaux solaires de la station ont des reflets', 'or', 'or', 'sous le Soleil.', '« Or » est le nom d\'un métal : cette couleur ne s\'accorde pas avec « des reflets ».'),
    K('a7-esp-307', 3, T, 'Dans le ciel du soir, des nuages', 'mauve', 'mauves', 'entourent la Lune.', '« Mauve » vient d\'une fleur, mais il fait partie des couleurs qui s\'accordent : avec « des nuages », il prend un s.'),
    K('a7-esp-308', 3, T, 'Les astronautes boivent dans des gourdes', 'vert pomme', 'vert pomme', 'accrochées au mur.', '« Vert pomme » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des gourdes ».'),
    K('a7-esp-309', 3, T, 'Mon livre sur l\'espace a des pages', 'crème', 'crème', 'et de très belles photos.', '« Crème » vient d\'un nom : cette couleur reste invariable, même avec « des pages » au pluriel.'),
    K('a7-esp-310', 3, T, 'Sur Mars, les dunes prennent des teintes', 'fauve', 'fauves', 'en fin de journée.', '« Fauve » fait partie des couleurs qui s\'accordent : avec « des teintes », au pluriel, il prend un s.'),

    // Palier 4 : saisie, pièges mélangés (attribut, deux couleurs, couleurs composées)
    K('a7-esp-401', 4, T, 'Les yeux de la petite astronaute du dessin animé sont', 'vert', 'verts', 'comme deux émeraudes.', 'Le chef est « les yeux », pas « astronaute » : la couleur simple « vert » se met au masculin pluriel, verts.'),
    K('a7-esp-402', 4, T, 'Les fusées miniatures du club sont', 'rouge vif', 'rouge vif', 'et blanches.', '« Rouge vif » est fait de deux mots : il ne s\'accorde pas, alors que « blanches », couleur simple, s\'accorde.'),
    K('a7-esp-403', 4, T, 'Les yeux de la jeune spationaute, sur l\'affiche de la mission, sont', 'marron', 'marron', 'et pétillants.', '« Marron » vient du nom d\'un fruit : il reste invariable, même loin de « les yeux », alors que « pétillants » s\'accorde.'),
    K('a7-esp-404', 4, T, 'Les nébuleuses du poster sont', 'pourpre', 'pourpres', 'et dorées.', '« Pourpre » fait partie des couleurs qui s\'accordent : avec « les nébuleuses », au pluriel, il prend un s.'),
    K('a7-esp-405', 4, T, 'Les nuages de Vénus sont', 'jaune pâle', 'jaune pâle', 'et très épais.', '« Jaune pâle » est une couleur faite de deux mots : elle ne s\'accorde pas avec « les nuages ».'),
    K('a7-esp-406', 4, T, 'Au-dessus du cercle polaire, les aurores dessinent des voiles', 'émeraude', 'émeraude', 'et des franges roses.', '« Émeraude » est le nom d\'une pierre : il ne s\'accorde pas avec « des voiles ». « Rose », lui, fait partie des couleurs qui s\'accordent.'),
    K('a7-esp-407', 4, T, 'Dans le télescope, la planète Mars brille d\'une lueur', 'orangé', 'orangée', 'très douce.', 'Piège : « orange » ne change pas, mais « orangé » est un adjectif tiré de ce nom. Il s\'accorde avec « une lueur » : orangée.'),
    K('a7-esp-408', 4, T, 'Les roches de la Lune sont', 'gris foncé', 'gris foncé', 'dans les mers et plus claires ailleurs.', '« Gris foncé » est une couleur faite de deux mots : elle reste invariable, même avec « les roches ».'),
    K('a7-esp-409', 4, T, 'Mon frère dessine des comètes avec des queues', 'citron', 'citron', 'et des têtes blanches.', '« Citron » est le nom d\'un fruit : cette couleur ne s\'accorde pas avec « des queues ».'),
    K('a7-esp-410', 4, T, 'Sur l\'affiche du festival, les petites lunes semblent', 'rose', 'roses', 'à côté d\'une planète géante.', 'Après « semblent », la couleur parle de « les petites lunes » : « rose » s\'accorde et prend un s.')
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt, cent et mille
    N('a8-esp-101', 1, T, 'La fusée emporte', '80', 'quatre-vingts', 'kilogrammes de matériel pour la station.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatres-vingts', 'quatres-vingt']),
    N('a8-esp-102', 1, T, 'Le club d\'astronomie compte', '200', 'deux cents', 'membres cette année.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.', ['deux cent', 'deux cens', 'deuxs cents']),
    N('a8-esp-103', 1, T, 'Avec ce petit oculaire, mon télescope grossit', '82', 'quatre-vingt-deux', 'fois.', '« Vingt » est suivi d\'un autre nombre, « deux » : il ne prend pas de s, quatre-vingt-deux.', ['quatre-vingts-deux', 'quatres-vingt-deux', 'quatre-vingt-deuxs']),
    N('a8-esp-104', 1, T, 'La station spatiale tourne à environ', '400', 'quatre cents', 'kilomètres au-dessus de nos têtes.', '« Cent » est multiplié par quatre et termine le nombre : il prend un s, quatre cents.', ['quatre cent', 'quatres cents', 'quatre centes']),
    N('a8-esp-105', 1, T, 'Loin des villes, on peut voir près de', '3 000', 'trois mille', 'étoiles à l\'œil nu.', '« Mille » ne prend jamais de s, même quand il est multiplié : on écrit « trois mille ».', ['trois milles', 'trois-milles', 'troi mille']),
    N('a8-esp-106', 1, T, 'La sonde a envoyé', '120', 'cent vingt', 'photos de la comète.', '« Cent » n\'est pas multiplié, et « vingt » n\'est pas multiplié non plus : aucun des deux ne prend de s.', ['cents vingt', 'cent vingts', 'cent-vingts']),
    N('a8-esp-107', 1, T, 'Une journée sur Mars dure environ', '24', 'vingt-quatre', 'heures et quarante minutes.', 'On met un trait d\'union entre les nombres plus petits que cent, et « vingt » n\'est pas multiplié : vingt-quatre.', ['vingt quatre', 'vingts-quatre', 'vint-quatre']),
    N('a8-esp-108', 1, T, 'Ce satellite fait le tour de la Terre en', '90', 'quatre-vingt-dix', 'minutes environ.', '« Vingt » est suivi de « dix » : il ne termine pas le nombre et ne prend donc pas de s, quatre-vingt-dix.', ['quatre-vingts-dix', 'quatre-vingt-dixs', 'quatres-vingt-dix']),
    N('a8-esp-109', 1, T, 'Le planétarium de notre ville peut accueillir', '300', 'trois cents', 'visiteurs.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.', ['trois cent', 'troi cents', 'trois cens']),
    N('a8-esp-110', 1, T, 'Notre classe a lâché', '21', 'vingt et un', 'petits ballons pour la fête de l\'espace.', 'Dans « vingt et un », le petit mot « et » remplace le trait d\'union (depuis 1990, on peut aussi écrire vingt-et-un), et « vingt » n\'est pas multiplié : pas de s.', ['vingts et un', 'vint et un', 'vingts-et-un']),

    // Palier 2 : saisie, nombres courants avec vingt, cent et mille
    N('a8-esp-201', 2, T, 'Les astronautes restent environ', '180', 'cent quatre-vingts', 'jours dans la station.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s. « Cent », seul, n\'en prend pas.'),
    N('a8-esp-202', 2, T, 'Les premiers pas sur la Lune ont lieu en', '1969', 'mille neuf cent soixante-neuf', '.', '« Mille » ne change jamais, et « cent » est suivi de « soixante-neuf » : pas de s, mille neuf cent soixante-neuf.', { variants: ['dix-neuf cent soixante-neuf', 'dix-neuf-cent-soixante-neuf', 'mil neuf cent soixante-neuf', 'mil-neuf-cent-soixante-neuf'] }),
    N('a8-esp-203', 2, T, 'La Lune met environ', '27', 'vingt-sept', 'jours pour faire le tour de la Terre.', 'Entre les nombres plus petits que cent, on met un trait d\'union : vingt-sept, sans s à « vingt ».'),
    N('a8-esp-204', 2, T, 'Saturne a des centaines de lunes ; sur notre affiche, nous en avons dessiné', '250', 'deux cent cinquante', '.', '« Cent » est multiplié par deux, mais il est suivi de « cinquante » : il ne prend pas de s.'),
    N('a8-esp-205', 2, T, 'Mon livre sur les planètes a', '300', 'trois cents', 'pages et beaucoup de photos.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.'),
    N('a8-esp-206', 2, T, 'À la surface de Vénus, la température dépasse', '460', 'quatre cent soixante', 'degrés.', '« Cent » est multiplié par quatre, mais il est suivi de « soixante » : il ne prend pas de s.'),
    N('a8-esp-207', 2, T, 'Chaque été, le centre spatial reçoit', '5 000', 'cinq mille', 'visiteurs curieux.', '« Mille » ne prend jamais de s, même quand il est multiplié par cinq : on écrit « cinq mille ».'),
    N('a8-esp-208', 2, T, 'Le Soleil est environ', '109', 'cent neuf', 'fois plus large que la Terre.', 'On n\'écrit pas « un » devant « cent », et « cent » est suivi de « neuf » : pas de s, cent neuf.'),
    N('a8-esp-209', 2, T, 'Notre classe a compté', '81', 'quatre-vingt-un', 'cratères sur la photo de la Lune.', 'Après « quatre-vingt », on ne met pas « et » devant « un », et « vingt » ne termine pas le nombre : pas de s.'),
    N('a8-esp-210', 2, T, 'Les astronomes ont divisé le ciel en', '88', 'quatre-vingt-huit', 'constellations.', '« Vingt » est suivi de « huit » : il ne termine pas le nombre, donc il ne prend pas de s, quatre-vingt-huit.'),

    // Palier 3 : saisie, nombres plus longs
    N('a8-esp-301', 3, T, 'Les missions Apollo rapportent', '382', 'trois cent quatre-vingt-deux', 'kilogrammes de roches lunaires.', '« Cent » est suivi d\'autres nombres, et « vingt » est suivi de « deux » : aucun des deux ne prend de s.'),
    N('a8-esp-302', 3, T, 'La lumière voyage à près de', '300 000', 'trois cent mille', 'kilomètres par seconde.', '« Cent » est suivi de « mille » : il ne termine pas le nombre et ne prend pas de s. « Mille » reste invariable.'),
    N('a8-esp-303', 3, T, 'Le premier satellite, Spoutnik, part dans l\'espace en', '1957', 'mille neuf cent cinquante-sept', '.', '« Mille » ne change jamais, et « cent » est suivi de « cinquante-sept » : il ne prend pas de s.', { variants: ['dix-neuf cent cinquante-sept', 'dix-neuf-cent-cinquante-sept', 'mil neuf cent cinquante-sept', 'mil-neuf-cent-cinquante-sept'] }),
    N('a8-esp-304', 3, T, 'La station spatiale vole à environ', '28 000', 'vingt-huit mille', 'kilomètres à l\'heure.', 'Un trait d\'union relie « vingt » et « huit », et « mille » ne prend jamais de s : vingt-huit mille.'),
    N('a8-esp-305', 3, T, 'Une année sur Mars dure', '687', 'six cent quatre-vingt-sept', 'jours terrestres.', '« Cent » et « vingt » sont tous deux suivis d\'un autre nombre : ni l\'un ni l\'autre ne prend de s.'),
    N('a8-esp-306', 3, T, 'Sur sa carte du ciel, Emma a noté', '280', 'deux cent quatre-vingts', 'étoiles.', '« Cent » est suivi d\'un nombre : pas de s. « Vingt », multiplié par quatre, termine le nombre : il prend un s.'),
    N('a8-esp-307', 3, T, 'Vénus met', '243', 'deux cent quarante-trois', 'jours terrestres pour faire un tour sur elle-même.', '« Cent » est suivi de « quarante-trois » : pas de s. Un trait d\'union relie « quarante » et « trois ».'),
    N('a8-esp-308', 3, T, 'Le diamètre de la Lune mesure environ', '3 500', 'trois mille cinq cents', 'kilomètres.', '« Mille » ne prend jamais de s. « Cent », multiplié par cinq, termine le nombre : il prend un s.'),
    N('a8-esp-309', 3, T, 'L\'astronome Clyde Tombaugh découvre Pluton en', '1930', 'mille neuf cent trente', '.', '« Mille » reste invariable, et « cent » est suivi de « trente » : il ne prend pas de s.', { variants: ['dix-neuf cent trente', 'dix-neuf-cent-trente', 'mil neuf cent trente', 'mil-neuf-cent-trente'] }),
    N('a8-esp-310', 3, T, 'La fusée transporte', '1 200', 'mille deux cents', 'litres d\'eau pour la station.', 'On n\'écrit pas « un » devant « mille ». « Cent », multiplié par deux, termine le nombre : deux cents.', { variants: ['douze cents', 'douze-cents'] }),

    // Palier 4 : saisie, pièges (vingt et cent devant mille, et un, soixante et onze)
    N('a8-esp-401', 4, T, 'La Lune se trouve à environ', '384 000', 'trois cent quatre-vingt-quatre mille', 'kilomètres de la Terre.', '« Cent » et « vingt » sont suivis d\'autres nombres : pas de s. « Mille » ne prend jamais de s.'),
    N('a8-esp-402', 4, T, 'Ce soir, le planétarium accueille', '201', 'deux cent un', 'élèves.', '« Cent » est multiplié par deux, mais suivi de « un » : il ne prend pas de s, et on n\'ajoute pas « et ».'),
    N('a8-esp-403', 4, T, 'Chaque année, plus de', '200 000', 'deux cent mille', 'curieux visitent le musée de l\'espace.', 'Piège : « cent » est multiplié par deux, mais il est suivi de « mille » : il ne finit pas le nombre, donc pas de s. « Mille » reste invariable.'),
    N('a8-esp-404', 4, T, 'Le satellite prend', '80 000', 'quatre-vingt mille', 'photos de la Terre chaque année.', 'Piège : devant « mille », « vingt » ne termine pas le nombre. Il ne prend donc pas de s, quatre-vingt mille.'),
    N('a8-esp-405', 4, T, 'Le diamètre de Jupiter atteint environ', '140 000', 'cent quarante mille', 'kilomètres.', 'On n\'écrit pas « un » devant « cent », « cent » est suivi d\'un nombre, et « mille » est invariable.'),
    N('a8-esp-406', 4, T, 'Pour voir les comètes, ouvre ton livre à la page', '280', 'deux cent quatre-vingt', '.', 'Piège : ici le nombre donne un rang, la deux cent quatre-vingtième page. « Cent » et « vingt » ne prennent alors pas de s.'),
    N('a8-esp-407', 4, T, 'Cette étoile se trouve à', '71', 'soixante et onze', 'années-lumière de nous.', 'Comme « vingt et un », on écrit « soixante et onze » avec « et », sans trait d\'union. Depuis 1990, on peut aussi écrire soixante-et-onze.'),
    N('a8-esp-408', 4, T, 'Les ingénieurs vérifient', '21 600', 'vingt et un mille six cents', 'pièces de la sonde.', '« Vingt et un » s\'écrit avec « et », « mille » ne prend jamais de s, et « cent », multiplié par six et à la fin, prend un s.'),
    N('a8-esp-409', 4, T, 'Le vieux télescope de l\'observatoire fête cette année ses', '91', 'quatre-vingt-onze', 'ans.', 'Piège : on dit « soixante et onze », mais « quatre-vingt-onze », sans « et ». « Vingt » est suivi de « onze » : pas de s.'),
    N('a8-esp-410', 4, T, 'Le télescope spatial Hubble part en orbite en', '1990', 'mille neuf cent quatre-vingt-dix', '.', '« Cent » et « vingt » sont suivis d\'autres nombres : aucun des deux ne prend de s. « Mille » reste invariable.', { variants: ['dix-neuf cent quatre-vingt-dix', 'dix-neuf-cent-quatre-vingt-dix', 'mil neuf cent quatre-vingt-dix', 'mil-neuf-cent-quatre-vingt-dix'] })
  ]);
})();
