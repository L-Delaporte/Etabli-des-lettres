/** Thème histoire : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'histoire';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 (QCM) : pluriels en s, -eau et -eu en x, -al en -aux, et deux singuliers
    P('a1-his-101', 1, T, 'Les hommes de la préhistoire allument des', 'feu', 'feux', 'pour se réchauffer.', 'Après « des », le nom est au pluriel : « feu » finit par -eu, il prend un x, des feux.', ['feus', 'feu', 'feuxs']),
    P('a1-his-102', 1, T, 'Sur une paroi de Lascaux, on voit un', 'cheval', 'cheval', 'peint en jaune et en noir.', 'Le petit mot devant le nom est « un » : il n\'y a qu\'un seul cheval, le nom reste au singulier.', ['chevaux', 'chevals', 'chevaus']),
    P('a1-his-103', 1, T, 'Dans les villages gaulois, les', 'forgeron', 'forgerons', 'fabriquent des outils en fer.', 'Le petit mot « les » annonce plusieurs forgerons : le nom prend un s, comme la plupart des noms.', ['forgeron', 'forgeronx', 'forgeronent']),
    P('a1-his-104', 1, T, 'Le roi François Ier fait bâtir des', 'château', 'châteaux', 'au bord de la Loire.', 'Après « des », le nom est au pluriel : les noms en -eau prennent un x, des châteaux.', ['châteaus', 'château', 'châteauxs']),
    P('a1-his-105', 1, T, 'Au Moyen Âge, des', 'moine', 'moines', 'recopient les livres à la main.', 'Le petit mot « des » montre qu\'il y en a plusieurs : « moine » prend un s au pluriel.', ['moine', 'moinex', 'moinent']),
    P('a1-his-106', 1, T, 'Au milieu du village gaulois, le', 'chef', 'chef', 'réunit les habitants.', 'Le petit mot devant le nom est « le » : il s\'agit d\'un seul chef, donc pas de s.', ['chefs', 'chefx', 'chefent']),
    P('a1-his-107', 1, T, 'Les', 'cathédrale', 'cathédrales', 'gothiques ont de grands vitraux colorés.', 'Après « les », le nom « cathédrale » est au pluriel : il prend un s, des cathédrales.', ['cathédrale', 'cathédralex', 'cathédralent']),
    P('a1-his-108', 1, T, 'Les Grecs fêtent leurs dieux avec des', 'jeu', 'jeux', 'et des concours de chant.', 'Le petit mot « des » annonce le pluriel : « jeu » finit par -eu, il prend donc un x, des jeux.', ['jeus', 'jeu', 'jeuxs']),
    P('a1-his-109', 1, T, 'Les Gaulois savent travailler les', 'métal', 'métaux', 'comme le fer et le bronze.', 'Après « les », le nom est au pluriel : les noms en -al font -aux, un métal, des métaux.', ['métals', 'métal', 'métauxs']),
    P('a1-his-110', 1, T, 'Les', 'tableau', 'tableaux', 'de Léonard de Vinci sont célèbres dans le monde entier.', 'Le petit mot « les » annonce plusieurs tableaux : les noms en -eau prennent un x au pluriel.', ['tableaus', 'tableau', 'tableauxs']),
    // Palier 2 (saisie) : s régulier, -eau, -eu, -au en x
    P('a1-his-201', 2, T, 'Aux foires de Champagne, les', 'marchand', 'marchands', 'arrivent de toute l\'Europe avec leurs étoffes.', 'Après « les », le nom « marchand » est au pluriel : on ajoute simplement un s, des marchands.'),
    P('a1-his-202', 2, T, 'Les Vikings sont d\'habiles', 'navigateur', 'navigateurs', 'qui atteignent l\'Islande.', '« D\'habiles », au pluriel, annonce plusieurs navigateurs : le nom prend un s au pluriel.'),
    P('a1-his-203', 2, T, 'Au musée du Louvre, on admire les', 'joyau', 'joyaux', 'de la couronne de France.', 'Après « les », le nom est au pluriel : les noms en -au prennent un x, un joyau, des joyaux.'),
    P('a1-his-204', 2, T, 'Marie Curie travaille avec ses', 'élève', 'élèves', 'dans son laboratoire parisien.', 'Le petit mot « ses » montre qu\'il y a plusieurs élèves : le nom prend un s.'),
    P('a1-his-205', 2, T, 'À la cour de Louis XIV, les hommes portent des perruques aux longs', 'cheveu', 'cheveux', 'bouclés.', 'Après « aux longs », le nom est au pluriel : « cheveu » finit par -eu, il prend un x, des cheveux.'),
    P('a1-his-206', 2, T, 'Au XIXe siècle, des', 'bateau', 'bateaux', 'à vapeur traversent l\'océan Atlantique.', 'Le petit mot « des » annonce le pluriel : les noms en -eau prennent un x, des bateaux.'),
    P('a1-his-207', 2, T, 'Dans les jardins de Versailles, la ménagerie du roi abrite des', 'oiseau', 'oiseaux', 'venus de pays lointains.', 'Après « des », le nom « oiseau » est au pluriel : il finit par -eau, il prend un x, des oiseaux.'),
    P('a1-his-208', 2, T, 'En 1783, la première montgolfière habitée emporte deux', 'passager', 'passagers', 'dans le ciel de Paris.', 'Le mot « deux » annonce plusieurs passagers : le nom prend un s au pluriel.'),
    P('a1-his-209', 2, T, 'En Chine, les artistes peignent des paysages sur de longs', 'rouleau', 'rouleaux', 'de soie.', 'Après « de longs », le nom est au pluriel : « rouleau » finit par -eau, il prend un x, des rouleaux.'),
    P('a1-his-210', 2, T, 'Les', 'bâtisseur', 'bâtisseurs', 'de cathédrales taillent la pierre avec patience.', 'Le petit mot « les » annonce plusieurs bâtisseurs : le nom prend un s, des bâtisseurs.'),
    // Palier 3 (saisie) : -al, -ail, -ou, noms invariables
    P('a1-his-301', 3, T, 'En Inde, de grands', 'festival', 'festivals', 'colorés célèbrent la lumière en automne.', 'Après « de grands », le nom est au pluriel : « festival » fait partie des exceptions en -al, il prend un s.'),
    P('a1-his-302', 3, T, 'Gustave Eiffel dirige les', 'travail', 'travaux', 'de sa tour entre 1887 et 1889.', 'Après « les », le nom est au pluriel : « travail » fait partie des mots en -ail qui font -aux, des travaux.'),
    P('a1-his-303', 3, T, 'Les enlumineurs peignent mille', 'détail', 'détails', 'dans les marges des manuscrits.', 'Après « mille », le nom est au pluriel : « détail » prend simplement un s, comme la plupart des mots en -ail.'),
    P('a1-his-304', 3, T, 'Les Gaulois portent des', 'bijou', 'bijoux', 'en or, comme le torque autour du cou.', 'Il y a plusieurs bijoux : « bijou » est l\'un des sept mots en -ou qui prennent un x.'),
    P('a1-his-305', 3, T, 'Dans les charpentes des vieux châteaux, des', 'hibou', 'hiboux', 'font parfois leur nid.', 'Après « des », le nom est au pluriel : « hibou » est l\'un des sept mots en -ou qui prennent un x.'),
    P('a1-his-306', 3, T, 'Les hommes de la préhistoire taillent des', 'caillou', 'cailloux', 'pour fabriquer leurs premiers outils.', 'Le petit mot « des » annonce le pluriel : « caillou » est l\'un des sept mots en -ou qui prennent un x.'),
    P('a1-his-307', 3, T, 'Pour planter les poteaux de leurs maisons, les Gaulois creusent des', 'trou', 'trous', 'dans le sol.', 'Après « des », le nom est au pluriel : « trou » ne fait pas partie des sept mots en -ou avec x, il prend un s.'),
    P('a1-his-308', 3, T, 'Marie Curie reçoit deux', 'prix', 'prix', 'Nobel, en physique puis en chimie.', 'Il y a deux prix, mais le nom finit déjà par x : il ne change pas au pluriel.'),
    P('a1-his-309', 3, T, 'Sous Louis XIV, le château de Versailles accueille de grands', 'bal', 'bals', 'costumés.', 'Après « de grands », le nom est au pluriel : « bal » fait partie des exceptions en -al, il prend un s.'),
    P('a1-his-310', 3, T, 'Au XIXe siècle, les', 'journal', 'journaux', 'racontent chaque jour les nouvelles inventions.', 'Après « les », le nom est au pluriel : « journal » suit la règle des noms en -al, qui font -aux.'),
    // Palier 4 (saisie) : nombres, petit mot éloigné, œil, chaque et aucun
    P('a1-his-401', 4, T, 'Le portrait de la Joconde semble suivre les visiteurs des', 'œil', 'yeux', '.', '« Des » (de + les) annonce le pluriel, et « œil » change complètement pour devenir « yeux ».'),
    P('a1-his-402', 4, T, 'Pour observer la Lune dans sa lunette, Galilée ferme un', 'œil', 'œil', '.', 'Le petit mot devant le nom est « un » : Galilée ferme un seul œil, le nom reste au singulier.'),
    P('a1-his-403', 4, T, 'Léonard de Vinci a plus d\'une', 'idée', 'idée', 'en tête : machines volantes, ponts ou tableaux.', 'Après « plus d\'une », le nom reste au singulier, même s\'il y a plusieurs idées : il s\'accorde avec « une ».'),
    P('a1-his-404', 4, T, 'Le château de Versailles compte plus d\'un millier de', 'fenêtre', 'fenêtres', '.', 'Le mot « un » est un piège : « un millier » veut dire environ mille, il y a donc plusieurs fenêtres, avec un s.'),
    P('a1-his-405', 4, T, 'Les plus célèbres', 'peintre', 'peintres', 'impressionnistes exposent ensemble à Paris en 1874.', 'Le petit mot « les » est un peu loin, mais il commande le nom : « peintre » prend un s.'),
    P('a1-his-406', 4, T, 'Ces deux immenses', 'rideau', 'rideaux', 'de velours rouge s\'ouvrent sur la scène de la Comédie-Française.', 'Le petit mot « ces » est séparé du nom par « deux immenses » : le nom est au pluriel et prend un x.'),
    P('a1-his-407', 4, T, 'En 1889, aucun', 'monument', 'monument', 'au monde n\'est aussi haut que la tour Eiffel.', 'Après « aucun », le nom reste au singulier : « aucun » veut dire « pas un seul ».'),
    P('a1-his-408', 4, T, 'Au Moyen Âge, chaque', 'corporation', 'corporation', 'réunit les artisans d\'un même métier.', 'Après « chaque », le nom reste toujours au singulier : on parle des corporations une par une.'),
    P('a1-his-409', 4, T, 'En Grèce, le théâtre d\'Épidaure a été construit il y a plus de deux mille trois cents', 'an', 'ans', '.', '« Mille » ne prend jamais de s, mais le nom qui suit le nombre est bien au pluriel : deux mille trois cents ans.'),
    P('a1-his-410', 4, T, 'Le château de Chambord a de nombreux escaliers : chacun de ses', 'escalier', 'escaliers', 'mène à une autre partie du château.', 'Attention, « chacun de » n\'est pas « chaque » : on choisit un escalier parmi plusieurs, donc « ses escaliers » reste au pluriel.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 (QCM) : les quatre formes de l'adjectif
    A('a2-his-101', 1, T, 'Au Moyen Âge, les dames portent des robes', 'brodé', 'brodées', 'de fils d\'or.', 'L\'adjectif parle des « robes » (féminin pluriel) : on ajoute un e et un s, brodées.', ['brodé', 'brodée', 'brodés']),
    A('a2-his-102', 1, T, 'Louis XIV est un roi', 'élégant', 'élégant', 'qui aime la danse.', 'L\'adjectif parle d\'« un roi » (masculin singulier) : il garde sa forme de départ, élégant.', ['élégante', 'élégants', 'élégantes']),
    A('a2-his-103', 1, T, 'Les Gaulois portent des pantalons', 'appelé', 'appelés', 'braies.', 'L\'adjectif parle des « pantalons » (masculin pluriel) : on ajoute seulement un s, appelés.', ['appelé', 'appelée', 'appelées']),
    A('a2-his-104', 1, T, 'Le Parthénon est un temple', 'grec', 'grec', 'dédié à la déesse Athéna.', 'L\'adjectif parle d\'« un temple » (masculin singulier) : pas de e ni de s, grec.', ['grecque', 'grecs', 'grecques']),
    A('a2-his-105', 1, T, 'Les vitraux de Chartres ont des reflets', 'bleu', 'bleus', 'très célèbres.', 'L\'adjectif parle des « reflets » (masculin pluriel) : on ajoute un s, bleus.', ['bleu', 'bleue', 'bleues']),
    A('a2-his-106', 1, T, 'Lascaux est une grotte', 'orné', 'ornée', 'de peintures.', 'L\'adjectif parle d\'« une grotte » (féminin singulier) : on ajoute un e, ornée.', ['orné', 'ornés', 'ornées']),
    A('a2-his-107', 1, T, 'Notre-Dame de Paris a une façade', 'sculpté', 'sculptée', 'avec soin.', 'L\'adjectif parle d\'« une façade » (féminin singulier) : on ajoute un e, sculptée.', ['sculpté', 'sculptés', 'sculptées']),
    A('a2-his-108', 1, T, 'Le Roi-Soleil porte une perruque', 'bouclé', 'bouclée', 'qui tombe sur ses épaules.', 'L\'adjectif parle d\'« une perruque » (féminin singulier) : on ajoute un e, bouclée.', ['bouclé', 'bouclés', 'bouclées']),
    A('a2-his-109', 1, T, 'Au Japon, le château de Himeji a une silhouette', 'élégant', 'élégante', 'et blanche.', 'L\'adjectif parle d\'« une silhouette » (féminin singulier) : on ajoute un e, élégante.', ['élégant', 'élégants', 'élégantes']),
    A('a2-his-110', 1, T, 'Les Vikings sont des navigateurs', 'expérimenté', 'expérimentés', 'qui lisent le ciel et la mer.', 'L\'adjectif parle des « navigateurs » (masculin pluriel) : on ajoute un s, expérimentés.', ['expérimenté', 'expérimentée', 'expérimentées']),
    // Palier 2 (saisie) : féminin en +e, pluriel en +s
    A('a2-his-201', 2, T, 'Les calligraphes chinois tracent des caractères', 'soigné', 'soignés', 'avec un pinceau.', 'L\'adjectif parle des « caractères » (masculin pluriel) : on ajoute un s, soignés.'),
    A('a2-his-202', 2, T, 'Les Mayas observent les étoiles', 'brillant', 'brillantes', 'pour régler leur calendrier.', 'L\'adjectif parle des « étoiles » (féminin pluriel) : on ajoute un e et un s, brillantes.'),
    A('a2-his-203', 2, T, 'Les jardins de Le Nôtre ont des bassins', 'orné', 'ornés', 'de statues dorées.', 'L\'adjectif parle des « bassins » (masculin pluriel) : on ajoute un s, ornés.'),
    A('a2-his-204', 2, T, 'En 1909, Louis Blériot traverse la Manche à bord d\'une machine', 'volant', 'volante', 'très légère.', 'L\'adjectif parle d\'« une machine » (féminin singulier) : on ajoute un e, volante.'),
    A('a2-his-205', 2, T, 'Le Mont-Saint-Michel est un rocher', 'entouré', 'entouré', 'par la mer à marée haute.', 'L\'adjectif parle d\'« un rocher » (masculin singulier) : il garde sa forme de départ, entouré.'),
    A('a2-his-206', 2, T, 'Au XVIIIe siècle, les salons parisiens accueillent des conversations', 'brillant', 'brillantes', 'sur les sciences et les arts.', 'L\'adjectif parle des « conversations » (féminin pluriel) : on ajoute un e et un s, brillantes.'),
    A('a2-his-207', 2, T, 'La statue de la Liberté a pris une couleur', 'vert', 'verte', 'à cause de son cuivre.', 'L\'adjectif de couleur parle d\'« une couleur » (féminin singulier) : on ajoute un e, verte.'),
    A('a2-his-208', 2, T, 'Au Moyen Âge, les foires de Champagne attirent des foules', 'important', 'importantes', 'de marchands et de curieux.', 'L\'adjectif parle des « foules » (féminin pluriel) : on ajoute un e et un s, importantes.'),
    A('a2-his-209', 2, T, 'Molière écrit des dialogues', 'amusant', 'amusants', 'pour Monsieur Jourdain.', 'L\'adjectif parle des « dialogues » (masculin pluriel) : on ajoute un s, amusants.'),
    A('a2-his-210', 2, T, 'Versailles possède une galerie aux miroirs', 'étincelant', 'étincelants', 'appelée la galerie des Glaces.', 'L\'adjectif parle des « miroirs » (masculin pluriel), pas de la galerie : on ajoute un s, étincelants.'),
    // Palier 3 (saisie) : féminins et pluriels irréguliers
    A('a2-his-301', 3, T, 'La Sainte-Chapelle est une église', 'merveilleux', 'merveilleuse', 'aux murs presque entièrement faits de vitraux.', 'L\'adjectif parle d\'« une église » (féminin singulier) : -eux devient -euse, merveilleuse.'),
    A('a2-his-302', 3, T, 'Les frères Montgolfier fabriquent leur ballon avec des toiles', 'léger', 'légères', 'doublées de papier.', 'L\'adjectif parle des « toiles » (féminin pluriel) : -er devient -ère, puis on ajoute un s, légères.'),
    A('a2-his-303', 3, T, 'La soie fabriquée en Chine est très', 'doux', 'douce', 'au toucher.', 'L\'adjectif parle de « la soie » (féminin singulier) : « doux » devient « douce » au féminin.'),
    A('a2-his-304', 3, T, 'Le château de Chenonceau a une façade', 'blanc', 'blanche', 'qui se reflète dans le Cher.', 'L\'adjectif parle d\'« une façade » (féminin singulier) : « blanc » devient « blanche » au féminin.'),
    A('a2-his-305', 3, T, 'La Grande Muraille de Chine est une construction très', 'long', 'longue', '.', 'L\'adjectif parle d\'« une construction » (féminin singulier) : « long » devient « longue », avec un u.'),
    A('a2-his-306', 3, T, 'Les marchandes', 'gentil', 'gentilles', 'de la foire offrent du pain d\'épices aux enfants.', 'L\'adjectif parle des « marchandes » (féminin pluriel) : « gentil » double son l au féminin, gentilles.'),
    A('a2-his-307', 3, T, 'Les moines copistes dessinent de', 'beau', 'belles', 'lettres dorées au début des pages.', 'L\'adjectif parle des « lettres » (féminin pluriel) : « beau » devient « belle », puis prend un s.'),
    A('a2-his-308', 3, T, 'Dans une', 'vieux', 'vieille', 'abbaye, un moine prépare l\'encre de la journée.', 'L\'adjectif parle d\'« une abbaye » (féminin singulier) : « vieux » devient « vieille » au féminin.'),
    A('a2-his-309', 3, T, 'Les', 'principal', 'principaux', 'châteaux de la Loire attirent des visiteurs du monde entier.', 'L\'adjectif parle des « châteaux » (masculin pluriel) : les adjectifs en -al font -aux, principaux.'),
    A('a2-his-310', 3, T, 'À l\'école de Jules Ferry, chaque élève écrit sur une ardoise', 'neuf', 'neuve', 'à la rentrée.', 'L\'adjectif parle d\'« une ardoise » (féminin singulier) : « neuf » devient « neuve » au féminin.'),
    // Palier 4 (saisie) : attribut, adjectif éloigné ou placé avant, masculin et féminin ensemble
    A('a2-his-401', 4, T, 'Après la moisson, les granges du château deviennent', 'plein', 'pleines', 'de blé doré.', 'Après « deviennent », l\'adjectif parle des « granges » (féminin pluriel) : on ajoute e et s, pleines.'),
    A('a2-his-402', 4, T, 'Sur les vitraux de la cathédrale, les manteaux des rois sont', 'orange', 'orange', 'et bleus.', '« Orange » est aussi le nom d\'un fruit : comme adjectif de couleur, il reste invariable, alors que « bleu » s\'accorde.'),
    A('a2-his-403', 4, T, 'La rosace de la cathédrale de Chartres, au-dessus du grand portail, est', 'grand', 'grande', 'et pleine de couleurs.', 'Après « est », l\'adjectif parle de « la rosace » (féminin singulier), loin devant : on ajoute un e.'),
    A('a2-his-404', 4, T, 'Les falaises que Blériot aperçoit en arrivant près de Douvres sont', 'blanc', 'blanches', 'comme de la craie.', 'L\'adjectif parle des « falaises » (féminin pluriel), loin au début : blanc devient blanche, avec un s.'),
    A('a2-his-405', 4, T, 'Les', 'premier', 'premiers', 'films des frères Lumière sont projetés à Paris en 1895.', 'L\'adjectif est placé avant le nom « films » (masculin pluriel) : il prend un s, premiers.'),
    A('a2-his-406', 4, T, 'Pierre et Marie Curie sont', 'passionné', 'passionnés', 'par la science.', 'Un masculin (Pierre) et un féminin (Marie) ensemble : l\'adjectif va au masculin pluriel, passionnés.'),
    A('a2-his-407', 4, T, 'Dans Les Trois Mousquetaires, le roi et la reine sont', 'entouré', 'entourés', 'de mousquetaires et de gardes.', 'Un masculin (le roi) et un féminin (la reine) ensemble : l\'adjectif se met au masculin pluriel, entourés.'),
    A('a2-his-408', 4, T, 'Le Mont-Saint-Michel et la cathédrale de Chartres sont des constructions', 'fabuleux', 'fabuleuses', 'du Moyen Âge.', 'L\'adjectif parle de « constructions » (féminin pluriel), le nom juste devant : -eux devient -euses.'),
    A('a2-his-409', 4, T, 'Du haut de la tour de Pise, les maisons de la ville semblent', 'petit', 'petites', 'comme des jouets.', 'Après « semblent », l\'adjectif parle des « maisons » (féminin pluriel) : on ajoute e et s, petites.'),
    A('a2-his-410', 4, T, 'Les', 'nombreux', 'nombreuses', 'inventions de Léonard de Vinci remplissent ses carnets.', 'L\'adjectif est placé avant le nom « inventions » (féminin pluriel) : -eux devient -euses.')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 (QCM) : sujet juste devant le verbe
    V('a3-his-101', 1, T, 'Les moines', 'copier', 'copient', 'les livres à la main.', '« Les moines » est au pluriel (ils) : le verbe prend -ent, ils copient.', ['copie', 'copies', 'copier']),
    V('a3-his-102', 1, T, 'Louis Braille', 'inventer', 'invente', 'une écriture en points en relief.', 'Le sujet « Louis Braille » est au singulier (il) : le verbe finit par -e, il invente.', ['inventes', 'inventent', 'inventer']),
    V('a3-his-103', 1, T, 'Tu', 'visiter', 'visites', 'le château de Chambord avec ta classe.', 'Le sujet est « tu » : le verbe prend un s à la fin, tu visites.', ['visite', 'visitent', 'visiter']),
    V('a3-his-104', 1, T, 'Nous', 'admirer', 'admirons', 'les palais de l\'Inde.', 'Le sujet est « nous » : le verbe se termine par -ons, nous admirons.', ['admirer', 'admirez', 'admirent']),
    V('a3-his-105', 1, T, 'Vous', 'écouter', 'écoutez', 'une pièce de Molière.', 'Le sujet est « vous » : le verbe se termine par -ez, vous écoutez.', ['écouter', 'écoutes', 'écoutent']),
    V('a3-his-106', 1, T, 'Les Vikings', 'explorer', 'explorent', 'les mers du Nord.', '« Les Vikings » est au pluriel (ils) : le verbe prend -ent, ils explorent.', ['explore', 'explores', 'explorer']),
    V('a3-his-107', 1, T, 'Je', 'dessiner', 'dessine', 'la tour Eiffel dans mon cahier.', 'Le sujet est « je » : le verbe en -er se termine par -e, je dessine.', ['dessines', 'dessinent', 'dessiner']),
    V('a3-his-108', 1, T, 'Le forgeron', 'frapper', 'frappe', 'le fer rouge sur l\'enclume.', 'Le sujet « le forgeron » est au singulier (il) : le verbe finit par -e, il frappe.', ['frappes', 'frappent', 'frapper']),
    V('a3-his-109', 1, T, 'Les Incas', 'cultiver', 'cultivent', 'la pomme de terre dans les Andes.', '« Les Incas » est au pluriel (ils) : le verbe prend -ent, ils cultivent.', ['cultive', 'cultives', 'cultiver']),
    V('a3-his-110', 1, T, 'En Chine, on', 'fabriquer', 'fabrique', 'du papier depuis très longtemps.', 'Le sujet est « on », qui se conjugue comme « il » : le verbe finit par -e, on fabrique.', ['fabriques', 'fabriquent', 'fabriquer']),
    // Palier 2 (saisie) : verbes en -er avec tous les sujets
    V('a3-his-201', 2, T, 'Je', 'compter', 'compte', 'les marches d\'une grande pyramide maya.', 'Le sujet est « je » : le verbe en -er se termine par -e, je compte.'),
    V('a3-his-202', 2, T, 'Tu', 'déchiffrer', 'déchiffres', 'les lettres dorées d\'un vieux manuscrit.', 'Le sujet est « tu » : le verbe prend un s à la fin, tu déchiffres.'),
    V('a3-his-203', 2, T, 'Marie Curie aime la science : elle', 'étudier', 'étudie', 'le radium dans son laboratoire.', 'Le sujet est « elle », au singulier : le verbe en -er se termine par -e, elle étudie.'),
    V('a3-his-204', 2, T, 'On', 'raconter', 'raconte', 'que Saint Louis rendait la justice sous un chêne.', 'Le sujet « on » se conjugue comme « il » : le verbe se termine par -e, on raconte.'),
    V('a3-his-205', 2, T, 'Nous', 'imaginer', 'imaginons', 'la vie des enfants dans un village gaulois.', 'Le sujet est « nous » : le verbe se termine par -ons, nous imaginons.'),
    V('a3-his-206', 2, T, 'Vous', 'danser', 'dansez', 'le menuet comme à la cour de Louis XIV.', 'Le sujet est « vous » : le verbe se termine par -ez, vous dansez.'),
    V('a3-his-207', 2, T, 'Les maîtres verriers ont un grand talent : ils', 'assembler', 'assemblent', 'les morceaux de verre des vitraux.', 'Le sujet est « ils », au pluriel : le verbe prend -ent, même si on ne l\'entend pas.'),
    V('a3-his-208', 2, T, 'Les dames de la cour aiment la musique : elles', 'chanter', 'chantent', 'les airs de Lully.', 'Le sujet est « elles », au pluriel : le verbe prend -ent, elles chantent.'),
    V('a3-his-209', 2, T, 'Le savant Louis Pasteur', 'observer', 'observe', 'des cristaux au microscope.', 'Le sujet « le savant Louis Pasteur » est au singulier (il) : le verbe finit par -e, il observe.'),
    V('a3-his-210', 2, T, 'Comme Bashō, les poètes japonais', 'composer', 'composent', 'des poèmes très courts appelés haïkus.', '« Les poètes japonais » est au pluriel (ils) : le verbe prend -ent, ils composent.'),
    // Palier 3 (saisie) : verbes fréquents des 2e et 3e groupes
    V('a3-his-301', 3, T, 'Chaque printemps, le marchand', 'partir', 'part', 'pour les foires de Champagne.', 'Le sujet « le marchand » est au singulier (il) : « partir » donne « il part », avec un t.'),
    V('a3-his-302', 3, T, 'Vous', 'vouloir', 'voulez', 'visiter Rome et ses fontaines ?', 'Le sujet est « vous » : le verbe « vouloir » se termine par -ez, vous voulez.'),
    V('a3-his-303', 3, T, 'Je', 'lire', 'lis', 'un roman de Jules Verne emprunté à la bibliothèque.', 'Le sujet est « je » : le verbe « lire » prend un s à la fin, je lis.'),
    V('a3-his-304', 3, T, 'Les élèves de l\'école de Jules Ferry', 'prendre', 'prennent', 'leur plume pour la dictée.', '« Les élèves » est au pluriel (ils) : « prendre » donne « ils prennent », avec deux n.'),
    V('a3-his-305', 3, T, 'Tu', 'pouvoir', 'peux', 'observer les montagnes de la Lune avec une lunette, comme Galilée.', 'Le sujet est « tu » : le verbe « pouvoir » se termine par un x, tu peux.'),
    V('a3-his-306', 3, T, 'Nous', 'voir', 'voyons', 'la Seine et tout Paris depuis le deuxième étage de la tour Eiffel.', 'Le sujet est « nous » : « voir » donne « nous voyons », avec un y et la terminaison -ons.'),
    V('a3-his-307', 3, T, 'Les châteaux japonais', 'avoir', 'ont', 'souvent des toits aux bords relevés.', '« Les châteaux japonais » est au pluriel (ils) : le verbe « avoir » donne « ils ont ».'),
    V('a3-his-308', 3, T, 'Le petit Mozart', 'grandir', 'grandit', 'dans une famille de musiciens.', 'Le sujet « le petit Mozart » est au singulier (il) : « grandir » donne « il grandit », avec un t.'),
    V('a3-his-309', 3, T, 'Les historiens', 'dire', 'disent', 'que Charlemagne s\'intéressait beaucoup aux écoles.', '« Les historiens » est au pluriel (ils) : « dire » donne « ils disent », avec -ent.'),
    V('a3-his-310', 3, T, 'Des visiteurs du monde entier', 'venir', 'viennent', 'admirer le Mont-Saint-Michel.', '« Des visiteurs » est au pluriel (ils) : « venir » donne « ils viennent », avec deux n.'),
    // Palier 4 (saisie) : inversion, éloignement, pronom complément, qui, deux sujets
    V('a3-his-401', 4, T, 'Le roi et toute sa cour', 'habiter', 'habitent', 'dans le château de Versailles.', 'Qui est-ce qui habite là ? « Le roi et toute sa cour » : deux sujets réunis par « et », c\'est un pluriel, donc -ent.'),
    V('a3-his-402', 4, T, 'Sur le Grand Canal de Venise', 'glisser', 'glisse', 'une longue gondole noire.', 'Qui est-ce qui glisse ? « une longue gondole noire », placée après le verbe : singulier, donc elle glisse.'),
    V('a3-his-403', 4, T, 'Les vitraux de la cathédrale', 'permettre', 'permettent', 'de raconter des histoires en images.', 'Le sujet est « les vitraux », pas « la cathédrale » : il est au pluriel, donc ils permettent.'),
    V('a3-his-404', 4, T, 'La collection des tableaux du Louvre', 'enchanter', 'enchante', 'les visiteurs.', 'Le sujet est « la collection », pas « les tableaux » : il est au singulier, donc elle enchante.'),
    V('a3-his-405', 4, T, 'Louis XIV admire Molière et le', 'protéger', 'protège', 'pendant de longues années.', '« le » est devant le verbe, mais ce n\'est pas le sujet : le sujet est « Louis XIV », il protège.'),
    V('a3-his-406', 4, T, 'Au musée, les guides nous', 'expliquer', 'expliquent', 'les peintures de la grotte de Lascaux.', '« nous » n\'est pas le sujet ici : le sujet est « les guides », au pluriel, donc ils expliquent.'),
    V('a3-his-407', 4, T, 'J\'aime les vitraux de Chartres et je les', 'regarder', 'regarde', 'longtemps.', '« les » est devant le verbe, mais le sujet est « je » : pas de -ent, je regarde.'),
    V('a3-his-408', 4, T, 'J\'admire les bâtisseurs qui', 'tailler', 'taillent', 'les pierres des cathédrales.', '« qui » remplace « les bâtisseurs », au pluriel : le verbe prend -ent, ils taillent.'),
    V('a3-his-409', 4, T, 'Niépce est l\'inventeur qui', 'faire', 'fait', 'l\'une des premières photographies.', '« qui » remplace « l\'inventeur », au singulier : « faire » donne « il fait ».'),
    V('a3-his-410', 4, T, 'Auguste et Louis Lumière', 'filmer', 'filment', 'la sortie de leur usine à Lyon.', 'Deux sujets, « Auguste et Louis Lumière », cela fait « ils » : le verbe prend -ent, ils filment.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 (QCM) : nom, adjectif ou verbe
    C('a4-his-101', 1, T, 'Les Romains installent des', 'fontaine', 'fontaines', 'dans les villes de Gaule.', 'Le petit mot « des » commande le nom : il y a plusieurs fontaines, donc on ajoute un s.', ['fontaine', 'fontainex', 'fontainent']),
    C('a4-his-102', 1, T, 'La Renaissance est une époque', 'brillant', 'brillante', 'pour les arts.', 'L\'adjectif parle d\'« une époque » (féminin singulier) : on ajoute un e, brillante.', ['brillant', 'brillants', 'brillantes']),
    C('a4-his-103', 1, T, 'Au Japon, les haïkus', 'être', 'sont', 'des poèmes de trois vers.', 'Le sujet « les haïkus » est au pluriel (ils) : le verbe « être » donne « ils sont ».', ['est', 'es', 'être']),
    C('a4-his-104', 1, T, 'Sur la charrette du marchand gaulois, il y a six', 'tonneau', 'tonneaux', 'en bois.', 'Après « six », le nom est au pluriel : les noms en -eau prennent un x, des tonneaux.', ['tonneaus', 'tonneau', 'tonneauxs']),
    C('a4-his-105', 1, T, 'Le pont du Gard est si', 'haut', 'haut', 'que les visiteurs lèvent la tête.', 'L\'adjectif parle du « pont » (masculin singulier) : il garde sa forme de départ, haut.', ['haute', 'hauts', 'hautes']),
    C('a4-his-106', 1, T, 'Nous', 'finir', 'finissons', 'la visite du château de Versailles.', 'Le sujet est « nous » : « finir » donne « nous finissons », avec -iss- et -ons.', ['finisons', 'finissent', 'finir']),
    C('a4-his-107', 1, T, 'Avant le train, les diligences sont tirées par des', 'cheval', 'chevaux', '.', 'Le petit mot « des » annonce le pluriel : « cheval » finit par -al, il devient « chevaux ».', ['chevals', 'cheval', 'chevaus']),
    C('a4-his-108', 1, T, 'Les tours du château de Chambord sont', 'rond', 'rondes', 'et coiffées de toits pointus.', 'Après « sont », l\'adjectif parle des « tours » (féminin pluriel) : on ajoute e et s, rondes.', ['rond', 'ronde', 'ronds']),
    C('a4-his-109', 1, T, 'Vous', 'aller', 'allez', 'voir les copies des peintures de Lascaux.', 'Le sujet est « vous » : le verbe « aller » se termine par -ez, vous allez.', ['aller', 'vont', 'allons']),
    C('a4-his-110', 1, T, 'Chenonceau est le', 'château', 'château', 'des Dames.', 'Le petit mot devant le nom est « le » : il n\'y a qu\'un seul château, donc pas de x.', ['châteaux', 'châteaus', 'châteauxs']),
    // Palier 2 (saisie) : groupes nominaux complets
    C('a4-his-201', 2, T, 'Jacques Cartier navigue vers des', 'terre', 'terres', 'lointaines et inconnues.', 'Le petit mot « des » annonce le pluriel : le nom « terre » prend un s, comme ses adjectifs.'),
    C('a4-his-202', 2, T, 'Le château fort cache des', 'passage', 'passages', 'secrets sous ses murs épais.', 'Le petit mot « des » commande le nom : il y a plusieurs passages, on ajoute un s.'),
    C('a4-his-203', 2, T, 'Les rois de France portent des robes', 'bleu', 'bleues', 'semées de fleurs de lys.', 'L\'adjectif de couleur parle des « robes » (féminin pluriel) : on ajoute e et s, bleues.'),
    C('a4-his-204', 2, T, 'En Islande, les', 'saga', 'sagas', 'anciennes racontent les voyages des Vikings.', 'Le petit mot « les » annonce plusieurs sagas : le nom prend un s, des sagas anciennes.'),
    C('a4-his-205', 2, T, 'À Nîmes, les', 'arène', 'arènes', 'romaines accueillent aujourd\'hui des concerts.', 'Le petit mot « les » commande le nom : « arène » prend un s, comme l\'adjectif romaines.'),
    C('a4-his-206', 2, T, 'Le Machu Picchu se dresse sur une', 'haut', 'haute', 'montagne des Andes.', 'L\'adjectif, placé avant le nom, parle d\'« une montagne » (féminin singulier) : on ajoute un e.'),
    C('a4-his-207', 2, T, 'Au Moyen Âge, des', 'troubadour', 'troubadours', 'joyeux chantent des poèmes dans les châteaux.', 'Le petit mot « des » annonce le pluriel : le nom « troubadour » prend un s, des troubadours.'),
    C('a4-his-208', 2, T, 'Les cathédrales gothiques sont des églises', 'élancé', 'élancées', 'vers le ciel.', 'L\'adjectif parle d\'« églises » (féminin pluriel) : on ajoute un e et un s.'),
    C('a4-his-209', 2, T, 'Des', 'pinceau', 'pinceaux', 'très fins permettent aux enlumineurs de peindre de minuscules détails.', 'Le petit mot « des » annonce le pluriel : les noms en -eau prennent un x, des pinceaux.'),
    C('a4-his-210', 2, T, 'Les fêtes de Versailles offrent des soirées', 'joyeux', 'joyeuses', 'avec des feux d\'artifice.', 'L\'adjectif parle des « soirées » (féminin pluriel) : -eux devient -euses, joyeuses.'),
    // Palier 3 (saisie) : verbe avec un sujet complexe
    C('a4-his-301', 3, T, 'Les vitraux de la Sainte-Chapelle', 'éclairer', 'éclairent', 'la chapelle de mille couleurs.', 'Le sujet est « les vitraux », pas « la Sainte-Chapelle » : il est au pluriel, donc ils éclairent.'),
    C('a4-his-302', 3, T, 'Le groupe des encyclopédistes', 'rédiger', 'rédige', 'un immense ouvrage de savoir.', 'Le sujet est « le groupe », au singulier : le verbe finit par -e, il rédige.'),
    C('a4-his-303', 3, T, 'Le cortège des musiciens du roi', 'accompagner', 'accompagne', 'la promenade dans les jardins.', 'Le sujet est « le cortège », pas « les musiciens » : il est au singulier, donc il accompagne.'),
    C('a4-his-304', 3, T, 'Les colonnes du Parthénon', 'ressembler', 'ressemblent', 'à de grands troncs d\'arbre en marbre.', 'Le sujet est « les colonnes », au pluriel : le verbe prend -ent, elles ressemblent.'),
    C('a4-his-305', 3, T, 'Le chant des moines de l\'abbaye', 'résonner', 'résonne', 'sous les voûtes de pierre.', 'Le sujet est « le chant », au singulier, pas « les moines » : le verbe finit par -e, il résonne.'),
    C('a4-his-306', 3, T, 'Les dix-sept volumes de texte de l\'Encyclopédie', 'rassembler', 'rassemblent', 'les savoirs du XVIIIe siècle.', 'Le sujet est « les dix-sept volumes », au pluriel : le verbe prend -ent, ils rassemblent.'),
    C('a4-his-307', 3, T, 'Le four du village', 'cuire', 'cuit', 'le pain de tous les habitants.', 'Le sujet est « le four », au singulier : « cuire » donne « il cuit », avec un t.'),
    C('a4-his-308', 3, T, 'Les récits des grands explorateurs', 'parler', 'parlent', 'de terres et de peuples lointains.', 'Le sujet est « les récits », au pluriel : le verbe prend -ent, ils parlent.'),
    C('a4-his-309', 3, T, 'Les tuiles jaunes du palais impérial de Pékin', 'briller', 'brillent', 'au soleil.', 'Le sujet est « les tuiles », pas « le palais » : il est au pluriel, donc elles brillent.'),
    C('a4-his-310', 3, T, 'La douce mélodie des luths de la cour', 'endormir', 'endort', 'les jeunes princes.', 'Le sujet est « la douce mélodie », au singulier, pas « des luths » : « endormir » donne « elle endort ».'),
    // Palier 4 (saisie) : pièges mélangés
    C('a4-his-401', 4, T, 'Sous les arcades de la place des Vosges', 'flâner', 'flânent', 'les Parisiens.', 'Qui est-ce qui flâne ? « Les Parisiens », placés après le verbe : pluriel, donc ils flânent.'),
    C('a4-his-402', 4, T, 'Dans un petit atelier de Paris', 'vivre', 'vit', 'une jeune apprentie verrière.', 'Qui est-ce qui vit là ? « Une jeune apprentie », placée après le verbe : singulier, donc elle vit.'),
    C('a4-his-403', 4, T, 'Chaque famille maya', 'cultiver', 'cultive', 'son champ de maïs.', 'Après « chaque », le sujet est au singulier : le verbe finit par -e, elle cultive.'),
    C('a4-his-404', 4, T, 'Le jardinier et la fleuriste de Versailles sont', 'fier', 'fiers', 'de leurs parterres.', 'Un masculin (le jardinier) et un féminin (la fleuriste) ensemble : l\'adjectif va au masculin pluriel, fiers.'),
    C('a4-his-405', 4, T, 'Les colonnes des temples grecs sont hautes et', 'fin', 'fines', '.', 'Les deux adjectifs parlent des « colonnes » (féminin pluriel) : comme hautes, on écrit fines.'),
    C('a4-his-406', 4, T, 'Les leçons que Léonard de Vinci donne à ses élèves', 'aider', 'aident', 'les jeunes peintres à progresser.', 'Le sujet est « les leçons », loin devant le verbe : il est au pluriel, donc elles aident.'),
    C('a4-his-407', 4, T, 'Dans l\'atelier, chaque', 'apprenti', 'apprenti', 'apprend un métier auprès d\'un maître.', 'Après « chaque », le nom reste au singulier, et le verbe « apprend » le confirme.'),
    C('a4-his-408', 4, T, 'Jacques Cartier et ses marins', 'partir', 'partent', 'de Saint-Malo en 1534.', 'Deux sujets, « Jacques Cartier et ses marins », cela fait « ils » : « partir » donne « ils partent ».'),
    C('a4-his-409', 4, T, 'Le Concorde a une silhouette fine et', 'blanc', 'blanche', ', comme un oiseau.', 'Les deux adjectifs parlent d\'« une silhouette » (féminin singulier) : blanc devient blanche.'),
    C('a4-his-410', 4, T, 'Sur la façade de Notre-Dame, vingt-huit', 'roi', 'rois', 'sculptés forment la galerie des rois.', 'Après « vingt-huit », le nom est au pluriel : « roi » prend un s, comme l\'adjectif sculptés.')
  ]);
})();
