/** Thème voyages : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'voyages';
  const M = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const K = LettresBank.form('acc-11', 'mots-composes');
  const P12 = LettresBank.form('acc-12', 'pluriel-nom');
  const A12 = LettresBank.form('acc-12', 'accord-adj');
  const V12 = LettresBank.form('acc-12', 'sujet-verbe');
  const C12 = LettresBank.form('acc-12', 'chaine');
  const E12 = LettresBank.form('acc-12', 'pp-etre');
  const H12 = LettresBank.form('acc-12', 'pp-avoir');
  const L12 = LettresBank.form('acc-12', 'couleurs');
  const N12 = LettresBank.form('acc-12', 'nombres');
  const M12 = LettresBank.form('acc-12', 'tout-meme');
  const R12 = LettresBank.form('acc-12', 'pronominaux');
  const K12 = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 : QCM, « tout » devant un nom, « même » au sens de « pareil » ou « aussi »
    M('a9-voy-101', 1, T, 'Le train de Phileas Fogg roule', 'tout', 'toute', 'la nuit vers New York.', '« Nuit » est un nom féminin singulier : « tout » placé devant lui s\'accorde et devient « toute ».', ['tout', 'toutes', 'tous']),
    M('a9-voy-102', 1, T, '', 'tout', 'Tous', 'les étés, des milliers de touristes visitent Venise.', '« Étés » est un nom masculin pluriel : « tout » placé devant lui s\'accorde et devient « tous ».', ['Tout', 'Toute', 'Toutes']),
    M('a9-voy-103', 1, T, 'Mes cousins et moi avons les', 'même', 'mêmes', 'valises rouges.', 'Ici, « même » veut dire « pareil » et accompagne « valises », au pluriel : il prend un s, les mêmes valises.', ['même', 'mêmmes', 'mème']),
    M('a9-voy-104', 1, T, '', 'même', 'Même', 'les grands-parents ont adoré la randonnée en montagne.', 'Ici, « même » veut dire « aussi » : placé devant « les grands-parents », il ne change pas, pas de s.', ['Mêmes', 'Mème', 'Mêmme']),
    M('a9-voy-105', 1, T, 'Nous avons visité', 'tout', 'toutes', 'les grandes gares de Paris.', '« Gares » est un nom féminin pluriel : « tout » placé devant s\'accorde avec lui et devient « toutes ».', ['tout', 'toute', 'tous']),
    M('a9-voy-106', 1, T, 'Le guide connaît', 'tout', 'tous', 'les monuments de Rome.', '« Monuments » est un nom masculin pluriel : « tout » placé devant s\'accorde avec lui et devient « tous ».', ['tout', 'toute', 'toutes']),
    M('a9-voy-107', 1, T, 'Pendant', 'tout', 'tout', 'le voyage, Léo regarde le paysage par la fenêtre.', '« Voyage » est un nom masculin singulier : « tout » placé devant lui reste « tout », sans e ni s.', ['tous', 'toute', 'toutes']),
    M('a9-voy-108', 1, T, 'Au retour, nous prenons le', 'même', 'même', 'avion qu\'à l\'aller.', '« Même » veut dire « pareil » et accompagne « avion », au singulier : il reste « même », sans s.', ['mêmes', 'mème', 'meme']),
    M('a9-voy-109', 1, T, 'Phileas Fogg a voyagé', 'tout', 'toute', 'la journée en train.', '« Journée » est un nom féminin singulier : « tout » placé devant lui s\'accorde et devient « toute ».', ['tout', 'toutes', 'tous']),
    M('a9-voy-110', 1, T, 'Les deux randonneuses portent les', 'même', 'mêmes', 'chaussures de marche.', '« Même » veut dire « pareil » et accompagne « chaussures », au pluriel : il prend un s, les mêmes chaussures.', ['même', 'mème', 'mêmmes']),

    // Palier 2 : saisie, « tout » devant un nom et « même » au sens de « pareil » ou « aussi »
    M('a9-voy-201', 2, T, '', 'tout', 'Toute', 'la famille embarque dans le train pour Lyon.', '« Famille » est un nom féminin singulier : « tout » placé devant lui s\'accorde et devient « toute ».'),
    M('a9-voy-202', 2, T, 'Nous avons marché', 'tout', 'tout', 'le week-end dans les Alpes.', '« Week-end » est un nom masculin singulier : « tout » placé devant lui reste « tout », sans e ni s.'),
    M('a9-voy-203', 2, T, 'Sur cette ligne, un bus passe', 'tout', 'toutes', 'les dix minutes.', '« Minutes » est un nom féminin pluriel : « tout » placé devant s\'accorde avec lui et devient « toutes ».'),
    M('a9-voy-204', 2, T, 'Ma sœur et moi avons acheté les', 'même', 'mêmes', 'cartes postales à Paris.', '« Même » veut dire « pareil » et accompagne « cartes postales », au pluriel : il prend un s, les mêmes cartes.'),
    M('a9-voy-205', 2, T, '', 'même', 'Même', 'les pigeons de la place Saint-Marc semblent habitués aux touristes.', 'Ici, « même » veut dire « aussi » : placé devant « les pigeons », il ne change pas, pas de s.'),
    M('a9-voy-206', 2, T, 'À la gare, des voyageurs de', 'tout', 'tous', 'les pays se croisent.', '« Pays » est ici un nom masculin pluriel (« les pays ») : « tout » placé devant devient « tous ».'),
    M('a9-voy-207', 2, T, 'Chaque hiver, le marché de Noël de Strasbourg attire des visiteurs de', 'tout', 'toute', 'l\'Europe.', '« Europe » est un nom féminin singulier : devant « l\'Europe », « tout » s\'accorde et devient « toute ».'),
    M('a9-voy-208', 2, T, 'Les deux trains partent à la', 'même', 'même', 'heure, sur deux quais voisins.', '« Même » veut dire « pareil » et accompagne « heure », au singulier : il reste « même », sans s.'),
    M('a9-voy-209', 2, T, 'Les touristes photographient', 'tout', 'toutes', 'les fontaines de Rome.', '« Fontaines » est un nom féminin pluriel : « tout » placé devant s\'accorde avec lui et devient « toutes ».'),
    M('a9-voy-210', 2, T, 'Ces deux sentiers offrent les', 'même', 'mêmes', 'paysages magnifiques.', '« Même » veut dire « pareil » et accompagne « paysages », au pluriel : il prend un s, les mêmes paysages.'),

    // Palier 3 : saisie, « tout » devant un adjectif, « même » au sens de « aussi », « tous » pronom
    M('a9-voy-301', 3, T, 'La cabine du bateau est', 'tout', 'toute', 'petite mais très jolie.', 'Devant « petite », féminin qui commence par une consonne, « tout » (qui veut dire « très ») devient « toute ».'),
    M('a9-voy-302', 3, T, 'Le soir, la tour Eiffel est', 'tout', 'tout', 'illuminée.', 'Devant « illuminée », féminin qui commence par une voyelle, « tout » veut dire « entièrement » et ne change pas.'),
    M('a9-voy-303', 3, T, 'Les petites gares de campagne sont', 'tout', 'toutes', 'fleuries au printemps.', 'Devant « fleuries », féminin pluriel qui commence par une consonne, « tout » s\'accorde et devient « toutes ».'),
    M('a9-voy-304', 3, T, 'Dans le car, tout le monde chante,', 'même', 'même', 'les deux chauffeurs !', 'Ici, « même » veut dire « aussi » : placé devant « les deux chauffeurs », il ne change pas, pas de s.'),
    M('a9-voy-305', 3, T, 'Ma grand-mère est', 'tout', 'tout', 'heureuse de découvrir Lisbonne.', 'Le h de « heureuse » ne se prononce pas, comme une voyelle : devant lui, « tout » (très) ne change pas.'),
    M('a9-voy-306', 3, T, 'En Islande, on se baigne dehors,', 'même', 'même', 'en hiver, dans des sources chaudes.', 'Ici, « même » veut dire « aussi » et porte sur « en hiver » : dans ce sens, il ne change jamais.'),
    M('a9-voy-307', 3, T, 'Au sommet, Lucie est', 'tout', 'toute', 'fière de sa longue marche.', 'Devant « fière », féminin qui commence par une consonne, « tout » (qui veut dire « très ») devient « toute ».'),
    M('a9-voy-308', 3, T, 'Ce soir, les randonneurs dorment', 'tout', 'tous', 'dans le même refuge.', 'Ici, « tous » remplace « les randonneurs », masculin pluriel : il prend la marque du pluriel, tous.'),
    M('a9-voy-309', 3, T, 'Nos deux boussoles sont différentes, mais elles indiquent', 'tout', 'toutes', 'le nord.', 'Ici, « toutes » remplace « nos deux boussoles », féminin pluriel : il prend la marque du féminin pluriel.'),
    M('a9-voy-310', 3, T, '', 'tout', 'Toutes', 'ces montagnes enneigées se reflètent dans le lac.', '« Montagnes » est un nom féminin pluriel : « tout » placé devant « ces montagnes » devient « toutes ».'),

    // Palier 4 : saisie, pièges (voyelle, h muet, adjectif masculin pluriel, pronoms)
    M('a9-voy-401', 4, T, 'La statue de la Liberté est', 'tout', 'tout', 'entière recouverte de cuivre.', 'Devant « entière », féminin qui commence par une voyelle, « tout » veut dire « complètement » et ne change pas.'),
    M('a9-voy-402', 4, T, 'Devant les pyramides de Gizeh, Clara reste', 'tout', 'tout', 'étonnée.', 'Devant « étonnée », féminin qui commence par une voyelle, « tout » (qui veut dire « très ») ne change pas.'),
    M('a9-voy-403', 4, T, 'Les montagnes, les lacs,', 'même', 'même', 'les villages : tout est magnifique en Suisse.', 'Ici, « même » veut dire « aussi » : même devant un nom pluriel comme « les villages », il ne change pas.'),
    M('a9-voy-404', 4, T, 'Ma tante a fait le tour de l\'Europe', 'tout', 'toute', 'seule, en train.', 'Devant « seule », féminin qui commence par une consonne, « tout » (qui veut dire « très ») devient « toute ».'),
    M('a9-voy-405', 4, T, 'Ces cartes postales sont superbes : je les garde', 'tout', 'toutes', 'dans mon carnet.', 'Ici, « toutes » remplace « ces cartes postales », féminin pluriel : il prend la marque du féminin pluriel.'),
    M('a9-voy-406', 4, T, 'Les habitants', 'même', 'mêmes', 'de Venise se perdent parfois dans ses ruelles.', 'Placé juste après le nom, « même » veut dire « eux-mêmes » : il s\'accorde avec « les habitants », mêmes.'),
    M('a9-voy-407', 4, T, 'Le car traverse des villages', 'tout', 'tout', 'petits et très colorés.', 'Devant l\'adjectif « petits », « tout » veut dire « très » : devant un masculin, il ne change pas, même au pluriel.'),
    M('a9-voy-408', 4, T, 'Ton sac à dos ressemble au mien : nous avons acheté les', 'même', 'mêmes', 'à Lyon.', '« Les mêmes » remplace ton sac à dos et le mien, au pluriel : « même » veut dire « pareils » et prend un s.'),
    M('a9-voy-409', 4, T, '', 'tout', 'Tout', 'le long de la côte bretonne, on aperçoit des phares.', 'Devant « le long », nom masculin singulier, « tout » veut dire « sur toute la longueur » et reste « tout ».'),
    M('a9-voy-410', 4, T, 'Vue du sommet, la ville paraît', 'tout', 'tout', 'autre : minuscule et silencieuse.', '« Tout autre » veut dire « complètement différente » : « tout » porte sur l\'adjectif « autre », voyelle, et ne change pas.')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 : QCM, accord avec le sujet
    R('a10-voy-101', 1, T, 'Ce matin, les voyageuses se sont', 'lever', 'levées', 'très tôt pour prendre le train.', 'Le sujet « les voyageuses » est féminin pluriel : le participe de « se lever » s\'accorde avec lui, levées.', ['levé', 'levés', 'levée']),
    R('a10-voy-102', 1, T, 'Après la randonnée, Paul s\'est', 'reposer', 'reposé', 'au bord du lac.', 'Le sujet « Paul » est masculin singulier : le participe de « se reposer » reste « reposé », sans e ni s.', ['reposée', 'reposés', 'reposer']),
    R('a10-voy-103', 1, T, 'Les mouettes se sont', 'envoler', 'envolées', 'au passage du bateau.', 'Le sujet « les mouettes » est féminin pluriel : le participe de « s\'envoler » prend -es, envolées.', ['envolé', 'envolés', 'envoler']),
    R('a10-voy-104', 1, T, 'Dans le train de nuit, Inès s\'est', 'endormir', 'endormie', 'tout de suite.', 'Le sujet « Inès » est féminin singulier : le participe de « s\'endormir » prend un e, endormie.', ['endormi', 'endormis', 'endormit']),
    R('a10-voy-105', 1, T, 'Mes cousins se sont', 'promener', 'promenés', 'dans les rues de Lisbonne.', 'Le sujet « mes cousins » est masculin pluriel : le participe de « se promener » prend un s, promenés.', ['promené', 'promenées', 'promener']),
    R('a10-voy-106', 1, T, 'Pour jouer, la petite Zoé s\'est', 'cacher', 'cachée', 'derrière la grosse valise.', 'Le sujet « la petite Zoé » est féminin singulier : le participe de « se cacher » prend un e, cachée.', ['caché', 'cachés', 'cacher']),
    R('a10-voy-107', 1, T, 'À Rome, les visiteurs se sont', 'arrêter', 'arrêtés', 'devant la fontaine de Trevi.', 'Le sujet « les visiteurs » est masculin pluriel : le participe de « s\'arrêter » prend un s, arrêtés.', ['arrêté', 'arrêtées', 'arrêter']),
    R('a10-voy-108', 1, T, 'Dans l\'avion, mon grand-père s\'est', 'installer', 'installé', 'près du hublot.', 'Le sujet « mon grand-père » est masculin singulier : le participe de « s\'installer » reste « installé ».', ['installée', 'installés', 'installer']),
    R('a10-voy-109', 1, T, 'Les deux amies se sont', 'amuser', 'amusées', 'dans un grand parc de Barcelone.', 'Le sujet « les deux amies » est féminin pluriel : le participe de « s\'amuser » prend -es, amusées.', ['amusé', 'amusés', 'amuser']),
    R('a10-voy-110', 1, T, 'Le car s\'est', 'garer', 'garé', 'devant le château de Chambord.', 'Le sujet « le car » est masculin singulier : le participe de « se garer » reste « garé », sans e ni s.', ['garée', 'garés', 'garer']),

    // Palier 2 : saisie, accord avec le sujet
    R('a10-voy-201', 2, T, 'Ma mère s\'est', 'réveiller', 'réveillée', 'avant l\'aube pour voir le soleil se lever.', 'Le sujet « ma mère » est féminin singulier : le participe de « se réveiller » prend un e, réveillée.'),
    R('a10-voy-202', 2, T, 'Les marins se sont', 'préparer', 'préparés', 'pour la traversée de la Manche.', 'Le sujet « les marins » est masculin pluriel : le participe de « se préparer » prend un s, préparés.'),
    R('a10-voy-203', 2, T, 'Les hirondelles se sont', 'poser', 'posées', 'sur les fils, près de la gare.', 'Le sujet « les hirondelles » est féminin pluriel : le participe de « se poser » prend -es, posées.'),
    R('a10-voy-204', 2, T, 'Léa et sa sœur se sont', 'baigner', 'baignées', 'dans une petite crique en Corse.', 'Le sujet « Léa et sa sœur » est féminin pluriel : le participe de « se baigner » prend -es, baignées.'),
    R('a10-voy-205', 2, T, 'Le jeune guide s\'est', 'présenter', 'présenté', 'aux voyageurs du car.', 'Le sujet « le jeune guide » est masculin singulier : le participe de « se présenter » reste « présenté ».'),
    R('a10-voy-206', 2, T, 'Toute la classe s\'est', 'rassembler', 'rassemblée', 'sur le quai de la gare.', 'Le sujet « toute la classe » est féminin singulier : le participe de « se rassembler » prend un e.'),
    R('a10-voy-207', 2, T, 'En riant, mes parents se sont', 'perdre', 'perdus', 'dans les ruelles de Venise.', 'Le sujet « mes parents » est masculin pluriel : le participe de « se perdre » prend un s, perdus.'),
    R('a10-voy-208', 2, T, 'Les randonneuses se sont', 'asseoir', 'assises', 'pour admirer le paysage.', 'Le sujet « les randonneuses » est féminin pluriel : le participe de « s\'asseoir » prend -es, assises.'),
    R('a10-voy-209', 2, T, 'À Biarritz, ma tante s\'est', 'inscrire', 'inscrite', 'à un cours de surf.', 'Le sujet « ma tante » est féminin singulier : le participe de « s\'inscrire » devient « inscrite ».'),
    R('a10-voy-210', 2, T, 'Les montgolfières se sont', 'élever', 'élevées', 'au-dessus de la Cappadoce, en Turquie.', 'Le sujet « les montgolfières » est féminin pluriel : le participe de « s\'élever » prend -es, élevées.'),

    // Palier 3 : saisie, sujets à bien lire (nous, vous, tu, je, nom collectif, masculin et féminin)
    R('a10-voy-301', 3, T, 'Nous, les filles de l\'équipe, nous nous sommes', 'régaler', 'régalées', 'de pizzas à Naples.', '« Nous », ce sont « les filles de l\'équipe », féminin pluriel : le participe de « se régaler » prend -es.'),
    R('a10-voy-302', 3, T, 'Julie, tu t\'es', 'habituer', 'habituée', 'très vite au décalage horaire !', '« Tu », c\'est Julie, féminin singulier : le participe de « s\'habituer » prend un e, habituée.'),
    R('a10-voy-303', 3, T, 'Les garçons, vous vous êtes', 'dépêcher', 'dépêchés', 'pour ne pas rater le bus.', '« Vous », ce sont « les garçons », masculin pluriel : le participe de « se dépêcher » prend un s.'),
    R('a10-voy-304', 3, T, 'Moi, Hugo, je me suis', 'balader', 'baladé', 'sur les quais de la Seine.', '« Je », c\'est Hugo, masculin singulier : le participe de « se balader » reste « baladé », sans e ni s.'),
    R('a10-voy-305', 3, T, 'Au coucher du soleil, la caravane de chameaux s\'est', 'arrêter', 'arrêtée', 'près d\'une oasis.', 'Le chef du sujet est « la caravane », féminin singulier (pas « chameaux ») : le participe prend un e, arrêtée.'),
    R('a10-voy-306', 3, T, 'Au bout du quai, la foule s\'est', 'écarter', 'écartée', 'pour laisser passer le train.', '« La foule » désigne beaucoup de gens, mais c\'est un nom féminin singulier : le participe prend seulement un e.'),
    R('a10-voy-307', 3, T, 'Après le long vol, les hôtesses de l\'air se sont', 'reposer', 'reposées', 'à l\'hôtel.', 'Le sujet « les hôtesses de l\'air » est féminin pluriel : le participe de « se reposer » prend -es.'),
    R('a10-voy-308', 3, T, 'Vers midi, les nuages qui cachaient la cime du mont Blanc se sont', 'dissiper', 'dissipés', 'enfin.', 'Le sujet est « les nuages », masculin pluriel, loin du verbe (pas « la cime ») : le participe prend un s, dissipés.'),
    R('a10-voy-309', 3, T, 'Paul et Emma se sont', 'retrouver', 'retrouvés', 'devant la gare de Lyon.', 'Le sujet « Paul et Emma » réunit un garçon et une fille : le participe se met au masculin pluriel.'),
    R('a10-voy-310', 3, T, 'Lucie et Chloé, vous vous êtes bien', 'équiper', 'équipées', 'pour la randonnée.', '« Vous », ce sont Lucie et Chloé, féminin pluriel : le participe de « s\'équiper » prend -es.'),

    // Palier 4 : saisie, pièges (complément après le verbe, « se » qui veut dire « à soi », « que » placé avant)
    R('a10-voy-401', 4, T, 'Avant le pique-nique, Léa s\'est', 'laver', 'lavé', 'les mains au bord du ruisseau.', 'Léa a lavé quoi ? « les mains », placées après le verbe : le participe ne s\'accorde pas, lavé.'),
    R('a10-voy-402', 4, T, 'Au téléphone, les deux amies se sont', 'parler', 'parlé', 'de leur voyage en Grèce.', 'On parle À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Il n\'y a rien à accorder : parlé.'),
    R('a10-voy-403', 4, T, 'Sur le sentier, les randonneuses se sont', 'sourire', 'souri', 'en se croisant.', 'On sourit À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde pas : souri.'),
    R('a10-voy-404', 4, T, 'Tout l\'été, Nina et sa correspondante se sont', 'écrire', 'écrit', 'chaque semaine.', 'On écrit À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde pas : écrit.'),
    R('a10-voy-405', 4, T, 'À Marrakech, ma sœur s\'est', 'acheter', 'acheté', 'un joli foulard.', 'Ma sœur a acheté quoi ? « un joli foulard », placé après le verbe : le participe ne s\'accorde pas.'),
    R('a10-voy-406', 4, T, 'Les cartes postales qu\'elles se sont', 'envoyer', 'envoyées', 'sont arrivées en une semaine.', 'Elles ont envoyé quoi ? « que », mis pour « les cartes postales », placé avant : on accorde, envoyées.'),
    R('a10-voy-407', 4, T, 'Sur le pont du bateau, les deux capitaines se sont', 'serrer', 'serré', 'la main.', 'Ils ont serré quoi ? « la main », placée après le verbe : le participe ne s\'accorde pas, serré.'),
    R('a10-voy-408', 4, T, 'Toute la matinée, les trains se sont', 'succéder', 'succédé', 'sur la voie principale.', 'On succède À quelqu\'un : « se » veut dire « l\'un à l\'autre ». Le participe ne s\'accorde pas : succédé.'),
    R('a10-voy-409', 4, T, 'Les deux voyageuses se sont', 'demander', 'demandé', 'quel train prendre pour Milan.', 'On demande À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde pas : demandé.'),
    R('a10-voy-410', 4, T, 'Pour Noël, mes tantes se sont', 'offrir', 'offert', 'un voyage à Montréal.', 'Mes tantes ont offert quoi ? « un voyage », placé après le verbe : le participe ne s\'accorde pas.')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 : QCM, nom + nom ou adjectif + nom : les deux mots s'accordent
    K('a11-voy-101', 1, T, 'Ce train de nuit compte trois', 'wagon-lit', 'wagons-lits', 'pour les familles.', 'Deux noms, « wagon » et « lit » : chacun prend la marque du pluriel, des wagons-lits.', ['wagon-lits', 'wagons-lit', 'wagon-lit']),
    K('a11-voy-102', 1, T, 'Sur la Seine, les', 'bateau-mouche', 'bateaux-mouches', 'promènent les touristes.', 'Deux noms, « bateau » et « mouche » : chacun prend la marque du pluriel, des bateaux-mouches.', ['bateau-mouches', 'bateaux-mouche', 'bateaus-mouches']),
    K('a11-voy-103', 1, T, 'Le car passe trois', 'rond-point', 'ronds-points', 'avant d\'arriver au port.', 'Un adjectif, « rond », et un nom, « point » : les deux prennent un s, des ronds-points.', ['rond-points', 'ronds-point', 'rond-point']),
    K('a11-voy-104', 1, T, 'Les', 'cerf-volant', 'cerfs-volants', 'colorés dansent au-dessus de la plage de Berck.', 'Un nom, « cerf », et un adjectif, « volant » : les deux prennent un s, des cerfs-volants.', ['cerf-volants', 'cerfs-volant', 'cerf-volant']),
    K('a11-voy-105', 1, T, 'Au Costa Rica, on observe des', 'oiseau-mouche', 'oiseaux-mouches', 'près des fleurs.', 'Deux noms, « oiseau » et « mouche » : chacun prend la marque du pluriel, des oiseaux-mouches.', ['oiseau-mouches', 'oiseaux-mouche', 'oiseaus-mouches']),
    K('a11-voy-106', 1, T, 'Dans la grotte, des', 'chauve-souris', 'chauves-souris', 'dorment au plafond.', 'Un adjectif, « chauve », et un nom, « souris », qui finit déjà par s : seul « chauve » change, des chauves-souris.', ['chauve-souris', 'chauves-souri', 'chauve-sourie']),
    K('a11-voy-107', 1, T, 'Sur la place, deux', 'café-restaurant', 'cafés-restaurants', 'accueillent les touristes.', 'Deux noms, « café » et « restaurant » : chacun prend la marque du pluriel, des cafés-restaurants.', ['café-restaurants', 'cafés-restaurant', 'café-restaurant']),
    K('a11-voy-108', 1, T, 'Ce long train possède deux', 'wagon-restaurant', 'wagons-restaurants', 'pour les repas.', 'Deux noms, « wagon » et « restaurant » : chacun prend un s, des wagons-restaurants.', ['wagon-restaurants', 'wagons-restaurant', 'wagon-restaurant']),
    K('a11-voy-109', 1, T, 'Mes deux', 'grand-père', 'grands-pères', 'adorent relire Les Voyages de Gulliver.', 'Un adjectif, « grand », et un nom, « père » : les deux prennent un s, des grands-pères.', ['grand-pères', 'grands-père', 'grand-père']),
    K('a11-voy-110', 1, T, 'Au sommet de la tour, deux', 'longue-vue', 'longues-vues', 'permettent d\'admirer la ville.', 'Un adjectif, « longue », et un nom, « vue » : les deux prennent un s, des longues-vues.', ['longue-vues', 'longues-vue', 'longue-vue']),

    // Palier 2 : saisie, nom + nom ou adjectif + nom
    K('a11-voy-201', 2, T, 'Mes deux', 'grand-mère', 'grands-mères', 'partent en croisière sur le Danube.', 'Un adjectif, « grand », et un nom, « mère » : les deux prennent un s, des grands-mères.', { variants: ['grand-mères'] }),
    K('a11-voy-202', 2, T, 'Dans cet hôtel, les chambres ont des', 'coffre-fort', 'coffres-forts', 'pour ranger les passeports.', 'Un nom, « coffre », et un adjectif, « fort » : les deux prennent un s, des coffres-forts.'),
    K('a11-voy-203', 2, T, 'Les', 'rouge-gorge', 'rouges-gorges', 'chantent le long du sentier de randonnée.', 'Un adjectif, « rouge », et un nom, « gorge » : les deux prennent un s, des rouges-gorges.'),
    K('a11-voy-204', 2, T, 'Au marché de Nice, on achète des', 'chou-fleur', 'choux-fleurs', 'pour la soupe du soir.', 'Deux noms : « chou » prend un x (comme bijou, caillou) et « fleur » un s, des choux-fleurs.'),
    K('a11-voy-205', 2, T, 'Mes deux', 'belle-sœur', 'belles-sœurs', 'nous rejoignent à Madrid.', 'Un adjectif, « belle », et un nom, « sœur » : les deux prennent un s, des belles-sœurs.'),
    K('a11-voy-206', 2, T, 'Dans les fermes de Normandie, les', 'basse-cour', 'basses-cours', 'sont pleines de poules.', 'Un adjectif, « basse », et un nom, « cour » : les deux prennent un s, des basses-cours.'),
    K('a11-voy-207', 2, T, 'Notre chambre d\'hôtel a deux', 'porte-fenêtre', 'portes-fenêtres', 'qui donnent sur la mer.', 'Ici, « porte » est un nom (une porte qui est aussi une fenêtre) : les deux noms prennent un s.'),
    K('a11-voy-208', 2, T, 'Ma grand-mère emmène ses trois', 'petit-fils', 'petits-fils', 'visiter Londres.', 'Un adjectif, « petit », et un nom, « fils », qui finit déjà par s : seul « petit » change, petits-fils.'),
    K('a11-voy-209', 2, T, 'À l\'aéroport, deux', 'avion-cargo', 'avions-cargos', 'chargent des colis.', 'Deux noms, « avion » et « cargo » : chacun prend la marque du pluriel, des avions-cargos.'),
    K('a11-voy-210', 2, T, 'En Australie, les', 'oiseau-lyre', 'oiseaux-lyres', 'imitent les sons de la forêt.', 'Deux noms, « oiseau » (qui prend un x) et « lyre » : chacun prend la marque du pluriel.'),

    // Palier 3 : saisie, verbe ou petit mot invariable + nom
    K('a11-voy-301', 3, T, 'À New York, les', 'gratte-ciel', 'gratte-ciel', 'brillent toute la nuit.', '« Gratte » est un verbe et il n\'y a qu\'un ciel : rien ne change. Depuis 1990, on admet aussi gratte-ciels.', { variants: ['gratte-ciels'] }),
    K('a11-voy-302', 3, T, 'Au souk de Marrakech, nous avons acheté deux', 'porte-monnaie', 'porte-monnaie', 'en cuir.', '« Porte » est un verbe et « monnaie » reste au singulier : des porte-monnaie. Depuis 1990, porte-monnaies aussi.', { variants: ['porte-monnaies', 'portemonnaies'] }),
    K('a11-voy-303', 3, T, 'Dans la gare, des', 'haut-parleur', 'haut-parleurs', 'annoncent le départ du train.', '« Haut » veut dire ici « fort » et ne change pas ; seul le nom « parleur » prend un s, des haut-parleurs.', { variants: ['hautparleurs'] }),
    K('a11-voy-304', 3, T, 'Nous avons passé deux', 'après-midi', 'après-midi', 'à la plage de Biarritz.', '« Après » est un petit mot invariable : des après-midi. Depuis 1990, on peut aussi écrire des après-midis.', { variants: ['après-midis'] }),
    K('a11-voy-305', 3, T, 'Les', 'garde-fou', 'garde-fous', 'du belvédère protègent les promeneurs.', '« Garde » est ici un verbe et ne change pas ; seul « fou » prend un s, des garde-fous.'),
    K('a11-voy-306', 3, T, 'Dans les sacs de camping, on glisse des', 'ouvre-boîte', 'ouvre-boîtes', 'et des gourdes.', '« Ouvre » est un verbe et ne change pas ; seul le nom « boîte » prend un s, des ouvre-boîtes.'),
    K('a11-voy-307', 3, T, 'Les vacanciers achètent des', 'porte-bonheur', 'porte-bonheur', 'en forme de trèfle.', '« Porte » est un verbe et « bonheur » reste au singulier : des porte-bonheur. Depuis 1990, porte-bonheurs aussi.', { variants: ['porte-bonheurs'] }),
    K('a11-voy-308', 3, T, 'Dans les vieux chalets, les', 'garde-manger', 'garde-manger', 'gardent le fromage au frais.', '« Garde » vient du verbe « garder », et « le manger » (la nourriture) ne change pas : des garde-manger. Depuis 1990, on admet aussi des garde-mangers.', { variants: ['garde-mangers'] }),
    K('a11-voy-309', 3, T, 'Au col du Galibier, les', 'pare-brise', 'pare-brise', 'des voitures sont couverts de neige.', '« Pare » est un verbe et « brise » reste au singulier : des pare-brise. Depuis 1990, on admet aussi pare-brises.', { variants: ['pare-brises'] }),
    K('a11-voy-310', 3, T, 'Aux îles Canaries, des', 'sous-marin', 'sous-marins', 'emmènent les touristes voir les poissons.', '« Sous » est un petit mot qui ne change jamais ; seul « marin » prend un s, des sous-marins.'),

    // Palier 4 : saisie, pièges (complément au singulier, mots qui ne changent pas)
    K('a11-voy-401', 4, T, 'Le musée du Louvre abrite de nombreux', 'chef-d\'œuvre', 'chefs-d\'œuvre', 'du monde entier.', 'Ce sont des chefs d\'une œuvre : seul « chef » prend un s, « d\'œuvre » ne change pas, des chefs-d\'œuvre.'),
    K('a11-voy-402', 4, T, 'Avant de partir, Mamie achète des', 'timbre-poste', 'timbres-poste', 'pour ses cartes postales.', 'Ce sont des timbres pour la poste : seul « timbre » prend un s, « poste » reste au singulier.'),
    K('a11-voy-403', 4, T, 'Sur l\'autoroute, on fait le plein dans les', 'station-service', 'stations-service', 'des aires de repos.', 'Ce sont des stations où l\'on rend service : seul « station » prend un s, « service » reste au singulier.', { variants: ['stations-services'] }),
    K('a11-voy-404', 4, T, 'Sur le lac de Côme, des', 'hors-bord', 'hors-bord', 'filent sur l\'eau.', '« Hors » est un petit mot invariable et « bord » reste au singulier : des hors-bord. Depuis 1990, hors-bords aussi.', { variants: ['hors-bords'] }),
    K('a11-voy-405', 4, T, 'Les', 'lève-tôt', 'lève-tôt', 'du groupe admirent le lever du soleil sur Angkor.', '« Lève » est un verbe et « tôt » un mot qui ne change jamais : aucun des deux ne prend de s, des lève-tôt.'),
    K('a11-voy-406', 4, T, 'Dans les', 'arrière-boutique', 'arrière-boutiques', 'des souks, des artisans fabriquent des lanternes.', '« Arrière » veut dire « derrière » et ne change pas ; seul le nom « boutique » prend un s.'),
    K('a11-voy-407', 4, T, 'Dans le train de nuit, les', 'nouveau-né', 'nouveau-nés', 'dorment dans les bras de leurs parents.', 'Ici, « nouveau » veut dire « nouvellement » (nés depuis peu) : il ne change pas ; seul « né » prend un s, des nouveau-nés.'),
    K('a11-voy-408', 4, T, 'Chaque', 'wagon-lit', 'wagon-lit', 'de ce train possède quatre couchettes.', 'Après « chaque », on parle des wagons un par un : le nom composé reste au singulier, wagon-lit.'),
    K('a11-voy-409', 4, T, 'À Hanoï, des milliers de', 'deux-roues', 'deux-roues', 'circulent dans les rues.', 'Un « deux-roues » a déjà deux roues : le mot finit par s au singulier comme au pluriel, rien ne change.'),
    K('a11-voy-410', 4, T, 'Au Canada, les', 'chasse-neige', 'chasse-neige', 'dégagent les routes en hiver.', '« Chasse » est un verbe et « neige » reste au singulier : des chasse-neige. Depuis 1990, chasse-neiges aussi.', { variants: ['chasse-neiges'] })
  ]);

  LettresBank.add('acc-12', [
    // Palier 1 : QCM, toutes les cartes
    P12('a12-voy-101', 1, T, 'Au kiosque de la gare, on vend des', 'journal', 'journaux', 'du monde entier.', 'Après « des », le nom est au pluriel ; les noms en -al font -aux : un journal, des journaux.', ['journals', 'journal', 'journeaux']),
    A12('a12-voy-102', 1, T, 'Les plages', 'blanc', 'blanches', 'des Seychelles attirent de nombreux plongeurs.', 'L\'adjectif parle de « les plages », féminin pluriel : blanc devient blanche, puis prend un s.', ['blanc', 'blancs', 'blanche']),
    V12('a12-voy-103', 1, T, 'Les voyageurs', 'attendre', 'attendent', 'le train de huit heures sur le quai.', 'Le sujet « les voyageurs » est au pluriel : au présent, le verbe prend -ent, ils attendent.', ['attend', 'attends', 'attendre']),
    E12('a12-voy-104', 1, T, 'Les skieuses sont', 'arriver', 'arrivées', 'au chalet en fin de journée.', 'Avec « être », le participe s\'accorde avec le sujet « les skieuses », féminin pluriel : arrivées.', ['arrivé', 'arrivés', 'arriver']),
    H12('a12-voy-105', 1, T, 'Ce matin, Emma a', 'acheter', 'acheté', 'des billets pour Venise.', 'Avec « avoir », Emma a acheté quoi ? « des billets », placés après le verbe : pas d\'accord, acheté.', ['achetée', 'achetés', 'acheter']),
    L12('a12-voy-106', 1, T, 'Dans le désert du Namib, les dunes', 'orange', 'orange', 'brillent au soleil.', '« Orange » est d\'abord le nom d\'un fruit : comme couleur, il ne change pas, même avec « les dunes ».', ['oranges', 'orangent', 'orangés']),
    N12('a12-voy-107', 1, T, 'Pour atteindre le belvédère, nous montons', '200', 'deux cents', 'marches.', '« Cent » est multiplié par deux et finit le nombre : il prend un s, deux cents.', ['deux cent', 'deux centes', 'deu cents']),
    M12('a12-voy-108', 1, T, 'Nous avons visité', 'tout', 'tous', 'les grands châteaux de la Loire.', '« Châteaux » est un nom masculin pluriel : « tout » placé devant s\'accorde avec lui et devient « tous ».', ['tout', 'toute', 'toutes']),
    R12('a12-voy-109', 1, T, 'Au printemps, les cigognes se sont', 'installer', 'installées', 'sur les toits de l\'Alsace.', 'Le sujet « les cigognes » est féminin pluriel : le participe de « s\'installer » prend -es, installées.', ['installé', 'installés', 'installer']),
    K12('a12-voy-110', 1, T, 'Mes deux', 'beau-frère', 'beaux-frères', 'nous attendent à l\'aéroport de Montréal.', 'Un adjectif, « beau » (qui prend un x), et un nom, « frère » : les deux s\'accordent, des beaux-frères.', ['beau-frères', 'beaux-frère', 'beaus-frères']),

    // Palier 2 : saisie, toutes les cartes
    C12('a12-voy-201', 2, T, 'Les', 'petit', 'petites', 'rues de Lisbonne montent vers le château.', 'L\'adjectif placé avant parle de « rues », féminin pluriel : on ajoute -es, les petites rues.'),
    P12('a12-voy-202', 2, T, 'Sur la route du col, nous traversons trois', 'tunnel', 'tunnels', 'creusés dans la roche.', 'Après « trois », il y a plusieurs tunnels : le nom est au pluriel et prend un s.'),
    V12('a12-voy-203', 2, T, 'Toi, tu', 'préparer', 'prépares', 'ta valise la veille du départ.', 'Le sujet est « tu » : au présent, le verbe en -er prend -es, tu prépares.'),
    E12('a12-voy-204', 2, T, 'Mes deux sœurs sont', 'partir', 'parties', 'en Écosse pour les vacances.', 'Avec « être », le participe s\'accorde avec le sujet « mes deux sœurs », féminin pluriel : parties.'),
    H12('a12-voy-205', 2, T, 'Pendant les vacances, nous avons', 'prendre', 'pris', 'beaucoup de photos à Rome.', 'Avec « avoir », nous avons pris quoi ? « beaucoup de photos », placées après le verbe : pas d\'accord, pris.'),
    L12('a12-voy-206', 2, T, 'Les maisons basques ont souvent des volets', 'vert foncé', 'vert foncé', 'ou rouges.', '« Vert foncé » est une couleur faite de deux mots : elle ne change pas, même avec « des volets ».'),
    N12('a12-voy-207', 2, T, 'Ce train relie les deux villes en', '80', 'quatre-vingts', 'minutes.', '« Vingt » est multiplié par quatre et finit le nombre : il prend un s, quatre-vingts.'),
    M12('a12-voy-208', 2, T, '', 'tout', 'Toutes', 'les fenêtres du train donnent sur la mer.', '« Fenêtres » est un nom féminin pluriel : « tout » placé devant s\'accorde avec lui et devient « toutes ».'),
    R12('a12-voy-209', 2, T, 'Ma correspondante allemande s\'est', 'présenter', 'présentée', 'en français.', 'Le sujet « ma correspondante » est féminin singulier : le participe de « se présenter » prend un e.'),
    K12('a12-voy-210', 2, T, 'Mes deux', 'demi-sœur', 'demi-sœurs', 'm\'envoient des cartes postales de Grèce.', '« Demi » placé devant le nom ne change jamais ; seul le nom « sœur » prend un s, des demi-sœurs.'),

    // Palier 3 : saisie, phrases plus riches
    C12('a12-voy-301', 3, T, 'Le groupe de randonneurs', 'suivre', 'suit', 'le sentier jusqu\'au refuge.', 'Le chef du sujet est « le groupe », au singulier (pas « randonneurs ») : le verbe est au singulier, il suit.'),
    A12('a12-voy-302', 3, T, 'Les pyramides de Gizeh sont très', 'ancien', 'anciennes', ': elles ont environ 4 500 ans.', 'L\'adjectif parle de « les pyramides », féminin pluriel : ancien double son n au féminin, anciennes.'),
    V12('a12-voy-303', 3, T, 'Dans ce petit port, les pêcheurs nous', 'vendre', 'vendent', 'leurs poissons du jour.', '« Nous » veut dire ici « à nous » : ce n\'est pas le sujet. Le sujet est « les pêcheurs », au pluriel : ils vendent.'),
    E12('a12-voy-304', 3, T, 'Nous, les filles de la chorale, nous sommes', 'aller', 'allées', 'chanter à Prague.', '« Nous », ce sont « les filles de la chorale », féminin pluriel : avec « être », on écrit allées.'),
    H12('a12-voy-305', 3, T, 'La lettre que Tom a', 'écrire', 'écrite', 'depuis Dakar est enfin arrivée.', 'Tom a écrit quoi ? « que », mis pour « la lettre », placé avant « avoir » : on accorde, écrite.'),
    L12('a12-voy-306', 3, T, 'Au Japon, on admire les fleurs', 'rose', 'roses', 'des cerisiers.', '« Rose » vient d\'une fleur, mais fait partie des couleurs qui s\'accordent : les fleurs roses.'),
    N12('a12-voy-307', 3, T, 'Notre voyage en train couvre', '1280', 'mille deux cent quatre-vingts', 'kilomètres.', '« Mille » ne change pas, « cent » est suivi d\'un nombre : pas de s ; « vingt » finit le nombre : quatre-vingts.', { variants: ['douze cent quatre-vingts', 'douze-cent-quatre-vingts'] }),
    M12('a12-voy-308', 3, T, '', 'même', 'Même', 'les voyageurs pressés s\'arrêtent pour écouter le pianiste de la gare.', 'Ici, « même » veut dire « aussi » : placé devant « les voyageurs », il ne change pas, pas de s.'),
    R12('a12-voy-309', 3, T, 'Lina et moi, Sarah, nous nous sommes', 'perdre', 'perdues', 'dans le métro de Tokyo.', '« Nous », ce sont Lina et Sarah, deux filles, féminin pluriel : le participe de « se perdre » prend -es, perdues.'),
    K12('a12-voy-310', 3, T, 'Les', 'pont-levis', 'ponts-levis', 'des châteaux forts s\'abaissent devant les visiteurs.', '« Pont » prend un s ; « levis » finit déjà par s et ne change pas : des ponts-levis.'),

    // Palier 4 : saisie, pièges mélangés
    C12('a12-voy-401', 4, T, 'Au-dessus des montagnes', 'voler', 'volent', 'deux grands aigles royaux.', 'Qui est-ce qui vole ? « deux grands aigles », placés après le verbe : au pluriel, il prend -ent.'),
    A12('a12-voy-402', 4, T, 'Le sac et la valise de Lou sont', 'lourd', 'lourds', 'pour ses petits bras.', 'Un nom masculin (« le sac ») et un nom féminin (« la valise ») : l\'adjectif se met au masculin pluriel.'),
    V12('a12-voy-403', 4, T, 'Mon frère et ma cousine', 'prendre', 'prennent', 'le bateau pour la Corse.', 'Deux sujets, « mon frère et ma cousine », font « ils » : au présent, prendre donne « ils prennent ».'),
    E12('a12-voy-404', 4, T, 'Ma mère et mon oncle sont', 'venir', 'venus', 'nous chercher à la gare.', 'Le sujet réunit un nom féminin et un nom masculin : avec « être », le participe va au masculin pluriel.'),
    H12('a12-voy-405', 4, T, 'Ces montagnes, nous les avons', 'voir', 'vues', 'depuis le hublot de l\'avion.', 'Nous avons vu quoi ? « les », mis pour « ces montagnes », placé avant « avoir » : on accorde, vues.'),
    L12('a12-voy-406', 4, T, 'Les randonneurs portent des chaussures', 'marron', 'marron', 'et des chaussettes rouges.', '« Marron » est d\'abord le nom d\'un fruit : comme couleur, il ne change pas, même au pluriel.'),
    N12('a12-voy-407', 4, T, 'Ce refuge de montagne se trouve à', '2400', 'deux mille quatre cents', 'mètres d\'altitude.', '« Mille » ne prend jamais de s ; « cent », multiplié par quatre, finit le nombre : quatre cents.'),
    M12('a12-voy-408', 4, T, 'La petite île est', 'tout', 'tout', 'entourée de récifs de corail.', 'Devant « entourée », féminin qui commence par une voyelle, « tout » veut dire « complètement » et ne change pas.'),
    R12('a12-voy-409', 4, T, 'Avant la visite, les deux guides se sont', 'téléphoner', 'téléphoné', 'pour tout organiser.', 'On téléphone À quelqu\'un : « se » veut dire « l\'un à l\'autre ». Le participe ne s\'accorde pas.'),
    K12('a12-voy-410', 4, T, 'Sous la pluie de Londres, les', 'essuie-glace', 'essuie-glaces', 'du taxi balaient le pare-brise.', '« Essuie » est un verbe et ne change pas ; seul le nom « glace » prend un s, des essuie-glaces.')
  ]);
})();
