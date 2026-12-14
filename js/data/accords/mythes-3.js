/** Thème mythes : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'mythes';
  const M = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const D = LettresBank.form('acc-11', 'mots-composes');
  const P12 = LettresBank.form('acc-12', 'pluriel-nom');
  const A12 = LettresBank.form('acc-12', 'accord-adj');
  const V12 = LettresBank.form('acc-12', 'sujet-verbe');
  const C12 = LettresBank.form('acc-12', 'chaine');
  const E12 = LettresBank.form('acc-12', 'pp-etre');
  const H12 = LettresBank.form('acc-12', 'pp-avoir');
  const K12 = LettresBank.form('acc-12', 'couleurs');
  const N12 = LettresBank.form('acc-12', 'nombres');
  const M12 = LettresBank.form('acc-12', 'tout-meme');
  const R12 = LettresBank.form('acc-12', 'pronominaux');
  const D12 = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 (QCM) : tout devant un nom ou un adjectif, même « pareil » ou « aussi »
    M('a9-myt-101', 1, T, 'Sur son nuage magique, Sun Wukong vole dans le ciel pendant', 'tout', 'toute', 'la journée.', '« Tout » accompagne « la journée », un nom féminin singulier : il s\'accorde avec lui et devient « toute ».', ['tout', 'tous', 'toutes']),
    M('a9-myt-102', 1, T, 'Les neuf Muses n\'ont pas les', 'même', 'mêmes', 'talents : l\'une aime l\'histoire, l\'autre la danse.', 'Ici « mêmes » veut dire « pareils » et parle du nom « talents », au pluriel : il prend un s.', ['même', 'mèmes', 'memes']),
    M('a9-myt-103', 1, T, '', 'tout', 'Tous', 'les dieux de l\'Olympe se réunissent pour le grand banquet.', '« Tous » accompagne « les dieux », un nom masculin pluriel annoncé par « les » : il s\'écrit avec un s.', ['Tout', 'Toute', 'Toutes']),
    M('a9-myt-104', 1, T, '', 'même', 'Même', 'les géants admirent la force du dieu Thor.', 'Ici « même » veut dire « aussi » : placé devant « les géants », il ne change pas et ne prend pas de s.', ['Mêmes', 'Mème', 'Mèmes']),
    M('a9-myt-105', 1, T, 'Avec leur belle voix, les Muses chantent', 'tout', 'toutes', 'les histoires des héros.', '« Toutes » accompagne « les histoires », un nom féminin pluriel : on ajoute -es à « tout », toutes.', ['tout', 'tous', 'toute']),
    M('a9-myt-106', 1, T, 'Le petit Hermès est', 'tout', 'tout', 'fier de la lyre qu\'il vient d\'inventer.', 'Devant l\'adjectif « fier », « tout » veut dire « très » : avec « Hermès », masculin singulier, il reste « tout ».', ['toute', 'tous', 'toutes']),
    M('a9-myt-107', 1, T, 'Apollon et Artémis ont la', 'même', 'même', 'mère : la déesse Léto.', 'Ici « même » veut dire « pareille » et parle de « la mère », un nom au singulier : il ne prend pas de s.', ['mêmes', 'mème', 'mèmes']),
    M('a9-myt-108', 1, T, 'Le dieu Heimdall entend', 'tout', 'tout', ', même la laine qui pousse sur le dos des moutons.', 'Ici « tout » veut dire « toutes les choses » et n\'accompagne aucun nom : il reste « tout », sans e ni s.', ['tous', 'toute', 'toutes']),
    M('a9-myt-109', 1, T, 'Les Égyptiens saluent le dieu Râ', 'tout', 'tous', 'les matins, au lever du soleil.', '« Tous » accompagne « les matins », un nom masculin pluriel : on écrit « tous », avec un s.', ['tout', 'toute', 'toutes']),
    M('a9-myt-110', 1, T, 'Psyché est', 'tout', 'toute', 'surprise de découvrir le palais doré d\'Éros.', 'Devant « surprise », un adjectif féminin qui commence par une consonne, « tout » s\'accorde : toute surprise.', ['tout', 'tous', 'toutes']),

    // Palier 2 (saisie) : tout et même devant un nom
    M('a9-myt-201', 2, T, 'Pénélope tisse', 'tout', 'toute', 'la journée sur son grand métier à tisser.', '« Tout » accompagne « la journée », un nom féminin singulier : il prend un e et s\'écrit « toute ».'),
    M('a9-myt-202', 2, T, 'Thor et Odin ne portent pas les', 'même', 'mêmes', 'armes : un marteau pour l\'un, une lance pour l\'autre.', '« Mêmes » veut dire « pareilles » et parle du nom « armes », au pluriel : il prend un s.'),
    M('a9-myt-203', 2, T, '', 'même', 'Même', 'Zeus écoute avec plaisir la musique d\'Apollon.', 'Ici « même » veut dire « aussi », devant le nom « Zeus » : dans ce sens, il ne change jamais.'),
    M('a9-myt-204', 2, T, 'Les Grecs organisent les jeux Olympiques', 'tout', 'tous', 'les quatre ans, à Olympie.', '« Tous » accompagne « les quatre ans », un nom masculin pluriel : il s\'écrit avec un s.'),
    M('a9-myt-205', 2, T, 'La déesse Déméter fait pousser', 'tout', 'toutes', 'les céréales des champs.', '« Toutes » accompagne « les céréales », un nom féminin pluriel : « tout » prend -es.'),
    M('a9-myt-206', 2, T, 'Le dieu Thot, inventeur de l\'écriture, connaît', 'tout', 'tous', 'les secrets des hiéroglyphes.', '« Tous » accompagne « les secrets », un nom masculin pluriel : on écrit « tous », avec un s.'),
    M('a9-myt-207', 2, T, 'Isis et Nephthys ont les', 'même', 'mêmes', 'parents : Geb, la terre, et Nout, le ciel.', '« Mêmes » veut dire « pareils » et parle du nom pluriel « parents » : il prend un s.'),
    M('a9-myt-208', 2, T, 'Chez les Vikings, on raconte des sagas', 'tout', 'tout', 'l\'hiver au coin du feu.', '« Tout » accompagne « l\'hiver », un nom masculin singulier : il reste « tout », sans s.'),
    M('a9-myt-209', 2, T, 'Héra et Zeus habitent dans le', 'même', 'même', 'palais, au sommet du mont Olympe.', '« Même » veut dire « pareil » et parle du nom « palais », au singulier après « le » : pas de s.'),
    M('a9-myt-210', 2, T, 'Avec sa lyre, Orphée charme', 'même', 'même', 'les arbres et les rochers.', 'Ici « même » veut dire « aussi » devant « les arbres » : dans ce sens, il reste invariable, sans s.'),

    // Palier 3 (saisie) : tout devant un adjectif, même dans des phrases plus longues
    M('a9-myt-301', 3, T, 'Au printemps, Perséphone est', 'tout', 'toute', 'contente de retrouver sa mère Déméter.', 'Devant « contente », un adjectif féminin qui commence par une consonne, « tout » s\'accorde : toute contente.'),
    M('a9-myt-302', 3, T, 'Athéna est', 'tout', 'tout', 'heureuse : les Athéniens ont choisi son olivier.', 'Devant « heureuse », qui commence par un h muet, « tout » veut dire « très » et ne change pas : tout heureuse.'),
    M('a9-myt-303', 3, T, 'Quand sa mère Rhéa le cache dans une grotte de Crète, loin de Cronos, Zeus est encore', 'tout', 'tout', 'petit.', 'Devant l\'adjectif « petit », « tout » veut dire « très » : il parle de Zeus, masculin singulier, et reste « tout ».'),
    M('a9-myt-304', 3, T, 'Après avoir chanté devant les dieux, les neuf Muses sont', 'tout', 'toutes', 'fières de leur succès.', 'Devant « fières », adjectif féminin pluriel qui commence par une consonne, « tout » s\'accorde : toutes fières.'),
    M('a9-myt-305', 3, T, 'Freyja est', 'tout', 'tout', 'émue devant le collier d\'or forgé par les nains.', 'Devant « émue », qui commence par une voyelle, « tout » veut dire « très » et reste « tout », même au féminin.'),
    M('a9-myt-306', 3, T, 'La déesse Bastet devient', 'tout', 'toute', 'douce quand elle prend la forme d\'un chat.', 'Devant « douce », un adjectif féminin qui commence par une consonne, « tout » s\'accorde : toute douce.'),
    M('a9-myt-307', 3, T, 'En écoutant la lyre d\'Orphée, toutes les nymphes de la forêt restent', 'tout', 'tout', 'étonnées.', 'Devant « étonnées », qui commence par une voyelle, « tout » veut dire « très » et ne change pas, même au féminin pluriel.'),
    M('a9-myt-308', 3, T, 'Sous des noms différents, Grecs et Romains prêtent à leurs dieux les', 'même', 'mêmes', 'pouvoirs et les mêmes colères.', '« Mêmes » veut dire « pareils » et parle du nom « pouvoirs », au pluriel : il prend un s.'),
    M('a9-myt-309', 3, T, 'Au matin, après son long voyage sous la terre, la barque du dieu Râ reparaît', 'tout', 'toute', 'brillante à l\'horizon.', 'Devant « brillante », adjectif féminin qui commence par une consonne, « tout » s\'accorde avec « la barque » : toute brillante.'),
    M('a9-myt-310', 3, T, 'Toutes les Valkyries, guerrières d\'Odin, sont', 'tout', 'tout', 'heureuses de conduire les héros au Walhalla.', 'Devant « heureuses », qui commence par un h muet, « tout » veut dire « très » et ne change pas : tout heureuses.'),

    // Palier 4 (saisie) : pièges (tout pronom, tout devant un nombre, même pronom, tout sans petit mot)
    M('a9-myt-401', 4, T, 'Héraclès accomplit douze travaux, et', 'tout', 'tous', 'sont célèbres aujourd\'hui.', 'Ici « tous » remplace « les douze travaux », un nom masculin pluriel : il prend un s.'),
    M('a9-myt-402', 4, T, 'Pour les Panathénées, les Athéniens offrent à Athéna une robe', 'tout', 'toute', 'neuve.', 'Devant « neuve », adjectif féminin qui commence par une consonne, « tout » s\'accorde avec « robe » : toute neuve.'),
    M('a9-myt-403', 4, T, 'Héra, Déméter et Hestia sont les sœurs de Zeus, et', 'tout', 'toutes', 'trois sont filles de Cronos.', '« Toutes » accompagne « trois », qui désigne trois déesses : féminin pluriel, il s\'écrit « toutes ».'),
    M('a9-myt-404', 4, T, 'Les héros changent, mais les étoiles restent les', 'même', 'mêmes', 'depuis l\'époque d\'Homère.', '« Les mêmes » veut dire « les mêmes étoiles » : il parle d\'un nom féminin pluriel et prend un s.'),
    M('a9-myt-405', 4, T, 'Vaincus et', 'même', 'même', 'enchaînés dans le Tartare, les Titans rêvent encore de reprendre le ciel.', 'Ici « même » veut dire « et aussi » devant le participe « enchaînés » : c\'est un adverbe, il ne change pas, malgré le pluriel.'),
    M('a9-myt-406', 4, T, 'Les jumeaux Castor et Pollux voyagent', 'tout', 'tous', 'deux à bord du navire Argo.', '« Tous » accompagne « deux », qui désigne deux héros : masculin pluriel, il prend un s, tous deux.'),
    M('a9-myt-407', 4, T, 'Le dieu Hapi apporte la crue du Nil, source de', 'tout', 'toute', 'vie pour l\'Égypte.', '« Toute » accompagne directement le nom féminin « vie », sans petit mot devant : il s\'accorde et prend un e.'),
    M('a9-myt-408', 4, T, 'Battue à la course par Hippomène, la chasseresse Atalante reste', 'tout', 'toute', 'honteuse un instant, puis accepte de l\'épouser.', '« Honteuse » commence par un h aspiré (on dit « la honte », sans liaison) : il compte comme une consonne, donc toute honteuse.'),
    M('a9-myt-409', 4, T, 'Après la tempête, les voiles du navire Argo sont', 'tout', 'toutes', 'trempées, mais les Argonautes sont saufs.', 'Devant « trempées », adjectif féminin pluriel qui commence par une consonne, « tout » s\'accorde : toutes trempées.'),
    M('a9-myt-410', 4, T, 'À Delphes, les guides racontent qu\'Apollon a vaincu le serpent Python ici', 'même', 'même', ', au pied du mont Parnasse.', 'Placé après l\'adverbe « ici », « même » veut dire « exactement » : c\'est un adverbe, il reste invariable.')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 (QCM) : accord avec le sujet
    R('a10-myt-101', 1, T, 'Éos, la déesse de l\'Aurore, s\'est', 'lever', 'levée', 'la première pour ouvrir les portes du ciel.', 'Qui s\'est levé ? « Éos », une déesse, féminin singulier : le participe s\'accorde avec le sujet, levée.', ['levé', 'levés', 'lever']),
    R('a10-myt-102', 1, T, 'Les dieux de l\'Olympe se sont', 'réunir', 'réunis', 'autour de Zeus pour un festin.', 'Le sujet « les dieux » est masculin pluriel : avec un verbe en « se », le participe s\'accorde, réunis.', ['réuni', 'réunies', 'réunir']),
    R('a10-myt-103', 1, T, 'Le petit Hermès s\'est', 'cacher', 'caché', 'dans son berceau, l\'air innocent.', 'Le sujet « le petit Hermès » est masculin singulier : le participe reste « caché », sans e ni s.', ['cachée', 'cachés', 'cacher']),
    R('a10-myt-104', 1, T, 'Les Valkyries se sont', 'envoler', 'envolées', 'au-dessus des nuages.', 'Qui s\'est envolé ? « Les Valkyries », féminin pluriel : le participe s\'accorde et prend -es, envolées.', ['envolé', 'envolés', 'envoler']),
    R('a10-myt-105', 1, T, 'Les Muses se sont', 'amuser', 'amusées', 'à inventer de nouvelles chansons.', 'Le sujet « les Muses » est féminin pluriel : le participe du verbe « s\'amuser » prend -es, amusées.', ['amusé', 'amusés', 'amuser']),
    R('a10-myt-106', 1, T, 'Un matin, le dieu Thor s\'est', 'réveiller', 'réveillé', 'et a cherché son marteau partout.', 'Le sujet « le dieu Thor » est masculin singulier : le participe reste « réveillé », sans e ni s.', ['réveillée', 'réveillés', 'réveiller']),
    R('a10-myt-107', 1, T, 'Le cheval Pégase s\'est', 'poser', 'posé', 'au sommet du mont Hélicon.', 'Qui s\'est posé ? « Le cheval Pégase », masculin singulier : le participe s\'écrit « posé ».', ['posée', 'posés', 'poser']),
    R('a10-myt-108', 1, T, 'Les nymphes des bois se sont', 'baigner', 'baignées', 'dans une source fraîche.', 'Le sujet « les nymphes » est féminin pluriel : le participe s\'accorde avec lui et prend -es, baignées.', ['baigné', 'baignés', 'baigner']),
    R('a10-myt-109', 1, T, 'La déesse Nout s\'est', 'pencher', 'penchée', 'au-dessus de la terre pour former le ciel.', 'Le sujet « la déesse Nout » est féminin singulier : le participe prend un e, penchée.', ['penché', 'penchées', 'pencher']),
    R('a10-myt-110', 1, T, 'Les Argonautes se sont', 'installer', 'installés', 'sur les bancs de leur navire.', 'Qui s\'est installé ? « Les Argonautes », masculin pluriel : le participe prend un s, installés.', ['installé', 'installées', 'installer']),

    // Palier 2 (saisie) : accord avec le sujet, verbes en -er
    R('a10-myt-201', 2, T, 'Après le banquet, la déesse Héra s\'est', 'reposer', 'reposée', 'dans son palais.', 'Le sujet « la déesse Héra » est féminin singulier : le participe s\'accorde et prend un e, reposée.'),
    R('a10-myt-202', 2, T, 'Les cygnes d\'Apollon se sont', 'envoler', 'envolés', 'vers le pays des Hyperboréens.', 'Le sujet « les cygnes » est masculin pluriel : le participe s\'accorde avec lui et prend un s.'),
    R('a10-myt-203', 2, T, 'La déesse Idunn s\'est', 'promener', 'promenée', 'dans les vergers d\'Asgard.', 'Qui s\'est promené ? « La déesse Idunn », féminin singulier : le participe prend un e, promenée.'),
    R('a10-myt-204', 2, T, 'Selon la légende, les sept Pléiades se sont', 'transformer', 'transformées', 'en étoiles brillantes.', 'Le sujet « les sept Pléiades » est féminin pluriel : le participe prend -es, transformées.'),
    R('a10-myt-205', 2, T, 'Le jeune Thésée s\'est', 'préparer', 'préparé', 'pour son long voyage vers Athènes.', 'Le sujet « le jeune Thésée » est masculin singulier : le participe reste « préparé », sans e ni s.'),
    R('a10-myt-206', 2, T, 'Les dieux égyptiens se sont', 'rassembler', 'rassemblés', 'autour du grand dieu Râ.', 'Qui s\'est rassemblé ? « Les dieux égyptiens », masculin pluriel : le participe prend un s.'),
    R('a10-myt-207', 2, T, 'Au lever du jour, Râ s\'est', 'montrer', 'montré', 'dans le ciel sous la forme d\'un scarabée.', 'Le sujet « Râ » est un dieu, masculin singulier : le participe reste « montré », sans e ni s.'),
    R('a10-myt-208', 2, T, 'Les Néréides se sont', 'approcher', 'approchées', 'du navire pour saluer les marins.', 'Le sujet « les Néréides », des nymphes de la mer, est féminin pluriel : le participe prend -es.'),
    R('a10-myt-209', 2, T, 'Persée et Andromède se sont', 'marier', 'mariés', 'au cours d\'une grande fête.', 'Le sujet réunit un homme et une femme : le participe se met au masculin pluriel, mariés.'),
    R('a10-myt-210', 2, T, 'La chouette d\'Athéna s\'est', 'percher', 'perchée', 'sur l\'épaule de la déesse.', 'Le sujet « la chouette » est féminin singulier : le participe s\'accorde avec lui et prend un e.'),

    // Palier 3 (saisie) : sujet éloigné, participes en -i, -is, -int, sujets à bien lire
    R('a10-myt-301', 3, T, 'Bercé par les nymphes, le petit Zeus s\'est', 'endormir', 'endormi', 'dans une grotte de Crète.', 'Le sujet « le petit Zeus » est masculin singulier : le participe de « s\'endormir » s\'écrit « endormi ».'),
    R('a10-myt-302', 3, T, 'Après une longue course, la déesse Artémis s\'est', 'asseoir', 'assise', 'au bord d\'un ruisseau.', 'Le sujet « la déesse Artémis » est féminin singulier : « assis » prend un e et devient « assise ».'),
    R('a10-myt-303', 3, T, 'Hermès, le messager aux sandales ailées, s\'est', 'mettre', 'mis', 'en route vers l\'Olympe.', 'Le sujet est « Hermès », masculin singulier, pas « les sandales » : le participe s\'écrit « mis ».'),
    R('a10-myt-304', 3, T, 'Les trois Grâces, compagnes d\'Aphrodite, se sont', 'joindre', 'jointes', 'à la danse des Muses.', 'Le sujet « les trois Grâces » est féminin pluriel : « joint » prend -es et devient « jointes ».'),
    R('a10-myt-305', 3, T, 'Ma sœur et ma cousine se sont', 'souvenir', 'souvenues', 'de toutes les aventures d\'Ulysse.', 'Le sujet « ma sœur et ma cousine » est féminin pluriel : le participe « souvenu » prend -es.'),
    R('a10-myt-306', 3, T, 'Au printemps, la nature entière s\'est', 'réjouir', 'réjouie', 'du retour de Perséphone.', 'Qui s\'est réjoui ? « La nature entière », féminin singulier : le participe prend un e, réjouie.'),
    R('a10-myt-307', 3, T, 'Thor et son compagnon Loki se sont', 'déguiser', 'déguisés', 'pour entrer chez les géants.', 'Le sujet « Thor et son compagnon Loki » est masculin pluriel : le participe prend un s, déguisés.'),
    R('a10-myt-308', 3, T, 'Isis, la grande magicienne d\'Égypte, s\'est', 'transformer', 'transformée', 'en oiseau aux ailes immenses.', 'Le sujet est « Isis », féminin singulier, et non « oiseau » : le participe prend un e, transformée.'),
    R('a10-myt-309', 3, T, 'Hier, mon frère et moi, nous nous sommes', 'plonger', 'plongés', 'dans un livre sur les dieux nordiques.', '« Nous » désigne « mon frère et moi » : avec un garçon dans le groupe, le participe est au masculin pluriel.'),
    R('a10-myt-310', 3, T, 'Selon les Égyptiens, les abeilles nées des larmes de Râ se sont', 'répandre', 'répandues', 'sur la terre.', 'Le sujet « les abeilles » est féminin pluriel : le participe « répandu » prend -es, répandues.'),

    // Palier 4 (saisie) : les pièges de la carte
    R('a10-myt-401', 4, T, 'Avant de tisser, Athéna s\'est', 'laver', 'lavé', 'les mains dans une source.', 'Elle a lavé quoi ? « les mains », placées après le verbe : le participe ne s\'accorde pas, lavé.'),
    R('a10-myt-402', 4, T, 'Les jumeaux Apollon et Artémis se sont', 'sourire', 'souri', 'en voyant leur mère Léto.', 'On sourit À quelqu\'un : « se » ne répond pas à la question « qui ? ». Pas d\'accord, souri.'),
    R('a10-myt-403', 4, T, 'Ulysse et Nausicaa se sont', 'parler', 'parlé', 'sur la plage de l\'île des Phéaciens.', 'On parle À quelqu\'un : « se » veut dire « l\'un à l\'autre ». Il ne répond pas à « qui ? » : pas d\'accord, parlé.'),
    R('a10-myt-404', 4, T, 'Sur la scène, les neuf Muses se sont', 'succéder', 'succédé', 'pour chanter les exploits des héros.', 'On succède À quelqu\'un : « se » ne répond pas à « qui ? ». Le participe ne s\'accorde pas, succédé.'),
    R('a10-myt-405', 4, T, 'La déesse Freyja s\'est', 'mettre', 'mis', 'autour du cou le collier Brísingamen.', 'Elle a mis quoi ? « le collier », placé après le verbe : le participe ne s\'accorde pas, mis.'),
    R('a10-myt-406', 4, T, 'La lyre qu\'Hermès s\'est', 'fabriquer', 'fabriquée', 'est faite d\'une carapace de tortue.', 'Il a fabriqué quoi ? « que », mis pour « la lyre », placé avant : le participe s\'accorde, fabriquée.'),
    R('a10-myt-407', 4, T, 'Les Valkyries se sont', 'apercevoir', 'aperçues', 'de l\'arrivée d\'Odin dans la grande salle.', '« S\'apercevoir de » s\'emploie toujours avec « se » : le participe s\'accorde avec « les Valkyries », aperçues.'),
    R('a10-myt-408', 4, T, 'Les Muses se sont', 'rendre', 'rendu', 'compte du talent du jeune berger Hésiode.', 'Elles ont rendu quoi ? « compte », placé après le verbe : le participe ne s\'accorde pas, rendu.'),
    R('a10-myt-409', 4, T, 'Les pommes d\'or qu\'Héraclès s\'est', 'procurer', 'procurées', 'viennent du jardin des Hespérides.', 'Il a procuré quoi ? « que », mis pour « les pommes », placé avant : le participe s\'accorde, procurées.'),
    R('a10-myt-410', 4, T, 'Isis et Nephthys se sont', 'promettre', 'promis', 'de veiller ensemble sur le petit Horus.', 'On promet À quelqu\'un : « se » ne répond pas à « quoi ? », la promesse vient après. Pas d\'accord, promis.')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 (QCM) : noms composés courants
    D('a11-myt-101', 1, T, 'Après la pluie, la déesse Iris fait apparaître des', 'arc-en-ciel', 'arcs-en-ciel', 'au-dessus de la mer.', 'Seul « arc » est un nom qui peut se compter : il prend un s. Il n\'y a qu\'un ciel, donc « ciel » ne change pas.', ['arc-en-ciels', 'arcs-en-ciels', 'arc-en-ciel']),
    D('a11-myt-102', 1, T, 'Héraclès, Persée et Achille sont des', 'demi-dieu', 'demi-dieux', 'célèbres.', '« Demi » placé devant le nom ne change jamais ; seul le nom « dieu » prend la marque du pluriel, un x.', ['demis-dieux', 'demi-dieus', 'demi-dieu']),
    D('a11-myt-103', 1, T, 'Au musée, nous admirons les', 'chef-d\'œuvre', 'chefs-d\'œuvre', 'de la Grèce antique.', 'Ce sont des chefs qui sont « d\'œuvre » : seul le premier nom, « chef », prend un s. « D\'œuvre » ne change pas.', ['chef-d\'œuvres', 'chefs-d\'œuvres', 'chef-d\'œuvre']),
    D('a11-myt-104', 1, T, 'Les', 'bas-relief', 'bas-reliefs', 'du temple de Karnak montrent le dieu Amon.', '« Bas » finit déjà par s, et le nom « relief » prend un s au pluriel, après « les » : des bas-reliefs.', ['bas-relief', 'bas-reliefes', 'bass-reliefs']),
    D('a11-myt-105', 1, T, 'Cronos et Atlas sont les deux', 'grand-père', 'grands-pères', 'du dieu Hermès.', 'Dans « grand-père », « grand » est un adjectif et « père » un nom : les deux prennent un s, grands-pères.', ['grand-pères', 'grands-père', 'grand-père']),
    D('a11-myt-106', 1, T, 'Apollon et Hermès sont des', 'petit-fils', 'petits-fils', 'du titan Cronos.', '« Petit » est un adjectif qui prend un s ; « fils » finit déjà par s et ne change pas : des petits-fils.', ['petit-fils', 'petits-fil', 'petit-fil']),
    D('a11-myt-107', 1, T, 'Athéna et Artémis sont des', 'demi-sœur', 'demi-sœurs', ': elles ont le même père, Zeus.', '« Demi » devant le nom ne change jamais ; seul le nom « sœur » prend un s au pluriel : des demi-sœurs.', ['demis-sœurs', 'demi-sœur', 'demies-sœurs']),
    D('a11-myt-108', 1, T, 'Les centaures sont des', 'homme-cheval', 'hommes-chevaux', ': moitié homme, moitié cheval.', 'Les deux morceaux sont des noms : « homme » prend un s et « cheval » devient « chevaux », des hommes-chevaux.', ['homme-chevaux', 'hommes-chevals', 'hommes-cheval']),
    D('a11-myt-109', 1, T, 'Devant l\'autel d\'Apollon, les danseuses forment deux', 'demi-cercle', 'demi-cercles', '.', '« Demi » placé devant le nom ne change jamais ; seul le nom « cercle » prend un s : deux demi-cercles.', ['demis-cercles', 'demi-cercle', 'demis-cercle']),
    D('a11-myt-110', 1, T, 'Le pétase d\'Hermès et le casque d\'Athéna sont des', 'couvre-chef', 'couvre-chefs', 'célèbres.', '« Couvre » vient du verbe « couvrir » et ne change pas ; le nom « chef » prend un s : des couvre-chefs.', ['couvres-chefs', 'couvre-chef', 'couvres-chef']),

    // Palier 2 (saisie)
    D('a11-myt-201', 2, T, 'Rhéa et Phébé sont les deux', 'grand-mère', 'grands-mères', 'du dieu Apollon.', '« Grand » est un adjectif et « mère » un nom : les deux prennent un s au pluriel, des grands-mères.', { variants: ['grand-mères'] }),
    D('a11-myt-202', 2, T, 'Hélios et Séléné sont des', 'petit-enfant', 'petits-enfants', 'de Gaïa, la Terre.', '« Petit » est un adjectif et « enfant » un nom : les deux prennent un s, des petits-enfants.'),
    D('a11-myt-203', 2, T, 'Les', 'timbre-poste', 'timbres-poste', 'de ma collection montrent les dieux de l\'Olympe.', 'Ce sont des timbres pour la poste : seul « timbre » prend un s, « poste » ne change pas.'),
    D('a11-myt-204', 2, T, 'Hermès offre sa lyre à Apollon, et les deux', 'demi-frère', 'demi-frères', 'deviennent amis.', '« Demi » placé devant le nom ne change jamais ; seul le nom « frère » prend un s : des demi-frères.'),
    D('a11-myt-205', 2, T, 'Pour les Égyptiens, les petits scarabées sculptés sont des', 'porte-bonheur', 'porte-bonheur', 'très appréciés.', '« Porte » vient du verbe « porter » et ne change pas, et le bonheur reste au singulier. On admet aussi porte-bonheurs.', { variants: ['porte-bonheurs'] }),
    D('a11-myt-206', 2, T, 'Hermès et Iris sont les', 'porte-parole', 'porte-parole', 'des dieux de l\'Olympe.', '« Porte » vient du verbe « porter » et ne change pas ; « parole » reste au singulier. On admet aussi porte-paroles.', { variants: ['porte-paroles'] }),
    D('a11-myt-207', 2, T, 'Les', 'sage-femme', 'sages-femmes', 'de la Grèce antique prient Artémis, protectrice des naissances.', '« Sage » est un adjectif et « femme » un nom : les deux prennent un s au pluriel, des sages-femmes.'),
    D('a11-myt-208', 2, T, 'Au printemps, de petits', 'rouge-gorge', 'rouges-gorges', 'chantent dans le jardin des Hespérides.', '« Rouge » est un adjectif et « gorge » un nom : les deux prennent un s au pluriel, des rouges-gorges.'),
    D('a11-myt-209', 2, T, 'Au musée, notre classe passe deux', 'après-midi', 'après-midi', 'à dessiner les statues des dieux grecs.', '« Après » est un petit mot qui ne change pas, et « midi » reste « midi ». On admet aussi « après-midis ».', { variants: ['après-midis'] }),
    D('a11-myt-210', 2, T, 'Les jardiniers du temple d\'Isis arrosent chaque matin les', 'plate-bande', 'plates-bandes', 'de fleurs sacrées.', '« Plate » est un adjectif et « bande » un nom : les deux prennent un s au pluriel, des plates-bandes.'),

    // Palier 3 (saisie)
    D('a11-myt-301', 3, T, 'Les Égyptiennes portent des bracelets d\'or sur les', 'avant-bras', 'avant-bras', 'et aux chevilles.', '« Avant » est un petit mot qui ne change pas, et « bras » finit déjà par s : des avant-bras, sans changement.'),
    D('a11-myt-302', 3, T, 'Ulysse, le plus rusé des héros grecs, parle rarement sans quelques', 'arrière-pensée', 'arrière-pensées', '.', '« Arrière » est un mot invariable qui ne change jamais ; seul le nom « pensée » prend un s : des arrière-pensées.'),
    D('a11-myt-303', 3, T, 'Parmi les déesses de l\'Olympe, Héra compte plusieurs', 'belle-sœur', 'belles-sœurs', ', comme Amphitrite, l\'épouse de Poséidon.', '« Belle » est un adjectif et « sœur » un nom : les deux prennent un s au pluriel, des belles-sœurs.'),
    D('a11-myt-304', 3, T, 'Près de l\'île des Sirènes, le navire d\'Ulysse évite de justesse les', 'haut-fond', 'hauts-fonds', 'cachés sous les vagues.', '« Haut » est un adjectif et « fond » un nom : les deux prennent un s au pluriel, des hauts-fonds.'),
    D('a11-myt-305', 3, T, 'Zeus est le fils de Cronos : ses filles Athéna et Artémis sont donc des', 'petite-fille', 'petites-filles', 'de Cronos.', '« Petite » est un adjectif et « fille » un nom : les deux prennent un s au pluriel, des petites-filles.'),
    D('a11-myt-306', 3, T, 'Les', 'oiseau-lyre', 'oiseaux-lyres', 'd\'Australie doivent leur nom à leur queue, qui rappelle la lyre d\'Apollon.', '« Oiseau » et « lyre » sont deux noms : les deux prennent la marque du pluriel, un x pour « oiseaux », un s pour « lyres ».'),
    D('a11-myt-307', 3, T, 'Dans les', 'basse-cour', 'basses-cours', 'de l\'Égypte ancienne, les oies sont liées au dieu Amon.', '« Basse » est un adjectif et « cour » un nom : les deux prennent un s au pluriel, des basses-cours.'),
    D('a11-myt-308', 3, T, 'Les', 'garde-manger', 'garde-manger', 'des temples égyptiens contiennent du pain et du miel pour les dieux.', '« Garde » vient du verbe « garder », et « le manger » (la nourriture) ne change pas : des garde-manger. On admet aussi garde-mangers.', { variants: ['garde-mangers'] }),
    D('a11-myt-309', 3, T, 'Les nymphes des forêts dansent dans les', 'sous-bois', 'sous-bois', 'au clair de lune.', '« Sous » est un petit mot qui ne change pas, et « bois » finit déjà par s : sous-bois reste invariable.'),
    D('a11-myt-310', 3, T, 'Pour trouver la légende de Thor, tape les', 'mot-clé', 'mots-clés', '« marteau » et « Asgard ».', '« Mot » et « clé » sont deux noms : les deux prennent un s au pluriel, des mots-clés.', { variants: ['mots-clefs'] }),

    // Palier 4 (saisie) : pièges
    D('a11-myt-401', 4, T, 'Gaïa et Ouranos sont les', 'arrière-grand-parent', 'arrière-grands-parents', 'du dieu Apollon.', '« Arrière » est un petit mot qui ne change pas ; « grand » et « parent » prennent un s : arrière-grands-parents.'),
    D('a11-myt-402', 4, T, 'La déesse Hathor, qui veille sur les mères, accueille avec joie les', 'nouveau-né', 'nouveau-nés', '.', '« Nouveau » veut dire ici « nouvellement » (nés depuis peu) : il ne change pas. Seul « né » prend un s : des nouveau-nés.'),
    D('a11-myt-403', 4, T, 'À New York, une statue d\'Atlas portant le ciel se dresse au pied des', 'gratte-ciel', 'gratte-ciel', '.', '« Gratte » vient du verbe « gratter » et il n\'y a qu\'un ciel : rien ne change. On admet aussi gratte-ciels.', { variants: ['gratte-ciels'] }),
    D('a11-myt-404', 4, T, 'À Athènes, les boutiques vendent des', 'porte-monnaie', 'porte-monnaie', 'décorés de la chouette d\'Athéna.', '« Porte » vient du verbe « porter » et ne change pas ; « monnaie » reste au singulier. On admet aussi porte-monnaies.', { variants: ['porte-monnaies', 'portemonnaies'] }),
    D('a11-myt-405', 4, T, 'Eurydice et Psyché sont les', 'bien-aimé', 'bien-aimées', 'd\'Orphée et d\'Éros.', '« Bien » est un adverbe qui ne change jamais ; « aimé » s\'accorde avec Eurydice et Psyché, féminin pluriel : bien-aimées.'),
    D('a11-myt-406', 4, T, 'À la fête des légendes, les enfants font voler des', 'cerf-volant', 'cerfs-volants', 'en forme de Pégase.', '« Cerf » est un nom et « volant » un adjectif : les deux prennent un s au pluriel, des cerfs-volants.'),
    D('a11-myt-407', 4, T, 'Hestia, la première fille, et Hadès, le premier fils, sont les', 'premier-né', 'premiers-nés', 'de Cronos et de Rhéa.', 'Contrairement à « nouveau » dans nouveau-nés, « premier » est un adjectif qui s\'accorde : un frère et une sœur, masculin pluriel, premiers-nés.'),
    D('a11-myt-408', 4, T, 'Dans les forêts autrefois consacrées à Artémis, les', 'garde-chasse', 'gardes-chasse', 'veillent aujourd\'hui sur les biches.', 'Ici « garde » est une personne, donc un nom : il prend un s, au contraire de garde-manger. On admet aussi gardes-chasses.', { variants: ['gardes-chasses'] }),
    D('a11-myt-409', 4, T, 'Au musée, des', 'haut-parleur', 'haut-parleurs', 'racontent l\'histoire de chaque dieu grec.', 'Ici « haut » veut dire « fort, à voix haute » et ne change pas ; seul « parleur » prend un s : des haut-parleurs.', { variants: ['hautparleurs'] }),
    D('a11-myt-410', 4, T, 'Dans la grotte crétoise où Zeus a grandi vivent aujourd\'hui des', 'chauve-souris', 'chauves-souris', 'paisibles.', '« Chauve » est un adjectif qui prend un s ; « souris » finit déjà par s et ne change pas : des chauves-souris.')
  ]);

  LettresBank.add('acc-12', [
    // Palier 1 (QCM) : toutes les cartes mélangées
    P12('a12-myt-101', 1, T, 'Dans les sagas, les Vikings décrivent neuf', 'monde', 'mondes', 'reliés par l\'arbre Yggdrasil.', 'Après le nombre « neuf », le nom est au pluriel : « monde » prend un s, neuf mondes.', ['monde', 'mondex', 'mondent']),
    A12('a12-myt-102', 1, T, 'Les Égyptiens bâtissent des temples', 'grand', 'grands', 'pour honorer leurs dieux.', 'L\'adjectif parle des « temples », masculin pluriel : on ajoute seulement un s, grands.', ['grand', 'grande', 'grandes']),
    V12('a12-myt-103', 1, T, 'Les deux boucs de Thor', 'tirer', 'tirent', 'son char à travers le ciel.', 'Qui est-ce qui tire ? « Les deux boucs », on peut dire « ils » : au présent, le verbe prend -ent.', ['tire', 'tires', 'tirer']),
    C12('a12-myt-104', 1, T, 'Les élèves de la classe', 'lire', 'lisent', 'les aventures de Persée.', 'Le chef de la phrase est « les élèves », pas « la classe » : avec « ils », le verbe s\'écrit « lisent ».', ['lit', 'lis', 'lire']),
    E12('a12-myt-105', 1, T, 'Les jumeaux Castor et Pollux sont', 'devenir', 'devenus', 'une constellation : les Gémeaux.', 'Avec « être », le participe s\'accorde avec le sujet « les jumeaux », masculin pluriel : devenus.', ['devenu', 'devenues', 'devenir']),
    H12('a12-myt-106', 1, T, 'Les dieux ont', 'choisir', 'choisi', 'le mont Olympe pour y vivre.', 'Avec « avoir », la réponse à « quoi ? », « le mont Olympe », vient après : le participe ne s\'accorde pas.', ['choisis', 'choisir', 'choisit']),
    K12('a12-myt-107', 1, T, 'Dans les temples d\'Égypte, Osiris est souvent peint avec une peau', 'vert', 'verte', '.', '« Vert » est une couleur simple : elle s\'accorde avec « une peau », féminin singulier, verte.', ['vert', 'verts', 'vertes']),
    N12('a12-myt-108', 1, T, 'Selon les poèmes nordiques, le Walhalla compte', '540', 'cinq cent quarante', 'portes.', '« Cent » est multiplié par cinq, mais il ne finit pas le nombre : suivi de « quarante », il ne prend pas de s.', ['cinq cents quarante', 'cinq cent quarantes', 'cinq-cents-quarante']),
    M12('a12-myt-109', 1, T, 'Les marins grecs prient Poséidon avant', 'tout', 'toute', 'traversée.', '« Tout » accompagne directement « traversée », un nom féminin singulier : il prend un e, toute.', ['tout', 'tous', 'toutes']),
    R12('a12-myt-110', 1, T, 'Les nymphes de la mer se sont', 'rassembler', 'rassemblées', 'autour de la déesse Thétis.', 'Le sujet « les nymphes » est féminin pluriel : avec un verbe en « se », le participe prend -es.', ['rassemblé', 'rassemblés', 'rassembler']),

    // Palier 2 (saisie)
    D12('a12-myt-201', 2, T, 'Sur les vases grecs, les peintres représentent souvent des', 'demi-dieu', 'demi-dieux', 'comme Héraclès ou Persée.', '« Demi » placé devant le nom ne change jamais ; seul « dieu » prend la marque du pluriel, un x.'),
    P12('a12-myt-202', 2, T, 'Les scribes égyptiens écrivent des', 'hiéroglyphe', 'hiéroglyphes', 'sur les murs des temples.', 'Le petit mot « des » annonce plusieurs hiéroglyphes : le nom prend un s au pluriel.'),
    A12('a12-myt-203', 2, T, 'Isis est une magicienne très', 'puissant', 'puissante', 'qui protège son fils Horus.', 'L\'adjectif parle d\'« une magicienne », féminin singulier : on ajoute un e, puissante.'),
    V12('a12-myt-204', 2, T, 'Vous', 'connaître', 'connaissez', 'sans doute la légende du cheval Pégase.', 'Le sujet est « vous » : au présent, le verbe « connaître » se termine par -ez, vous connaissez.'),
    E12('a12-myt-205', 2, T, 'Ce matin, Léo et Lina sont', 'aller', 'allés', 'au musée des dieux d\'Égypte.', 'Avec « être », on accorde avec le sujet : un garçon et une fille, cela donne le masculin pluriel, allés.'),
    H12('a12-myt-206', 2, T, 'Grâce à une ruse de Loki, Thor a', 'retrouver', 'retrouvé', 'son marteau.', 'Avec « avoir », la réponse à « quoi ? », « son marteau », vient après : le participe ne s\'accorde pas.'),
    K12('a12-myt-207', 2, T, 'Les Égyptiens fabriquent des amulettes', 'turquoise', 'turquoise', 'en l\'honneur de la déesse Hathor.', '« Turquoise » est le nom d\'une pierre devenu couleur : il ne s\'accorde pas, des amulettes turquoise.'),
    N12('a12-myt-208', 2, T, 'Les premiers jeux Olympiques ont lieu en', '776', 'sept cent soixante-seize', 'avant notre ère.', '« Cent » est suivi d\'autres nombres, il ne prend pas de s ; « soixante-seize » prend un trait d\'union.'),
    M12('a12-myt-209', 2, T, 'Les petits Égyptiens écoutent', 'tout', 'toutes', 'les histoires d\'Isis et d\'Horus.', '« Toutes » accompagne « les histoires », un nom féminin pluriel : « tout » prend -es.'),
    R12('a12-myt-210', 2, T, 'Le dieu Heimdall s\'est', 'installer', 'installé', 'près du pont Bifröst pour le surveiller.', 'Avec un verbe en « se », on accorde avec le sujet « le dieu Heimdall », masculin singulier : installé.'),

    // Palier 3 (saisie)
    C12('a12-myt-301', 3, T, 'Les vieilles légendes', 'grec', 'grecques', 'racontent les voyages d\'Ulysse.', 'L\'adjectif parle des « légendes », féminin pluriel : « grec » devient « grecque », puis prend un s.'),
    E12('a12-myt-302', 3, T, 'Selon les Grecs, les neuf Muses sont', 'naître', 'nées', 'en Piérie, au pied du mont Olympe.', 'Avec « être », le participe s\'accorde avec « les Muses », féminin pluriel : « né » devient « nées ».'),
    H12('a12-myt-303', 3, T, 'Les sandales ailées que Persée a', 'recevoir', 'reçues', 'l\'aident à voler.', 'Il a reçu quoi ? « que », mis pour « les sandales », placé avant « avoir » : le participe s\'accorde, reçues.'),
    K12('a12-myt-304', 3, T, 'Sur cette affiche, les ailes de Pégase sont', 'bleu clair', 'bleu clair', 'et brillent comme le ciel.', '« Bleu clair » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « les ailes ».'),
    N12('a12-myt-305', 3, T, 'Dans un grand livre sur l\'Égypte ancienne, notre classe a compté', '80', 'quatre-vingts', 'dieux et déesses.', '« Vingt » est multiplié par quatre et finit le nombre : il prend un s, quatre-vingts.'),
    M12('a12-myt-306', 3, T, 'Quand la statue de la déesse entre dans le temple, toutes les prêtresses d\'Athéna sont', 'tout', 'tout', 'émues.', 'Devant « émues », qui commence par une voyelle, « tout » veut dire « très » et reste « tout », même au féminin pluriel.'),
    R12('a12-myt-307', 3, T, 'Pour tromper le géant Thrym, Thor s\'est', 'habiller', 'habillé', 'en mariée.', 'Le sujet est « Thor », masculin singulier, et non « mariée » : le participe s\'écrit « habillé ».'),
    V12('a12-myt-308', 3, T, 'Sur l\'Olympe, les dieux', 'boire', 'boivent', 'du nectar et mangent de l\'ambroisie.', 'Le sujet « les dieux » est au pluriel : au présent, « boire » devient « ils boivent ».'),
    D12('a12-myt-309', 3, T, 'Les jeunes lecteurs collectionnent des', 'marque-page', 'marque-pages', 'décorés de dieux grecs.', '« Marque » vient du verbe « marquer » et ne change pas ; « page » est un nom qui prend un s.'),
    A12('a12-myt-310', 3, T, 'Les nymphes des sources sont des créatures', 'gentil', 'gentilles', 'et joyeuses.', 'L\'adjectif parle des « créatures », féminin pluriel : « gentil » double son l, gentilles.'),

    // Palier 4 (saisie) : pièges de toutes les cartes
    H12('a12-myt-401', 4, T, 'Les deux corbeaux d\'Odin ? Le dieu les a', 'installer', 'installés', 'sur ses épaules.', 'Il a installé qui ? « les », mis pour « les corbeaux », placé avant « avoir » : le participe s\'accorde, installés.'),
    E12('a12-myt-402', 4, T, 'Après bien des aventures, Persée et Andromède sont', 'retourner', 'retournés', 'ensemble en Grèce.', 'Avec « être », le sujet réunit un homme et une femme : le participe se met au masculin pluriel, retournés.'),
    C12('a12-myt-403', 4, T, 'Dans des terriers confortables', 'vivre', 'vivent', 'les hobbits, comme Bilbon.', 'Qui est-ce qui vit ? « Les hobbits », placés après le verbe : il est au pluriel, vivent.'),
    N12('a12-myt-404', 4, T, 'On raconte l\'histoire d\'Isis et d\'Osiris depuis plus de', '4 000', 'quatre mille', 'ans.', 'Contrairement à « cent » et « vingt », « mille » ne prend jamais de s, même multiplié par quatre : quatre mille.'),
    K12('a12-myt-405', 4, T, 'Sur notre fresque, Isis porte une robe rouge et des sandales', 'or', 'or', 'qui brillent.', '« Or » est le nom d\'un métal devenu couleur : il ne s\'accorde pas, même avec « des sandales ».'),
    R12('a12-myt-406', 4, T, 'Apollon et Hermès se sont', 'échanger', 'échangé', 'une lyre et un troupeau de vaches.', 'Ils ont échangé quoi ? « une lyre et un troupeau », placés après le verbe : pas d\'accord, échangé.'),
    M12('a12-myt-407', 4, T, 'Hébé, la déesse de la jeunesse, est', 'tout', 'toute', 'souriante quand elle sert le nectar aux dieux.', 'Devant « souriante », adjectif féminin qui commence par une consonne, « tout » s\'accorde : toute souriante.'),
    D12('a12-myt-408', 4, T, 'Les sculpteurs grecs créent des', 'haut-relief', 'hauts-reliefs', 'sur les frontons des temples.', 'Ici « haut » est un adjectif qui décrit le relief : les deux mots prennent un s, des hauts-reliefs.'),
    A12('a12-myt-409', 4, T, 'Apollon et sa sœur Artémis sont très', 'adroit', 'adroits', 'au tir à l\'arc.', 'L\'adjectif parle d\'un dieu et d\'une déesse : un masculin et un féminin ensemble donnent le masculin pluriel.'),
    P12('a12-myt-410', 4, T, 'Le dieu Anubis a une tête de chacal : sur les fresques, on voit souvent des', 'chacal', 'chacals', 'noirs.', 'Piège : la plupart des noms en -al font -aux, mais « chacal » fait partie des exceptions, comme bal ou festival : des chacals.')
  ]);
})();
