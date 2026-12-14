/** Thème mystere : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'mystere';
  const SA = LettresBank.maker('homo-9', 'sans-sen'), DA = LettresBank.maker('homo-9', 'dans-den');
  const MM = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QO = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SA('h9-mys-101', 1, T, 'L\'enquêteur avance', 'sans', 'bruit vers la porte du grenier.', '« Sans bruit » est le contraire de « avec du bruit » : il n\'y a pas de verbe derrière, on écrit donc « sans ».'),
    SA('h9-mys-102', 1, T, 'Impossible de lire ce code secret', 'sans', 'la grille de déchiffrement.', 'Le contraire marche : « avec la grille de déchiffrement ». C\'est le petit mot « sans », qui veut dire « privé de ».'),
    SA('h9-mys-103', 1, T, 'Lou a résolu l\'énigme', 'sans', 'l\'aide de son grand frère.', 'On peut dire le contraire : « avec l\'aide de son grand frère ». Lou n\'a pas eu d\'aide : on écrit « sans ».'),
    SA('h9-mys-104', 1, T, 'Margot adore son carnet d\'indices et elle', 's\'en', 'sert pour chaque enquête.', 'Avec « je », on dirait « je m\'en sers » : « s\'en » devient « m\'en ». C\'est donc « s\'en », devant le verbe.'),
    SA('h9-mys-105', 1, T, 'Ce code secret est difficile, mais Léna', 's\'en', 'occupe avec patience.', 'Avec « je », la phrase devient « je m\'en occupe » : « s\'en » se change en « m\'en ». On écrit « s\'en ».'),
    SA('h9-mys-106', 1, T, 'Paul cherche le code du cadenas, puis il', 's\'en', 'souvient tout à coup.', 'On dirait « je m\'en souviens » : le verbe est « s\'en souvenir ». Le test « m\'en » marche, c\'est « s\'en ».'),
    SA('h9-mys-107', 1, T, 'Le chien de l\'enquêtrice', 'sent', 'une odeur de chocolat derrière le rideau.', 'On peut dire « le chien sentait une odeur » : c\'est le verbe sentir. On écrit « sent », avec un t.'),
    SA('h9-mys-108', 1, T, 'Dans le couloir, Noé', 'sent', 'un léger courant d\'air : un passage secret ?', 'On peut dire « Noé sentait un courant d\'air » : c\'est le verbe sentir, conjugué avec Noé. On écrit « sent ».'),
    SA('h9-mys-109', 1, T, 'Le livre des énigmes compte exactement', 'cent', 'pages numérotées.', 'Ici, on compte les pages : il y en a 100. Le nombre « cent » s\'écrit avec un c au début et un t à la fin.'),
    SA('h9-mys-110', 1, T, 'Le trésor du jeu de piste contient', 'cent', 'pièces en chocolat dorées.', 'Le trésor contient 100 pièces : c\'est un nombre. On écrit « cent », comme dans « cent pages » ou « cent ans ».'),

    // Palier 2 : saisie dans / d'en / dent
    DA('h9-mys-201', 2, T, 'Le message secret est caché', 'dans', 'la reliure du vieux livre.', '« Dans la reliure » dit où se trouve le message. Pas de verbe juste après : on ne peut pas dire « de cela », c\'est « dans ».'),
    DA('h9-mys-202', 2, T, 'Rendez-vous', 'dans', 'une heure au pied de la grande horloge.', '« Dans une heure » dit dans combien de temps. Il n\'y a pas de verbe derrière : on écrit « dans ».'),
    DA('h9-mys-203', 2, T, 'Armés de lampes, les enquêteurs fouillent méthodiquement', 'dans', 'chaque tiroir du vieux secrétaire.', 'On dit où ils cherchent : « dans chaque tiroir ». Le mot qui suit est un nom, pas un verbe : c\'est « dans ».'),
    DA('h9-mys-204', 2, T, 'Il y a des indices partout : avant', 'd\'en', 'parler, notons-les dans le carnet.', '« Avant de parler de cela » : on peut remplacer par « de cela ». Le mot est suivi du verbe « parler » : c\'est « d\'en ».'),
    DA('h9-mys-205', 2, T, 'Le puzzle est si beau que Léo est fier', 'd\'en', 'avoir posé la dernière pièce.', 'Léo a posé la dernière pièce du puzzle : « en » remplace « du puzzle ». Le mot est suivi du verbe « avoir » : on écrit « d\'en ».'),
    DA('h9-mys-206', 2, T, 'Les clés du coffre ? Nous venons', 'd\'en', 'retrouver une sous le tapis.', 'On a retrouvé une de ces choses, une des clés. Le verbe « retrouver » suit : on écrit « d\'en » (de + en).'),
    DA('h9-mys-207', 2, T, 'Le pirate dessiné sur la carte au trésor a une', 'dent', 'en or.', 'Ici, on parle d\'une partie de la bouche : on peut dire « une dent ». C\'est un nom, il s\'écrit « dent ».'),
    DA('h9-mys-208', 2, T, 'Cette clé ne tourne pas : une', 'dent', 'du bout est tordue.', 'Les petites pointes d\'une clé s\'appellent des dents. C\'est un nom, précédé de « une » : on écrit « dent ».'),
    DA('h9-mys-209', 2, T, 'L\'énigme se trouve', 'dans', 'l\'enveloppe bleue, pas dans la rouge.', 'On dit où se trouve l\'énigme : « dans l\'enveloppe bleue ». Aucun verbe ne suit, on écrit « dans ».'),
    DA('h9-mys-210', 2, T, 'Le peigne doré retrouvé sous le banc a perdu une', 'dent', '.', 'Un peigne a des dents, comme une bouche. Ici, c\'est un nom précédé de « une » : on écrit « dent ».'),

    // Palier 3 : saisie, 5 sans / s'en, 5 dans / d'en
    SA('h9-mys-301', 3, T, 'Malgré l\'obscurité, Mila déchiffre le message codé', 'sans', 'commettre la moindre erreur.', 'Le mot veut dire « pas de » : Mila ne commet aucune erreur. Avec « je », « je m\'en commettre » n\'a pas de sens : ce n\'est pas « s\'en », c\'est « sans ».'),
    SA('h9-mys-302', 3, T, 'Le vieux chat roux, couché sur la carte au trésor depuis ce matin,', 's\'en', 'moque complètement.', 'Le sujet « le vieux chat » est loin du trou. Avec « je », on dirait « je m\'en moque » : le test « m\'en » marche, c\'est « s\'en ».'),
    SA('h9-mys-303', 3, T, 'Retrouvé au fond d\'une malle, ce carnet d\'enquête jauni', 'sent', 'encore la vanille et le papier ancien.', 'Le sujet est « ce carnet », après un long début de phrase. On peut dire « ce carnet sentait encore la vanille » : c\'est le verbe sentir, « sent ».'),
    SA('h9-mys-304', 3, T, 'D\'après son étiquette, cette loupe en laiton aurait été fabriquée il y a plus de', 'cent', 'ans.', 'Le mot indique une quantité d\'années : plus de 100 ans. C\'est le nombre, on écrit « cent ».'),
    SA('h9-mys-305', 3, T, 'Les enfants ont trouvé la sortie du labyrinthe ; ils', 's\'en', 'souviendront longtemps.', 'Avec « je », on dirait « je m\'en souviendrai » : le test « m\'en » marche. On écrit donc « s\'en ».'),
    DA('h9-mys-306', 3, T, 'Selon le vieux jardinier, le trésor aurait été enfoui', 'dans', 'les profondeurs du potager, sous les rhubarbes.', '« Dans les profondeurs du potager » dit où serait le trésor. Le mot est suivi d\'un nom, pas d\'un verbe : on écrit « dans ».'),
    DA('h9-mys-307', 3, T, 'Ces énigmes sont si drôles que tout le monde a envie', 'd\'en', 'inventer.', 'Tout le monde a envie d\'inventer de ces choses, des énigmes. Le verbe « inventer » suit : c\'est « d\'en ».'),
    DA('h9-mys-308', 3, T, 'Ce gâteau-mystère est délicieux : Sam demande la permission', 'd\'en', 'reprendre.', 'Sam veut reprendre de cela, du gâteau. Le mot est suivi du verbe « reprendre » : on écrit « d\'en ».'),
    DA('h9-mys-309', 3, T, 'Le petit chien mâchouille la clé : on voit la marque de chaque', 'dent', '.', 'On parle des dents du chien : « chaque dent » est un nom, au singulier après « chaque ». On écrit « dent ».'),
    DA('h9-mys-310', 3, T, 'Le suspect, un écureuil, a caché les noisettes', 'dans', 'le creux du chêne.', '« Dans le creux du chêne » dit où sont les noisettes. Aucun verbe ne suit : on écrit « dans ».'),

    // Palier 4 : pièges, les deux cartes mélangées
    SA('h9-mys-401', 4, T, 'L\'enquêtrice', 's\'en', 'va sans faire de bruit, sa loupe à la main.', 'Deux sosies ! Avec « je », on dirait « je m\'en vais » : le premier est « s\'en ». Le second, « sans faire », est déjà écrit.'),
    SA('h9-mys-402', 4, T, 'Le chat repère la pelote cachée et s\'en approche', 'sans', 'aucun bruit.', '« S\'en » est déjà écrit devant « approche ». Le trou a pour contraire « avec du bruit » : il veut dire « pas de », c\'est « sans ».'),
    DA('h9-mys-403', 4, T, 'Le trésor est dans le coffre, mais il est interdit', 'd\'en', 'parler avant la fin du jeu.', 'Le premier « dans » dit où est le trésor. Le trou est suivi du verbe « parler » : parler de cela, c\'est « d\'en ».'),
    DA('h9-mys-404', 4, T, 'Avant d\'en ouvrir une, range les enveloppes', 'dans', 'l\'ordre des numéros.', '« D\'en » est devant le verbe « ouvrir ». Le trou est suivi d\'un nom, « l\'ordre » : on écrit « dans ».'),
    SA('h9-mys-405', 4, T, 'Ce parfum mystérieux, Ugo le', 'sent', 'en passant devant la porte du grenier.', '« En passant » suit le trou, mais ce n\'est pas « s\'en » : avec « je », on dirait « je le sens », pas « je le m\'en ». On peut dire « Ugo le sentait » : c\'est le verbe sentir, « sent ».'),
    SA('h9-mys-406', 4, T, 'Ce vieux coffre, que personne n\'a ouvert depuis des années,', 'sent', 'le bois ciré.', 'Le sujet est loin : « ce vieux coffre sentait le bois ciré ». C\'est le verbe sentir, on écrit « sent ».'),
    SA('h9-mys-407', 4, T, 'Sans se tromper, Yanis compte', 'cent', 'pas jusqu\'au vieux chêne.', '« Sans » est déjà écrit au début. Ici, Yanis compte 100 pas : c\'est le nombre, on écrit « cent ».'),
    DA('h9-mys-408', 4, T, 'Dans la vitrine des fossiles, il manque une', 'dent', 'de mammouth : qui l\'a emportée ?', '« Dans » est déjà écrit au début. Le trou est un nom précédé de « une » : on pourrait dire « deux dents de mammouth ». On écrit « dent ».'),
    SA('h9-mys-409', 4, T, 'Ils ont perdu la clé du coffre, mais ils', 's\'en', 'passeront : la serrure est déjà ouverte.', 'Le sens fait penser à « sans clé », mais le trou est devant le verbe « passeront ». Avec « je », on dirait « je m\'en passerai » : c\'est « s\'en ».'),
    DA('h9-mys-410', 4, T, 'Il reste trois énigmes : nous avons envie d\'en résoudre une', 'dans', 'la soirée.', '« D\'en » est devant le verbe « résoudre ». Le trou dit quand : « dans la soirée », suivi d\'un nom, c\'est « dans ».')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    MM('h10-mys-101', 1, T, 'Je glisse', 'mes', 'indices et mon crayon dans ma sacoche.', 'Au singulier, on dirait « mon indice », comme « mon crayon » : ce sont les miens. On écrit « mes ».'),
    MM('h10-mys-102', 1, T, 'Pardon, ce sont', 'mes', 'empreintes de doigts sur la vitre !', 'Les empreintes sont à moi : on dirait « mon empreinte » au singulier. Devant ce nom au pluriel, c\'est « mes ».'),
    MM('h10-mys-103', 1, T, 'La porte est fermée,', 'mais', 'la fenêtre est entrouverte.', 'On peut dire « la porte est fermée, pourtant la fenêtre est entrouverte » : deux idées opposées, c\'est « mais ».'),
    MM('h10-mys-104', 1, T, 'L\'énigme paraît impossible,', 'mais', 'Rouletabille relève le défi.', 'Le test « pourtant » marche : « l\'énigme paraît impossible, pourtant Rouletabille relève le défi ». On écrit « mais ».'),
    MM('h10-mys-105', 1, T, 'Zoé cherche partout sa trousse,', 'mais', 'elle reste introuvable.', 'On peut dire « Zoé cherche, pourtant la trousse reste introuvable » : les idées s\'opposent, c\'est « mais ».'),
    MM('h10-mys-106', 1, T, 'Arsène Lupin', 'met', 'un nouveau déguisement à chaque aventure.', 'On peut dire « Arsène Lupin mettait un déguisement » : c\'est le verbe mettre avec « il ». On écrit « met ».'),
    MM('h10-mys-107', 1, T, 'Alice', 'met', 'une croix sur la carte à chaque indice trouvé.', 'On peut dire « Alice mettait une croix » : c\'est le verbe mettre, avec elle. Il s\'écrit « met », sans s.'),
    MM('h10-mys-108', 1, T, 'Tu', 'mets', 'la loupe au-dessus du message pour lire les petites lettres.', 'On peut dire « tu mettais la loupe » : c\'est le verbe mettre. Avec « tu », il s\'écrit « mets », avec un s.'),
    MM('h10-mys-109', 1, T, 'Je', 'mets', 'mon déguisement de détective pour le jeu de piste.', 'On peut dire « je mettais mon déguisement » : c\'est le verbe mettre. Avec « je », on écrit « mets ».'),
    MM('h10-mys-110', 1, T, 'Où ai-je posé', 'mes', 'lunettes et ma lampe de poche ?', 'Les lunettes sont à moi, comme « ma lampe » : ce sont les miennes. Devant ce nom au pluriel, c\'est « mes ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-mys-201', 2, T, 'Le coffre aux lettres anonymes est dissimulé tout', 'près', 'de la fontaine du square.', 'Le coffre n\'est pas loin de la fontaine : « près de ». On ne peut pas dire « prête » ici, donc c\'est « près ».'),
    PR('h10-mys-202', 2, T, 'Les enquêteurs s\'installent', 'près', 'de la fenêtre pour mieux voir.', '« Près de la fenêtre » veut dire « pas loin ». Le féminin « prête » n\'a pas de sens ici : on écrit « près ».'),
    PR('h10-mys-203', 2, T, 'Le chien renifle la piste, le nez', 'près', 'du sol.', 'Le nez du chien est tout proche du sol : « près du sol ». Ce mot ne change jamais, on écrit « près ».'),
    PR('h10-mys-204', 2, T, 'Le détective est', 'prêt', 'à ouvrir la dernière enveloppe.', 'Pour une enquêtrice, on dirait « elle est prête à ouvrir » : il est préparé. Au masculin, c\'est « prêt ».'),
    PR('h10-mys-205', 2, T, 'Mon frère est', 'prêt', 'pour la chasse au trésor depuis huit heures.', 'Mon frère est préparé : pour une sœur, on dirait « prête ». Au masculin singulier, on écrit « prêt ».'),
    PR('h10-mys-206', 2, T, 'Lina est', 'prête', 'à déchiffrer le message codé.', 'Lina est préparée, « prête à déchiffrer ». C\'est une fille, donc on accorde au féminin : « prête ».'),
    PR('h10-mys-207', 2, T, 'La lampe de poche est', 'prête', ': les piles sont neuves.', 'La lampe est préparée pour servir. « Lampe » est un nom féminin : on accorde et on écrit « prête ».'),
    PR('h10-mys-208', 2, T, 'Les deux enquêteurs sont', 'prêts', 'à suivre les traces de pas.', 'Les enquêteurs sont préparés : « prêt à suivre ». Ils sont deux, au masculin pluriel, donc « prêts ».'),
    PR('h10-mys-209', 2, T, 'Tom et Sacha sont', 'prêts', 'pour le jeu de piste du parc.', 'Tom et Sacha sont préparés. Ce sont deux garçons : on accorde au masculin pluriel et on écrit « prêts ».'),
    PR('h10-mys-210', 2, T, 'La cabane secrète se trouve', 'près', 'du grand saule.', 'La cabane est proche du saule : « près du saule ». On ne peut pas dire « prête » ici, c\'est donc « près ».'),

    // Palier 3 : saisie, 5 mes / mais / met / mets, 5 près / prêt
    MM('h10-mys-301', 3, T, 'Ces vieilles photos jaunies, ce sont', 'mes', 'seuls indices pour retrouver la maison de mon arrière-grand-père.', 'Un adjectif s\'intercale avant le nom. Au singulier, on dirait « mon seul indice » : ce sont les miens. On écrit « mes ».'),
    MM('h10-mys-302', 3, T, 'L\'inscription gravée sur la stèle est presque effacée ;', 'mais', 'en l\'éclairant de biais, on la déchiffre.', 'On peut dire « pourtant, en l\'éclairant de biais, on la déchiffre » : deux idées s\'opposent, c\'est « mais ».'),
    MM('h10-mys-303', 3, T, 'Chaque matin, avant d\'ouvrir le courrier, l\'archiviste', 'met', 'ses gants blancs.', 'Le sujet « l\'archiviste » arrive après un long début de phrase. « L\'archiviste mettait ses gants » : verbe mettre, avec il ou elle, « met ».'),
    MM('h10-mys-304', 3, T, 'Toi qui es si attentif, tu', 'mets', 'toujours le doigt sur le détail qui cloche.', '« Mettre le doigt sur » veut dire « trouver ». On peut dire « tu mettais le doigt » : verbe mettre avec « tu », il prend un s : « mets ».'),
    MM('h10-mys-305', 3, T, 'Le suspect affirme être resté chez lui,', 'mais', 'ses chaussures sont couvertes de boue fraîche.', 'Le test marche : « il affirme être resté chez lui, pourtant ses chaussures sont couvertes de boue ». On écrit « mais ».'),
    PR('h10-mys-306', 3, T, 'On a découvert l\'enveloppe scellée', 'près', 'd\'une pile de registres poussiéreux.', 'L\'enveloppe n\'était pas loin de la pile : « près de ». On ne peut pas dire « prête d\'une pile » : on écrit « près ».'),
    PR('h10-mys-307', 3, T, 'Après des heures de réflexion, ma cousine se sent enfin', 'prête', 'à révéler le nom du coupable.', 'Ma cousine se sent préparée : « prête à révéler ». Le sujet, loin du trou, est féminin : on écrit « prête ».'),
    PR('h10-mys-308', 3, T, 'Le gâteau d\'anniversaire est', 'prêt', ', mais où sont passées les bougies ?', 'Le gâteau est préparé : pour une tarte, on dirait « prête ». « Gâteau » est masculin singulier : « prêt ».'),
    PR('h10-mys-309', 3, T, 'Les sacs à dos, remplis de cordes et de lampes, sont', 'prêts', 'dans l\'entrée.', 'Le sujet « les sacs à dos » est loin du trou. Les sacs sont préparés : masculin pluriel, on écrit « prêts ».'),
    PR('h10-mys-310', 3, T, 'C\'est', 'près', 'de l\'ancien lavoir que les traces de pas s\'arrêtent net.', 'Les traces s\'arrêtent pas loin du lavoir : « près de ». On ne peut pas dire « prête de » : le mot ne change jamais, « près ».'),

    // Palier 4 : pièges, les deux cartes mélangées
    MM('h10-mys-401', 4, T, 'Je mets', 'mes', 'lunettes de détective, mais je ne vois toujours rien.', 'Trois sosies ! « Mets » et « mais » sont écrits. Le trou est devant un nom au pluriel : « mon » au singulier, donc « mes ».'),
    MM('h10-mys-402', 4, T, 'Il met ses bottes,', 'mais', 'la piste s\'arrête au bord de la mare.', '« Met » est le verbe mettre. Le trou relie deux idées : « pourtant la piste s\'arrête ». On écrit « mais ».'),
    MM('h10-mys-403', 4, T, 'Papa, qui adore les énigmes,', 'met', 'un indice dans ma boîte à goûter.', 'Le sujet « Papa » est loin du verbe : « Papa mettait un indice ». C\'est le verbe mettre avec il : « met ».'),
    MM('h10-mys-404', 4, T, 'Mais où', 'mets', '-tu donc la clé du cadenas ?', '« Mais » est déjà au début. Le trou est le verbe mettre, avec « tu » placé après : « mettais-tu ». On écrit « mets ».'),
    PR('h10-mys-405', 4, T, 'Prête à partir, Inès attend', 'près', 'de la porte du musée.', '« Prête » est déjà écrit. Le trou veut dire « pas loin » : « près de la porte ». On ne peut pas dire « prête de », c\'est « près ».'),
    PR('h10-mys-406', 4, T, 'Mes amis, qui habitent près du parc, sont', 'prêts', 'pour la chasse au trésor.', '« Près du parc » dit où ils habitent. Le trou dit qu\'ils sont préparés. « Amis » est masculin pluriel : « prêts ».'),
    PR('h10-mys-407', 4, T, 'Près du puits, la petite équipe est', 'prête', 'à creuser.', '« Près du puits » dit où l\'on est. Le trou : l\'équipe est préparée, « prête à ». « Équipe » est féminin : « prête ».'),
    PR('h10-mys-408', 4, T, 'Le plan est', 'prêt', ': il ne reste qu\'à se cacher près du kiosque.', 'Le plan est préparé : pour une idée, on dirait « prête ». « Plan » est masculin singulier, donc « prêt ».'),
    PR('h10-mys-409', 4, T, 'Assise tout', 'près', 'de la fenêtre, Clara est prête à observer.', '« Prête » est écrit plus loin. Le trou dit où Clara est assise : pas loin de la fenêtre, « près de ».'),
    MM('h10-mys-410', 4, T, 'Le détective a beaucoup de chapeaux,', 'mais', 'il met toujours le même.', '« Met » est le verbe mettre. Le trou oppose deux idées : « pourtant il met toujours le même ». C\'est « mais ».')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QO('h11-mys-101', 1, T, 'La piste semble facile,', 'quoique', 'le dernier indice soit bien caché.', 'On peut dire « bien que le dernier indice soit bien caché » : le test marche, on écrit « quoique » en un mot.'),
    QO('h11-mys-102', 1, T, 'Hugo garde son calme,', 'quoique', 'la boîte refuse de s\'ouvrir.', 'Le test marche : « Hugo garde son calme, bien que la boîte refuse de s\'ouvrir ». C\'est « quoique », en un mot.'),
    QO('h11-mys-103', 1, T, '', 'Quoique', 'petite, cette loupe grossit dix fois.', 'On peut dire « bien que petite, cette loupe grossit dix fois » : ça marche, on écrit « quoique » en un seul mot.'),
    QO('h11-mys-104', 1, T, 'Nous avons trouvé le trésor,', 'quoique', 'la carte soit un peu déchirée.', 'On peut dire « bien que la carte soit un peu déchirée » : le sens reste le même. On écrit « quoique ».'),
    QO('h11-mys-105', 1, T, 'Le chat semble innocent,', 'quoique', 'ses moustaches soient pleines de crème.', 'Le test marche : « bien que ses moustaches soient pleines de crème ». On écrit donc « quoique », en un mot.'),
    QO('h11-mys-106', 1, T, '', 'Quoi que', 'tu trouves dans ce tiroir, note-le dans le carnet.', '« Bien que tu trouves dans ce tiroir » ne veut rien dire. Ici, c\'est « n\'importe quelle chose que » : « quoi que ».'),
    QO('h11-mys-107', 1, T, '', 'Quoi que', 'dise le perroquet, ne lui donne pas le mot de passe.', 'On ne peut pas dire « bien que dise le perroquet ». Le sens est « n\'importe quelle chose qu\'il dit » : « quoi que ».'),
    QO('h11-mys-108', 1, T, 'Ne révèle pas la cachette du trésor,', 'quoi que', 'te disent les autres.', '« Bien que te disent les autres » ne marche pas. Le sens est « peu importe ce qu\'ils disent » : « quoi que ».'),
    QO('h11-mys-109', 1, T, '', 'Quoi que', 'contienne cette enveloppe, nous l\'ouvrirons ensemble.', '« Bien que contienne cette enveloppe » ne veut rien dire. C\'est « peu importe ce qu\'elle contient » : « quoi que ».'),
    QO('h11-mys-110', 1, T, 'Les enquêteurs ne trichent jamais,', 'quoi que', 'fassent les autres équipes.', 'On ne peut pas dire « bien que fassent les autres équipes ». Le sens est « peu importe ce qu\'elles font » : « quoi que ».'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-mys-201', 2, T, 'Le détective a reçu', 'quelques', 'lettres sans signature.', 'Le mot est devant le nom « lettres », au pluriel : il veut dire « un petit nombre ». On écrit « quelques ».'),
    QL('h11-mys-202', 2, T, 'Il reste', 'quelques', 'minutes pour trouver la dernière clé.', 'Devant le nom « minutes », au pluriel, le mot veut dire « un petit nombre de » : on écrit « quelques ».'),
    QL('h11-mys-203', 2, T, 'Rose a mis', 'quelque', 'temps à comprendre le code.', 'Le mot est devant un nom, « temps », et non devant « soit » : il s\'écrit en un mot. Ici, c\'est « quelque ».'),
    QL('h11-mys-204', 2, T, 'Le trésor est caché', 'quelque', 'part dans le jardin.', '« Quelque part » veut dire « dans un endroit ». Le mot est devant un nom, pas devant « soit » : un seul mot.'),
    QL('h11-mys-205', 2, T, '', 'Quel que', 'soit le temps, le jeu de piste aura lieu samedi.', 'Devant « soit », on écrit en deux mots. « Quel » s\'accorde avec « le temps », masculin singulier : « quel que ».'),
    QL('h11-mys-206', 2, T, '', 'Quel que', 'soit ton choix, l\'énigme a une solution.', 'Le mot est devant « soit » : deux mots. « Quel » s\'accorde avec « ton choix », masculin singulier : « quel que ».'),
    QL('h11-mys-207', 2, T, '', 'Quelle que', 'soit la réponse, écris-la sur la carte.', 'Devant « soit », on écrit en deux mots et on accorde avec « la réponse », un nom féminin : « quelle que ».'),
    QL('h11-mys-208', 2, T, 'Nous trouverons la clé,', 'quelle que', 'soit la cachette choisie.', 'Le mot est devant « soit » : deux mots. On accorde avec « la cachette », féminin singulier : « quelle que ».'),
    QL('h11-mys-209', 2, T, 'Le chien a déterré', 'quelques', 'vieux boutons dorés.', 'Le chien a trouvé un petit nombre de boutons. Le mot est devant un nom au pluriel : on écrit « quelques ».'),
    QL('h11-mys-210', 2, T, 'Ce vieux coffre cache', 'quelque', 'chose de précieux, j\'en suis sûr.', 'Dans « quelque chose », « quelque » s\'écrit en un mot, sans s : le mot est devant le nom « chose », pas devant « soit ».'),

    // Palier 3 : saisie, 5 quoique / quoi que, 5 quelque / quel que
    QO('h11-mys-301', 3, T, 'Le témoin semble sincère,', 'quoique', 'son récit comporte quelques contradictions troublantes.', 'On peut dire « bien que son récit comporte quelques contradictions » : le test marche. On écrit « quoique », en un mot.'),
    QO('h11-mys-302', 3, T, 'Les détectives restent impassibles,', 'quoi que', 'leur raconte le suspect.', 'Le sujet « le suspect » est placé après le verbe. « Bien que leur raconte le suspect » ne veut rien dire : peu importe ce qu\'il raconte, « quoi que ».'),
    QO('h11-mys-303', 3, T, 'Ce coffre est léger,', 'quoique', 'très grand.', 'On peut dire « ce coffre est léger, bien que très grand » : le test marche. On écrit « quoique » en un mot.'),
    QO('h11-mys-304', 3, T, 'Note tout,', 'quoi que', 'tu découvres dans le grenier.', '« Bien que tu découvres dans le grenier » ne marche pas. Le sens est « peu importe ce que tu découvres » : « quoi que ».'),
    QO('h11-mys-305', 3, T, 'Nina s\'oriente aisément dans le labyrinthe de haies,', 'quoique', 'chaque allée ressemble étrangement à la précédente.', 'Le test marche : « bien que chaque allée ressemble à la précédente ». Le sens reste le même, on écrit « quoique » en un mot.'),
    QL('h11-mys-306', 3, T, 'Le détective a relevé', 'quelques', 'minuscules traces de cire sur le tapis.', 'Un adjectif, « minuscules », s\'intercale avant le nom « traces », au pluriel : un petit nombre, on écrit « quelques ».'),
    QL('h11-mys-307', 3, T, '', 'Quelle que', 'soit l\'heure, le gardien du musée répond à nos questions.', 'Devant « soit », deux mots. On accorde avec « l\'heure », un nom féminin singulier : « quelle que ».'),
    QL('h11-mys-308', 3, T, 'Le gardien éprouve', 'quelque', 'inquiétude en voyant la porte entrouverte.', 'Devant le nom « inquiétude », au singulier, le mot veut dire « une certaine » : en un seul mot, sans s, « quelque ».'),
    QL('h11-mys-309', 3, T, '', 'Quel que', 'soit le prochain indice, Léon le dessinera dans son carnet.', 'Devant « soit », on écrit en deux mots. « Le prochain indice » est masculin singulier : on écrit « quel que ».'),
    QL('h11-mys-310', 3, T, 'Sur la carte, on voit', 'quelques', 'croix rouges et une flèche.', 'Il y a un petit nombre de croix. Le mot est devant le nom « croix », ici au pluriel : on écrit « quelques ».'),

    // Palier 4 : pièges, les deux cartes mélangées
    QO('h11-mys-401', 4, T, 'Quelques indices manquent,', 'quoique', 'la piste reste claire.', '« Quelques » est déjà écrit. Le trou se remplace par « bien que » : « bien que la piste reste claire ». C\'est « quoique ».'),
    QO('h11-mys-402', 4, T, '', 'Quoi que', 'contiennent ces quelques boîtes, nous les ouvrirons.', '« Bien que contiennent ces boîtes » ne veut rien dire. Le sens est « peu importe ce qu\'elles contiennent » : « quoi que ».'),
    QL('h11-mys-403', 4, T, 'Quoique fatiguée, l\'équipe veut résoudre', 'quelques', 'énigmes de plus.', '« Quoique » est déjà écrit. Le trou est devant le nom « énigmes », au pluriel : un petit nombre, « quelques ».'),
    QL('h11-mys-404', 4, T, 'Quoi que tu penses, nous suivrons la piste,', 'quel que', 'soit le chemin.', 'Le trou est devant « soit » : deux mots. « Quel » s\'accorde avec « le chemin », masculin singulier : « quel que ».'),
    QL('h11-mys-405', 4, T, '', 'Quelle que', 'soit la couleur de l\'enveloppe, quelques mots y sont cachés.', 'Devant « soit », deux mots, accordés avec « la couleur », féminin. Plus loin, « quelques » est devant un nom : un mot.'),
    QO('h11-mys-406', 4, T, 'Le mystère reste entier,', 'quoique', 'Simon ait quelques idées.', 'Le test marche : « bien que Simon ait quelques idées ». On écrit « quoique » en un mot, comme « quelques ».'),
    QL('h11-mys-407', 4, T, 'Le chien de Mia, quoique tout petit, a flairé', 'quelque', 'chose sous le banc.', '« Quoique » est déjà écrit. Le trou est devant le nom « chose » : « quelque chose ». « Quelque » s\'écrit en un mot et sans s.'),
    QO('h11-mys-408', 4, T, 'Le cadenas reste fermé,', 'quoi que', 'fasse Malo avec ses quelques clés.', '« Bien que fasse Malo » ne veut rien dire. Le sens est « peu importe ce que fait Malo » : en deux mots, « quoi que ».'),
    QL('h11-mys-409', 4, T, 'Le gagnant,', 'quel que', 'soit le niveau du jeu, recevra une loupe dorée.', 'Le trou est devant « soit » : deux mots. On accorde avec « le niveau », un nom masculin singulier : « quel que ».'),
    QO('h11-mys-410', 4, T, '', 'Quoique', 'le suspect dise la vérité, les enquêteurs vérifient tout.', '« Dise » rappelle « quoi que tu dises », mais ici le verbe a déjà son complément, « la vérité ». On peut dire « bien que le suspect dise la vérité » : « quoique ».')
  ]);

  // Terre 12 : toutes les cartes, saisie du palier 1 au palier 4
  const A1 = LettresBank.maker('homo-12', 'a-a'), E1 = LettresBank.maker('homo-12', 'et-est');
  const S1 = LettresBank.maker('homo-12', 'son-sont'), O1 = LettresBank.maker('homo-12', 'on-ont');
  const U1 = LettresBank.maker('homo-12', 'ou-ou'), C1 = LettresBank.maker('homo-12', 'ce-se');
  const L1 = LettresBank.maker('homo-12', 'la-la'), R1 = LettresBank.maker('homo-12', 'leur-leurs');
  const CS = LettresBank.maker('homo-12', 'ces-ses'), CE = LettresBank.maker('homo-12', 'cest-sest');
  const PT = LettresBank.maker('homo-12', 'plus-tot'), QQ = LettresBank.maker('homo-12', 'quand-quant');
  const TT = LettresBank.maker('homo-12', 'tout-tous'), QE = LettresBank.maker('homo-12', 'quel-quelle');
  const PP = LettresBank.maker('homo-12', 'peu-peut'), NY = LettresBank.maker('homo-12', 'ni-ny');
  const S2 = LettresBank.maker('homo-12', 'sans-sen'), D2 = LettresBank.maker('homo-12', 'dans-den');
  const M2 = LettresBank.maker('homo-12', 'mes-mais'), P2 = LettresBank.maker('homo-12', 'pres-pret');
  const Q2 = LettresBank.maker('homo-12', 'quoique'), Q3 = LettresBank.maker('homo-12', 'quelque');

  LettresBank.add('homo-12', [
    // Palier 1
    A1('h12-mys-101', 1, T, 'L\'inspectrice', 'a', 'trouvé une plume bleue.', 'On peut dire « l\'inspectrice avait trouvé une plume » : c\'est le verbe avoir. On écrit « a », sans accent.'),
    E1('h12-mys-102', 1, T, 'La boîte est lourde', 'et', 'son couvercle grince un peu.', 'On peut dire « la boîte est lourde, et puis son couvercle grince » : le mot relie deux idées, c\'est « et ».'),
    S1('h12-mys-103', 1, T, 'Les indices', 'sont', 'rangés dans une boîte à chaussures.', 'On peut dire « les indices étaient rangés » : c\'est le verbe être, au pluriel. On écrit « sont ».'),
    O1('h12-mys-104', 1, T, 'Les enfants', 'ont', 'suivi les flèches jusqu\'au kiosque.', 'On peut dire « les enfants avaient suivi les flèches » : c\'est le verbe avoir. On écrit « ont ».'),
    U1('h12-mys-105', 1, T, '', 'Où', 'se cache le dernier morceau de la carte ?', 'On demande à quel endroit : « ou bien se cache » ne veut rien dire. C\'est donc « où », avec un accent.'),
    C1('h12-mys-106', 1, T, 'Sherlock Holmes', 'se', 'penche sur la serrure avec sa loupe.', 'Avec « je », on dirait « je me penche » : le mot va avec le verbe « se pencher ». On écrit « se ».'),
    L1('h12-mys-107', 1, T, 'La clé ? Marius', 'l\'a', 'trouvée dans sa chaussette.', 'On peut dire « Marius l\'avait trouvée » : c\'est le verbe avoir avec « l\' » devant. On écrit « l\'a ».'),
    R1('h12-mys-108', 1, T, 'Les enquêteurs ouvrent', 'leurs', 'carnets à la même page.', 'Le mot est devant le nom « carnets », écrit au pluriel avec un s : il s\'accorde avec lui. On écrit « leurs ».'),
    PT('h12-mys-109', 1, T, 'Demain, nous partirons', 'plus tôt', 'pour arriver avant les autres équipes.', 'On peut dire le contraire : « nous partirons plus tard ». C\'est une question de temps, en deux mots : « plus tôt ».'),
    PP('h12-mys-110', 1, T, 'Il reste un', 'peu', 'de poudre pour relever les empreintes.', 'On ne peut pas dire « un pouvait de poudre ». Ici, le mot veut dire « pas beaucoup » : on écrit « peu ».'),

    // Palier 2
    CS('h12-mys-201', 2, T, 'Le gardien du musée connaît', 'ses', 'tableaux et son jardin par cœur.', 'Au singulier, on dirait « son tableau », comme « son jardin » : ce sont les siens. On écrit « ses ».'),
    CE('h12-mys-202', 2, T, 'Le chat', 's\'est', 'caché dans le carton des indices.', 'Avec « je », on dirait « je me suis caché » : c\'est le verbe « se cacher ». On écrit « s\'est ».'),
    QQ('h12-mys-203', 2, T, '', 'Quand', 'la cloche sonne, chaque équipe ouvre son enveloppe.', 'On peut dire « lorsque la cloche sonne » : le mot parle du moment. On écrit « quand », avec un d.'),
    TT('h12-mys-204', 2, T, 'Le détective a interrogé', 'tous', 'les voisins de la rue.', 'Le mot est devant « les voisins », un nom masculin pluriel : on accorde et on écrit « tous ».'),
    QE('h12-mys-205', 2, T, '', 'Quelle', 'drôle de cachette pour un trésor !', 'On ne peut pas dire « qu\'il drôle de cachette ». Le mot s\'exclame sur « cachette », féminin : « quelle ».'),
    NY('h12-mys-206', 2, T, 'Le tiroir est vide : il', 'n\'y', 'a plus aucune clé.', 'On peut ajouter « là » : « il n\'y a plus de clé là, dans le tiroir ». C\'est « ne » + « y » : on écrit « n\'y ».'),
    S2('h12-mys-207', 2, T, 'On ne sort pas', 'sans', 'son carnet d\'enquête !', 'Le contraire marche : « on sort avec son carnet ». Ce n\'est pas un verbe en « se » : on écrit « sans ».'),
    D2('h12-mys-208', 2, T, 'Le parchemin est roulé', 'dans', 'une bouteille de verre.', '« Dans une bouteille » dit où est le parchemin. Un nom suit, pas un verbe : on écrit « dans ».'),
    M2('h12-mys-209', 2, T, 'Le passage est étroit,', 'mais', 'Lou s\'y glisse sans peine.', 'On peut dire « le passage est étroit, pourtant Lou s\'y glisse » : les idées s\'opposent. C\'est « mais ».'),
    P2('h12-mys-210', 2, T, 'Le phare se trouve', 'près', 'du petit port.', 'Le phare n\'est pas loin du port : « près du port ». On ne peut pas dire « prête » ici, donc « près ».'),

    // Palier 3
    Q2('h12-mys-301', 3, T, '', 'Quoique', 'minuscule, cette empreinte nous guide jusqu\'au jardin.', 'On peut dire « bien que minuscule, cette empreinte nous guide » : le test marche, on écrit « quoique ».'),
    Q3('h12-mys-302', 3, T, '', 'Quelle que', 'soit la porte choisie, un indice vous attend derrière.', 'Devant « soit », on écrit en deux mots, accordés avec « la porte », un nom féminin : « quelle que ».'),
    A1('h12-mys-303', 3, T, 'Toi qui', 'as', 'tout vu depuis la fenêtre, décris-nous le voleur !', 'Le sujet est « toi qui » : le verbe va avec « tu ». On peut dire « toi qui avais tout vu » : c\'est le verbe avoir, « as ».'),
    E1('h12-mys-304', 3, T, 'Méfiante et rusée, tu', 'es', 'la seule à avoir remarqué le faux tableau.', '« Et » est déjà écrit entre les deux adjectifs. Le trou : « tu étais la seule », verbe être avec « tu », « es ».'),
    L1('h12-mys-305', 3, T, 'Le carnet est', 'là', ', sous la pile de journaux.', 'On peut dire « le carnet est ici » : le mot indique un lieu. On écrit donc « là », avec un accent.'),
    R1('h12-mys-306', 3, T, 'Les jumeaux cherchent la clé ; je', 'leur', 'donne un premier indice.', 'Devant le verbe « donne », on peut dire « je lui donne » : « leur » veut dire « à eux », sans s.'),
    CE('h12-mys-307', 3, T, 'Ce petit garçon', 'sait', 'ouvrir tous les cadenas à chiffres.', 'On peut dire « ce petit garçon savait ouvrir les cadenas » : c\'est le verbe savoir. On écrit « sait ».'),
    QQ('h12-mys-308', 3, T, '', 'Quant', 'à la clé du grenier, elle est toujours introuvable.', 'Le mot est suivi de « à » : « quant à la clé » veut dire « pour ce qui est de la clé ». On écrit « quant ».'),
    PP('h12-mys-309', 3, T, 'Un indice, même', 'peu', 'visible, peut changer toute l\'enquête.', '« Peut » est écrit plus loin. Le trou : « même pouvait visible » ne veut rien dire. Il veut dire « pas très » : « peu ».'),
    U1('h12-mys-310', 3, T, 'Le jour', 'où', 'le phare s\'est éteint, la carte a disparu.', '« Le jour ou bien le phare » ne veut rien dire. Ici, « où » parle d\'un moment, pas d\'un lieu : on met l\'accent.'),

    // Palier 4
    A1('h12-mys-401', 4, T, 'Il', 'a', 'à trouver trois indices avant midi.', 'Deux sosies à la suite ! On peut dire « il avait à trouver » : le premier est le verbe avoir, « a ».'),
    E1('h12-mys-402', 4, T, 'Ce secret, je te l\'', 'ai', 'confié et tu l\'as bien gardé.', '« Te l\' » s\'intercale entre « je » et le verbe. On peut dire « je te l\'avais confié » : c\'est le verbe avoir avec « je », « ai ».'),
    S1('h12-mys-403', 4, T, 'Son chien et son chat', 'sont', 'les meilleurs détectives de la maison.', '« Son » est déjà écrit deux fois. Le trou : « ils étaient les meilleurs détectives », verbe être, « sont ».'),
    O1('h12-mys-404', 4, T, 'Mes amis et moi,', 'on', 'adore les jeux de piste du dimanche.', 'On peut dire « il adore » : le mot désigne des personnes. Même s\'ils sont plusieurs, on écrit « on », sans t.'),
    CS('h12-mys-405', 4, T, 'Le détective montre du doigt', 'ces', 'traces-là, près de la barrière.', 'On montre des traces précises, celles-là. Au singulier, on dirait « cette trace-là » : on écrit « ces ».'),
    TT('h12-mys-406', 4, T, 'Les enquêtrices sont', 'toutes', 'rentrées bredouilles, mais pas découragées.', 'Ici, le mot n\'est pas devant un nom : il reprend « les enquêtrices », un nom féminin pluriel. On accorde : « toutes ».'),
    QE('h12-mys-407', 4, T, 'Je crois', 'qu\'elle', 'a caché la clé dans le vase.', 'On peut dire « je crois qu\'il a caché la clé » : le test marche. C\'est « que » + « elle », donc « qu\'elle ».'),
    NY('h12-mys-408', 4, T, 'Il', 'n\'y', 'a ni clé ni cadenas dans ce coffre.', 'Deux sosies ! « Il n\'y a pas de clé là » : le premier est « ne » + « y ». Les « ni » qui suivent relient deux refus.'),
    D2('h12-mys-409', 4, T, 'Ravi d\'en avoir trouvé deux, Malik range les clés', 'dans', 'sa poche.', '« D\'en » est devant le verbe « avoir ». Le trou dit où sont rangées les clés : « dans sa poche ».'),
    PT('h12-mys-410', 4, T, 'Plutôt que de courir, partons', 'plus tôt', ': nous aurons le temps de chercher.', '« Plutôt » veut dire « au lieu de ». Le trou, lui, a un contraire : « partons plus tard ». En deux mots, « plus tôt ».')
  ]);
})();
