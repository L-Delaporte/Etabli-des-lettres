/** Thème animaux : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'animaux';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 : QCM, pluriels réguliers, -eau/-eu, -al, et deux singuliers
    P('a1-ani-101', 1, T, 'Les', 'lapin', 'lapins', 'grignotent des carottes dans le clapier.', 'Après « les », le nom est au pluriel : on ajoute un s, des lapins.', ['lapin', 'lapinx', 'lapinent']),
    P('a1-ani-102', 1, T, 'Au printemps, les', 'oiseau', 'oiseaux', 'construisent des nids dans la haie.', 'Après « les », le nom est au pluriel : « oiseau » finit par -eau, il prend donc un x.', ['oiseaus', 'oiseau', 'oiseauxs']),
    P('a1-ani-103', 1, T, 'Dans la savane, des', 'animal', 'animaux', 'boivent au point d\'eau.', 'Après « des », le nom est au pluriel : « animal » finit par -al, il devient « animaux ».', ['animals', 'animal', 'animauxs']),
    P('a1-ani-104', 1, T, 'Le fermier nourrit ses', 'veau', 'veaux', 'avec du lait tiède.', 'Après « ses », il y a plusieurs veaux : les noms en -eau prennent un x au pluriel.', ['veaus', 'veau', 'veauxs']),
    P('a1-ani-105', 1, T, 'Les', 'abeille', 'abeilles', 'fabriquent du miel dans la ruche.', 'Après « les », le nom est au pluriel : on ajoute un s à la fin, des abeilles.', ['abeille', 'abeillex', 'abeillent']),
    P('a1-ani-106', 1, T, 'Ces', 'chevreuil', 'chevreuils', 'traversent la clairière sans faire de bruit.', 'Après « ces », il y en a plusieurs : « chevreuil » prend simplement un s au pluriel.', ['chevreuil', 'chevreuilx', 'chevreuaux']),
    P('a1-ani-107', 1, T, 'Un', 'hérisson', 'hérisson', 'dort sous le tas de feuilles du jardin.', 'Après « un », il n\'y a qu\'un seul animal : le nom reste au singulier, sans s.', ['hérissons', 'hérissonx', 'hérissonent']),
    P('a1-ani-108', 1, T, 'Chaque', 'poussin', 'poussin', 'sort de son œuf en cassant la coquille avec son bec.', 'Après « chaque », on parle d\'un seul poussin à la fois : le nom reste au singulier.', ['poussins', 'poussinx', 'poussinent']),
    P('a1-ani-109', 1, T, 'Mes deux', 'chien', 'chiens', 'adorent courir sur la plage.', 'Après « mes deux », il y a plusieurs chiens : le nom prend un s au pluriel.', ['chien', 'chienx', 'chienent']),
    P('a1-ani-110', 1, T, 'Les chatons inventent sans cesse de nouveaux', 'jeu', 'jeux', 'avec une pelote de laine.', 'Après « de nouveaux », le nom est au pluriel : « jeu » finit par -eu, il prend un x.', ['jeus', 'jeu', 'jeuxs']),

    // Palier 2 : saisie, s régulier, -eau, -eu, -au, et l'exception pneus
    P('a1-ani-201', 2, T, 'Avant les premiers froids, les jeunes', 'écureuil', 'écureuils', 'cachent des noisettes au creux des arbres.', '« Jeunes » s\'intercale, mais c\'est « les » qui commande : « écureuil » prend un s, des écureuils.'),
    P('a1-ani-202', 2, T, 'Le berger compte ses', 'agneau', 'agneaux', 'avant de rentrer à la bergerie.', 'Après « ses », il y a plusieurs agneaux : les noms en -eau prennent un x au pluriel.'),
    P('a1-ani-203', 2, T, 'Dans l\'eau tiède de la mare, des dizaines de', 'têtard', 'têtards', 'deviennent peu à peu de petites grenouilles.', '« Des dizaines de » annonce un pluriel : on ajoute un s, des têtards.'),
    P('a1-ani-204', 2, T, 'Le soigneur arrose les éléphants avec de longs', 'tuyau', 'tuyaux', '.', 'Après « de longs », le nom est au pluriel : les noms en -au prennent un x, des tuyaux.'),
    P('a1-ani-205', 2, T, 'Le tracteur de la ferme roule sur quatre énormes', 'pneu', 'pneus', 'pleins de boue.', '« Quatre » annonce un pluriel : « pneu » est une exception en -eu qui prend un s, des pneus.'),
    P('a1-ani-206', 2, T, 'Les', 'chameau', 'chameaux', 'peuvent rester longtemps sans boire dans le désert.', 'Après « les », le nom est au pluriel : « chameau » finit par -eau, il prend un x.'),
    P('a1-ani-207', 2, T, 'Mon oncle emmène ses', 'neveu', 'neveux', 'observer les biches à l\'aube.', 'Après « ses », il y a plusieurs neveux : les noms en -eu prennent un x au pluriel.'),
    P('a1-ani-208', 2, T, 'Au retour des beaux jours, les premières', 'hirondelle', 'hirondelles', 'regagnent leur nid sous le toit de la grange.', '« Premières » s\'intercale, mais c\'est « les » qui commande : on ajoute un s, des hirondelles.'),
    P('a1-ani-209', 2, T, 'Sur la banquise glacée, les jeunes', 'manchot', 'manchots', 'se serrent les uns contre les autres pour garder la chaleur.', '« Jeunes » s\'intercale, mais c\'est « les » qui commande : « manchot » prend un s, des manchots.'),
    P('a1-ani-210', 2, T, 'Dans les champs labourés, les', 'corbeau', 'corbeaux', 'cherchent des graines.', 'Après « les », le nom est au pluriel : « corbeau » finit par -eau, il prend un x.'),

    // Palier 3 : saisie, -al, -ail, -ou, noms invariables
    P('a1-ani-301', 3, T, 'Dans la savane, les', 'chacal', 'chacals', 'sortent surtout à la tombée de la nuit.', 'Après « les », pluriel : « chacal » fait partie des rares noms en -al qui prennent un s.'),
    P('a1-ani-302', 3, T, 'À l\'animalerie, le soigneur range la nourriture des poissons dans de grands', 'bocal', 'bocaux', 'en verre.', 'Après « de grands », le nom est au pluriel : « bocal » finit par -al, il devient « bocaux ».'),
    P('a1-ani-303', 3, T, 'Les', 'hibou', 'hiboux', 'voient très bien dans la pénombre.', '« Hibou » est l\'un des sept noms en -ou qui prennent un x au pluriel : des hiboux.'),
    P('a1-ani-304', 3, T, 'Le singe cherche des', 'pou', 'poux', 'dans la fourrure de son petit.', 'Après « des », pluriel : « pou » fait partie des sept noms en -ou qui prennent un x.'),
    P('a1-ani-305', 3, T, 'La chèvre grimpe agilement sur les', 'caillou', 'cailloux', 'de la colline.', 'Après « les », pluriel : « caillou » est l\'un des sept noms en -ou qui prennent un x.'),
    P('a1-ani-306', 3, T, 'Dans les plaines d\'Australie, les', 'kangourou', 'kangourous', 'avancent par grands bonds.', 'Après « les », pluriel : « kangourou » n\'est pas dans la liste des sept, il prend un s.'),
    P('a1-ani-307', 3, T, 'Les', 'souris', 'souris', 'grignotent les grains de blé dans la grange.', 'Le nom « souris » finit déjà par un s : après « les », il ne change pas au pluriel.'),
    P('a1-ani-308', 3, T, 'Les', 'lynx', 'lynx', 'vivent cachés dans les forêts de montagne.', 'Le nom « lynx » finit déjà par un x : après « les », il reste le même au pluriel.'),
    P('a1-ani-309', 3, T, 'Les castors font de grands', 'travail', 'travaux', 'pour bâtir un barrage sur la rivière.', 'Après « de grands », pluriel : « travail » fait partie des noms en -ail qui deviennent -aux.'),
    P('a1-ani-310', 3, T, 'Le fermier ouvre les', 'portail', 'portails', 'pour faire sortir les vaches.', 'Après « les », pluriel : « portail » est un nom en -ail qui prend simplement un s.'),

    // Palier 4 : saisie, pièges (nombres, petit mot éloigné, œil, chaque, aucun)
    P('a1-ani-401', 4, T, 'Au parc animalier, plusieurs', 'émeu', 'émeus', 'picorent des graines près de l\'enclos des kangourous.', '« Plusieurs » annonce un pluriel : « émeu » fait exception parmi les noms en -eu, il prend un s, comme « pneu ».'),
    P('a1-ani-402', 4, T, 'Le hibou ouvre grand ses deux', 'œil', 'yeux', 'dans le noir.', 'Après « ses deux », pluriel : « œil » change complètement et devient « yeux ».'),
    P('a1-ani-403', 4, T, 'Les très vieilles', 'tortue', 'tortues', 'des Galápagos peuvent vivre plus d\'un siècle.', 'Le petit mot « les » est loin, mais il commande : « tortue » est au pluriel, avec un s.'),
    P('a1-ani-404', 4, T, 'Dans la volière, aucun', 'perroquet', 'perroquet', 'ne reste silencieux bien longtemps.', 'Après « aucun », le nom reste au singulier : on pense à chaque perroquet un par un.'),
    P('a1-ani-405', 4, T, 'Dans les grandes plaines d\'Amérique du Nord broute un immense troupeau de', 'bison', 'bisons', '.', '« Un » va avec « troupeau » ; un troupeau compte forcément plusieurs bisons : le nom prend un s.'),
    P('a1-ani-406', 4, T, 'La plupart des', 'koala', 'koalas', 'passent presque toute la journée à dormir.', '« La » va avec « plupart » ; « la plupart des » annonce plusieurs koalas : le nom prend un s.'),
    P('a1-ani-407', 4, T, 'À la ferme pédagogique, tout', 'visiteur', 'visiteur', 'peut caresser les chèvres naines.', 'Ici, « tout » veut dire « chaque » : on pense à un seul visiteur, le nom reste au singulier.'),
    P('a1-ani-408', 4, T, 'Les deux énormes', 'rhinocéros', 'rhinocéros', 'se roulent dans la boue.', '« Rhinocéros » finit déjà par un s : même après « les deux », il ne change pas.'),
    P('a1-ani-409', 4, T, 'Dans sa cage, l\'un de mes', 'cobaye', 'cobayes', 'dort au creux de la paille.', '« L\'un » désigne un seul animal, mais il est choisi parmi « mes cobayes » : après « mes », le nom est au pluriel.'),
    P('a1-ani-410', 4, T, 'Chaque année, des milliers de', 'gnou', 'gnous', 'traversent la savane du Serengeti.', '« Des milliers de » annonce un pluriel : « gnou » n\'est pas dans la liste des sept, il prend un s.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 : QCM, les quatre formes de l'adjectif
    A('a2-ani-101', 1, T, 'La girafe a un cou très', 'long', 'long', '.', 'L\'adjectif parle de « un cou » (masculin singulier) : il ne change pas, long.', ['longue', 'longs', 'longues']),
    A('a2-ani-102', 1, T, 'Le renard a une queue', 'touffu', 'touffue', 'et soyeuse.', 'L\'adjectif parle de « une queue » (féminin singulier) : on ajoute un e, touffue.', ['touffu', 'touffus', 'touffues']),
    A('a2-ani-103', 1, T, 'Les marmottes creusent des terriers', 'profond', 'profonds', 'dans la montagne.', 'L\'adjectif parle de « des terriers » (masculin pluriel) : on ajoute un s, profonds.', ['profond', 'profonde', 'profondes']),
    A('a2-ani-104', 1, T, 'Le lapin dresse ses oreilles', 'pointu', 'pointues', 'au moindre bruit.', 'L\'adjectif parle de « ses oreilles » (féminin pluriel) : on ajoute -es, pointues.', ['pointu', 'pointue', 'pointus']),
    A('a2-ani-105', 1, T, 'Une', 'petit', 'petite', 'grenouille saute de nénuphar en nénuphar.', 'L\'adjectif parle de « une grenouille » (féminin singulier) : on ajoute un e, petite.', ['petit', 'petits', 'petites']),
    A('a2-ani-106', 1, T, 'Le paon déploie des plumes', 'brillant', 'brillantes', 'pour séduire la paonne.', 'L\'adjectif parle de « des plumes » (féminin pluriel) : on ajoute -es, brillantes.', ['brillant', 'brillante', 'brillants']),
    A('a2-ani-107', 1, T, 'Le perroquet', 'bavard', 'bavard', 'répète les mots de ses maîtres.', 'L\'adjectif parle de « le perroquet » (masculin singulier) : il reste tel quel, bavard.', ['bavarde', 'bavards', 'bavardes']),
    A('a2-ani-108', 1, T, 'La chouette a des yeux', 'rond', 'ronds', 'et immenses.', 'L\'adjectif parle de « des yeux » (masculin pluriel) : on ajoute un s, ronds.', ['rond', 'ronde', 'rondes']),
    A('a2-ani-109', 1, T, 'Les brebis ont une toison', 'chaud', 'chaude', 'pour passer l\'hiver.', 'L\'adjectif parle de « une toison » (féminin singulier) : on ajoute un e, chaude.', ['chaud', 'chauds', 'chaudes']),
    A('a2-ani-110', 1, T, 'Les fourmis avancent en files', 'serré', 'serrées', 'vers la fourmilière.', 'L\'adjectif parle de « files » (féminin pluriel) : on ajoute -es, serrées.', ['serré', 'serrée', 'serrés']),

    // Palier 2 : saisie, féminin en +e, pluriel en +s
    A('a2-ani-201', 2, T, 'Les guépards sont des coureurs', 'rapide', 'rapides', '.', 'L\'adjectif parle de « des coureurs » (masculin pluriel) : on ajoute un s, rapides.'),
    A('a2-ani-202', 2, T, 'La tortue est une marcheuse', 'lent', 'lente', 'mais très patiente.', 'L\'adjectif parle de « une marcheuse » (féminin singulier) : on ajoute un e, lente.'),
    A('a2-ani-203', 2, T, 'Mon chat dort sur une couverture de laine', 'bleu', 'bleue', 'près du radiateur.', '« De laine » s\'intercale : l\'adjectif parle de « une couverture » (féminin singulier), on ajoute un e, bleue.'),
    A('a2-ani-204', 2, T, 'Les hirondelles ont une queue', 'fourchu', 'fourchue', '.', 'L\'adjectif parle de « une queue » (féminin singulier) : on ajoute un e, fourchue.'),
    A('a2-ani-205', 2, T, 'Les zèbres ont des rayures', 'noir', 'noires', 'et blanches.', 'L\'adjectif parle de « des rayures » (féminin pluriel) : on ajoute -es, noires.'),
    A('a2-ani-206', 2, T, 'La coccinelle a une carapace', 'arrondi', 'arrondie', 'avec des points noirs.', 'L\'adjectif parle de « une carapace » (féminin singulier) : on ajoute un e, arrondie.'),
    A('a2-ani-207', 2, T, 'Le cerf porte des bois', 'puissant', 'puissants', 'sur la tête.', 'L\'adjectif parle de « des bois » (masculin pluriel) : on ajoute un s, puissants.'),
    A('a2-ani-208', 2, T, 'Au petit matin, la jument galope dans une prairie encore toute', 'vert', 'verte', 'de rosée.', '« Encore toute » s\'intercale : l\'adjectif parle de « une prairie » (féminin singulier), on ajoute un e, verte.'),
    A('a2-ani-209', 2, T, 'Les castors ont des dents', 'solide', 'solides', 'pour ronger le bois.', 'L\'adjectif parle de « des dents » (féminin pluriel) : « solide » a déjà un e, on ajoute un s.'),
    A('a2-ani-210', 2, T, 'Ma cousine monte une ponette', 'gourmand', 'gourmande', 'qui adore les pommes.', 'L\'adjectif parle de « une ponette » (féminin singulier) : on ajoute un e, gourmande.'),

    // Palier 3 : saisie, féminins et pluriels irréguliers
    A('a2-ani-301', 3, T, 'Ma chienne', 'joyeux', 'joyeuse', 'accueille chaque visiteur en remuant la queue.', 'L\'adjectif parle de « ma chienne » (féminin singulier) : -eux devient -euse, joyeuse.'),
    A('a2-ani-302', 3, T, 'Le duvet est une plume', 'léger', 'légère', 'qui garde les oisillons au chaud.', 'L\'adjectif parle de « une plume » (féminin singulier) : -er devient -ère, légère.'),
    A('a2-ani-303', 3, T, 'Le soigneur installe une cabane', 'neuf', 'neuve', 'pour les lémuriens.', 'L\'adjectif parle de « une cabane » (féminin singulier) : -f devient -ve, neuve.'),
    A('a2-ani-304', 3, T, 'Les martinets nichent dans une tour', 'ancien', 'ancienne', 'du village.', 'L\'adjectif parle de « une tour » (féminin singulier) : on double le n et on ajoute un e.'),
    A('a2-ani-305', 3, T, 'Le cochon possède une', 'bon', 'bonne', 'mémoire et apprend vite.', 'L\'adjectif parle de « une mémoire » (féminin singulier) : on double le n, bonne.'),
    A('a2-ani-306', 3, T, 'L\'hermine porte une fourrure', 'blanc', 'blanche', 'en hiver.', 'L\'adjectif parle de « une fourrure » (féminin singulier) : « blanc » devient « blanche ».'),
    A('a2-ani-307', 3, T, 'Le chinchilla a une fourrure', 'doux', 'douce', 'et très épaisse.', 'L\'adjectif parle de « une fourrure » (féminin singulier) : « doux » devient « douce ».'),
    A('a2-ani-308', 3, T, 'Les lièvres ont des oreilles plus', 'long', 'longues', 'que celles des lapins.', 'L\'adjectif parle de « des oreilles » (féminin pluriel) : « long » devient « longues ».'),
    A('a2-ani-309', 3, T, 'Notre ânesse est une bête', 'gentil', 'gentille', 'et patiente.', 'L\'adjectif parle de « une bête » (féminin singulier) : on double le l, gentille.'),
    A('a2-ani-310', 3, T, 'Les chiens guides sont des compagnons', 'loyal', 'loyaux', 'pour les personnes aveugles.', 'L\'adjectif parle de « des compagnons » (masculin pluriel) : -al devient -aux, loyaux.'),

    // Palier 4 : saisie, pièges (attribut, adjectif éloigné, avant le nom, masculin et féminin)
    A('a2-ani-401', 4, T, 'Après la tonte, les brebis semblent', 'petit', 'petites', '.', 'Par le verbe « semblent », l\'adjectif parle de « les brebis » (féminin pluriel) : petites.'),
    A('a2-ani-402', 4, T, 'Les fourmis sont', 'travailleur', 'travailleuses', 'et très patientes.', 'Après « sont », l\'adjectif parle de « les fourmis » (féminin pluriel) : -eur devient -euses.'),
    A('a2-ani-403', 4, T, 'Mon chien et ma chatte sont', 'gourmand', 'gourmands', '.', 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel.'),
    A('a2-ani-404', 4, T, 'Le cerf et la biche, très', 'craintif', 'craintifs', ', traversent la clairière.', '« Le cerf » (masculin) et « la biche » (féminin) sont les chefs : l\'adjectif va au masculin pluriel.'),
    A('a2-ani-405', 4, T, 'Les tortues traversent le potager à petits pas,', 'prudent', 'prudentes', 'et silencieuses.', 'L\'adjectif est loin, mais il parle de « les tortues » (féminin pluriel) : prudentes.'),
    A('a2-ani-406', 4, T, 'Une coccinelle, minuscule et', 'rond', 'ronde', ', se promène sur la feuille.', 'L\'adjectif parle de « une coccinelle » (féminin singulier), même séparé par une virgule : ronde.'),
    A('a2-ani-407', 4, T, 'Le paon fait une', 'beau', 'belle', 'roue devant les visiteurs du parc.', 'L\'adjectif, placé avant le nom, parle de « une roue » (féminin) : « beau » devient « belle ».'),
    A('a2-ani-408', 4, T, 'Au fond du jardin vit une', 'vieux', 'vieille', 'tortue très calme.', 'L\'adjectif, placé avant le nom, parle de « une tortue » (féminin) : « vieux » devient « vieille ».'),
    A('a2-ani-409', 4, T, 'La ferme accueille de', 'nouveau', 'nouvelles', 'brebis ce printemps.', 'L\'adjectif, avant le nom, parle de « brebis » (féminin pluriel) : « nouveau » devient « nouvelles ».'),
    A('a2-ani-410', 4, T, 'La jument et son poulain semblent', 'content', 'contents', 'dans le nouveau pré.', '« La jument » (féminin) et « son poulain » (masculin) : l\'adjectif va au masculin pluriel.')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 : QCM, sujet juste devant le verbe
    V('a3-ani-101', 1, T, 'Les grenouilles', 'coasser', 'coassent', 'au bord de la mare.', '« Les grenouilles » est au pluriel : le verbe prend -ent, elles coassent.', ['coasse', 'coasses', 'coasser']),
    V('a3-ani-102', 1, T, 'Le chat', 'ronronner', 'ronronne', 'sur les genoux de mamie.', '« Le chat » est au singulier, comme « il » : le verbe finit par -e, il ronronne.', ['ronronnes', 'ronronnent', 'ronronner']),
    V('a3-ani-103', 1, T, 'Tu', 'brosser', 'brosses', 'ton poney avant la balade.', 'Le sujet est « tu » : au présent, le verbe prend un s, tu brosses.', ['brosse', 'brossent', 'brosser']),
    V('a3-ani-104', 1, T, 'Nous', 'observer', 'observons', 'les écureuils depuis la fenêtre.', 'Le sujet est « nous » : au présent, le verbe finit par -ons, nous observons.', ['observe', 'observent', 'observez']),
    V('a3-ani-105', 1, T, 'Les abeilles', 'butiner', 'butinent', 'les fleurs du verger.', '« Les abeilles » est au pluriel : le verbe prend -ent, elles butinent.', ['butine', 'butines', 'butiner']),
    V('a3-ani-106', 1, T, 'Je', 'nourrir', 'nourris', 'mes poissons chaque matin.', 'Le sujet est « je » : un verbe comme « nourrir » finit par -is, je nourris.', ['nourrit', 'nourrissent', 'nourrir']),
    V('a3-ani-107', 1, T, 'Vous', 'caresser', 'caressez', 'doucement le petit lapin du voisin.', 'Le sujet est « vous » : au présent, le verbe finit par -ez, vous caressez.', ['caresse', 'caressent', 'caresser']),
    V('a3-ani-108', 1, T, 'Le coq', 'chanter', 'chante', 'dès le lever du soleil.', '« Le coq » est au singulier, comme « il » : le verbe finit par -e, il chante.', ['chantes', 'chantent', 'chanter']),
    V('a3-ani-109', 1, T, 'Elles', 'ramasser', 'ramassent', 'les œufs dans le poulailler.', 'Le sujet est « elles », au pluriel : le verbe prend -ent, elles ramassent.', ['ramasse', 'ramasses', 'ramasser']),
    V('a3-ani-110', 1, T, 'On', 'écouter', 'écoute', 'le chant du rossignol.', 'Le sujet « on » se conjugue comme « il » : le verbe finit par -e, on écoute.', ['écoutes', 'écoutent', 'écouter']),

    // Palier 2 : saisie, verbes en -er avec tous les sujets
    V('a3-ani-201', 2, T, 'Je ne', 'donner', 'donne', 'jamais de pain aux canards de l\'étang.', '« Ne » s\'intercale, mais le sujet reste « je » : un verbe en -er finit par -e au présent, je donne.'),
    V('a3-ani-202', 2, T, 'Tu', 'installer', 'installes', 'un nichoir dans le jardin.', 'Le sujet est « tu » : au présent, le verbe prend un s, tu installes.'),
    V('a3-ani-203', 2, T, 'Le jeune hérisson affamé', 'fouiller', 'fouille', 'les feuilles mortes avec son museau.', 'Le sujet « le jeune hérisson affamé » est au singulier, comme « il » : le verbe finit par -e, il fouille.'),
    V('a3-ani-204', 2, T, 'Elle', 'préparer', 'prépare', 'le biberon du petit agneau.', 'Le sujet est « elle », au singulier : le verbe finit par -e, elle prépare.'),
    V('a3-ani-205', 2, T, 'Nous', 'compter', 'comptons', 'les oiseaux du jardin pour une grande enquête.', 'Le sujet est « nous » : au présent, le verbe finit par -ons, nous comptons.'),
    V('a3-ani-206', 2, T, 'Vous', 'admirer', 'admirez', 'les papillons de la serre tropicale.', 'Le sujet est « vous » : au présent, le verbe finit par -ez, vous admirez.'),
    V('a3-ani-207', 2, T, 'Les lapins', 'creuser', 'creusent', 'des terriers sous la prairie.', '« Les lapins » est au pluriel, comme « ils » : le verbe prend -ent, ils creusent.'),
    V('a3-ani-208', 2, T, 'Dans la haie, les petites araignées', 'tisser', 'tissent', 'patiemment leurs toiles entre les branches.', 'Le sujet « les petites araignées » est au pluriel, comme « elles » : le verbe prend -ent.'),
    V('a3-ani-209', 2, T, 'Ce soir, on', 'guetter', 'guette', 'le passage des chouettes.', 'Le sujet « on » se conjugue comme « il » : le verbe finit par -e, on guette.'),
    V('a3-ani-210', 2, T, 'Chaque automne, les cigognes blanches', 'voyager', 'voyagent', 'jusqu\'en Afrique pour passer l\'hiver.', 'Le sujet « les cigognes blanches » est au pluriel, comme « elles » : le verbe prend -ent, elles voyagent.'),

    // Palier 3 : saisie, verbes fréquents des 2e et 3e groupes
    V('a3-ani-301', 3, T, 'Les chenilles', 'grandir', 'grandissent', 'vite en mangeant des feuilles.', '« Les chenilles » est au pluriel : « grandir » devient « grandissent », avec -issent.'),
    V('a3-ani-302', 3, T, 'Le koala', 'dormir', 'dort', 'jusqu\'à vingt heures par jour.', '« Le koala » est au singulier, comme « il » : le verbe « dormir » donne « il dort ».'),
    V('a3-ani-303', 3, T, 'Le guépard', 'courir', 'court', 'plus vite que n\'importe quel autre animal terrestre.', '« Le guépard » est au singulier, comme « il » : « courir » donne « il court », avec un t.'),
    V('a3-ani-304', 3, T, 'Nous', 'aller', 'allons', 'au parc animalier avec la classe.', 'Le sujet est « nous » : le verbe « aller » donne « nous allons ».'),
    V('a3-ani-305', 3, T, 'Les hirondelles', 'partir', 'partent', 'vers le sud à la fin de l\'été.', '« Les hirondelles » est au pluriel, comme « elles » : « partir » donne « elles partent ».'),
    V('a3-ani-306', 3, T, 'Tu', 'faire', 'fais', 'la litière du hamster chaque samedi.', 'Le sujet est « tu » : le verbe « faire » donne « tu fais », avec un s.'),
    V('a3-ani-307', 3, T, 'Vous', 'prendre', 'prenez', 'des jumelles pour observer les oiseaux.', 'Le sujet est « vous » : le verbe « prendre » donne « vous prenez ».'),
    V('a3-ani-308', 3, T, 'Les castors', 'avoir', 'ont', 'une queue plate en forme de rame.', '« Les castors » est au pluriel, comme « ils » : le verbe « avoir » donne « ils ont ».'),
    V('a3-ani-309', 3, T, 'Je', 'lire', 'lis', 'les Souvenirs entomologiques de Jean-Henri Fabre.', 'Le sujet est « je » : le verbe « lire » donne « je lis », avec un s.'),
    V('a3-ani-310', 3, T, 'En hiver, les marmottes', 'être', 'sont', 'en plein sommeil au fond du terrier.', '« Les marmottes » est au pluriel, comme « elles » : le verbe « être » donne « elles sont ».'),

    // Palier 4 : saisie, pièges (inversion, sujet éloigné, pronom complément, qui, deux sujets)
    V('a3-ani-401', 4, T, 'Chaque automne, au-dessus des marais,', 'passer', 'passent', 'de longs vols d\'oies sauvages.', 'Le sujet est placé après le verbe : qui passe ? « de longs vols », au pluriel, donc -ent.'),
    V('a3-ani-402', 4, T, 'Sous la vieille souche', 'dormir', 'dorment', 'trois petits hérissons.', 'Qui est-ce qui dort ? « trois petits hérissons », placés après : pluriel, ils dorment.'),
    V('a3-ani-403', 4, T, 'Les poules des Contes du chat perché', 'picorer', 'picorent', 'des graines dans la cour.', 'Le sujet est « les poules », pas « le chat perché » : pluriel, le verbe prend -ent.'),
    V('a3-ani-404', 4, T, 'La chenille, après plusieurs semaines dans sa chrysalide,', 'devenir', 'devient', 'un papillon.', 'Le sujet « la chenille » est loin du verbe, mais il commande : singulier, elle devient.'),
    V('a3-ani-405', 4, T, 'Les chèvres nous', 'regarder', 'regardent', 'avec curiosité par-dessus la barrière.', '« Nous » n\'est pas le sujet : ce sont « les chèvres » qui regardent, au pluriel, donc -ent.'),
    V('a3-ani-406', 4, T, 'Ces mésanges, je les', 'nourrir', 'nourris', 'pendant l\'hiver.', '« Les » n\'est pas le sujet : le sujet est « je », donc pas de -ent, je nourris.'),
    V('a3-ani-407', 4, T, 'J\'écoute les grillons qui', 'chanter', 'chantent', 'dans l\'herbe le soir.', '« Qui » remplace « les grillons », au pluriel : le verbe prend -ent, ils chantent.'),
    V('a3-ani-408', 4, T, 'C\'est toi qui', 'remplir', 'remplis', 'la mangeoire ce matin ?', '« Qui » remplace « toi », c\'est-à-dire « tu » : le verbe prend un s, tu remplis.'),
    V('a3-ani-409', 4, T, 'Le chien et le chat', 'partager', 'partagent', 'le même panier.', 'Deux sujets, « le chien » et « le chat », font un pluriel : ils partagent.'),
    V('a3-ani-410', 4, T, 'Ma sœur et moi', 'nourrir', 'nourrissons', 'les canards de l\'étang avec des graines.', '« Ma sœur et moi », c\'est « nous » : le verbe finit par -ons, nous nourrissons.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 : QCM, nom, adjectif ou verbe
    C('a4-ani-101', 1, T, 'Dans la forêt, les', 'sanglier', 'sangliers', 'cherchent des glands.', 'Le petit mot « les » commande : le nom est au pluriel, on ajoute un s, des sangliers.', ['sanglier', 'sanglierx', 'sanglient']),
    C('a4-ani-102', 1, T, 'Les taupes creusent des galeries', 'étroit', 'étroites', 'sous la pelouse.', 'L\'adjectif parle de « des galeries » (féminin pluriel) : on ajoute -es, étroites.', ['étroit', 'étroite', 'étroits']),
    C('a4-ani-103', 1, T, 'Les fourmis', 'transporter', 'transportent', 'des miettes jusqu\'à la fourmilière.', '« Les fourmis » est au pluriel, comme « elles » : le verbe prend -ent.', ['transporte', 'transportes', 'transporter']),
    C('a4-ani-104', 1, T, 'Mon perroquet', 'siffler', 'siffle', 'quand je rentre de l\'école.', 'Le sujet « mon perroquet » est au singulier, comme « il » : le verbe finit par -e.', ['siffles', 'sifflent', 'siffler']),
    C('a4-ani-105', 1, T, 'La ferme de mes grands-parents compte de nombreux', 'cochon', 'cochons', '.', '« De nombreux » annonce un pluriel : le nom prend un s, des cochons.', ['cochon', 'cochonx', 'cochonent']),
    C('a4-ani-106', 1, T, 'Une chenille', 'vert', 'verte', 'grignote une feuille de chou.', 'L\'adjectif parle de « une chenille » (féminin singulier) : on ajoute un e, verte.', ['vert', 'verts', 'vertes']),
    C('a4-ani-107', 1, T, 'Nous', 'remplir', 'remplissons', 'la mangeoire de graines de tournesol.', 'Le sujet est « nous » : « remplir » donne « nous remplissons », avec -issons.', ['remplit', 'remplissent', 'remplir']),
    C('a4-ani-108', 1, T, 'Les', 'renardeau', 'renardeaux', 'jouent devant le terrier.', 'Après « les », pluriel : « renardeau » finit par -eau, il prend un x.', ['renardeaus', 'renardeau', 'renardeauxs']),
    C('a4-ani-109', 1, T, 'Les libellules ont des ailes', 'transparent', 'transparentes', '.', 'L\'adjectif parle de « des ailes » (féminin pluriel) : on ajoute -es, transparentes.', ['transparent', 'transparente', 'transparents']),
    C('a4-ani-110', 1, T, 'Tu', 'apprendre', 'apprends', 'à ton chiot à s\'asseoir.', 'Le sujet est « tu » : le verbe « apprendre » prend un s, tu apprends.', ['apprend', 'apprennent', 'apprendre']),

    // Palier 2 : saisie, groupes nominaux complets
    C('a4-ani-201', 2, T, 'Les', 'petit', 'petits', 'chatons jouent avec une pelote de laine.', 'L\'adjectif parle de « les chatons » (masculin pluriel) : on ajoute un s, petits.'),
    C('a4-ani-202', 2, T, 'Une chouette', 'curieux', 'curieuse', 'observe les promeneurs depuis sa branche.', 'L\'adjectif parle de « une chouette » (féminin singulier) : -eux devient -euse.'),
    C('a4-ani-203', 2, T, 'Des centaines de', 'papillon', 'papillons', 'multicolores volent au-dessus des lavandes.', '« Des centaines de » annonce un pluriel : on ajoute un s, des papillons.'),
    C('a4-ani-204', 2, T, 'Le chien de berger rassemble les vieux', 'mouton', 'moutons', 'dociles dans l\'enclos.', '« Vieux » s\'intercale, mais c\'est « les » qui commande : on ajoute un s, les moutons.'),
    C('a4-ani-205', 2, T, 'Cette', 'grand', 'grande', 'girafe atteint les feuilles les plus hautes.', 'L\'adjectif parle de « cette girafe » (féminin singulier) : on ajoute un e, grande.'),
    C('a4-ani-206', 2, T, 'Ces', 'joli', 'jolies', 'mésanges viennent picorer sur le balcon.', 'L\'adjectif parle de « ces mésanges » (féminin pluriel) : on ajoute -es, jolies.'),
    C('a4-ani-207', 2, T, 'Les jeunes', 'poulain', 'poulains', 'curieux s\'approchent de la barrière du pré.', '« Jeunes » s\'intercale, mais c\'est « les » qui commande : on ajoute un s, les poulains.'),
    C('a4-ani-208', 2, T, 'La lionne promène ses', 'lionceau', 'lionceaux', 'joueurs dans les hautes herbes.', 'Après « ses », il y a plusieurs petits : « lionceau » finit par -eau, il prend un x.'),
    C('a4-ani-209', 2, T, 'Les cigognes', 'blanc', 'blanches', 'construisent d\'énormes nids sur les toits.', 'L\'adjectif parle de « les cigognes » (féminin pluriel) : « blanc » devient « blanches ».'),
    C('a4-ani-210', 2, T, 'Le fermier trait ses vaches', 'patient', 'patientes', 'chaque matin.', 'L\'adjectif parle de « ses vaches » (féminin pluriel) : on ajoute -es, patientes.'),

    // Palier 3 : saisie, verbe avec un sujet complexe
    C('a4-ani-301', 3, T, 'Les nids des hirondelles', 'contenir', 'contiennent', 'souvent quatre ou cinq œufs.', 'Le chef du sujet est « les nids », au pluriel : « contenir » donne « ils contiennent ».'),
    C('a4-ani-302', 3, T, 'Le troupeau de zèbres', 'boire', 'boit', 'au bord de la rivière.', 'Le chef du sujet est « le troupeau », au singulier : « boire » donne « il boit ».'),
    C('a4-ani-303', 3, T, 'Les plumes du paon', 'briller', 'brillent', 'au soleil.', 'Le chef du sujet est « les plumes », pas « le paon » : pluriel, le verbe prend -ent.'),
    C('a4-ani-304', 3, T, 'Le chant des grillons', 'résonner', 'résonne', 'dans les champs en été.', 'Le chef du sujet est « le chant », pas « les grillons » : singulier, il résonne.'),
    C('a4-ani-305', 3, T, 'Dans Le Vent dans les saules, les galeries de la Taupe', 'former', 'forment', 'une maison douillette sous la terre.', 'Le chef du sujet est « les galeries », pas « la Taupe » : pluriel, elles forment.'),
    C('a4-ani-306', 3, T, 'La reine des abeilles', 'pondre', 'pond', 'des milliers d\'œufs.', 'Le chef du sujet est « la reine », pas « les abeilles » : singulier, « pondre » donne « elle pond ».'),
    C('a4-ani-307', 3, T, 'Les bois du cerf', 'tomber', 'tombent', 'à la fin de l\'hiver.', 'Le chef du sujet est « les bois », pas « le cerf » : pluriel, ils tombent.'),
    C('a4-ani-308', 3, T, 'Le nid des mésanges', 'abriter', 'abrite', 'six oisillons.', 'Le chef du sujet est « le nid », pas « les mésanges » : singulier, il abrite.'),
    C('a4-ani-309', 3, T, 'Les sabots du poney', 'claquer', 'claquent', 'sur les pavés de la cour.', 'Le chef du sujet est « les sabots », pas « le poney » : pluriel, ils claquent.'),
    C('a4-ani-310', 3, T, 'Le bourdonnement des abeilles', 'annoncer', 'annonce', 'le retour du printemps.', 'Le chef du sujet est « le bourdonnement », au singulier : le verbe finit par -e, il annonce.'),

    // Palier 4 : saisie, pièges mélangés
    C('a4-ani-401', 4, T, 'Dans le grenier de la ferme', 'nicher', 'nichent', 'deux chouettes.', 'Le sujet est après le verbe : qui niche ? « deux chouettes », au pluriel, donc -ent.'),
    C('a4-ani-402', 4, T, 'Chaque abeille de la ruche', 'avoir', 'a', 'un rôle précis.', 'Le sujet commence par « chaque » : il est au singulier, « avoir » donne « elle a ».'),
    C('a4-ani-403', 4, T, 'Le poulain et la pouliche sont', 'joueur', 'joueurs', 'et gambadent dans le pré.', '« Le poulain » (masculin) et « la pouliche » (féminin) sont les chefs : l\'attribut après « sont » va au masculin pluriel.'),
    C('a4-ani-404', 4, T, 'Les castors ont des dents longues et', 'tranchant', 'tranchantes', '.', 'Les deux adjectifs parlent de « des dents » (féminin pluriel) : on ajoute -es, tranchantes.'),
    C('a4-ani-405', 4, T, 'Les marmottes, au début du printemps,', 'sortir', 'sortent', 'enfin du terrier.', 'Le sujet « les marmottes » est séparé du verbe, mais il commande : pluriel, elles sortent.'),
    C('a4-ani-406', 4, T, 'Le caméléon peut tourner ses deux', 'œil', 'yeux', 'dans des directions différentes.', 'Après « ses deux », pluriel : « œil » change complètement et devient « yeux ».'),
    C('a4-ani-407', 4, T, 'Ces jolis papillons, les enfants les', 'photographier', 'photographient', 'dans le jardin.', '« Les » devant le verbe n\'est pas le sujet : ce sont « les enfants » qui photographient.'),
    C('a4-ani-408', 4, T, 'Ces deux très', 'beau', 'belles', 'juments galopent dans la plaine.', 'L\'adjectif, avant le nom, parle de « juments » (féminin pluriel) : « beau » devient « belles ».'),
    C('a4-ani-409', 4, T, 'Au bord de la mare', 'sauter', 'sautent', 'de petites grenouilles vertes.', 'Qui saute ? « de petites grenouilles », placées après le verbe : pluriel, elles sautent.'),
    C('a4-ani-410', 4, T, 'Le coq et la poule de mon grand-père sont très', 'matinal', 'matinaux', '.', '« Le coq » et « la poule » ensemble : masculin pluriel, et -al devient -aux, matinaux.')
  ]);
})();
