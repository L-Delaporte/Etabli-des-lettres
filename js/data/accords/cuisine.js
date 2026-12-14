/** Thème cuisine : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'cuisine';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 : QCM, pluriels réguliers, -eau / -eu, -al, et deux singuliers
    P('a1-cui-101', 1, T, 'Les', 'tomate', 'tomates', 'mûrissent au soleil du potager.', 'Après « les », le nom est au pluriel : on ajoute un s à « tomate », « tomates ».', ['tomate', 'tomatent', 'tomatex']),
    P('a1-cui-102', 1, T, 'Bilbon range ses', 'gâteau', 'gâteaux', 'dans son garde-manger.', 'Après « ses », le nom est au pluriel, et les noms en -eau prennent un x : « gâteaux ».', ['gâteaus', 'gâteau', 'gâteauxs']),
    P('a1-cui-103', 1, T, 'Mamie fait sauter des', 'crêpe', 'crêpes', 'pour le goûter.', 'Après « des », le nom est au pluriel : « crêpe » prend un s, « crêpes ».', ['crêpe', 'crêpex', 'crêpent']),
    P('a1-cui-104', 1, T, 'Le chef allume les', 'feu', 'feux', 'de sa cuisinière.', 'Après « les », le nom est au pluriel, et les noms en -eu prennent un x : « feux ».', ['feus', 'feu', 'feuxs']),
    P('a1-cui-105', 1, T, 'Au marché, on vend des', 'melon', 'melons', 'bien sucrés.', 'Après « des », le nom est au pluriel : « melon » prend un s, « melons ».', ['melon', 'melonx', 'melonent']),
    P('a1-cui-106', 1, T, 'Sur l\'étagère, les', 'bocal', 'bocaux', 'sont remplis de confiture.', 'Après « les », le nom est au pluriel, et les noms en -al deviennent -aux : « bocaux ».', ['bocals', 'bocal', 'bocauxs']),
    P('a1-cui-107', 1, T, 'Le cuisinier coupe un', 'poivron', 'poivron', 'en fines lamelles.', 'Après « un », il n\'y a qu\'un seul poivron : le nom reste au singulier, sans s.', ['poivrons', 'poivronx', 'poivronent']),
    P('a1-cui-108', 1, T, 'Chaque', 'tartelette', 'tartelette', 'reçoit une framboise sur le dessus.', 'Après « chaque », le nom reste toujours au singulier : « tartelette » s\'écrit sans s.', ['tartelettes', 'tartelettent', 'tartelettex']),
    P('a1-cui-109', 1, T, 'Le boulanger dispose les', 'croissant', 'croissants', 'sur un grand plateau.', 'Après « les », le nom est au pluriel : « croissant » prend un s, « croissants ».', ['croissant', 'croissantx', 'croissent']),
    P('a1-cui-110', 1, T, 'Nous épluchons les', 'poireau', 'poireaux', 'pour la soupe du soir.', 'Après « les », le nom est au pluriel, et les noms en -eau prennent un x : « poireaux ».', ['poireaus', 'poireau', 'poireauxs']),
    // Palier 2 : saisie, s régulier, -eau / -eu / -au en x, exception pneus
    P('a1-cui-201', 2, T, 'Le chef aiguise ses', 'couteau', 'couteaux', 'avant le service.', 'Après « ses », le nom est au pluriel, et les noms en -eau prennent un x : « couteaux ».'),
    P('a1-cui-202', 2, T, 'Mon frère enlève les', 'noyau', 'noyaux', 'des cerises.', 'Après « les », le nom est au pluriel, et les noms en -au prennent un x : « noyaux ».'),
    P('a1-cui-203', 2, T, 'Les', 'carotte', 'carottes', 'poussent sous la terre du potager.', 'Après « les », le nom est au pluriel : on ajoute un s à « carotte », « carottes ».'),
    P('a1-cui-204', 2, T, 'Le boulanger façonne des', 'baguette', 'baguettes', 'longues et dorées.', 'Après « des », le nom est au pluriel : « baguette » prend un s, « baguettes ».'),
    P('a1-cui-205', 2, T, 'Au dessert, les invités goûtent des', 'gaufre', 'gaufres', 'au sucre.', 'Après « des », le nom est au pluriel : on ajoute un s, « gaufres ».'),
    P('a1-cui-206', 2, T, 'Les', 'tuyau', 'tuyaux', 'd\'arrosage sont enroulés près du potager.', 'Après « les », le nom est au pluriel, et les noms en -au prennent un x : « tuyaux ».'),
    P('a1-cui-207', 2, T, 'Les enfants font des', 'vœu', 'vœux', 'en soufflant les bougies du gâteau.', 'Après « des », le nom est au pluriel, et les noms en -eu prennent un x : « vœux ».'),
    P('a1-cui-208', 2, T, 'Le livreur de légumes vérifie les', 'pneu', 'pneus', 'de sa camionnette.', 'Après « les », le nom est au pluriel, mais « pneu » fait exception : il prend un s, « pneus ».'),
    P('a1-cui-209', 2, T, 'Les', 'abricot', 'abricots', 'sont mûrs en plein été.', 'Après « les », le nom est au pluriel : « abricot » prend un s, « abricots ».'),
    P('a1-cui-210', 2, T, 'Le grand-père de Heidi coupe des', 'morceau', 'morceaux', 'de fromage.', 'Après « des », le nom est au pluriel, et les noms en -eau prennent un x : « morceaux ».'),
    // Palier 3 : saisie, -al, -ail, -ou, noms en s, x, z
    P('a1-cui-301', 3, T, 'Le chef découpe des recettes dans les', 'journal', 'journaux', 'du dimanche.', 'Après « les », le nom est au pluriel, et les noms en -al deviennent -aux : « journaux ».'),
    P('a1-cui-302', 3, T, 'En été, la ville organise des', 'festival', 'festivals', 'de cuisine de rue.', 'Après « des », le nom est au pluriel, mais « festival » fait exception : il prend un s, « festivals ».'),
    P('a1-cui-303', 3, T, 'Les', 'travail', 'travaux', 'de la nouvelle cuisine du restaurant avancent vite.', 'Après « les », le nom est au pluriel, et « travail » fait partie des noms en -ail qui donnent -aux : « travaux ».'),
    P('a1-cui-304', 3, T, 'Le pâtissier soigne les', 'détail', 'détails', 'de sa pièce montée.', 'Après « les », le nom est au pluriel : « détail » prend simplement un s, « détails ».'),
    P('a1-cui-305', 3, T, 'La pâtissière garnit les', 'chou', 'choux', 'de crème à la vanille.', 'Après « les », le nom est au pluriel, et « chou » est un des sept noms en -ou qui prennent un x : « choux ».'),
    P('a1-cui-306', 3, T, 'Le cuisinier perce des', 'trou', 'trous', 'dans la pâte à tarte avec une fourchette.', 'Après « des », le nom est au pluriel : comme la plupart des noms en -ou, « trou » prend un s.'),
    P('a1-cui-307', 3, T, 'La serveuse apporte les', 'radis', 'radis', 'avec du beurre.', 'Après « les », le nom est au pluriel, mais « radis » finit déjà par un s : il ne change pas.'),
    P('a1-cui-308', 3, T, 'Au marché, les', 'prix', 'prix', 'des cerises baissent en juillet.', 'Après « les », le nom est au pluriel, mais « prix » finit déjà par un x : il ne change pas.'),
    P('a1-cui-309', 3, T, 'L\'odeur des brioches chaudes chatouille nos', 'nez', 'nez', '.', 'Après « nos », le nom est au pluriel, mais « nez » finit par un z : il ne change pas.'),
    P('a1-cui-310', 3, T, 'Dans le potager, les', 'caillou', 'cailloux', 'gênent les racines des radis.', 'Après « les », le nom est au pluriel, et « caillou » est un des sept noms en -ou qui prennent un x : « cailloux ».'),
    // Palier 4 : saisie, pièges (nombres, petit mot éloigné, œil, chaque, aucun)
    P('a1-cui-401', 4, T, 'Le chef remplit un grand saladier de', 'cerise', 'cerises', 'à ras bord.', 'Il n\'y a qu\'un saladier, mais il contient beaucoup de cerises, qui se comptent : après « de », le nom se met au pluriel, « cerises ».'),
    P('a1-cui-402', 4, T, 'Ces tartes aux mirabelles sont de vrais', 'régal', 'régals', 'pour les gourmands.', 'Après « de vrais », le nom est au pluriel, mais « régal » fait exception parmi les noms en -al : il prend un s, « régals ».'),
    P('a1-cui-403', 4, T, 'Le boulanger verse un kilo de', 'farine', 'farine', 'dans le grand pétrin.', 'On parle d\'« un kilo », mais la farine ne se compte pas grain par grain : après « de », le nom reste au singulier.'),
    P('a1-cui-404', 4, T, 'Grand-père range les très anciens', 'livre', 'livres', 'de recettes de sa mère.', 'Le petit mot « les » est un peu loin du nom, mais c\'est lui qui commande : « livres » prend un s.'),
    P('a1-cui-405', 4, T, 'Les', 'œil', 'yeux', 'des enfants brillent devant le gâteau d\'anniversaire.', 'Après « les », le nom est au pluriel, et « œil » change complètement : il devient « yeux ».'),
    P('a1-cui-406', 4, T, 'Le pâtissier décore chacun des', 'macaron', 'macarons', 'avec une feuille d\'or.', '« Chacun » est au singulier, mais le petit mot « des » annonce plusieurs macarons : le nom prend un s, « macarons ».'),
    P('a1-cui-407', 4, T, 'Aucun', 'noyau', 'noyau', 'ne reste dans cette confiture d\'abricots.', 'Après « aucun », le nom reste au singulier : « noyau » ne prend pas de x ici.'),
    P('a1-cui-408', 4, T, 'Le maraîcher empile ses', 'chou-fleur', 'choux-fleurs', 'sur l\'étal.', 'Après « ses », le nom est au pluriel. Dans ce nom composé, « chou » et « fleur » sont deux noms : les deux s\'accordent, « choux-fleurs ».'),
    P('a1-cui-409', 4, T, 'Ces énormes et magnifiques', 'potiron', 'potirons', 'décorent le marché d\'automne.', 'Le petit mot « ces » est séparé du nom par deux adjectifs, mais il commande : « potirons » prend un s.'),
    P('a1-cui-410', 4, T, 'Pour la purée, Papa épluche un sac entier de', 'pomme', 'pommes', 'de terre.', 'Il n\'y a qu\'un sac, mais il contient beaucoup de pommes de terre : « pomme » se met au pluriel, et « de terre » ne change pas.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 : QCM entre les 4 formes de l'adjectif
    A('a2-cui-101', 1, T, 'Le boulanger sort une baguette', 'chaud', 'chaude', 'du four.', 'L\'adjectif parle de « une baguette » (féminin singulier) : on ajoute un e, « chaude ».', ['chaud', 'chauds', 'chaudes']),
    A('a2-cui-102', 1, T, 'Mamie cueille des haricots', 'vert', 'verts', 'dans le potager.', 'L\'adjectif parle de « des haricots » (masculin pluriel) : on ajoute un s, « verts ».', ['vert', 'verte', 'vertes']),
    A('a2-cui-103', 1, T, 'Nous goûtons des pêches', 'sucré', 'sucrées', 'et juteuses.', 'L\'adjectif parle de « des pêches » (féminin pluriel) : on ajoute e et s, « sucrées ».', ['sucré', 'sucrée', 'sucrés']),
    A('a2-cui-104', 1, T, 'Le pâtissier prépare un gâteau', 'rond', 'rond', 'pour la fête.', 'L\'adjectif parle de « un gâteau » (masculin singulier) : il reste tel quel, « rond ».', ['ronde', 'ronds', 'rondes']),
    A('a2-cui-105', 1, T, 'Le marchand vend des olives', 'noir', 'noires', 'dans de petits pots.', 'L\'adjectif parle de « des olives » (féminin pluriel) : on ajoute e et s, « noires ».', ['noir', 'noire', 'noirs']),
    A('a2-cui-106', 1, T, 'Papa achète un melon', 'mûr', 'mûr', 'au marché du samedi.', 'L\'adjectif parle de « un melon » (masculin singulier) : il ne change pas, « mûr ».', ['mûre', 'mûrs', 'mûres']),
    A('a2-cui-107', 1, T, 'Ma sœur pose une nappe', 'bleu', 'bleue', 'sur la table de fête.', 'L\'adjectif parle de « une nappe » (féminin singulier) : on ajoute un e, « bleue ».', ['bleu', 'bleus', 'bleues']),
    A('a2-cui-108', 1, T, 'Les épiciers vendent des épices', 'parfumé', 'parfumées', 'du monde entier.', 'L\'adjectif parle de « des épices » (féminin pluriel) : on ajoute e et s, « parfumées ».', ['parfumé', 'parfumée', 'parfumés']),
    A('a2-cui-109', 1, T, 'Le chef mexicain prépare des tacos', 'croustillant', 'croustillants', 'au maïs.', 'L\'adjectif parle de « des tacos » (masculin pluriel) : on ajoute un s, « croustillants ».', ['croustillant', 'croustillante', 'croustillantes']),
    A('a2-cui-110', 1, T, 'Grand-père mange une poire', 'fondant', 'fondante', 'au dessert.', 'L\'adjectif parle de « une poire » (féminin singulier) : on ajoute un e, « fondante ».', ['fondant', 'fondants', 'fondantes']),
    // Palier 2 : saisie, féminin en +e, pluriel en +s
    A('a2-cui-201', 2, T, 'Le boulanger vend des brioches', 'doré', 'dorées', 'et moelleuses.', 'L\'adjectif parle de « des brioches » (féminin pluriel) : on ajoute e et s, « dorées ».'),
    A('a2-cui-202', 2, T, 'Ce restaurant sert une cuisine', 'japonais', 'japonaise', 'très raffinée.', 'L\'adjectif parle de « une cuisine » (féminin singulier) : on ajoute un e, « japonaise ».'),
    A('a2-cui-203', 2, T, 'Le jardinier ramasse des courgettes', 'allongé', 'allongées', 'ce matin.', 'L\'adjectif parle de « des courgettes » (féminin pluriel) : on ajoute e et s, « allongées ».'),
    A('a2-cui-204', 2, T, 'Ma tante prépare des tajines', 'marocain', 'marocains', 'aux légumes.', 'L\'adjectif parle de « des tajines » (masculin pluriel) : on ajoute un s, « marocains ».'),
    A('a2-cui-205', 2, T, 'Le chef verse une sauce', 'brûlant', 'brûlante', 'sur les pâtes.', 'L\'adjectif parle de « une sauce » (féminin singulier) : on ajoute un e, « brûlante ».'),
    A('a2-cui-206', 2, T, 'Nous dégustons des sorbets', 'givré', 'givrés', 'sous le parasol.', 'L\'adjectif parle de « des sorbets » (masculin pluriel) : on ajoute un s, « givrés ».'),
    A('a2-cui-207', 2, T, 'La pâtissière décore la tarte avec des amandes', 'grillé', 'grillées', '.', 'L\'adjectif parle de « des amandes » (féminin pluriel) : on ajoute e et s, « grillées ».'),
    A('a2-cui-208', 2, T, 'Grand-mère sort du placard une poêle', 'lourd', 'lourde', '.', 'L\'adjectif parle de « une poêle » (féminin singulier) : on ajoute un e, « lourde ».'),
    A('a2-cui-209', 2, T, 'Le chef indien ajoute une épice', 'puissant', 'puissante', 'dans le riz.', 'L\'adjectif parle de « une épice » (féminin singulier) : on ajoute un e, « puissante ».'),
    A('a2-cui-210', 2, T, 'Au repas de fête, on sert des feuilletés', 'salé', 'salés', 'en entrée.', 'L\'adjectif parle de « des feuilletés » (masculin pluriel) : on ajoute un s, « salés ».'),
    // Palier 3 : saisie, féminins et pluriels irréguliers
    A('a2-cui-301', 3, T, 'Le pâtissier fouette une crème', 'léger', 'légère', 'et mousseuse.', 'L\'adjectif parle de « une crème » (féminin singulier) : « léger » devient « légère », avec un accent grave.'),
    A('a2-cui-302', 3, T, 'Grand-mère garde une recette', 'ancien', 'ancienne', 'dans son carnet.', 'L\'adjectif parle de « une recette » (féminin singulier) : on double le n et on ajoute un e, « ancienne ».'),
    A('a2-cui-303', 3, T, 'Le marchand vend une farine', 'complet', 'complète', 'pour le pain.', 'L\'adjectif parle de « une farine » (féminin singulier) : « complet » devient « complète », avec un accent grave.'),
    A('a2-cui-304', 3, T, 'Le chef pose une nappe', 'blanc', 'blanche', 'sur chaque table.', 'L\'adjectif parle de « une nappe » (féminin singulier) : « blanc » devient « blanche ».'),
    A('a2-cui-305', 3, T, 'Mamie prépare une compote', 'doux', 'douce', 'pour le goûter.', 'L\'adjectif parle de « une compote » (féminin singulier) : « doux » devient « douce ».'),
    A('a2-cui-306', 3, T, 'Le chef cuisine des plats', 'régional', 'régionaux', 'avec les produits du marché.', 'L\'adjectif parle de « des plats » (masculin pluriel) : « régional » se termine en -aux, « régionaux ».'),
    A('a2-cui-307', 3, T, 'Maman range sa casserole', 'neuf', 'neuve', 'dans le placard.', 'L\'adjectif parle de « sa casserole » (féminin singulier) : « neuf » devient « neuve ».'),
    A('a2-cui-308', 3, T, 'Le chef accueille une cliente', 'heureux', 'heureuse', 'de goûter son dessert.', 'L\'adjectif parle de « une cliente » (féminin singulier) : « heureux » devient « heureuse ».'),
    A('a2-cui-309', 3, T, 'Papi fait mijoter la soupe dans une', 'vieux', 'vieille', 'marmite en fonte.', 'L\'adjectif parle de « une marmite » (féminin singulier) : « vieux » devient « vieille ».'),
    A('a2-cui-310', 3, T, 'Le marché accueille une marchande', 'gentil', 'gentille', 'qui offre des fraises aux enfants.', 'L\'adjectif parle de « une marchande » (féminin singulier) : on double le l et on ajoute un e, « gentille ».'),
    // Palier 4 : saisie, pièges (attribut, éloignement, avant le nom, masculin + féminin)
    A('a2-cui-401', 4, T, 'Ces tartes aux fraises sont', 'délicieux', 'délicieuses', '.', 'Après « sont », l\'adjectif parle de « ces tartes » (féminin pluriel) : on écrit « délicieuses ».'),
    A('a2-cui-402', 4, T, 'La pâte à crêpes semble', 'épais', 'épaisse', 'ce matin.', 'Après « semble », l\'adjectif parle de « la pâte » (féminin singulier) : on écrit « épaisse ».'),
    A('a2-cui-403', 4, T, 'Pour Halloween, Maman a choisi des serviettes', 'orange', 'orange', 'assorties aux citrouilles.', '« Orange » est d\'abord le nom d\'un fruit : employé comme adjectif de couleur, il reste invariable, « des serviettes orange ».'),
    A('a2-cui-404', 4, T, 'Le chef achète des tomates et des poivrons', 'mûr', 'mûrs', '.', 'L\'adjectif parle des tomates (féminin) et des poivrons (masculin) : il se met au masculin pluriel, « mûrs ».'),
    A('a2-cui-405', 4, T, 'La farine et le sucre sont', 'prêt', 'prêts', 'pour la recette.', '« La farine » (féminin) et « le sucre » (masculin) vont ensemble : l\'adjectif est au masculin pluriel, « prêts ».'),
    A('a2-cui-406', 4, T, 'Le pâtissier présente une', 'beau', 'belle', 'pièce montée.', 'L\'adjectif est placé avant « pièce montée », un nom féminin singulier (« une ») : « beau » devient « belle ».'),
    A('a2-cui-407', 4, T, 'Une', 'bon', 'bonne', 'odeur de pain grillé remplit la cuisine.', 'L\'adjectif est placé avant « odeur », un nom féminin singulier (« une ») : on écrit « bonne ».'),
    A('a2-cui-408', 4, T, 'Encore', 'chaud', 'chaudes', ', les madeleines sortent du four.', 'L\'adjectif parle de « les madeleines », placées plus loin (féminin pluriel) : on écrit « chaudes ».'),
    A('a2-cui-409', 4, T, 'Pour sa ratatouille, le chef coupe des poivrons', 'vert', 'vert', 'foncé.', 'Quand la couleur est précisée par un autre mot (« foncé »), l\'adjectif de couleur reste invariable : des poivrons vert foncé.'),
    A('a2-cui-410', 4, T, 'Le chef et la pâtissière sont très', 'fier', 'fiers', 'de ce menu.', '« Le chef » (masculin) et « la pâtissière » (féminin) vont ensemble : l\'adjectif est au masculin pluriel, « fiers ».')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 : QCM, sujet juste devant le verbe
    V('a3-cui-101', 1, T, 'Le boulanger', 'pétrir', 'pétrit', 'la pâte très tôt le matin.', 'Le sujet « le boulanger » est au singulier : le verbe pétrir se termine par -t, il pétrit.', ['pétris', 'pétrissent', 'pétrir']),
    V('a3-cui-102', 1, T, 'Les enfants', 'goûter', 'goûtent', 'le chocolat de Willy Wonka.', '« Les enfants » est au pluriel : le verbe prend -ent, ils goûtent.', ['goûte', 'goûtes', 'goûter']),
    V('a3-cui-103', 1, T, 'Tu', 'éplucher', 'épluches', 'les pommes de terre pour la purée.', 'Avec le sujet « tu », le verbe en -er se termine par -es : tu épluches.', ['épluche', 'épluchent', 'éplucher']),
    V('a3-cui-104', 1, T, 'Nous', 'préparer', 'préparons', 'un repas de fête pour Mamie.', 'Avec le sujet « nous », le verbe se termine par -ons : nous préparons.', ['préparez', 'préparent', 'préparer']),
    V('a3-cui-105', 1, T, 'Vous', 'mélanger', 'mélangez', 'la farine et le lait.', 'Avec le sujet « vous », le verbe se termine par -ez : vous mélangez.', ['mélangent', 'mélange', 'mélanger']),
    V('a3-cui-106', 1, T, 'Je', 'couper', 'coupe', 'les fraises en deux.', 'Avec le sujet « je », le verbe en -er se termine par -e : je coupe.', ['coupes', 'coupent', 'couper']),
    V('a3-cui-107', 1, T, 'Ma mère', 'cuisiner', 'cuisine', 'un curry de légumes.', 'Le sujet « ma mère » est au singulier : le verbe se termine par -e, elle cuisine.', ['cuisines', 'cuisinent', 'cuisiner']),
    V('a3-cui-108', 1, T, 'Les marchands', 'installer', 'installent', 'des stands colorés sur la place.', '« Les marchands » est au pluriel : le verbe prend -ent, ils installent.', ['installe', 'installes', 'installer']),
    V('a3-cui-109', 1, T, 'Elles', 'décorer', 'décorent', 'le gâteau avec des fruits rouges.', 'Le sujet « elles » est au pluriel : le verbe prend -ent, elles décorent.', ['décore', 'décores', 'décorer']),
    V('a3-cui-110', 1, T, 'On', 'arroser', 'arrose', 'le potager chaque soir.', 'Le sujet « on » se conjugue comme « il » : le verbe se termine par -e, on arrose.', ['arroses', 'arrosent', 'arroser']),
    // Palier 2 : saisie, verbes en -er avec tous les sujets
    V('a3-cui-201', 2, T, 'Je', 'beurrer', 'beurre', 'le moule avant d\'y verser la pâte.', 'Avec le sujet « je », le verbe en -er se termine par -e : je beurre.'),
    V('a3-cui-202', 2, T, 'Tu', 'râper', 'râpes', 'le fromage sur les pâtes.', 'Avec le sujet « tu », le verbe en -er se termine par -es : tu râpes.'),
    V('a3-cui-203', 2, T, 'On', 'saler', 'sale', 'légèrement la soupe de poisson.', 'Le sujet « on » se conjugue comme « il » : le verbe en -er se termine par -e, on sale.'),
    V('a3-cui-204', 2, T, 'Elle', 'fouetter', 'fouette', 'les blancs d\'œufs en neige.', 'Le sujet « elle » est au singulier : le verbe en -er se termine par -e, elle fouette.'),
    V('a3-cui-205', 2, T, 'Nous', 'ramasser', 'ramassons', 'des framboises au fond du jardin.', 'Avec le sujet « nous », le verbe se termine par -ons : nous ramassons.'),
    V('a3-cui-206', 2, T, 'Vous', 'goûter', 'goûtez', 'un plat traditionnel du Sénégal.', 'Avec le sujet « vous », le verbe se termine par -ez : vous goûtez.'),
    V('a3-cui-207', 2, T, 'Ils', 'griller', 'grillent', 'des épis de maïs sur le barbecue.', 'Le sujet « ils » est au pluriel : le verbe prend -ent, ils grillent.'),
    V('a3-cui-208', 2, T, 'Elles', 'étaler', 'étalent', 'la pâte avec un rouleau.', 'Le sujet « elles » est au pluriel : le verbe prend -ent, elles étalent.'),
    V('a3-cui-209', 2, T, 'La cuisinière', 'mesurer', 'mesure', 'la farine avec une balance.', 'Le sujet « la cuisinière » est au singulier : le verbe se termine par -e, elle mesure.'),
    V('a3-cui-210', 2, T, 'Les clients', 'commander', 'commandent', 'des sushis au comptoir.', '« Les clients » est au pluriel : le verbe prend -ent, ils commandent.'),
    // Palier 3 : saisie, verbes fréquents des 2e et 3e groupes
    V('a3-cui-301', 3, T, 'Le pâtissier', 'finir', 'finit', 'sa tarte au citron.', 'Le sujet « le pâtissier » est au singulier : le verbe finir se termine par -t, il finit.'),
    V('a3-cui-302', 3, T, 'Les courgettes', 'grossir', 'grossissent', 'vite en été.', '« Les courgettes » est au pluriel : le verbe grossir fait -issent, elles grossissent.'),
    V('a3-cui-303', 3, T, 'Nous', 'être', 'sommes', 'les aides du chef aujourd\'hui.', 'Avec le sujet « nous », le verbe être se conjugue « sommes » : nous sommes.'),
    V('a3-cui-304', 3, T, 'Tu', 'vouloir', 'veux', 'encore un peu de purée ?', 'Avec le sujet « tu », le verbe vouloir se termine par -x : tu veux.'),
    V('a3-cui-305', 3, T, 'Mes parents', 'aller', 'vont', 'au marché chaque dimanche.', '« Mes parents » est au pluriel : le verbe aller devient « vont », ils vont.'),
    V('a3-cui-306', 3, T, 'Vous', 'faire', 'faites', 'une pâte à crêpes bien lisse.', 'Avec le sujet « vous », le verbe faire devient « faites », sans -ez.'),
    V('a3-cui-307', 3, T, 'Je', 'prendre', 'prends', 'une cuillère de miel dans mon yaourt.', 'Avec le sujet « je », le verbe prendre se termine par -ds : je prends.'),
    V('a3-cui-308', 3, T, 'Les épices', 'venir', 'viennent', 'parfois de très loin.', '« Les épices » est au pluriel : le verbe venir devient « viennent », elles viennent.'),
    V('a3-cui-309', 3, T, 'Elle', 'mettre', 'met', 'la tarte dans le four chaud.', 'Le sujet « elle » est au singulier : le verbe mettre se termine par -t, elle met.'),
    V('a3-cui-310', 3, T, 'Ils', 'lire', 'lisent', 'attentivement la recette avant de commencer.', 'Le sujet « ils » est au pluriel : le verbe lire devient « lisent », ils lisent.'),
    // Palier 4 : saisie, pièges (inversion, éloignement, pronom complément, qui, deux sujets)
    V('a3-cui-401', 4, T, 'Sur l\'étal du primeur', 'briller', 'brillent', 'des pommes bien rouges.', 'Le sujet « des pommes » est placé après le verbe, et il est au pluriel : on écrit « brillent ».'),
    V('a3-cui-402', 4, T, 'Dans la cuisine', 'flotter', 'flotte', 'une douce odeur de vanille.', 'Le sujet « une douce odeur » est placé après le verbe, et il est au singulier : on écrit « flotte ».'),
    V('a3-cui-403', 4, T, 'Le chef de ces cuisiniers', 'goûter', 'goûte', 'chaque sauce.', 'Le sujet est « le chef », pas « ces cuisiniers » : le verbe est au singulier, il goûte.'),
    V('a3-cui-404', 4, T, 'Les pots de confiture de Mamie', 'décorer', 'décorent', 'l\'étagère de la cuisine.', 'Le sujet est « les pots », au pluriel, même si « Mamie » est juste devant : ils décorent.'),
    V('a3-cui-405', 4, T, 'Les enfants nous', 'aider', 'aident', 'à mettre la table.', '« Nous » n\'est pas le sujet ici ; le sujet est « les enfants », au pluriel : ils aident.'),
    V('a3-cui-406', 4, T, 'Ces radis, je les', 'laver', 'lave', 'avant de les croquer.', '« Les » n\'est pas le sujet ; le sujet est « je » : le verbe se termine par -e, je lave.'),
    V('a3-cui-407', 4, T, 'J\'aime les boulangers qui', 'cuire', 'cuisent', 'le pain au feu de bois.', '« Qui » remplace « les boulangers », au pluriel : le verbe cuire devient « cuisent ».'),
    V('a3-cui-408', 4, T, 'Voici la marchande qui', 'vendre', 'vend', 'les meilleures olives du marché.', '« Qui » remplace « la marchande », au singulier : le verbe vendre devient « vend ».'),
    V('a3-cui-409', 4, T, 'Ce soir, c\'est toi qui', 'préparer', 'prépares', 'le dessert.', '« Qui » remplace « toi » : le verbe se conjugue comme avec « tu », tu prépares.'),
    V('a3-cui-410', 4, T, 'Le sel et le poivre', 'relever', 'relèvent', 'le goût du plat.', 'Deux sujets, « le sel et le poivre », cela fait « ils » : on écrit « relèvent », avec un accent grave.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 : QCM, nom, adjectif ou verbe
    C('a4-cui-101', 1, T, 'Mon oncle cultive des', 'navet', 'navets', 'dans son potager.', 'Après « des », le nom est au pluriel : « navet » prend un s, « navets ».', ['navet', 'navetx', 'navetent']),
    C('a4-cui-102', 1, T, 'Le confiseur fabrique des', 'caramel', 'caramels', 'au beurre salé.', 'Après « des », le nom est au pluriel : « caramel » finit en -el, il prend simplement un s.', ['caramel', 'carameaux', 'caramelx']),
    C('a4-cui-103', 1, T, 'Mamie ajoute des', 'pruneau', 'pruneaux', 'dans son far breton.', 'Après « des », le nom est au pluriel, et les noms en -eau prennent un x : « pruneaux ».', ['pruneaus', 'pruneau', 'pruneauxs']),
    C('a4-cui-104', 1, T, 'Le serveur apporte une salade', 'croquant', 'croquante', 'avec des noix.', 'L\'adjectif parle de « une salade » (féminin singulier) : on ajoute un e, « croquante ».', ['croquant', 'croquants', 'croquantes']),
    C('a4-cui-105', 1, T, 'Le chef indien cuisine des lentilles', 'épicé', 'épicées', 'au lait de coco.', 'L\'adjectif parle de « des lentilles » (féminin pluriel) : on ajoute e et s, « épicées ».', ['épicé', 'épicés', 'épicée']),
    C('a4-cui-106', 1, T, 'Nous achetons des pains', 'complet', 'complets', 'chez le boulanger.', 'L\'adjectif parle de « des pains » (masculin pluriel) : on ajoute un s, « complets ».', ['complet', 'complète', 'complètes']),
    C('a4-cui-107', 1, T, 'Les marmitons', 'aider', 'aident', 'le chef en cuisine.', '« Les marmitons » est au pluriel : le verbe prend -ent, ils aident.', ['aide', 'aides', 'aider']),
    C('a4-cui-108', 1, T, 'Le four', 'chauffer', 'chauffe', 'pendant dix minutes.', 'Le sujet « le four » est au singulier : le verbe se termine par -e, il chauffe.', ['chauffes', 'chauffent', 'chauffer']),
    C('a4-cui-109', 1, T, 'Vous', 'remuer', 'remuez', 'doucement la sauce tomate.', 'Avec le sujet « vous », le verbe se termine par -ez : vous remuez.', ['remuer', 'remué', 'remuent']),
    C('a4-cui-110', 1, T, 'Mon petit frère', 'adorer', 'adore', 'les pâtes à la tomate.', 'Le sujet « mon petit frère » est au singulier : le verbe se termine par -e, il adore.', ['adores', 'adorent', 'adorer']),
    // Palier 2 : saisie, groupes nominaux complets
    C('a4-cui-201', 2, T, 'Le chef coupe des', 'oignon', 'oignons', 'rouges pour la salade.', 'Le petit mot « des » et l\'adjectif « rouges » montrent le pluriel : « oignons » prend un s.'),
    C('a4-cui-202', 2, T, 'Ma voisine prépare des tartes', 'salé', 'salées', 'aux légumes du jardin.', 'L\'adjectif parle de « des tartes » (féminin pluriel) : on ajoute e et s, « salées ».'),
    C('a4-cui-203', 2, T, 'Ces', 'biscuit', 'biscuits', 'bretons sentent bon le beurre.', 'Après « ces », le nom est au pluriel, comme l\'adjectif « bretons » : « biscuits » prend un s.'),
    C('a4-cui-204', 2, T, 'Le glacier tend aux enfants des cornets', 'géant', 'géants', '.', 'L\'adjectif parle de « des cornets » (masculin pluriel) : on ajoute un s, « géants ».'),
    C('a4-cui-205', 2, T, 'Sur la table, une', 'assiette', 'assiette', 'creuse attend la soupe chaude.', 'Après « une », il n\'y a qu\'une seule assiette : le nom reste au singulier, sans s.'),
    C('a4-cui-206', 2, T, 'Mon père achète des', 'poisson', 'poissons', 'frais au marché du port.', 'Après « des », le nom est au pluriel : « poisson » prend un s, « poissons ».'),
    C('a4-cui-207', 2, T, 'Les cuisiniers chinois font sauter des légumes', 'croquant', 'croquants', 'dans un wok.', 'L\'adjectif parle de « des légumes » (masculin pluriel) : on ajoute un s, « croquants ».'),
    C('a4-cui-208', 2, T, 'Le primeur vend des mangues', 'juteux', 'juteuses', 'et parfumées.', 'L\'adjectif parle de « des mangues » (féminin pluriel) : « juteux » devient « juteuses ».'),
    C('a4-cui-209', 2, T, 'Le boulanger pose les', 'pain', 'pains', 'chauds sur une grille.', 'Après « les », le nom est au pluriel, comme l\'adjectif « chauds » : « pains » prend un s.'),
    C('a4-cui-210', 2, T, 'Ma grand-mère range ses ustensiles', 'brillant', 'brillants', 'dans un tiroir.', 'L\'adjectif parle de « ses ustensiles » (masculin pluriel) : on ajoute un s, « brillants ».'),
    // Palier 3 : saisie, verbe avec un sujet complexe
    C('a4-cui-301', 3, T, 'Les fraises du marché', 'sentir', 'sentent', 'bon le soleil.', 'Le sujet est « les fraises du marché », dont le chef est « les fraises », au pluriel : elles sentent.'),
    C('a4-cui-302', 3, T, 'Le groupe des cuisiniers', 'préparer', 'prépare', 'un grand buffet.', 'Le chef du sujet est « le groupe », au singulier, pas « des cuisiniers » : il prépare.'),
    C('a4-cui-303', 3, T, 'La boîte à biscuits de Mamie', 'contenir', 'contient', 'des sablés au beurre.', 'Le chef du sujet est « la boîte », au singulier : le verbe contenir se termine par -t, elle contient.'),
    C('a4-cui-304', 3, T, 'Les recettes de mon carnet', 'venir', 'viennent', 'de plusieurs pays.', 'Le chef du sujet est « les recettes », au pluriel, pas « mon carnet » : elles viennent.'),
    C('a4-cui-305', 3, T, 'Le panier de pommes', 'peser', 'pèse', 'presque deux kilos.', 'Le chef du sujet est « le panier », au singulier, pas « pommes » : il pèse, avec un accent grave.'),
    C('a4-cui-306', 3, T, 'Les élèves de l\'atelier de cuisine', 'apprendre', 'apprennent', 'à faire des crêpes.', 'Le chef du sujet est « les élèves », au pluriel : le verbe apprendre devient « apprennent ».'),
    C('a4-cui-307', 3, T, 'La soupe aux légumes du potager', 'mijoter', 'mijote', 'sur le feu.', 'Le chef du sujet est « la soupe », au singulier, pas « légumes » : elle mijote.'),
    C('a4-cui-308', 3, T, 'Les épices de ce plat indien', 'colorer', 'colorent', 'le riz en jaune.', 'Le chef du sujet est « les épices », au pluriel, pas « ce plat » : elles colorent.'),
    C('a4-cui-309', 3, T, 'Le jus de ces oranges', 'être', 'est', 'très sucré.', 'Le chef du sujet est « le jus », au singulier, pas « ces oranges » : le verbe être donne « est ».'),
    C('a4-cui-310', 3, T, 'Les tartines de confiture de fraise', 'faire', 'font', 'le bonheur des enfants au goûter.', 'Le chef du sujet est « les tartines », au pluriel : le verbe faire devient « font ».'),
    // Palier 4 : saisie, pièges mélangés
    C('a4-cui-401', 4, T, 'Au fond du jardin', 'pousser', 'poussent', 'des pieds de tomates.', 'Le sujet « des pieds de tomates » est placé après le verbe, et il est au pluriel : on écrit « poussent ».'),
    C('a4-cui-402', 4, T, 'Aucune des', 'recette', 'recettes', 'de ce livre ne demande de four.', '« Aucune » est au singulier, mais le petit mot « des » annonce plusieurs recettes : le nom prend un s, « recettes ».'),
    C('a4-cui-403', 4, T, 'Chaque cuisinier de l\'équipe', 'porter', 'porte', 'une toque blanche.', 'Le sujet commence par « chaque cuisinier », au singulier : le verbe se termine par -e, il porte.'),
    C('a4-cui-404', 4, T, 'Le pain et la brioche sont encore', 'chaud', 'chauds', '.', '« Le pain » (masculin) et « la brioche » (féminin) vont ensemble : l\'adjectif est au masculin pluriel.'),
    C('a4-cui-405', 4, T, 'La plupart des invités', 'reprendre', 'reprennent', 'du gâteau au chocolat.', 'Après « la plupart des », le verbe s\'accorde avec le nom qui suit, « invités », au pluriel : ils reprennent.'),
    C('a4-cui-406', 4, T, 'Mon frère et moi', 'préparer', 'préparons', 'le petit déjeuner du dimanche.', '« Mon frère et moi », cela fait « nous » : le verbe se termine par -ons, nous préparons.'),
    C('a4-cui-407', 4, T, 'Ces gâteaux, les invités les', 'dévorer', 'dévorent', 'en quelques minutes.', 'Le dernier « les » n\'est pas le sujet ; le sujet est « les invités », au pluriel : ils dévorent.'),
    C('a4-cui-408', 4, T, 'Les crêpes que', 'préparer', 'prépare', 'Papa sont délicieuses.', 'Le sujet de ce verbe est « Papa », placé juste après : il est au singulier, Papa prépare.'),
    C('a4-cui-409', 4, T, 'Les légumes de ce potager semblent très', 'beau', 'beaux', '.', 'Après « semblent », l\'adjectif parle de « les légumes » (masculin pluriel) : « beau » devient « beaux ».'),
    C('a4-cui-410', 4, T, 'Ces trois grands', 'plateau', 'plateaux', 'de fromages viennent de la ferme.', 'Le petit mot « ces » et le nombre « trois » annoncent le pluriel, et -eau prend un x : « plateaux ».')
  ]);
})();
