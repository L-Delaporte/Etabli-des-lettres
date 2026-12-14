/** Thème animaux : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'animaux';
  const M = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const W = LettresBank.form('acc-11', 'mots-composes');
  // Citadelle des Chaînes : toutes les cartes d'accord
  const P = LettresBank.form('acc-12', 'pluriel-nom');
  const A = LettresBank.form('acc-12', 'accord-adj');
  const V = LettresBank.form('acc-12', 'sujet-verbe');
  const C = LettresBank.form('acc-12', 'chaine');
  const E = LettresBank.form('acc-12', 'pp-etre');
  const H = LettresBank.form('acc-12', 'pp-avoir');
  const K = LettresBank.form('acc-12', 'couleurs');
  const N = LettresBank.form('acc-12', 'nombres');
  const X = LettresBank.form('acc-12', 'tout-meme');
  const S = LettresBank.form('acc-12', 'pronominaux');
  const Z = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 : QCM, « tout » devant un nom ou un adjectif simple, « même » pareil ou aussi
    M('a9-ani-101', 1, T, 'Le hérisson dort', 'tout', 'tout', 'l\'hiver sous un tas de feuilles mortes.', '« Tout » accompagne « l\'hiver », un nom masculin singulier : il reste « tout », sans e ni s.', ['tous', 'toute', 'toutes']),
    M('a9-ani-102', 1, T, 'Les poules picorent le grain', 'tout', 'toute', 'la matinée dans la cour.', '« Tout » accompagne « la matinée », un nom féminin singulier : il prend un e, toute la matinée.', ['tout', 'tous', 'toutes']),
    M('a9-ani-103', 1, T, 'La soigneuse nourrit les girafes', 'tout', 'tous', 'les matins à huit heures.', '« Tout » accompagne « les matins », un nom masculin pluriel : il s\'écrit « tous », tous les matins.', ['tout', 'toute', 'toutes']),
    M('a9-ani-104', 1, T, 'Au printemps,', 'tout', 'toutes', 'les hirondelles reviennent à leur nid.', '« Tout » accompagne « les hirondelles », un nom féminin pluriel : il prend -es, toutes les hirondelles.', ['tout', 'tous', 'toute']),
    M('a9-ani-105', 1, T, 'Les deux chatons ont les', 'même', 'mêmes', 'taches grises sur le dos.', 'Ici « même » veut dire « pareil » et accompagne « taches », au pluriel : il prend un s, les mêmes taches.', ['même', 'mème', 'mèmes']),
    M('a9-ani-106', 1, T, '', 'même', 'Même', 'les éléphants adorent se rouler dans la boue.', 'Ici « même » veut dire « aussi » : il ne change pas, même devant « les éléphants », qui est au pluriel.', ['Mêmes', 'Mème', 'Mèmes']),
    M('a9-ani-107', 1, T, 'Le vétérinaire a examiné', 'tout', 'tous', 'les chiots de la portée.', '« Tout » accompagne « les chiots », un nom masculin pluriel : il s\'écrit « tous », tous les chiots.', ['tout', 'toute', 'toutes']),
    M('a9-ani-108', 1, T, 'À sa naissance, le lionceau est', 'tout', 'tout', 'petit.', 'Devant l\'adjectif « petit », « tout » veut dire « très ». Le lionceau est masculin singulier : on écrit « tout ».', ['tous', 'toute', 'toutes']),
    M('a9-ani-109', 1, T, 'La chouette veille', 'tout', 'toute', 'la nuit dans le creux du vieux chêne.', '« Tout » accompagne « la nuit », un nom féminin singulier : il prend un e, toute la nuit.', ['tout', 'tous', 'toutes']),
    M('a9-ani-110', 1, T, 'Les abeilles butinent les', 'même', 'mêmes', 'fleurs que les papillons.', '« Même » veut dire « pareil » et accompagne « fleurs », au pluriel : il prend un s, les mêmes fleurs.', ['même', 'mème', 'mèmes']),

    // Palier 2 : saisie, « tout » devant un nom, « même » pareil ou aussi
    M('a9-ani-201', 2, T, 'Avant la nuit, le berger compte', 'tout', 'tous', 'ses moutons.', '« Tout » accompagne « ses moutons », un nom masculin pluriel : il s\'écrit « tous », tous ses moutons.'),
    M('a9-ani-202', 2, T, 'Le castor travaille', 'tout', 'toute', 'la soirée à construire son barrage.', '« Tout » accompagne « la soirée », un nom féminin singulier : on ajoute un e, toute la soirée.'),
    M('a9-ani-203', 2, T, 'Les deux faons ont la', 'même', 'même', 'robe tachetée de blanc.', '« Même » veut dire « pareil » et accompagne « la robe », au singulier : il ne prend pas de s.'),
    M('a9-ani-204', 2, T, 'Au loin, la louve reconnaît', 'tout', 'toutes', 'les petites voix aiguës de ses louveteaux.', '« Tout » accompagne « les voix », un nom féminin pluriel, même si « petites » s\'intercale : il prend -es, toutes les voix.'),
    M('a9-ani-205', 2, T, 'La nuit, le hérisson mange des limaces, des vers et', 'même', 'même', 'des scarabées.', 'Ici « même » veut dire « aussi » : placé devant « des scarabées », au pluriel, il ne s\'accorde pas et reste « même ».'),
    M('a9-ani-206', 2, T, 'Chaque printemps, les cigognes retrouvent le', 'même', 'même', 'nid sur le clocher.', '« Même » veut dire « pareil » et accompagne « le nid », au singulier : il reste « même », sans s.'),
    M('a9-ani-207', 2, T, 'Comme dans La Cigale et la Fourmi, les fourmis travaillent', 'tout', 'tout', 'l\'été.', '« Tout » accompagne « l\'été », un nom masculin singulier : il ne change pas, tout l\'été.'),
    M('a9-ani-208', 2, T, 'Le matin,', 'tout', 'tous', 'les animaux de la ferme réclament leur repas.', '« Tout » accompagne « les animaux », un nom masculin pluriel : il s\'écrit « tous », tous les animaux.'),
    M('a9-ani-209', 2, T, 'La vétérinaire du village soigne', 'tout', 'toutes', 'les bêtes des environs.', '« Tout » accompagne « les bêtes », un nom féminin pluriel : il prend -es, toutes les bêtes.'),
    M('a9-ani-210', 2, T, 'Dans la mangeoire du jardin, le perroquet et la perruche choisissent les', 'même', 'mêmes', 'graines.', '« Même » veut dire « pareil » et accompagne « graines », au pluriel : il prend un s, les mêmes graines.'),

    // Palier 3 : saisie, « tout » devant un adjectif, « même » qui veut dire « aussi »
    M('a9-ani-301', 3, T, 'La petite chèvre est', 'tout', 'toute', 'blanche, avec une barbiche.', 'Devant « blanche », féminin qui commence par une consonne, « tout » (très) prend un e : toute blanche.'),
    M('a9-ani-302', 3, T, 'Sur ses longues pattes encore fragiles, la petite girafe reste', 'tout', 'tout', 'étourdie après sa naissance.', '« Tout » veut dire « très » devant « étourdie ». Cet adjectif féminin commence par une voyelle : « tout » ne change pas, tout étourdie.'),
    M('a9-ani-303', 3, T, 'Les génisses sont', 'tout', 'toutes', 'contentes de retrouver le pré.', 'Devant « contentes », féminin pluriel qui commence par une consonne, « tout » s\'accorde : toutes contentes.'),
    M('a9-ani-304', 3, T, 'La jeune soigneuse est', 'tout', 'tout', 'émue devant le bébé girafe.', 'Devant « émue », féminin qui commence par une voyelle, « tout » (très) ne change pas : tout émue.'),
    M('a9-ani-305', 3, T, 'Surprise par l\'averse, la chatte de nos voisins est rentrée', 'tout', 'toute', 'trempée.', '« Tout » (très) précède « trempée », qui parle de « la chatte », et non des voisins. Féminin qui commence par une consonne : toute trempée.'),
    M('a9-ani-306', 3, T, 'À côté de Black Beauty, la souris paraît', 'tout', 'toute', 'petite.', 'Devant « petite », féminin qui commence par une consonne, « tout » prend un e : toute petite.'),
    M('a9-ani-307', 3, T, 'Nées au printemps dans le bois voisin, ces deux renardes ont exactement la', 'même', 'même', 'queue touffue et rousse.', '« Même » veut dire « pareil » et accompagne « la queue », au singulier : pas de s, la même queue.'),
    M('a9-ani-308', 3, T, 'Les gorilles du zoo font', 'tout', 'toutes', 'sortes de grimaces amusantes.', '« Tout » accompagne « sortes », un nom féminin pluriel : il prend -es, toutes sortes de grimaces.'),
    M('a9-ani-309', 3, T, 'Les hérissons qui fouillent notre jardin chaque soir sont toujours les', 'même', 'mêmes', 'depuis trois étés.', 'Aucun nom ne suit : « les mêmes » remplace « les mêmes hérissons ». Il désigne des hérissons, au pluriel : il prend un s.'),
    M('a9-ani-310', 3, T, 'Les vaches,', 'même', 'même', 'les plus calmes, adorent lécher la pierre de sel.', 'Ici « même » veut dire « aussi » : il ne change pas, même devant « les plus calmes ».'),

    // Palier 4 : saisie, pièges
    M('a9-ani-401', 4, T, 'La jument est', 'tout', 'tout', 'heureuse de galoper dans le pré.', 'Piège : « heureuse » commence par un h muet, comme une voyelle. « Tout » (très) ne change donc pas : tout heureuse.'),
    M('a9-ani-402', 4, T, 'Lancés à pleine course derrière une gazelle, les guépards sont la vitesse', 'même', 'même', '.', 'Piège : placé après « la vitesse », « même » veut dire « en personne ». Il s\'accorde avec ce nom singulier, et non avec « les guépards » : la vitesse même.'),
    M('a9-ani-403', 4, T, 'Les canetons suivent leur mère : ils sont', 'tout', 'tous', 'là, en file indienne.', 'Ici « tous » remplace « les canetons », masculin pluriel : il s\'écrit « tous » et se prononce « touss ».'),
    M('a9-ani-404', 4, T, 'La loutre, d\'un coup de queue, plonge', 'tout', 'tout', 'au fond de la rivière.', 'Piège : ici « tout » (tout à fait) accompagne « au fond », et non « la loutre ». Devant un adverbe ou un groupe comme « au fond », il ne change pas.'),
    M('a9-ani-405', 4, T, 'Ces deux pandas roux grignotent toujours les', 'même', 'mêmes', 'jeunes pousses de bambou.', 'Piège : l\'adjectif « jeunes » sépare « mêmes » du nom « pousses », au pluriel. « Même » veut dire « pareil » : un s.'),
    M('a9-ani-406', 4, T, 'Le vétérinaire examine', 'tout', 'tout', 'le troupeau de chèvres.', 'Piège : « tout » accompagne « le troupeau », masculin singulier, et non « chèvres ». Il reste donc « tout ».'),
    M('a9-ani-407', 4, T, 'La ruche', 'tout', 'tout', 'entière bourdonne au soleil.', 'Piège : devant « entière », féminin qui commence par une voyelle, « tout » veut dire « complètement » et ne change pas.'),
    M('a9-ani-408', 4, T, 'Les hiboux quittent leur cachette', 'tout', 'toutes', 'les nuits.', 'Piège : « tout » accompagne « les nuits », féminin pluriel, et non « les hiboux ». On écrit donc « toutes ».'),
    M('a9-ani-409', 4, T, 'Effrayée par le renard, la poule se tient', 'tout', 'toute', 'hérissée au fond du poulailler.', 'Piège : le h de « hérissée » est aspiré (on dit « le hérisson », sans apostrophe) : il compte comme une consonne. « Tout » prend donc un e : toute hérissée.'),
    M('a9-ani-410', 4, T, 'Au printemps, les deux ourses ont mis bas dans la grotte', 'même', 'même', 'où elles étaient nées.', 'Piège : « même » suit « la grotte » et veut dire « précisément celle-là ». Il s\'accorde avec ce nom singulier, et non avec « les deux ourses » : la grotte même.'),
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 : QCM, accord avec le sujet
    R('a10-ani-101', 1, T, 'Ce matin, les poules se sont', 'réveiller', 'réveillées', 'avant le coq.', 'Le participe s\'accorde avec le sujet « les poules », féminin pluriel : on ajoute -es, réveillées.', ['réveillé', 'réveillés', 'réveiller']),
    R('a10-ani-102', 1, T, 'Le chaton s\'est', 'cacher', 'caché', 'sous la couverture du canapé.', 'Le sujet « le chaton » est masculin singulier : le participe reste « caché », sans e ni s.', ['cachée', 'cachés', 'cacher']),
    R('a10-ani-103', 1, T, 'Les moineaux se sont', 'envoler', 'envolés', 'ensemble vers le toit de la grange.', 'Le participe s\'accorde avec le sujet « les moineaux », masculin pluriel : il prend un s, envolés.', ['envolé', 'envolées', 'envoler']),
    R('a10-ani-104', 1, T, 'La vache s\'est', 'coucher', 'couchée', 'dans l\'herbe fraîche du pré.', 'Le sujet « la vache » est féminin singulier : le participe prend un e, couchée.', ['couché', 'couchées', 'coucher']),
    R('a10-ani-105', 1, T, 'Les lionceaux se sont', 'amuser', 'amusés', 'avec la queue de leur mère.', 'Le participe s\'accorde avec le sujet « les lionceaux », masculin pluriel : il prend un s, amusés.', ['amusé', 'amusées', 'amuser']),
    R('a10-ani-106', 1, T, 'La tortue s\'est', 'promener', 'promenée', 'lentement dans le potager.', 'Le sujet « la tortue » est féminin singulier : le participe prend un e, promenée.', ['promené', 'promenées', 'promener']),
    R('a10-ani-107', 1, T, 'Les chèvres se sont', 'installer', 'installées', 'sur le muret, au soleil.', 'Le participe s\'accorde avec le sujet « les chèvres », féminin pluriel : on ajoute -es, installées.', ['installé', 'installés', 'installer']),
    R('a10-ani-108', 1, T, 'Le vieux chien s\'est', 'endormir', 'endormi', 'devant la cheminée.', 'Le sujet « le vieux chien » est masculin singulier : le participe reste « endormi », sans e ni s.', ['endormie', 'endormis', 'endormir']),
    R('a10-ani-109', 1, T, 'Les marmottes se sont', 'dresser', 'dressées', 'sur leurs pattes arrière.', 'Le participe s\'accorde avec le sujet « les marmottes », féminin pluriel : on ajoute -es, dressées.', ['dressé', 'dressés', 'dresser']),
    R('a10-ani-110', 1, T, 'Le soigneur s\'est', 'approcher', 'approché', 'doucement des flamants roses.', 'Le sujet « le soigneur » est masculin singulier : le participe reste « approché », sans e ni s.', ['approchée', 'approchés', 'approcher']),

    // Palier 2 : saisie, accord avec le sujet
    R('a10-ani-201', 2, T, 'Les canards du vieux moulin se sont', 'baigner', 'baignés', 'dans la mare.', 'Le sujet est « les canards », et non « le vieux moulin » : masculin pluriel, le participe prend un s, baignés.'),
    R('a10-ani-202', 2, T, 'La jeune vétérinaire s\'est', 'pencher', 'penchée', 'vers le petit agneau.', 'Le sujet « la jeune vétérinaire » est féminin singulier : le participe prend un e, penchée.'),
    R('a10-ani-203', 2, T, 'Les abeilles de notre ruche se sont', 'poser', 'posées', 'sur les fleurs de lavande.', 'Le sujet est « les abeilles », et non « notre ruche » : féminin pluriel, on ajoute -es, posées.'),
    R('a10-ani-204', 2, T, 'Sous la haie, le hérisson s\'est', 'rouler', 'roulé', 'en boule.', 'Le sujet « le hérisson » est masculin singulier : le participe reste « roulé », sans e ni s.'),
    R('a10-ani-205', 2, T, 'Pendant la tempête de neige, les louveteaux se sont', 'blottir', 'blottis', 'contre leur mère.', 'Le participe s\'accorde avec le sujet « les louveteaux », masculin pluriel : il prend un s, blottis.'),
    R('a10-ani-206', 2, T, 'L\'oie blanche s\'est', 'avancer', 'avancée', 'fièrement vers la mare.', 'Le sujet « l\'oie blanche » est féminin singulier : le participe prend un e, avancée.'),
    R('a10-ani-207', 2, T, 'Les girafes du parc, assoiffées, se sont', 'arrêter', 'arrêtées', 'près du point d\'eau.', 'Le participe s\'accorde avec le sujet « les girafes », féminin pluriel, malgré « du parc » qui s\'intercale : arrêtées.'),
    R('a10-ani-208', 2, T, 'Après sa course, le cheval s\'est', 'ébrouer', 'ébroué', 'dans le paddock.', 'Le sujet « le cheval » est masculin singulier : le participe reste « ébroué », sans e ni s.'),
    R('a10-ani-209', 2, T, 'Dès l\'aube, les fourmis se sont', 'mettre', 'mises', 'au travail.', 'Le sujet « les fourmis » est féminin pluriel : « mis » devient « mises » (on entend le s au féminin).'),
    R('a10-ani-210', 2, T, 'La chouette s\'est', 'percher', 'perchée', 'sur la plus haute branche.', 'Le sujet « la chouette » est féminin singulier : le participe prend un e, perchée.'),

    // Palier 3 : saisie, sujets plus difficiles (nous, vous, tu, inversion, participes irréguliers)
    R('a10-ani-301', 3, T, 'Nous, les filles du club nature, nous nous sommes', 'lever', 'levées', 'tôt pour voir les biches.', '« Nous » désigne « les filles du club nature », féminin pluriel : le participe prend -es, levées.'),
    R('a10-ani-302', 3, T, 'Les deux poneys se sont', 'mettre', 'mis', 'à trotter côte à côte.', 'Le sujet « les deux poneys » est masculin pluriel : le participe « mis » finit déjà par un s.'),
    R('a10-ani-303', 3, T, 'Tout l\'hiver, les mésanges du jardin de mon grand-père se sont', 'nourrir', 'nourries', 'de graines de tournesol.', 'Le sujet est « les mésanges », et non « le jardin » ou « mon grand-père ». Féminin pluriel : on ajoute -es, nourries.'),
    R('a10-ani-304', 3, T, 'Vous, les garçons, vous vous êtes', 'occuper', 'occupés', 'des lapins de la classe.', '« Vous » désigne « les garçons », masculin pluriel : le participe prend un s, occupés.'),
    R('a10-ani-305', 3, T, 'Au coucher du soleil, Mère Louve s\'est', 'étendre', 'étendue', 'près de Mowgli et de ses petits.', 'Le sujet « Mère Louve » est féminin singulier : le participe « étendu » prend un e, étendue.'),
    R('a10-ani-306', 3, T, 'Lucie, tu t\'es', 'inscrire', 'inscrite', 'au stage de soigneuse animalière ?', '« Tu », c\'est Lucie, une fille : le participe « inscrit » prend un e, inscrite.'),
    R('a10-ani-307', 3, T, 'Après le repas, les deux tigresses se sont', 'asseoir', 'assises', 'à l\'ombre du rocher.', 'Le participe de « s\'asseoir » est « assis ». Le sujet « les deux tigresses » est féminin pluriel : assises.'),
    R('a10-ani-308', 3, T, 'Ma grand-mère s\'est', 'souvenir', 'souvenue', 'du nom de chacune de ses vaches.', 'Le sujet « ma grand-mère » est féminin singulier : le participe « souvenu » prend un e, souvenue.'),
    R('a10-ani-309', 3, T, 'Clara et Léa, vous vous êtes', 'approcher', 'approchées', 'sans bruit des chevreuils.', '« Vous » désigne Clara et Léa, deux filles : féminin pluriel, le participe prend -es, approchées.'),
    R('a10-ani-310', 3, T, 'Dans la clairière se sont', 'réunir', 'réunis', 'les jeunes cerfs.', 'Le sujet est placé après le verbe : qui s\'est réuni ? « Les jeunes cerfs », masculin pluriel : réunis.'),

    // Palier 4 : saisie, pièges de la carte
    R('a10-ani-401', 4, T, 'Les chattes se sont', 'lécher', 'léché', 'les pattes avec soin.', 'Elles ont léché quoi ? « Les pattes », placées après le verbe : le participe ne s\'accorde pas, léché.'),
    R('a10-ani-402', 4, T, 'Les deux perruches se sont', 'parler', 'parlé', 'toute la matinée.', 'Piège : on parle À quelqu\'un. « Se » n\'est pas ce qu\'on parle : le participe ne s\'accorde pas, parlé.'),
    R('a10-ani-403', 4, T, 'Les deux soigneuses se sont', 'sourire', 'souri', 'en voyant le girafon se lever.', 'Piège : on sourit À quelqu\'un. « Se » n\'est pas ce qu\'on sourit : le participe reste « souri ».'),
    R('a10-ani-404', 4, T, 'La vétérinaire s\'est', 'laver', 'lavé', 'les mains avant de soigner le chiot.', 'Elle a lavé quoi ? « Les mains », placées après le verbe : le participe ne s\'accorde pas, lavé.'),
    R('a10-ani-405', 4, T, 'Les mouettes se sont', 'répondre', 'répondu', 'd\'un rocher à l\'autre.', 'Piège : on répond À quelqu\'un. « Se » n\'est pas ce qu\'on répond : le participe ne s\'accorde pas.'),
    R('a10-ani-406', 4, T, 'Les deux ânesses se sont', 'plaire', 'plu', 'dès le premier jour.', 'Piège : on plaît À quelqu\'un. « Se » n\'est pas ce qu\'on plaît : le participe reste « plu ».'),
    R('a10-ani-407', 4, T, 'La biche s\'est', 'gratter', 'gratté', 'le cou contre un tronc.', 'Elle a gratté quoi ? « Le cou », placé après le verbe : le participe ne s\'accorde pas, gratté.'),
    R('a10-ani-408', 4, T, 'Les nids que les hirondelles se sont', 'construire', 'construits', 'sont faits de boue.', 'Elles ont construit quoi ? « Que », mis pour « les nids », placé avant : accord au masculin pluriel.'),
    R('a10-ani-409', 4, T, 'Les deux perroquets se sont', 'partager', 'partagé', 'une grosse mangue.', 'Ils ont partagé quoi ? « Une grosse mangue », placée après le verbe : le participe ne s\'accorde pas.'),
    R('a10-ani-410', 4, T, 'En entendant le renard, les poules se sont', 'rendre', 'rendu', 'compte du danger.', 'Piège : elles ont rendu quoi ? « Compte », placé après le verbe : le participe ne s\'accorde pas, rendu.'),
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 : QCM, nom + adjectif, nom + nom, verbe + nom
    W('a11-ani-101', 1, T, 'Au printemps, deux', 'rouge-gorge', 'rouges-gorges', 'chantent dans le jardin.', '« Rouge » (adjectif) et « gorge » (nom) peuvent tous les deux prendre un s : des rouges-gorges.', ['rouge-gorges', 'rouges-gorge', 'rouge-gorge']),
    W('a11-ani-102', 1, T, 'Les', 'chauve-souris', 'chauves-souris', 'sortent de la grotte à la tombée du jour.', '« Chauve » (adjectif) prend un s. « Souris » finit déjà par un s : des chauves-souris.', ['chauve-souris', 'chauves-souri', 'chauve-souries']),
    W('a11-ani-103', 1, T, 'Les', 'oiseau-mouche', 'oiseaux-mouches', 'boivent le nectar des fleurs.', 'Deux noms : « oiseau » prend un x, « mouche » prend un s. Ce sont des oiseaux pas plus gros que des mouches.', ['oiseau-mouches', 'oiseaux-mouche', 'oiseaus-mouches']),
    W('a11-ani-104', 1, T, 'Le soigneur nourrit les', 'porc-épic', 'porcs-épics', 'avec des pommes et des carottes.', '« Porc » (nom) et « épic » prennent tous les deux un s au pluriel : des porcs-épics.', ['porc-épics', 'porcs-épic', 'porc-épic']),
    W('a11-ani-105', 1, T, 'Dans le marais, les', 'martin-pêcheur', 'martins-pêcheurs', 'plongent pour pêcher.', '« Martin » et « pêcheur » sont deux noms : chacun prend un s, des martins-pêcheurs.', ['martin-pêcheurs', 'martins-pêcheur', 'martin-pêcheur']),
    W('a11-ani-106', 1, T, 'Les', 'poisson-scie', 'poissons-scies', 'vivent dans les mers chaudes.', 'Deux noms : « poisson » et « scie » prennent tous les deux un s au pluriel, des poissons-scies.', ['poisson-scies', 'poissons-scie', 'poisson-scie']),
    W('a11-ani-107', 1, T, 'Les', 'poisson-clown', 'poissons-clowns', 'se cachent dans les anémones de mer.', 'Deux noms : « poisson » et « clown » prennent tous les deux un s, des poissons-clowns.', ['poisson-clowns', 'poissons-clown', 'poisson-clown']),
    W('a11-ani-108', 1, T, 'Les', 'requin-marteau', 'requins-marteaux', 'nagent en groupe près des côtes.', 'Deux noms : « requin » prend un s et « marteau » prend un x, comme au pluriel ordinaire : des requins-marteaux.', ['requin-marteaux', 'requins-marteau', 'requins-marteaus']),
    W('a11-ani-109', 1, T, 'Les', 'chien-guide', 'chiens-guides', 'accompagnent leurs maîtres dans la rue.', 'Deux noms : « chien » et « guide » prennent tous les deux un s, des chiens-guides.', ['chien-guides', 'chiens-guide', 'chien-guide']),
    W('a11-ani-110', 1, T, 'Les', 'perce-oreille', 'perce-oreilles', 'se cachent sous les pierres du jardin.', '« Perce » est un verbe : il ne change pas. Seul le nom « oreille » prend un s, des perce-oreilles.', ['perces-oreilles', 'perce-oreille', 'perces-oreille']),

    // Palier 2 : saisie, nom + adjectif et nom + nom
    W('a11-ani-201', 2, T, 'Les', 'chien-loup', 'chiens-loups', 'courent dans la neige avec leur maître.', 'Deux noms : « chien » et « loup » prennent tous les deux un s au pluriel, des chiens-loups.'),
    W('a11-ani-202', 2, T, 'Deux', 'chat-huant', 'chats-huants', 'hululent dans le vieux grenier.', '« Chat » (nom) et « huant » (adjectif) prennent tous les deux un s : des chats-huants.'),
    W('a11-ani-203', 2, T, 'Les', 'basse-cour', 'basses-cours', 'du village sont pleines de poules et de canards.', '« Basse » (adjectif) et « cour » (nom) prennent tous les deux un s : des basses-cours.'),
    W('a11-ani-204', 2, T, 'Les', 'grand-duc', 'grands-ducs', 'sont les plus grands hiboux d\'Europe.', '« Grand » (adjectif) et « duc » (nom) prennent tous les deux un s : des grands-ducs.'),
    W('a11-ani-205', 2, T, 'En Australie, les', 'oiseau-lyre', 'oiseaux-lyres', 'imitent le chant des autres oiseaux.', 'Deux noms : « oiseau » prend un x et « lyre » prend un s, des oiseaux-lyres.'),
    W('a11-ani-206', 2, T, 'Après la pluie, les', 'petit-gris', 'petits-gris', 'sortent de sous les feuilles.', '« Petit » (adjectif) prend un s. « Gris » finit déjà par un s : ces escargots sont des petits-gris.'),
    W('a11-ani-207', 2, T, 'Mes deux', 'grand-mère', 'grands-mères', 'élèvent des chèvres dans le Jura.', '« Grand » et « mère » prennent un s : des grands-mères. On admet aussi « grand-mères ».', { variants: ['grand-mères'] }),
    W('a11-ani-208', 2, T, 'Les', 'chou-fleur', 'choux-fleurs', 'du potager attirent les chenilles.', 'Deux noms : « chou » prend un x (c\'est un des sept mots en -ou) et « fleur » prend un s.'),
    W('a11-ani-209', 2, T, 'Les', 'poisson-chat', 'poissons-chats', 'fouillent la vase au fond de l\'étang.', 'Deux noms : « poisson » et « chat » prennent tous les deux un s au pluriel, des poissons-chats.'),
    W('a11-ani-210', 2, T, 'Sur la plage, nous faisons voler des', 'cerf-volant', 'cerfs-volants', 'en forme de papillon.', '« Cerf » (nom) et « volant » (adjectif) prennent tous les deux un s : des cerfs-volants.'),

    // Palier 3 : saisie, verbes et petits mots qui ne changent pas
    W('a11-ani-301', 3, T, 'Nous passons nos', 'après-midi', 'après-midi', 'à observer les écureuils.', '« Après » est un petit mot qui ne change pas : des après-midi. On admet aussi « après-midis » depuis 1990.', { variants: ['après-midis'] }),
    W('a11-ani-302', 3, T, 'Les', 'garde-manger', 'garde-manger', 'des écureuils sont remplis de noisettes.', '« Garde » vient du verbe « garder », et « le manger » (la nourriture) ne change pas : des garde-manger. On admet aussi « garde-mangers ».', { variants: ['garde-mangers'] }),
    W('a11-ani-303', 3, T, 'Pour la sortie à la ferme, les élèves ont pris leurs', 'porte-monnaie', 'porte-monnaie', 'dans leur sac.', '« Porte » est un verbe et la monnaie ne se compte pas : des porte-monnaie. On admet aussi « porte-monnaies ».', { variants: ['porte-monnaies', 'portemonnaies'] }),
    W('a11-ani-304', 3, T, 'Les', 'garde-fou', 'garde-fous', 'du petit pont protègent les chèvres.', '« Garde » est un verbe : il ne change pas. Seul le second mot prend un s, des garde-fous.'),
    W('a11-ani-305', 3, T, 'Les', 'pique-nique', 'pique-niques', 'au bord de l\'étang attirent les canards.', '« Pique » est un verbe : il ne change pas. Seul « nique » prend un s, des pique-niques.', { variants: ['piqueniques'] }),
    W('a11-ani-306', 3, T, 'Au zoo, des', 'haut-parleur', 'haut-parleurs', 'annoncent le repas des otaries.', 'Ici « haut » veut dire « fort » (ils parlent haut) : il ne change pas. Seul « parleur » prend un s.', { variants: ['hautparleurs'] }),
    W('a11-ani-307', 3, T, 'Les', 'chef-d\'œuvre', 'chefs-d\'œuvre', 'de ce peintre représentent des chevaux.', 'Seul « chef » prend un s : « œuvre » reste au singulier. On écrit donc des chefs-d\'œuvre.'),
    W('a11-ani-308', 3, T, 'Devant l\'enclos des kangourous, des parents portent leurs bébés dans des', 'porte-bébé', 'porte-bébés', '.', '« Porte » est un verbe : il ne change pas. Seul le nom « bébé » prend un s, des porte-bébés.'),
    W('a11-ani-309', 3, T, 'Après le bain, le toiletteur sèche les caniches avec deux', 'sèche-cheveux', 'sèche-cheveux', '.', '« Sèche » est un verbe et « cheveux » est déjà au pluriel : le mot ne change pas, des sèche-cheveux.'),
    W('a11-ani-310', 3, T, 'Les', 'pique-bœuf', 'pique-bœufs', 'se perchent sur le dos des buffles.', '« Pique » est un verbe : il ne change pas. Seul le nom « bœuf » prend un s, des pique-bœufs.'),

    // Palier 4 : saisie, pièges
    W('a11-ani-401', 4, T, 'La vétérinaire veille sur les', 'nouveau-né', 'nouveau-nés', 'de la bergerie.', 'Piège : « nouveau » veut dire « nouvellement » (nés depuis peu) et ne change pas. Seul « né » prend un s, des nouveau-nés.'),
    W('a11-ani-402', 4, T, 'Mes deux', 'arrière-grand-mère', 'arrière-grands-mères', 'ont toujours eu des chats.', '« Arrière » ne change pas ; « grand » et « mère » prennent un s. On admet aussi « arrière-grand-mères ».', { variants: ['arrière-grand-mères'] }),
    W('a11-ani-403', 4, T, 'Les petits cochons ont tous la queue en', 'tire-bouchon', 'tire-bouchon', '.', 'Piège : chaque cochon a une seule queue, roulée comme un tire-bouchon. Le mot reste au singulier.', { variants: ['tirebouchon'] }),
    W('a11-ani-404', 4, T, 'Chaque', 'rouge-gorge', 'rouge-gorge', 'défend son coin de jardin en chantant.', 'Piège : après « chaque », le nom reste au singulier. On écrit donc « rouge-gorge », sans s.'),
    W('a11-ani-405', 4, T, 'Les', 'va-et-vient', 'va-et-vient', 'des fourmis autour de la fourmilière m\'amusent.', 'Piège : « va » et « vient » sont des verbes, « et » un petit mot. Rien ne change : des va-et-vient.'),
    W('a11-ani-406', 4, T, 'Le soigneur passe deux', 'demi-heure', 'demi-heures', 'par jour avec les bébés singes.', 'Piège : « demi » placé devant le nom ne change jamais. Seul « heure » prend un s, deux demi-heures.'),
    W('a11-ani-407', 4, T, 'Dans la réserve, les', 'garde-chasse', 'gardes-chasse', 'surveillent les cerfs et les sangliers.', 'Piège : ici « garde » n\'est pas le verbe, c\'est la personne qui garde : un nom, qui prend un s. On admet aussi « gardes-chasses ».', { variants: ['gardes-chasses'] }),
    W('a11-ani-408', 4, T, 'Le zoo a envoyé des', 'faire-part', 'faire-part', 'pour annoncer la naissance du bébé panda.', 'Piège : « faire » est un verbe et « part » ne se compte pas ici : des faire-part. On admet aussi « faire-parts ».', { variants: ['faire-parts'] }),
    W('a11-ani-409', 4, T, 'Les', 'ver à soie', 'vers à soie', 'se nourrissent de feuilles de mûrier.', 'Piège : seul « ver » prend un s. Ce sont des vers qui fabriquent de la soie : « soie » reste au singulier.'),
    W('a11-ani-410', 4, T, 'Les', 'sous-bois', 'sous-bois', 'de la forêt abritent les biches et les faons.', 'Piège : « sous » est un petit mot qui ne change pas, et « bois » finit déjà par un s : des sous-bois.'),
  ]);

  LettresBank.add('acc-12', [
    // Palier 1 : QCM, toutes les cartes
    P('a12-ani-101', 1, T, 'Dans la forêt, les jeunes', 'hibou', 'hiboux', 'apprennent à voler la nuit.', 'Après « les », le nom est au pluriel. « Hibou » est un des sept mots en -ou qui prennent un x : hiboux.', ['hibous', 'hibou', 'hiboues']),
    A('a12-ani-102', 1, T, 'La vétérinaire soigne une chienne très', 'doux', 'douce', 'avec ses petits.', 'L\'adjectif parle de « une chienne », féminin singulier : « doux » devient « douce » au féminin.', ['doux', 'douse', 'douces']),
    V('a12-ani-103', 1, T, 'Chaque soir, les grenouilles de la mare', 'chanter', 'chantent', 'sous la lune.', 'Qui est-ce qui chante ? « Les grenouilles de la mare », au pluriel : le verbe prend -ent, elles chantent.', ['chante', 'chantes', 'chanter']),
    E('a12-ani-104', 1, T, 'Avant l\'averse, les deux juments sont', 'rentrer', 'rentrées', 'à l\'écurie.', 'Avec « être », le participe s\'accorde avec le sujet « les deux juments », féminin pluriel : rentrées.', ['rentré', 'rentrés', 'rentrer']),
    H('a12-ani-105', 1, T, 'L\'écureuil a', 'cacher', 'caché', 'des noisettes sous la mousse.', 'Avec « avoir », pas d\'accord avec le sujet. Il a caché quoi ? « Des noisettes », placées après le verbe : caché.', ['cachées', 'cachés', 'cacher']),
    K('a12-ani-106', 1, T, 'Les flamants', 'rose', 'roses', 'dorment sur une seule patte.', '« Rose » fait partie des couleurs qui s\'accordent, comme mauve ou fauve : des flamants roses.', ['rose', 'rosent', 'rosées']),
    N('a12-ani-107', 1, T, 'Le troupeau compte', '80', 'quatre-vingts', 'brebis et deux béliers.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatre vingt', 'quatres-vingts']),
    X('a12-ani-108', 1, T, 'Le nid du roitelet est', 'tout', 'tout', 'petit et bien caché dans le lierre.', 'Devant l\'adjectif « petit », « tout » veut dire « très ». Le nid est masculin singulier : on écrit « tout ».', ['tous', 'toute', 'toutes']),
    S('a12-ani-109', 1, T, 'Les loutres se sont', 'rouler', 'roulées', 'dans la neige fraîche.', 'Le participe s\'accorde avec le sujet « les loutres », féminin pluriel : on ajoute -es, roulées.', ['roulé', 'roulés', 'rouler']),
    Z('a12-ani-110', 1, T, 'Les', 'poisson-lune', 'poissons-lunes', 'flottent près de la surface.', 'Deux noms : « poisson » et « lune » prennent tous les deux un s au pluriel, des poissons-lunes.', ['poisson-lunes', 'poissons-lune', 'poisson-lune']),

    // Palier 2 : saisie
    P('a12-ani-201', 2, T, 'Ce matin, le vétérinaire a vacciné les', 'cheval', 'chevaux', 'du centre équestre.', 'Après « les », le nom est au pluriel : « cheval » finit par -al, il devient « chevaux ».'),
    A('a12-ani-202', 2, T, 'Deux marmottes', 'joueur', 'joueuses', 'se poursuivent dans l\'herbe.', 'L\'adjectif parle de « deux marmottes », féminin pluriel : « joueur » devient « joueuses ».'),
    V('a12-ani-203', 2, T, 'Les castors', 'construire', 'construisent', 'leur hutte avec des branches et de la boue.', 'Qui est-ce qui construit ? « Les castors », au pluriel : le verbe se conjugue comme « ils construisent ».'),
    E('a12-ani-204', 2, T, 'À la fin de l\'été, les vaches sont', 'descendre', 'descendues', 'de l\'alpage.', 'Avec « être », le participe s\'accorde avec le sujet « les vaches », féminin pluriel : descendues.'),
    H('a12-ani-205', 2, T, 'La soigneuse a', 'préparer', 'préparé', 'des fruits pour les singes.', 'Avec « avoir » : elle a préparé quoi ? « Des fruits », placés après le verbe. Pas d\'accord : préparé.'),
    K('a12-ani-206', 2, T, 'Le perroquet a des plumes', 'vert', 'vertes', 'et un bec crochu.', '« Vert » est une couleur simple : elle s\'accorde avec « des plumes », féminin pluriel, vertes.'),
    N('a12-ani-207', 2, T, 'Ce grand parc abrite', '300', 'trois cents', 'espèces d\'oiseaux.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.'),
    X('a12-ani-208', 2, T, 'Nés le même printemps, les deux poulains de la jument grise ont les', 'même', 'mêmes', 'yeux sombres.', '« Même » veut dire « pareil » et accompagne « yeux », au pluriel : il prend un s, les mêmes yeux.'),
    S('a12-ani-209', 2, T, 'Au premier aboiement du chien, les lapins de la garenne se sont', 'cacher', 'cachés', 'au fond de leur terrier.', 'Le sujet est « les lapins », et non « la garenne » : masculin pluriel, le participe prend un s, cachés.'),
    Z('a12-ani-210', 2, T, 'Les', 'sous-marin', 'sous-marins', 'des scientifiques filment les pieuvres.', '« Sous » est un petit mot qui ne change pas. Seul « marin » prend un s : des sous-marins.'),

    // Palier 3 : saisie, phrases plus riches
    P('a12-ani-301', 3, T, 'Dans la savane, on entend au loin les', 'chacal', 'chacals', 'qui hurlent à la nuit tombée.', 'Attention : « chacal » fait partie des rares mots en -al qui prennent un simple s, comme bal ou festival : des chacals.'),
    A('a12-ani-302', 3, T, 'Les brebis, toujours', 'curieux', 'curieuses', ', s\'approchent de la clôture.', 'L\'adjectif parle de « les brebis », féminin pluriel : « curieux » devient « curieuses ».'),
    V('a12-ani-303', 3, T, 'Le troupeau de rennes', 'traverser', 'traverse', 'la toundra en hiver.', 'Qui est-ce qui traverse ? « Le troupeau », au singulier, et non « rennes » : il traverse.'),
    E('a12-ani-304', 3, T, 'Nous, les soigneuses, nous sommes', 'arriver', 'arrivées', 'tôt pour nourrir les pandas.', 'Avec « être », accord avec le sujet. « Nous », ce sont « les soigneuses », féminin pluriel : arrivées.'),
    H('a12-ani-305', 3, T, 'Cette jolie plume, je l\'ai', 'trouver', 'trouvée', 'près du nid de la pie.', 'J\'ai trouvé quoi ? « L\' », mis pour « cette jolie plume », placé avant : accord au féminin, trouvée.'),
    K('a12-ani-306', 3, T, 'Les canards de la ferme ont des pattes', 'orange', 'orange', 'et de belles plumes blanches.', '« Orange » vient du nom d\'un fruit : la couleur ne s\'accorde pas, des pattes orange.'),
    N('a12-ani-307', 3, T, 'Le cœur du colibri peut battre', '1 200', 'mille deux cents', 'fois par minute.', '« Mille » ne change jamais. « Cent » est multiplié par deux et termine le nombre : deux cents.', { variants: ['douze cents', 'douze-cents'] }),
    X('a12-ani-308', 3, T, 'La louve veille sur', 'tout', 'toute', 'sa portée de louveteaux.', 'Piège : « tout » accompagne « sa portée », féminin singulier, et non « louveteaux » : toute.'),
    S('a12-ani-309', 3, T, 'Sur les fils électriques se sont', 'rassembler', 'rassemblées', 'les hirondelles, prêtes pour leur grand voyage.', 'Le sujet est après le verbe : qui s\'est rassemblé ? « Les hirondelles », féminin pluriel : rassemblées.'),
    Z('a12-ani-310', 3, T, 'Dans le jardin, les bourdons butinent les', 'gueule-de-loup', 'gueules-de-loup', 'aux couleurs vives.', 'Seul « gueule » prend un s : « de loup » est un complément qui ne change pas. Ces fleurs sont des gueules-de-loup.'),

    // Palier 4 : saisie, pièges mélangés
    C('a12-ani-401', 4, T, 'Sur le dos du buffle se', 'poser', 'posent', 'deux pique-bœufs.', 'Piège : le sujet est après le verbe. Qui est-ce qui se pose ? « Deux pique-bœufs », pluriel : posent.'),
    A('a12-ani-402', 4, T, 'Le jars et l\'oie semblent', 'fier', 'fiers', 'de leurs oisons.', 'Un nom masculin (le jars) et un nom féminin (l\'oie) : l\'adjectif se met au masculin pluriel, fiers.'),
    H('a12-ani-403', 4, T, 'Des carottes du potager, les lapins en ont', 'grignoter', 'grignoté', 'une dizaine.', 'Piège : le pronom « en », même placé avant « avoir », ne fait pas accorder le participe : il reste « grignoté ».'),
    K('a12-ani-404', 4, T, 'Le martin-pêcheur a des plumes', 'bleu vif', 'bleu vif', 'sur le dos.', 'Piège : une couleur faite de deux mots ne s\'accorde jamais. On écrit des plumes bleu vif.'),
    N('a12-ani-405', 4, T, 'En été, une ruche peut abriter', '80 000', 'quatre-vingt mille', 'abeilles.', 'Piège : « vingt » est suivi de « mille », il ne termine pas le nombre et reste sans s. « Mille » ne change pas.'),
    X('a12-ani-406', 4, T, 'Les jeunes cerfs perdent leurs bois chaque hiver, et les mâles les plus vieux font de', 'même', 'même', '.', 'Piège : « de même » veut dire « pareillement ». C\'est un adverbe : il ne s\'accorde pas, même après « les mâles les plus vieux ».'),
    S('a12-ani-407', 4, T, 'Les deux soigneurs se sont', 'téléphoner', 'téléphoné', 'pour annoncer la naissance du zèbre.', 'Piège : on téléphone À quelqu\'un. « Se » n\'est pas ce qu\'on téléphone : le participe ne s\'accorde pas.'),
    E('a12-ani-408', 4, T, 'Hier soir, dans la bergerie du voisin, sont', 'naître', 'nés', 'trois agneaux et une petite chevrette.', 'Piège : le sujet est après le verbe, « trois agneaux et une chevrette ». Masculin et féminin ensemble : masculin pluriel, nés.'),
    P('a12-ani-409', 4, T, 'Les hiboux ont de grands', 'œil', 'yeux', 'qui voient dans le noir.', 'Piège : après « de grands », le nom est au pluriel, et « œil » change complètement : il devient « yeux ».'),
    Z('a12-ani-410', 4, T, 'Chaque matin, les vétérinaires du zoo visitent les', 'nouveau-né', 'nouveau-nés', 'de la nurserie.', 'Piège : « nouveau » veut dire « nouvellement » (nés depuis peu) et ne change pas. Seul « né » prend un s.'),
  ]);
})();
