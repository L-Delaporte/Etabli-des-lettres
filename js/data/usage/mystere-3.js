/** Thème mystère : phrases des terres 9 à 12 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'mystere';
  const O = LettresBank.form('us-9', 'us-o-au-eau');
  const L = LettresBank.form('us-10', 'us-ail-eil');
  const I = LettresBank.form('us-11', 'us-invariables');
  // Terre 12 : toutes les cartes de la route
  const Mu = LettresBank.form('us-12', 'us-muette');
  const Do = LettresBank.form('us-12', 'us-double');
  const Ac = LettresBank.form('us-12', 'us-accent');
  const Mb = LettresBank.form('us-12', 'us-m-mbp');
  const Ss = LettresBank.form('us-12', 'us-s-ss');
  const Gu = LettresBank.form('us-12', 'us-g-gu');
  const Sa = LettresBank.form('us-12', 'us-savants');
  const Ti = LettresBank.form('us-12', 'us-tion');
  const Ob = LettresBank.form('us-12', 'us-o-au-eau');
  const Ai = LettresBank.form('us-12', 'us-ail-eil');
  const In = LettresBank.form('us-12', 'us-invariables');

  LettresBank.add('us-9', [
    // Palier 1 : QCM, -eau des noms masculins, o et au bien connus
    O('u9-mys-101', 1, T, 'Sherlock Holmes pose son', 'chap…', 'chapeau', 'sur la table avant de sortir sa loupe.', 'C\'est un nom masculin qui finit par le son « o » : il s\'écrit -eau, comme un bateau ou un oiseau.', ['chapau', 'chapo', 'chapot']),
    O('u9-mys-102', 1, T, 'La carte au trésor montre un', 'bat…', 'bateau', 'dessiné près d\'une plage.', 'Souviens-toi : -eau finit très souvent les noms masculins. Un bateau s\'écrit comme un chapeau.', ['batau', 'bato', 'batot']),
    O('u9-mys-103', 1, T, 'Deux petites pattes dépassent sous le', 'rid…', 'rideau', ': le chaton est retrouvé !', 'Rideau est un nom masculin qui finit par le son « o » : on écrit -eau, comme pour un cadeau.', ['ridau', 'rido', 'ridot']),
    O('u9-mys-104', 1, T, 'Un souterrain relie le vieux', 'chât…', 'château', 'au jardin du village.', 'Château est un nom masculin : le son « o » de la fin s\'écrit -eau, comme dans « bateau ».', ['châtau', 'châto', 'châtot']),
    O('u9-mys-105', 1, T, 'Une tache de', 's…ce', 'sauce', 'tomate sur la nappe désigne le gourmand.', 'Au milieu d\'un mot, le son « o » s\'écrit o ou au. Ici, c\'est au : une sauce. Retiens : s-au-ce.', ['soce', 'seauce', 'sôce']),
    O('u9-mys-106', 1, T, 'Le', 'vél…', 'vélo', 'disparu était caché derrière la haie.', 'Vélo finit par un simple o, sans lettre muette, comme « moto ». C\'est un mot à mémoriser : v-é-l-o.', ['vélau', 'véleau', 'vélot']),
    O('u9-mys-107', 1, T, 'Un', 'cad…', 'cadeau', 'sans étiquette attend sous le sapin : qui l\'a déposé ?', 'Cadeau est un nom masculin qui finit par le son « o » : on écrit -eau, comme un rideau.', ['cadau', 'cado', 'cadot']),
    O('u9-mys-108', 1, T, 'La clé du grenier était cachée dans le', 'pian…', 'piano', 'du salon.', 'Piano finit par un simple o, comme vélo. Pense à « pianiste » : aucune lettre muette ne s\'ajoute après le o.', ['pianau', 'pianeau', 'pianot']),
    O('u9-mys-109', 1, T, 'Une plume bleue prouve qu\'un', 'ois…', 'oiseau', 'a visité le grenier.', 'Oiseau est un nom masculin qui finit par le son « o » : on écrit -eau. Au pluriel : des oiseaux.', ['oisau', 'oiso', 'oisot']),
    O('u9-mys-110', 1, T, 'Le pain est encore', 'ch…d', 'chaud', ': le boulanger disparu n\'est donc pas loin.', 'Cherche le féminin : « chaude ». On y entend le d, et le son « o » s\'écrit au. Donc : chaud.', ['chod', 'cheaud', 'chôd']),

    // Palier 2 : saisie, mots fréquents
    O('u9-mys-201', 2, T, 'L\'inspecteur a oublié son', 'mant…', 'manteau', 'vert au restaurant.', 'Manteau est un nom masculin qui finit par le son « o » : on écrit -eau, comme un chapeau.'),
    O('u9-mys-202', 2, T, 'Un petit', 'drap…', 'drapeau', 'rouge marque chaque étape du jeu de piste.', 'Un nom masculin qui finit par « o » s\'écrit très souvent -eau : un drapeau, comme un bateau.'),
    O('u9-mys-203', 2, T, 'Le coffre-fort se cache derrière un', 'tabl…', 'tableau', 'du couloir.', 'Tableau est un nom masculin : le son « o » final s\'écrit -eau. Au pluriel, on écrit des tableaux.'),
    O('u9-mys-204', 2, T, 'Une flèche est peinte sur le', 'pann…', 'panneau', 'de bois : suivons-la !', 'Panneau finit par -eau, comme la plupart des noms masculins en « o ». Il prend aussi deux n.'),
    O('u9-mys-205', 2, T, 'Le carnet de codes dort au fond d\'un tiroir du', 'bur…', 'bureau', '.', 'Bureau est un nom masculin qui finit par le son « o » : on écrit -eau. Au pluriel : des bureaux.'),
    O('u9-mys-206', 2, T, 'Une enveloppe', 'j…ne', 'jaune', 'attend chaque équipe au départ.', 'Au milieu du mot, le son « o » s\'écrit ici au : j-au-ne. Toute la famille le garde : jaunir.'),
    O('u9-mys-207', 2, T, 'Les enquêteurs se parlent par', 'radi…', 'radio', 'd\'un bout à l\'autre du parc.', 'Radio finit par un simple o, comme piano ou vélo. C\'est un mot à mémoriser : r-a-d-i-o.'),
    O('u9-mys-208', 2, T, 'Il manque un', 'domin…', 'domino', 'dans le jeu : il servait de marque-page !', 'Domino finit par un simple o, comme vélo ou piano. Aucune lettre muette ne se cache à la fin.'),
    O('u9-mys-209', 2, T, 'Au carrefour, la piste tourne à', 'g…che', 'gauche', ', vers la fontaine.', 'Au milieu du mot, le son « o » s\'écrit ici au : g-au-che. Pense à « gaucher », écrit pareil.'),
    O('u9-mys-210', 2, T, 'Un', 'ann…', 'anneau', 'doré brille au fond du bocal à poissons.', 'Anneau est un nom masculin qui finit par « o » : on écrit -eau. Au pluriel : des anneaux.'),

    // Palier 3 : saisie, mots plus longs, au au début, o sans lettre muette
    O('u9-mys-301', 3, T, 'Ce', 'morc…', 'morceau', 'de papier déchiré complète le message secret.', 'Morceau est un nom masculin qui finit par le son « o » : il s\'écrit -eau. Au pluriel : des morceaux.'),
    O('u9-mys-302', 3, T, 'Avec un', 'pinc…', 'pinceau', 'et de la poudre, Inès fait apparaître une empreinte.', 'Pinceau est un nom masculin qui finit par « o » : on écrit -eau. Le c, devant e, chante « s ».'),
    O('u9-mys-303', 3, T, 'Un', 'écrit…', 'écriteau', 'accroché à la grille annonce l\'ouverture du jeu de piste.', 'Un écriteau, c\'est un petit panneau où l\'on a écrit quelque chose. Nom masculin en « o » : -eau, comme panneau.'),
    O('u9-mys-304', 3, T, 'Les', 'cis…x', 'ciseaux', 'de la couturière étaient rangés dans le pot de fleurs.', 'Ciseaux finit par -eau, comme oiseau, avec le x du pluriel : on dit « une paire de ciseaux ».'),
    O('u9-mys-305', 3, T, 'L\'', '…teur', 'auteur', 'du message mystérieux signe chaque fois d\'une petite lune.', 'Auteur commence par au, comme automne ou aussi. C\'est un mot à mémoriser : au-teur.'),
    O('u9-mys-306', 3, T, 'Chaque', '…tomne', 'automne', ', l\'école organise un grand jeu de piste en forêt.', 'Automne commence par au, comme auteur. Attention aussi à son m muet : au-tom-ne. À mémoriser.'),
    O('u9-mys-307', 3, T, 'Une bague oubliée brille au bord du', 'lavab…', 'lavabo', '.', 'Lavabo finit par un simple o, comme vélo ou domino. Aucune lettre muette à la fin : à mémoriser.'),
    O('u9-mys-308', 3, T, 'Le petit', 'rob…', 'robot', 'du club roule tout seul sous le canapé.', 'Ici, le son « o » s\'écrit o, suivi d\'un t muet. Pense à « robotique » : on y entend le t.'),
    O('u9-mys-309', 3, T, 'Une trace de', 'ch…ssure', 'chaussure', 'à crampons traverse la pelouse.', 'Chaussure s\'écrit avec au, comme toute sa famille : chausser, chaussette, chausson.'),
    O('u9-mys-310', 3, T, 'Au moindre craquement du plancher, le chat endormi fait un', 'soubres…', 'soubresaut', '.', 'Un soubresaut est un brusque sursaut. On y retrouve « saut » : le son « o » s\'écrit au, suivi d\'un t muet.'),

    // Palier 4 : saisie, pièges (nom féminin, -au, pluriels, lettre muette)
    O('u9-mys-401', 4, T, 'Qui a laissé une', 'p…', 'peau', 'de banane sur le bureau du directeur ?', 'Piège ! Un nom féminin ne finit jamais en -eau, sauf « l\'eau » et « la peau ». On écrit donc -eau.'),
    O('u9-mys-402', 4, T, 'Le message roulé était glissé dans un', 'tuy…', 'tuyau', 'd\'arrosage.', 'Piège ! Tuyau finit par -au, sans e. Au pluriel, il prend un x : des tuyaux. À mémoriser.'),
    O('u9-mys-403', 4, T, 'Un', 'noy…', 'noyau', 'de cerise sur le tapis : le gourmand est passé par là.', 'Piège ! Noyau finit par -au, sans e, comme tuyau. Au pluriel, il prend un x : des noyaux.'),
    O('u9-mys-404', 4, T, 'Au musée, les', 'joy…x', 'joyaux', 'de la reine ont retrouvé leur vitrine.', 'Piège ! Un joyau finit par -au, sans e, comme un tuyau. Au pluriel, il prend un x : des joyaux.'),
    O('u9-mys-405', 4, T, 'Les bébés dorment dans deux', 'land…s', 'landaus', 'tandis que leurs parents cherchent les indices.', 'Piège ! Les mots en -au prennent un x au pluriel, sauf landau et sarrau : on écrit des landaus.'),
    O('u9-mys-406', 4, T, 'Une petite tache de', 'sir…', 'sirop', 'de menthe sur le carnet trahit le gourmand de la bande.', 'Piège ! Sirop finit par un p muet. Pense à « sirupeux » : on y entend le p.'),
    O('u9-mys-407', 4, T, 'Des traces de sabots : deux', 'chev…x', 'chevaux', 'sont passés par ce chemin.', 'Piège ! Un cheval, des chevaux : le pluriel de -al s\'écrit -aux, sans e. Ce n\'est pas -eaux.'),
    O('u9-mys-408', 4, T, 'La boussole est rangée tout en', 'h…t', 'haut', 'de l\'armoire.', 'Cherche le féminin : « haute ». On y entend le t, et le son « o » s\'écrit au. Donc : haut.'),
    O('u9-mys-409', 4, T, 'D\'un', 's…t', 'saut', ', le chat quitte l\'étagère et fait tomber la loupe.', 'Pense au verbe « sauter » : on y voit au et on y entend le t. Ne confonds pas avec « un seau ».'),
    O('u9-mys-410', 4, T, 'De', 'nouv…x', 'nouveaux', 'indices attendent les enquêteurs au bord du lac.', 'Piège ! Nouveau finit par -eau : au pluriel, il prend un x et non un s. De nouveaux indices.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, le petit mot devant le nom
    L('u10-mys-101', 1, T, 'Posé au', 'sol…', 'soleil', ', le papier laisse apparaître un message caché.', 'On dit « le soleil » : c\'est un nom masculin, donc la fin est courte, -eil, sans e final.', ['soleille', 'solei', 'soleile']),
    L('u10-mys-102', 1, T, 'Une', 'ab…', 'abeille', 'guide les enfants jusqu\'à la ruche cachée.', 'Avec « une », la fin est longue : une abeille, avec -eille. Ce nom féminin finit par -lle.', ['abeil', 'abeile', 'abeye']),
    L('u10-mys-103', 1, T, 'Le code secret est écrit sur une', 'f…', 'feuille', 'pliée en quatre.', 'Avec « une », la fin est longue : une feuille, avec -euille. Ce nom féminin finit par -lle.', ['feuil', 'feuile', 'feille']),
    L('u10-mys-104', 1, T, 'La télécommande disparue était coincée dans le', 'faut…', 'fauteuil', '.', 'Avec « le », c\'est un nom masculin : la fin est courte, -euil, sans e final. Un fauteuil.', ['fauteuille', 'fauteil', 'fauteuile']),
    L('u10-mys-105', 1, T, 'Sur la plage, Tom ramasse une', 'bout…', 'bouteille', 'qui contient un message.', 'Avec « une », la fin est longue : une bouteille, avec -eille, comme une abeille.', ['bouteil', 'bouteile', 'boutaille']),
    L('u10-mys-106', 1, T, 'Chercher des indices est un', 'trav…', 'travail', 'de patience.', 'Avec « un », la fin est courte : un travail, avec -ail. Le verbe, lui, s\'écrit « il travaille ».', ['travaille', 'travaile', 'travai']),
    L('u10-mys-107', 1, T, 'Au bord de la mare, une', 'gren…', 'grenouille', 'saute sur l\'indice numéro trois.', 'Avec « une », la fin est longue : une grenouille, avec -ouille. Ce nom féminin finit par -lle.', ['grenouil', 'grenouile', 'grenoulle']),
    L('u10-mys-108', 1, T, 'Quelqu\'un a caché le', 'rév…', 'réveil', 'de papa dans le panier du chien.', 'Avec « le », c\'est un nom masculin : la fin est courte, un réveil, sans e à la fin.', ['réveille', 'réveile', 'révei']),
    L('u10-mys-109', 1, T, 'Le lapin dresse une', 'or…', 'oreille', 'au moindre bruit.', 'Avec « une », la fin est longue : une oreille, avec -eille, comme une abeille.', ['oreil', 'oreile', 'oraille']),
    L('u10-mys-110', 1, T, 'L\'équipe gagnante reçoit une', 'méd…', 'médaille', 'en chocolat.', 'Avec « une », la fin est longue : une médaille, avec -aille. Ce nom féminin finit par -lle.', ['médail', 'médaile', 'médaye']),

    // Palier 2 : saisie, noms courants
    L('u10-mys-201', 2, T, 'Le', 'porta…', 'portail', 'du parc grince : quelqu\'un vient d\'entrer.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ail, comme dans « un travail ».'),
    L('u10-mys-202', 2, T, 'Un bon enquêteur remarque le moindre', 'dét…', 'détail', '.', 'On dit « un détail » : c\'est un nom masculin, donc la fin est courte, -ail, sans e final.'),
    L('u10-mys-203', 2, T, 'Le chat a fini sa promenade : il dort d\'un profond', 'somme…', 'sommeil', '.', 'On dit « le sommeil » : nom masculin, donc fin courte, -eil. Le verbe, lui, s\'écrit « il sommeille ».'),
    L('u10-mys-204', 2, T, 'Dans le sable, on voit la marque de chaque', 'ort…', 'orteil', '.', 'On dit « un orteil » : c\'est un nom masculin, donc la fin est courte, -eil, comme un réveil.'),
    L('u10-mys-205', 2, T, 'Le brouillon du message codé est au fond de la', 'corb…', 'corbeille', 'à papier.', 'Avec « la », c\'est un nom féminin : la fin est longue, -eille, comme une abeille.'),
    L('u10-mys-206', 2, T, 'Les noisettes ont disparu : un', 'écur…', 'écureuil', 'les a cachées dans l\'arbre.', 'Avec « un », la fin est courte : un écureuil, avec -euil, comme un fauteuil. Pas de e final.'),
    L('u10-mys-207', 2, T, 'La bougie brille dans une', 'citr…', 'citrouille', 'creusée par les enfants.', 'Avec « une », la fin est longue : une citrouille, avec -ouille, comme une grenouille.'),
    L('u10-mys-208', 2, T, 'La poignée de la malle est couverte de', 'rou…', 'rouille', '.', 'On dit « la rouille » : c\'est un nom féminin, donc la fin est longue, -ouille, avec un e final.'),
    L('u10-mys-209', 2, T, 'La lumière traverse le', 'vitra…', 'vitrail', 'et dessine une flèche sur le sol.', 'Avec « le », c\'est un nom masculin : la fin est courte, un vitrail, avec -ail, sans e.'),
    L('u10-mys-210', 2, T, 'Une lettre attend sur le', 'seu…', 'seuil', 'de la porte.', 'Avec « le », c\'est un nom masculin : la fin est courte, -euil, comme un fauteuil. Le seuil, c\'est l\'entrée.'),

    // Palier 3 : saisie, noms plus longs et verbes
    L('u10-mys-301', 3, T, 'La dame au chapeau cache un message dans son', 'évent…', 'éventail', '.', 'On dit « un éventail » : nom masculin, donc fin courte, -ail. Le mot vient de « vent ».'),
    L('u10-mys-302', 3, T, 'Le foulard du jardinier flotte au cou de l\'', 'épouvant…', 'épouvantail', '.', 'On dit « un épouvantail » : c\'est un nom masculin, donc la fin est courte, -ail, sans e final.'),
    L('u10-mys-303', 3, T, 'Le capitaine tient le', 'gouvern…', 'gouvernail', 'et suit la carte au trésor.', 'Avec « le », c\'est un nom masculin : la fin est courte, un gouvernail, avec -ail, comme un portail.'),
    L('u10-mys-304', 3, T, 'Ce vieux carnet de codes est une belle', 'trouv…', 'trouvaille', '.', 'Avec « une », la fin est longue : une trouvaille, avec -aille. C\'est ce qu\'on a trouvé.'),
    L('u10-mys-305', 3, T, 'Une porte secrète s\'ouvre dans la', 'mur…', 'muraille', 'du château.', 'Avec « la », c\'est un nom féminin : la fin est longue, une muraille, avec -aille. C\'est un grand mur.'),
    L('u10-mys-306', 3, T, 'Le pot de confiture de', 'gros…', 'groseille', 'a quitté le placard cette nuit.', 'On dit « une groseille » : c\'est un nom féminin, donc la fin est longue, -eille, comme une abeille.', { variants: ['groseilles'] }),
    L('u10-mys-307', 3, T, 'À l\'aube, un', 'chevreu…', 'chevreuil', 'a laissé ses empreintes près de la cabane.', 'Avec « un », la fin est courte : un chevreuil, avec -euil, comme un écureuil. Pas de e final.'),
    L('u10-mys-308', 3, T, 'Perché sur le mur, le chat', 'surv…', 'surveille', 'les enquêteurs.', 'C\'est un verbe : il surveille. Pour les verbes, c\'est toujours la forme longue, -eille.'),
    L('u10-mys-309', 3, T, 'Avec sa lampe, Lina', 'fou…', 'fouille', 'le fond du grenier.', 'C\'est un verbe : elle fouille. Les verbes prennent toujours la forme longue : -ouille.'),
    L('u10-mys-310', 3, T, 'Sans plan ni boussole, notre équipe se', 'débrou…', 'débrouille', 'très bien.', 'C\'est un verbe : elle se débrouille. Pour les verbes, on écrit toujours la forme longue, -ouille.'),

    // Palier 4 : saisie, pièges (-ueil après c, masculins à fin longue, verbes, adjectifs)
    L('u10-mys-401', 4, T, 'À la bibliothèque, Zoé emprunte un', 'rec…', 'recueil', 'd\'énigmes.', 'Piège ! Après c, on écrit -ueil et non -euil, pour garder le son « k » : un recueil, l\'accueil.'),
    L('u10-mys-402', 4, T, 'À la porte du musée, la gardienne', 'acc…', 'accueille', 'les enquêteurs d\'un joyeux « Bienvenue ! ».', 'Piège ! C\'est un verbe, donc forme longue. Après c, on écrit -ueille pour garder le son « k ».'),
    L('u10-mys-403', 4, T, 'Le billet du spectacle était resté dans le', 'portef…', 'portefeuille', 'de maman.', 'Piège ! C\'est un nom masculin, mais il garde la fin longue -euille, car il contient « feuille ».'),
    L('u10-mys-404', 4, T, 'Le parfum du', 'chèvref…', 'chèvrefeuille', 'guide les enfants vers la cabane cachée.', 'Piège ! Ce nom de plante est masculin, mais il garde la fin longue, car il contient « feuille ».'),
    L('u10-mys-405', 4, T, 'Une', 'vi…', 'vieille', 'malle pleine de costumes attend au grenier.', 'Piège ! Vieille est un adjectif au féminin : il prend la fin longue -eille. Devant une voyelle : un vieil ami.'),
    L('u10-mys-406', 4, T, 'Cette empreinte est', 'pare…', 'pareille', 'à celle de la porte.', 'Piège ! Pareille s\'accorde avec « empreinte », un nom féminin : fin longue, -eille. Au masculin : pareil.'),
    L('u10-mys-407', 4, T, 'L\'inspectrice', 'cons…', 'conseille', 'aux enfants de bien observer le sol.', 'Piège ! Ici, c\'est un verbe : elle conseille, forme longue. Le nom, lui, est court : un conseil.'),
    L('u10-mys-408', 4, T, 'Le petit frère montre avec', 'org…', 'orgueil', 'la clé qu\'il a enfin dénichée.', 'Piège ! Après g, on écrit -ueil et non -euil, pour garder le g dur : l\'orgueil, comme l\'accueil après c.'),
    L('u10-mys-409', 4, T, 'Le lapin disparu grignotait du', 'fen…', 'fenouil', 'au fond du potager.', 'Piège ! On dit « le fenouil » : nom masculin, donc fin courte, -ouil, sans e. C\'est un légume.'),
    L('u10-mys-410', 4, T, 'Le tour du magicien', 'émerv…', 'émerveille', 'toute la salle.', 'Piège ! C\'est un verbe : le tour émerveille. Forme longue, -eille, comme le nom « une merveille ».')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les invariables de la carte
    I('u11-mys-101', 1, T, 'Un bon enquêteur garde', 'toujour…', 'toujours', 'sa loupe dans sa poche.', 'Toujours finit par un s muet. Range-le avec depuis et jamais, les mots invariables en s.', ['toujour', 'toujourt', 'toujourd']),
    I('u11-mys-102', 1, T, 'Arsène Lupin ne part', 'jam…', 'jamais', 'sans laisser sa carte de visite.', 'Jamais finit par -ais, avec un s muet. Range-le avec toujours et depuis : il ne change pas.', ['jamai', 'jamait', 'jamés']),
    I('u11-mys-103', 1, T, 'Ce coffre contient', 'beauc…', 'beaucoup', 'de vieilles cartes et une seule clé.', 'Beaucoup commence comme « beau » et finit par un p muet, comme trop. Il ne change jamais.', ['beaucou', 'beaucoud', 'beaucout']),
    I('u11-mys-104', 1, T, 'Dans Émile et les Détectives, les enfants suivent', 'longtem…', 'longtemps', 'le voleur.', 'Longtemps est fait de « long » et de « temps » : il garde le p et le s muets de « temps ».', ['longtemp', 'longtems', 'longtemt']),
    I('u11-mys-105', 1, T, 'Le grenier est', 'tr…', 'très', 'sombre : prends ta lampe !', 'Très finit par -ès, avec un accent grave et un s muet. Ce mot invariable ne change jamais.', ['trè', 'trés', 'trèt']),
    I('u11-mys-106', 1, T, 'Le perroquet répète le même mot', 'depui…', 'depuis', 'ce matin : est-ce un indice ?', 'Depuis finit par un s muet, comme « puis », qu\'on voit dedans. Range-le avec toujours et jamais.', ['depui', 'depuit', 'depuie']),
    I('u11-mys-107', 1, T, 'Lis le message, et', 'ensui…', 'ensuite', 'plie-le pour voir le dessin caché.', 'Ensuite finit par -te, comme « suite » : en-suite, ce qui vient après. Il ne change jamais.', ['ensuit', 'ensuitte', 'ensuites']),
    I('u11-mys-108', 1, T, 'Personne ne parle', 'pend…', 'pendant', 'que Malo compose le code.', 'Pendant finit par un t muet, comme souvent et maintenant, les mots invariables en t.', ['pendan', 'pendent', 'pandant']),
    I('u11-mys-109', 1, T, 'La solution se trouve', 'souv…', 'souvent', 'juste sous notre nez.', 'Souvent finit par -ent, avec un t muet. Range-le avec pendant et maintenant, les mots en t.', ['souvant', 'souven', 'souvents']),
    I('u11-mys-110', 1, T, 'Tous les indices sont réunis :', 'mainten…', 'maintenant', ', réfléchissons !', 'Maintenant finit par un t muet, comme pendant et souvent. Ce mot invariable ne prend jamais de s.', ['maintenan', 'maintenent', 'maintenants']),

    // Palier 2 : saisie, petits mots fréquents
    I('u11-mys-201', 2, T, 'Le vase était bien sur la table', 'hi…', 'hier', 'soir.', 'Hier est un petit mot invariable à mémoriser : h-i-e-r, avec un h muet au début.'),
    I('u11-mys-202', 2, T, 'La suite du jeu de piste aura lieu', 'dem…', 'demain', 'matin.', 'Demain finit par -ain, comme « main ». Ce mot invariable ne prend ni s ni t à la fin.'),
    I('u11-mys-203', 2, T, 'Cette malle est', 'tro…', 'trop', 'lourde pour un seul enquêteur.', 'Trop finit par un p muet, comme beaucoup. Range-les ensemble : les mots invariables en p.'),
    I('u11-mys-204', 2, T, 'Patience, la dernière énigme sera', 'bien…', 'bientôt', 'résolue.', 'Bientôt est fait de « bien » et de « tôt » : il garde l\'accent circonflexe et le t muet de « tôt ».'),
    I('u11-mys-205', 2, T, 'La loupe est', 'ass…', 'assez', 'puissante pour lire ces lettres minuscules.', 'Assez finit par -ez, comme « nez », et prend deux s. C\'est un mot invariable à mémoriser.'),
    I('u11-mys-206', 2, T, 'Il reste', 'enc…', 'encore', 'deux indices à découvrir.', 'Encore finit par -ore, avec un e muet à la fin. Ce mot invariable ne change jamais : en-co-re.'),
    I('u11-mys-207', 2, T, 'Bravo, tu as', 'dé…', 'déjà', 'trouvé la moitié des objets cachés !', 'Déjà prend deux accents : é au début, à à la fin. C\'est un mot invariable à mémoriser.'),
    I('u11-mys-208', 2, T, 'Les enquêteurs fêteront leur réussite', 'apr…', 'après', 'la dernière énigme.', 'Après finit par -ès, avec un accent grave et un s muet, comme « très ». Il ne change jamais.'),
    I('u11-mys-209', 2, T, 'Relis bien le message', 'avan…', 'avant', 'de choisir une porte.', 'Avant finit par un t muet, comme pendant et maintenant. Pense à « avantage », où on l\'entend.'),
    I('u11-mys-210', 2, T, 'Le hamster évadé est', 'enf…', 'enfin', 'rentré dans sa cage.', 'Enfin est fait de « en » et de « fin » : il finit par -in, sans lettre muette. Il ne change jamais.'),

    // Palier 3 : saisie, mots faits de petits mots
    I('u11-mys-301', 3, T, 'Ce passage servait', 'autref…', 'autrefois', 'aux jardiniers du château.', 'Autrefois est fait de « autre » et de « fois » : il garde le s de « fois ». Il ne change jamais.'),
    I('u11-mys-302', 3, T, 'Le jeu de piste continue', 'malg…', 'malgré', 'la petite pluie.', 'Malgré finit par un é, sans e ni s après lui. Ce mot invariable est à mémoriser : mal-gré.'),
    I('u11-mys-303', 3, T, 'Le chat a laissé des poils', 'part…', 'partout', 'sur le canapé.', 'Partout finit par un t muet, comme « tout », qu\'on voit dedans : par-tout. Il ne change jamais.'),
    I('u11-mys-304', 3, T, 'Rien sous le lit : il faut chercher', 'aill…', 'ailleurs', '.', 'Ailleurs finit par un s muet, comme toujours, et s\'écrit avec deux l. Il ne change jamais.'),
    I('u11-mys-305', 3, T, 'Les traces de pas continuent', 'deh…', 'dehors', ', jusqu\'à la fontaine.', 'Dehors finit par un s muet, comme « hors », qu\'on voit dedans : de-hors. Il ne change jamais.'),
    I('u11-mys-306', 3, T, 'Le puzzle est', 'pres…', 'presque', 'fini : une seule pièce manque.', 'Presque finit par -que, comme le petit mot « que ». Ce mot invariable ne prend jamais de s.'),
    I('u11-mys-307', 3, T, 'Le trésor est enterré à', 'envir…', 'environ', 'dix pas du vieux puits.', 'Environ finit par -on, sans lettre muette. Ce mot invariable est à mémoriser : en-vi-ron.'),
    I('u11-mys-308', 3, T, 'Un indice se cache', 'parf…', 'parfois', 'dans un simple dessin.', 'Parfois est fait de « par » et de « fois » : il garde le s de « fois », comme autrefois.'),
    I('u11-mys-309', 3, T, 'Le code est bon,', 'al…', 'alors', 'le coffre s\'ouvre avec un petit déclic.', 'Alors finit par un s muet, comme dehors. Ce mot invariable est à mémoriser : a-l-o-r-s.'),
    I('u11-mys-310', 3, T, 'Les enquêteurs restent', 'debo…', 'debout', 'derrière la porte, sans bouger ni parler.', 'Debout finit par un t muet, comme « bout », qu\'on voit dedans : de-bout. Il ne change jamais.'),

    // Palier 4 : saisie, pièges (mots en un seul morceau, n devant m, fins rares)
    I('u11-mys-401', 4, T, 'Le coffre a changé de serrure : il faudra', 'désorm…', 'désormais', 'un code pour l\'ouvrir.', 'Désormais finit comme jamais, par -ais avec un s muet. Il veut dire « à partir de maintenant ».'),
    I('u11-mys-402', 4, T, 'Les meilleurs enquêteurs se trompent', 'quelquef…', 'quelquefois', ', et ils en rient.', 'Quelquefois s\'écrit en un seul mot et garde le s de « fois », comme parfois et autrefois.'),
    I('u11-mys-403', 4, T, 'La porte est fermée ;', 'cepend…', 'cependant', ', le volet est resté ouvert.', 'Cependant finit par un t muet. On y voit « pendant » : ce-pendant. Il ne change jamais.'),
    I('u11-mys-404', 4, T, 'Le gâteau a disparu ;', 'pourt…', 'pourtant', ', personne n\'est entré dans la cuisine.', 'Pourtant finit par -ant avec un t muet. On y voit « tant » : pour-tant. Il ne change jamais.'),
    I('u11-mys-405', 4, T, 'Le chien flaire le gant et file', 'aussit…', 'aussitôt', 'vers le jardin.', 'Piège ! Aussitôt, « tout de suite », s\'écrit en un mot. En deux mots, « aussi tôt » s\'oppose à « aussi tard ».'),
    I('u11-mys-406', 4, T, 'Cette énigme est coriace : il faut réfléchir', 'davant…', 'davantage', '.', 'Piège ! Davantage, qui veut dire « plus », s\'écrit en un seul mot, sans apostrophe et sans s.'),
    I('u11-mys-407', 4, T, 'L\'énigme est difficile ;', 'néanmo…', 'néanmoins', ', Jade ne se décourage pas.', 'Piège ! Néanmoins garde son n devant le m, et finit par le s de « moins ». À mémoriser.'),
    I('u11-mys-408', 4, T, 'Le gardien prête', 'volonti…', 'volontiers', 'sa lampe aux jeunes enquêteurs.', 'Volontiers, qui veut dire « avec plaisir », finit par -ers : le r et le s y sont muets. À mémoriser.'),
    I('u11-mys-409', 4, T, 'Le magicien a fait', 'expr…', 'exprès', 'de laisser tomber cette carte.', 'Exprès finit par -ès, avec un accent grave et un s muet, comme après et très. Il ne change jamais.'),
    I('u11-mys-410', 4, T, 'L\'indice n\'est pas ici : cherche', 'plut…', 'plutôt', 'sous l\'escalier.', 'Plutôt, en un mot, veut dire « de préférence ». Il prend l\'accent circonflexe et le t muet de « tôt ».')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte par question
    Mu('u12-mys-101', 1, T, 'Un chat', 'gri…', 'gris', 'dort sur le dossier de l\'enquête.', 'Au féminin, on dit « grise » : on entend le s. Le mot « gris » finit donc par un s muet.', ['grit', 'grie', 'gri']),
    Do('u12-mys-102', 1, T, 'L\'inspecteur cherche ses', 'lune…es', 'lunettes', ': elles sont sur son front !', 'La fin -ette double le t : des lunettes, comme une cachette. On entend « è » devant les deux t.', ['lunetes', 'lunètes', 'lunnetes']),
    Ac('u12-mys-103', 1, T, 'Pour la', 'f…te', 'fête', 'de l\'école, on prépare un jeu de piste.', 'L\'accent circonflexe remplace un ancien s, qu\'on retrouve dans « festin » et « festival ».', ['fète', 'féte', 'fete']),
    Mb('u12-mys-104', 1, T, 'Avec sa', 'la…pe', 'lampe', 'de poche, Noé éclaire le fond du placard.', 'Devant le p, on écrit m au lieu de n : une lampe, comme une pompe. Les lèvres se ferment.', ['lanpe', 'lammpe', 'lenpe']),
    Ss('u12-mys-105', 1, T, 'Le petit', 'gar…on', 'garçon', 'a retrouvé la bille perdue dans sa propre poche.', 'Devant o, le c a besoin d\'une cédille pour faire « s » : un garçon, comme un glaçon.', ['garcon', 'garsson', 'garson']),
    Gu('u12-mys-106', 1, T, 'Sur le chemin, une', 'mar…erite', 'marguerite', 'est posée à chaque croisement.', 'Devant e, il faut un u pour garder le g dur : mar-gue-rite. Sans lui, on lirait « marjerite ».', ['margerite', 'margeurite', 'marjuerite']),
    Sa('u12-mys-107', 1, T, 'Le', 'télé…one', 'téléphone', 'sonne : c\'est le prochain indice !', 'Téléphone vient du grec : le son « f » s\'y écrit ph, comme dans toute la famille : téléphoner.', ['téléfone', 'téléffone', 'téléphfone']),
    Ti('u12-mys-108', 1, T, 'À la', 'récréa…', 'récréation', ', les élèves suivent des flèches tracées à la craie.', '-tion est la fin la plus fréquente : la récréation, comme une addition. Le t s\'y prononce « s ».', ['récréassion', 'récréasion', 'récréacion']),
    Ob('u12-mys-109', 1, T, 'Le chien pose son', 'mus…', 'museau', 'sur la piste et ne la quitte plus.', 'Museau est un nom masculin qui finit par le son « o » : on écrit -eau, comme un bateau.', ['musau', 'muso', 'musot']),
    Ai('u12-mys-110', 1, T, 'Une flèche en brins de', 'pa…', 'paille', 'indique la direction de la grange.', 'On dit « la paille » : c\'est un nom féminin, donc la fin est longue, -aille, avec un e final.', ['pail', 'paile', 'paill']),

    // Palier 2 : saisie
    Do('u12-mys-201', 2, T, 'Pour son anniversaire, on va', 'o…rir', 'offrir', 'une loupe à Hugo.', 'Au début du mot, of- double le f : offrir, comme officier. Pense aussi à « une offre ».'),
    Ac('u12-mys-202', 2, T, 'Une', '…toile', 'étoile', 'dessinée à la craie marque l\'arrivée du jeu de piste.', 'Coupe : é-toi-le. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    Mb('u12-mys-203', 2, T, 'Le doudou perdu attendait sous le lit de la', 'cha…bre', 'chambre', '.', 'Devant le b, on écrit m au lieu de n : une chambre, comme une jambe. Les lèvres se ferment.'),
    Ss('u12-mys-204', 2, T, 'Toute la', 'cla…e', 'classe', 'cherche la mascotte disparue.', 'Entre deux voyelles, il faut deux s pour entendre « s » : la classe. Avec un seul, on lirait « claze ».'),
    Gu('u12-mys-205', 2, T, 'Qui a bu toute l\'', 'oran…ade', 'orangeade', 'du pique-nique ?', 'Devant a, il faut un e pour garder le g doux : oran-gea-de. Sans lui, le g serait dur, comme dans « gare ».'),
    Sa('u12-mys-206', 2, T, 'L\'', '…istoire', 'histoire', 'du coffre oublié passionne toute la famille.', 'Histoire commence par un h muet, qu\'on retrouve dans toute la famille : historien, historique.'),
    Ti('u12-mys-207', 2, T, 'L\'', 'expre…', 'expression', 'étonnée de Papi fait rire les enquêteurs.', 'Expression est un nom en -ssion, comme impression et passion. Ces noms courants sont à retenir.'),
    Ob('u12-mys-208', 2, T, 'Le chat se cachait dans un vieux', 'tonn…', 'tonneau', 'de la cave.', 'Tonneau est un nom masculin qui finit par « o » : on écrit -eau. Au pluriel : des tonneaux.'),
    Ai('u12-mys-209', 2, T, 'Le collier de', 'cora…', 'corail', 'a glissé derrière le coussin.', 'On dit « le corail » : c\'est un nom masculin, donc la fin est courte, -ail, sans e final.'),
    In('u12-mys-210', 2, T, 'Observe bien la pièce, et', 'surto…', 'surtout', 'le dessous des meubles.', 'Surtout est fait de « sur » et de « tout » : il garde le t muet de « tout ». Il ne change jamais.'),

    // Palier 3 : saisie, mots plus longs
    Mu('u12-mys-301', 3, T, 'Il faut trois chiffres pour ouvrir le', 'cadena…', 'cadenas', 'de la malle.', 'Pense au verbe « cadenasser » : on y entend le s. Le mot « cadenas » finit donc par un s muet.'),
    Ac('u12-mys-302', 3, T, 'Un rayon de lune passe par la', 'fen…tre', 'fenêtre', 'et éclaire la cachette.', 'Fenêtre porte un accent circonflexe sur le e, comme tête et fête. C\'est un mot à mémoriser.'),
    Mb('u12-mys-303', 3, T, 'Une petite', 'e…barcation', 'embarcation', 'attend les enquêteurs au bord de l\'étang brumeux.', 'Devant le b, on écrit m au lieu de n : em-barcation, comme « embarquer ». Les lèvres se ferment.'),
    Ss('u12-mys-304', 3, T, 'Un rébus est peint sur la', 'fa…ade', 'façade', 'du musée.', 'Devant a, le c a besoin d\'une cédille pour faire « s » : la façade. Pense à « face ».'),
    Gu('u12-mys-305', 3, T, 'L\'objet mystère figure à la page dix du', 'catalo…e', 'catalogue', '.', 'Devant e, il faut un u pour garder le g dur : un catalogue. Sans lui, on lirait « cataloje ».'),
    Sa('u12-mys-306', 3, T, 'Le deuxième', 'paragra…e', 'paragraphe', 'de la lettre contient un mot écrit à l\'envers.', 'Paragraphe vient du grec : le son « f » s\'y écrit ph, comme dans orthographe et géographie.'),
    Ti('u12-mys-307', 3, T, 'Toute l\'école parle de l\'', 'éva…', 'évasion', 'du hamster de madame Roux.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans décision ou télévision.'),
    Ob('u12-mys-308', 3, T, 'Au musée, un os de', 'dinos…re', 'dinosaure', 'a changé de vitrine sans prévenir.', 'Au milieu du mot, le son « o » s\'écrit ici au : di-no-sau-re. C\'est un mot à mémoriser.'),
    Ai('u12-mys-309', 3, T, 'L\'odeur de la', 'ratatou…', 'ratatouille', 'conduit les enquêteurs droit à la cuisine.', 'Avec « la », c\'est un nom féminin : la fin est longue, -ouille, comme une grenouille.'),
    In('u12-mys-310', 3, T, 'Avec une loupe, on voit', 'mieu…', 'mieux', 'les lignes de l\'empreinte.', 'Mieux finit par un x muet, comme « deux ». Ce mot invariable est à mémoriser : m-i-e-u-x.'),

    // Palier 4 : saisie, pièges de toutes les cartes
    Mu('u12-mys-401', 4, T, 'Le jeu', 'favor…', 'favori', 'de Nina est la chasse au trésor.', 'Piège ! Au féminin, on dit « favorite », mais « favori » s\'écrit sans t. C\'est un mot à mémoriser.'),
    Do('u12-mys-402', 4, T, 'Une caresse suffit pour', 'a…aiser', 'apaiser', 'le chaton retrouvé.', 'Piège ! « Apaiser » est une exception : un seul p, malgré son début en ap-. Pense à « la paix ».'),
    Ac('u12-mys-403', 4, T, 'Sous la loupe, l\'', 'ins…cte', 'insecte', 'montre ses six pattes et ses antennes.', 'Piège ! On entend « è », mais le e est suivi de c et t : in-sec-te ne prend pas d\'accent.'),
    Mb('u12-mys-404', 4, T, 'Un papier de', 'bo…bon', 'bonbon', 'brille sous le lit du petit gourmand.', 'Piège ! « Bonbon » est une exception : il garde son n devant le b. C\'est un mot à mémoriser.'),
    Ss('u12-mys-405', 4, T, 'La', 'répon…e', 'réponse', 'à la devinette tient en trois lettres.', 'Piège ! Après une consonne, un seul s suffit pour faire « s » : la réponse, comme la danse.'),
    Gu('u12-mys-406', 4, T, 'Tous les', 'villa…ois', 'villageois', 'participent au grand jeu de piste.', 'Devant o, il faut un e pour garder le g doux : villa-geois, comme dans « un pigeon ».'),
    Sa('u12-mys-407', 4, T, 'Le', 'c…ronomètre', 'chronomètre', 's\'arrête : les bleus ont résolu l\'énigme en dix minutes.', 'Chronomètre vient du grec : ch s\'y prononce « k », comme dans chorale. Pense à « chrono ».'),
    Ti('u12-mys-408', 4, T, 'Le perroquet fait', 'diver…', 'diversion', 'et le singe file avec la banane.', 'Après r, on trouve souvent -sion : une diversion, comme une version ou une excursion.'),
    Ob('u12-mys-409', 4, T, 'Ce n\'est pas un caillou qui a bougé, c\'est un', 'crap…', 'crapaud', '!', 'Piège ! Crapaud finit par -aud, avec un d muet, comme chaud. C\'est un mot à mémoriser.'),
    In('u12-mys-410', 4, T, 'Il y a', 'tan…', 'tant', 'd\'indices que le carnet est plein.', 'Piège ! Tant, qui veut dire « tellement », finit par un t muet. Ne le confonds pas avec « temps ».')
  ]);
})();
