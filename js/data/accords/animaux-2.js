/** Thème animaux : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'animaux';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-ani-101', 1, T, 'À la fin de l\'été, les hirondelles sont', 'partir', 'parties', 'vers l\'Afrique.', 'Avec « être », le participe s\'accorde avec le sujet « les hirondelles », féminin pluriel : on ajoute -es, parties.', ['parti', 'partis', 'partir']),
    E('a5-ani-102', 1, T, 'Le petit veau est', 'naître', 'né', 'cette nuit dans l\'étable.', 'Le sujet « le petit veau » est masculin singulier : avec « être », le participe de « naître » reste « né ».', ['née', 'nés', 'naître']),
    E('a5-ani-103', 1, T, 'La vétérinaire est', 'arriver', 'arrivée', 'à la ferme avec sa grande trousse.', 'Qui est-ce qui est arrivé ? « La vétérinaire », féminin singulier : avec « être », le participe prend un e, arrivée.', ['arrivé', 'arrivés', 'arriver']),
    E('a5-ani-104', 1, T, 'Les deux renardeaux sont', 'sortir', 'sortis', 'du terrier pour jouer au soleil.', 'Le sujet « les deux renardeaux » est masculin pluriel : avec « être », le participe prend un s, sortis.', ['sorti', 'sorties', 'sortir']),
    E('a5-ani-105', 1, T, 'La chouette est', 'rester', 'restée', 'toute la journée dans le creux du vieux chêne.', 'Le sujet « la chouette » est féminin singulier : avec « être », on ajoute un e au participe, restée.', ['resté', 'restées', 'rester']),
    E('a5-ani-106', 1, T, 'Au printemps, les cigognes sont', 'retourner', 'retournées', 'dans leur grand nid sur le clocher.', 'Qui est-ce qui est retourné ? « Les cigognes », féminin pluriel : avec « être », le participe prend -es, retournées.', ['retourné', 'retournés', 'retourner']),
    E('a5-ani-107', 1, T, 'Le soigneur du zoo est', 'entrer', 'entré', 'dans l\'enclos des girafes.', 'Le sujet « le soigneur » est masculin singulier : avec « être », le participe reste « entré », sans e ni s.', ['entrée', 'entrés', 'entrer']),
    E('a5-ani-108', 1, T, 'Cette jeune abeille est', 'devenir', 'devenue', 'butineuse au bout de trois semaines.', 'Le sujet « cette jeune abeille » est féminin singulier : avec « être », le participe prend un e, devenue.', ['devenu', 'devenues', 'devenir']),
    E('a5-ani-109', 1, T, 'Avec Heidi, les chèvres sont', 'monter', 'montées', 'tout en haut du rocher pour brouter.', 'Le sujet « les chèvres » est féminin pluriel : avec « être », on ajoute -es au participe, montées.', ['monté', 'montés', 'monter']),
    E('a5-ani-110', 1, T, 'L\'écureuil Noisette est', 'descendre', 'descendu', 'de son arbre pour ramasser des faines.', 'Qui est-ce qui est descendu ? « L\'écureuil Noisette », masculin singulier : le participe s\'écrit « descendu ».', ['descendue', 'descendus', 'descendre']),

    // Palier 2 : saisie, sujet clair
    E('a5-ani-201', 2, T, 'En octobre, les oies sauvages sont', 'arriver', 'arrivées', 'dans les marais.', 'Le sujet « les oies sauvages » est féminin pluriel : avec « être », le participe prend -es, arrivées.'),
    E('a5-ani-202', 2, T, 'Ce matin, Chantecler, le coq de la ferme voisine, est', 'sortir', 'sorti', 'le premier du poulailler.', 'Le sujet est « Chantecler », le coq, masculin singulier, et non « la ferme voisine » : le participe reste « sorti », sans e ni s.'),
    E('a5-ani-203', 2, T, 'Trois poussins sont', 'naître', 'nés', 'dans la couveuse de notre classe.', 'Le sujet « trois poussins » est masculin pluriel : le participe de « naître » est « né », et il prend un s, nés.'),
    E('a5-ani-204', 2, T, 'La jument est', 'aller', 'allée', 'boire à la rivière avec son poulain.', 'Qui est-ce qui est allé boire ? « La jument », féminin singulier : avec « être », le participe prend un e, allée.'),
    E('a5-ani-205', 2, T, 'Les lionnes de la troupe sont', 'rester', 'restées', 'à l\'ombre des acacias tout l\'après-midi.', 'Le sujet est « les lionnes », féminin pluriel ; « de la troupe » ne fait que les préciser. On ajoute -es au participe, restées.'),
    E('a5-ani-206', 2, T, 'Hier soir, le hérisson est encore', 'venir', 'venu', 'manger les croquettes du jardin.', 'Même avec « encore » entre « est » et le participe, on accorde avec le sujet « le hérisson », masculin singulier : venu.'),
    E('a5-ani-207', 2, T, 'Mes deux tantes sont', 'devenir', 'devenues', 'soigneuses dans un parc animalier.', 'Le sujet « mes deux tantes » est féminin pluriel : avec « être », le participe prend -es, devenues.'),
    E('a5-ani-208', 2, T, 'Dès les premiers froids, les marmottes sont', 'entrer', 'entrées', 'dans leur terrier pour hiberner jusqu\'au printemps.', 'Qui est-ce qui est entré ? « Les marmottes », féminin pluriel, et non « les premiers froids » : le participe prend -es, entrées.'),
    E('a5-ani-209', 2, T, 'Le petit lézard des murailles est', 'monter', 'monté', 'sur le mur chaud au soleil de midi.', 'Le sujet est « le petit lézard », masculin singulier, et non « les murailles » : le participe reste « monté ».'),
    E('a5-ani-210', 2, T, 'La tortue de mer est', 'retourner', 'retournée', 'pondre sur la plage où elle a vu le jour.', 'Le sujet « la tortue de mer » est féminin singulier : avec « être », on ajoute un e au participe, retournée.'),

    // Palier 3 : sujet plus loin, « tu », « vous », « je » dont le genre se lit ailleurs
    E('a5-ani-301', 3, T, 'Les petits de la cane sont', 'descendre', 'descendus', 'jusqu\'à la mare en file indienne.', 'Le sujet est « les petits », pas « la cane » : il est masculin pluriel, donc le participe s\'écrit « descendus ».'),
    E('a5-ani-302', 3, T, '« Je suis', 'monter', 'montée', 'la première dans la tour d\'observation des oiseaux », raconte Chloé.', '« Je », c\'est Chloé, une fille : « la première » le montre. Avec « être », le participe est au féminin, montée.'),
    E('a5-ani-303', 3, T, 'Les filles, vous êtes', 'rester', 'restées', 'longtemps devant l\'enclos des pandas roux.', '« Vous » désigne « les filles », féminin pluriel : avec « être », le participe prend -es, restées.'),
    E('a5-ani-304', 3, T, 'Julie, tu es', 'sortir', 'sortie', 'très tôt pour écouter le chant des merles ?', '« Tu », c\'est Julie, une fille, au singulier : avec « être », le participe prend un e, sortie.'),
    E('a5-ani-305', 3, T, 'La harde de biches est', 'sortir', 'sortie', 'du bois au lever du jour.', 'Le sujet est « la harde », pas « biches » : il est féminin singulier, donc le participe prend un seul e, sortie.'),
    E('a5-ani-306', 3, T, 'Le troupeau de vaches est', 'descendre', 'descendu', 'des alpages à la fin de l\'été.', 'Le sujet est « le troupeau », masculin singulier, pas « vaches » : le participe reste « descendu ».'),
    E('a5-ani-307', 3, T, 'Les longues plumes du paon sont', 'tomber', 'tombées', 'pendant sa mue, à la fin de l\'été.', 'Qui est-ce qui est tombé ? « Les longues plumes », pas « le paon » : féminin pluriel, donc tombées.'),
    E('a5-ani-308', 3, T, 'Les loutres ? Elles sont', 'revenir', 'revenues', 'dans la rivière depuis que l\'eau est redevenue propre.', '« Elles » reprend « les loutres », féminin pluriel : avec « être », le participe prend -es, revenues.'),
    E('a5-ani-309', 3, T, 'Paul et Hugo, vous êtes', 'aller', 'allés', 'donner du foin aux lapins de la ferme ?', '« Vous » désigne Paul et Hugo, deux garçons : avec « être », le participe est au masculin pluriel, allés.'),
    E('a5-ani-310', 3, T, 'La longue file de fourmis est', 'retourner', 'retournée', 'à la fourmilière avant la pluie.', 'Le sujet est « la longue file », pas « fourmis » : il est féminin singulier, donc retournée.'),

    // Palier 4 : pièges (sujet inversé, « qui », masculin et féminin, sujet éloigné)
    E('a5-ani-401', 4, T, 'Le bélier et les brebis sont', 'rester', 'restés', 'au chaud dans la bergerie tout l\'hiver.', 'Le sujet réunit un mâle, « le bélier », et des femelles, « les brebis » : le participe va au masculin pluriel, restés.'),
    E('a5-ani-402', 4, T, 'Les tortues qui sont', 'naître', 'nées', 'sur cette plage y reviendront un jour.', '« Qui » remplace « les tortues », féminin pluriel : avec « être », le participe de « naître » s\'écrit « nées ».'),
    E('a5-ani-403', 4, T, 'Ce printemps, dans notre grange, sont', 'revenir', 'revenues', 'les hirondelles de l\'an dernier.', 'Le sujet est placé après le verbe : qui est-ce qui est revenu ? « Les hirondelles », féminin pluriel, donc revenues.'),
    E('a5-ani-404', 4, T, 'La soigneuse et son stagiaire sont', 'partir', 'partis', 'tôt pour préparer le repas des otaries.', 'Le sujet réunit une femme et un homme : avec « être », le participe va au masculin pluriel, partis.'),
    E('a5-ani-405', 4, T, 'Nous, les filles de la classe, nous sommes', 'monter', 'montées', 'sur la colline pour voir passer les grues.', '« Nous » désigne « les filles de la classe », féminin pluriel : avec « être », le participe prend -es, montées.'),
    E('a5-ani-406', 4, T, 'Après un long voyage, une bande de grues cendrées est', 'arriver', 'arrivée', 'au lac du Der.', 'Le sujet est « une bande », féminin singulier, et non « grues » : le verbe « est » le confirme, donc arrivée.'),
    E('a5-ani-407', 4, T, 'Le vétérinaire, que les fermières attendaient, est', 'arriver', 'arrivé', 'avant midi.', 'Le sujet est « le vétérinaire », masculin singulier, pas « les fermières » : le participe reste « arrivé ».'),
    E('a5-ani-408', 4, T, 'C\'est la plus jeune des louves qui est', 'sortir', 'sortie', 'la première de la tanière.', '« Qui » remplace « la plus jeune », féminin singulier, et non « les louves » : le participe prend un seul e, sortie.'),
    E('a5-ani-409', 4, T, 'Au printemps, la famille d\'ours bruns est', 'sortir', 'sortie', 'de sa tanière.', 'Le sujet est « la famille », féminin singulier, et non « ours » : avec « être », le participe prend un e, sortie.'),
    E('a5-ani-410', 4, T, 'La vétérinaire et ses deux assistantes sont', 'venir', 'venues', 'soigner la patte du poney.', 'Le sujet réunit trois femmes, « la vétérinaire » et « ses deux assistantes » : le participe va au féminin pluriel, venues.'),
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, la réponse à « quoi ? » est après le verbe ou absente : pas d'accord
    H('a6-ani-101', 1, T, 'Les castors ont', 'construire', 'construit', 'un barrage sur la rivière.', 'Avec « avoir », on cherche « quoi ? » : « un barrage », placé après le verbe. Pas d\'accord, construit.', ['construits', 'construite', 'construire']),
    H('a6-ani-102', 1, T, 'Les poules ont', 'pondre', 'pondu', 'beaucoup d\'œufs cette semaine.', 'Ont pondu quoi ? « Beaucoup d\'œufs », placés après « avoir » : le participe ne s\'accorde pas, pondu.', ['pondus', 'pondues', 'pondre']),
    H('a6-ani-103', 1, T, 'Ma sœur a', 'nourrir', 'nourri', 'les canards du parc avec des graines.', 'Avec « avoir », pas d\'accord avec le sujet « ma sœur ». La réponse à « quoi ? », les canards, vient après : nourri.', ['nourrie', 'nourris', 'nourrir']),
    H('a6-ani-104', 1, T, 'Les éléphants ont', 'boire', 'bu', 'pendant de longues minutes au point d\'eau.', 'Ont bu quoi ? La phrase ne le dit pas. Avec « avoir », sans réponse placée avant, le participe reste « bu ».', ['bus', 'bues', 'boire']),
    H('a6-ani-105', 1, T, 'La vétérinaire a', 'soigner', 'soigné', 'la patte du chien.', 'Avec « avoir », on n\'accorde jamais avec le sujet « la vétérinaire ». « La patte » est après le verbe : soigné.', ['soignée', 'soignés', 'soigner']),
    H('a6-ani-106', 1, T, 'Les mésanges ont', 'chanter', 'chanté', 'dès le lever du soleil.', 'Les mésanges ont chanté quoi ? Rien n\'est dit. Avec « avoir », pas d\'accord avec le sujet : chanté.', ['chantées', 'chantés', 'chanter']),
    H('a6-ani-107', 1, T, 'Les fourmis ont', 'creuser', 'creusé', 'de longues galeries sous la terre.', 'Ont creusé quoi ? « De longues galeries », placées après « avoir » : le participe ne s\'accorde pas, creusé.', ['creusées', 'creusés', 'creuser']),
    H('a6-ani-108', 1, T, 'Mes cousines ont', 'observer', 'observé', 'des cerfs à la lisière de la forêt.', 'Avec « avoir », pas d\'accord avec « mes cousines ». La réponse à « quoi ? », des cerfs, est après : observé.', ['observées', 'observés', 'observer']),
    H('a6-ani-109', 1, T, 'Le soigneur a', 'préparer', 'préparé', 'des fruits frais pour les singes.', 'A préparé quoi ? « Des fruits frais », placés après le verbe : avec « avoir », le participe reste « préparé ».', ['préparés', 'préparée', 'préparer']),
    H('a6-ani-110', 1, T, 'Les cigognes ont', 'parcourir', 'parcouru', 'des milliers de kilomètres pour rejoindre l\'Afrique.', 'Ont parcouru quoi ? « Des milliers de kilomètres », après le verbe : avec « avoir », pas d\'accord, parcouru.', ['parcourus', 'parcourues', 'parcourir']),

    // Palier 2 : saisie, toujours sans accord
    H('a6-ani-201', 2, T, 'Tout l\'été, les abeilles ont', 'fabriquer', 'fabriqué', 'du miel doré.', 'Avec « avoir », on cherche « quoi ? » : « du miel », placé après. Pas d\'accord avec « les abeilles » : fabriqué.'),
    H('a6-ani-202', 2, T, 'La chatte de Lina a longtemps', 'dormir', 'dormi', 'au soleil ce matin.', 'Même avec « longtemps » entre « a » et le participe, pas d\'accord avec le sujet « la chatte » : dormi.'),
    H('a6-ani-203', 2, T, 'Des biologistes ont', 'découvrir', 'découvert', 'une nouvelle espèce de grenouille.', 'Ont découvert quoi ? « Une nouvelle espèce », placée après « avoir » : le participe ne s\'accorde pas, découvert.'),
    H('a6-ani-204', 2, T, 'Au petit matin, les chevreuils ont souvent', 'courir', 'couru', 'dans cette clairière.', 'Avec « avoir », le participe ne s\'accorde pas avec le sujet « les chevreuils », même séparé par « souvent » : couru.'),
    H('a6-ani-205', 2, T, 'La soigneuse a', 'donner', 'donné', 'un biberon au petit girafon.', 'A donné quoi ? « Un biberon », après le verbe. Avec « avoir », pas d\'accord avec « la soigneuse » : donné.'),
    H('a6-ani-206', 2, T, 'Les écoliers ont', 'peindre', 'peint', 'des nichoirs pour les mésanges du jardin.', 'Ont peint quoi ? « Des nichoirs », placés après « avoir » : le participe de « peindre » reste « peint ».'),
    H('a6-ani-207', 2, T, 'Dans Winnie l\'ourson, le vieux Hibou a', 'ouvrir', 'ouvert', 'ses grands yeux ronds.', 'A ouvert quoi ? « Ses grands yeux », placés après le verbe : avec « avoir », pas d\'accord, ouvert.'),
    H('a6-ani-208', 2, T, 'Pendant le safari, mes parents ont', 'prendre', 'pris', 'beaucoup de photos des zèbres.', 'Ont pris quoi ? « Beaucoup de photos », après « avoir » : le participe de « prendre » reste « pris ».'),
    H('a6-ani-209', 2, T, 'Les flamants ont', 'choisir', 'choisi', 'un lac salé pour bâtir leurs nids de boue.', 'Ont choisi quoi ? « Un lac salé », placé après le verbe : avec « avoir », le participe reste « choisi ».'),
    H('a6-ani-210', 2, T, 'Le perroquet de Hugo a', 'apprendre', 'appris', 'trois nouveaux mots cette semaine.', 'A appris quoi ? « Trois nouveaux mots », après « avoir » : pas d\'accord, le participe reste « appris ».'),

    // Palier 3 : la réponse à « quoi ? » est placée avant (que, la, l', les) : accord
    H('a6-ani-301', 3, T, 'Les noisettes que l\'écureuil a', 'cacher', 'cachées', 'dorment sous la mousse.', 'A caché quoi ? « Que », qui remplace « les noisettes », placé avant « avoir » : féminin pluriel, cachées.'),
    H('a6-ani-302', 3, T, 'La chenille verte ? Je l\'ai', 'trouver', 'trouvée', 'sur une feuille de chou.', '« L\' » remplace « la chenille », placée avant « avoir » : le participe s\'accorde au féminin singulier, trouvée.'),
    H('a6-ani-303', 3, T, 'Les œufs que la cane a', 'couver', 'couvés', 'vont bientôt éclore.', 'La cane a couvé quoi ? « Que », c\'est-à-dire « les œufs », placé avant : masculin pluriel, couvés.'),
    H('a6-ani-304', 3, T, 'Ces brebis, le berger les a', 'tondre', 'tondues', 'au début de l\'été.', '« Les » remplace « ces brebis », placé avant « avoir » : le participe s\'accorde au féminin pluriel, tondues.'),
    H('a6-ani-305', 3, T, 'La ruche que l\'apiculteur a', 'installer', 'installée', 'dans le verger est pleine de miel.', 'A installé quoi ? « Que », mis pour « la ruche », placé avant : féminin singulier, installée.'),
    H('a6-ani-306', 3, T, 'Les graines que nous avons', 'mettre', 'mises', 'dans la mangeoire attirent les pinsons.', '« Que » remplace « les graines », placé avant « avoir » : féminin pluriel. Le participe de « mettre » devient « mises ».'),
    H('a6-ani-307', 3, T, 'Le nid que les hirondelles ont', 'construire', 'construit', 'sous le toit est fait de boue.', '« Que » remplace « le nid », masculin singulier, et non « les hirondelles » : le participe reste « construit ».'),
    H('a6-ani-308', 3, T, 'Les girafes ? Les enfants les ont', 'admirer', 'admirées', 'pendant toute la visite.', '« Les » remplace « les girafes », placé avant « avoir » : féminin pluriel, donc admirées.'),
    H('a6-ani-309', 3, T, 'La plume de geai que tu as', 'ramasser', 'ramassée', 'brille d\'un bleu magnifique.', 'Tu as ramassé quoi ? « Que », mis pour « la plume », placé avant : féminin singulier, ramassée.'),
    H('a6-ani-310', 3, T, 'Les lapins que la fermière a', 'nourrir', 'nourris', 'dorment dans la paille.', '« Que » remplace « les lapins », masculin pluriel, placés avant « avoir » : le participe prend un s, nourris.'),

    // Palier 4 : pièges (sujet d'un autre genre, nom intrus, participes irréguliers)
    H('a6-ani-401', 4, T, 'Les traces de pattes que Malo a', 'repérer', 'repérées', 'mènent jusqu\'au terrier du blaireau.', 'Malo a repéré quoi ? Les traces : « que » les remplace et vient avant. On accorde au féminin pluriel, repérées.'),
    H('a6-ani-402', 4, T, 'Les vaches, c\'est Paul qui les a', 'traire', 'traites', 'ce matin.', '« Les » remplace « les vaches », placé avant « avoir » : on accorde avec elles, pas avec Paul. Féminin pluriel, traites.'),
    H('a6-ani-403', 4, T, 'La petite chèvre que mes sœurs ont', 'soigner', 'soignée', 'gambade de nouveau dans le pré.', '« Que » remplace « la petite chèvre », féminin singulier : on n\'accorde pas avec le sujet « mes sœurs ». Donc soignée.'),
    H('a6-ani-404', 4, T, 'Les vers de terre, la taupe les a', 'trouver', 'trouvés', 'en creusant ses galeries.', '« Les » remplace « les vers de terre », masculin pluriel, placés avant : on n\'accorde pas avec « la taupe ». Trouvés.'),
    H('a6-ani-405', 4, T, 'Des noisettes, l\'écureuil en a', 'cacher', 'caché', 'des dizaines sous la mousse.', 'Il a caché quoi ? « des dizaines », placées après le verbe : pas d\'accord. Le pronom « en », placé avant, ne change rien : le participe reste « caché ».'),
    H('a6-ani-406', 4, T, 'Ce terrier, les lapins l\'ont', 'creuser', 'creusé', 'sous la haie.', '« L\' » remplace « ce terrier », masculin singulier, et non « les lapins » : le participe reste « creusé ».'),
    H('a6-ani-407', 4, T, 'Quels oiseaux as-tu', 'voir', 'vus', 'ce matin près de l\'étang ?', 'Tu as vu quoi ? « Quels oiseaux », placés avant le verbe dans la question : masculin pluriel, donc vus.'),
    H('a6-ani-408', 4, T, 'La chouette effraie que Léo a', 'photographier', 'photographiée', 'hier vit dans la grange.', 'Léo a photographié quoi ? « Que », mis pour « la chouette effraie », placé avant : féminin singulier, photographiée.'),
    H('a6-ani-409', 4, T, 'Les longs mois que la marmotte a', 'dormir', 'dormi', 'dans son terrier sont enfin terminés.', 'Piège : ici, « que » répond à « combien de temps ? », pas à « quoi ? ». « Dormir » n\'a pas de COD : pas d\'accord, dormi.'),
    H('a6-ani-410', 4, T, 'Les petites mésanges, nous les avons', 'apercevoir', 'aperçues', 'autour du nichoir.', '« Les » remplace « les petites mésanges », placé avant « avoir » : féminin pluriel. Le participe s\'écrit « aperçues ».'),
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples et couleurs qui viennent d'un nom
    K('a7-ani-101', 1, T, 'Les rainettes sont', 'vert', 'vertes', 'comme les feuilles où elles se cachent.', '« Vert » est une couleur simple : elle s\'accorde avec « les rainettes », féminin pluriel, et devient « vertes ».', ['vert', 'verts', 'verte']),
    K('a7-ani-102', 1, T, 'Les canaris de mon voisin sont', 'jaune', 'jaunes', 'comme le soleil.', '« Jaune » est une couleur simple : elle s\'accorde avec « les canaris », au pluriel, et prend un s.', ['jaune', 'jaunent', 'jaunis']),
    K('a7-ani-103', 1, T, 'Le corbeau a des plumes', 'noir', 'noires', 'et brillantes.', '« Noir » est une couleur simple : elle s\'accorde avec « des plumes », féminin pluriel, et devient « noires ».', ['noir', 'noirs', 'noire']),
    K('a7-ani-104', 1, T, 'Les carpes koï du bassin sont', 'orange', 'orange', 'et blanches.', '« Orange » est le nom d\'un fruit devenu couleur : il ne s\'accorde pas, même avec « les carpes ».', ['oranges', 'orangent', 'orangé']),
    K('a7-ani-105', 1, T, 'Le chiot de Lina a de grands yeux', 'marron', 'marron', 'très doux.', '« Marron » vient du nom d\'un fruit, la châtaigne : cette couleur reste invariable, des yeux marron.', ['marrons', 'marronne', 'marronnes']),
    K('a7-ani-106', 1, T, 'Les éléphanteaux ont des oreilles', 'gris', 'grises', 'immenses.', '« Gris » est une couleur simple : elle s\'accorde avec « des oreilles », féminin pluriel, et devient « grises ».', ['gris', 'grise', 'grisent']),
    K('a7-ani-107', 1, T, 'Les cygnes du lac sont', 'blanc', 'blancs', 'comme la neige.', '« Blanc » est une couleur simple : elle s\'accorde avec « les cygnes », masculin pluriel, et prend un s.', ['blanc', 'blanche', 'blanches']),
    K('a7-ani-108', 1, T, 'Les flamants ont des plumes', 'rose', 'roses', 'grâce aux petites crevettes qu\'ils mangent.', '« Rose » vient d\'une fleur, mais fait partie des couleurs qui s\'accordent : des plumes roses.', ['rose', 'rosent', 'rosé']),
    K('a7-ani-109', 1, T, 'Le perroquet a de longues plumes', 'rouge', 'rouges', 'sur la queue.', '« Rouge » est une couleur simple : elle s\'accorde avec « de longues plumes », au pluriel, et prend un s.', ['rouge', 'rougent', 'rougis']),
    K('a7-ani-110', 1, T, 'Quand ils ouvrent les paupières, les chatons ont les yeux', 'bleu', 'bleus', 'et voient encore mal.', '« Bleu » est une couleur simple : elle s\'accorde avec « les yeux », masculin pluriel, et prend un s.', ['bleu', 'bleue', 'bleues']),

    // Palier 2 : saisie, couleurs simples et couleurs venant d'un nom
    K('a7-ani-201', 2, T, 'Le geai a de petites plumes', 'bleu', 'bleues', 'sur les ailes.', 'La couleur simple « bleu » s\'accorde avec « de petites plumes », féminin pluriel : on écrit « bleues ».'),
    K('a7-ani-202', 2, T, 'Les vaches de cette ferme portent des colliers', 'marron', 'marron', 'en cuir.', '« Marron » est le nom d\'un fruit devenu couleur : il reste invariable, même avec « des colliers ».'),
    K('a7-ani-203', 2, T, 'Les gorilles ont des poils', 'noir', 'noirs', 'et une peau sombre.', 'La couleur simple « noir » s\'accorde avec « des poils », masculin pluriel : elle prend un s, noirs.'),
    K('a7-ani-204', 2, T, 'Les toucans ont d\'énormes becs', 'orange', 'orange', 'et jaunes.', '« Orange » vient du nom d\'un fruit : invariable. Mais « jaunes », couleur simple, s\'accorde avec « becs ».'),
    K('a7-ani-205', 2, T, 'Au soleil, le scarabée a des reflets', 'violet', 'violets', 'sur le dos.', 'La couleur simple « violet » s\'accorde avec « des reflets », masculin pluriel : elle prend un s, violets.'),
    K('a7-ani-206', 2, T, 'Les chouettes hulottes ont des plumes', 'brun', 'brunes', 'tachetées de blanc.', 'La couleur simple « brun » s\'accorde avec « des plumes », féminin pluriel : on ajoute -es, brunes.'),
    K('a7-ani-207', 2, T, 'Les crevettes de l\'aquarium sont', 'rose', 'roses', 'et transparentes.', '« Rose » fait partie des couleurs qui s\'accordent : avec « les crevettes », au pluriel, elle prend un s.'),
    K('a7-ani-208', 2, T, 'Les abeilles ont des rayures', 'noir', 'noires', 'et jaunes.', 'La couleur simple « noir » s\'accorde avec « des rayures », féminin pluriel : on écrit « noires ».'),
    K('a7-ani-209', 2, T, 'Le paon fait la roue avec ses plumes', 'turquoise', 'turquoise', 'et vertes.', '« Turquoise » est le nom d\'une pierre devenu couleur : il ne s\'accorde pas, même avec « ses plumes ».'),
    K('a7-ani-210', 2, T, 'Les soigneurs du parc portent des chemises', 'kaki', 'kaki', 'pour ne pas effrayer les animaux.', '« Kaki » vient d\'un mot de l\'Inde qui veut dire « couleur de poussière » : cette couleur reste invariable, même avec « des chemises ».'),

    // Palier 3 : couleurs venant d'un nom, et rose, mauve, pourpre, fauve, écarlate qui s'accordent
    K('a7-ani-301', 3, T, 'Les lionnes ont des pelages', 'fauve', 'fauves', 'qui se confondent avec les herbes sèches.', '« Fauve » fait partie des couleurs qui s\'accordent : avec « des pelages », masculin pluriel, il prend un s.'),
    K('a7-ani-302', 3, T, 'Les ibis rouges ont des plumes', 'écarlate', 'écarlates', 'très voyantes.', '« Écarlate » fait partie des couleurs qui s\'accordent : avec « des plumes », au pluriel, il prend un s.'),
    K('a7-ani-303', 3, T, 'Ces poussins ont des plumes', 'citron', 'citron', 'encore très fines.', '« Citron » est le nom d\'un fruit devenu couleur : il reste invariable, même avec « des plumes ».'),
    K('a7-ani-304', 3, T, 'Les fleurs de lavande que butinent les abeilles sont', 'mauve', 'mauves', 'et parfumées.', '« Mauve » fait partie des couleurs qui s\'accordent : avec « les fleurs », au pluriel, il prend un s.'),
    K('a7-ani-305', 3, T, 'Les jeunes labradors ont des poils', 'crème', 'crème', 'très doux.', '« Crème » est un nom devenu couleur : il reste invariable, même avec « des poils » au pluriel.'),
    K('a7-ani-306', 3, T, 'Les abeilles rapportent des pelotes de pollen', 'ocre', 'ocre', 'à la ruche.', '« Ocre » est le nom d\'une terre devenu couleur : il ne s\'accorde pas, même avec « des pelotes ».'),
    K('a7-ani-307', 3, T, 'Le colibri a des plumes', 'émeraude', 'émeraude', 'qui brillent au soleil.', '« Émeraude » est le nom d\'une pierre précieuse devenu couleur : il reste invariable, des plumes émeraude.'),
    K('a7-ani-308', 3, T, 'Dans la lande, les abeilles butinent des bruyères', 'pourpre', 'pourpres', 'à la fin de l\'été.', '« Pourpre » fait partie des couleurs qui s\'accordent : avec « des bruyères », au pluriel, il prend un s.'),
    K('a7-ani-309', 3, T, 'Les saumons ont des écailles', 'argent', 'argent', 'qui scintillent dans la rivière.', '« Argent » est le nom d\'un métal devenu couleur : il ne s\'accorde pas, même avec « des écailles ».'),
    K('a7-ani-310', 3, T, 'Le faisan doré a des plumes', 'or', 'or', 'sur la tête et le dos.', '« Or » est le nom d\'un métal devenu couleur : il reste invariable, même avec « des plumes ».'),

    // Palier 4 : couleurs composées et pièges
    K('a7-ani-401', 4, T, 'Les martins-pêcheurs ont des plumes', 'bleu vif', 'bleu vif', 'sur le dos.', '« Bleu vif » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « des plumes ».'),
    K('a7-ani-402', 4, T, 'Les libellules ont des ailes aux reflets', 'bleu-vert', 'bleu-vert', 'qui scintillent au-dessus de l\'étang.', '« Bleu-vert » associe deux couleurs en un mot composé : il reste invariable, même avec « des reflets ».'),
    K('a7-ani-403', 4, T, 'Les huskys ont souvent des yeux', 'bleu clair', 'bleu clair', 'très perçants.', '« Bleu clair » est une couleur faite de deux mots : elle reste invariable, même avec « des yeux ».'),
    K('a7-ani-404', 4, T, 'Les aras ont des ailes', 'rouge vif', 'rouge vif', 'bordées de bleu.', '« Rouge vif » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des ailes ».'),
    K('a7-ani-405', 4, T, 'Les tourterelles ont des plumes', 'gris perle', 'gris perle', 'très douces.', '« Gris perle » est une couleur faite de deux mots : aucun accord, même avec « des plumes ».'),
    K('a7-ani-406', 4, T, 'Les pies ont des plumes', 'noir', 'noires', 'et blanches.', 'Deux couleurs simples reliées par « et » : chacune s\'accorde avec « des plumes », féminin pluriel. Donc noires.'),
    K('a7-ani-407', 4, T, 'La cigogne blanche a le bec et les pattes', 'rouge', 'rouges', 'bien visibles dans le pré.', '« Rouge » qualifie à la fois « le bec » et « les pattes » : couleur simple, il s\'accorde au pluriel, rouges.'),
    K('a7-ani-408', 4, T, 'En été, les feuilles de chêne que mangent les chenilles sont', 'vert foncé', 'vert foncé', '.', '« Vert foncé » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « les feuilles ».'),
    K('a7-ani-409', 4, T, 'Les cochons de la ferme ont des oreilles', 'rose', 'roses', 'et pointues.', 'Piège : « rose » vient d\'une fleur, mais s\'accorde quand même. Avec « des oreilles », il prend un s.'),
    K('a7-ani-410', 4, T, 'Au coucher du soleil, le pelage des renards prend des reflets', 'orangé', 'orangés', 'magnifiques.', 'Piège : « orangé » n\'est pas le nom du fruit, c\'est un adjectif dérivé. Il s\'accorde : des reflets orangés.'),
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt, cent et mille
    N('a8-ani-101', 1, T, 'Le berger compte', '80', 'quatre-vingts', 'brebis dans son troupeau.', '« Vingt » est multiplié par quatre et finit le nombre : il prend un s. On écrit « quatre-vingts ».', ['quatre-vingt', 'quatre vingt', 'quatres-vingts']),
    N('a8-ani-102', 1, T, 'Cette année, le refuge a accueilli', '200', 'deux cents', 'chats.', '« Cent » est multiplié par deux et finit le nombre : il prend un s. On écrit « deux cents ».', ['deux cent', 'deux-cent', 'deux cens']),
    N('a8-ani-103', 1, T, 'Une grande ruche peut abriter', '50 000', 'cinquante mille', 'abeilles en été.', '« Mille » ne prend jamais de s, même multiplié : on écrit « cinquante mille ».', ['cinquante milles', 'cinquante mil', 'cinquantes milles']),
    N('a8-ani-104', 1, T, 'Le parc animalier présente', '82', 'quatre-vingt-deux', 'espèces d\'oiseaux.', '« Vingt » est suivi de « deux » : il ne finit pas le nombre, donc pas de s. On écrit « quatre-vingt-deux ».', ['quatre-vingts-deux', 'quatre-vingt deux', 'quatres-vingt-deux']),
    N('a8-ani-105', 1, T, 'La ferme de mon oncle compte', '300', 'trois cents', 'poules qui picorent dehors.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.', ['trois cent', 'trois-cent', 'troi cents']),
    N('a8-ani-106', 1, T, 'Dimanche, le zoo a reçu plus de', '1000', 'mille', 'visiteurs venus voir les pandas.', '« Mille » s\'écrit sans s et sans « un » devant : on dit simplement « mille visiteurs ».', ['milles', 'mil', 'un mille']),
    N('a8-ani-107', 1, T, 'Ce mois-ci, le vétérinaire a vacciné', '120', 'cent vingt', 'chiens.', '« Cent » n\'est pas multiplié, et « vingt » non plus : aucun des deux ne prend de s, cent vingt.', ['cents vingt', 'cent vingts', 'cent-vingts']),
    N('a8-ani-108', 1, T, 'Notre école a installé', '20', 'vingt', 'nichoirs dans le parc.', '« Vingt » seul n\'est multiplié par rien : il ne prend pas de s. On écrit « vingt nichoirs ».', ['vingts', 'vint', 'vingtes']),
    N('a8-ani-109', 1, T, 'Cette année, le centre de soins a relâché', '400', 'quatre cents', 'hérissons guéris.', '« Cent » est multiplié par quatre et termine le nombre : il prend un s, quatre cents.', ['quatre cent', 'quatre-cent', 'quatres cents']),
    N('a8-ani-110', 1, T, 'La vieille tortue géante du zoo pèse', '250', 'deux cent cinquante', 'kilos.', '« Cent » est suivi de « cinquante » : il ne termine pas le nombre et ne prend pas de s, deux cent cinquante.', ['deux cents cinquante', 'deux cent cinquantes', 'deux-cents-cinquante']),

    // Palier 2 : saisie
    N('a8-ani-201', 2, T, 'Le guépard peut dépasser', '90', 'quatre-vingt-dix', 'kilomètres à l\'heure.', '« Vingt » est suivi de « dix » : il ne finit pas le nombre, donc pas de s. On écrit « quatre-vingt-dix ».'),
    N('a8-ani-202', 2, T, 'Un éléphant peut boire', '100', 'cent', 'litres d\'eau en une journée.', '« Cent » seul n\'est multiplié par rien : il ne prend pas de s, et on n\'écrit pas « un » devant.'),
    N('a8-ani-203', 2, T, 'La ferme pédagogique accueille', '80', 'quatre-vingts', 'enfants chaque semaine.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.'),
    N('a8-ani-204', 2, T, 'Le soigneur prépare', '500', 'cinq cents', 'grammes de fruits pour le petit singe.', '« Cent » est multiplié par cinq et termine le nombre : il prend un s, cinq cents.'),
    N('a8-ani-205', 2, T, 'L\'apicultrice s\'occupe de', '21', 'vingt et un', 'ruches dans son verger.', 'Avec « et », l\'écriture traditionnelle ne met pas de traits d\'union, et « vingt » reste sans s : vingt et un. Depuis 1990, on peut aussi écrire vingt-et-un.'),
    N('a8-ani-206', 2, T, 'Le troupeau de rennes compte', '95', 'quatre-vingt-quinze', 'bêtes au pelage épais.', '« Vingt » est suivi de « quinze » : il ne termine pas le nombre, donc pas de s, quatre-vingt-quinze.'),
    N('a8-ani-207', 2, T, 'Cette réserve abrite', '1200', 'mille deux cents', 'flamants roses.', '« Mille » ne change jamais. « Cent », multiplié par deux, termine le nombre : il prend un s.', { variants: ['douze cents', 'douze-cents'] }),
    N('a8-ani-208', 2, T, 'La ferme pédagogique de notre village héberge', '180', 'cent quatre-vingts', 'animaux.', '« Cent » seul n\'est pas multiplié : pas de s. « Vingt », multiplié par quatre, termine le nombre : quatre-vingts.'),
    N('a8-ani-209', 2, T, 'Le parc compte', '600', 'six cents', 'arbres où nichent les oiseaux.', '« Cent » est multiplié par six et termine le nombre : il prend un s, six cents.'),
    N('a8-ani-210', 2, T, 'La colonie de notre vivarium compte environ', '2000', 'deux mille', 'fourmis.', '« Mille » ne prend jamais de s, même multiplié par deux : on écrit « deux mille ».'),

    // Palier 3 : vingt et cent suivis d'un autre nombre, mille au milieu
    N('a8-ani-301', 3, T, 'Cette année, le refuge a trouvé une famille pour', '83', 'quatre-vingt-trois', 'chiens.', '« Vingt » est suivi de « trois » : il ne termine pas le nombre, donc pas de s, quatre-vingt-trois.'),
    N('a8-ani-302', 3, T, 'La grande bergerie abrite', '205', 'deux cent cinq', 'moutons.', '« Cent » est suivi de « cinq » : il ne termine pas le nombre, donc il reste sans s, deux cent cinq.'),
    N('a8-ani-303', 3, T, 'Cette semaine, les vaches de la ferme ont donné', '6500', 'six mille cinq cents', 'litres de lait.', '« Mille » ne prend jamais de s. « Cent », multiplié par cinq, termine le nombre : il prend un s, cinq cents.'),
    N('a8-ani-304', 3, T, 'Chaque jour, le zoo nourrit', '480', 'quatre cent quatre-vingts', 'animaux.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt », multiplié par quatre, finit le nombre : il prend un s.'),
    N('a8-ani-305', 3, T, 'Ce mois-ci, la vétérinaire a fait', '92', 'quatre-vingt-douze', 'visites dans les fermes.', '« Vingt » est suivi de « douze » : il ne termine pas le nombre, donc pas de s, quatre-vingt-douze.'),
    N('a8-ani-306', 3, T, 'Cette année, le centre a soigné', '1300', 'mille trois cents', 'oiseaux sauvages.', '« Mille » reste invariable. « Cent », multiplié par trois, termine le nombre : il prend un s.'),
    N('a8-ani-307', 3, T, 'En une heure, le petit escargot a avancé de', '160', 'cent soixante', 'centimètres.', '« Cent » n\'est pas multiplié et il est suivi de « soixante » : il reste sans s, cent soixante.'),
    N('a8-ani-308', 3, T, 'Dans cette garenne vivent', '71', 'soixante et onze', 'lapins.', 'Avec « et », l\'écriture traditionnelle ne met pas de traits d\'union : « soixante et onze », en trois mots. Depuis 1990, on peut aussi écrire soixante-et-onze.'),
    N('a8-ani-309', 3, T, 'Pendant la migration, nous avons observé', '240', 'deux cent quarante', 'grues cendrées.', '« Cent » est suivi de « quarante » : il ne termine pas le nombre et reste sans s, deux cent quarante.'),
    N('a8-ani-310', 3, T, 'La réserve de la savane compte', '880', 'huit cent quatre-vingts', 'zèbres.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt », multiplié et en fin de nombre, prend un s.'),

    // Palier 4 : grands nombres et pièges
    N('a8-ani-401', 4, T, 'Les gardes forestiers ont recensé', '2080', 'deux mille quatre-vingts', 'chevreuils dans la forêt.', '« Mille » ne change jamais. « Vingt », multiplié par quatre, termine le nombre : il prend un s.'),
    N('a8-ani-402', 4, T, 'Cet hiver,', '7200', 'sept mille deux cents', 'canards ont fait halte sur le lac.', '« Mille » reste invariable. « Cent », multiplié par deux, termine le nombre : on écrit « deux cents ».'),
    N('a8-ani-403', 4, T, 'Ce printemps, l\'élevage a vu éclore', '381', 'trois cent quatre-vingt-un', 'poussins.', 'Après « quatre-vingt », on n\'écrit pas « et » : quatre-vingt-un. « Cent » et « vingt » ne finissent pas le nombre.'),
    N('a8-ani-404', 4, T, 'Chaque matin,', '5600', 'cinq mille six cents', 'abeilles sortent de cette ruche.', '« Mille » ne prend jamais de s. « Cent », multiplié par six, termine le nombre : il prend un s.'),
    N('a8-ani-405', 4, T, 'Certaines années, sur un étang de Camargue, plus de', '20 000', 'vingt mille', 'flamants roses viennent nicher.', 'Piège : « vingt » n\'est multiplié par rien, et « mille » ne change jamais. On écrit « vingt mille », sans s.'),
    N('a8-ani-406', 4, T, 'Cette grande grotte abrite environ', '80 000', 'quatre-vingt mille', 'chauves-souris.', 'Piège : « vingt » est suivi de « mille », il ne termine donc pas le nombre. Pas de s : quatre-vingt mille.'),
    N('a8-ani-407', 4, T, 'Lors de la grande migration du Serengeti, près de', '2 000 000', 'deux millions', 'd\'animaux traversent la savane.', 'Piège : « million » est un nom, comme « millier », et non un adjectif numéral : il prend un s, deux millions.'),
    N('a8-ani-408', 4, T, 'Le grand parc ornithologique compte', '1081', 'mille quatre-vingt-un', 'oiseaux.', 'Après « quatre-vingt », pas de « et » : quatre-vingt-un. « Vingt » est suivi de « un », donc il reste sans s.'),
    N('a8-ani-409', 4, T, 'Les bénévoles ont aidé', '4280', 'quatre mille deux cent quatre-vingts', 'crapauds à traverser la route.', '« Mille » ne change pas, « cent » est suivi d\'autres nombres : pas de s. « Quatre-vingts » finit le nombre : un s.'),
    N('a8-ani-410', 4, T, 'Chaque automne, plus de', '200 000', 'deux cent mille', 'grues cendrées traversent la France.', 'Piège : « cent » est suivi de « mille », il ne termine donc pas le nombre et reste sans s. « Mille » ne change pas.'),
  ]);
})();
