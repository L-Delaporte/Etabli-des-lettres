/** Thème mystere : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'mystere';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 : QCM, pluriels réguliers, -eau, -eu, -al, et deux singuliers
    P('a1-mys-101', 1, T, 'Les', 'indice', 'indices', 'brillent sous la loupe de Sherlock Holmes.', 'Après « les », le nom est au pluriel : on ajoute un s, des indices.', ['indice', 'indicent', 'indicex']),
    P('a1-mys-102', 1, T, 'Le détective range ses', 'loupe', 'loupes', 'dans un tiroir secret.', 'Le petit mot « ses » annonce plusieurs loupes : le nom prend un s.', ['loupe', 'loupent', 'loupex']),
    P('a1-mys-103', 1, T, 'Sur le bureau, il y a deux', 'carte', 'cartes', 'anciennes avec des croix rouges.', 'Après « deux », il y a plusieurs cartes : le nom prend un s au pluriel.', ['carte', 'cartent', 'cartex']),
    P('a1-mys-104', 1, T, 'Mia découvre trois', 'anneau', 'anneaux', 'dans le coffre du grenier.', 'Après « trois », le nom est au pluriel ; les noms en -eau prennent un x : des anneaux.', ['anneaus', 'anneau', 'anneauxs']),
    P('a1-mys-105', 1, T, 'Le club des détectives adore les', 'jeu', 'jeux', 'de piste.', 'Après « les », le nom est au pluriel ; les noms en -eu prennent un x : des jeux.', ['jeus', 'jeu', 'jeuxs']),
    P('a1-mys-106', 1, T, 'L\'inspectrice lit les', 'journal', 'journaux', 'pour trouver un indice.', 'Après « les », le nom est au pluriel ; « journal » finit par -al, il devient « journaux ».', ['journals', 'journal', 'journauxs']),
    P('a1-mys-107', 1, T, 'Ces', 'tableau', 'tableaux', 'cachent peut-être un passage secret.', 'Après « ces », le nom est au pluriel ; les noms en -eau prennent un x : des tableaux.', ['tableaus', 'tableau', 'tableauxs']),
    P('a1-mys-108', 1, T, 'Chaque', 'énigme', 'énigme', 'cache une petite surprise.', 'Après « chaque », le nom reste au singulier : on parle d\'une énigme à la fois, donc pas de s.', ['énigmes', 'énigmex', 'énigment']),
    P('a1-mys-109', 1, T, 'Un', 'détective', 'détective', 'observe la serrure avec attention.', 'Le petit mot « un » annonce un seul détective : le nom reste au singulier, sans s.', ['détectives', 'détectivex', 'détectivent']),
    P('a1-mys-110', 1, T, 'Mes', 'ami', 'amis', 'et moi formons une équipe d\'enquêteurs.', 'Le petit mot « mes » annonce plusieurs amis : le nom prend un s au pluriel.', ['ami', 'amix', 'amient']),

    // Palier 2 : saisie, s régulier, -eau, -eu, -au, et les exceptions pneus, landaus
    P('a1-mys-201', 2, T, 'Les enquêteurs suivent des', 'empreinte', 'empreintes', 'dans la neige fraîche.', 'Après « des », le nom est au pluriel : on ajoute un s, des empreintes.'),
    P('a1-mys-202', 2, T, 'Le détective note ses', 'idée', 'idées', 'dans un petit carnet noir.', 'Le petit mot « ses » annonce plusieurs idées : le nom prend un s.'),
    P('a1-mys-203', 2, T, 'Les', 'bateau', 'bateaux', 'du port cachent-ils un trésor ?', 'Après « les », le nom est au pluriel ; les noms en -eau prennent un x : des bateaux.'),
    P('a1-mys-204', 2, T, 'L\'oncle Paul confie une énigme à ses deux', 'neveu', 'neveux', 'curieux.', 'Après « ses deux », le nom est au pluriel ; les noms en -eu prennent un x : des neveux.'),
    P('a1-mys-205', 2, T, 'Dans le jardin, Lila trouve des', 'noyau', 'noyaux', 'de cerise rangés en forme de flèche.', 'Après « des », le nom est au pluriel ; les noms en -au prennent un x : des noyaux.'),
    P('a1-mys-206', 2, T, 'Le vélo mystérieux a deux', 'pneu', 'pneus', 'neufs et brillants.', 'Après « deux », le nom est au pluriel ; « pneu » est une exception en -eu : il prend un s, pas un x.'),
    P('a1-mys-207', 2, T, 'Dans le grenier, Noé découvre deux vieux', 'landau', 'landaus', 'remplis de jouets oubliés.', 'Après « deux », le nom est au pluriel ; « landau » est une exception en -au : il prend un s.'),
    P('a1-mys-208', 2, T, 'Les', 'chapeau', 'chapeaux', 'des détectives pendent près de la porte.', 'Après « les », le nom est au pluriel ; les noms en -eau prennent un x : des chapeaux.'),
    P('a1-mys-209', 2, T, 'Sur le coussin, la loupe révèle des', 'cheveu', 'cheveux', 'roux : le chat a dormi là !', 'Après « des », le nom est au pluriel ; les noms en -eu prennent un x : des cheveux.'),
    P('a1-mys-210', 2, T, 'La nuit, les', 'feu', 'feux', 'du phare envoient un message codé.', 'Après « les », le nom est au pluriel ; les noms en -eu prennent un x : des feux.'),

    // Palier 3 : saisie, -al, -ail, -ou, et les noms en s, x ou z
    P('a1-mys-301', 3, T, 'Le détective compare les', 'signal', 'signaux', 'lumineux envoyés depuis la tour.', 'Après « les », le nom est au pluriel ; « signal » finit par -al, il devient « signaux ».'),
    P('a1-mys-302', 3, T, 'Chaque été, la ville organise deux', 'festival', 'festivals', 'de jeux d\'énigmes.', 'Après « deux », le nom est au pluriel ; « festival » est une exception en -al : il prend simplement un s.'),
    P('a1-mys-303', 3, T, 'Les', 'vitrail', 'vitraux', 'de la chapelle cachent un message secret.', 'Après « les », le nom est au pluriel ; « vitrail » fait partie des noms en -ail qui deviennent -aux : des vitraux.'),
    P('a1-mys-304', 3, T, 'Avec sa loupe, Inès examine les', 'détail', 'détails', 'de la photo.', 'Après « les », le nom est au pluriel ; « détail » garde son -ail et prend un s : des détails.'),
    P('a1-mys-305', 3, T, 'Mamie retrouve ses', 'bijou', 'bijoux', 'dans la boîte à biscuits !', 'Après « ses », le nom est au pluriel ; « bijou » est l\'un des sept noms en -ou qui prennent un x.'),
    P('a1-mys-306', 3, T, 'Une flèche de dix', 'caillou', 'cailloux', 'blancs indique l\'entrée de la grotte.', 'Après « dix », le nom est au pluriel ; « caillou » est l\'un des sept noms en -ou qui prennent un x.'),
    P('a1-mys-307', 3, T, 'Le mur du château est percé de petits', 'trou', 'trous', 'qui servent de cachettes.', 'L\'adjectif « petits » est au pluriel, donc le nom aussi ; « trou » n\'est pas dans la liste des sept : il prend un s.'),
    P('a1-mys-308', 3, T, 'Deux', 'souris', 'souris', 'grignotent le coin de la vieille carte.', 'Après « deux », le nom est au pluriel, mais « souris » finit déjà par un s : il ne change pas.'),
    P('a1-mys-309', 3, T, 'Les meilleurs enquêteurs reçoivent trois', 'prix', 'prix', 'à la fin du jeu.', 'Après « trois », le nom est au pluriel, mais « prix » finit déjà par un x : il reste pareil.'),
    P('a1-mys-310', 3, T, 'Pendant les', 'travail', 'travaux', 'du musée, les ouvriers découvrent un passage secret.', 'Après « les », le nom est au pluriel ; « travail » fait partie des noms en -ail qui deviennent -aux.'),

    // Palier 4 : saisie, pièges (nombres, petit mot éloigné, œil, chaque, aucun)
    P('a1-mys-401', 4, T, 'Le vieux coffre du pirate est fermé par vingt et une', 'serrure', 'serrures', 'minuscules.', '« Vingt et une » se termine par « une », mais c\'est le nombre 21 : le nom est au pluriel, serrures.'),
    P('a1-mys-402', 4, T, 'Quelques', 'piste', 'pistes', 'mènent à la vieille bibliothèque.', 'Le petit mot « quelques » annonce plusieurs pistes : le nom prend un s, et le verbe « mènent » le confirme.'),
    P('a1-mys-403', 4, T, 'Ces très anciens', 'manuscrit', 'manuscrits', 'contiennent des cartes du royaume.', 'Le petit mot « ces » est un peu loin, mais il commande : le nom est au pluriel et prend un s.'),
    P('a1-mys-404', 4, T, 'Garde les', 'œil', 'yeux', 'bien ouverts : un indice se cache ici !', 'Après « les », le nom est au pluriel ; « œil » change complètement au pluriel : il devient « yeux ».'),
    P('a1-mys-405', 4, T, 'Chaque', 'enquêteur', 'enquêteur', 'garde ses notes dans un carnet.', 'Après « chaque », le nom reste au singulier, même si le groupe est grand : pas de s.'),
    P('a1-mys-406', 4, T, 'Aucun', 'passage', 'passage', 'secret n\'est dessiné sur ce plan.', 'Après « aucun », le nom reste au singulier : il n\'y en a pas un seul, donc pas de s.'),
    P('a1-mys-407', 4, T, 'Autrefois, le château donnait de grands', 'bal', 'bals', 'masqués où l\'on cachait des énigmes.', 'Après « de grands », le nom est au pluriel ; « bal » est une exception en -al : il prend simplement un s, des bals.'),
    P('a1-mys-408', 4, T, 'Les plus curieux', 'objet', 'objets', 'du grenier ont chacun une histoire.', 'Le petit mot « les » est séparé du nom par « plus curieux », mais il commande : on écrit « objets ».'),
    P('a1-mys-409', 4, T, 'Sur la carte, les deux longs', 'canal', 'canaux', 'mènent à l\'île du trésor.', 'Après « les deux », le nom est au pluriel ; « canal » finit par -al, il devient « canaux ».'),
    P('a1-mys-410', 4, T, 'Le détective et son assistante ont chacun un', 'carnet', 'carnet', 'rempli de croquis.', 'Il y a deux personnes, mais « chacun un » annonce un seul carnet par personne : le nom reste au singulier.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 : QCM, les 4 formes de l'adjectif
    A('a2-mys-101', 1, T, 'Le détective tient une', 'petit', 'petite', 'loupe ronde.', 'L\'adjectif parle de « une loupe » (féminin singulier) : on ajoute un e.', ['petit', 'petits', 'petites']),
    A('a2-mys-102', 1, T, 'Lucas trouve une clé', 'doré', 'dorée', 'sous le tapis.', 'L\'adjectif parle de « une clé » (féminin singulier) : on ajoute un e, dorée.', ['doré', 'dorés', 'dorées']),
    A('a2-mys-103', 1, T, 'Emma suit des traces', 'noir', 'noires', 'jusqu\'au jardin.', 'L\'adjectif parle de « des traces » (féminin pluriel) : on ajoute e et s, noires.', ['noir', 'noire', 'noirs']),
    A('a2-mys-104', 1, T, 'Le passage', 'secret', 'secret', 'mène à la bibliothèque.', 'L\'adjectif parle de « le passage » (masculin singulier) : il ne prend aucune marque.', ['secrète', 'secrets', 'secrètes']),
    A('a2-mys-105', 1, T, 'Le grenier cache des objets', 'ancien', 'anciens', 'et poussiéreux.', 'L\'adjectif parle de « des objets » (masculin pluriel) : on ajoute seulement un s.', ['ancien', 'ancienne', 'anciennes']),
    A('a2-mys-106', 1, T, 'Inès déchiffre un message', 'court', 'court', 'écrit à l\'envers.', 'L\'adjectif parle de « un message » (masculin singulier) : il reste sans e et sans s.', ['courte', 'courts', 'courtes']),
    A('a2-mys-107', 1, T, 'La chasse au trésor commence par une épreuve', 'amusant', 'amusante', 'dans le parc.', 'L\'adjectif parle de « une épreuve » (féminin singulier) : on ajoute un e.', ['amusant', 'amusants', 'amusantes']),
    A('a2-mys-108', 1, T, 'Les loupes', 'rond', 'rondes', 'grossissent les détails.', 'L\'adjectif parle de « les loupes » (féminin pluriel) : on ajoute e et s, rondes.', ['rond', 'ronde', 'ronds']),
    A('a2-mys-109', 1, T, 'Le détective porte un chapeau', 'vert', 'vert', 'et une écharpe rouge.', 'L\'adjectif parle de « un chapeau » (masculin singulier) : il ne prend aucune marque.', ['verte', 'verts', 'vertes']),
    A('a2-mys-110', 1, T, 'Les indices', 'important', 'importants', 'sont notés dans le carnet.', 'L\'adjectif parle de « les indices » (masculin pluriel) : on ajoute un s.', ['important', 'importante', 'importantes']),

    // Palier 2 : saisie, féminin en +e, pluriel en +s
    A('a2-mys-201', 2, T, 'Zoé ouvre une boîte', 'bleu', 'bleue', 'cachée sous son lit.', 'L\'adjectif parle de « une boîte » (féminin singulier) : on ajoute un e, même s\'il ne s\'entend pas.'),
    A('a2-mys-202', 2, T, 'Les deux amies forment une équipe', 'parfait', 'parfaite', 'pour résoudre l\'énigme.', 'L\'adjectif parle de « une équipe » (féminin singulier), pas des amies : on ajoute un e.'),
    A('a2-mys-203', 2, T, 'Le détective observe des empreintes', 'gris', 'grises', 'sur le rebord de la fenêtre.', 'L\'adjectif parle de « des empreintes » (féminin pluriel) : on ajoute e et s, grises.'),
    A('a2-mys-204', 2, T, 'Mila entend des bruits', 'étrange', 'étranges', 'dans le grenier : c\'est le chat !', 'L\'adjectif parle de « des bruits » (masculin pluriel) : il finit déjà par e, on ajoute un s.'),
    A('a2-mys-205', 2, T, 'Une lumière', 'vert', 'verte', 'clignote en haut de la tour.', 'L\'adjectif parle de « une lumière » (féminin singulier) : on ajoute un e, verte.'),
    A('a2-mys-206', 2, T, 'Le détective suit deux pistes', 'intéressant', 'intéressantes', 'à la fois.', 'L\'adjectif parle de « deux pistes » (féminin pluriel) : on ajoute e et s.'),
    A('a2-mys-207', 2, T, 'Nina dessine une carte', 'précis', 'précise', 'du quartier.', 'L\'adjectif parle de « une carte » (féminin singulier) : on ajoute un e, précise.'),
    A('a2-mys-208', 2, T, 'Ce coffre contient des pièces', 'brillant', 'brillantes', 'en argent.', 'L\'adjectif parle de « des pièces » (féminin pluriel) : on ajoute e et s, brillantes.'),
    A('a2-mys-209', 2, T, 'Mon oncle collectionne des cadenas', 'rare', 'rares', 'et des clés anciennes.', 'L\'adjectif parle de « des cadenas » (masculin pluriel) : il finit déjà par e, on ajoute un s.'),
    A('a2-mys-210', 2, T, 'Une odeur', 'sucré', 'sucrée', 'guide les enquêteurs jusqu\'à la cuisine.', 'L\'adjectif parle de « une odeur » (féminin singulier) : on ajoute un e, sucrée.'),

    // Palier 3 : saisie, féminins et pluriels irréguliers
    A('a2-mys-301', 3, T, 'La petite chienne', 'curieux', 'curieuse', 'renifle chaque recoin du jardin.', 'L\'adjectif parle de « la chienne » (féminin singulier) : « curieux » devient « curieuse ».'),
    A('a2-mys-302', 3, T, 'Le détective a une loupe', 'neuf', 'neuve', 'pour sa nouvelle enquête.', 'L\'adjectif parle de « une loupe » (féminin singulier) : « neuf » change son f en v, neuve.'),
    A('a2-mys-303', 3, T, 'Une trace', 'léger', 'légère', 'de farine trahit le voleur de gâteaux.', 'L\'adjectif parle de « une trace » (féminin singulier) : « léger » devient « légère », avec un accent grave.'),
    A('a2-mys-304', 3, T, 'Grand-père déplie une carte', 'ancien', 'ancienne', 'avec trois croix rouges.', 'L\'adjectif parle de « une carte » (féminin singulier) : « ancien » double son n, ancienne.'),
    A('a2-mys-305', 3, T, 'Tu as trouvé la', 'bon', 'bonne', 'réponse !', 'L\'adjectif parle de « la réponse » (féminin singulier) : « bon » double son n, bonne.'),
    A('a2-mys-306', 3, T, 'La', 'vieux', 'vieille', 'horloge du salon cache un tiroir secret.', 'L\'adjectif parle de « l\'horloge » (féminin singulier) : « vieux » devient « vieille ».'),
    A('a2-mys-307', 3, T, 'Sophie possède enfin la série', 'complet', 'complète', 'des cartes au trésor.', 'L\'adjectif parle de « la série » (féminin singulier) : « complet » devient « complète », avec un accent grave.'),
    A('a2-mys-308', 3, T, 'Un message est écrit sur une feuille', 'blanc', 'blanche', 'avec du jus de citron.', 'L\'adjectif parle de « une feuille » (féminin singulier) : « blanc » devient « blanche ».'),
    A('a2-mys-309', 3, T, 'Les détectives suivent une piste', 'long', 'longue', 'jusqu\'au vieux puits.', 'L\'adjectif parle de « une piste » (féminin singulier) : « long » devient « longue », avec un u.'),
    A('a2-mys-310', 3, T, 'Les deux clubs de détectives organisent des concours', 'amical', 'amicaux', 'le mercredi.', 'L\'adjectif parle de « des concours » (masculin pluriel) : « amical » finit par -al, il devient « amicaux ».'),

    // Palier 4 : saisie, pièges (attribut, adjectif loin du nom ou avant lui, masculin et féminin ensemble)
    A('a2-mys-401', 4, T, 'Ces énigmes, cachées par le vieux libraire entre les pages de ses romans, sont restées', 'secret', 'secrètes', 'pendant un siècle.', 'L\'adjectif est loin, mais il parle de « ces énigmes » (féminin pluriel) : « secret » prend un accent grave, secrètes.'),
    A('a2-mys-402', 4, T, 'La pièce secrète semble', 'petit', 'petite', ', mais elle cache trois coffres.', 'Après « semble », l\'adjectif parle de « la pièce » (féminin singulier) : on ajoute un e.'),
    A('a2-mys-403', 4, T, 'Le suspect portait des gants', 'marron', 'marron', 'tachés de peinture.', '« Marron » est d\'abord le nom d\'un fruit : employé comme couleur, il reste invariable, des gants marron.'),
    A('a2-mys-404', 4, T, 'Les lettres du message secret, écrites à l\'envers, restent', 'mystérieux', 'mystérieuses', '.', 'L\'adjectif est loin, mais il parle de « les lettres » (féminin pluriel) : « mystérieux » devient « mystérieuses ».'),
    A('a2-mys-405', 4, T, 'Mia découvre de', 'beau', 'belles', 'surprises dans la malle du grenier.', 'L\'adjectif est placé avant « surprises » (féminin pluriel) : « beau » devient « belles ».'),
    A('a2-mys-406', 4, T, 'Le coffre et la clé sont', 'doré', 'dorés', '.', 'L\'adjectif parle d\'un nom masculin et d\'un nom féminin ensemble : il se met au masculin pluriel.'),
    A('a2-mys-407', 4, T, 'Le détective et sa chienne restent', 'attentif', 'attentifs', 'pendant la promenade.', 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel, attentifs.'),
    A('a2-mys-408', 4, T, 'Les codes de ce vieux cadenas, que Lina essaie depuis une heure, sont', 'introuvable', 'introuvables', '.', 'L\'adjectif est loin, mais il parle de « les codes » (masculin pluriel) : on ajoute un s.'),
    A('a2-mys-409', 4, T, 'Le détective a de', 'bon', 'bonnes', 'idées pour ouvrir le coffre.', 'L\'adjectif est placé avant « idées » (féminin pluriel) : « bon » double son n et prend e et s.'),
    A('a2-mys-410', 4, T, 'Grâce à la loupe, l\'écriture devient', 'net', 'nette', '.', 'Après « devient », l\'adjectif parle de « l\'écriture » (féminin singulier) : « net » double son t, nette.')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 : QCM, sujet juste devant le verbe
    V('a3-mys-101', 1, T, 'Les enfants', 'chercher', 'cherchent', 'la clé du coffre.', 'Le sujet « les enfants » est au pluriel (ils) : le verbe prend -ent, ils cherchent.', ['cherche', 'cherches', 'chercher']),
    V('a3-mys-102', 1, T, 'Rouletabille', 'observer', 'observe', 'la serrure de la chambre jaune.', 'Le sujet « Rouletabille » est au singulier (il) : le verbe finit par e, il observe.', ['observes', 'observent', 'observer']),
    V('a3-mys-103', 1, T, 'Tu', 'trouver', 'trouves', 'toujours les indices en premier.', 'Le sujet est « tu » : au présent, le verbe prend un s, tu trouves.', ['trouve', 'trouvent', 'trouver']),
    V('a3-mys-104', 1, T, 'Je', 'déchiffrer', 'déchiffre', 'le message codé.', 'Le sujet est « je » : un verbe en -er finit par e au présent, je déchiffre.', ['déchiffres', 'déchiffrent', 'déchiffrer']),
    V('a3-mys-105', 1, T, 'Nous', 'explorer', 'explorons', 'le grenier de Mamie.', 'Le sujet est « nous » : au présent, le verbe finit par -ons, nous explorons.', ['explore', 'explorent', 'explorer']),
    V('a3-mys-106', 1, T, 'Vous', 'cacher', 'cachez', 'le trésor sous l\'escalier.', 'Le sujet est « vous » : au présent, le verbe finit par -ez, vous cachez.', ['cache', 'cachent', 'cacher']),
    V('a3-mys-107', 1, T, 'Elles', 'dessiner', 'dessinent', 'une carte du parc.', 'Le sujet est « elles » (pluriel) : le verbe prend -ent, même si on ne l\'entend pas.', ['dessine', 'dessines', 'dessiner']),
    V('a3-mys-108', 1, T, 'Le chien', 'renifler', 'renifle', 'les traces dans l\'herbe.', 'Le sujet « le chien » est au singulier (il) : le verbe finit par e, il renifle.', ['renifles', 'reniflent', 'renifler']),
    V('a3-mys-109', 1, T, 'Les jumeaux', 'inventer', 'inventent', 'un code avec des couleurs.', 'Le sujet « les jumeaux » est au pluriel (ils) : le verbe prend -ent, ils inventent.', ['invente', 'inventes', 'inventer']),
    V('a3-mys-110', 1, T, 'On', 'fouiller', 'fouille', 'la malle du grenier.', 'Le sujet « on » se conjugue comme « il » : le verbe finit par e, on fouille.', ['fouilles', 'fouillent', 'fouiller']),

    // Palier 2 : saisie, verbes en -er avec tous les sujets
    V('a3-mys-201', 2, T, 'Je', 'ranger', 'range', 'ma loupe dans ma poche.', 'Le sujet est « je » : un verbe en -er finit par e au présent, je range.'),
    V('a3-mys-202', 2, T, 'Tu', 'regarder', 'regardes', 'sous le tapis ?', 'Le sujet est « tu » : au présent, le verbe prend un s, tu regardes.'),
    V('a3-mys-203', 2, T, 'Elle', 'noter', 'note', 'chaque indice dans son carnet.', 'Le sujet est « elle » (singulier) : un verbe en -er finit par e, elle note.'),
    V('a3-mys-204', 2, T, 'Nous', 'avancer', 'avançons', 'sur la pointe des pieds.', 'Le sujet est « nous » : le verbe finit par -ons, et le c prend une cédille pour garder le son s.'),
    V('a3-mys-205', 2, T, 'Vous', 'écouter', 'écoutez', 'le tic-tac de la vieille horloge.', 'Le sujet est « vous » : au présent, le verbe finit par -ez, vous écoutez.'),
    V('a3-mys-206', 2, T, 'Ils', 'chuchoter', 'chuchotent', 'pour ne pas réveiller le chat.', 'Le sujet est « ils » (pluriel) : le verbe prend -ent, ils chuchotent.'),
    V('a3-mys-207', 2, T, 'Les détectives', 'comparer', 'comparent', 'les deux empreintes.', 'Le sujet « les détectives » est au pluriel (ils) : le verbe prend -ent.'),
    V('a3-mys-208', 2, T, 'La boussole', 'indiquer', 'indique', 'le nord de l\'île.', 'Le sujet « la boussole » est au singulier (elle) : le verbe finit par e, elle indique.'),
    V('a3-mys-209', 2, T, 'Mes cousines', 'adorer', 'adorent', 'les chasses au trésor.', 'Le sujet « mes cousines » est au pluriel (elles) : le verbe prend -ent, elles adorent.'),
    V('a3-mys-210', 2, T, 'Nous', 'partager', 'partageons', 'les indices avec nos amis.', 'Le sujet est « nous » : le verbe finit par -ons, et on garde le e après le g pour le son j.'),

    // Palier 3 : saisie, verbes fréquents des 2e et 3e groupes
    V('a3-mys-301', 3, T, 'Nous', 'finir', 'finissons', 'le puzzle de la carte.', 'Le sujet est « nous » : « finir » prend -issons au présent, nous finissons.'),
    V('a3-mys-302', 3, T, 'Le vieux chat des voisins', 'être', 'est', 'le seul témoin de l\'affaire.', 'Qui est-ce qui est témoin ? « Le chat », pas « les voisins » : singulier, le verbe être fait « il est ».'),
    V('a3-mys-303', 3, T, 'Grâce à vos déductions, vous', 'avoir', 'avez', 'enfin la clé du mystère !', 'Le sujet est « vous », pas « vos déductions » : le verbe avoir fait « vous avez » au présent.'),
    V('a3-mys-304', 3, T, 'Je', 'aller', 'vais', 'à la bibliothèque chercher un indice.', 'Le sujet est « je » : le verbe aller change complètement au présent, je vais.'),
    V('a3-mys-305', 3, T, 'Ils', 'faire', 'font', 'une découverte étonnante.', 'Le sujet est « ils » (pluriel) : le verbe faire fait « ils font » au présent.'),
    V('a3-mys-306', 3, T, 'Tu', 'prendre', 'prends', 'des photos des empreintes.', 'Le sujet est « tu » : le verbe prendre garde son d et prend un s, tu prends.'),
    V('a3-mys-307', 3, T, 'Dans Émile et les Détectives, les enfants', 'voir', 'voient', 'le voleur dans Berlin.', 'Le sujet « les enfants » est au pluriel (ils) : le verbe voir fait « ils voient ».'),
    V('a3-mys-308', 3, T, 'Nous', 'pouvoir', 'pouvons', 'ouvrir le coffre avec ce code.', 'Le sujet est « nous » : le verbe pouvoir fait « nous pouvons » au présent.'),
    V('a3-mys-309', 3, T, 'Elle', 'lire', 'lit', 'la carte à la lueur d\'une lampe.', 'Le sujet est « elle » (singulier) : le verbe lire finit par t, elle lit.'),
    V('a3-mys-310', 3, T, 'Vous', 'dire', 'dites', 'le mot de passe à voix basse.', 'Le sujet est « vous » : le verbe dire fait « vous dites », sans -ez.'),

    // Palier 4 : saisie, pièges (inversion, sujet éloigné, pronom complément, « qui », deux sujets)
    V('a3-mys-401', 4, T, 'Au fond du coffre', 'briller', 'brillent', 'trois pièces d\'or.', 'Qui est-ce qui brille ? « Trois pièces d\'or », placées après le verbe : pluriel, donc -ent.'),
    V('a3-mys-402', 4, T, 'Dans la vieille malle', 'dormir', 'dorment', 'des lettres oubliées.', 'Qui est-ce qui dort ? « Des lettres oubliées », placées après le verbe : pluriel, elles dorment.'),
    V('a3-mys-403', 4, T, 'Les traces de pas dans la boue', 'mener', 'mènent', 'au cabanon.', 'Qui est-ce qui mène ? « Les traces », pas « la boue » : pluriel, elles mènent, avec un accent grave.'),
    V('a3-mys-404', 4, T, 'Le carnet des jeunes détectives', 'contenir', 'contient', 'des dizaines de codes.', 'Qui est-ce qui contient ? « Le carnet », pas « les détectives » : singulier, il contient.'),
    V('a3-mys-405', 4, T, 'Les enquêteurs nous', 'appeler', 'appellent', 'pour une nouvelle énigme.', '« Nous » est ici un complément ; le sujet est « les enquêteurs » : pluriel, ils appellent, avec deux l.'),
    V('a3-mys-406', 4, T, 'Je les', 'compter', 'compte', 'une par une : il manque une clé !', '« Les » est devant le verbe, mais le sujet est « je » : le verbe finit par e, sans -ent.'),
    V('a3-mys-407', 4, T, 'Tu les', 'ranger', 'ranges', 'dans la boîte à secrets.', '« Les » n\'est pas le sujet ; le sujet est « tu » : le verbe prend un s, tu ranges.'),
    V('a3-mys-408', 4, T, 'Ce sont les indices qui', 'révéler', 'révèlent', 'la solution.', '« Qui » remplace « les indices » (pluriel) : le verbe prend -ent, avec un accent grave.'),
    V('a3-mys-409', 4, T, 'J\'aime les énigmes qui', 'faire', 'font', 'réfléchir longtemps.', '« Qui » remplace « les énigmes » (pluriel) : le verbe faire fait « elles font ».'),
    V('a3-mys-410', 4, T, 'Hugo et sa sœur', 'déchiffrer', 'déchiffrent', 'la carte ancienne.', 'Deux sujets, « Hugo » et « sa sœur », font un pluriel (ils) : le verbe prend -ent.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 : QCM, mélange nom, adjectif, verbe
    C('a4-mys-101', 1, T, 'Les enquêteurs ouvrent les', 'rideau', 'rideaux', 'poussiéreux du grenier.', 'Après « les », le nom est au pluriel ; les noms en -eau prennent un x : des rideaux.', ['rideau', 'rideaus', 'rideauxs']),
    C('a4-mys-102', 1, T, 'La boîte', 'secret', 'secrète', 's\'ouvre avec un code.', 'L\'adjectif parle de « la boîte » (féminin singulier) : « secret » devient « secrète ».', ['secret', 'secrets', 'secrètes']),
    C('a4-mys-103', 1, T, 'Les messages codés', 'arriver', 'arrivent', 'chaque matin.', 'Le sujet « les messages codés » est au pluriel (ils) : le verbe prend -ent.', ['arrive', 'arrives', 'arriver']),
    C('a4-mys-104', 1, T, 'Les pièces', 'doré', 'dorées', 'brillent au fond du coffre.', 'L\'adjectif parle de « les pièces » (féminin pluriel) : on ajoute e et s, dorées.', ['doré', 'dorée', 'dorés']),
    C('a4-mys-105', 1, T, 'Le club des détectives', 'organiser', 'organise', 'une chasse au trésor.', 'Qui est-ce qui organise ? « Le club », au singulier : le verbe finit par e, il organise.', ['organisent', 'organises', 'organiser']),
    C('a4-mys-106', 1, T, 'Lola collectionne les', 'cristal', 'cristaux', 'trouvés pendant ses chasses au trésor.', 'Après « les », le nom est au pluriel ; « cristal » finit par -al, il devient « cristaux ».', ['cristals', 'cristal', 'cristauxs']),
    C('a4-mys-107', 1, T, 'Les détectives portent des chapeaux', 'noir', 'noirs', 'et des imperméables.', 'L\'adjectif parle de « des chapeaux » (masculin pluriel) : on ajoute un s.', ['noir', 'noire', 'noires']),
    C('a4-mys-108', 1, T, 'Tu', 'ouvrir', 'ouvres', 'la porte du passage secret.', 'Le sujet est « tu » : au présent, « ouvrir » se conjugue comme un verbe en -er, tu ouvres.', ['ouvre', 'ouvrent', 'ouvrir']),
    C('a4-mys-109', 1, T, 'Chaque', 'joueur', 'joueur', 'reçoit une carte du trésor.', 'Après « chaque », le nom reste au singulier, et le verbe « reçoit » le confirme : pas de s.', ['joueurs', 'joueurx', 'joueures']),
    C('a4-mys-110', 1, T, 'Les filles du club', 'trouver', 'trouvent', 'enfin le passage secret.', 'Qui est-ce qui trouve ? « Les filles », au pluriel (elles) : le verbe prend -ent.', ['trouve', 'trouves', 'trouver']),

    // Palier 2 : saisie, groupes nominaux complets
    C('a4-mys-201', 2, T, 'Le détective cherche des', 'indice', 'indices', 'précieux dans le salon.', 'Après « des », le nom est au pluriel : on ajoute un s, et l\'adjectif suit, précieux.'),
    C('a4-mys-202', 2, T, 'Mila déplie deux cartes', 'ancien', 'anciennes', 'sur la table.', 'L\'adjectif parle de « deux cartes » (féminin pluriel) : « ancien » double son n et prend e et s.'),
    C('a4-mys-203', 2, T, 'Le coffre contient des', 'pièce', 'pièces', 'dorées et un vieux parchemin.', 'Après « des », le nom est au pluriel : on ajoute un s, comme à l\'adjectif « dorées ».'),
    C('a4-mys-204', 2, T, 'Sous le lit, Hugo découvre une malle', 'lourd', 'lourde', 'et poussiéreuse.', 'L\'adjectif parle de « une malle » (féminin singulier) : on ajoute un e, lourde.'),
    C('a4-mys-205', 2, T, 'Ces', 'château', 'châteaux', 'anciens cachent des passages secrets.', 'Après « ces », le nom est au pluriel ; les noms en -eau prennent un x : des châteaux.'),
    C('a4-mys-206', 2, T, 'Les enquêteurs portent des lampes', 'puissant', 'puissantes', 'pour explorer la cave.', 'L\'adjectif parle de « des lampes » (féminin pluriel) : on ajoute e et s, puissantes.'),
    C('a4-mys-207', 2, T, 'La bibliothèque possède des', 'livre', 'livres', 'rares sur les codes secrets.', 'Après « des », le nom est au pluriel : on ajoute un s, des livres rares.'),
    C('a4-mys-208', 2, T, 'Les élèves reçoivent des énigmes', 'difficile', 'difficiles', 'à résoudre.', 'L\'adjectif parle de « des énigmes » (féminin pluriel) : il finit déjà par e, on ajoute un s.'),
    C('a4-mys-209', 2, T, 'Le musée retrouve ses', 'vase', 'vases', 'précieux grâce aux détectives.', 'Le petit mot « ses » annonce plusieurs vases : le nom prend un s.'),
    C('a4-mys-210', 2, T, 'Mes amies suivent une piste', 'secret', 'secrète', 'dans la forêt.', 'L\'adjectif parle de « une piste » (féminin singulier) : « secret » devient « secrète ».'),

    // Palier 3 : saisie, verbe avec un sujet complexe
    C('a4-mys-301', 3, T, 'Les empreintes du chat', 'traverser', 'traversent', 'la cuisine.', 'Qui est-ce qui traverse ? « Les empreintes », pas « le chat » : pluriel, le verbe prend -ent.'),
    C('a4-mys-302', 3, T, 'Le groupe des jeunes détectives', 'partir', 'part', 'à l\'aventure.', 'Qui est-ce qui part ? « Le groupe », au singulier : le verbe partir fait « il part ».'),
    C('a4-mys-303', 3, T, 'La clé du coffre aux trésors', 'être', 'est', 'sous le paillasson.', 'Qui est-ce qui est sous le paillasson ? « La clé », au singulier : le verbe être fait « elle est ».'),
    C('a4-mys-304', 3, T, 'Les amis de Léna', 'fabriquer', 'fabriquent', 'une carte au trésor pour son anniversaire.', 'Qui est-ce qui fabrique ? « Les amis », pas « Léna » : pluriel, le verbe prend -ent.'),
    C('a4-mys-305', 3, T, 'La boîte à secrets de mes cousins', 'contenir', 'contient', 'des messages codés.', 'Qui est-ce qui contient ? « La boîte », pas « mes cousins » : singulier, elle contient.'),
    C('a4-mys-306', 3, T, 'Les élèves de la classe de Mme Roux', 'organiser', 'organisent', 'une grande chasse au trésor.', 'Qui est-ce qui organise ? « Les élèves », pas « la classe » : pluriel, ils organisent.'),
    C('a4-mys-307', 3, T, 'Le carnet des enquêteurs', 'avoir', 'a', 'une couverture en cuir.', 'Qui est-ce qui a ? « Le carnet », pas « les enquêteurs » : singulier, le verbe avoir fait « il a ».'),
    C('a4-mys-308', 3, T, 'Les gardiens du vieux phare', 'connaître', 'connaissent', 'un passage secret.', 'Qui est-ce qui connaît ? « Les gardiens », pas « le phare » : pluriel, ils connaissent.'),
    C('a4-mys-309', 3, T, 'L\'équipe des détectives', 'venir', 'vient', 'de résoudre une énigme.', 'Qui est-ce qui vient ? « L\'équipe », au singulier : le verbe venir fait « elle vient ».'),
    C('a4-mys-310', 3, T, 'Les indices de cette énigme', 'conduire', 'conduisent', 'au grenier.', 'Qui est-ce qui conduit ? « Les indices », pas « l\'énigme » : pluriel, ils conduisent.'),

    // Palier 4 : saisie, pièges mélangés
    C('a4-mys-401', 4, T, 'Sur la carte ancienne', 'apparaître', 'apparaissent', 'deux croix rouges.', 'Qui est-ce qui apparaît ? « Deux croix rouges », placées après le verbe : pluriel, elles apparaissent.'),
    C('a4-mys-402', 4, T, 'Chaque détective', 'recevoir', 'reçoit', 'une loupe et un carnet.', 'Le sujet « chaque détective » est au singulier : le verbe fait « il reçoit », avec une cédille.'),
    C('a4-mys-403', 4, T, 'Le parchemin et la boussole semblent', 'ancien', 'anciens', '.', 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel, anciens.'),
    C('a4-mys-404', 4, T, 'Zoé trouve de petites clés', 'doré', 'dorées', 'sous la pierre.', 'Les deux adjectifs parlent de « clés » (féminin pluriel) : « dorées » prend e et s, comme « petites ».'),
    C('a4-mys-405', 4, T, 'Les lettres de ce mystérieux code secret', 'former', 'forment', 'un mot.', 'Qui est-ce qui forme un mot ? « Les lettres », pas « le code » : pluriel, le verbe prend -ent.'),
    C('a4-mys-406', 4, T, 'Derrière la bibliothèque se', 'trouver', 'trouvent', 'deux portes secrètes.', 'Qui est-ce qui se trouve là ? « Deux portes secrètes », placées après le verbe : pluriel, donc -ent.'),
    C('a4-mys-407', 4, T, 'Ce sont mes amis qui nous', 'aider', 'aident', 'à résoudre l\'énigme.', '« Qui » remplace « mes amis » (pluriel) et « nous » n\'est pas le sujet : le verbe prend -ent.'),
    C('a4-mys-408', 4, T, 'Le sac et la casquette du détective restent', 'introuvable', 'introuvables', 'depuis ce matin.', 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel, avec un s.'),
    C('a4-mys-409', 4, T, 'Lina déroule une longue carte', 'mystérieux', 'mystérieuse', '.', 'Les deux adjectifs parlent de « une carte » (féminin singulier) : « mystérieux » devient « mystérieuse ».'),
    C('a4-mys-410', 4, T, 'Chaque soir, les', 'hibou', 'hiboux', 'du parc surveillent la cachette du trésor.', '« Chaque » parle du soir, pas des hiboux : après « les », le nom est au pluriel et « hibou » prend un x.')
  ]);
})();
