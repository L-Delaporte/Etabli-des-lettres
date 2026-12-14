/** Thème espace : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'espace';
  const M = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const W = LettresBank.form('acc-11', 'mots-composes');
  const P = LettresBank.form('acc-12', 'pluriel-nom');
  const A = LettresBank.form('acc-12', 'accord-adj');
  const V = LettresBank.form('acc-12', 'sujet-verbe');
  const C = LettresBank.form('acc-12', 'chaine');
  const E = LettresBank.form('acc-12', 'pp-etre');
  const H = LettresBank.form('acc-12', 'pp-avoir');
  const K = LettresBank.form('acc-12', 'couleurs');
  const N = LettresBank.form('acc-12', 'nombres');
  const Z = LettresBank.form('acc-12', 'tout-meme');
  const S = LettresBank.form('acc-12', 'pronominaux');
  const X = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 : QCM, « tout » devant un nom, « même » au sens de « pareil » ou « aussi »
    M('a9-esp-101', 1, T, 'Sur la station spatiale, les astronautes travaillent', 'tout', 'toute', 'la journée.', '« Tout » est devant le nom « la journée », féminin singulier : il s\'accorde avec lui et devient « toute ».', ['tout', 'toutes', 'tous']),
    M('a9-esp-102', 1, T, '', 'tout', 'Tous', 'les soirs, Léo observe les étoiles avec ses jumelles.', '« Tout » est devant le nom « les soirs », masculin pluriel : il s\'accorde avec lui et s\'écrit « tous ».', ['Tout', 'Toute', 'Toutes']),
    M('a9-esp-103', 1, T, 'Le télescope photographie', 'tout', 'toutes', 'les planètes visibles cette nuit.', '« Tout » est devant le nom « les planètes », féminin pluriel : il s\'accorde avec lui et devient « toutes ».', ['tout', 'tous', 'toute']),
    M('a9-esp-104', 1, T, 'Pour le carnaval, les jumelles portent les', 'même', 'mêmes', 'combinaisons d\'astronaute.', 'Ici, « même » veut dire « pareil » et se place devant le nom « combinaisons », au pluriel : il prend un s.', ['même', 'mèmes', 'memes']),
    M('a9-esp-105', 1, T, '', 'même', 'Même', 'les plus petits élèves reconnaissent la Grande Ourse.', '« Même » veut dire « aussi » et se place devant « les plus petits élèves » : dans ce sens, il ne change pas.', ['Mêmes', 'Mèmes', 'Memes']),
    M('a9-esp-106', 1, T, 'La fusée emporte', 'tout', 'tous', 'les colis pour la station.', '« Tout » est devant le nom « les colis », masculin pluriel : il s\'accorde avec lui et devient « tous ».', ['tout', 'toute', 'toutes']),
    M('a9-esp-107', 1, T, 'Mars et la Terre ne tournent pas à la', 'même', 'même', 'vitesse autour du Soleil.', 'Ici, « même » veut dire « pareille » et se place devant le nom « vitesse », au singulier : il ne prend pas de s.', ['mêmes', 'mème', 'meme']),
    M('a9-esp-108', 1, T, 'Ce soir, la pleine Lune éclaire', 'tout', 'tout', 'le jardin de l\'observatoire.', '« Tout » est devant le nom « le jardin », masculin singulier : il garde sa forme de départ, « tout ».', ['tous', 'toute', 'toutes']),
    M('a9-esp-109', 1, T, 'Mes cousins et moi regardons les', 'même', 'mêmes', 'dessins du Petit Prince.', 'Ici, « même » veut dire « pareil » et se place devant le nom « dessins », au pluriel : il prend un s, mêmes.', ['même', 'mêmmes', 'mèmes']),
    M('a9-esp-110', 1, T, 'Ce documentaire raconte', 'tout', 'toute', 'l\'histoire de la conquête spatiale.', '« Tout » est devant le nom « l\'histoire », féminin singulier : il s\'accorde avec lui et prend un e, toute.', ['tout', 'tous', 'toutes']),

    // Palier 2 : saisie, cas simples
    M('a9-esp-201', 2, T, 'Sur la station, les astronautes font du sport', 'tout', 'tous', 'les jours pour garder leurs muscles.', '« Tout » est devant le nom « les jours », masculin pluriel : il s\'accorde avec lui et devient « tous ».'),
    M('a9-esp-202', 2, T, 'Ma petite sœur connaît le nom de', 'tout', 'toutes', 'les planètes du système solaire.', '« Tout » est devant le nom « les planètes », féminin pluriel : il s\'accorde avec lui et devient « toutes ».'),
    M('a9-esp-203', 2, T, 'Les deux télescopes observent la', 'même', 'même', 'galaxie depuis deux pays différents.', '« Même » veut dire « pareille » et se place devant le nom « galaxie », au singulier : il reste « même », sans s.'),
    M('a9-esp-204', 2, T, 'Le jour du lancement,', 'tout', 'toute', 'l\'école regarde la fusée sur grand écran.', '« Tout » est devant le nom « l\'école » : l\'apostrophe cache le déterminant, mais on dit « une école », féminin singulier, donc « toute ».'),
    M('a9-esp-205', 2, T, 'Pendant la nuit des étoiles,', 'tout', 'tout', 'le village éteint ses lumières.', '« Tout » est devant le nom « le village », masculin singulier : il ne change pas et reste « tout ».'),
    M('a9-esp-206', 2, T, '', 'même', 'Même', 'mon grand-père veut regarder la comète au télescope.', '« Même » veut dire « aussi » et se place devant « mon grand-père » : dans ce sens, il ne s\'accorde pas.'),
    M('a9-esp-207', 2, T, 'Mars et Vénus n\'ont pas les', 'même', 'mêmes', 'couleurs dans le ciel du soir.', 'Ici, « même » veut dire « pareil » et se place devant le nom « couleurs », au pluriel : il prend un s.'),
    M('a9-esp-208', 2, T, 'Après sa conférence, l\'astronaute signe', 'tout', 'toutes', 'les cartes postales des élèves.', '« Tout » est devant le nom « les cartes postales », féminin pluriel : il s\'accorde avec lui et devient « toutes ».'),
    M('a9-esp-209', 2, T, 'Mon frère construit un', 'tout', 'tout', 'petit robot qui roule comme un rover martien.', '« Tout » veut dire « très » devant l\'adjectif « petit » : devant un masculin, il ne change pas.'),
    M('a9-esp-210', 2, T, 'Cette lunette est si bonne qu\'on voit', 'même', 'même', 'les anneaux de Saturne.', 'Ici, « même » veut dire « aussi » : il est placé devant « les anneaux » et ne prend pas de s.'),

    // Palier 3 : saisie, « tout » devant un adjectif ou un adverbe, « même » dans les deux sens
    M('a9-esp-301', 3, T, 'Les astronomes repèrent de', 'tout', 'toutes', 'petites lunes autour de Jupiter.', '« Tout » veut dire « très » devant « petites », féminin pluriel qui commence par une consonne : il s\'accorde, toutes.'),
    M('a9-esp-302', 3, T, 'La galaxie', 'tout', 'tout', 'entière tient sur la photo du télescope.', '« Tout » veut dire « entièrement » devant « entière », un féminin qui commence par une voyelle : il ne change pas.'),
    M('a9-esp-303', 3, T, 'Vues au télescope, ces nébuleuses sont', 'tout', 'tout', 'aussi belles que sur les photos.', '« Tout » veut dire « très » devant l\'adverbe « aussi » : devant un adverbe, il ne change jamais, même si « nébuleuses » est féminin pluriel.'),
    M('a9-esp-304', 3, T, 'Sur la station, les astronautes voient', 'même', 'même', 'seize levers de soleil par jour.', 'Ici, « même » veut dire « et en plus », « aussi » : placé devant « seize levers », il ne change pas.'),
    M('a9-esp-305', 3, T, 'Dans la station, les astronautes dorment', 'même', 'même', 'debout, attachés au mur de leur cabine.', 'Ici, « même » veut dire « aussi », « jusqu\'à » : il ne se rapporte pas à « les astronautes » et ne prend donc pas de s.'),
    M('a9-esp-306', 3, T, 'Après leur nuit d\'observation, les deux astronomes rentrent', 'tout', 'toutes', 'fatiguées au petit matin.', '« Tout » veut dire « très » devant « fatiguées », féminin pluriel qui commence par une consonne : il s\'accorde, toutes.'),
    M('a9-esp-307', 3, T, 'Pour ses premiers tours de roue, le robot avance', 'tout', 'tout', 'doucement sur le sol martien.', '« Tout » veut dire « très » devant « doucement », qui n\'est ni un nom ni un adjectif féminin : il ne change pas.'),
    M('a9-esp-308', 3, T, 'Le soir de la fête, la fusée du musée est', 'tout', 'tout', 'illuminée.', '« Tout » veut dire « entièrement » devant « illuminée », un féminin qui commence par une voyelle : il reste « tout ».'),
    M('a9-esp-309', 3, T, 'Cette nuit, les étoiles filantes passent', 'tout', 'tout', 'près de l\'horizon.', '« Tout » veut dire « très » devant l\'adverbe « près » : il ne change pas, même si le sujet « les étoiles filantes » est au pluriel.'),
    M('a9-esp-310', 3, T, 'Depuis des milliers d\'années, marins et astronomes observent les', 'même', 'mêmes', 'étoiles pour trouver leur chemin.', 'Ici, « même » veut dire « pareil » et se place devant le nom « étoiles », au pluriel : il prend un s, mêmes.'),

    // Palier 4 : saisie, pièges
    M('a9-esp-401', 4, T, 'Dans le ciel du soir, la comète et la Lune semblent', 'tout', 'toutes', 'proches l\'une de l\'autre.', '« Tout » veut dire « très » devant « proches » : la comète et la Lune sont féminines et « proches » commence par une consonne, donc « toutes ».'),
    M('a9-esp-402', 4, T, 'Une heure avant l\'éclipse, la classe est', 'tout', 'tout', 'excitée.', '« Tout » veut dire « très » devant « excitée », un féminin qui commence par une voyelle : il reste « tout ».'),
    M('a9-esp-403', 4, T, 'Mon télescope et celui de Léa sont les', 'même', 'mêmes', '.', '« Les mêmes » veut dire « pareils » et remplace le nom « télescopes », au pluriel : « même » prend donc un s.'),
    M('a9-esp-404', 4, T, 'Les trois garçons du club sont', 'tout', 'tous', 'venus à la nuit des étoiles.', '« Tous » remplace ici « les trois garçons », masculin pluriel : on écrit « tous », comme dans « ils sont tous là ».'),
    M('a9-esp-405', 4, T, 'Pour la nuit des étoiles,', 'tout', 'tout', 'le monde apporte une couverture.', '« Tout » est devant « le monde », masculin singulier : même si on parle de beaucoup de gens, on écrit « tout ».'),
    M('a9-esp-406', 4, T, 'Ces fusées reviennent se poser, et les ingénieurs réutilisent', 'même', 'même', 'leurs moteurs.', 'Ici, « même » veut dire « aussi » : il est devant « leurs moteurs », mais il ne s\'accorde pas avec eux, pas de s.'),
    M('a9-esp-407', 4, T, 'En voyant les anneaux de Saturne pour la première fois, Lina est', 'tout', 'tout', 'heureuse.', '« Heureuse » commence par un h muet, qu\'on ne prononce pas : comme devant une voyelle, « tout » reste invariable.'),
    M('a9-esp-408', 4, T, 'Le guide parle à', 'tout', 'tous', 'ceux qui veulent regarder dans le télescope.', '« Tout » est devant « ceux », un petit mot masculin pluriel : il s\'accorde avec lui et devient « tous ».'),
    M('a9-esp-409', 4, T, 'Les deux sœurs astronautes ont la', 'même', 'même', 'passion pour les étoiles.', '« Même » s\'accorde avec le nom « passion », au singulier, et non avec « les deux sœurs » : pas de s.'),
    M('a9-esp-410', 4, T, 'De', 'tout', 'tout', 'petits cailloux de la Lune sont exposés au musée.', '« Tout » veut dire « très » devant l\'adjectif « petits » : devant un masculin, il ne change pas, même au pluriel.')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 : QCM, accord avec le sujet
    R('a10-esp-101', 1, T, 'Ce matin, Paul et Hugo se sont', 'réveiller', 'réveillés', 'dans la station spatiale.', 'Le sujet « Paul et Hugo » est masculin pluriel : avec un verbe en « se », le participe s\'accorde avec lui.', ['réveillé', 'réveillées', 'réveiller']),
    R('a10-esp-102', 1, T, 'La fusée s\'est', 'envoler', 'envolée', 'dans un grand nuage de fumée.', 'Le sujet « la fusée » est féminin singulier : avec « s\'envoler », le participe s\'accorde avec lui, envolée.', ['envolé', 'envolés', 'envoler']),
    R('a10-esp-103', 1, T, 'Les étoiles se sont', 'allumer', 'allumées', 'une à une dans le ciel du soir.', 'Le sujet « les étoiles » est féminin pluriel : avec un verbe en « se », le participe prend -es, allumées.', ['allumé', 'allumés', 'allumer']),
    R('a10-esp-104', 1, T, 'Mon petit frère s\'est', 'endormir', 'endormi', 'devant le documentaire sur Jupiter.', 'Le sujet « mon petit frère » est masculin singulier : le participe s\'accorde avec lui et reste « endormi ».', ['endormie', 'endormis', 'endormir']),
    R('a10-esp-105', 1, T, 'Les deux jumelles se sont', 'installer', 'installées', 'dans l\'herbe pour regarder les étoiles filantes.', 'Le sujet « les deux jumelles » est féminin pluriel : avec un verbe en « se », le participe prend -es.', ['installé', 'installés', 'installer']),
    R('a10-esp-106', 1, T, 'Le satellite s\'est', 'placer', 'placé', 'sur une orbite très haute.', 'Le sujet « le satellite » est masculin singulier : avec « se placer », le participe reste « placé ».', ['placée', 'placés', 'placer']),
    R('a10-esp-107', 1, T, 'Léa s\'est', 'amuser', 'amusée', 'à reconnaître les constellations.', 'Le sujet « Léa » est une fille, féminin singulier : avec « s\'amuser », le participe prend un e, amusée.', ['amusé', 'amusées', 'amuser']),
    R('a10-esp-108', 1, T, 'Les techniciens se sont', 'réunir', 'réunis', 'avant le lancement de la fusée.', 'Le sujet « les techniciens » est masculin pluriel : avec un verbe en « se », le participe prend un s, réunis.', ['réuni', 'réunies', 'réunir']),
    R('a10-esp-109', 1, T, 'La comète s\'est', 'approcher', 'approchée', 'du Soleil au mois de janvier.', 'Le sujet « la comète » est féminin singulier : avec « s\'approcher », le participe prend un e, approchée.', ['approché', 'approchés', 'approcher']),
    R('a10-esp-110', 1, T, 'Les nuages se sont', 'écarter', 'écartés', 'juste à temps pour l\'éclipse.', 'Le sujet « les nuages » est masculin pluriel : avec un verbe en « se », le participe prend un s, écartés.', ['écarté', 'écartées', 'écarter']),

    // Palier 2 : saisie, accord avec le sujet
    R('a10-esp-201', 2, T, 'Après sa sortie dans l\'espace, Sophie s\'est', 'reposer', 'reposée', 'dans la station.', 'Le sujet « Sophie » est féminin singulier : avec « se reposer », le participe s\'accorde avec lui, reposée.'),
    R('a10-esp-202', 2, T, 'Mes cousins se sont', 'promener', 'promenés', 'dans les jardins de l\'observatoire.', 'Le sujet « mes cousins » est masculin pluriel : avec un verbe en « se », le participe prend un s, promenés.'),
    R('a10-esp-203', 2, T, 'La capsule s\'est', 'poser', 'posée', 'doucement sur l\'océan.', 'Le sujet « la capsule » est féminin singulier : avec « se poser », le participe prend un e, posée.'),
    R('a10-esp-204', 2, T, 'Les planètes se sont', 'former', 'formées', 'il y a environ quatre milliards et demi d\'années.', 'Le sujet « les planètes » est féminin pluriel : avec un verbe en « se », le participe prend -es, formées.'),
    R('a10-esp-205', 2, T, 'Le rover s\'est', 'arrêter', 'arrêté', 'au bord d\'un grand cratère.', 'Le sujet « le rover » est masculin singulier : avec « s\'arrêter », le participe reste « arrêté », sans e ni s.'),
    R('a10-esp-206', 2, T, 'Léa et sa mère se sont', 'lever', 'levées', 'avant l\'aube pour voir Vénus.', 'Le sujet « Léa et sa mère » désigne deux filles, féminin pluriel : avec « se lever », le participe prend -es.'),
    R('a10-esp-207', 2, T, 'Les lumières de la ville se sont', 'éteindre', 'éteintes', 'pour la nuit des étoiles.', 'Le sujet « les lumières » est féminin pluriel : le participe de « s\'éteindre » est « éteint », ici éteintes.'),
    R('a10-esp-208', 2, T, 'Le vaisseau ravitailleur s\'est', 'amarrer', 'amarré', 'à la station sans aucun souci.', 'Le sujet « le vaisseau ravitailleur » est masculin singulier : avec « s\'amarrer », le participe reste « amarré ».'),
    R('a10-esp-209', 2, T, 'Les deux astronomes, Clara et Jade, se sont', 'préparer', 'préparées', 'pour une longue nuit d\'observation.', 'Le sujet désigne deux filles, Clara et Jade, féminin pluriel : avec « se préparer », le participe prend -es.'),
    R('a10-esp-210', 2, T, 'Les fusées à eau de la classe se sont', 'élever', 'élevées', 'très haut dans le ciel.', 'Le sujet « les fusées à eau » est féminin pluriel : avec un verbe en « se », le participe prend -es, élevées.'),

    // Palier 3 : saisie, participes irréguliers, sujets mixtes ou éloignés
    R('a10-esp-301', 3, T, 'Pendant l\'éclipse, la petite Lily s\'est', 'asseoir', 'assise', 'sur la terrasse.', 'Le sujet « la petite Lily » est féminin singulier : le participe de « s\'asseoir » est « assis », ici assise.'),
    R('a10-esp-302', 3, T, 'Après des mois de voyage côte à côte, les sondes jumelles, lancées par la même fusée, se sont', 'séparer', 'séparées', 'au-dessus de Mars.', 'Le sujet « les sondes jumelles » est loin du verbe, mais c\'est lui qui compte : féminin pluriel, séparées.'),
    R('a10-esp-303', 3, T, 'Les quatre membres de l\'équipage, trois hommes et une femme, se sont', 'entraîner', 'entraînés', 'pendant deux ans.', 'Le sujet réunit des hommes et une femme : on accorde au masculin pluriel, entraînés.'),
    R('a10-esp-304', 3, T, 'Hier soir, Nina et son père se sont', 'mettre', 'mis', 'au travail pour monter le télescope.', 'Le sujet « Nina et son père » mêle une fille et un homme : masculin pluriel. Le participe « mis » ne change pas.'),
    R('a10-esp-305', 3, T, 'Module après module, la station spatiale s\'est', 'construire', 'construite', 'au-dessus de nos têtes.', 'Le sujet « la station spatiale » est féminin singulier : le participe de « se construire » est « construit », ici construite.'),
    R('a10-esp-306', 3, T, 'Ma grand-mère s\'est', 'souvenir', 'souvenue', 'de sa première observation de la comète de Halley.', 'Le sujet « ma grand-mère » est féminin singulier : le participe de « se souvenir » est « souvenu », ici souvenue.'),
    R('a10-esp-307', 3, T, 'Les poussières de la comète se sont', 'répandre', 'répandues', 'dans l\'espace.', 'Le chef du sujet est « les poussières », féminin pluriel : le participe de « se répandre » devient répandues.'),
    R('a10-esp-308', 3, T, 'Une fois dans l\'espace, les deux moitiés de la coiffe se sont', 'ouvrir', 'ouvertes', 'comme une coquille.', 'Le chef du sujet est « les deux moitiés », féminin pluriel : le participe de « s\'ouvrir » est « ouvert », ici ouvertes.'),
    R('a10-esp-309', 3, T, 'Les spectateurs se sont', 'taire', 'tus', 'au moment du compte à rebours.', 'Le sujet « les spectateurs » est masculin pluriel : le participe de « se taire » est « tu », ici tus.'),
    R('a10-esp-310', 3, T, 'Peu à peu, les étoiles du matin se sont', 'effacer', 'effacées', 'dans la lumière du jour.', 'Le chef du sujet est « les étoiles », féminin pluriel : avec « s\'effacer », le participe prend -es, effacées.'),

    // Palier 4 : saisie, pièges de la carte
    R('a10-esp-401', 4, T, 'Après sa sortie dans l\'espace, l\'astronaute Emma s\'est', 'laver', 'lavé', 'les mains avec une serviette humide.', 'Emma a lavé quoi ? « les mains », placées après le verbe : le participe ne s\'accorde pas, lavé.'),
    R('a10-esp-402', 4, T, 'Les deux spationautes, Léo et Max, se sont', 'parler', 'parlé', 'par radio pendant toute la sortie.', 'On parle À quelqu\'un : « se » veut dire « l\'un à l\'autre », ce n\'est pas ce qu\'on parle. Pas d\'accord, parlé.'),
    R('a10-esp-403', 4, T, 'En se croisant dans le module, Lina et Jade se sont', 'sourire', 'souri', 'avant de reprendre le travail.', 'On sourit À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde pas, souri.'),
    R('a10-esp-404', 4, T, 'Mes cousines se sont', 'téléphoner', 'téléphoné', 'pour se raconter l\'éclipse.', 'On téléphone À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe reste « téléphoné ».'),
    R('a10-esp-405', 4, T, 'Dans la station, Clara s\'est', 'brosser', 'brossé', 'les dents avec un dentifrice qu\'on peut avaler.', 'Clara a brossé quoi ? « les dents », placées après le verbe : le participe ne s\'accorde pas, brossé.'),
    R('a10-esp-406', 4, T, 'Les astronomes Inès et Zoé se sont', 'écrire', 'écrit', 'de longues lettres sur leurs découvertes.', 'Elles ont écrit quoi ? « de longues lettres », placées après le verbe : pas d\'accord, écrit.'),
    R('a10-esp-407', 4, T, 'Les deux équipes se sont', 'envoyer', 'envoyé', 'des photos de la comète.', 'Elles ont envoyé quoi ? « des photos », placées après le verbe : le participe ne s\'accorde pas, envoyé.'),
    R('a10-esp-408', 4, T, 'Ce soir-là, ma sœur s\'est', 'rendre', 'rendu', 'compte que la Lune était pleine.', 'Dans « se rendre compte », le mot « compte » suit le verbe : le participe ne s\'accorde pas, rendu.'),
    R('a10-esp-409', 4, T, 'Les deux astronautes, Anna et Sara, se sont', 'laver', 'lavées', 'avec des serviettes humides.', 'Elles ont lavé qui ? Elles-mêmes, représentées par « se », placé avant : on accorde au féminin pluriel, lavées.'),
    R('a10-esp-410', 4, T, 'Ce matin-là, deux fusées se sont', 'succéder', 'succédé', 'sur le pas de tir.', 'On succède À quelque chose : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde pas, succédé.')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 : QCM, noms composés sans autre graphie admise
    W('a11-esp-101', 1, T, 'L\'étoile la plus proche du Soleil se trouve à environ quatre', 'année-lumière', 'années-lumière', 'de nous.', '« Année » est un nom, il prend un s ; « lumière » ne change pas : c\'est la distance parcourue par la lumière.', ['année-lumières', 'années-lumières', 'année-lumière']),
    W('a11-esp-102', 1, T, 'Chaque mois, on voit deux', 'demi-lune', 'demi-lunes', 'dans le ciel : au premier et au dernier quartier.', '« Demi » placé devant un nom ne change jamais ; seul le nom « lune » prend un s.', ['demis-lunes', 'demi-lune', 'demis-lune']),
    W('a11-esp-103', 1, T, 'Après l\'averse, deux', 'arc-en-ciel', 'arcs-en-ciel', 'apparaissent au-dessus de l\'observatoire.', 'Seul « arc » prend un s : il n\'y a qu\'un seul ciel, donc « ciel » ne change pas.', ['arc-en-ciels', 'arcs-en-ciels', 'arc-en-ciel']),
    W('a11-esp-104', 1, T, 'Pour la fête de l\'espace, nous fabriquons des', 'cerf-volant', 'cerfs-volants', 'en forme de fusée.', '« Cerf » est un nom et « volant » un adjectif : les deux mots prennent un s au pluriel.', ['cerf-volants', 'cerfs-volant', 'cerf-volant']),
    W('a11-esp-105', 1, T, 'Mon grand-père collectionne les', 'timbre-poste', 'timbres-poste', 'qui montrent des fusées.', 'Ce sont des timbres pour la poste : seul « timbre » prend un s, « poste » reste au singulier.', ['timbre-postes', 'timbre-poste', 'timbres-postent']),
    W('a11-esp-106', 1, T, 'Ces photos de nébuleuses sont de vrais', 'chef-d\'œuvre', 'chefs-d\'œuvre', '.', 'Un chef-d\'œuvre est le plus beau travail d\'un artiste : seul « chef » prend un s, « d\'œuvre » ne change pas.', ['chef-d\'œuvres', 'chefs-d\'œuvres', 'chef-d\'œuvre']),
    W('a11-esp-107', 1, T, 'Le documentaire sur Mars a des', 'sous-titre', 'sous-titres', 'en plusieurs langues.', '« Sous » est un petit mot qui ne change jamais ; seul le nom « titre » prend un s après « des ».', ['sous-titre', 'sou-titres', 'sous-titrent']),
    W('a11-esp-108', 1, T, 'Les roches rapportées de la Lune sont rangées dans des', 'coffre-fort', 'coffres-forts', '.', '« Coffre » est un nom et « fort » un adjectif : les deux mots prennent un s au pluriel.', ['coffre-forts', 'coffres-fort', 'coffre-fort']),
    W('a11-esp-109', 1, T, 'Ma grand-mère lit De la Terre à la Lune à ses', 'petit-enfant', 'petits-enfants', '.', '« Petit » est un adjectif et « enfant » un nom : les deux mots prennent un s après « ses ».', ['petit-enfants', 'petits-enfant', 'petit-enfant']),
    W('a11-esp-110', 1, T, 'Comme dans les', 'sous-marin', 'sous-marins', ', les astronautes vivent longtemps dans un petit espace.', '« Sous » ne change jamais ; « marin » est un adjectif qui devient un nom : lui seul prend un s.', ['sous-marin', 'sou-marins', 'sous-marrins']),

    // Palier 2 : saisie, noms courants
    W('a11-esp-201', 2, T, 'Les élèves de CM2 organisent deux', 'pique-nique', 'pique-niques', 'sous les étoiles.', '« Pique » vient du verbe « piquer » et ne change pas ; seul « nique » prend un s. On admet aussi « piqueniques ».', { variants: ['piqueniques'] }),
    W('a11-esp-202', 2, T, 'Le planétarium propose des séances deux', 'après-midi', 'après-midi', 'par semaine.', '« Après » ne change jamais et « midi » reste au singulier : des après-midi. Depuis 1990, on écrit aussi après-midis.', { variants: ['après-midis'] }),
    W('a11-esp-203', 2, T, 'Au musée de l\'espace, les', 'haut-parleur', 'haut-parleurs', 'diffusent le compte à rebours.', '« Haut » veut dire « fort » ici et ne change pas ; seul le nom « parleur » prend un s après « les ».', { variants: ['hautparleurs'] }),
    W('a11-esp-204', 2, T, 'Mes deux', 'grand-mère', 'grands-mères', 'racontent les premiers pas sur la Lune.', '« Grand » est un adjectif et « mère » un nom : les deux prennent un s. On admet aussi « grand-mères ».', { variants: ['grand-mères'] }),
    W('a11-esp-205', 2, T, 'Les deux', 'garde-fou', 'garde-fous', 'de la passerelle protègent les visiteurs de la fusée.', '« Garde » vient du verbe « garder » et ne change pas ; seul « fou » prend un s, garde-fous.'),
    W('a11-esp-206', 2, T, 'Au magasin du planétarium, on vend des', 'porte-monnaie', 'porte-monnaie', 'en forme de planète.', '« Porte » est un verbe qui ne change pas, et ils portent la monnaie : des porte-monnaie. On admet aussi porte-monnaies.', { variants: ['porte-monnaies', 'portemonnaies'] }),
    W('a11-esp-207', 2, T, 'Les deux', 'porte-fenêtre', 'portes-fenêtres', 'de l\'observatoire donnent sur la coupole.', 'Ici, « porte » est un nom (une porte) et « fenêtre » aussi : les deux noms prennent un s.'),
    W('a11-esp-208', 2, T, 'Dans la station, les', 'garde-manger', 'garde-manger', 'sont remplis de repas en sachets.', '« Garde » vient du verbe « garder », et « le manger » (la nourriture) ne change pas : des garde-manger. Depuis 1990, on peut aussi écrire garde-mangers.', { variants: ['garde-mangers'] }),
    W('a11-esp-209', 2, T, 'Mes deux', 'beau-frère', 'beaux-frères', 'travaillent au centre spatial de Kourou.', '« Beau » est un adjectif et « frère » un nom : les deux s\'accordent, et « beau » prend un x, beaux-frères.'),
    W('a11-esp-210', 2, T, 'Pour aller à la Cité de l\'espace, nous dormons dans des', 'wagon-lit', 'wagons-lits', '.', '« Wagon » et « lit » sont deux noms : un wagon qui sert de lit. Les deux prennent un s.'),

    // Palier 3 : saisie, verbe + nom, petits mots invariables, adjectif + nom
    W('a11-esp-301', 3, T, 'Pendant la sortie, les astronautes baissent des', 'pare-soleil', 'pare-soleil', 'dorés sur leur casque.', 'Un pare-soleil sert à « parer » le soleil, et il n\'y a qu\'un soleil : rien ne change. On admet aussi pare-soleils.', { variants: ['pare-soleils'] }),
    W('a11-esp-302', 3, T, 'Le cinéma de la ville organise deux', 'avant-première', 'avant-premières', 'du film sur Mars.', '« Avant » est un petit mot qui ne change jamais ; seul le nom « première » prend un s après « deux ».'),
    W('a11-esp-303', 3, T, 'Ces énigmes sur les planètes sont de vrais', 'casse-tête', 'casse-tête', 'pour toute la classe.', '« Casse » est un verbe qui ne change pas : des casse-tête. Depuis 1990, on admet aussi casse-têtes.', { variants: ['casse-têtes'] }),
    W('a11-esp-304', 3, T, 'Notre classe tourne deux', 'court-métrage', 'courts-métrages', 'sur le système solaire.', '« Court » est un adjectif et « métrage » un nom : les deux mots prennent un s au pluriel, courts-métrages.'),
    W('a11-esp-305', 3, T, 'À Kourou, les fusées décollent depuis plusieurs', 'plate-forme', 'plates-formes', 'de lancement.', '« Plate » est un adjectif et « forme » un nom : les deux prennent un s. Depuis 1990, on écrit aussi « plateformes ».', { variants: ['plateformes'] }),
    W('a11-esp-306', 3, T, 'Au-dessus des', 'gratte-ciel', 'gratte-ciel', ', on voit à peine les étoiles.', 'Les gratte-ciel « grattent » le ciel, et il n\'y a qu\'un ciel : le mot ne change pas. On écrit aussi gratte-ciels.', { variants: ['gratte-ciels'] }),
    W('a11-esp-307', 3, T, 'Dans les chambres du centre spatial, les', 'couvre-lit', 'couvre-lits', 'sont décorés de fusées.', '« Couvre » vient du verbe « couvrir » et ne change pas ; « lit » est un nom qui prend un s : des couvre-lits.'),
    W('a11-esp-308', 3, T, 'Les', 'rendez-vous', 'rendez-vous', 'entre la capsule et la station sont préparés avec soin.', '« Rendez-vous » est fait d\'un verbe et d\'un pronom : il ne change jamais, même après « les ».'),
    W('a11-esp-309', 3, T, 'Les deux', 'abat-jour', 'abat-jour', 'de ma chambre sont décorés de planètes.', '« Abat » vient du verbe « abattre » et ne change pas : des abat-jour. Depuis 1990, on admet aussi abat-jours.', { variants: ['abat-jours'] }),
    W('a11-esp-310', 3, T, 'Près de l\'observatoire, des', 'rouge-gorge', 'rouges-gorges', 'chantent au lever du soleil.', '« Rouge » est un adjectif et « gorge » un nom : les deux mots prennent un s au pluriel, rouges-gorges.'),

    // Palier 4 : saisie, pièges
    W('a11-esp-401', 4, T, 'Les deux', 'arrière-grand-père', 'arrière-grands-pères', 'de Lucas ont vu les premiers pas sur la Lune à la télévision.', '« Arrière » ne change jamais ; « grand » (adjectif) et « père » (nom) prennent un s : arrière-grands-pères.'),
    W('a11-esp-402', 4, T, 'À la maternité de Kourou, les', 'nouveau-né', 'nouveau-nés', 'reçoivent un doudou en forme de fusée.', 'Ici, « nouveau » veut dire « nouvellement » (nés depuis peu) : c\'est un adverbe, il ne change pas. Seul « né » prend un s.'),
    W('a11-esp-403', 4, T, 'La tour de l\'observatoire a trois', 'œil-de-bœuf', 'œils-de-bœuf', 'pour éclairer l\'escalier.', 'Pour cette petite fenêtre ronde, « œil » devient « œils », et non « yeux » ; « de bœuf » ne change pas.'),
    W('a11-esp-404', 4, T, 'Les visiteurs ont deux', 'laissez-passer', 'laissez-passer', 'pour entrer dans la salle de contrôle.', '« Laissez-passer » est fait de deux verbes : il ne change jamais, même après « deux ».'),
    W('a11-esp-405', 4, T, 'Les', 'va-et-vient', 'va-et-vient', 'des vaisseaux entre la Terre et la station sont de plus en plus nombreux.', '« Va-et-vient » est fait de deux verbes reliés par « et » : il ne change jamais, même après « les ».'),
    W('a11-esp-406', 4, T, 'Les astronautes rêvent de faire pousser des', 'chou-fleur', 'choux-fleurs', 'sur Mars.', 'Ce sont des choux qui sont aussi des fleurs : les deux noms s\'accordent, et « chou » prend un x.'),
    W('a11-esp-407', 4, T, 'Une longue sortie dans l\'espace fatigue les', 'avant-bras', 'avant-bras', 'des astronautes.', '« Avant » ne change jamais, et « bras » finit déjà par un s au singulier : des avant-bras.'),
    W('a11-esp-408', 4, T, 'Autour du pas de tir, les', 'terre-plein', 'terre-pleins', 'sont couverts d\'herbe.', 'Un terre-plein est « plein de terre » : « terre » ne change pas, seul « plein » prend un s, terre-pleins.'),
    W('a11-esp-409', 4, T, 'Les', 'faire-part', 'faire-part', 'annoncent la conférence de l\'astronaute.', '« Faire » est un verbe qui ne change pas, et « part » ne se compte pas ici : des faire-part. On admet aussi faire-parts.', { variants: ['faire-parts'] }),
    W('a11-esp-410', 4, T, 'Autrefois, les capsules Apollo étaient repêchées par des', 'porte-avions', 'porte-avions', 'au milieu de l\'océan.', '« Porte-avions » finit déjà par un s au singulier, car il porte plusieurs avions : un porte-avions, des porte-avions.')
  ]);

  LettresBank.add('acc-12', [
    // Palier 1 : QCM, toutes les cartes
    P('a12-esp-101', 1, T, 'Micromégas admire les anneaux de Saturne, faits de milliards de', 'morceau', 'morceaux', 'de glace.', '« Milliards de » annonce beaucoup de morceaux, donc le pluriel, et les noms en -eau prennent un x : un morceau, des morceaux.', ['morceau', 'morceaus', 'morceauxs']),
    A('a12-esp-102', 1, T, 'Uranus est une planète très', 'froid', 'froide', 'et très penchée sur le côté.', 'L\'adjectif parle de « une planète », féminin singulier : on ajoute un e, froide.', ['froid', 'froids', 'froides']),
    V('a12-esp-103', 1, T, 'Chaque soir, mes parents et moi', 'regarder', 'regardons', 'la Lune depuis le balcon.', 'Le sujet « mes parents et moi » veut dire « nous » : au présent, le verbe prend -ons, nous regardons.', ['regardent', 'regarde', 'regardez']),
    E('a12-esp-104', 1, T, 'Les sondes jumelles sont', 'partir', 'parties', 'vers les confins du système solaire.', 'Avec « être », le participe s\'accorde avec le sujet « les sondes jumelles », féminin pluriel : parties.', ['partis', 'partie', 'partir']),
    H('a12-esp-105', 1, T, 'La photo que Lou a', 'prendre', 'prise', 'montre les cratères de la Lune.', 'Lou a pris quoi ? « que », mis pour « la photo », placé avant « a » : on accorde au féminin singulier, prise.', ['pris', 'prises', 'prendre']),
    K('a12-esp-106', 1, T, 'Au coucher du soleil, le ciel de Mars prend des teintes', 'bleu', 'bleues', '.', '« Bleu » est une couleur simple : elle s\'accorde avec « des teintes », féminin pluriel, et prend -es.', ['bleu', 'bleus', 'bleue']),
    N('a12-esp-107', 1, T, 'Une année sur Vénus dure environ', '225', 'deux cent vingt-cinq', 'jours terrestres.', '« Cent » est suivi d\'autres nombres : il ne prend pas de s. On met un trait d\'union dans « vingt-cinq ».', ['deux cents vingt-cinq', 'deux cent vingt cinq', 'deux cents vingt cinq']),
    Z('a12-esp-108', 1, T, 'Le guide éteint', 'tout', 'toutes', 'les lampes avant d\'ouvrir la coupole.', '« Tout » est devant le nom « les lampes », féminin pluriel : il s\'accorde avec lui et devient « toutes ».', ['tout', 'tous', 'toute']),
    S('a12-esp-109', 1, T, 'Ma tante et ma cousine se sont', 'réveiller', 'réveillées', 'à trois heures pour voir les étoiles filantes.', 'Le sujet « ma tante et ma cousine » est féminin pluriel : avec un verbe en « se », le participe prend -es.', ['réveillé', 'réveillés', 'réveiller']),
    X('a12-esp-110', 1, T, 'La galaxie d\'Andromède se trouve à environ deux millions et demi d\'', 'année-lumière', 'années-lumière', 'de nous.', 'Seul le nom « année » prend un s ; « lumière » ne change pas, car on parle de la lumière en général.', ['année-lumières', 'années-lumières', 'année-lumière']),

    // Palier 2 : saisie, toutes les cartes
    C('a12-esp-201', 2, T, 'Les astéroïdes', 'rocheux', 'rocheux', 'tournent surtout entre Mars et Jupiter.', 'L\'adjectif parle de « les astéroïdes », masculin pluriel ; il finit déjà par x au singulier, il ne change pas.'),
    P('a12-esp-202', 2, T, 'Les astronautes français réalisent des', 'travail', 'travaux', 'scientifiques dans la station.', 'Après « des », le nom est au pluriel, et « travail » fait partie des noms en -ail qui deviennent -aux.'),
    V('a12-esp-203', 2, T, 'Les sept étoiles de la Grande Ourse', 'former', 'forment', 'une casserole dans le ciel.', 'Le sujet « les sept étoiles » est au pluriel, on peut dire « elles » : le verbe prend -ent, elles forment.'),
    E('a12-esp-204', 2, T, 'Thomas Pesquet et ses coéquipiers sont', 'revenir', 'revenus', 'sur Terre en novembre 2021.', 'Avec « être », le participe s\'accorde avec le sujet « Thomas Pesquet et ses coéquipiers », masculin pluriel.'),
    K('a12-esp-205', 2, T, 'Les astronautes de la navette portaient des combinaisons', 'orange', 'orange', 'pour le décollage.', '« Orange » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des combinaisons ».'),
    N('a12-esp-206', 2, T, 'La comète de Halley revient près du Soleil environ tous les', '76', 'soixante-seize', 'ans.', 'On met un trait d\'union entre les nombres plus petits que cent : soixante-seize.'),
    H('a12-esp-207', 2, T, 'Les astronautes ont', 'planter', 'planté', 'des graines de salade dans la station.', 'Ils ont planté quoi ? « des graines », placées après le verbe : avec « avoir », le participe ne s\'accorde pas.'),
    Z('a12-esp-208', 2, T, 'Le robot Curiosity envoie presque', 'tout', 'tous', 'les jours des images de Mars.', '« Tout » est devant le nom « les jours », masculin pluriel : il s\'accorde avec lui et devient « tous ».'),
    X('a12-esp-209', 2, T, 'Mes', 'demi-frère', 'demi-frères', 'adorent les fusées et les planètes.', '« Demi » placé devant un nom ne change jamais ; seul le nom « frère » prend un s après « mes ».'),
    S('a12-esp-210', 2, T, 'Les spectatrices se sont', 'lever', 'levées', 'pour applaudir le décollage.', 'Le sujet « les spectatrices » est féminin pluriel : avec « se lever », le participe s\'accorde avec lui, levées.'),

    // Palier 3 : saisie, phrases plus riches
    P('a12-esp-301', 3, T, 'Au fond du cratère, le rover a ramassé plusieurs petits', 'caillou', 'cailloux', 'couverts de poussière rouge.', '« Plusieurs » annonce le pluriel, et « caillou » fait partie des sept noms en -ou qui prennent un x : des cailloux.'),
    A('a12-esp-302', 3, T, 'Ce soir, la comète et le satellite semblent', 'brillant', 'brillants', 'au-dessus de l\'horizon.', '« La comète » est féminin et « le satellite » masculin : ensemble, l\'adjectif se met au masculin pluriel, brillants.'),
    V('a12-esp-303', 3, T, 'Sous la coupole de l\'observatoire', 'tourner', 'tourne', 'lentement un immense télescope.', 'Qui est-ce qui tourne ? « un immense télescope », placé après le verbe, au singulier : il tourne.'),
    H('a12-esp-304', 3, T, 'Les étoiles filantes que nous avons', 'compter', 'comptées', 'cette nuit étaient très nombreuses.', 'Nous avons compté quoi ? « que », mis pour « les étoiles filantes », placé avant : accord au féminin pluriel.'),
    K('a12-esp-305', 3, T, 'Les visières des casques ont des reflets', 'or', 'or', 'pour protéger les yeux du Soleil.', '« Or » est le nom d\'un métal : cette couleur vient d\'un nom et ne s\'accorde pas avec « des reflets ».'),
    N('a12-esp-306', 3, T, 'Le diamètre de la Lune mesure environ', '3 480', 'trois mille quatre cent quatre-vingts', 'kilomètres.', '« Mille » ne change jamais et « cent » est suivi d\'un nombre : pas de s. « Vingt », multiplié et à la fin, prend un s.'),
    Z('a12-esp-307', 3, T, 'Par les hublots, les astronautes voient', 'même', 'même', 'les lumières des villes la nuit.', 'Ici, « même » veut dire « aussi » : il est devant « les lumières », mais dans ce sens il ne prend jamais de s.'),
    S('a12-esp-308', 3, T, 'Les petites filles se sont', 'endormir', 'endormies', 'sous les étoiles du camping.', 'Le sujet « les petites filles » est féminin pluriel : le participe de « s\'endormir » devient endormies.'),
    X('a12-esp-309', 3, T, 'Dans le module, les ingénieurs ont réparé deux', 'court-circuit', 'courts-circuits', 'en quelques minutes.', '« Court » est un adjectif et « circuit » un nom : les deux mots prennent un s au pluriel, courts-circuits.'),
    C('a12-esp-310', 3, T, 'Le groupe des jeunes astronomes', 'observer', 'observe', 'Saturne avec attention.', 'Le chef du sujet est « le groupe », au singulier, et non « astronomes » : le verbe s\'écrit « observe ».'),

    // Palier 4 : saisie, pièges mélangés
    H('a12-esp-401', 4, T, 'Ces photos de Jupiter, la sonde Juno les a', 'prendre', 'prises', 'en passant tout près de la planète.', 'La sonde a pris quoi ? « les », mis pour « ces photos », placé avant « a » : on accorde au féminin pluriel.'),
    V('a12-esp-402', 4, T, 'Dans le ciel d\'été', 'briller', 'brillent', 'trois étoiles qui forment un grand triangle.', 'Qui est-ce qui brille ? « trois étoiles », placées après le verbe : sujet pluriel, donc -ent, elles brillent.'),
    A('a12-esp-403', 4, T, 'Sur les photos, la nébuleuse et l\'amas d\'étoiles semblent', 'lumineux', 'lumineux', '.', 'Un nom féminin et un nom masculin ensemble : masculin pluriel. « Lumineux » finit déjà par x et ne change pas.'),
    K('a12-esp-404', 4, T, 'Les deux combinaisons ont des bandes', 'bleu clair', 'bleu clair', 'sur les manches.', '« Bleu clair » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des bandes ».'),
    N('a12-esp-405', 4, T, 'Les astronomes ont déjà repéré plus de', '5 800', 'cinq mille huit cents', 'planètes autour d\'autres étoiles.', '« Mille » ne prend jamais de s. « Cent », multiplié par huit et à la fin du nombre, prend un s.'),
    Z('a12-esp-406', 4, T, 'Au moment du départ, les deux astronautes, Inès et Léa, sont', 'tout', 'tout', 'émues.', '« Tout » veut dire « très » devant « émues », un féminin qui commence par une voyelle : il reste « tout », même au pluriel.'),
    S('a12-esp-407', 4, T, 'Les deux astronautes, Zoé et Mia, se sont', 'serrer', 'serré', 'la main avant le départ.', 'Elles ont serré quoi ? « la main », placée après le verbe : le participe ne s\'accorde pas, serré.'),
    X('a12-esp-408', 4, T, 'Mamie raconte les premiers pas sur la Lune à ses', 'arrière-petit-enfant', 'arrière-petits-enfants', '.', '« Arrière » ne change jamais ; « petit » (adjectif) et « enfant » (nom) prennent un s : arrière-petits-enfants.'),
    E('a12-esp-409', 4, T, 'Zélie et son frère Tom sont', 'monter', 'montés', 'en haut de la tour de l\'observatoire.', 'Avec « être », on accorde avec le sujet : une fille et un garçon ensemble, c\'est le masculin pluriel, montés.'),
    C('a12-esp-410', 4, T, 'Chaque astronaute de la station', 'dormir', 'dort', 'dans une petite cabine.', '« Chaque astronaute » est au singulier, même s\'ils sont plusieurs à bord : le verbe s\'écrit « dort », il dort.')
  ]);
})();
