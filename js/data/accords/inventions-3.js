/** Thème inventions : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'inventions';
  const M = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const Z = LettresBank.form('acc-11', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 : QCM, tout devant un nom, même « pareil » ou « aussi »
    M('a9-inv-101', 1, T, 'Les ingénieurs travaillent', 'tout', 'toute', 'la nuit sur leur prototype.', '« Tout » est devant « la nuit », féminin singulier : il s\'accorde avec ce nom et devient « toute ».', ['tout', 'tous', 'toutes']),
    M('a9-inv-102', 1, T, 'L\'imprimeur range', 'tout', 'tous', 'les caractères de plomb dans sa casse.', '« Tout » est devant « les caractères », masculin pluriel : il s\'accorde et devient « tous ».', ['tout', 'toute', 'toutes']),
    M('a9-inv-103', 1, T, 'Le robot trieur classe', 'tout', 'toutes', 'les pièces par taille.', '« Tout » est devant « les pièces », féminin pluriel : il s\'accorde avec ce nom et devient « toutes ».', ['tout', 'tous', 'toute']),
    M('a9-inv-104', 1, T, 'Les deux inventeurs utilisent les', 'même', 'mêmes', 'outils dans l\'atelier.', '« Même » est après « les » et veut dire « pareils » : il s\'accorde avec « outils », au pluriel, mêmes.', ['même', 'mème', 'mèmes']),
    M('a9-inv-105', 1, T, '', 'même', 'Même', 'les plus jeunes élèves fabriquent un circuit électrique.', '« Même » est placé devant « les » et veut dire « aussi » : dans ce sens, il ne change jamais.', ['Mêmes', 'Mème', 'Memes']),
    M('a9-inv-106', 1, T, 'Ce minuscule robot volant est', 'tout', 'tout', 'léger.', 'Devant l\'adjectif « léger », « tout » veut dire « très » : avec un masculin singulier, il reste « tout ».', ['tous', 'toute', 'toutes']),
    M('a9-inv-107', 1, T, 'Grâce à l\'imprimerie, les livres voyagent dans', 'tout', 'toute', 'l\'Europe.', '« Tout » est devant « l\'Europe », un nom féminin singulier : il s\'accorde et devient « toute ».', ['tout', 'tous', 'toutes']),
    M('a9-inv-108', 1, T, 'Les deux laboratoires commandent la', 'même', 'même', 'imprimante 3D.', '« Même » veut dire « pareille » et suit « la », féminin singulier : il reste au singulier, sans s.', ['mêmes', 'mème', 'memes']),
    M('a9-inv-109', 1, T, 'Chaque matin, Léa vérifie', 'tout', 'tous', 'les câbles de son robot.', '« Tout » est devant « les câbles », masculin pluriel : il s\'accorde avec ce nom et devient « tous ».', ['tout', 'toute', 'toutes']),
    M('a9-inv-110', 1, T, 'Ce vieux phonographe à manivelle fonctionne', 'même', 'même', 'sans électricité.', 'Ici, « même » veut dire « aussi » : il est placé devant « sans électricité » et reste invariable.', ['mêmes', 'mème', 'memes']),

    // Palier 2 : saisie, tout devant un nom, même « pareil » ou « aussi »
    M('a9-inv-201', 2, T, 'Dans L\'Île mystérieuse, Cyrus Smith fabrique des outils', 'tout', 'toute', 'la journée.', '« Tout » est devant « la journée », féminin singulier : il prend la marque du féminin, « toute ».'),
    M('a9-inv-202', 2, T, 'Le distributeur imprime un ticket pour', 'tout', 'tous', 'les visiteurs du musée.', '« Tout » est devant « les visiteurs », masculin pluriel : il s\'accorde avec ce nom et devient « tous ».'),
    M('a9-inv-203', 2, T, 'Ma grand-mère garde', 'tout', 'toutes', 'les notices de ses machines.', '« Tout » est devant « les notices », féminin pluriel : il s\'accorde avec ce nom et devient « toutes ».'),
    M('a9-inv-204', 2, T, 'Dans l\'atelier de soudure, les deux jumelles portent les', 'même', 'mêmes', 'lunettes de protection.', '« Même » suit « les » et veut dire « pareilles » : il s\'accorde avec « lunettes », au pluriel.'),
    M('a9-inv-205', 2, T, 'Le prototype parcourt', 'tout', 'tout', 'le couloir sans toucher les murs.', '« Tout » est devant « le couloir », masculin singulier : il garde sa forme de départ, « tout ».'),
    M('a9-inv-206', 2, T, 'Ce robot se programme si facilement que', 'même', 'même', 'mon petit frère y arrive.', '« Même » veut dire « aussi » et se place devant « mon petit frère » : dans ce sens, il reste invariable.'),
    M('a9-inv-207', 2, T, 'Ces deux usines fabriquent le', 'même', 'même', 'modèle de vélo électrique.', '« Même » veut dire « pareil » et suit « le », masculin singulier : il reste au singulier, sans s.'),
    M('a9-inv-208', 2, T, 'Le concours Lépine récompense des inventeurs', 'tout', 'tous', 'les ans à Paris.', '« Tout » est devant « les ans », masculin pluriel : il s\'accorde avec ce nom et devient « tous ».'),
    M('a9-inv-209', 2, T, 'Ce robot ménager lave la vaisselle et repasse', 'même', 'même', 'les chemises !', 'Ici, « même » veut dire « aussi » : il est placé devant « les chemises » et ne change pas, malgré le pluriel.'),
    M('a9-inv-210', 2, T, 'Achetés le même jour, ces deux ordinateurs portables ont les', 'même', 'mêmes', 'claviers.', '« Même » suit « les » et veut dire « pareils » : il s\'accorde avec « claviers », au pluriel, alors que « le même jour » reste au singulier.'),

    // Palier 3 : saisie, tout devant un adjectif, et même
    M('a9-inv-301', 3, T, 'Repeinte ce matin, la maquette du pont est encore', 'tout', 'tout', 'humide.', '« Humide » commence par un h muet, comme une voyelle : devant lui, « tout » (très) ne change pas, même avec « la maquette ».'),
    M('a9-inv-302', 3, T, 'Sa lampe frontale est', 'tout', 'toute', 'petite mais très puissante.', '« Petite » est féminin et commence par une consonne : devant lui, « tout » (très) devient « toute ».'),
    M('a9-inv-303', 3, T, 'L\'inventrice est', 'tout', 'tout', 'heureuse de son premier brevet.', '« Heureuse » commence par un h muet, comme une voyelle : devant lui, « tout » (très) ne change pas.'),
    M('a9-inv-304', 3, T, 'Ma tante répare une', 'tout', 'toute', 'vieille machine à coudre.', '« Vieille » est féminin et commence par une consonne : « tout », qui veut dire « très », devient « toute ».'),
    M('a9-inv-305', 3, T, 'Le laboratoire achète des microscopes', 'tout', 'tout', 'neufs.', 'Devant l\'adjectif masculin « neufs », « tout » veut dire « très » : il reste « tout », sans s.'),
    M('a9-inv-306', 3, T, 'Ma voisine conduit une voiture électrique', 'tout', 'toute', 'neuve.', '« Neuve » est féminin et commence par une consonne : devant lui, « tout » (très) devient « toute ».'),
    M('a9-inv-307', 3, T, 'Ma sœur est', 'tout', 'tout', 'émue devant les automates du musée.', '« Émue » commence par une voyelle : devant lui, « tout », qui veut dire « très », ne change pas.'),
    M('a9-inv-308', 3, T, 'Inventés loin l\'un de l\'autre, les deux appareils reposent sur le', 'même', 'même', 'principe.', '« Même » veut dire « pareil » et s\'accorde avec « principe », au singulier, pas avec « les deux appareils ».'),
    M('a9-inv-309', 3, T, 'Nous fabriquons des avions en papier', 'tout', 'tout', 'légers.', 'Devant l\'adjectif masculin « légers », « tout » veut dire « très » : il reste « tout ».'),
    M('a9-inv-310', 3, T, 'Installées dans deux pays éloignés, les savantes obtiennent pourtant les', 'même', 'mêmes', 'résultats.', '« Même » suit « les » et veut dire « pareils » : il s\'accorde avec « résultats », au pluriel.'),

    // Palier 4 : saisie, pièges
    M('a9-inv-401', 4, T, 'Le robot aspirateur nettoie la maison', 'tout', 'tout', 'entière en une heure.', '« Entière » est féminin mais commence par une voyelle : devant lui, « tout » (tout à fait) ne change pas.'),
    M('a9-inv-402', 4, T, 'Elle passe', 'tout', 'toute', 'une semaine à régler son télescope.', '« Tout » est devant « une semaine », féminin singulier : il s\'accorde et devient « toute ».'),
    M('a9-inv-403', 4, T, 'Penchés sur leurs minuscules engrenages, les deux horlogers sont la patience', 'même', 'même', '.', 'Placé après le nom, « même » veut dire « en personne » : il s\'accorde avec « la patience », au singulier, et non avec « les horlogers ».'),
    M('a9-inv-404', 4, T, 'Les engrenages de cette horloge,', 'même', 'même', 'minuscules, sont taillés à la main.', 'Devant l\'adjectif « minuscules », « même » veut dire « aussi, bien que » : c\'est un adverbe, il reste invariable malgré le pluriel.'),
    M('a9-inv-405', 4, T, 'Après sa longue course, la locomotive à vapeur arrive', 'tout', 'toute', 'haletante en gare.', '« Haletante » commence par un h aspiré, qui compte comme une consonne (on dit « le halètement », sans élision) : devant ce féminin, « tout » (très) devient « toute ».'),
    M('a9-inv-406', 4, T, 'Devant la première ampoule allumée, les visiteuses restent', 'tout', 'tout', 'émerveillées.', '« Émerveillées » est féminin pluriel mais commence par une voyelle : « tout », qui veut dire « très », reste invariable.'),
    M('a9-inv-407', 4, T, '', 'tout', 'Tout', 'fonctionne enfin dans le prototype !', '« Tout » est seul et veut dire « l\'ensemble des choses » : il reste au masculin singulier, « tout ».'),
    M('a9-inv-408', 4, T, 'L\'école reçoit des tablettes', 'tout', 'toutes', 'neuves.', '« Neuves » est féminin et commence par une consonne : devant lui, « tout » (très) devient « toutes ».'),
    M('a9-inv-409', 4, T, 'Les créateurs', 'même', 'mêmes', 'du robot sont étonnés par sa rapidité.', 'Placé juste après le nom, « même » veut dire « en personne » : c\'est un adjectif, il s\'accorde avec « les créateurs », au pluriel.'),
    M('a9-inv-410', 4, T, 'Cette vieille imprimante reste', 'tout', 'tout', 'aussi rapide qu\'avant.', '« Tout » est devant « aussi », un mot qui ne change jamais : il garde lui aussi sa forme, « tout ».')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 : QCM, accord avec le sujet
    R('a10-inv-101', 1, T, 'Les deux chercheuses se sont', 'réunir', 'réunies', 'au laboratoire.', 'Le participe s\'accorde avec le sujet « les deux chercheuses », féminin pluriel : on ajoute -es, réunies.', ['réuni', 'réunis', 'réunir']),
    R('a10-inv-102', 1, T, 'Le petit drone s\'est', 'envoler', 'envolé', 'au-dessus du jardin.', 'Le sujet « le petit drone » est masculin singulier : le participe reste « envolé », sans e ni s.', ['envolée', 'envolés', 'envoler']),
    R('a10-inv-103', 1, T, 'Ce matin, Marie s\'est', 'réveiller', 'réveillée', 'très tôt pour finir sa maquette.', 'Le participe s\'accorde avec le sujet « Marie », féminin singulier : on ajoute un e, réveillée.', ['réveillé', 'réveillés', 'réveiller']),
    R('a10-inv-104', 1, T, 'Les apprentis horlogers se sont', 'installer', 'installés', 'devant leur établi.', 'Le sujet « les apprentis horlogers » est masculin pluriel : le participe prend un s, installés.', ['installé', 'installées', 'installer']),
    R('a10-inv-105', 1, T, 'La fusée à eau s\'est', 'élever', 'élevée', 'à dix mètres de haut.', 'Le participe s\'accorde avec le sujet « la fusée à eau », féminin singulier : on ajoute un e, élevée.', ['élevé', 'élevées', 'élever']),
    R('a10-inv-106', 1, T, 'Les membres du Gun-Club se sont', 'lancer', 'lancés', 'dans la construction d\'un canon géant.', 'Le sujet « les membres du Gun-Club » est masculin pluriel : le participe prend un s, lancés.', ['lancé', 'lancées', 'lancer']),
    R('a10-inv-107', 1, T, 'Les lampes de l\'atelier se sont', 'allumer', 'allumées', 'toutes seules.', 'Le participe s\'accorde avec le sujet « les lampes de l\'atelier », féminin pluriel : on ajoute -es.', ['allumé', 'allumés', 'allumer']),
    R('a10-inv-108', 1, T, 'Mon frère s\'est', 'amuser', 'amusé', 'avec son kit d\'électricité.', 'Le sujet « mon frère » est masculin singulier : le participe reste « amusé », sans e ni s.', ['amusée', 'amusés', 'amuser']),
    R('a10-inv-109', 1, T, 'Les visiteuses se sont', 'approcher', 'approchées', 'd\'une copie de la presse de Gutenberg.', 'Le participe s\'accorde avec le sujet « les visiteuses », féminin pluriel : on ajoute -es, approchées.', ['approché', 'approchés', 'approcher']),
    R('a10-inv-110', 1, T, 'Le robot livreur s\'est', 'arrêter', 'arrêté', 'devant la porte du garage.', 'Le sujet « le robot livreur » est masculin singulier : le participe reste « arrêté », sans e ni s.', ['arrêtée', 'arrêtés', 'arrêter']),

    // Palier 2 : saisie, accord avec le sujet, verbes variés
    R('a10-inv-201', 2, T, 'Lina et sa sœur se sont', 'inscrire', 'inscrites', 'au club de robotique.', 'Le sujet « Lina et sa sœur » est féminin pluriel : le participe « inscrit » prend -es, inscrites.'),
    R('a10-inv-202', 2, T, 'Le chat de l\'inventeur s\'est', 'cacher', 'caché', 'derrière l\'imprimante.', 'Le sujet « le chat de l\'inventeur » est masculin singulier : le participe reste « caché ».'),
    R('a10-inv-203', 2, T, 'Ce matin, les ingénieures de l\'usine automobile se sont', 'retrouver', 'retrouvées', 'devant le nouveau prototype.', 'Le sujet « les ingénieures » est féminin pluriel : le participe s\'accorde et prend -es, retrouvées.'),
    R('a10-inv-204', 2, T, 'Les engrenages de l\'horloge se sont', 'mettre', 'mis', 'à tourner lentement.', 'Le sujet « les engrenages » est masculin pluriel : « mis » finit déjà par un s, il ne change pas.'),
    R('a10-inv-205', 2, T, 'Ma grand-mère s\'est', 'souvenir', 'souvenue', 'de sa première machine à laver.', 'Le sujet « ma grand-mère » est féminin singulier : le participe « souvenu » prend un e, souvenue.'),
    R('a10-inv-206', 2, T, 'Les automates du musée se sont', 'remettre', 'remis', 'en marche.', 'Le sujet « les automates » est masculin pluriel : le participe « remis » finit déjà par un s.'),
    R('a10-inv-207', 2, T, 'La porte automatique s\'est', 'ouvrir', 'ouverte', 'devant nous.', 'Le sujet « la porte automatique » est féminin singulier : le participe « ouvert » prend un e, ouverte.'),
    R('a10-inv-208', 2, T, 'Il y a dix ans, les deux inventeurs de ce jeu se sont', 'rencontrer', 'rencontrés', 'à une foire scientifique.', 'Le sujet « les deux inventeurs » est masculin pluriel : le participe prend un s, rencontrés.'),
    R('a10-inv-209', 2, T, 'Après le concours, Zoé s\'est', 'endormir', 'endormie', 'sur le canapé.', 'Le sujet « Zoé » est féminin singulier : le participe « endormi » prend un e, endormie.'),
    R('a10-inv-210', 2, T, 'Les écrans de la salle se sont', 'éteindre', 'éteints', 'à six heures.', 'Le sujet « les écrans de la salle » est masculin pluriel : le participe « éteint » prend un s.'),

    // Palier 3 : saisie, sujets plus difficiles
    R('a10-inv-301', 3, T, 'Les filles du club de sciences se sont', 'appliquer', 'appliquées', 'pour souder les fils.', 'Qui s\'est appliqué ? « Les filles du club », féminin pluriel : le participe prend -es, appliquées.'),
    R('a10-inv-302', 3, T, 'Marie et Pierre Curie se sont', 'consacrer', 'consacrés', 'à l\'étude de la radioactivité.', 'Le sujet réunit une femme et un homme : le participe se met au masculin pluriel, consacrés.'),
    R('a10-inv-303', 3, T, 'Les étudiantes qui se sont', 'présenter', 'présentées', 'au concours ont gagné un prix.', '« Qui » remplace « les étudiantes », féminin pluriel : le participe s\'accorde avec elles, présentées.'),
    R('a10-inv-304', 3, T, 'Dans l\'atelier, les petites roues dentées se sont', 'mettre', 'mises', 'à grincer.', 'Le sujet « les petites roues dentées » est féminin pluriel : le participe « mis » devient « mises ».'),
    R('a10-inv-305', 3, T, 'Ada Lovelace, la fille du poète Byron, s\'est', 'passionner', 'passionnée', 'très tôt pour les machines à calculer.', 'Qui s\'est passionné ? « Ada Lovelace », pas « le poète » : le sujet est féminin singulier, le participe prend un e.'),
    R('a10-inv-306', 3, T, 'Le 17 décembre 1903, les frères Wright se sont', 'envoler', 'envolés', 'tour à tour à bord de leur avion.', 'Le sujet « les frères Wright » est masculin pluriel : le participe s\'accorde et prend un s, envolés.'),
    R('a10-inv-307', 3, T, 'Nous, les filles de l\'équipe, nous nous sommes', 'entraîner', 'entraînées', 'pour la course de robots.', '« Nous » désigne « les filles de l\'équipe », féminin pluriel : le participe prend -es, entraînées.'),
    R('a10-inv-308', 3, T, 'Les métiers à tisser de Jacquard se sont', 'répandre', 'répandus', 'dans les ateliers de Lyon.', 'Le sujet est « les métiers à tisser », masculin pluriel : le participe « répandu » prend un s.'),
    R('a10-inv-309', 3, T, 'C\'est d\'une écriture militaire de nuit que s\'est', 'inspirer', 'inspiré', 'le jeune Louis Braille.', 'Le sujet est placé après le verbe : qui s\'est inspiré ? « le jeune Louis Braille », masculin singulier, pas « une écriture ».'),
    R('a10-inv-310', 3, T, 'Les ouvrières de l\'atelier du vieux typographe se sont', 'occuper', 'occupées', 'des affiches du salon.', 'Qui s\'est occupé des affiches ? « Les ouvrières », pas « le vieux typographe » : féminin pluriel, occupées.'),

    // Palier 4 : saisie, pièges de la carte
    R('a10-inv-401', 4, T, 'La chimiste s\'est', 'laver', 'lavé', 'les mains avant l\'expérience.', 'Elle a lavé quoi ? « les mains », placées après le verbe : le participe ne s\'accorde pas, lavé.'),
    R('a10-inv-402', 4, T, 'Les deux ingénieures se sont', 'parler', 'parlé', 'au téléphone pendant une heure.', 'On parle À quelqu\'un : « se » ne répond pas à « quoi ? ». Le participe reste invariable, parlé.'),
    R('a10-inv-403', 4, T, 'Les jumeaux se sont', 'sourire', 'souri', 'en voyant le robot danser.', 'On sourit À quelqu\'un : « se » ne répond pas à « quoi ? ». Le participe reste invariable, souri.'),
    R('a10-inv-404', 4, T, 'Les savantes se sont', 'téléphoner', 'téléphoné', 'pour comparer leurs résultats.', 'On téléphone À quelqu\'un : « se » ne répond pas à « quoi ? ». Le participe reste invariable.'),
    R('a10-inv-405', 4, T, 'Ma tante s\'est', 'fabriquer', 'fabriqué', 'un robot qui arrose les plantes.', 'Elle a fabriqué quoi ? « un robot », placé après le verbe : le participe ne s\'accorde pas, fabriqué.'),
    R('a10-inv-406', 4, T, 'Les deux chercheurs se sont', 'écrire', 'écrit', 'de longues lettres.', 'Ils ont écrit quoi ? « de longues lettres », placées après le verbe : le participe ne s\'accorde pas.'),
    R('a10-inv-407', 4, T, 'Les plans que les deux ingénieurs se sont', 'échanger', 'échangés', 'sont très précis.', 'Ils ont échangé quoi ? « que », c\'est-à-dire « les plans », placé avant : accord au masculin pluriel.'),
    R('a10-inv-408', 4, T, 'Les élèves se sont', 'rendre', 'rendu', 'compte que le moteur chauffait.', 'Ils ont rendu quoi ? « compte », placé après le verbe : dans « se rendre compte », le participe reste rendu.'),
    R('a10-inv-409', 4, T, 'Les inventrices se sont', 'succéder', 'succédé', 'sur la scène du concours.', 'On succède À quelqu\'un : « se » ne répond pas à « quoi ? ». Le participe reste invariable, succédé.'),
    R('a10-inv-410', 4, T, 'Madame Durand, vous vous êtes', 'occuper', 'occupée', 'de tous les robots aujourd\'hui !', '« Vous » désigne une seule personne, Madame Durand : le participe s\'accorde au féminin singulier.')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 : QCM, noms composés de deux noms ou d'un nom et d'un adjectif
    Z('a11-inv-101', 1, T, 'Le magasin de jouets vend des', 'cerf-volant', 'cerfs-volants', 'en forme de dragon.', '« Cerf » est un nom et « volant » un adjectif : les deux mots prennent la marque du pluriel.', ['cerf-volants', 'cerfs-volant', 'cerf-volant']),
    Z('a11-inv-102', 1, T, 'Comme le Nautilus, les', 'sous-marin', 'sous-marins', 'plongent à des centaines de mètres.', '« Sous » est un petit mot qui ne change jamais : seul « marin » prend un s, sous-marins.', ['sous-marin', 'sous-marines', 'sou-marins']),
    Z('a11-inv-103', 1, T, 'La banque garde les lingots dans des', 'coffre-fort', 'coffres-forts', 'très solides.', '« Coffre » est un nom et « fort » un adjectif : les deux mots prennent un s, coffres-forts.', ['coffre-forts', 'coffres-fort', 'coffre-fort']),
    Z('a11-inv-104', 1, T, 'Au XIXe siècle, les', 'wagon-lit', 'wagons-lits', 'permettent de dormir dans le train.', '« Wagon » et « lit » sont deux noms : chacun prend la marque du pluriel, wagons-lits.', ['wagon-lits', 'wagons-lit', 'wagon-lit']),
    Z('a11-inv-105', 1, T, 'Le robot cuisinier découpe des', 'chou-fleur', 'choux-fleurs', 'pour la soupe.', '« Chou » et « fleur » sont deux noms : les deux varient, et « chou » prend un x, choux-fleurs.', ['chou-fleurs', 'choux-fleur', 'chou-fleur']),
    Z('a11-inv-106', 1, T, 'Le technicien remplace les', 'carte-mère', 'cartes-mères', 'des vieux ordinateurs.', '« Carte » et « mère » sont deux noms : chacun prend la marque du pluriel, cartes-mères.', ['carte-mères', 'cartes-mère', 'carte-mère']),
    Z('a11-inv-107', 1, T, 'Les jeunes pilotes apprennent à voler sur des', 'avion-école', 'avions-écoles', 'à hélice.', '« Avion » et « école » sont deux noms : chacun prend un s au pluriel, avions-écoles.', ['avion-écoles', 'avions-école', 'avion-école']),
    Z('a11-inv-108', 1, T, 'Ces usines fabriquent des', 'machine-outil', 'machines-outils', 'pour les ateliers.', '« Machine » et « outil » sont deux noms : chacun prend un s au pluriel, machines-outils.', ['machine-outils', 'machines-outil', 'machine-outil']),
    Z('a11-inv-109', 1, T, 'Les', 'camion-citerne', 'camions-citernes', 'livrent le carburant aux aéroports.', '« Camion » et « citerne » sont deux noms : chacun prend la marque du pluriel, camions-citernes.', ['camion-citernes', 'camions-citerne', 'camion-citerne']),
    Z('a11-inv-110', 1, T, 'En été, les', 'moissonneuse-batteuse', 'moissonneuses-batteuses', 'récoltent le blé.', 'Les deux mots sont des noms : chacun prend un s au pluriel, moissonneuses-batteuses.', ['moissonneuse-batteuses', 'moissonneuses-batteuse', 'moissonneuse-batteuse']),

    // Palier 2 : saisie, verbe + nom (graphie de 1990 admise)
    Z('a11-inv-201', 2, T, 'Ma tante répare des', 'grille-pain', 'grille-pain', 'dans son atelier.', '« Grille » est un verbe et ne change pas ; on grille du pain : grille-pain reste tel quel.', { variants: ['grille-pains'] }),
    Z('a11-inv-202', 2, T, 'Inventés par Mary Anderson en 1903, les', 'essuie-glace', 'essuie-glaces', 'balaient la pluie.', '« Essuie » est un verbe qui ne change pas ; seul le nom « glace » prend un s, essuie-glaces.'),
    Z('a11-inv-203', 2, T, 'Le grand magasin expose des', 'lave-vaisselle', 'lave-vaisselle', 'très silencieux.', '« Lave » est un verbe et ne change pas ; on lave la vaisselle : lave-vaisselle reste tel quel.', { variants: ['lave-vaisselles'] }),
    Z('a11-inv-204', 2, T, 'La quincaillerie vend des', 'ouvre-boîte', 'ouvre-boîtes', 'électriques.', '« Ouvre » est un verbe qui ne change pas ; on ouvre des boîtes : seul « boîte » prend un s.'),
    Z('a11-inv-205', 2, T, 'À New York, les', 'gratte-ciel', 'gratte-ciel', 'ont des ascenseurs très rapides.', '« Gratte » est un verbe qui ne change pas, et il n\'y a qu\'un ciel : gratte-ciel reste tel quel.', { variants: ['gratte-ciels'] }),
    Z('a11-inv-206', 2, T, 'Les', 'garde-boue', 'garde-boue', 'de mon vélo protègent mon pantalon.', '« Garde » est ici un verbe qui ne change pas ; ils gardent de la boue : garde-boue reste tel quel.', { variants: ['garde-boues'] }),
    Z('a11-inv-207', 2, T, 'Le musée expose une collection de', 'tire-bouchon', 'tire-bouchons', 'à levier et à manivelle.', '« Tire » est un verbe qui ne change pas ; ils tirent des bouchons : seul « bouchon » prend un s.', { variants: ['tirebouchons'] }),
    Z('a11-inv-208', 2, T, 'Ce coffret contient des', 'casse-tête', 'casse-tête', 'en bois et en métal.', '« Casse » est un verbe et ne change pas ; on se casse la tête : casse-tête reste tel quel.', { variants: ['casse-têtes'] }),
    Z('a11-inv-209', 2, T, 'Les', 'pare-brise', 'pare-brise', 'des voitures sont en verre feuilleté.', '« Pare » est un verbe et ne change pas ; ils protègent du vent : pare-brise reste tel quel.', { variants: ['pare-brises'] }),
    Z('a11-inv-210', 2, T, 'Dans la trousse de Léo, les deux', 'taille-crayon', 'taille-crayons', 'électriques sont rangés près des feutres.', '« Taille » est un verbe qui ne change pas ; ils taillent des crayons : seul « crayon » prend un s.'),

    // Palier 3 : saisie, petit mot + nom, nom + complément
    Z('a11-inv-301', 3, T, 'Le dimanche, nous passons nos', 'après-midi', 'après-midi', 'au musée des Arts et Métiers.', '« Après » est un petit mot qui ne change jamais : traditionnellement, après-midi reste tel quel.', { variants: ['après-midis'] }),
    Z('a11-inv-302', 3, T, 'Depuis 1840, les', 'timbre-poste', 'timbres-poste', 'servent à envoyer des lettres.', 'Seul « timbre » prend un s : ce sont des timbres pour la poste, et « poste » reste au singulier.'),
    Z('a11-inv-303', 3, T, 'Les', 'arrière-plan', 'arrière-plans', 'de ces photos anciennes sont flous.', '« Arrière » est un petit mot qui ne change pas : seul le nom « plan » prend un s, arrière-plans.'),
    Z('a11-inv-304', 3, T, 'Les deux', 'demi-heure', 'demi-heures', 'de démonstration passent très vite.', 'Placé devant le nom, « demi » ne change jamais : seul « heure » prend un s, demi-heures.'),
    Z('a11-inv-305', 3, T, 'Le salon présente des', 'porte-monnaie', 'porte-monnaie', 'qui se rechargent au soleil.', '« Porte » est un verbe qui ne change pas ; ils portent la monnaie : porte-monnaie reste tel quel.', { variants: ['porte-monnaies', 'portemonnaies'] }),
    Z('a11-inv-306', 3, T, 'Le menuisier range ses', 'pied-de-biche', 'pieds-de-biche', 'à côté des marteaux.', 'Seul « pied » prend un s : « de biche » complète le nom et reste au singulier, pieds-de-biche.'),
    Z('a11-inv-307', 3, T, 'Ces', 'garde-manger', 'garde-manger', 'gardaient la nourriture au frais avant les réfrigérateurs.', '« Garde » vient du verbe « garder », et « le manger » (la nourriture) ne change pas : garde-manger reste tel quel. On admet aussi garde-mangers.', { variants: ['garde-mangers'] }),
    Z('a11-inv-308', 3, T, 'Les', 'abat-jour', 'abat-jour', 'adoucissent la lumière des ampoules.', '« Abat » est un verbe qui ne change pas ; ils rabattent la lumière : abat-jour reste tel quel.', { variants: ['abat-jours'] }),
    Z('a11-inv-309', 3, T, 'Les', 'bateau-mouche', 'bateaux-mouches', 'doivent leur nom à un quartier de Lyon.', '« Bateau » et « mouche » sont deux noms : les deux varient, et « bateau » prend un x.'),
    Z('a11-inv-310', 3, T, 'Les ingénieurs étudient le vol des', 'oiseau-mouche', 'oiseaux-mouches', 'pour créer de petits drones.', '« Oiseau » et « mouche » sont deux noms : les deux varient, et « oiseau » prend un x.'),

    // Palier 4 : saisie, pièges
    Z('a11-inv-401', 4, T, 'Chaque', 'haut-parleur', 'haut-parleur', 'de la salle a son propre câble.', '« Chaque » annonce un seul objet à la fois : le nom composé reste au singulier, haut-parleur.', { variants: ['hautparleur'] }),
    Z('a11-inv-402', 4, T, 'Inventées au XIXe siècle, les couveuses gardent au chaud les', 'nouveau-né', 'nouveau-nés', 'fragiles.', 'Piège : ici, « nouveau » veut dire « nouvellement » (nés depuis peu) : c\'est un adverbe, il ne change pas. Seul « né » prend un s.'),
    Z('a11-inv-403', 4, T, 'Les', 'tourne-disque', 'tourne-disques', 'de mes grands-parents marchent encore.', '« Tourne » est un verbe qui ne change pas ; ils tournent des disques : seul « disque » prend un s.'),
    Z('a11-inv-404', 4, T, 'Sur les vieilles photos, les inventeurs portent souvent des', 'haut-de-forme', 'hauts-de-forme', 'noirs.', 'Piège : ici, « haut » est un nom (le haut d\'un chapeau), pas un adverbe comme dans « haut-parleur » : il prend un s, et « de forme » reste au singulier.'),
    Z('a11-inv-405', 4, T, 'Mes deux', 'arrière-grand-père', 'arrière-grands-pères', 'étaient imprimeurs à Lyon.', '« Arrière » ne change jamais, mais « grand » et « père » prennent un s : arrière-grands-pères.'),
    Z('a11-inv-406', 4, T, 'La navette spatiale américaine a fait de nombreux', 'aller-retour', 'allers-retours', 'entre la Terre et l\'espace.', 'Piège : « aller » et « retour » sont ici employés comme des noms (un aller, un retour) : les deux prennent un s, allers-retours.'),
    Z('a11-inv-407', 4, T, 'Les', 'garde-fou', 'garde-fous', 'de la passerelle protègent les visiteurs de l\'usine.', '« Garde » est un verbe qui ne change pas : seul « fou » prend la marque du pluriel, garde-fous.'),
    Z('a11-inv-408', 4, T, 'Les', 'micro-ordinateur', 'micro-ordinateurs', 'entrent dans les maisons dans les années 1980.', '« Micro » veut dire « petit » et ne change jamais : seul « ordinateur » prend un s.', { variants: ['microordinateurs'] }),
    Z('a11-inv-409', 4, T, 'Le robot chirurgien bouge ses deux', 'avant-bras', 'avant-bras', 'avec une grande précision.', 'Piège : « avant » ne change jamais, et « bras » finit déjà par un s au singulier : avant-bras ne change pas au pluriel.'),
    Z('a11-inv-410', 4, T, 'Nos', 'pique-nique', 'pique-niques', 'au parc des sciences sont toujours joyeux.', '« Nos » annonce le pluriel : « pique-nique » prend un s à la fin, pique-niques.', { variants: ['piqueniques'] })
  ]);

  // Terre 12 : toutes les cartes d'accord mélangées
  const P = LettresBank.form('acc-12', 'pluriel-nom');
  const A = LettresBank.form('acc-12', 'accord-adj');
  const V = LettresBank.form('acc-12', 'sujet-verbe');
  const C = LettresBank.form('acc-12', 'chaine');
  const E = LettresBank.form('acc-12', 'pp-etre');
  const H = LettresBank.form('acc-12', 'pp-avoir');
  const K = LettresBank.form('acc-12', 'couleurs');
  const N = LettresBank.form('acc-12', 'nombres');
  const M2 = LettresBank.form('acc-12', 'tout-meme');
  const R2 = LettresBank.form('acc-12', 'pronominaux');
  const Z2 = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-12', [
    // Palier 1 : QCM, toutes les cartes
    P('a12-inv-101', 1, T, 'Au musée des Arts et Métiers, on admire des', 'métal', 'métaux', 'très anciens.', 'Le petit mot « des » annonce le pluriel : « métal » finit par -al, il devient « métaux ».', ['métals', 'métal', 'métauxs']),
    A('a12-inv-102', 1, T, 'Les nouvelles imprimantes 3D de l\'école sont très', 'précis', 'précises', '.', 'L\'adjectif parle des « imprimantes », féminin pluriel : « précis » prend -es, précises.', ['précis', 'précise', 'précisent']),
    V('a12-inv-103', 1, T, 'Chaque année, des milliers d\'inventeurs', 'déposer', 'déposent', 'un brevet en France.', 'Le sujet « des milliers d\'inventeurs » est au pluriel : on dit « ils déposent », avec -ent.', ['dépose', 'déposes', 'déposer']),
    E('a12-inv-104', 1, T, 'En 1783, les frères Montgolfier sont', 'devenir', 'devenus', 'célèbres grâce à leur ballon.', 'Avec « être », le participe s\'accorde avec « les frères Montgolfier », masculin pluriel : devenus.', ['devenu', 'devenues', 'devenir']),
    H('a12-inv-105', 1, T, 'En 1876, Alexander Graham Bell a', 'présenter', 'présenté', 'son téléphone.', 'Il a présenté quoi ? « son téléphone », placé après le verbe : avec « avoir », pas d\'accord.', ['présentés', 'présentée', 'présenter']),
    K('a12-inv-106', 1, T, 'Les blouses du laboratoire sont souvent', 'blanc', 'blanches', '.', '« Blanc » est une couleur simple : il s\'accorde avec « les blouses », féminin pluriel, blanches.', ['blanc', 'blancs', 'blanche']),
    N('a12-inv-107', 1, T, 'La machine à calculer de Pascal date de', '1642', 'mille six cent quarante-deux', '.', '« Cent » est suivi de « quarante-deux » : il ne termine pas le nombre et ne prend pas de s.', ['mille six cents quarante-deux', 'milles six cent quarante-deux', 'mille six cent quarante deux']),
    M2('a12-inv-108', 1, T, 'Le robot de Léo répond à', 'tout', 'toutes', 'les questions.', '« Tout » est devant « les questions », féminin pluriel : il s\'accorde avec ce nom, toutes.', ['tout', 'tous', 'toute']),
    R2('a12-inv-109', 1, T, 'Les portes de l\'ascenseur se sont', 'refermer', 'refermées', 'sans bruit.', 'Le participe s\'accorde avec le sujet « les portes de l\'ascenseur », féminin pluriel : refermées.', ['refermé', 'refermés', 'refermer']),
    Z2('a12-inv-110', 1, T, 'Les', 'rond-point', 'ronds-points', 'de la ville ont des lampadaires solaires.', '« Rond » est un adjectif et « point » un nom : les deux prennent un s au pluriel, ronds-points.', ['rond-points', 'ronds-point', 'rond-point']),

    // Palier 2 : saisie
    C('a12-inv-201', 2, T, 'Les lampes de bureau de mon grand-père sont', 'ancien', 'anciennes', '.', 'Le chef de la chaîne est « lampes », féminin pluriel, pas « bureau » ni « grand-père » : « ancien » double le n et prend -es.'),
    V('a12-inv-202', 2, T, 'Vous', 'construire', 'construisez', 'une maquette de moulin à vent.', 'Le sujet est « vous » : au présent, le verbe « construire » finit par -ez, vous construisez.'),
    E('a12-inv-203', 2, T, 'Les lycéennes sont', 'partir', 'parties', 'visiter le musée de l\'Air.', 'Avec « être », le participe s\'accorde avec « les lycéennes », féminin pluriel : parties.'),
    H('a12-inv-204', 2, T, 'Les élèves ont', 'dessiner', 'dessiné', 'les plans d\'une éolienne.', 'Ils ont dessiné quoi ? « les plans », placés après le verbe : avec « avoir », le participe reste dessiné.'),
    K('a12-inv-205', 2, T, 'Le designer choisit des boutons', 'orange', 'orange', 'pour sa nouvelle radio.', '« Orange » est une couleur qui vient d\'un fruit : elle reste invariable, même avec « des boutons ».'),
    N('a12-inv-206', 2, T, 'Ce vieux télescope a plus de', '200', 'deux cents', 'ans.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.'),
    P('a12-inv-207', 2, T, 'Dans la vitrine brillent des', 'bijou', 'bijoux', 'sortis d\'une imprimante 3D.', '« Des » annonce le pluriel : « bijou » fait partie des sept noms en -ou qui prennent un x.'),
    A('a12-inv-208', 2, T, 'Les premières voitures à moteur étaient très', 'bruyant', 'bruyantes', '.', 'L\'adjectif parle des « voitures », féminin pluriel : « bruyant » prend -es, bruyantes.'),
    Z2('a12-inv-209', 2, T, 'Les', 'aide-mémoire', 'aide-mémoire', 'du technicien sont collés au mur.', '« Aide » est un verbe qui ne change pas ; ils aident la mémoire : aide-mémoire reste tel quel.', { variants: ['aide-mémoires'] }),
    R2('a12-inv-210', 2, T, 'Les apprenties du vieux garagiste se sont', 'concentrer', 'concentrées', 'sur leur circuit électrique.', 'Le participe s\'accorde avec le sujet « les apprenties », féminin pluriel : concentrées.'),

    // Palier 3 : saisie
    C('a12-inv-301', 3, T, 'Les ingénieurs de cette petite entreprise', 'imaginer', 'imaginent', 'des robots pour les hôpitaux.', 'Qui est-ce qui imagine ? « Les ingénieurs », pas « l\'entreprise » : le verbe prend -ent.'),
    H('a12-inv-302', 3, T, 'Les lunettes que Galilée a', 'construire', 'construites', 'dès 1609 grossissaient les astres.', 'Il a construit quoi ? « que », c\'est-à-dire « les lunettes », placé avant : accord au féminin pluriel.'),
    E('a12-inv-303', 3, T, 'Les premières photographies sont', 'naître', 'nées', 'en France au XIXe siècle.', 'Avec « être », le participe « né » s\'accorde avec « les photographies », féminin pluriel : nées.'),
    N('a12-inv-304', 3, T, 'La tour Eiffel a été inaugurée en', '1889', 'mille huit cent quatre-vingt-neuf', ', pour l\'Exposition universelle.', '« Cent » est suivi d\'autres nombres, pas de s ; « vingt » est suivi de « neuf », pas de s non plus : quatre-vingt-neuf.', { variants: ['dix-huit cent quatre-vingt-neuf', 'dix-huit-cent-quatre-vingt-neuf'] }),
    M2('a12-inv-305', 3, T, 'Sans se connaître, les deux équipes d\'ingénieurs ont trouvé la', 'même', 'même', 'solution.', '« Même » veut dire « pareille » et s\'accorde avec « solution », au singulier, pas avec « les deux équipes ».'),
    K('a12-inv-306', 3, T, 'Les écrans affichent des chiffres', 'vert clair', 'vert clair', 'faciles à lire.', '« Vert clair » est une couleur faite de deux mots : elle reste invariable, même avec « des chiffres ».'),
    R2('a12-inv-307', 3, T, 'Lucie et son frère Hugo se sont', 'associer', 'associés', 'pour créer leur entreprise de robots.', 'Le sujet réunit une fille et un garçon : le participe se met au masculin pluriel, associés.'),
    P('a12-inv-308', 3, T, 'Les artisans nettoient les', 'vitrail', 'vitraux', 'de la cathédrale avec des lasers.', '« Les » annonce le pluriel : « vitrail » fait partie des noms en -ail qui deviennent -aux, vitraux.'),
    A('a12-inv-309', 3, T, 'Cette machine à écrire est', 'ancien', 'ancienne', ', mais elle fonctionne encore.', 'L\'adjectif parle de « cette machine », féminin singulier : « ancien » double le n et prend un e.'),
    Z2('a12-inv-310', 3, T, 'Les', 'wagon-citerne', 'wagons-citernes', 'transportent du lait jusqu\'à la fromagerie.', '« Wagon » et « citerne » sont deux noms : chacun prend la marque du pluriel, wagons-citernes.'),

    // Palier 4 : saisie, pièges mélangés
    H('a12-inv-401', 4, T, 'Les automates que Jacques de Vaucanson a', 'construire', 'construits', 'émerveillaient les visiteurs.', 'Il a construit quoi ? « que », c\'est-à-dire « les automates », placé avant : accord au masculin pluriel.'),
    V('a12-inv-402', 4, T, 'Dans les ateliers de l\'imprimerie', 'travailler', 'travaillent', 'des typographes très habiles.', 'Le sujet est placé après le verbe : qui travaille ? « des typographes », au pluriel, donc -ent.'),
    N('a12-inv-403', 4, T, 'La Bible de Gutenberg compte environ', '1 280', 'mille deux cent quatre-vingts', 'pages.', '« Cent » est suivi d\'autres nombres, pas de s ; « vingt » est multiplié et termine le nombre : -s.', { variants: ['douze cent quatre-vingts', 'douze-cent-quatre-vingts'] }),
    M2('a12-inv-404', 4, T, 'Les voitures électriques d\'aujourd\'hui sont', 'tout', 'tout', 'autres que celles de 1900.', 'Ici, « tout » veut dire « entièrement » : c\'est un adverbe devant l\'adjectif « autres », qui commence par une voyelle, donc il reste « tout ».'),
    R2('a12-inv-405', 4, T, 'Les deux savantes se sont', 'poser', 'posé', 'beaucoup de questions.', 'Elles ont posé quoi ? « beaucoup de questions », placées après le verbe : le participe ne s\'accorde pas.'),
    Z2('a12-inv-406', 4, T, 'Les fusibles protègent la maison des', 'court-circuit', 'courts-circuits', '.', 'Piège : « court » n\'est pas ici un adverbe mais un adjectif (un circuit court) : les deux mots prennent un s, courts-circuits.'),
    C('a12-inv-407', 4, T, 'Le robot et la tablette de Léo sont', 'neuf', 'neufs', '.', 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel, neufs.'),
    E('a12-inv-408', 4, T, 'Marie Curie et sa fille Irène sont', 'devenir', 'devenues', 'célèbres pour leurs recherches.', 'Avec « être », le participe s\'accorde avec « Marie Curie et sa fille », deux femmes : devenues.'),
    K('a12-inv-409', 4, T, 'Ces deux robots ont des yeux', 'turquoise', 'turquoise', 'qui clignotent.', '« Turquoise » est une couleur qui vient d\'une pierre : elle reste invariable, même avec « des yeux ».'),
    P('a12-inv-410', 4, T, 'Le robot ouvre ses', 'œil', 'yeux', 'lumineux quand on lui parle.', '« Ses » annonce le pluriel : le nom « œil » change complètement au pluriel et devient « yeux ».')
  ]);
})();
