/** Thème oceans : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'oceans';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 : QCM, pluriels réguliers, -eau / -eu, -al, et deux singuliers
    P('a1-oce-101', 1, T, 'Les', 'dauphin', 'dauphins', 'sautent au-dessus des vagues.', 'Après « les », le nom est au pluriel : on ajoute un s à « dauphin », les dauphins.', ['dauphin', 'dauphinx', 'dauphinent']),
    P('a1-oce-102', 1, T, 'Au port, on admire des', 'bateau', 'bateaux', 'aux voiles colorées.', 'Après « des », le nom est au pluriel : les mots en -eau prennent un x, des bateaux.', ['bateaus', 'bateau', 'bateauxs']),
    P('a1-oce-103', 1, T, 'Les', 'animal', 'animaux', 'du récif sortent la nuit pour se nourrir.', 'Après « les », le nom est au pluriel : « animal » devient « animaux » (-al donne -aux).', ['animals', 'animal', 'animauxs']),
    P('a1-oce-104', 1, T, 'Le phare éclaire un', 'voilier', 'voilier', 'qui rentre au port.', 'Après « un », il n\'y a qu\'un seul bateau : le nom reste au singulier, sans s.', ['voiliers', 'voilierx', 'voilierent']),
    P('a1-oce-105', 1, T, 'Chaque', 'plongeur', 'plongeur', 'vérifie sa bouteille avant de descendre.', 'Après « chaque », le nom est toujours au singulier : on écrit « chaque plongeur », sans s.', ['plongeurs', 'plongeurx', 'plongeurent']),
    P('a1-oce-106', 1, T, 'Sur la plage, les enfants ramassent des', 'coquillage', 'coquillages', 'nacrés.', 'Après « des », le nom est au pluriel : on ajoute un s, des coquillages.', ['coquillage', 'coquillagex', 'coquillagent']),
    P('a1-oce-107', 1, T, 'Les', 'cheveu', 'cheveux', 'de la plongeuse flottent dans l\'eau.', 'Après « les », le nom est au pluriel : les mots en -eu prennent un x, des cheveux.', ['cheveus', 'cheveu', 'cheveuxs']),
    P('a1-oce-108', 1, T, 'Deux', 'baleine', 'baleines', 'nagent lentement le long de la côte.', 'Après « deux », il y en a plusieurs : le nom prend un s, deux baleines.', ['baleine', 'baleinex', 'baleinent']),
    P('a1-oce-109', 1, T, 'Ces', 'canal', 'canaux', 'relient le port à la mer.', 'Après « ces », le nom est au pluriel : « canal » devient « canaux » (-al donne -aux).', ['canals', 'canal', 'canauxs']),
    P('a1-oce-110', 1, T, 'Les', 'oiseau', 'oiseaux', 'marins suivent le bateau de pêche.', 'Après « les », le nom est au pluriel : les mots en -eau prennent un x, des oiseaux.', ['oiseaus', 'oiseau', 'oiseauxs']),
    // Palier 2 : saisie, s régulier, -eau / -eu / -au en x, exceptions pneus, bleus, landaus
    P('a1-oce-201', 2, T, 'Le soir, les vieux', 'pêcheur', 'pêcheurs', 'du village rentrent au port.', 'Après « les vieux », le nom est au pluriel : on ajoute un s, les pêcheurs.'),
    P('a1-oce-202', 2, T, 'Des', 'tuyau', 'tuyaux', 'amènent l\'eau de mer dans l\'aquarium.', 'Après « des », le nom est au pluriel : les mots en -au prennent un x, des tuyaux.'),
    P('a1-oce-203', 2, T, 'Les enfants sautent en riant dans les grosses', 'vague', 'vagues', 'de l\'océan.', 'Après « les grosses », le nom est au pluriel : on ajoute un s, même si on ne l\'entend pas.'),
    P('a1-oce-204', 2, T, 'Sur la plage, mes amis inventent des', 'jeu', 'jeux', 'dans le sable.', 'Après « des », le nom est au pluriel : les mots en -eu prennent un x, des jeux.'),
    P('a1-oce-205', 2, T, 'On vérifie les', 'pneu', 'pneus', 'de la remorque avant d\'aller au port.', 'Après « les », le nom est au pluriel : « pneu » prend un s et non un x, c\'est une exception.'),
    P('a1-oce-206', 2, T, 'Pour peindre la mer, l\'artiste mélange des', 'bleu', 'bleus', 'très différents.', 'Après « des », le nom est au pluriel : « bleu » prend un s et non un x, c\'est une exception.'),
    P('a1-oce-207', 2, T, 'Sur la promenade du bord de mer, les', 'landau', 'landaus', 'roulent au soleil.', 'Après « les », le nom est au pluriel : « landau » prend un s et non un x, c\'est une exception.'),
    P('a1-oce-208', 2, T, 'Les', 'drapeau', 'drapeaux', 'du port flottent dans le vent.', 'Après « les », le nom est au pluriel : les mots en -eau prennent un x, des drapeaux.'),
    P('a1-oce-209', 2, T, 'Nous rangeons nos', 'palme', 'palmes', 'après la plongée.', 'Après « nos », il y en a plusieurs : le nom est au pluriel et prend un s, nos palmes.'),
    P('a1-oce-210', 2, T, 'Les', 'océanographe', 'océanographes', 'mesurent la température de l\'eau.', 'Après « les », le nom est au pluriel : on ajoute un s, les océanographes.'),
    // Palier 3 : saisie, -al / -ail, mots en -ou, noms invariables
    P('a1-oce-301', 3, T, 'Les', 'corail', 'coraux', 'abritent une foule de petits poissons.', 'Après « les », le nom est au pluriel, et « corail » fait partie des mots en -ail qui donnent -aux.'),
    P('a1-oce-302', 3, T, 'Au port, on prépare les', 'festival', 'festivals', 'de la mer pour l\'été.', 'Après « les », le nom est au pluriel : « festival » fait exception et prend un s, des festivals.'),
    P('a1-oce-303', 3, T, 'Sur la plage, les vagues roulent des', 'caillou', 'cailloux', 'tout ronds.', 'Après « des », le nom est au pluriel : « caillou » est un des sept mots en -ou qui prennent un x.'),
    P('a1-oce-304', 3, T, 'Le marin plante des', 'clou', 'clous', 'dans la coque de sa barque.', 'Après « des », le nom est au pluriel : « clou » prend un s, comme la plupart des mots en -ou.'),
    P('a1-oce-305', 3, T, 'Les', 'vitrail', 'vitraux', 'de la chapelle du port montrent des poissons.', 'Après « les », le nom est au pluriel, et « vitrail » devient « vitraux » (-ail donne ici -aux).'),
    P('a1-oce-306', 3, T, 'Le capitaine note les', 'détail', 'détails', 'du voyage dans son carnet.', 'Après « les », le nom est au pluriel : « détail » prend simplement un s, des détails.'),
    P('a1-oce-307', 3, T, 'Les', 'remous', 'remous', 'du courant secouent la petite barque.', 'Après « les », le nom est au pluriel, mais « remous » finit déjà par un s : il ne change pas.'),
    P('a1-oce-308', 3, T, 'Les', 'chenal', 'chenaux', 'mènent les bateaux jusqu\'au quai.', 'Après « les », le nom est au pluriel : « chenal » devient « chenaux » (-al donne -aux).'),
    P('a1-oce-309', 3, T, 'Les vacanciers adorent les', 'bal', 'bals', 'du port en juillet.', 'Après « les », le nom est au pluriel : « bal » fait exception et prend un s, des bals.'),
    P('a1-oce-310', 3, T, 'Les', 'prix', 'prix', 'du concours de châteaux de sable récompensent trois équipes.', 'Après « les », le nom est au pluriel, mais « prix » finit déjà par un x : il ne change pas.'),
    // Palier 4 : saisie, pièges (nombres, petit mot éloigné, œil, chaque, aucun)
    P('a1-oce-401', 4, T, 'Vingt et un', 'phoque', 'phoques', 'se prélassent sur les rochers de la baie.', 'Malgré le « un » de « vingt et un », il y a vingt et un animaux : le nom est au pluriel, phoques.'),
    P('a1-oce-402', 4, T, 'Plus d\'un', 'voilier', 'voilier', 'a trouvé refuge dans cette crique tranquille.', 'Après « plus d\'un », le nom reste au singulier, même si l\'on parle de plusieurs bateaux : plus d\'un voilier.'),
    P('a1-oce-403', 4, T, 'Le plongeur photographie l\'une des plus grandes', 'méduse', 'méduses', 'de la baie.', '« L\'une des » veut dire « une parmi plusieurs » : le nom désigne tout le groupe, il est au pluriel, l\'une des méduses.'),
    P('a1-oce-404', 4, T, 'Les très vieux', 'bateau', 'bateaux', 'du musée maritime attirent les visiteurs.', 'Le petit mot « les » est loin, mais il commande : le nom est au pluriel, des bateaux avec un x.'),
    P('a1-oce-405', 4, T, 'La pieuvre observe le plongeur de ses grands', 'œil', 'yeux', 'curieux.', 'Après « ses », le nom est au pluriel : « œil » change complètement et devient « yeux ».'),
    P('a1-oce-406', 4, T, 'Chaque', 'marée', 'marée', 'apporte de nouveaux coquillages sur le sable.', 'Après « chaque », le nom reste au singulier, même s\'il y a beaucoup de marées dans l\'année.'),
    P('a1-oce-407', 4, T, 'Ce matin, aucun', 'nuage', 'nuage', 'ne cache le phare.', 'Après « aucun », le nom reste au singulier : on écrit « aucun nuage », sans s.'),
    P('a1-oce-408', 4, T, 'Les deux petits', 'phare', 'phares', 'rouges de l\'entrée du port clignotent la nuit.', 'Le petit mot « les » et le nombre « deux » sont loin devant, mais ils commandent : on écrit « phares ».'),
    P('a1-oce-409', 4, T, 'Des milliers de', 'crevette', 'crevettes', 'vivent dans les herbes marines.', 'Avec « des milliers de », il y en a beaucoup : le nom prend un s, des milliers de crevettes.'),
    P('a1-oce-410', 4, T, 'Aucune', 'étoile', 'étoile', 'de mer ne bouge sur le rocher.', 'Après « aucune », le nom reste au singulier : on écrit « aucune étoile », sans s.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 : QCM, les 4 formes de l'adjectif
    A('a2-oce-101', 1, T, 'Une', 'petit', 'petite', 'pieuvre se cache sous une pierre.', 'L\'adjectif parle de « pieuvre », un nom féminin singulier (« une ») : on ajoute un e.', ['petit', 'petits', 'petites']),
    A('a2-oce-102', 1, T, 'Les crabes', 'vert', 'verts', 'se cachent dans les algues.', 'L\'adjectif parle de « les crabes » (masculin pluriel) : on ajoute un s, verts.', ['vert', 'verte', 'vertes']),
    A('a2-oce-103', 1, T, 'Le voilier hisse une voile', 'blanc', 'blanche', 'au-dessus du pont.', 'L\'adjectif parle de « une voile » (féminin singulier) : « blanc » devient « blanche ».', ['blanc', 'blancs', 'blanches']),
    A('a2-oce-104', 1, T, 'Nous marchons sur des plages', 'désert', 'désertes', 'au lever du jour.', 'L\'adjectif parle de « des plages » (féminin pluriel) : on ajoute un e et un s.', ['désert', 'déserte', 'déserts']),
    A('a2-oce-105', 1, T, 'Un', 'grand', 'grand', 'phare veille sur la côte.', 'L\'adjectif parle de « un phare » (masculin singulier) : il reste tel quel, sans e ni s.', ['grande', 'grands', 'grandes']),
    A('a2-oce-106', 1, T, 'Les baleines', 'bleu', 'bleues', 'sont les plus gros animaux du monde.', 'L\'adjectif parle de « les baleines » (féminin pluriel) : on ajoute un e et un s.', ['bleu', 'bleue', 'bleus']),
    A('a2-oce-107', 1, T, 'Le plongeur découvre une grotte', 'profond', 'profonde', 'sous la falaise.', 'L\'adjectif parle de « une grotte » (féminin singulier) : on ajoute un e, profonde.', ['profond', 'profonds', 'profondes']),
    A('a2-oce-108', 1, T, 'Des coquillages', 'rond', 'ronds', 'brillent sur le sable mouillé.', 'L\'adjectif parle de « des coquillages » (masculin pluriel) : on ajoute un s, ronds.', ['rond', 'ronde', 'rondes']),
    A('a2-oce-109', 1, T, 'Les pêcheurs déchargent des caisses', 'lourd', 'lourdes', 'sur le quai.', 'L\'adjectif parle de « des caisses » (féminin pluriel) : on ajoute un e et un s.', ['lourd', 'lourde', 'lourds']),
    A('a2-oce-110', 1, T, 'La tortue avance sur le sable', 'chaud', 'chaud', 'vers la mer.', 'L\'adjectif parle de « le sable » (masculin singulier) : il reste tel quel, sans e ni s.', ['chaude', 'chauds', 'chaudes']),
    // Palier 2 : saisie, féminin en +e, pluriel en +s
    A('a2-oce-201', 2, T, 'La plongeuse porte une combinaison', 'noir', 'noire', 'et des palmes jaunes.', 'L\'adjectif parle de « une combinaison » (féminin singulier) : on ajoute un e, noire.'),
    A('a2-oce-202', 2, T, 'Le phoque se repose sur des rochers', 'plat', 'plats', 'au soleil.', 'L\'adjectif parle de « des rochers » (masculin pluriel) : on ajoute un s, plats.'),
    A('a2-oce-203', 2, T, 'Une méduse', 'transparent', 'transparente', 'flotte près de la surface.', 'L\'adjectif parle de « une méduse » (féminin singulier) : on ajoute un e, transparente.'),
    A('a2-oce-204', 2, T, 'Le récif abrite des éponges', 'rouge', 'rouges', 'et des algues.', 'L\'adjectif parle de « des éponges » (féminin pluriel) : « rouge » finit déjà par e, on ajoute un s.'),
    A('a2-oce-205', 2, T, 'Les voiliers glissent sur une eau', 'clair', 'claire', 'et tranquille.', 'L\'adjectif parle de « une eau » (féminin singulier) : on ajoute un e, claire.'),
    A('a2-oce-206', 2, T, 'Les océanographes mesurent des courants', 'froid', 'froids', 'au large des côtes.', 'L\'adjectif parle de « des courants » (masculin pluriel) : on ajoute un s, froids.'),
    A('a2-oce-207', 2, T, 'Le soir, des lanternes', 'brillant', 'brillantes', 'éclairent le port.', 'L\'adjectif parle de « des lanternes » (féminin pluriel) : on ajoute un e et un s.'),
    A('a2-oce-208', 2, T, 'Les tortues', 'marin', 'marines', 'pondent dans le sable des plages.', 'L\'adjectif parle de « les tortues » (féminin pluriel) : on ajoute un e et un s, marines.'),
    A('a2-oce-209', 2, T, 'Le marin enfile une veste', 'bleu', 'bleue', 'avant de sortir en mer.', 'L\'adjectif parle de « une veste » (féminin singulier) : on ajoute un e, bleue.'),
    A('a2-oce-210', 2, T, 'Les enfants construisent des châteaux', 'géant', 'géants', 'sur la plage.', 'L\'adjectif parle de « des châteaux » (masculin pluriel) : on ajoute un s, géants.'),
    // Palier 3 : saisie, féminins et pluriels irréguliers
    A('a2-oce-301', 3, T, 'Une otarie', 'joyeux', 'joyeuse', 'joue avec un ballon.', 'L\'adjectif parle de « une otarie » (féminin singulier) : « joyeux » devient « joyeuse ».'),
    A('a2-oce-302', 3, T, 'Le club de plongée achète une bouteille', 'neuf', 'neuve', 'pour chaque élève.', 'L\'adjectif parle de « une bouteille » (féminin singulier) : « neuf » devient « neuve ».'),
    A('a2-oce-303', 3, T, 'Une brise', 'léger', 'légère', 'pousse le voilier vers le large.', 'L\'adjectif parle de « une brise » (féminin singulier) : « léger » devient « légère », avec un accent grave.'),
    A('a2-oce-304', 3, T, 'Le marin raconte une', 'ancien', 'ancienne', 'légende du port.', 'L\'adjectif parle de « une légende » (féminin singulier) : « ancien » devient « ancienne », on double le n.'),
    A('a2-oce-305', 3, T, 'Les poissons', 'tropical', 'tropicaux', 'du récif brillent devant les hublots du Nautilus.', 'L\'adjectif parle de « les poissons » (masculin pluriel) : « tropical » devient « tropicaux ».'),
    A('a2-oce-306', 3, T, 'Sur la plage, on sent une', 'doux', 'douce', 'chaleur sous les pieds.', 'L\'adjectif parle de « une chaleur » (féminin singulier) : « doux » devient « douce ».'),
    A('a2-oce-307', 3, T, 'Les baleines parcourent de', 'long', 'longues', 'distances chaque année.', 'L\'adjectif parle de « distances » (féminin pluriel) : « long » devient « longues », avec un u.'),
    A('a2-oce-308', 3, T, 'Une', 'gentil', 'gentille', 'monitrice nous apprend à plonger.', 'L\'adjectif parle de « une monitrice » (féminin singulier) : « gentil » devient « gentille ».'),
    A('a2-oce-309', 3, T, 'La baie offre une', 'beau', 'belle', 'vue sur les îles.', 'L\'adjectif parle de « une vue » (féminin singulier) : « beau » devient « belle ».'),
    A('a2-oce-310', 3, T, 'Le capitaine déplie une', 'vieux', 'vieille', 'carte des courants.', 'L\'adjectif parle de « une carte » (féminin singulier) : « vieux » devient « vieille ».'),
    // Palier 4 : saisie, pièges (attribut, adjectif loin ou avant le nom, masculin + féminin)
    A('a2-oce-401', 4, T, 'Les filles du club de voile semblent', 'content', 'contentes', 'après la régate.', '« Sembler » relie l\'adjectif au sujet « les filles » (féminin pluriel) : on ajoute un e et un s.'),
    A('a2-oce-402', 4, T, 'Au large, on aperçoit des bouées', 'orange', 'orange', 'qui signalent les filets.', '« Orange » est d\'abord le nom d\'un fruit : employé comme couleur, il reste invariable, des bouées orange.'),
    A('a2-oce-403', 4, T, 'Le lagon offre des eaux', 'bleu', 'bleu', 'clair d\'une grande beauté.', 'Quand la couleur est précisée par un autre mot (« bleu clair »), l\'adjectif de couleur reste invariable : des eaux bleu clair.'),
    A('a2-oce-404', 4, T, 'Les algues de la baie, souples et', 'long', 'longues', ', ondulent dans le courant.', 'L\'adjectif est loin, mais il parle de « les algues » (féminin pluriel) : « long » devient « longues ».'),
    A('a2-oce-405', 4, T, 'Nous admirons de', 'beau', 'beaux', 'dauphins près du bateau.', 'L\'adjectif est placé avant le nom « dauphins » (masculin pluriel) : « beau » devient « beaux ».'),
    A('a2-oce-406', 4, T, 'Le phoque et la loutre sont', 'joueur', 'joueurs', 'dans l\'eau.', 'Un nom masculin (« le phoque ») et un nom féminin (« la loutre ») : l\'adjectif va au masculin pluriel.'),
    A('a2-oce-407', 4, T, 'Le ciel et la mer sont', 'bleu', 'bleus', 'aujourd\'hui.', 'Avec « le ciel » (masculin) et « la mer » (féminin), l\'adjectif se met au masculin pluriel : bleus.'),
    A('a2-oce-408', 4, T, 'Les voiles et les bouées du port sont', 'neuf', 'neuves', 'cette saison.', 'Les deux noms, « les voiles » et « les bouées », sont féminins : l\'adjectif va au féminin pluriel, et « neuf » devient « neuves ».'),
    A('a2-oce-409', 4, T, 'La pieuvre, qui change de couleur en un instant, est très', 'malin', 'maligne', '.', 'L\'adjectif est loin, mais il parle de « la pieuvre » (féminin singulier) : « malin » devient « maligne ».'),
    A('a2-oce-410', 4, T, 'Les', 'premier', 'premières', 'étoiles s\'allument au-dessus du phare.', 'L\'adjectif est placé avant le nom « étoiles » (féminin pluriel) : « premier » devient « premières ».')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 : QCM, sujet juste devant le verbe
    V('a3-oce-101', 1, T, 'Les dauphins', 'nager', 'nagent', 'autour du Nautilus.', 'Le sujet « les dauphins » est au pluriel, comme « ils » : le verbe prend -ent.', ['nage', 'nages', 'nager']),
    V('a3-oce-102', 1, T, 'La pieuvre', 'changer', 'change', 'de couleur pour se cacher.', 'Le sujet « la pieuvre » est au singulier, comme « elle » : le verbe finit par -e.', ['changes', 'changent', 'changer']),
    V('a3-oce-103', 1, T, 'Tu', 'ramasser', 'ramasses', 'des coquillages pour ta collection.', 'Avec le sujet « tu », le verbe en -er prend un s à la fin : tu ramasses.', ['ramasse', 'ramassent', 'ramasser']),
    V('a3-oce-104', 1, T, 'Nous', 'observer', 'observons', 'les poissons avec un masque.', 'Avec le sujet « nous », le verbe se termine par -ons : nous observons.', ['observe', 'observent', 'observer']),
    V('a3-oce-105', 1, T, 'Vous', 'regarder', 'regardez', 'le phare depuis la plage.', 'Avec le sujet « vous », le verbe se termine par -ez : vous regardez.', ['regarde', 'regardent', 'regarder']),
    V('a3-oce-106', 1, T, 'Le voilier', 'entrer', 'entre', 'dans le port.', 'Le sujet « le voilier » est au singulier, comme « il » : le verbe finit par -e.', ['entres', 'entrent', 'entrer']),
    V('a3-oce-107', 1, T, 'Les baleines', 'chanter', 'chantent', 'sous l\'eau pour communiquer.', 'Le sujet « les baleines » est au pluriel, comme « elles » : le verbe prend -ent.', ['chante', 'chantes', 'chanter']),
    V('a3-oce-108', 1, T, 'Je', 'plonger', 'plonge', 'avec mon moniteur près des rochers.', 'Avec le sujet « je », le verbe en -er finit par -e, sans s : je plonge.', ['plonges', 'plongent', 'plonger']),
    V('a3-oce-109', 1, T, 'Les vagues', 'caresser', 'caressent', 'doucement le sable.', 'Le sujet « les vagues » est au pluriel, comme « elles » : le verbe prend -ent.', ['caresse', 'caresses', 'caresser']),
    V('a3-oce-110', 1, T, 'Le gardien', 'allumer', 'allume', 'la lanterne du phare.', 'Le sujet « le gardien » est au singulier, comme « il » : le verbe finit par -e.', ['allumes', 'allument', 'allumer']),
    // Palier 2 : saisie, verbes en -er avec tous les sujets
    V('a3-oce-201', 2, T, 'Je ne', 'nager', 'nage', 'jamais au-delà de la bouée rouge.', 'Avec le sujet « je », le verbe en -er finit par -e, sans s, même avec « ne » au milieu : je ne nage jamais.'),
    V('a3-oce-202', 2, T, 'Tu', 'admirer', 'admires', 'les couleurs du récif de corail.', 'Avec le sujet « tu », le verbe prend un s à la fin : tu admires.'),
    V('a3-oce-203', 2, T, 'Pour observer le récif, la plongeuse', 'porter', 'porte', 'un masque et un tuba.', 'Le sujet « la plongeuse » est au singulier, comme « elle » : le verbe finit par -e, elle porte.'),
    V('a3-oce-204', 2, T, 'On', 'pêcher', 'pêche', 'des crevettes à marée basse.', 'Le sujet « on » se conjugue comme « il » : le verbe finit par -e, on pêche.'),
    V('a3-oce-205', 2, T, 'Nous', 'longer', 'longeons', 'la côte en kayak.', 'Avec le sujet « nous », le verbe prend -ons, et on garde le e après le g : nous longeons.'),
    V('a3-oce-206', 2, T, 'Vous', 'explorer', 'explorez', 'les grottes sous-marines de la baie.', 'Avec le sujet « vous », le verbe se termine par -ez : vous explorez.'),
    V('a3-oce-207', 2, T, 'Dans L\'Île au trésor, les marins', 'hisser', 'hissent', 'la grande voile du bateau.', 'Le sujet « les marins » est au pluriel, comme « ils » : le verbe prend -ent, même si on ne l\'entend pas.'),
    V('a3-oce-208', 2, T, 'Dans la flaque, les deux sœurs', 'compter', 'comptent', 'les étoiles de mer.', 'Le sujet « les deux sœurs » est au pluriel, comme « elles » : le verbe prend -ent, même si on ne l\'entend pas.'),
    V('a3-oce-209', 2, T, 'La marée', 'monter', 'monte', 'très vite dans la baie.', 'Le sujet « la marée » est au singulier, comme « elle » : le verbe finit par -e.'),
    V('a3-oce-210', 2, T, 'Les océanographes', 'étudier', 'étudient', 'les courants de l\'Atlantique.', 'Le sujet « les océanographes » est au pluriel, comme « ils » : le verbe prend -ent.'),
    // Palier 3 : saisie, verbes fréquents des 2e et 3e groupes
    V('a3-oce-301', 3, T, 'Les petits poissons', 'grandir', 'grandissent', 'à l\'abri du récif.', 'Le sujet « les petits poissons » est au pluriel : le verbe « grandir » devient « grandissent ».'),
    V('a3-oce-302', 3, T, 'Le phare', 'être', 'est', 'le plus haut bâtiment du port.', 'Le sujet « le phare » est au singulier, comme « il » : le verbe « être » devient « est ».'),
    V('a3-oce-303', 3, T, 'Les pieuvres', 'avoir', 'ont', 'trois cœurs et du sang bleu.', 'Le sujet « les pieuvres » est au pluriel, comme « elles » : le verbe « avoir » devient « ont ».'),
    V('a3-oce-304', 3, T, 'Nous', 'aller', 'allons', 'au port pour voir les bateaux.', 'Avec le sujet « nous », le verbe « aller » se termine par -ons : nous allons.'),
    V('a3-oce-305', 3, T, 'Vous', 'faire', 'faites', 'une promenade en voilier.', 'Avec le sujet « vous », le verbe « faire » devient « faites », et non « faisez ».'),
    V('a3-oce-306', 3, T, 'Tu', 'prendre', 'prends', 'ton masque et tes palmes.', 'Avec le sujet « tu », le verbe « prendre » devient « prends », avec un s.'),
    V('a3-oce-307', 3, T, 'Les baleines', 'venir', 'viennent', 'chaque hiver dans ces eaux chaudes.', 'Le sujet « les baleines » est au pluriel : le verbe « venir » devient « viennent ».'),
    V('a3-oce-308', 3, T, 'Je', 'voir', 'vois', 'un banc de sardines sous le bateau.', 'Avec le sujet « je », le verbe « voir » devient « vois », avec un s.'),
    V('a3-oce-309', 3, T, 'Les dauphins', 'pouvoir', 'peuvent', 'dormir avec un œil ouvert.', 'Le sujet « les dauphins » est au pluriel : le verbe « pouvoir » devient « peuvent ».'),
    V('a3-oce-310', 3, T, 'L\'océanographe', 'écrire', 'écrit', 'ses observations dans un carnet.', 'Le sujet « l\'océanographe » est au singulier, comme « il » ou « elle » : le verbe « écrire » devient « écrit ».'),
    // Palier 4 : saisie, pièges (inversion, sujet éloigné, pronom complément, qui, deux sujets)
    V('a3-oce-401', 4, T, 'Sous le récif', 'vivre', 'vivent', 'des milliers de petits poissons.', 'Le sujet est après le verbe : qui est-ce qui vit ? « des milliers de petits poissons », au pluriel, donc -ent.'),
    V('a3-oce-402', 4, T, 'Au bout de la jetée', 'briller', 'brille', 'la lumière du phare.', 'Le sujet est après le verbe : qui est-ce qui brille ? « la lumière du phare », au singulier.'),
    V('a3-oce-403', 4, T, 'La plongeuse, avec ses palmes jaunes,', 'descendre', 'descend', 'vers le récif.', 'Le sujet « la plongeuse » est loin du verbe, mais il est au singulier : elle descend, sans s.'),
    V('a3-oce-404', 4, T, 'Les dauphins nous', 'suivre', 'suivent', 'jusqu\'au port.', '« Nous » n\'est pas le sujet : qui est-ce qui suit ? « les dauphins », au pluriel, donc -ent.'),
    V('a3-oce-405', 4, T, 'J\'aime les phoques : je les', 'photographier', 'photographie', 'depuis la barque.', '« Les » n\'est pas le sujet : le sujet est « je », donc le verbe finit par -e, sans -ent.'),
    V('a3-oce-406', 4, T, 'J\'écoute les mouettes qui', 'crier', 'crient', 'au-dessus du port.', '« Qui » remplace « les mouettes », au pluriel : le verbe prend -ent, elles crient.'),
    V('a3-oce-407', 4, T, 'Léo et Mia', 'construire', 'construisent', 'un château de sable près de l\'eau.', 'Il y a deux sujets, « Léo et Mia » : c\'est comme « ils », le verbe prend -ent.'),
    V('a3-oce-408', 4, T, 'Le voilier et le ferry', 'quitter', 'quittent', 'le port en même temps.', 'Il y a deux sujets, « le voilier et le ferry » : c\'est comme « ils », le verbe prend -ent.'),
    V('a3-oce-409', 4, T, 'Les bateaux rentrent, et le gardien du phare les', 'saluer', 'salue', 'de la main.', '« Les » n\'est pas le sujet : qui est-ce qui salue ? « le gardien », au singulier, donc pas de -ent.'),
    V('a3-oce-410', 4, T, 'Sur la plage', 'dormir', 'dorment', 'deux phoques.', 'Le sujet est après le verbe : qui est-ce qui dort ? « deux phoques », au pluriel, donc -ent.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 : QCM, mélange
    C('a4-oce-101', 1, T, 'Les', 'récif', 'récifs', 'de corail abritent des milliers d\'espèces.', 'Après « les », le nom est au pluriel : on ajoute un s, les récifs de corail.', ['récif', 'récifx', 'récifent']),
    C('a4-oce-102', 1, T, 'Les étoiles de mer', 'avancer', 'avancent', 'très lentement sur le rocher.', 'Le sujet « les étoiles de mer » est au pluriel, comme « elles » : le verbe prend -ent.', ['avance', 'avances', 'avancer']),
    C('a4-oce-103', 1, T, 'Une mouette', 'gourmand', 'gourmande', 'guette les sardines du pêcheur.', 'L\'adjectif parle de « une mouette » (féminin singulier) : on ajoute un e, gourmande.', ['gourmand', 'gourmands', 'gourmandes']),
    C('a4-oce-104', 1, T, 'Nous', 'ranger', 'rangeons', 'les gilets dans le coffre du bateau.', 'Avec le sujet « nous », le verbe prend -ons, et on garde le e après le g : nous rangeons.', ['range', 'rangent', 'rangons']),
    C('a4-oce-105', 1, T, 'Les', 'bocal', 'bocaux', 'du laboratoire contiennent de l\'eau de mer.', 'Après « les », le nom est au pluriel : « bocal » devient « bocaux » (-al donne -aux).', ['bocals', 'bocal', 'bocauxs']),
    C('a4-oce-106', 1, T, 'Les pêcheurs vendent des moules', 'noir', 'noires', 'sur le quai.', 'L\'adjectif parle de « des moules » (féminin pluriel) : on ajoute un e et un s, noires.', ['noir', 'noire', 'noirs']),
    C('a4-oce-107', 1, T, 'Tu', 'remplir', 'remplis', 'ton seau d\'eau de mer.', 'Avec le sujet « tu », le verbe « remplir » se termine par un s : tu remplis.', ['remplit', 'remplissent', 'remplir']),
    C('a4-oce-108', 1, T, 'Chaque', 'bateau', 'bateau', 'a son numéro sur la coque.', 'Après « chaque », le nom reste au singulier : on écrit « chaque bateau », sans x.', ['bateaux', 'bateaus', 'bateauxs']),
    C('a4-oce-109', 1, T, 'Les plages', 'être', 'sont', 'idéales pour pique-niquer.', 'Le sujet « les plages » est au pluriel, comme « elles » : le verbe « être » devient « sont ».', ['est', 'es', 'être']),
    C('a4-oce-110', 1, T, 'Le plongeur suit un poisson', 'violet', 'violet', 'entre les rochers.', 'L\'adjectif parle de « un poisson » (masculin singulier) : il reste tel quel, sans e ni s.', ['violette', 'violets', 'violettes']),
    // Palier 2 : saisie, groupes nominaux complets
    C('a4-oce-201', 2, T, 'Les', 'poisson', 'poissons', 'multicolores nagent entre les coraux.', 'Après « les », le nom est au pluriel, comme l\'adjectif « multicolores » : on écrit « poissons ».'),
    C('a4-oce-202', 2, T, 'Des dauphins', 'agile', 'agiles', 'entourent notre bateau.', 'L\'adjectif parle de « des dauphins » (masculin pluriel) : on ajoute un s, agiles.'),
    C('a4-oce-203', 2, T, 'Ces jolies', 'coquille', 'coquilles', 'roses viennent de la plage voisine.', 'Après « ces », le nom est au pluriel, comme « jolies » et « roses » : on écrit « coquilles ».'),
    C('a4-oce-204', 2, T, 'Le port abrite de nombreux', 'chalutier', 'chalutiers', 'bleus et rouges.', 'Après « de nombreux », il y en a beaucoup : le nom prend un s, des chalutiers.'),
    C('a4-oce-205', 2, T, 'Une raie', 'gracieux', 'gracieuse', 'glisse au-dessus du sable.', 'L\'adjectif parle de « une raie » (féminin singulier) : « gracieux » devient « gracieuse ».'),
    C('a4-oce-206', 2, T, 'Nos grandes', 'serviette', 'serviettes', 'sèchent au soleil.', 'Après « nos », le nom est au pluriel, comme l\'adjectif « grandes » : on écrit « serviettes ».'),
    C('a4-oce-207', 2, T, 'Le marin attache des cordes', 'solide', 'solides', 'au ponton.', 'L\'adjectif parle de « des cordes » (féminin pluriel) : « solide » finit par e, on ajoute un s.'),
    C('a4-oce-208', 2, T, 'Les marées', 'haut', 'hautes', 'recouvrent le sable de la plage.', 'L\'adjectif parle de « les marées » (féminin pluriel) : on ajoute un e et un s, hautes.'),
    C('a4-oce-209', 2, T, 'Ces énormes', 'baleine', 'baleines', 'grises voyagent vers le sud en hiver.', 'Après « ces », le nom est au pluriel, comme « énormes » et « grises » : on écrit « baleines ».'),
    C('a4-oce-210', 2, T, 'Le phoque a une fourrure', 'épais', 'épaisse', 'et imperméable.', 'L\'adjectif parle de « une fourrure » (féminin singulier) : « épais » devient « épaisse ».'),
    // Palier 3 : saisie, verbe avec un sujet complexe
    C('a4-oce-301', 3, T, 'Les poissons du récif', 'chercher', 'cherchent', 'de la nourriture entre les coraux.', 'Le chef du sujet est « les poissons », au pluriel, et non « récif » : le verbe prend -ent.'),
    C('a4-oce-302', 3, T, 'Le groupe des plongeurs', 'remonter', 'remonte', 'lentement vers la surface.', 'Le chef du sujet est « le groupe », au singulier, et non « plongeurs » : le verbe finit par -e.'),
    C('a4-oce-303', 3, T, 'Les bateaux de pêche', 'rentrer', 'rentrent', 'au port avant la nuit.', 'Le chef du sujet est « les bateaux », au pluriel, et non « pêche » : le verbe prend -ent.'),
    C('a4-oce-304', 3, T, 'La lumière des phares', 'guider', 'guide', 'les marins dans la nuit.', 'Le chef du sujet est « la lumière », au singulier, et non « phares » : le verbe finit par -e.'),
    C('a4-oce-305', 3, T, 'Les bras de la pieuvre', 'posséder', 'possèdent', 'des centaines de ventouses.', 'Le chef du sujet est « les bras », au pluriel : le verbe prend -ent, et le é devient è.'),
    C('a4-oce-306', 3, T, 'Le chant des baleines', 'traverser', 'traverse', 'l\'océan sur de longues distances.', 'Le chef du sujet est « le chant », au singulier, et non « baleines » : le verbe finit par -e.'),
    C('a4-oce-307', 3, T, 'Les enfants de la colonie', 'partir', 'partent', 'à la plage après le déjeuner.', 'Le chef du sujet est « les enfants », au pluriel : le verbe « partir » devient « partent ».'),
    C('a4-oce-308', 3, T, 'La classe de Lucas', 'visiter', 'visite', 'l\'aquarium de la ville.', 'Le chef du sujet est « la classe », au singulier, comme « elle » : le verbe finit par -e.'),
    C('a4-oce-309', 3, T, 'Les coquillages de ma collection', 'venir', 'viennent', 'de plages du monde entier.', 'Le chef du sujet est « les coquillages », au pluriel : le verbe « venir » devient « viennent ».'),
    C('a4-oce-310', 3, T, 'L\'équipe du laboratoire marin', 'mesurer', 'mesure', 'la hauteur des marées.', 'Le chef du sujet est « l\'équipe », au singulier, et non « laboratoire » : elle mesure, le verbe finit par -e.'),
    // Palier 4 : saisie, pièges mélangés
    C('a4-oce-401', 4, T, 'Au-dessus des vagues', 'voler', 'volent', 'des dizaines de mouettes.', 'Le sujet est après le verbe : qui est-ce qui vole ? « des dizaines de mouettes », au pluriel, donc -ent.'),
    C('a4-oce-402', 4, T, 'Chaque', 'coquillage', 'coquillage', 'de la boîte porte une étiquette.', 'Après « chaque », le nom reste au singulier, même s\'il y a beaucoup de coquillages dans la boîte.'),
    C('a4-oce-403', 4, T, 'Le pull et la veste du marin sont', 'chaud', 'chauds', 'et confortables.', 'Avec « le pull » (masculin) et « la veste » (féminin), l\'adjectif se met au masculin pluriel : chauds.'),
    C('a4-oce-404', 4, T, 'Les tortues de mer, après un long voyage,', 'revenir', 'reviennent', 'sur la plage.', 'Le sujet « les tortues de mer » est loin du verbe, mais il est au pluriel : elles reviennent.'),
    C('a4-oce-405', 4, T, 'Nous longeons de', 'haut', 'hautes', 'falaises blanches.', 'L\'adjectif est placé avant le nom « falaises » (féminin pluriel) : on ajoute un e et un s, hautes.'),
    C('a4-oce-406', 4, T, 'Chaque année, les baleines passent ici, et les océanographes les', 'compter', 'comptent', 'avec soin.', '« Les » n\'est pas le sujet : qui est-ce qui compte ? « les océanographes », au pluriel, donc -ent.'),
    C('a4-oce-407', 4, T, 'Le phare et la cabane du gardien sont', 'blanc', 'blancs', 'comme la neige.', 'Avec « le phare » (masculin) et « la cabane » (féminin), l\'adjectif se met au masculin pluriel : blancs.'),
    C('a4-oce-408', 4, T, 'Près du phare', 'passer', 'passe', 'un énorme paquebot blanc.', 'Le sujet est après le verbe : qui est-ce qui passe ? « un énorme paquebot », au singulier, donc -e.'),
    C('a4-oce-409', 4, T, 'Les mouettes, que le vent rend', 'joueur', 'joueuses', ', tournoient au-dessus du port.', 'L\'adjectif se rapporte à « que », qui remplace « les mouettes » (féminin pluriel) : « joueur » devient « joueuses ».'),
    C('a4-oce-410', 4, T, 'Le capitaine, avec ses deux matelots,', 'préparer', 'prépare', 'le voilier pour la course.', 'Le sujet est « le capitaine », au singulier ; « avec ses deux matelots » n\'en fait pas partie : -e.')
  ]);
})();
