/** Thème animaux : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'animaux';
  const SS = LettresBank.maker('homo-9', 'sans-sen'), DD = LettresBank.maker('homo-9', 'dans-den');
  const MM = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QO = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');
  // Terre 12 : une fabrique par carte
  const A = LettresBank.maker('homo-12', 'a-a'), E = LettresBank.maker('homo-12', 'et-est');
  const S = LettresBank.maker('homo-12', 'son-sont'), O = LettresBank.maker('homo-12', 'on-ont');
  const U = LettresBank.maker('homo-12', 'ou-ou'), C = LettresBank.maker('homo-12', 'ce-se');
  const L = LettresBank.maker('homo-12', 'la-la'), R = LettresBank.maker('homo-12', 'leur-leurs');
  const XS = LettresBank.maker('homo-12', 'ces-ses'), XE = LettresBank.maker('homo-12', 'cest-sest');
  const XP = LettresBank.maker('homo-12', 'plus-tot'), XQ = LettresBank.maker('homo-12', 'quand-quant');
  const XT = LettresBank.maker('homo-12', 'tout-tous'), XL = LettresBank.maker('homo-12', 'quel-quelle');
  const XU = LettresBank.maker('homo-12', 'peu-peut'), XN = LettresBank.maker('homo-12', 'ni-ny');
  const XD = LettresBank.maker('homo-12', 'dans-den'), XS2 = LettresBank.maker('homo-12', 'sans-sen');
  const XM = LettresBank.maker('homo-12', 'mes-mais'), XR = LettresBank.maker('homo-12', 'pres-pret');
  const XO = LettresBank.maker('homo-12', 'quoique');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SS('h9-ani-101', 1, T, 'Le hibou vole', 'sans', 'bruit dans la nuit.', '« Sans bruit » est le contraire de « avec du bruit » : le hibou ne fait pas de bruit. On écrit « sans ».'),
    SS('h9-ani-102', 1, T, 'La cigogne quitte la ferme en août et', 's\'en', 'va vers l\'Afrique.', 'Avec « je », on dirait « je m\'en vais » : c\'est le verbe « s\'en aller ». On écrit donc « s\'en ».'),
    SS('h9-ani-103', 1, T, 'Le chien', 'sent', 'l\'odeur du lapin dans le jardin.', 'On peut dire « le chien sentait l\'odeur » : c\'est le verbe sentir, avec le nez. On écrit « sent ».'),
    SS('h9-ani-104', 1, T, 'Une tortue géante peut vivre plus de', 'cent', 'ans.', 'Il s\'agit d\'un nombre : plus de 100 ans. Le nombre 100 s\'écrit « cent », avec un c.'),
    SS('h9-ani-105', 1, T, 'Le chameau peut marcher plusieurs jours', 'sans', 'boire.', 'Le chameau ne boit pas : c\'est le contraire de « avec de l\'eau ». « Je m\'en boire » ne veut rien dire : c\'est « sans ».'),
    SS('h9-ani-106', 1, T, 'Léo a un lapin et il', 's\'en', 'occupe chaque jour.', 'Avec « je », on dirait « je m\'en occupe » : c\'est le verbe « s\'occuper de ». On écrit donc « s\'en ».'),
    SS('h9-ani-107', 1, T, 'Après la pluie, le jardin', 'sent', 'bon et les escargots sortent.', 'On peut dire « le jardin sentait bon » : c\'est le verbe sentir, comme une odeur. On écrit « sent ».'),
    SS('h9-ani-108', 1, T, 'Le soigneur prépare', 'cent', 'kilos de foin pour les éléphants.', 'On compte les kilos de foin : c\'est le nombre 100. Le nombre s\'écrit « cent », avec un c.'),
    SS('h9-ani-109', 1, T, 'À l\'automne, l\'hirondelle', 's\'en', 'va vers les pays chauds.', 'Avec « je », on dirait « je m\'en vais » : c\'est le verbe « s\'en aller ». On écrit « s\'en ».'),
    SS('h9-ani-110', 1, T, 'Le poussin sort de son œuf', 'sans', 'l\'aide de sa mère.', '« Sans l\'aide » est le contraire de « avec l\'aide » : le poussin se débrouille seul. On écrit « sans ».'),

    // Palier 2 : saisie dans / d'en / dent
    DD('h9-ani-201', 2, T, 'Pendant l\'orage, le lapin effrayé se blottit', 'dans', 'son terrier.', 'Le mot dit où se blottit le lapin : à l\'intérieur du terrier. Il est suivi d\'un nom, pas d\'un verbe : c\'est « dans ».'),
    DD('h9-ani-202', 2, T, 'En mâchonnant son jouet, le chiot a perdu sa première', 'dent', 'de lait.', 'C\'est un nom : on peut dire « une dent », comme celles qu\'on a dans la bouche. On écrit « dent ».'),
    DD('h9-ani-203', 2, T, 'Ces noisettes sont délicieuses : l\'écureuil a hâte', 'd\'en', 'croquer une.', 'On peut dire « a hâte de croquer une de ces noisettes » : c\'est « de » + « en », devant un verbe. On écrit « d\'en ».'),
    DD('h9-ani-204', 2, T, 'La cigogne construit son nid', 'dans', 'un grand arbre ou sur un toit.', 'Le mot dit où se trouve le nid : dans l\'arbre. Il est suivi d\'un nom, pas d\'un verbe : c\'est « dans ».'),
    DD('h9-ani-205', 2, T, 'Le narval porte une très longue', 'dent', 'en forme de corne.', 'La corne du narval est en fait une dent : c\'est un nom, « une dent ». On écrit « dent », avec un t.'),
    DD('h9-ani-206', 2, T, 'Le miel des abeilles est si bon que Léa rêve', 'd\'en', 'goûter une cuillère.', 'On peut dire « rêve de goûter une cuillère de ce miel » : c\'est « de » + « en », devant un verbe : « d\'en ».'),
    DD('h9-ani-207', 2, T, '', 'Dans', 'la savane, les zèbres broutent l\'herbe sèche.', 'Le mot dit où broutent les zèbres : dans la savane. Il est suivi d\'un nom : on écrit « dans ».'),
    DD('h9-ani-208', 2, T, 'Le vétérinaire a peu de vaccins pour les chiots et il vient', 'd\'en', 'commander.', 'On peut dire « il vient de commander de ces vaccins » : c\'est « de » + « en », devant un verbe : « d\'en ».'),
    DD('h9-ani-209', 2, T, 'Avant l\'averse, les fourmis ouvrières rentrent en file', 'dans', 'la fourmilière.', 'Le mot dit où rentrent les fourmis : à l\'intérieur de la fourmilière. On écrit « dans ».'),
    DD('h9-ani-210', 2, T, 'Les fraises du potager attirent les merles, qui essaient', 'd\'en', 'picorer quelques-unes.', 'On peut dire « essaient de picorer quelques-unes de ces fraises » : « de » + « en » devant un verbe, donc « d\'en ».'),

    // Palier 3 : saisie, 5 sans / s'en puis 5 dans / d'en
    SS('h9-ani-301', 3, T, 'Ce bâton, le jeune chimpanzé', 's\'en', 'sert habilement pour attraper des termites.', '« En » reprend « ce bâton », placé en tête de phrase, loin du verbe. Avec « je », on dirait « je m\'en sers » : c\'est le verbe « se servir de ». On écrit « s\'en ».'),
    SS('h9-ani-302', 3, T, 'Ce vieux chien, couché au fond du salon,', 'sent', 'déjà le gâteau qui cuit.', 'Le sujet « ce vieux chien » est loin du verbe. On peut dire « ce vieux chien sentait le gâteau » : c\'est le verbe sentir. On écrit « sent ».'),
    SS('h9-ani-303', 3, T, 'En ondulant, le serpent se faufile entre les pierres', 'sans', 'la moindre hésitation.', '« Sans la moindre hésitation » est le contraire de « avec hésitation ». « Je m\'en la moindre » ne veut rien dire : c\'est « sans ».'),
    SS('h9-ani-304', 3, T, 'Une seule colonie de fourmis des bois peut compter plus de trois', 'cent', 'mille ouvrières.', 'C\'est un nombre : 300 000. Devant « mille », qui est lui aussi un nombre, « cent » ne prend pas de s : « trois cent mille ».'),
    SS('h9-ani-305', 3, T, 'Les castors entassent des branches près de leur hutte, et toute la famille', 's\'en', 'nourrit pendant l\'hiver.', 'Le sujet est « toute la famille ». Avec « je », on dirait « je m\'en nourris » : c\'est le verbe « se nourrir de ». On écrit « s\'en ».'),
    DD('h9-ani-306', 3, T, 'La taupe, presque aveugle, creuse ses galeries', 'dans', 'la terre meuble du potager.', 'Le mot dit où la taupe creuse : à l\'intérieur de la terre. Il est suivi d\'un nom, pas d\'un verbe : c\'est « dans ».'),
    DD('h9-ani-307', 3, T, 'Le requin perd ses dents tout au long de sa vie, mais chaque', 'dent', 'tombée est vite remplacée par une nouvelle.', 'Après « chaque », on attend un nom : « une dent », comme dans la bouche. On écrit « dent », avec un t.'),
    DD('h9-ani-308', 3, T, 'Ces graines plaisent aux mésanges, qui ne se lassent pas', 'd\'en', 'manger chaque matin.', 'On peut dire « ne se lassent pas de manger de ces graines » : c\'est « de » + « en », devant un verbe. On écrit « d\'en ».'),
    DD('h9-ani-309', 3, T, 'Durant plusieurs mois, la femelle kangourou abrite son petit, appelé joey,', 'dans', 'sa poche ventrale.', 'Le mot dit où se trouve le petit : à l\'intérieur de la poche. Il est suivi d\'un nom, pas d\'un verbe : « dans ».'),
    DD('h9-ani-310', 3, T, 'Il y a des glands partout et le sanglier est ravi', 'd\'en', 'trouver autant.', 'On peut dire « ravi de trouver autant de glands » : c\'est « de » + « en », devant un verbe. On écrit « d\'en ».'),

    // Palier 4 : pièges
    SS('h9-ani-401', 4, T, 'Bien avant nous, le chien', 'sent', 'venir l\'orage et file se cacher sous la table.', 'Piège : un verbe suit, mais « je m\'en venir » ne veut rien dire. On peut dire « le chien sentait venir l\'orage » : c\'est le verbe sentir. On écrit « sent ».'),
    SS('h9-ani-402', 4, T, 'Le caméléon s\'approche de la mouche sans que celle-ci', 's\'en', 'aperçoive.', 'Le premier mot est bien « sans ». Ici, avec « je », on dirait « sans que je m\'en aperçoive » : c\'est le verbe « s\'apercevoir de ». On écrit « s\'en ».'),
    DD('h9-ani-403', 4, T, 'Dans le verger, les guêpes tournent autour des prunes et ont envie', 'd\'en', 'goûter.', 'Le mot est suivi du verbe « goûter » : on peut dire « envie de goûter de ces prunes ». On écrit « d\'en ».'),
    DD('h9-ani-404', 4, T, 'Avant d\'en manger, le raton laveur trempe ses fruits', 'dans', 'l\'eau.', '« D\'en manger » est suivi d\'un verbe. Ici, le mot dit où il trempe ses fruits, devant un nom : « dans ».'),
    DD('h9-ani-405', 4, T, 'Le faucon pèlerin repère un pigeon et fond sur lui', 'd\'en', 'haut, à une vitesse folle.', 'Piège : le mot n\'est pas suivi d\'un verbe. « D\'en haut » veut dire « depuis le haut » : c\'est « de » + « en haut ». On écrit « d\'en ».'),
    SS('h9-ani-406', 4, T, 'Le chien sent une odeur de croquettes et', 's\'en', 'approche en remuant la queue.', 'Le premier mot vient de sentir. Ici, on dirait « je m\'en approche » : c\'est « s\'en ».'),
    SS('h9-ani-407', 4, T, 'Le berger compte cent brebis et rentre', 'sans', 'en oublier une seule.', 'Il n\'en oublie aucune : c\'est le contraire de « avec ». « Je m\'en oublier » ne veut rien dire : « sans ».'),
    SS('h9-ani-408', 4, T, 'Le geai cache des glands à l\'automne et, en plein hiver, il', 's\'en', 'souvient sans difficulté.', 'Ce n\'est pas « sans » : avec « je », on dirait « je m\'en souviens ». C\'est le verbe « se souvenir de » : on écrit « s\'en ».'),
    DD('h9-ani-409', 4, T, 'Il y a des têtards dans la mare et les enfants sont heureux', 'd\'en', 'observer quelques-uns.', 'Le mot est suivi d\'un verbe : « heureux d\'observer quelques-uns de ces têtards ». C\'est « d\'en ».'),
    DD('h9-ani-410', 4, T, 'Le lièvre, qui ne creuse pas de terrier, se repose', 'dans', 'un simple creux d\'herbe qu\'on appelle un gîte.', 'Le lièvre n\'en creuse pas, mais il se repose quelque part : le mot dit où, devant un nom. On écrit « dans ».')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    MM('h10-ani-101', 1, T, 'Je donne des graines à', 'mes', 'poules et à mon coq.', 'On peut dire « ma poule », comme « mon coq » : ce sont les poules à moi, les miennes. On écrit « mes ».'),
    MM('h10-ani-102', 1, T, 'La tortue est lente,', 'mais', 'sa carapace la protège bien.', 'On peut dire « la tortue est lente, pourtant sa carapace la protège bien » : les idées s\'opposent. C\'est « mais ».'),
    MM('h10-ani-103', 1, T, 'Le soigneur', 'met', 'des branches feuillues dans l\'enclos des girafes.', 'On peut dire « le soigneur mettait des branches » : c\'est le verbe mettre, avec « il ». On écrit « met ».'),
    MM('h10-ani-104', 1, T, 'Je', 'mets', 'de l\'eau propre dans la gamelle du chien.', 'On peut dire « je mettais de l\'eau » : c\'est le verbe mettre. Avec « je », on écrit « mets ».'),
    MM('h10-ani-105', 1, T, 'J\'ai collé', 'mes', 'plus belles photos de papillons dans un album.', 'Les photos sont à moi, ce sont les miennes : on dirait « ma plus belle photo ». On écrit « mes ».'),
    MM('h10-ani-106', 1, T, 'Le paresseux est très lent,', 'mais', 'il nage plutôt bien.', 'On peut dire « il est très lent, pourtant il nage bien » : les deux idées s\'opposent. On écrit « mais ».'),
    MM('h10-ani-107', 1, T, 'Chaque soir, la fermière', 'met', 'les poules à l\'abri dans le poulailler.', 'On peut dire « la fermière mettait les poules à l\'abri » : c\'est le verbe mettre. On écrit « met ».'),
    MM('h10-ani-108', 1, T, 'Tu', 'mets', 'tes bottes pour aller voir les cochons.', 'On peut dire « tu mettais tes bottes » : c\'est le verbe mettre. Avec « tu », on écrit « mets ».'),
    MM('h10-ani-109', 1, T, '', 'Mes', 'chats dorment au soleil, et mon chien aussi.', 'On peut dire « mon chat », comme « mon chien » : ce sont les chats à moi, les miens. On écrit « mes ».'),
    MM('h10-ani-110', 1, T, 'Black Beauty est un cheval,', 'mais', 'c\'est lui qui raconte sa vie.', 'On peut dire « c\'est un cheval, pourtant c\'est lui qui raconte sa vie » : les idées s\'opposent. C\'est « mais ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-ani-201', 2, T, 'Les hirondelles font leur nid', 'près', 'du toit de la grange.', '« Près de » veut dire « pas loin de » : le nid est proche du toit. On ne peut pas dire « prête » : c\'est « près ».'),
    PR('h10-ani-202', 2, T, 'Après quelques heures de repos, le petit poulain est', 'prêt', 'à faire ses premiers pas.', 'Le poulain est préparé : on dirait « la pouliche est prête ». Masculin singulier, on écrit « prêt ».'),
    PR('h10-ani-203', 2, T, 'Brossée et sellée, la vieille jument est', 'prête', 'pour la promenade en forêt.', 'La jument est préparée pour partir : « prêt » au féminin devient « prête ». On écrit « prête ».'),
    PR('h10-ani-204', 2, T, 'Après leur sieste, les chiots de la portée sont', 'prêts', 'à jouer dans le jardin.', 'Les chiots sont préparés : on dirait « les chiennes sont prêtes ». Masculin pluriel : « prêts », avec un s.'),
    PR('h10-ani-205', 2, T, 'Perchés sur une seule patte, les flamants roses se reposent', 'près', 'des lagunes salées de Camargue.', '« Près des lagunes » veut dire « pas loin des lagunes ». On ne peut pas dire « prête » ici : c\'est « près ».'),
    PR('h10-ani-206', 2, T, 'En hiver, mon chat ronronne tout', 'près', 'du radiateur du salon.', 'Le chat ronronne « pas loin du » radiateur ; « tout » renforce le mot. « Près de » ne change jamais : on écrit « près », avec un s.'),
    PR('h10-ani-207', 2, T, 'La jeune chouette est', 'prête', 'à quitter le nid pour son premier vol.', 'La chouette est préparée à s\'envoler : « prêt à », au féminin. On écrit « prête ».'),
    PR('h10-ani-208', 2, T, 'Avec ses gants et son stéthoscope, le vétérinaire est déjà', 'prêt', 'à examiner le petit lapin.', 'Le vétérinaire est préparé : on dirait « la vétérinaire est prête ». Ici, au masculin : « prêt ».'),
    PR('h10-ani-209', 2, T, 'Les ours sont', 'prêts', 'à dormir tout l\'hiver dans leur tanière.', 'Les ours sont préparés pour l\'hiver : « prêt à », au masculin pluriel. On écrit « prêts ».'),
    PR('h10-ani-210', 2, T, 'Le crocodile se repose', 'près', 'de la rivière, au soleil.', '« Près de la rivière » veut dire « pas loin de la rivière ». On ne peut pas dire « prête » : c\'est « près ».'),

    // Palier 3 : saisie, 5 mes / mais / met / mets puis 5 près / prêt
    MM('h10-ani-301', 3, T, 'Le hamster, avant de regagner son nid,', 'met', 'des graines dans ses abajoues.', 'Le sujet « le hamster » est loin du verbe. On peut dire « le hamster mettait des graines » : verbe mettre, avec « il ». On écrit « met ».'),
    MM('h10-ani-302', 3, T, 'Avec ses ailes trop petites, l\'autruche ne s\'envole jamais,', 'mais', 'elle court à plus de soixante kilomètres à l\'heure.', 'On peut dire « elle ne s\'envole jamais, pourtant elle court très vite » : les idées s\'opposent. C\'est « mais ».'),
    MM('h10-ani-303', 3, T, 'Pour attirer les mésanges, je leur', 'mets', 'chaque hiver des boules de graisse.', '« Leur » se glisse entre « je » et le verbe. On peut dire « je leur mettais des boules » : verbe mettre, avec « je ». On écrit « mets ».'),
    MM('h10-ani-304', 3, T, 'Dans ce carnet, j\'ai recopié', 'mes', 'anciennes observations de libellules.', 'L\'adjectif « anciennes » sépare le mot du nom. On peut dire « mon ancienne observation » : elles sont à moi. On écrit « mes ».'),
    MM('h10-ani-305', 3, T, 'Ce plat de poisson est un', 'mets', 'de choix pour les loutres.', 'Ici, c\'est un nom : « un mets » veut dire « un plat ». Il s\'écrit toujours avec -ts : « mets ».'),
    PR('h10-ani-306', 3, T, 'Le lapin de garenne broute toujours', 'près', 'de son terrier, prêt à s\'y réfugier.', 'Il broute « pas loin de » son terrier : c\'est « près ». Plus loin, « prêt à s\'y réfugier » veut dire préparé.'),
    PR('h10-ani-307', 3, T, 'Aux aguets, la biche, les oreilles dressées, est', 'prête', 'à bondir au moindre bruit.', 'Le sujet « la biche » est loin du mot. Elle est préparée à sauter : « prêt à », au féminin. On écrit « prête ».'),
    PR('h10-ani-308', 3, T, 'Sortis de l\'œuf depuis peu, les jeunes cygnes sont maintenant', 'prêts', 'à suivre leurs parents sur le lac.', 'Les cygnes sont préparés : on dirait « les jeunes oies sont prêtes ». Masculin pluriel : « prêts ».'),
    PR('h10-ani-309', 3, T, 'Les saumons remontent la rivière pour pondre', 'près', 'de l\'endroit où ils sont nés.', 'Ils pondent « pas loin de » leur lieu de naissance. On ne peut pas dire « prête » : c\'est « près », qui ne change jamais.'),
    PR('h10-ani-310', 3, T, 'Après des mois d\'entraînement, le pur-sang semble enfin', 'prêt', 'pour la course de demain.', 'Le verbe est « semble », pas « est », mais le sens reste : le pur-sang est préparé : on dirait « la jument est prête ». Au masculin singulier, on écrit « prêt ».'),

    // Palier 4 : pièges
    MM('h10-ani-401', 4, T, 'Je mets', 'mes', 'gants pour nourrir les ânes, et mon bonnet aussi.', '« Je mets » vient de mettre. Ensuite, on dirait « mon gant », comme « mon bonnet » : c\'est « mes ».'),
    MM('h10-ani-402', 4, T, 'Avant d\'entrer dans l\'enclos des cochons,', 'mets', 'tes bottes et ton vieux pull.', 'Piège : aucun sujet n\'est écrit, c\'est un ordre donné à « tu ». On dirait « tu mets tes bottes » : à l\'impératif, mettre garde son s. On écrit « mets ».'),
    PR('h10-ani-403', 4, T, 'Le soigneur pose le seau', 'près', 'de l\'enclos et il est prêt à nourrir les zèbres.', '« Prêt à nourrir » veut dire préparé. Ici, le seau est « pas loin de » l\'enclos : c\'est « près ».'),
    PR('h10-ani-404', 4, T, 'Tapie près de la mare, la grenouille, que personne ne remarque, semble', 'prête', 'à bondir sur la mouche.', '« Près de la mare » veut dire « pas loin ». Ici, malgré le sujet éloigné et le verbe « semble », la grenouille est préparée : « prête ».'),
    MM('h10-ani-405', 4, T, 'Mais où donc le chat', 'met', '-il ses jouets ?', '« Mais » ouvre la question. Ici, on peut dire « mettait-il » : c\'est le verbe mettre avec « il », donc « met ».'),
    MM('h10-ani-406', 4, T, 'Tu ranges', 'mes', 'graines d\'oiseaux à côté de ton sac.', 'Attention, « tu » n\'est pas devant ce mot. Les graines sont à moi, ce sont les miennes : c\'est « mes ».'),
    PR('h10-ani-407', 4, T, 'Les lionceaux restent', 'près', 'de leur mère, prêts à jouer.', '« Prêts à jouer » veut dire préparés. Ici, ils restent « pas loin de » leur mère : c\'est « près ».'),
    PR('h10-ani-408', 4, T, 'La ruche est près du verger, et l\'apiculteur est', 'prêt', 'à récolter le miel.', 'La ruche est « près du » verger, pas loin. L\'apiculteur, lui, est préparé : « prêt à », au masculin.'),
    MM('h10-ani-409', 4, T, 'Dans la mangeoire que', 'met', 'chaque hiver mon grand-père, les mésanges trouvent des graines.', 'Piège : le sujet « mon grand-père » est placé après le verbe. On dirait « que mon grand-père mettait » : c\'est le verbe mettre, avec « il ». On écrit « met ».'),
    MM('h10-ani-410', 4, T, 'Le geai, qui raffole des glands, les', 'met', 'de côté pour l\'hiver.', '« Les » remplace « les glands », mais le sujet est « le geai », au singulier. On dirait « il les mettait de côté » : c\'est le verbe mettre, « met ».')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QO('h11-ani-101', 1, T, '', 'Quoique', 'Winnie l\'ourson ait peu de cervelle, il est gentil.', 'On peut dire « bien que Winnie l\'ourson ait peu de cervelle » : le sens ne change pas. On écrit « quoique », en un mot.'),
    QO('h11-ani-102', 1, T, '', 'Quoi que', 'tu lui donnes, ma chèvre le goûte.', 'Cela veut dire « n\'importe quelle chose que tu lui donnes ». « Bien que » ne marche pas : c\'est « quoi que ».'),
    QO('h11-ani-103', 1, T, 'Le hérisson sort la nuit,', 'quoique', 'sa vue soit faible.', 'On peut dire « bien que sa vue soit faible » : le sens reste le même. On écrit « quoique », en un mot.'),
    QO('h11-ani-104', 1, T, 'Mon chien me fait la fête,', 'quoi que', 'je fasse.', 'Il me fait la fête, peu importe ce que je fais. « Bien que je fasse » n\'a pas de sens : c\'est « quoi que ».'),
    QO('h11-ani-105', 1, T, 'L\'autruche ne vole pas,', 'quoique', 'ce soit un oiseau.', 'On peut dire « bien que ce soit un oiseau » : le sens ne change pas. On écrit « quoique », en un seul mot.'),
    QO('h11-ani-106', 1, T, '', 'Quoi que', 'le chien trouve dans le jardin, il le rapporte fièrement.', 'Cela veut dire « n\'importe quelle chose que le chien trouve ». « Bien que » ne va pas : c\'est « quoi que ».'),
    QO('h11-ani-107', 1, T, 'Le chat reste calme,', 'quoique', 'le chiot saute partout autour de lui.', 'On peut dire « bien que le chiot saute partout » : le sens reste le même. On écrit « quoique ».'),
    QO('h11-ani-108', 1, T, 'Le vétérinaire reste doux,', 'quoi que', 'le chaton fasse.', 'Il reste doux, peu importe ce que fait le chaton. « Bien que le chaton fasse » ne veut rien dire : « quoi que ».'),
    QO('h11-ani-109', 1, T, 'Les abeilles butinent,', 'quoique', 'le ciel soit un peu gris.', 'On peut dire « bien que le ciel soit un peu gris » : le sens ne change pas. On écrit « quoique ».'),
    QO('h11-ani-110', 1, T, 'Mon lapin est content,', 'quoi que', 'je lui offre à manger.', 'Il est content de n\'importe quelle chose que je lui offre. « Bien que » ne va pas : c\'est « quoi que ».'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-ani-201', 2, T, 'Les cigognes reviennent après', 'quelques', 'mois en Afrique.', 'Devant le nom pluriel « mois », le mot veut dire « un petit nombre de » : on écrit « quelques », avec un s.'),
    QL('h11-ani-202', 2, T, '', 'Quel que', 'soit le temps, le berger sort ses moutons.', 'Devant « soit », on écrit en deux mots. « Le temps » est masculin singulier : on écrit « quel que ».'),
    QL('h11-ani-203', 2, T, 'Le chat se cache', 'quelque', 'part dans le grenier.', '« Quelque part » veut dire « dans un endroit ». Devant un nom singulier, c\'est un seul mot : « quelque ».'),
    QL('h11-ani-204', 2, T, '', 'Quelle que', 'soit la saison, l\'écureuil garde sa queue touffue.', 'Devant « soit », on écrit en deux mots. « La saison » est féminin singulier : on écrit « quelle que ».'),
    QL('h11-ani-205', 2, T, 'Le jardin abrite', 'quelques', 'hérissons qui sortent la nuit.', 'Devant le nom pluriel « hérissons », le mot veut dire « un petit nombre de » : on écrit « quelques ».'),
    QL('h11-ani-206', 2, T, 'Le vétérinaire viendra dans', 'quelque', 'temps pour vacciner le veau.', '« Dans quelque temps » veut dire « bientôt ». Devant ce nom singulier, on écrit « quelque », sans s.'),
    QL('h11-ani-207', 2, T, 'Le soigneur nourrit les lions', 'quel que', 'soit le jour.', 'Devant « soit », on écrit en deux mots. « Le jour » est masculin singulier : on écrit « quel que ».'),
    QL('h11-ani-208', 2, T, 'La fourmi travaille', 'quelle que', 'soit l\'heure.', 'Devant « soit », on écrit en deux mots. « L\'heure » est féminin : « une heure ». On écrit « quelle que ».'),
    QL('h11-ani-209', 2, T, 'Nous avons vu', 'quelques', 'chevreuils au bord du bois.', 'Devant le nom pluriel « chevreuils », le mot veut dire « un petit nombre de » : « quelques », avec un s.'),
    QL('h11-ani-210', 2, T, 'Le hibou a', 'quelque', 'chose de mystérieux dans le regard.', '« Quelque chose » veut dire « une chose ». Devant ce nom au singulier, on écrit « quelque », en un mot.'),

    // Palier 3 : saisie, 5 quoique / quoi que puis 5 quelque
    QO('h11-ani-301', 3, T, 'Le koala dort beaucoup,', 'quoique', 'ce petit-là semble bien réveillé ce matin.', 'On peut dire « bien que ce petit-là semble réveillé » : le sens ne change pas. On écrit « quoique ».'),
    QO('h11-ani-302', 3, T, '', 'Quoi que', 'fasse la mère poule, ses poussins la suivent.', 'Les poussins suivent leur mère, peu importe ce qu\'elle fait. « Bien que » ne va pas : « quoi que ».'),
    QO('h11-ani-303', 3, T, 'Dans la fable, la tortue gagne la course,', 'quoique', 'le lièvre soit bien plus rapide qu\'elle.', 'On peut dire « bien que le lièvre soit bien plus rapide » : le sens reste le même. On écrit « quoique », en un mot.'),
    QO('h11-ani-304', 3, T, 'Le chat garde un air indifférent,', 'quoi que', 'lui racontent les enfants.', 'Le sujet « les enfants » est placé après le verbe. Le chat reste indifférent, peu importe ce qu\'ils racontent : « quoi que ».'),
    QO('h11-ani-305', 3, T, 'La coccinelle dévore des dizaines de pucerons chaque jour,', 'quoique', 'sa taille ne dépasse guère quelques millimètres.', 'On peut dire « bien que sa taille ne dépasse guère quelques millimètres » : le sens ne change pas. On écrit « quoique ».'),
    QL('h11-ani-306', 3, T, 'On aperçoit, au bord de l\'étang,', 'quelques', 'hérons cendrés immobiles.', 'Devant le nom pluriel « hérons », le mot veut dire « un petit nombre de » : on écrit « quelques ».'),
    QL('h11-ani-307', 3, T, '', 'Quelle que', 'puisse être la distance parcourue, le pigeon voyageur retrouve presque toujours son pigeonnier.', 'Ici, « puisse être » remplace « soit » : c\'est la même tournure, en deux mots. « La distance » est féminin singulier : on écrit « quelle que ».'),
    QL('h11-ani-308', 3, T, 'La chouette effraie se pose avec', 'quelque', 'méfiance sur la vieille poutre de la grange.', 'Devant le nom singulier « méfiance », le mot veut dire « une certaine » : « avec une certaine méfiance ». C\'est une tournure soutenue : « quelque », sans s.'),
    QL('h11-ani-309', 3, T, '', 'Quelle que', 'soit la couleur de son pelage, ce chat est adorable.', 'Devant « soit », on écrit en deux mots. « La couleur » est féminin singulier : c\'est « quelle que ».'),
    QL('h11-ani-310', 3, T, 'Chaque matin, la fermière ramasse', 'quelques', 'beaux œufs encore tièdes.', 'L\'adjectif « beaux » se glisse avant le nom pluriel « œufs ». Le mot veut dire « un petit nombre de » : « quelques ».'),

    // Palier 4 : pièges
    QL('h11-ani-401', 4, T, 'Quoique le lynx soit discret, on trouve', 'quelques', 'traces de ses pattes dans la neige.', '« Quoique » veut dire « bien que ». Ensuite, devant le nom pluriel « traces », on écrit « quelques ».'),
    QL('h11-ani-402', 4, T, '', 'Quel que', 'soit l\'animal qu\'il soigne, le vétérinaire reste doux.', 'Avec « l\' », le genre se cache : on dit « un animal », masculin singulier. Devant « soit » : « quel que ».'),
    QL('h11-ani-403', 4, T, '', 'Quelle que', 'soit l\'espèce, chaque oiseau prend soin de ses plumes.', 'Avec « l\' », le genre se cache : on dit « une espèce », féminin. Devant « soit », on écrit « quelle que ».'),
    QO('h11-ani-404', 4, T, 'Le jeune singe fait quelques grimaces,', 'quoi que', 'dise le soigneur.', '« Quelques » parle d\'un petit nombre. Ici, peu importe ce que dit le soigneur : c\'est « quoi que ».'),
    QO('h11-ani-405', 4, T, 'Le renard est un animal prudent,', 'quoique', 'très curieux.', 'Piège : aucun verbe ne suit. On peut quand même dire « prudent, bien que très curieux » : on écrit « quoique », en un mot.'),
    QO('h11-ani-406', 4, T, 'Tapi derrière le fauteuil, le chat est prêt à bondir sur', 'quoi que', 'ce soit qui bouge.', 'Piège : « bien que ce soit » semble aller, mais ce n\'est pas le sens. « Quoi que ce soit » veut dire « n\'importe quelle chose » : on écrit « quoi que », en deux mots.'),
    QL('h11-ani-407', 4, T, 'Les renards,', 'quelque', 'rusés qu\'ils soient, ne franchissent pas la clôture du poulailler.', 'Piège : le mot n\'est pas suivi de « soient » mais d\'un adjectif. Devant un adjectif, le mot veut dire « si » (« si rusés qu\'ils soient ») et ne s\'accorde pas : « quelque ».'),
    QO('h11-ani-408', 4, T, 'Le loup,', 'quoique', 'redouté depuis des siècles, évite presque toujours les humains.', 'Piège : aucun verbe conjugué ne suit, seulement « redouté ». On peut dire « bien que redouté depuis des siècles » : on écrit « quoique », en un mot.'),
    QL('h11-ani-409', 4, T, 'Le grillon chante depuis', 'quelque', 'temps sous la fenêtre.', '« Depuis quelque temps » veut dire « depuis un moment ». « Temps » est ici au singulier : « quelque ».'),
    QL('h11-ani-410', 4, T, 'Quoique le zoo soit grand, le soigneur reconnaît chaque animal,', 'quel que', 'soit son enclos.', '« Quoique » veut dire « bien que ». Ensuite, devant « soit » et « son enclos », masculin : « quel que ».')
  ]);

  LettresBank.add('homo-12', [
    // Palier 1 : saisie, les sosies les plus simples
    A('h12-ani-101', 1, T, 'Le poney', 'a', 'une crinière blonde et douce.', 'On peut dire « le poney avait une crinière » : c\'est le verbe avoir. On écrit « a », sans accent.'),
    E('h12-ani-102', 1, T, 'Le zèbre', 'est', 'rayé de noir et de blanc.', 'On peut dire « le zèbre était rayé » : c\'est le verbe être. On écrit « est ».'),
    S('h12-ani-103', 1, T, 'Les marmottes', 'sont', 'sorties de leur terrier.', 'On peut dire « les marmottes étaient sorties » : c\'est le verbe être. On écrit « sont ».'),
    O('h12-ani-104', 1, T, 'Au zoo,', 'on', 'nourrit les manchots avec des poissons.', 'On peut dire « au zoo, il nourrit les manchots » : le mot désigne quelqu\'un. On écrit « on », sans t.'),
    U('h12-ani-105', 1, T, 'Au goûter, le cochon d\'Inde mange une carotte', 'ou', 'une pomme.', 'On peut dire « une carotte ou bien une pomme » : c\'est un choix. On écrit « ou », sans accent.'),
    C('h12-ani-106', 1, T, 'Le Petit Monde de Charlotte', 'se', 'passe à la ferme.', 'C\'est le verbe « se passer » : on dirait « l\'histoire se passe à la ferme ». On écrit « se ».'),
    L('h12-ani-107', 1, T, 'Pose le seau', 'là', ', à côté de l\'abreuvoir.', 'On peut dire « pose le seau ici » : le mot indique un lieu. On écrit « là », avec un accent.'),
    R('h12-ani-108', 1, T, 'Les oiseaux nourrissent', 'leurs', 'petits dans le nid.', 'Chaque couple d\'oiseaux a plusieurs petits : devant ce nom au pluriel, on écrit « leurs », avec un s.'),
    XP('h12-ani-109', 1, T, 'En hiver, les poules se couchent', 'plus tôt', 'qu\'en été.', 'On peut dire « plus tard qu\'en été » : la phrase garde un sens, celui du moment. On écrit « plus tôt ».'),
    XU('h12-ani-110', 1, T, 'Le dromadaire', 'peut', 'marcher longtemps dans le désert.', 'On peut dire « le dromadaire pouvait marcher » : c\'est le verbe pouvoir, avec « il ». On écrit « peut ».'),

    // Palier 2 : saisie, les sosies des terres 5 à 11
    XS('h12-ani-201', 2, T, 'Le paon étale', 'ses', 'plumes et sa longue traîne.', 'On peut dire « sa plume », comme « sa traîne » : ce sont les plumes du paon, les siennes. C\'est « ses ».'),
    XE('h12-ani-202', 2, T, 'Regarde dans l\'arbre :', 'c\'est', 'un écureuil roux !', 'On peut dire « cela est un écureuil roux » : on présente l\'animal. On écrit « c\'est ».'),
    XQ('h12-ani-203', 2, T, '', 'Quand', 'il fait chaud, le chien se couche à l\'ombre.', 'On peut dire « lorsqu\'il fait chaud » : le mot parle du moment. On écrit « quand », avec un d.'),
    XT('h12-ani-204', 2, T, 'Chaque soir, le berger compte un à un', 'tous', 'les moutons de son troupeau.', 'Le mot va avec « les moutons », un nom masculin pluriel : on écrit « tous », avec un s.'),
    XL('h12-ani-205', 2, T, 'La pie est curieuse : on dit', 'qu\'elle', 'aime les objets brillants.', 'Pour un oiseau mâle, on dirait « on dit qu\'il aime » : c\'est « que » + « elle ». On écrit « qu\'elle ».'),
    XN('h12-ani-206', 2, T, 'Le poulailler est bien fermé : le renard', 'n\'y', 'entre jamais.', 'On peut dire « le renard n\'entre jamais là » (dans le poulailler) : c\'est « ne » + « y ». On écrit « n\'y ».'),
    XS2('h12-ani-207', 2, T, 'Pendant tout le voyage en voiture, le perroquet de mon oncle a parlé', 'sans', 'arrêt.', '« Sans arrêt » veut dire « tout le temps », le contraire de « avec des pauses ». On écrit « sans ».'),
    XD('h12-ani-208', 2, T, 'Les poussins dorment', 'dans', 'la paille, serrés les uns contre les autres.', 'Le mot dit où dorment les poussins : dans la paille. Il est suivi d\'un nom : on écrit « dans ».'),
    XM('h12-ani-209', 2, T, 'Le lama est doux,', 'mais', 'il crache quand il est fâché.', 'On peut dire « le lama est doux, pourtant il crache » : les idées s\'opposent. On écrit « mais ».'),
    XR('h12-ani-210', 2, T, 'La ruche est installée', 'près', 'des fleurs du verger.', '« Près des fleurs » veut dire « pas loin des fleurs ». On ne peut pas dire « prête » : c\'est « près ».'),

    // Palier 3 : saisie, des formes moins fréquentes
    E('h12-ani-301', 3, T, 'Le cygne, qui est si gracieux sur l\'eau, marche lourdement', 'et', 'maladroitement sur la terre ferme.', 'Le « est » du début va avec « gracieux ». Ici, le mot relie deux adverbes : « lourdement et puis maladroitement ». « Était maladroitement » ne va pas : on écrit « et ».'),
    A('h12-ani-302', 3, T, 'Toi qui aimes tant les oiseaux,', 'as', '-tu déjà observé un martin-pêcheur ?', 'Le sujet « tu » est placé après le verbe. On peut dire « avais-tu déjà observé » : c\'est le verbe avoir. Avec « tu », on écrit « as ».'),
    L('h12-ani-303', 3, T, 'Le chien a trouvé la balle et il', 'l\'a', 'rapportée à son maître.', 'On peut dire « il l\'avait rapportée » : c\'est le verbe avoir avec « l\' » devant. On écrit « l\'a ».'),
    R('h12-ani-304', 3, T, 'Les vaches attendent le fermier : il', 'leur', 'apporte du foin.', 'On peut dire « il lui apporte du foin » : c\'est le pronom personnel « leur », placé devant un verbe, qui ne prend jamais de s.'),
    XQ('h12-ani-305', 3, T, '', 'Quant', 'aux lapins, ils préfèrent les carottes.', 'Le mot est suivi de « aux » : « quant aux lapins » veut dire « pour les lapins ». On écrit « quant », avec un t.'),
    XE('h12-ani-306', 3, T, 'Après sa longue chasse nocturne, le chat', 's\'est', 'endormi en boule sur le canapé.', 'Avec « je », on dirait « je me suis endormi » : c\'est le verbe « s\'endormir ». On écrit « s\'est ».'),
    XP('h12-ani-307', 3, T, 'Les chèvres,', 'plutôt', 'que l\'herbe tendre du pré, préfèrent souvent les ronces et les feuilles des haies.', '« Plutôt que » veut dire « au lieu de » : il marque une préférence. « Plus tard que l\'herbe » ne veut rien dire : on écrit « plutôt ».'),
    XL('h12-ani-308', 3, T, '', 'Quelle', 'belle queue a ce paon !', 'On s\'exclame sur « queue », un nom féminin singulier. « Qu\'il belle queue » ne va pas : c\'est « quelle ».'),
    S('h12-ani-309', 3, T, 'Chaque soir, le hérisson quitte', 'son', 'abri de feuilles pour chasser les limaces.', 'On peut dire « mon abri » : l\'abri est au hérisson, c\'est le sien. « Étaient abri » ne va pas : on écrit « son ».'),
    C('h12-ani-310', 3, T, 'Le maréchal-ferrant examine', 'ce', 'poney nerveux qui se cabre souvent.', 'On montre le poney. Au pluriel, on dirait « ces poneys » : c\'est « ce », devant un nom. Le « se » de « se cabre » va avec un verbe.'),

    // Palier 4 : pièges, deux sosies dans la même phrase
    A('h12-ani-401', 4, T, 'La chouette a appris', 'à', 'voler en quelques semaines.', 'Le premier « a » donne « avait appris ». « Avait voler » ne va pas ici : c\'est « à », avec un accent.'),
    O('h12-ani-402', 4, T, 'Les lièvres, qu\'on confond souvent avec les lapins,', 'ont', 'pourtant des oreilles bien plus longues.', 'Le « on » de « qu\'on » est un sujet. Ici, le sujet « les lièvres » est loin : on dirait « les lièvres avaient des oreilles », verbe avoir. On écrit « ont ».'),
    R('h12-ani-403', 4, T, 'Les fermiers aiment', 'leurs', 'vaches et leur parlent doucement.', 'Le second « leur » est devant un verbe. Le premier est devant « vaches », nom au pluriel : « leurs ».'),
    XT('h12-ani-404', 4, T, 'Tous les matins, le soigneur nourrit', 'toutes', 'les chèvres de l\'enclos.', '« Tous les matins » est masculin. Ici, le mot va avec « les chèvres », féminin pluriel : « toutes ».'),
    XE('h12-ani-405', 4, T, 'C\'est sûr, ce chien', 'sait', 'rapporter la balle.', '« C\'est sûr » veut dire « cela est sûr ». Ici, on dirait « ce chien savait rapporter » : verbe savoir, « sait ».'),
    S('h12-ani-406', 4, T, 'Son chat et son chien', 'sont', 'les meilleurs amis du monde.', '« Son chat » veut dire « le sien ». Ici, on dirait « étaient les meilleurs amis » : c\'est le verbe être, « sont ».'),
    XO('h12-ani-407', 4, T, '', 'Quoi que', 'tu en penses, le crapaud est un ami du jardin.', 'Peu importe ce que tu en penses : « bien que tu en penses » n\'a pas de sens. On écrit « quoi que », en deux mots.'),
    XR('h12-ani-408', 4, T, 'Près de la porte, les chiens sont', 'prêts', 'pour la promenade.', '« Près de la porte » veut dire « pas loin ». Les chiens sont préparés : masculin pluriel, « prêts ».'),
    U('h12-ani-409', 4, T, 'Le chaton joue avec une pelote ou une plume, puis il cherche', 'où', 'est sa balle.', 'Le premier « ou » propose un choix. Ici, le mot parle d\'un lieu : « ou bien est sa balle » ne va pas. C\'est « où ».'),
    XS('h12-ani-410', 4, T, 'C\'est l\'heure : la poule rassemble', 'ses', 'poussins et son coq la suit.', '« C\'est l\'heure » veut dire « cela est l\'heure ». Ici, on dirait « son poussin », comme « son coq » : « ses ».')
  ]);
})();
