/** Thème sport : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'sport';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 : QCM
    P('a1-spo-101', 1, T, 'Les', 'ballon', 'ballons', 'roulent sur la pelouse du stade.', 'Après « les », le nom est au pluriel : on ajoute un s, des ballons.', ['ballon', 'ballonx', 'ballones']),
    P('a1-spo-102', 1, T, 'Au gymnase, les enfants lancent des', 'balle', 'balles', 'contre le mur.', 'Après « des », le nom est au pluriel : on ajoute un s, des balles.', ['balle', 'ballex', 'ballent']),
    P('a1-spo-103', 1, T, 'Sur le lac, des', 'voilier', 'voiliers', 'font la course.', 'Après « des », le nom est au pluriel : on ajoute un s, des voiliers.', ['voilier', 'voilierx', 'voilieres']),
    P('a1-spo-104', 1, T, 'Au centre équestre, les', 'cavalière', 'cavalières', 'brossent leur poney.', 'Après « les », le nom est au pluriel : on ajoute un s, les cavalières.', ['cavalière', 'cavalièrex', 'cavalièrent']),
    P('a1-spo-105', 1, T, 'La championne a gagné trois', 'médaille', 'médailles', 'aux Jeux olympiques.', 'Le petit mot « trois » annonce plusieurs médailles : le nom prend un s.', ['médaille', 'médailes', 'médaillent']),
    P('a1-spo-106', 1, T, 'Les', 'supporter', 'supporters', 'chantent pour notre club.', 'Après « les », le nom est au pluriel : on ajoute un s, les supporters.', ['supporter', 'supporterx', 'supporteres']),
    P('a1-spo-107', 1, T, 'Mes', 'copain', 'copains', 'jouent au basket après l\'école.', 'Le petit mot « mes » annonce le pluriel : on ajoute un s, mes copains.', ['copain', 'copainx', 'copaines']),
    P('a1-spo-108', 1, T, 'Ces', 'raquette', 'raquettes', 'de tennis sont très légères.', 'Le petit mot « ces » annonce le pluriel : on ajoute un s, ces raquettes.', ['raquette', 'raquettent', 'raquettex']),
    P('a1-spo-109', 1, T, 'Le', 'joueur', 'joueur', 'serre la main de l\'arbitre.', 'Le petit mot « le » annonce un seul joueur : le nom reste au singulier, sans s.', ['joueurs', 'joueurx', 'joueurent']),
    P('a1-spo-110', 1, T, 'Le gardien arrête un', 'tir', 'tir', 'puissant du capitaine.', 'Le petit mot « un » annonce un seul tir : le nom reste au singulier, sans s.', ['tirs', 'tirx', 'tire']),

    // Palier 2 : saisie, s régulier, -eau, -eu, -au
    P('a1-spo-201', 2, T, 'Les', 'nageur', 'nageurs', 'plongent dans le bassin au coup de sifflet.', 'Après « les », le nom est au pluriel : on ajoute un s, les nageurs.'),
    P('a1-spo-202', 2, T, 'Le club achète des', 'pneu', 'pneus', 'neufs pour les vélos de course.', 'Après « des », le nom est au pluriel. « Pneu » est une exception des mots en -eu : il prend un s.'),
    P('a1-spo-203', 2, T, 'Au bord du terrain, les', 'drapeau', 'drapeaux', 'flottent au vent.', 'Après « les », le nom est au pluriel. Les mots en -eau prennent un x : des drapeaux.'),
    P('a1-spo-204', 2, T, 'Les', 'cheveu', 'cheveux', 'de la gymnaste forment un joli chignon.', 'Après « les », le nom est au pluriel. Les mots en -eu prennent un x : des cheveux.'),
    P('a1-spo-205', 2, T, 'Les', 'skieur', 'skieurs', 'descendent la piste noire en slalom.', 'Après « les », le nom est au pluriel : on ajoute un s, les skieurs.'),
    P('a1-spo-206', 2, T, 'Avant le match, les', 'tuyau', 'tuyaux', 'arrosent la pelouse.', 'Après « les », le nom est au pluriel. Les mots en -au prennent un x : un tuyau, des tuyaux.'),
    P('a1-spo-207', 2, T, 'Les grimpeurs s\'accrochent aux', 'prise', 'prises', 'du mur d\'escalade.', 'Le petit mot « aux » veut dire « à les » : il annonce le pluriel, on ajoute un s.'),
    P('a1-spo-208', 2, T, 'Les sportifs rangent les sacs dans des', 'casier', 'casiers', 'en métal.', 'Après « des », le nom est au pluriel : on ajoute un s, des casiers.'),
    P('a1-spo-209', 2, T, 'Les gymnastes lancent des', 'cerceau', 'cerceaux', 'très haut, puis les rattrapent.', 'Après « des », le nom est au pluriel. Les mots en -eau prennent un x : des cerceaux.'),
    P('a1-spo-210', 2, T, 'Mes deux', 'frère', 'frères', 'font du football le samedi matin.', 'Le petit mot « deux » annonce plusieurs frères : le nom prend un s.'),

    // Palier 3 : saisie, -al, -ail, -ou, noms invariables
    P('a1-spo-301', 3, T, 'Les', 'rival', 'rivaux', 'se serrent la main avant le match.', 'Après « les », le nom est au pluriel. Les mots en -al font -aux : un rival, des rivaux.'),
    P('a1-spo-302', 3, T, 'Notre ville organise deux', 'festival', 'festivals', 'de sports de glisse chaque été.', '« Deux » annonce le pluriel. « Festival » est une exception des mots en -al : il prend un s.'),
    P('a1-spo-303', 3, T, 'Les ouvriers terminent les', 'travail', 'travaux', 'de la nouvelle piscine.', 'Après « les », le nom est au pluriel. « Travail » fait partie des mots en -ail qui font -aux : des travaux.'),
    P('a1-spo-304', 3, T, 'Le judoka protège ses', 'genou', 'genoux', 'avec des genouillères.', '« Ses » annonce le pluriel. « Genou » est l\'un des sept mots en -ou qui prennent un x : des genoux.'),
    P('a1-spo-305', 3, T, 'Les coureurs de trail évitent les', 'caillou', 'cailloux', 'du sentier.', 'Après « les », le nom est au pluriel. « Caillou » est l\'un des sept mots en -ou qui prennent un x.'),
    P('a1-spo-306', 3, T, 'L\'entraîneur explique les', 'détail', 'détails', 'de la nouvelle tactique.', 'Après « les », le nom est au pluriel. « Détail » fait comme la plupart des mots en -ail : il prend un s.'),
    P('a1-spo-307', 3, T, 'Ce parcours de golf compte dix-huit', 'trou', 'trous', '.', '« Dix-huit » annonce le pluriel. « Trou » ne fait pas partie des sept mots en -ou avec x : il prend un s.'),
    P('a1-spo-308', 3, T, 'Robin des Bois remporte les', 'prix', 'prix', 'du tournoi de tir à l\'arc.', 'Après « les », le nom est au pluriel, mais « prix » finit déjà par x : il ne change pas.'),
    P('a1-spo-309', 3, T, 'Les', 'tapis', 'tapis', 'de judo sont épais et souples.', 'Après « les », le nom est au pluriel, mais « tapis » finit déjà par s : il ne change pas.'),
    P('a1-spo-310', 3, T, 'L\'arbitre fait des', 'signal', 'signaux', 'avec ses bras.', 'Après « des », le nom est au pluriel. Les mots en -al font -aux : un signal, des signaux.'),

    // Palier 4 : saisie, pièges
    P('a1-spo-401', 4, T, 'Pour les spectateurs, ces deux finales ont été de vrais', 'régal', 'régals', '.', 'Après « de vrais », le nom est au pluriel. « Régal » est une exception des mots en -al : il prend un s, des régals.'),
    P('a1-spo-402', 4, T, 'Un des', 'cycliste', 'cyclistes', 'du peloton s\'échappe dans la dernière montée.', '« Un » ne commande pas le nom : on parle d\'un cycliste parmi plusieurs, « des cyclistes », donc le nom prend un s.'),
    P('a1-spo-403', 4, T, 'Plus d\'un', 'spectateur', 'spectateur', 'a sauté de joie dans les tribunes.', 'Même si l\'on pense à plusieurs personnes, « plus d\'un » est suivi du singulier : plus d\'un spectateur, sans s.'),
    P('a1-spo-404', 4, T, 'À la mi-temps, le tableau du stade affiche deux', 'zéro', 'zéros', '.', '« Deux » annonce le pluriel. Même si zéro veut dire « rien », le nom prend un s : deux zéros.'),
    P('a1-spo-405', 4, T, 'Le samedi, les enfants du quartier partent à', 'vélo', 'vélo', 'pour rejoindre le stade.', 'Il y a plusieurs enfants, mais « à vélo » dit comment on se déplace : le nom reste au singulier, sans s.'),
    P('a1-spo-406', 4, T, 'Avant le saut, la skieuse ferme les', 'œil', 'yeux', 'et se concentre.', 'Après « les », le nom est au pluriel. « Œil » change complètement au pluriel : un œil, des yeux.'),
    P('a1-spo-407', 4, T, 'Chaque', 'équipe', 'équipe', 'reçoit une coupe à la fin du tournoi.', 'Après « chaque », on parle d\'une seule équipe à la fois : le nom reste au singulier, sans s.'),
    P('a1-spo-408', 4, T, 'Aucun', 'nageur', 'nageur', 'ne quitte le bassin avant la fin.', 'Après « aucun », le nom reste au singulier : aucun veut dire « pas un seul », donc pas de s.'),
    P('a1-spo-409', 4, T, 'Le nombre de', 'licencié', 'licenciés', 'du club augmente chaque année.', '« Le nombre » est au singulier, mais on compte plusieurs licenciés : après « de », le nom se met au pluriel.'),
    P('a1-spo-410', 4, T, 'Avant le combat, le boxeur enfile ses gants de', 'boxe', 'boxe', 'tout neufs.', '« Ses » commande « gants », pas « boxe » : on parle d\'un seul sport, la boxe, donc ce nom reste au singulier.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 : QCM, les 4 formes de l'adjectif
    A('a2-spo-101', 1, T, 'Le gymnase possède un', 'grand', 'grand', 'mur d\'escalade.', 'L\'adjectif parle du « mur » (masculin singulier) : il reste tel quel, sans e ni s.', ['grande', 'grands', 'grandes']),
    A('a2-spo-102', 1, T, 'Une', 'petit', 'petite', 'nageuse traverse le bassin à grande vitesse.', 'L\'adjectif parle de « une nageuse » (féminin singulier) : on ajoute un e, petite.', ['petit', 'petits', 'petites']),
    A('a2-spo-103', 1, T, 'Les skieurs dévalent des pistes', 'glissant', 'glissantes', '.', 'L\'adjectif parle de « des pistes » (féminin pluriel) : on ajoute e et s, glissantes.', ['glissant', 'glissante', 'glissants']),
    A('a2-spo-104', 1, T, 'Les cyclistes grimpent des routes très', 'étroit', 'étroites', 'en montagne.', 'L\'adjectif parle de « des routes » (féminin pluriel) : on ajoute e et s, étroites.', ['étroit', 'étroite', 'étroits']),
    A('a2-spo-105', 1, T, 'Le basketteur réussit un tir', 'parfait', 'parfait', 'au dernier moment.', 'L\'adjectif parle de « un tir » (masculin singulier) : il reste tel quel, parfait.', ['parfaite', 'parfaits', 'parfaites']),
    A('a2-spo-106', 1, T, 'Les joueurs portent des maillots', 'vert', 'verts', 'et des shorts blancs.', 'L\'adjectif parle de « des maillots » (masculin pluriel) : on ajoute seulement un s, verts.', ['vert', 'verte', 'vertes']),
    A('a2-spo-107', 1, T, 'Notre entraîneuse est une femme très', 'patient', 'patiente', '.', 'L\'adjectif parle de « une femme » (féminin singulier) : on ajoute un e, patiente.', ['patient', 'patients', 'patientes']),
    A('a2-spo-108', 1, T, 'Le judoka porte une ceinture', 'noir', 'noire', 'autour de la taille.', 'L\'adjectif parle de « une ceinture » (féminin singulier) : on ajoute un e, noire.', ['noir', 'noirs', 'noires']),
    A('a2-spo-109', 1, T, 'Notre équipe forme une mêlée très', 'puissant', 'puissante', '.', 'L\'adjectif parle de « une mêlée » (féminin singulier) : on ajoute un e, puissante.', ['puissant', 'puissants', 'puissantes']),
    A('a2-spo-110', 1, T, 'Le public applaudit les patineuses', 'élégant', 'élégantes', 'sur la glace.', 'L\'adjectif parle de « les patineuses » (féminin pluriel) : on ajoute e et s, élégantes.', ['élégant', 'élégante', 'élégants']),

    // Palier 2 : saisie, féminin en +e, pluriel en +s
    A('a2-spo-201', 2, T, 'L\'équipe de football porte une tenue', 'bleu', 'bleue', 'pour ce match.', 'L\'adjectif parle de « une tenue » (féminin singulier) : on ajoute un e, bleue.'),
    A('a2-spo-202', 2, T, 'Les vélos de course ont des roues très', 'fin', 'fines', '.', 'L\'adjectif parle de « des roues » (féminin pluriel), pas des vélos : on ajoute e et s, fines.'),
    A('a2-spo-203', 2, T, 'La grimpeuse escalade une paroi', 'droit', 'droite', 'et lisse.', 'L\'adjectif parle de « une paroi » (féminin singulier) : on ajoute un e, droite.'),
    A('a2-spo-204', 2, T, 'Les sportifs boivent dans des gourdes', 'gris', 'grises', '.', 'L\'adjectif parle de « des gourdes » (féminin pluriel) : on ajoute e et s, grises.'),
    A('a2-spo-205', 2, T, 'Le judoka fait une prise', 'précis', 'précise', 'au bon moment.', 'L\'adjectif parle de « une prise » (féminin singulier) : on ajoute un e, précise.'),
    A('a2-spo-206', 2, T, 'Les cyclistes portent des casques', 'solide', 'solides', 'sur la route.', 'L\'adjectif parle de « des casques » (masculin pluriel) : « solide » finit déjà par e, on ajoute un s.'),
    A('a2-spo-207', 2, T, 'Les athlètes courent sur des pistes', 'rouge', 'rouges', 'en caoutchouc.', 'L\'adjectif parle de « des pistes » (féminin pluriel) : « rouge » a déjà un e, on ajoute un s.'),
    A('a2-spo-208', 2, T, 'Les nageuses portent des bonnets', 'jaune', 'jaunes', 'pour la course.', 'L\'adjectif parle de « des bonnets » (masculin pluriel), pas des nageuses : on ajoute un s.'),
    A('a2-spo-209', 2, T, 'Mes cousines sont des skieuses très', 'prudent', 'prudentes', '.', 'L\'adjectif parle de « des skieuses » (féminin pluriel) : on ajoute e et s, prudentes.'),
    A('a2-spo-210', 2, T, 'Les supporters chantent des chansons', 'amusant', 'amusantes', 'dans les tribunes.', 'L\'adjectif parle de « des chansons » (féminin pluriel) : on ajoute e et s, amusantes.'),

    // Palier 3 : saisie, féminins et pluriels irréguliers
    A('a2-spo-301', 3, T, 'La gagnante lève les bras avec une mine', 'heureux', 'heureuse', '.', 'L\'adjectif parle de « une mine » (féminin singulier). Au féminin, -eux devient -euse : heureuse.'),
    A('a2-spo-302', 3, T, 'Mon frère étrenne des chaussures', 'neuf', 'neuves', 'pour le match.', 'L\'adjectif parle de « des chaussures » (féminin pluriel). Au féminin, neuf devient neuve, puis on ajoute s.'),
    A('a2-spo-303', 3, T, 'La cycliste choisit une veste', 'léger', 'légère', 'pour la montée.', 'L\'adjectif parle de « une veste » (féminin singulier). Au féminin, -er devient -ère : légère.'),
    A('a2-spo-304', 3, T, 'L\'entraîneuse prépare une séance', 'complet', 'complète', 'avec course et étirements.', 'L\'adjectif parle de « une séance » (féminin singulier). « Complet » devient « complète », avec un accent.'),
    A('a2-spo-305', 3, T, 'Dans Les Patins d\'argent, Gretel glisse sur une glace', 'blanc', 'blanche', '.', 'L\'adjectif parle de « une glace » (féminin singulier). Au féminin, blanc devient blanche.'),
    A('a2-spo-306', 3, T, 'Les gymnastes s\'échauffent sur une musique', 'doux', 'douce', '.', 'L\'adjectif parle de « une musique » (féminin singulier). Au féminin, doux devient douce.'),
    A('a2-spo-307', 3, T, 'Les marathoniens parcourent une distance très', 'long', 'longue', '.', 'L\'adjectif parle de « une distance » (féminin singulier). Au féminin, long devient longue.'),
    A('a2-spo-308', 3, T, 'Notre capitaine est une fille très', 'gentil', 'gentille', '.', 'L\'adjectif parle de « une fille » (féminin singulier). Au féminin, gentil double le l : gentille.'),
    A('a2-spo-309', 3, T, 'Les supporters fêtent une', 'beau', 'belle', 'victoire de notre équipe.', 'L\'adjectif parle de « une victoire » (féminin singulier). Au féminin, beau devient belle.'),
    A('a2-spo-310', 3, T, 'Les athlètes participent à des championnats', 'national', 'nationaux', '.', 'L\'adjectif parle de « des championnats » (masculin pluriel). Les adjectifs en -al font -aux.'),

    // Palier 4 : saisie, pièges
    A('a2-spo-401', 4, T, 'Pour la finale, les joueurs néerlandais portent des maillots', 'orange', 'orange', '.', '« Orange » est d\'abord le nom d\'un fruit : employé comme adjectif de couleur, il reste invariable, des maillots orange.'),
    A('a2-spo-402', 4, T, 'Cette finale de tennis passionnante a duré deux heures et', 'demi', 'demie', '.', 'Placé après le nom, « demi » s\'accorde en genre avec « heure » (féminin), mais il reste au singulier : deux heures et demie.'),
    A('a2-spo-403', 4, T, 'La nouvelle piscine du quartier est très', 'grand', 'grande', '.', 'Après « est », l\'adjectif parle de « la piscine » (féminin singulier), pas du quartier : grande.'),
    A('a2-spo-404', 4, T, 'Les chaussures de sport de ma cousine sont', 'neuf', 'neuves', '.', 'L\'adjectif parle des « chaussures » (féminin pluriel), loin devant, pas de la cousine : neuves.'),
    A('a2-spo-405', 4, T, 'Le casque des cyclistes est très', 'léger', 'léger', '.', 'L\'adjectif parle du « casque » (masculin singulier), pas des cyclistes : il reste léger, sans s.'),
    A('a2-spo-406', 4, T, 'Nous admirons les', 'beau', 'belles', 'figures des patineuses.', 'L\'adjectif est placé avant le nom « figures » (féminin pluriel) : beau devient belles.'),
    A('a2-spo-407', 4, T, 'La skieuse s\'élance sur les', 'premier', 'premières', 'pentes de la saison.', 'L\'adjectif est placé avant le nom « pentes » (féminin pluriel) : premier devient premières.'),
    A('a2-spo-408', 4, T, 'Le maillot et la casquette du coureur sont', 'blanc', 'blancs', '.', 'Un nom masculin (« le maillot ») et un nom féminin (« la casquette ») : l\'adjectif va au masculin pluriel.'),
    A('a2-spo-409', 4, T, 'Mon frère et ma sœur sont très', 'sportif', 'sportifs', '.', '« Mon frère » et « ma sœur » : un masculin et un féminin ensemble, l\'adjectif va au masculin pluriel.'),
    A('a2-spo-410', 4, T, 'Le gardien et la gardienne de but restent', 'attentif', 'attentifs', 'jusqu\'au coup de sifflet final.', 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel, attentifs.')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 : QCM, sujet juste devant le verbe
    V('a3-spo-101', 1, T, 'Les footballeurs', 'jouer', 'jouent', 'sur un terrain mouillé.', '« Les footballeurs » est au pluriel : le verbe prend -ent, ils jouent.', ['joue', 'joues', 'jouer']),
    V('a3-spo-102', 1, T, 'La nageuse', 'plonger', 'plonge', 'du haut du plongeoir.', '« La nageuse » est au singulier : on peut dire « elle », le verbe finit par e, elle plonge.', ['plonges', 'plongent', 'plonger']),
    V('a3-spo-103', 1, T, 'Tu', 'lancer', 'lances', 'le ballon à ton coéquipier.', 'Le sujet est « tu » : au présent, le verbe prend un s, tu lances.', ['lance', 'lancent', 'lancer']),
    V('a3-spo-104', 1, T, 'Nous', 'gagner', 'gagnons', 'souvent les matchs à domicile.', 'Le sujet est « nous » : au présent, le verbe finit par -ons, nous gagnons.', ['gagnez', 'gagnent', 'gagner']),
    V('a3-spo-105', 1, T, 'Vous', 'grimper', 'grimpez', 'le long du mur d\'escalade.', 'Le sujet est « vous » : au présent, le verbe finit par -ez, vous grimpez.', ['grimpe', 'grimpent', 'grimper']),
    V('a3-spo-106', 1, T, 'Je', 'nager', 'nage', 'trois longueurs de bassin sans m\'arrêter.', 'Le sujet est « je » : pour un verbe en -er, le présent finit par e, je nage.', ['nages', 'nagent', 'nager']),
    V('a3-spo-107', 1, T, 'Les skieurs', 'slalomer', 'slaloment', 'entre les piquets.', '« Les skieurs » est au pluriel : on peut dire « ils », le verbe prend -ent, ils slaloment.', ['slalome', 'slalomes', 'slalomer']),
    V('a3-spo-108', 1, T, 'Elle', 'sauter', 'saute', 'au-dessus de la barre.', 'Le sujet est « elle », au singulier : le verbe finit par e, elle saute.', ['sautes', 'sautent', 'sauter']),
    V('a3-spo-109', 1, T, 'Le gardien', 'arrêter', 'arrête', 'le ballon.', '« Le gardien » est au singulier : on peut dire « il », le verbe finit par e, il arrête.', ['arrêtes', 'arrêtent', 'arrêter']),
    V('a3-spo-110', 1, T, 'Ils', 'pédaler', 'pédalent', 'jusqu\'à la ligne d\'arrivée.', 'Le sujet est « ils », au pluriel : le verbe prend -ent, ils pédalent.', ['pédale', 'pédales', 'pédaler']),

    // Palier 2 : saisie, verbes en -er
    V('a3-spo-201', 2, T, 'Heureusement, je ne', 'marquer', 'marque', 'jamais de but contre mon camp.', 'Le petit mot « ne » se glisse entre le sujet et le verbe, mais le sujet reste « je » : je marque, avec un e.'),
    V('a3-spo-202', 2, T, 'Pendant les matchs, tu', 'tirer', 'tires', 'souvent au but avec ton pied gauche.', 'Le sujet est « tu » : au présent, le verbe prend un s, tu tires.'),
    V('a3-spo-203', 2, T, 'On', 'encourager', 'encourage', 'les coureurs du bord de la route.', 'Le sujet « on » se conjugue comme « il » : le verbe finit par e, on encourage.'),
    V('a3-spo-204', 2, T, 'Avec notre club, nous', 'patiner', 'patinons', 'sur la glace de la patinoire chaque samedi.', 'Le sujet est « nous » : au présent, le verbe finit par -ons, nous patinons.'),
    V('a3-spo-205', 2, T, 'À la sortie du virage, vous', 'passer', 'passez', 'le relais à la coureuse suivante.', 'Le sujet est « vous » : au présent, le verbe finit par -ez, vous passez.'),
    V('a3-spo-206', 2, T, 'Elles', 'jongler', 'jonglent', 'avec le ballon sans le faire tomber.', 'Le sujet est « elles », au pluriel : le verbe prend -ent, elles jonglent.'),
    V('a3-spo-207', 2, T, 'Les joueuses de handball', 'dribbler', 'dribblent', 'jusqu\'au but.', '« Les joueuses » est au pluriel : on peut dire « elles », le verbe prend -ent, elles dribblent.'),
    V('a3-spo-208', 2, T, 'L\'arbitre', 'siffler', 'siffle', 'une faute au milieu du terrain.', '« L\'arbitre » est au singulier : on peut dire « il », le verbe finit par e, il siffle.'),
    V('a3-spo-209', 2, T, 'Pendant les vacances d\'hiver, mon oncle', 'skier', 'skie', 'avec ses amis dans les Alpes.', '« Mon oncle » est au singulier : on peut dire « il », le verbe finit par e, il skie.'),
    V('a3-spo-210', 2, T, 'Mes parents', 'regarder', 'regardent', 'le Tour de France à la télévision.', '« Mes parents » est au pluriel : on peut dire « ils », le verbe prend -ent, ils regardent.'),

    // Palier 3 : saisie, verbes des 2e et 3e groupes
    V('a3-spo-301', 3, T, 'Les coureurs', 'finir', 'finissent', 'le marathon sous les applaudissements.', '« Les coureurs » est au pluriel : finir devient « ils finissent », avec -issent.'),
    V('a3-spo-302', 3, T, 'Tu', 'courir', 'cours', 'aussi vite que Passepartout.', 'Le sujet est « tu » : au présent, courir devient « tu cours », avec un s.'),
    V('a3-spo-303', 3, T, 'Nous', 'être', 'sommes', 'fiers de notre équipe de rugby.', 'Le sujet est « nous » : le verbe être devient « nous sommes ».'),
    V('a3-spo-304', 3, T, 'Ils', 'avoir', 'ont', 'un entraînement de judo le mardi.', 'Le sujet est « ils », au pluriel : le verbe avoir devient « ils ont ».'),
    V('a3-spo-305', 3, T, 'Vous', 'faire', 'faites', 'du ski de fond cet hiver.', 'Le sujet est « vous » : le verbe faire devient « vous faites », sans -ez.'),
    V('a3-spo-306', 3, T, 'Je', 'prendre', 'prends', 'mon vélo pour aller au stade.', 'Le sujet est « je » : au présent, prendre devient « je prends », avec un s.'),
    V('a3-spo-307', 3, T, 'Les spectateurs', 'voir', 'voient', 'la balle passer au-dessus du filet.', '« Les spectateurs » est au pluriel : le verbe voir devient « ils voient ».'),
    V('a3-spo-308', 3, T, 'Elle', 'vouloir', 'veut', 'participer aux Jeux olympiques un jour.', 'Le sujet est « elle » : au présent, vouloir devient « elle veut », avec un t.'),
    V('a3-spo-309', 3, T, 'Les gymnastes', 'pouvoir', 'peuvent', 'enchaîner trois saltos.', '« Les gymnastes » est au pluriel : le verbe pouvoir devient « ils peuvent ».'),
    V('a3-spo-310', 3, T, 'On', 'aller', 'va', 'à la piscine chaque mercredi.', 'Le sujet « on » se conjugue comme « il » : le verbe aller devient « on va ».'),

    // Palier 4 : saisie, pièges
    V('a3-spo-401', 4, T, 'Sur la ligne de départ', 'attendre', 'attendent', 'huit sprinteurs concentrés.', 'Le sujet est après le verbe : qui est-ce qui attend ? « Huit sprinteurs », au pluriel, donc -ent.'),
    V('a3-spo-402', 4, T, 'Dans les tribunes', 'résonner', 'résonnent', 'les chants des supporters.', 'Le sujet est après le verbe : qu\'est-ce qui résonne ? « Les chants », au pluriel, donc -ent.'),
    V('a3-spo-403', 4, T, 'Les joueuses de l\'équipe de volley', 'sauter', 'sautent', 'pour contrer le ballon.', 'Le sujet est « les joueuses », au pluriel, pas « l\'équipe » : le verbe prend -ent, elles sautent.'),
    V('a3-spo-404', 4, T, 'Le capitaine des joueurs de rugby', 'parler', 'parle', 'à l\'arbitre avec politesse.', 'Le sujet est « le capitaine », au singulier, pas « les joueurs » : on dit « il parle », sans -ent.'),
    V('a3-spo-405', 4, T, 'Les entraîneurs nous', 'féliciter', 'félicitent', 'après la course.', '« Nous » n\'est pas le sujet ici : ce sont « les entraîneurs » qui félicitent, donc -ent.'),
    V('a3-spo-406', 4, T, 'Je les', 'applaudir', 'applaudis', 'très fort depuis les gradins.', '« Les » n\'est pas le sujet : c\'est « je » qui applaudit, donc « je les applaudis » avec un s, sans -ent.'),
    V('a3-spo-407', 4, T, 'J\'admire les cyclistes qui', 'grimper', 'grimpent', 'le col du Tourmalet.', '« Qui » remplace « les cyclistes », au pluriel : le verbe prend -ent, ils grimpent.'),
    V('a3-spo-408', 4, T, 'C\'est toi qui', 'arbitrer', 'arbitres', 'le match de ce soir.', '« Qui » remplace « toi » : c\'est comme « tu arbitres », donc le verbe prend un s.'),
    V('a3-spo-409', 4, T, 'Léa et Hugo', 'courir', 'courent', 'le cross du collège ensemble.', 'Deux sujets, « Léa et Hugo », font un pluriel : on peut dire « ils courent », avec -ent.'),
    V('a3-spo-410', 4, T, 'Le tennis et le badminton', 'demander', 'demandent', 'beaucoup de réflexes.', 'Deux sujets, « le tennis et le badminton », font un pluriel : on dit « ils demandent », avec -ent.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 : QCM, mélange
    C('a4-spo-101', 1, T, 'Les', 'surfeur', 'surfeurs', 'attendent la grosse vague au large.', 'Le petit mot « les » annonce le pluriel : le nom prend un s, les surfeurs.', ['surfeur', 'surfeurx', 'surfeurent']),
    C('a4-spo-102', 1, T, 'Le rameur avance sur l\'eau d\'un mouvement', 'régulier', 'régulier', '.', 'L\'adjectif parle de « un mouvement » (masculin singulier) : il reste tel quel, régulier.', ['régulière', 'réguliers', 'régulières']),
    C('a4-spo-103', 1, T, 'Les judokas', 'saluer', 'saluent', 'avant de monter sur le tapis.', '« Les judokas » est au pluriel : on peut dire « ils », le verbe prend -ent, ils saluent.', ['salue', 'salues', 'saluer']),
    C('a4-spo-104', 1, T, 'Le coach distribue des', 'chasuble', 'chasubles', 'aux joueurs avant l\'entraînement.', 'Le petit mot « des » annonce le pluriel : le nom prend un s, des chasubles.', ['chasuble', 'chasublex', 'chasublent']),
    C('a4-spo-105', 1, T, 'Au club de ping-pong, nous jouons sur des tables', 'bleu', 'bleues', '.', 'L\'adjectif parle de « des tables » (féminin pluriel) : on ajoute e et s, bleues.', ['bleu', 'bleue', 'bleus']),
    C('a4-spo-106', 1, T, 'Tu', 'réussir', 'réussis', 'ton saut en longueur.', 'Le sujet est « tu » : au présent, réussir devient « tu réussis », avec un s.', ['réussit', 'réussissent', 'réussir']),
    C('a4-spo-107', 1, T, 'Les', 'tournoi', 'tournois', 'de tennis commencent au printemps.', 'Le petit mot « les » annonce le pluriel : le nom prend un s, les tournois.', ['tournoi', 'tournoix', 'tournoient']),
    C('a4-spo-108', 1, T, 'Le stade accueille une foule', 'bruyant', 'bruyante', '.', 'L\'adjectif parle de « une foule » (féminin singulier) : on ajoute un e, bruyante.', ['bruyant', 'bruyants', 'bruyantes']),
    C('a4-spo-109', 1, T, 'Nous', 'finir', 'finissons', 'la course main dans la main.', 'Le sujet est « nous » : finir devient « nous finissons », avec -issons.', ['finissez', 'finissent', 'finir']),
    C('a4-spo-110', 1, T, 'Un', 'cavalier', 'cavalier', 'traverse la carrière au galop.', 'Le petit mot « un » annonce un seul cavalier : le nom reste au singulier, sans s.', ['cavaliers', 'cavalierx', 'cavalière']),

    // Palier 2 : saisie, groupes nominaux complets
    C('a4-spo-201', 2, T, 'Les jeunes', 'basketteur', 'basketteurs', 'du club rêvent de jouer en équipe nationale.', 'Le petit mot « les » commande tout le groupe : le nom est au pluriel, les jeunes basketteurs.'),
    C('a4-spo-202', 2, T, 'Les supporters lèvent des écharpes', 'vert', 'vertes', 'et blanches.', 'L\'adjectif parle de « des écharpes » (féminin pluriel) : on ajoute e et s, comme pour blanches.'),
    C('a4-spo-203', 2, T, 'Nos', 'gardien', 'gardiens', 'remplaçants s\'entraînent aussi dur que les titulaires.', 'Le petit mot « nos » annonce le pluriel : le nom prend un s, comme « remplaçants ».'),
    C('a4-spo-204', 2, T, 'Ces jolies', 'figure', 'figures', 'de gymnastique demandent des années de travail.', 'Les mots « ces » et « jolies » annoncent le pluriel : le nom prend un s, ces jolies figures.'),
    C('a4-spo-205', 2, T, 'Cette', 'piste', 'piste', 'cyclable longe la rivière.', 'Le petit mot « cette » annonce une seule piste : le nom reste au singulier, sans s.'),
    C('a4-spo-206', 2, T, 'Les arbitres de football ont des cartons', 'jaune', 'jaunes', 'et rouges.', 'L\'adjectif parle de « des cartons » (masculin pluriel) : « jaune » a déjà un e, on ajoute un s.'),
    C('a4-spo-207', 2, T, 'Mes nouvelles', 'lunette', 'lunettes', 'de natation ne prennent pas l\'eau.', 'Les mots « mes » et « nouvelles » annoncent le pluriel : le nom prend un s, mes lunettes.'),
    C('a4-spo-208', 2, T, 'Des', 'grimpeur', 'grimpeurs', 'agiles escaladent la falaise.', 'Le petit mot « des » annonce le pluriel : le nom prend un s, comme « agiles ».'),
    C('a4-spo-209', 2, T, 'Les championnes', 'olympique', 'olympiques', 'signent des autographes.', 'L\'adjectif parle de « les championnes » (féminin pluriel) : « olympique » a déjà un e, on ajoute un s.'),
    C('a4-spo-210', 2, T, 'Les petits', 'poney', 'poneys', 'gris trottent autour du manège.', 'Le petit mot « les » annonce le pluriel : le nom prend un s, les petits poneys gris.'),

    // Palier 3 : saisie, verbe avec un sujet complexe
    C('a4-spo-301', 3, T, 'Les joueurs de l\'équipe de France', 'chanter', 'chantent', 'l\'hymne avant le match.', 'Le sujet est « les joueurs », au pluriel, pas « l\'équipe » : le verbe prend -ent, ils chantent.'),
    C('a4-spo-302', 3, T, 'Le groupe des marathoniens', 'traverser', 'traverse', 'le pont de la ville.', 'Le chef du sujet est « le groupe », au singulier : on dit « il traverse », sans -ent.'),
    C('a4-spo-303', 3, T, 'L\'entraîneur des nageuses', 'chronométrer', 'chronomètre', 'chaque longueur.', 'Le sujet est « l\'entraîneur », au singulier, pas « les nageuses » : il chronomètre, sans -ent.'),
    C('a4-spo-304', 3, T, 'Les fans du club de basket', 'remplir', 'remplissent', 'la salle chaque samedi.', 'Le sujet est « les fans », au pluriel, pas « le club » : remplir devient « ils remplissent ».'),
    C('a4-spo-305', 3, T, 'L\'équipe des moins de douze ans', 'aller', 'va', 'au tournoi de Lyon.', 'Le chef du sujet est « l\'équipe », au singulier : aller devient « elle va ».'),
    C('a4-spo-306', 3, T, 'Les vélos du club', 'être', 'sont', 'dans le garage, prêts pour la course.', 'Le sujet est « les vélos », au pluriel, pas « le club » : le verbe être devient « ils sont ».'),
    C('a4-spo-307', 3, T, 'Le sac de mes deux frères', 'contenir', 'contient', 'des crampons et une gourde.', 'Le chef du sujet est « le sac », au singulier, pas « mes frères » : on dit « il contient ».'),
    C('a4-spo-308', 3, T, 'Les élèves de ma classe', 'faire', 'font', 'de l\'athlétisme le jeudi.', 'Le sujet est « les élèves », au pluriel, pas « ma classe » : faire devient « ils font ».'),
    C('a4-spo-309', 3, T, 'Les skieuses de l\'équipe suisse', 'descendre', 'descendent', 'la piste à grande vitesse.', 'Le sujet est « les skieuses », au pluriel, pas « l\'équipe » : on dit « elles descendent ».'),
    C('a4-spo-310', 3, T, 'Le maillot des cyclistes', 'briller', 'brille', 'sous le soleil de juillet.', 'Le chef du sujet est « le maillot », au singulier, pas « les cyclistes » : on dit « il brille ».'),

    // Palier 4 : saisie, pièges mélangés
    C('a4-spo-401', 4, T, 'Derrière la ligne', 'patienter', 'patientent', 'les sauteurs en longueur.', 'Le sujet est après le verbe : qui est-ce qui patiente ? « Les sauteurs », au pluriel, donc -ent.'),
    C('a4-spo-402', 4, T, 'Les coureuses, malgré la pluie et le vent,', 'continuer', 'continuent', 'la course avec le sourire.', 'Le sujet « les coureuses » est loin du verbe, mais il commande : pluriel, donc -ent.'),
    C('a4-spo-403', 4, T, 'Chaque', 'gymnaste', 'gymnaste', 'présente un enchaînement au sol.', 'Après « chaque », on parle d\'une seule gymnaste à la fois : le nom reste au singulier.'),
    C('a4-spo-404', 4, T, 'Le bonnet et la combinaison du skieur sont', 'bleu', 'bleus', '.', 'Un nom masculin (« le bonnet ») et un nom féminin (« la combinaison ») : l\'adjectif va au masculin pluriel.'),
    C('a4-spo-405', 4, T, 'Elle court avec des chaussures légères et', 'confortable', 'confortables', '.', 'Les deux adjectifs parlent de « des chaussures » (féminin pluriel) : « confortable » prend un s.'),
    C('a4-spo-406', 4, T, 'Les nageurs entendent le sifflet et', 'plonger', 'plongent', 'aussitôt.', 'Qui est-ce qui plonge ? « Les nageurs », plus haut dans la phrase : pluriel, donc -ent.'),
    C('a4-spo-407', 4, T, 'Chaque matin, les', 'cycliste', 'cyclistes', 'du Tour roulent pendant des heures.', '« Chaque » parle du matin ; devant le nom, c\'est « les » qui commande : pluriel, avec un s.'),
    C('a4-spo-408', 4, T, 'Le cheval et la cavalière semblent', 'heureux', 'heureux', 'après le parcours.', 'Un masculin et un féminin ensemble : masculin pluriel. « Heureux » finit déjà par x, il ne change pas.'),
    C('a4-spo-409', 4, T, 'Dans le gymnase résonnent les', 'cri', 'cris', 'joyeux des enfants.', 'Le petit mot « les » annonce le pluriel : le nom prend un s. C\'est aussi le sujet de « résonnent ».'),
    C('a4-spo-410', 4, T, 'Les entraîneuses de mon club de tennis nous', 'expliquer', 'expliquent', 'les règles du jeu.', 'Le sujet est « les entraîneuses », au pluriel ; « nous » n\'est pas le sujet : donc -ent.')
  ]);
})();
