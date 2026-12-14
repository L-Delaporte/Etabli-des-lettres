/** Thème animaux : phrases des terres 9 à 12 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'animaux';
  const O = LettresBank.form('us-9', 'us-o-au-eau');
  const L = LettresBank.form('us-10', 'us-ail-eil');
  const I = LettresBank.form('us-11', 'us-invariables');
  const XM = LettresBank.form('us-12', 'us-muette');
  const XD = LettresBank.form('us-12', 'us-double');
  const XA = LettresBank.form('us-12', 'us-accent');
  const XB = LettresBank.form('us-12', 'us-m-mbp');
  const XS = LettresBank.form('us-12', 'us-s-ss');
  const XG = LettresBank.form('us-12', 'us-g-gu');
  const XH = LettresBank.form('us-12', 'us-savants');
  const XT = LettresBank.form('us-12', 'us-tion');
  const XO = LettresBank.form('us-12', 'us-o-au-eau');
  const XL = LettresBank.form('us-12', 'us-ail-eil');
  const XI = LettresBank.form('us-12', 'us-invariables');

  LettresBank.add('us-9', [
    // Palier 1 : QCM, -eau des noms masculins, au et o au milieu
    O('u9-ani-101', 1, T, 'Le', 'cham…', 'chameau', 'traverse le désert avec ses deux bosses sur le dos.', '-eau finit très souvent les noms masculins : un chameau, comme un bateau. Au pluriel, on écrit des chameaux.', ['chamau', 'chamo', 'chameaut']),
    O('u9-ani-102', 1, T, 'Au printemps, la brebis donne naissance à un petit', 'agn…', 'agneau', '.', 'Un agneau est un nom masculin qui finit par le son « o » : c\'est -eau, comme un chameau.', ['agnau', 'agno', 'agnot']),
    O('u9-ani-103', 1, T, 'La', 't…pe', 'taupe', 'creuse de longues galeries sous la prairie.', 'Au milieu du mot, on trouve souvent au : une taupe, une sauce. Pense à « taupinière », qui garde aussi au.', ['tope', 'teaupe', 'tôpe']),
    O('u9-ani-104', 1, T, 'L\'', '…truche', 'autruche', 'court très vite sur ses longues pattes.', 'Au début du mot, on écrit au : une autruche, comme un automne. C\'est un mot à mémoriser.', ['otruche', 'eautruche', 'hautruche']),
    O('u9-ani-105', 1, T, 'Wilbur, le', 'c…chon', 'cochon', 'du Petit Monde de Charlotte, adore la boue.', 'Au milieu des mots, le son « o » s\'écrit le plus souvent avec un simple o : un cochon, une tomate, un vélo.', ['cauchon', 'ceauchon', 'côchon']),
    O('u9-ani-106', 1, T, 'Le', 'taur…', 'taureau', 'de la ferme porte de grandes cornes.', 'Taureau est un nom masculin terminé par le son « o » : c\'est -eau, comme un agneau.', ['taurau', 'tauro', 'taureaut']),
    O('u9-ani-107', 1, T, 'Le', 'corb…', 'corbeau', 'noir croasse en haut du grand arbre.', '-eau finit très souvent les noms masculins : un corbeau. Au pluriel, il prend un x : des corbeaux.', ['corbau', 'corbo', 'corbot']),
    O('u9-ani-108', 1, T, 'Le petit', 'chevr…', 'chevreau', 'saute partout derrière sa mère, la chèvre.', 'Le petit de la chèvre est un nom masculin en -eau, comme le lionceau, le petit du lion.', ['chevrau', 'chevro', 'chevrot']),
    O('u9-ani-109', 1, T, 'Le', 'f…con', 'faucon', 'plane très haut au-dessus des champs.', 'Au milieu du mot, on trouve souvent au, comme dans une sauce : un faucon. C\'est un mot à mémoriser.', ['focon', 'feaucon', 'fôcon']),
    O('u9-ani-110', 1, T, 'Le maréchal-ferrant pose des fers sous les', 'sab…ts', 'sabots', 'du cheval.', 'Le son « o » s\'écrit ici avec un simple o, comme dans vélo. Sabot garde aussi un t muet, et ici le s du pluriel.', ['sabeauts', 'sabauts', 'sabôts']),

    // Palier 2 : saisie, les fins faciles à reconnaître
    O('u9-ani-201', 2, T, 'Dans l\'étable, la vache lèche son', 'v…', 'veau', '.', 'Le petit de la vache est un nom masculin en -eau, comme le chevreau et l\'agneau.'),
    O('u9-ani-202', 2, T, 'Un', 'moin…', 'moineau', 'picore les miettes sous la table du jardin.', '-eau finit très souvent les noms masculins : un moineau, un corbeau. Au pluriel : des moineaux.'),
    O('u9-ani-203', 2, T, 'Le', 'blair…', 'blaireau', 'sort de son terrier à la tombée de la nuit.', 'Blaireau est un nom masculin qui finit par le son « o » : c\'est la fin -eau, la plus fréquente.'),
    O('u9-ani-204', 2, T, 'Le', 's…mon', 'saumon', 'remonte la rivière en sautant.', 'Au milieu du mot, on écrit souvent au, comme dans une sauce : un saumon. C\'est un mot à mémoriser.'),
    O('u9-ani-205', 2, T, 'Le lion est un grand', 'f…ve', 'fauve', 'de la savane.', 'Au milieu du mot, le son « o » s\'écrit ici au : un fauve. Retiens-le comme une sauce et un automne.'),
    O('u9-ani-206', 2, T, 'Le', 'k…ala', 'koala', 'dort presque toute la journée dans son arbre.', 'Au milieu des mots, le son « o » s\'écrit le plus souvent avec un simple o, comme dans tomate : un koala.'),
    O('u9-ani-207', 2, T, 'Le fermier verse l\'avoine des chevaux dans l\'', '…ge', 'auge', '.', 'Auge commence par au, comme une autruche et un automne. C\'est un mot à mémoriser.'),
    O('u9-ani-208', 2, T, 'Le', 'troup…', 'troupeau', 'de moutons suit le chien de berger.', 'Troupeau est un nom masculin en -eau. Au pluriel, on écrit des troupeaux, avec un x.'),
    O('u9-ani-209', 2, T, 'Le canard fait son nid entre les', 'ros…x', 'roseaux', 'de l\'étang.', 'Roseau est un nom masculin en -eau. Au pluriel, les mots en -eau prennent un x : des roseaux.'),
    O('u9-ani-210', 2, T, 'Le', 'dr…madaire', 'dromadaire', 'n\'a qu\'une seule bosse sur le dos.', 'Au milieu des mots, le son « o » s\'écrit le plus souvent avec un simple o : un dromadaire, un vélo.'),

    // Palier 3 : saisie, féminin et famille pour choisir
    O('u9-ani-301', 3, T, 'Le', 'souric…', 'souriceau', 'se blottit contre sa maman souris.', 'Le petit de la souris est un nom masculin en -eau, comme le lionceau et le chevreau.'),
    O('u9-ani-302', 3, T, 'Dans les eaux glacées de l\'Arctique, le', 'balein…', 'baleineau', 'nage collé au flanc de sa mère.', 'Le petit de la baleine est un nom masculin en -eau, comme le lionceau. Ne te laisse pas tromper par « la baleine », qui est féminine.'),
    O('u9-ani-303', 3, T, 'Le serin est un petit oiseau', 'j…ne', 'jaune', 'qui chante joliment.', 'Au milieu du mot, on écrit au : jaune, comme une sauce. Pense à « jaunir », qui garde aussi au.'),
    O('u9-ani-304', 3, T, 'Le lézard aime les pierres', 'ch…des', 'chaudes', 'du soleil.', 'La carte le dit : chaud → chaude, avec au. Les pierres sont chaudes : au, puis la marque du pluriel.'),
    O('u9-ani-305', 3, T, 'Le singe grimpe tout en', 'h…t', 'haut', 'du palmier.', 'Pense au féminin : haut → haute, avec au. On garde aussi le h du début et le t muet de la fin.'),
    O('u9-ani-306', 3, T, 'Le', 'mul…t', 'mulot', 'grignote des graines dans le champ de blé.', 'Le son « o » s\'écrit ici avec un simple o, suivi d\'un t muet, comme dans un escargot.'),
    O('u9-ani-307', 3, T, 'En tendant le cou, la girafe peut atteindre une', 'h…teur', 'hauteur', 'de plus de cinq mètres.', 'Pense à la famille : haut → hauteur. On garde le h du début et le au de « haut ».'),
    O('u9-ani-308', 3, T, 'Le paon fait la roue : il est très', 'b…', 'beau', '.', 'Pense au féminin « belle » et à « beauté » : on écrit beau avec eau, comme un bateau.'),
    O('u9-ani-309', 3, T, 'Au moindre bruit, le chevreuil sursaute et s\'enfuit au', 'gal…p', 'galop', 'dans le sous-bois.', 'Pense au verbe « galoper » : on y voit un simple o, puis le p qui reste muet à la fin du nom. Au galop s\'écrit donc avec o et p.'),
    O('u9-ani-310', 3, T, 'Le lapin fait un grand', 's…t', 'saut', 'par-dessus la barrière.', 'Pense au verbe « sauter » : on y voit au. Le saut s\'écrit donc avec au et un t muet.'),

    // Palier 4 : pièges, exceptions et pluriels
    O('u9-ani-401', 4, T, 'Les', 'chev…x', 'chevaux', 'galopent ensemble dans la prairie.', 'Piège ! Ce n\'est pas -eau : chevaux est le pluriel de cheval. Comme les mots en -au, il prend un x.'),
    O('u9-ani-402', 4, T, 'L\'éléphant a une', 'p…', 'peau', 'épaisse et grise.', 'Piège ! Un nom féminin ne finit jamais en -eau, sauf « l\'eau » et « la peau ». C\'est l\'exception de la carte.'),
    O('u9-ani-403', 4, T, 'Le soigneur nettoie les', 'tuy…x', 'tuyaux', 'de l\'aquarium des tortues.', 'Piège ! Tuyau finit par -au, pas par -eau. Au pluriel, il prend un x lui aussi : des tuyaux.'),
    O('u9-ani-404', 4, T, 'Le palefrenier remplit un', 's…', 'seau', 'd\'eau fraîche pour le cheval assoiffé.', 'Piège ! Plusieurs mots se prononcent « so » : le saut (de sauter), sot (de sotte). Ici, c\'est le récipient : un seau, avec eau.'),
    O('u9-ani-405', 4, T, 'Sans pattes, l\'orvet a l\'air d\'un serpent, mais c\'est un', 'f…', 'faux', 'serpent : c\'est un lézard.', 'Piège ! Faux finit par aux même au singulier. Pense au féminin « fausse » : on y retrouve au.'),
    O('u9-ani-406', 4, T, 'Ce chiot est tout', 'nouv…', 'nouveau', 'dans la maison.', 'Piège ! Pense au féminin « nouvelle » : comme beau et belle, nouveau finit par -eau.'),
    O('u9-ani-407', 4, T, 'À la ferme, le coq chante', 't…t', 'tôt', 'le matin, bien avant que les vaches se réveillent.', 'Piège ! Tôt ne prend ni au ni eau : un simple o coiffé d\'un accent circonflexe, puis un t muet, comme bientôt.'),
    O('u9-ani-408', 4, T, 'L\'', '…rque', 'orque', 'est un grand dauphin noir et blanc.', 'Piège ! On pourrait croire à au, mais orque commence par un simple o, comme un orage.'),
    O('u9-ani-409', 4, T, 'Le gros matou s\'est installé dans le', 'land…', 'landau', 'du bébé pour faire la sieste.', 'Piège ! Landau est un nom masculin, et pourtant il finit par -au, sans e. Au pluriel, il prend un s et non un x : des landaus.'),
    O('u9-ani-410', 4, T, 'Le gorille est un animal très', 'cost…d', 'costaud', '.', 'Piège ! Costaud s\'écrit avec au et un d muet. Pense au féminin « costaude », où le d s\'entend.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, « un » pour la fin courte, « une » pour la fin longue
    L('u10-ani-101', 1, T, 'Une', 'abe…', 'abeille', 'butine les fleurs du pommier.', 'On dit « une abeille » : avec « une », la fin est longue, -eille. Ce nom féminin finit par -lle.', ['abeil', 'abeile', 'abbeille']),
    L('u10-ani-102', 1, T, 'La', 'grenou…', 'grenouille', 'saute d\'une pierre à l\'autre dans la mare.', 'On dit « une grenouille » : avec « une », la fin est longue, -ouille, comme une citrouille.', ['grenouil', 'grenouie', 'grenoulle']),
    L('u10-ani-103', 1, T, 'Le chat ronronne sur le', 'faute…', 'fauteuil', 'du salon.', 'On dit « un fauteuil » : avec « un », la fin est courte, -euil, comme un écureuil.', ['fauteuille', 'fauteuile', 'fauteil']),
    L('u10-ani-104', 1, T, 'Le lézard se chauffe au', 'sol…', 'soleil', 'sur un vieux mur.', 'On dit « le soleil », un nom masculin : la fin est courte, -eil, comme un réveil.', ['soleille', 'solleil', 'soleile']),
    L('u10-ani-105', 1, T, 'Les lapins dorment dans la', 'pa…', 'paille', 'bien sèche du clapier.', 'On dit « la paille » : c\'est un nom féminin, donc la fin est longue, -aille, avec un e final.', ['pail', 'paile', 'paye']),
    L('u10-ani-106', 1, T, 'Le fermier nourrit tout le', 'bét…', 'bétail', 'de la ferme.', 'On dit « le bétail », un nom masculin : la fin est courte, -ail, comme un travail.', ['bétaille', 'bétaile', 'bétaye']),
    L('u10-ani-107', 1, T, 'La', 'ca…', 'caille', 'est un petit oiseau des champs.', 'On dit « une caille » : avec « une », la fin est longue, -aille, comme une paille.', ['cail', 'caile', 'caye']),
    L('u10-ani-108', 1, T, 'Le serpent a la peau couverte d\'', 'éca…s', 'écailles', '.', 'On dit « une écaille » : un nom féminin, donc la fin est longue, -aille. Ici, il y a aussi le s du pluriel.', ['écails', 'écailes', 'écayes']),
    L('u10-ani-109', 1, T, 'Le lapin dresse ses longues', 'ore…s', 'oreilles', '.', 'On dit « une oreille » : un nom féminin, donc la fin est longue, -eille, comme une abeille.', ['oreils', 'oreiles', 'oreyes']),
    L('u10-ani-110', 1, T, 'Le', 'bouvre…', 'bouvreuil', 'au ventre rouge chante dans le jardin.', 'On dit « un bouvreuil » : avec « un », la fin est courte, -euil, comme un fauteuil.', ['bouvreuille', 'bouvreuile', 'bouvreil']),

    // Palier 2 : saisie, noms masculins et féminins
    L('u10-ani-201', 2, T, 'La', 'corne…', 'corneille', 'noire se pose sur le toit de la grange.', 'On dit « une corneille » : avec « une », la fin est longue, -eille, comme une abeille.'),
    L('u10-ani-202', 2, T, 'Le loir fait un long', 'somm…', 'sommeil', 'pendant tout l\'hiver.', 'On dit « le sommeil », un nom masculin : la fin est courte, -eil. « Il sommeille », c\'est le verbe.'),
    L('u10-ani-203', 2, T, 'Le paon ouvre ses plumes en', 'évent…', 'éventail', '.', 'On dit « un éventail » : avec « un », la fin est courte, -ail, comme un travail.'),
    L('u10-ani-204', 2, T, 'Le chien de berger fait très bien son', 'trav…', 'travail', '.', 'On dit « le travail », un nom masculin : la fin est courte, -ail. C\'est l\'exemple de la carte.'),
    L('u10-ani-205', 2, T, 'Le merle mange une', 'grose…', 'groseille', 'rouge au fond du jardin.', 'On dit « une groseille » : un nom féminin, donc la fin est longue, -eille, comme une oreille.'),
    L('u10-ani-206', 2, T, 'Les chèvres attendent derrière le', 'port…', 'portail', 'de la ferme.', 'On dit « le portail », un nom masculin : la fin est courte, -ail, comme un éventail.'),
    L('u10-ani-207', 2, T, 'La girafe attrape une', 'feu…', 'feuille', 'tout en haut de l\'acacia.', 'On dit « une feuille » : avec « une », la fin est longue, -euille. C\'est l\'exemple de la carte.'),
    L('u10-ani-208', 2, T, 'Le soigneur donne au petit kangourou une', 'boute…', 'bouteille', 'de lait.', 'On dit « une bouteille » : un nom féminin, donc la fin est longue, -eille, comme une corneille.'),
    L('u10-ani-209', 2, T, 'Les poules et les canards forment la', 'vola…', 'volaille', 'de la ferme.', 'On dit « la volaille » : un nom féminin, donc la fin est longue, -aille, comme une caille.'),
    L('u10-ani-210', 2, T, 'Le cochon croque un morceau de', 'citrou…', 'citrouille', '.', 'On dit « une citrouille » : avec « une », la fin est longue, -ouille, comme une grenouille.'),

    // Palier 3 : saisie, les verbes ont toujours la fin longue
    L('u10-ani-301', 3, T, 'Le coq chante et toute la ferme se', 'réve…', 'réveille', '.', 'C\'est le verbe se réveiller : pour les verbes, c\'est toujours la forme longue, -eille.'),
    L('u10-ani-302', 3, T, 'Le rouge-gorge', 'gazou…', 'gazouille', 'sur la branche du cerisier.', 'C\'est le verbe gazouiller : pour les verbes, c\'est toujours la forme longue, -ouille.'),
    L('u10-ani-303', 3, T, 'Le sanglier', 'fou…', 'fouille', 'la terre avec son groin.', 'C\'est le verbe fouiller : pour les verbes, la fin est toujours longue. Il fouille, comme tu fouilles.'),
    L('u10-ani-304', 3, T, 'La chatte', 'surve…', 'surveille', 'ses chatons qui jouent.', 'C\'est le verbe surveiller : pour les verbes, c\'est toujours la forme longue, -eille.'),
    L('u10-ani-305', 3, T, 'Le cheval de course a un', 'poitr…', 'poitrail', 'large et musclé.', 'On dit « le poitrail », la poitrine du cheval : un nom masculin, donc la fin est courte, -ail.'),
    L('u10-ani-306', 3, T, 'Le chat attend sagement sur le', 'se…', 'seuil', 'de la porte.', 'On dit « le seuil », un nom masculin : la fin est courte, -euil, comme un fauteuil.'),
    L('u10-ani-307', 3, T, 'L\'herbe haute', 'chatou…', 'chatouille', 'le museau du poney.', 'C\'est le verbe chatouiller : pour les verbes, c\'est toujours la forme longue, -ouille.'),
    L('u10-ani-308', 3, T, 'Le vétérinaire donne un', 'cons…', 'conseil', 'pour bien nourrir le chiot.', 'On dit « un conseil » : avec « un », la fin est courte, -eil. « Il conseille », c\'est le verbe.'),
    L('u10-ani-309', 3, T, 'L\'', 'épouvant…', 'épouvantail', 'éloigne les oiseaux du champ de blé.', 'On dit « un épouvantail » : avec « un », la fin est courte, -ail, comme un éventail.'),
    L('u10-ani-310', 3, T, 'Jean-Henri Fabre observe les abeilles maçonnes qui', 'trava…ent', 'travaillent', 'sans relâche.', 'C\'est le verbe travailler : pour les verbes, c\'est la forme longue, -aille, même si le nom « le travail » est court. Puis vient la fin -ent du pluriel.'),

    // Palier 4 : pièges, exceptions de la carte
    L('u10-ani-401', 4, T, 'Le fermier range ses billets dans son', 'portefe…', 'portefeuille', 'avant le marché aux bestiaux.', 'Piège ! On dit « un portefeuille », et pourtant la fin est longue : c\'est une exception de la carte.'),
    L('u10-ani-402', 4, T, 'Le refuge pour chiens réserve un bel', 'acc…', 'accueil', 'aux visiteurs.', 'Piège ! Après c, on écrit -ueil et non -euil, pour garder le son « k » : l\'accueil.'),
    L('u10-ani-403', 4, T, 'Ce', 'recu…', 'recueil', 'de poèmes parle des oiseaux du jardin.', 'Piège ! Après c, on écrit -ueil : un recueil, comme l\'accueil. Ainsi, le c garde le son « k ».'),
    L('u10-ani-404', 4, T, 'Le jeune poulain se', 'débrou…', 'débrouille', 'déjà tout seul.', 'Piège ! Débrouille n\'est pas un nom ici : c\'est le verbe se débrouiller. Pour les verbes, c\'est toujours la forme longue, -ouille.'),
    L('u10-ani-405', 4, T, 'Le caméléon peut faire tourner chaque', 'œ…', 'œil', 'dans une direction différente.', 'Piège ! On dit « un œil », un nom masculin : la fin est courte, et après œ on écrit seulement -il, sans e ni u. Au pluriel : des yeux.'),
    L('u10-ani-406', 4, T, 'Le soir, un papillon de nuit butine les fleurs parfumées du', 'chèvrefe…', 'chèvrefeuille', '.', 'Piège ! On dit « le chèvrefeuille », un nom masculin, et pourtant la fin est longue : comme portefeuille, il est formé sur le mot « feuille ».'),
    L('u10-ani-407', 4, T, 'Le castor', 'trava…', 'travaille', 'toute la nuit : son travail, c\'est de bâtir un barrage.', 'Piège ! Ici, c\'est le verbe travailler, donc la forme longue, -aille. Plus loin, le nom « le travail » garde la fin courte.'),
    L('u10-ani-408', 4, T, 'Le coq se pavane dans la basse-cour, plein d\'', 'org…', 'orgueil', '.', 'Piège ! Après g, on écrit -ueil et non -euil, pour garder le son « g » dur : l\'orgueil, comme l\'accueil après c.'),
    L('u10-ani-409', 4, T, 'Dans Le Vent dans les saules, la Taupe', 'somme…', 'sommeille', 'au bord de la rivière.', 'Piège ! Ce n\'est pas le nom « le sommeil » : c\'est le verbe sommeiller, donc la forme longue, -eille.'),
    L('u10-ani-410', 4, T, 'Les deux chatons ont un pelage', 'pare…', 'pareil', '.', 'Piège ! « Pelage » est masculin : la fin est courte, pareil. Au féminin, on écrirait pareille.')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les mots invariables de la carte
    I('u11-ani-101', 1, T, 'Le chat dort', 'toujour…', 'toujours', 'sur le même coussin.', 'Toujours est un mot invariable qui finit par un s. Range-le avec depuis et jamais, ses amis en s.', ['toujour', 'toujourt', 'toujoure']),
    I('u11-ani-102', 1, T, 'Les abeilles fabriquent', 'beaucou…', 'beaucoup', 'de miel en été.', 'Beaucoup finit par un p muet, comme trop. C\'est un mot invariable à apprendre par cœur.', ['beaucou', 'beaucoups', 'beaucout']),
    I('u11-ani-103', 1, T, 'Dans la nature, les tortues vivent très', 'longtem…', 'longtemps', '.', 'Longtemps finit par ps, comme le mot « temps ». C\'est un mot invariable : il ne change jamais.', ['longtemp', 'longtems', 'longtemt']),
    I('u11-ani-104', 1, T, 'Le petit zèbre se cache', 'parm…', 'parmi', 'les grands du troupeau.', 'Parmi n\'a jamais de s : c\'est le piège de la carte. C\'est un mot invariable à retenir.', ['parmis', 'parmit', 'parmie']),
    I('u11-ani-105', 1, T, 'Le hibou chasse', 'pendan…', 'pendant', 'la nuit.', 'Pendant finit par un t muet, comme souvent et maintenant. C\'est un mot invariable de la carte.', ['pendans', 'pendand', 'pendan']),
    I('u11-ani-106', 1, T, 'Le pigeon voyageur ne se perd presque', 'jamai…', 'jamais', '.', 'Jamais finit par un s, comme toujours et depuis. C\'est un mot invariable : il ne change pas.', ['jamai', 'jamait', 'jamaix']),
    I('u11-ani-107', 1, T, 'La chèvre grimpe', 'souven…', 'souvent', 'sur les rochers.', 'Souvent finit par un t muet, comme pendant. Range-le dans la liste des mots invariables en t.', ['souvens', 'souvend', 'souven']),
    I('u11-ani-108', 1, T, 'Ce chiot gourmand mange', 'tro…', 'trop', 'vite sa pâtée.', 'Trop finit par un p muet, comme beaucoup. Ces deux mots invariables vont ensemble dans la liste en p.', ['trot', 'tros', 'trau']),
    I('u11-ani-109', 1, T, 'Le renard boit d\'abord, il se couche', 'ensuit…', 'ensuite', 'au soleil.', 'Ensuite finit par un e, comme le mot « suite ». C\'est un mot invariable de la carte.', ['ensuit', 'ensuites', 'ensuitte']),
    I('u11-ani-110', 1, T, 'Le lion dort', 'maintenan…', 'maintenant', 'à l\'ombre d\'un arbre.', 'Maintenant finit par un t muet, comme souvent et pendant. C\'est un mot invariable de la carte.', ['maintenan', 'maintenans', 'maintenand']),

    // Palier 2 : saisie, la lettre finale à retenir
    I('u11-ani-201', 2, T, 'Le vétérinaire soigne ce chien', 'depui…', 'depuis', 'trois ans.', 'Depuis finit par un s, comme toujours et jamais. C\'est un mot invariable de la carte.'),
    I('u11-ani-202', 2, T, 'Les loups vivaient', 'autrefoi…', 'autrefois', 'dans de nombreuses forêts de France.', 'Autrefois finit par un s, comme le mot « fois ». C\'est un mot invariable qui veut dire « il y a longtemps ».'),
    I('u11-ani-203', 2, T, 'Le canard nage dans l\'étang', 'malgr…', 'malgré', 'le froid.', 'Malgré finit par un é, avec un accent aigu. C\'est un mot invariable de la carte.'),
    I('u11-ani-204', 2, T, 'La jument a eu son poulain', 'hi…r', 'hier', 'soir.', 'Hier s\'écrit avec ier, sans accent : on entend « è » car le r se prononce. C\'est un mot invariable.'),
    I('u11-ani-205', 2, T, 'Nous irons voir les girafes', 'dem…n', 'demain', 'au zoo.', 'Demain s\'écrit avec ain, comme le mot « main ». C\'est un mot invariable de la carte.'),
    I('u11-ani-206', 2, T, 'Le poussin sait', 'déj…', 'déjà', 'picorer tout seul.', 'Déjà finit par un à avec un accent grave, et commence par dé. C\'est un mot invariable.'),
    I('u11-ani-207', 2, T, 'Le chiot réclame', 'encor…', 'encore', 'une caresse.', 'Encore finit par un e muet. C\'est un mot invariable : il ne change jamais, même au pluriel.'),
    I('u11-ani-208', 2, T, 'Le chien aime dormir', 'dehor…', 'dehors', 'en été.', 'Dehors finit par un s muet, comme le mot « hors ». C\'est un mot invariable à retenir.'),
    I('u11-ani-209', 2, T, 'Le lapin se cache', 'derri…re', 'derrière', 'le buisson.', 'Derrière prend un accent grave : der-riè-re. C\'est un mot invariable, le contraire de devant.'),
    I('u11-ani-210', 2, T, 'Le lièvre court', 'tr…s', 'très', 'vite dans le pré.', 'Très prend un accent grave et finit par un s muet. C\'est un mot invariable très courant.'),

    // Palier 3 : saisie, d'autres mots invariables de même niveau
    I('u11-ani-301', 3, T, 'Le panda mange du bambou', 'presqu…', 'presque', 'toute la journée.', 'Presque finit par un e, comme le petit mot « que ». C\'est un mot invariable qui ne change jamais.'),
    I('u11-ani-302', 3, T, 'Après sa promenade, le cheval a bu', 'asse…', 'assez', 'd\'eau.', 'Assez finit par un z muet et prend deux s au milieu. C\'est un mot invariable à retenir.'),
    I('u11-ani-303', 3, T, 'Les moutons broutent', 'partou…', 'partout', 'dans la prairie.', 'Partout finit par un t muet, comme le mot « tout ». C\'est un mot invariable.'),
    I('u11-ani-304', 3, T, 'Le printemps arrive : la marmotte va', 'bient…', 'bientôt', 'se réveiller.', 'Bientôt finit par ôt, avec un accent circonflexe, comme le mot « tôt ». C\'est un mot invariable.'),
    I('u11-ani-305', 3, T, 'Le soigneur caresse', 'douc…ment', 'doucement', 'le bébé koala.', 'Doucement vient de « douce », au féminin : on garde le e avant -ment. C\'est un mot invariable.'),
    I('u11-ani-306', 3, T, 'Depuis que le renard rôde, les poules rentrent', 'désormai…', 'désormais', 'au poulailler avant la nuit.', 'Désormais finit par un s muet, comme jamais. C\'est un mot invariable qui veut dire « à partir de maintenant ».'),
    I('u11-ani-307', 3, T, 'Le hérisson sort', 'quelquefoi…', 'quelquefois', 'pendant la journée.', 'Quelquefois s\'écrit en un seul mot et finit par un s, comme le mot « fois ». C\'est un mot invariable.'),
    I('u11-ani-308', 3, T, 'Il pleut : les poules restent', 'dedan…', 'dedans', 'tout l\'après-midi.', 'Dedans finit par un s muet, comme « dans ». C\'est un mot invariable, le contraire de dehors.'),
    I('u11-ani-309', 3, T, 'Le paresseux se déplace très lentement dans les arbres ; il nage', 'cependan…', 'cependant', 'plutôt bien.', 'Cependant finit par un t muet, comme pendant, qu\'il contient. C\'est un mot invariable qui veut dire « pourtant ».'),
    I('u11-ani-310', 3, T, 'Dans la savane, la lionne part chasser', 'tandi…', 'tandis', 'que le lion surveille le territoire.', 'Tandis finit par un s, qu\'on n\'entend pas toujours. Il va avec « que » : tandis que. C\'est un mot invariable.'),

    // Palier 4 : pièges, lettres muettes et e cachés
    I('u11-ani-401', 4, T, 'Le soigneur parle', 'gent…ment', 'gentiment', 'au petit éléphant.', 'Piège ! Gentiment n\'a pas de e avant -ment, même si l\'on dit « gentille ». C\'est un mot à retenir.'),
    I('u11-ani-402', 4, T, 'Ce perroquet bavarde', 'énorm…ment', 'énormément', 'avec les visiteurs du zoo.', 'Piège ! On dit « énorme », mais ce mot invariable prend un é avant -ment : énormément.'),
    I('u11-ani-403', 4, T, 'Le chat préfère', 'plut…t', 'plutôt', 'le poisson que la salade.', 'Piège ! Plutôt prend un ô et un t muet, comme le mot « tôt ». Ici, il s\'écrit en un seul mot.'),
    I('u11-ani-404', 4, T, 'Le chien entend son nom et accourt', 'aussit…t', 'aussitôt', '.', 'Piège ! Aussitôt s\'écrit en un seul mot, avec deux s, un ô et un t muet, comme le mot « tôt ».'),
    I('u11-ani-405', 4, T, 'Le troupeau a fini l\'herbe : il part brouter', 'ailleur…', 'ailleurs', '.', 'Piège ! Ailleurs finit toujours par un s, même quand on parle d\'un seul endroit. C\'est un mot invariable.'),
    I('u11-ani-406', 4, T, 'Le chat a', 'moin…', 'moins', 'de dents que le chien.', 'Piège ! Moins finit toujours par un s muet, même au singulier. C\'est un mot invariable.'),
    I('u11-ani-407', 4, T, 'Ce poisson rouge nage', 'mieu…', 'mieux', 'depuis que l\'eau est propre.', 'Piège ! Mieux finit par un x, comme le mot « deux ». C\'est un mot invariable qui ne change jamais.'),
    I('u11-ani-408', 4, T, 'Le chiot remue la queue', 'quan…', 'quand', 'il entend la voix de son maître.', 'Piège ! Dans « quand il », on entend un « t », mais quand finit par un d. Ne le confonds pas avec « quant à ».'),
    I('u11-ani-409', 4, T, 'Ce perroquet bavard répète', 'volontier…', 'volontiers', 'les mots qu\'il entend.', 'Piège ! Volontiers finit toujours par un s, même si on ne l\'entend pas et qu\'il n\'y a aucun pluriel.'),
    I('u11-ani-410', 4, T, 'Le vieux chat dort', 'parfoi…', 'parfois', 'dans le panier du chien.', 'Piège ! Parfois finit toujours par un s, comme le mot « fois » et comme autrefois. C\'est un mot invariable.')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte différente par question
    XM('u12-ani-101', 1, T, 'Le petit lapin', 'blan…', 'blanc', 'dort au fond de son clapier, roulé en boule.', 'Au féminin, on dit « blanche » : on entend le son du c. Le mot « blanc » garde donc un c muet.', ['blan', 'blanq', 'blans']),
    XD('u12-ani-102', 1, T, 'Debout sur un rocher, la', 'marmo…e', 'marmotte', 'siffle pour prévenir toute sa famille.', 'Marmotte prend deux t, comme une chouette ou une carotte. Rien ne l\'indique à l\'oreille : c\'est un mot à mémoriser.', ['marmote', 'marmothe', 'marmoette']),
    XA('u12-ani-103', 1, T, 'Le guépard est un', 'f…lin', 'félin', 'très rapide qui vit dans la savane africaine.', 'Coupe en syllabes : fé-lin. Le e finit la syllabe et se prononce « é » : il prend un accent aigu.', ['felin', 'fèlin', 'fêlin']),
    XB('u12-ani-104', 1, T, 'La vache broute l\'herbe à la', 'ca…pagne', 'campagne', '.', 'Devant p, on écrit m au lieu de n : campagne. Les lèvres se ferment pour dire p.', ['canpagne', 'cenpagne', 'cammpagne']),
    XS('u12-ani-105', 1, T, 'La couleuvre a une peau', 'li…e', 'lisse', 'et brillante qui glisse entre les herbes.', 'Pour entendre « s » entre deux voyelles, on double le s : lisse. Avec un seul s, on lirait « lize ».', ['lise', 'lice', 'lisce']),
    XG('u12-ani-106', 1, T, 'La chèvre est très', 'a…ile', 'agile', ': elle saute de rocher en rocher sans tomber.', 'Devant i, le g est doux comme un j : agile. Il n\'a besoin ni d\'un e ni d\'un u.', ['ajile', 'aguile', 'agille']),
    XH('u12-ani-107', 1, T, 'L\'', '…ippopotame', 'hippopotame', 'passe ses journées dans l\'eau pour garder la peau fraîche.', 'Hippopotame est un mot savant grec : il commence par un h muet, comme l\'hippocampe, de la même famille.', ['ippopotame', 'yppopotame', 'hhippopotame']),
    XT('u12-ani-108', 1, T, 'Le chaton traverse la cour avec', 'atten…ion', 'attention', '.', '-tion est la fin la plus fréquente : attention, comme une addition. Le t s\'y prononce « s ».', ['attension', 'attenssion', 'attencion']),
    XO('u12-ani-109', 1, T, 'Le petit de l\'éléphant s\'appelle un', 'éléphant…', 'éléphanteau', ', et il reste longtemps près de sa mère.', 'Le petit de l\'éléphant est un nom masculin en -eau, comme le lionceau et l\'agneau.', ['éléphantau', 'éléphanto', 'éléphantot']),
    XL('u12-ani-110', 1, T, 'Le chaton dort dans une', 'corbe…', 'corbeille', 'en osier, près de la cheminée.', 'On dit « une corbeille » : avec « une », la fin est longue, -eille, comme une abeille.', ['corbeil', 'corbeile', 'corbeye']),

    // Palier 2 : saisie, les cartes mélangées
    XI('u12-ani-201', 2, T, 'Le poney mange une pomme', 'avan…', 'avant', 'de partir en promenade dans la forêt.', 'Avant finit par un t muet, comme devant. C\'est un mot invariable qui ne change jamais.'),
    XM('u12-ani-202', 2, T, 'Le petit âne', 'gri…', 'gris', 'attend son foin devant la porte de l\'étable.', 'Au féminin, on dit « grise » : on entend le s. Au masculin, « gris » garde donc un s muet.'),
    XD('u12-ani-203', 2, T, 'Dans le panier, la', 'cha…e', 'chatte', 'lèche ses quatre chatons nouveau-nés.', 'Pense au masculin « chat » : au féminin, le t se double, chatte, comme cadet → cadette.'),
    XA('u12-ani-204', 2, T, 'Les canaris volent joyeusement dans la grande', 'voli…re', 'volière', 'du parc.', 'Coupe en syllabes : vo-liè-re. Devant une syllabe avec un e muet, on écrit è, comme rivière.'),
    XB('u12-ani-205', 2, T, 'Le flamant rose se repose sur une seule', 'ja…be', 'jambe', 'au bord du lac.', 'Devant b, on écrit m au lieu de n : jambe. Les lèvres se ferment pour dire b.'),
    XS('u12-ani-206', 2, T, 'Sur la plage, le crabe ouvre et referme ses', 'pin…es', 'pinces', '.', 'Après une consonne, le son « s » s\'écrit ici c, car un c devant e fait « s » : des pinces, comme une cerise.'),
    XG('u12-ani-207', 2, T, 'Au bord de la rivière, le castor', 'ron…e', 'ronge', 'le tronc d\'un jeune arbre.', 'Devant e, le g est doux comme un j : il ronge, comme il mange. Pas besoin d\'ajouter un u.'),
    XH('u12-ani-208', 2, T, 'La vache ne mange que des plantes : c\'est un animal', '…erbivore', 'herbivore', '.', 'Pense à « herbe » : herbivore garde le h muet du début, comme toute sa famille.'),
    XT('u12-ani-209', 2, T, 'Pour aider les personnes aveugles, le chien-guide suit une longue', 'forma…ion', 'formation', '.', 'Pense à « formateur », de la même famille : on y voit le t. On écrit donc formation, avec -tion.'),
    XO('u12-ani-210', 2, T, 'Dans la basse-cour, le petit de la dinde est le', 'dindonn…', 'dindonneau', '.', 'Le petit de la dinde est un nom masculin en -eau, comme le chevreau et le souriceau.'),

    // Palier 3 : saisie, phrases plus longues
    XL('u12-ani-301', 3, T, 'Perchée sur une branche, la chouette', 've…', 'veille', 'sur ses petits toute la nuit.', 'C\'est le verbe veiller : pour les verbes, c\'est toujours la forme longue, -eille.'),
    XI('u12-ani-302', 3, T, 'Le chat a très faim,', 'alor…', 'alors', 'il miaule devant sa gamelle vide.', 'Alors finit par un s muet. C\'est un mot invariable : il ne change jamais.'),
    XM('u12-ani-303', 3, T, 'L\'éléphant d\'Afrique est un animal très', 'lour…', 'lourd', ', mais il marche sans bruit.', 'Au féminin, on dit « lourde » : on entend le d. Au masculin, « lourd » garde donc un d muet.'),
    XD('u12-ani-304', 3, T, 'Avec beaucoup de patience, la soigneuse', 'a…rivoise', 'apprivoise', 'un jeune renard.', 'Au début du mot, ap- double souvent la consonne : apprivoiser, comme apporter.'),
    XA('u12-ani-305', 3, T, 'Attirée par le sucre, une', 'gu…pe', 'guêpe', 'tourne autour du pot de confiture.', 'L\'accent circonflexe de guêpe rappelle un s disparu : en latin, on disait « vespa ».'),
    XB('u12-ani-306', 3, T, 'Dans la boue du sentier, on voit l\'', 'e…preinte', 'empreinte', 'd\'un sanglier.', 'Devant p, on écrit m au lieu de n : empreinte, comme emporter. Les lèvres se ferment pour dire p.'),
    XS('u12-ani-307', 3, T, 'Le chien', 'aper…oit', 'aperçoit', 'un écureuil au fond du jardin et se met à aboyer.', 'Devant o, un c ferait « k » : on ajoute une cédille pour entendre « s ». Il aperçoit, comme un garçon.'),
    XG('u12-ani-308', 3, T, 'Même au milieu de la foule, le chien', 'distin…e', 'distingue', 'l\'odeur de son maître.', 'Pour garder un g dur devant e, on ajoute un u : il distingue, comme une bague.'),
    XH('u12-ani-309', 3, T, 'Avec ses mains et son visage, le chimpanzé ressemble beaucoup à l\'', '…omme', 'homme', '.', 'Pense à « humain » : comme lui, homme commence par un h qui ne se prononce pas.'),
    XT('u12-ani-310', 3, T, 'Devant la souris, le chat a une', 'réac…ion', 'réaction', 'très rapide.', 'Pense à « réactif », de la même famille : on y voit le t. On écrit donc réaction.'),

    // Palier 4 : pièges de toutes les cartes
    XO('u12-ani-401', 4, T, 'Ce printemps, la chèvre a eu deux petits', 'jum…x', 'jumeaux', 'qui ne se quittent jamais.', 'Piège ! Jumeau est un nom masculin en -eau, et au pluriel il prend un x : des jumeaux.'),
    XL('u12-ani-402', 4, T, 'Au zoo, les enfants s\'', 'émerve…ent', 'émerveillent', 'devant les bébés pandas.', 'Piège ! C\'est un verbe : la forme longue -eille, puis la fin -ent du pluriel. Ils s\'émerveillent.'),
    XI('u12-ani-403', 4, T, 'Le chien rapporte la balle, et', 'voil…', 'voilà', 'qu\'il en demande une autre !', 'Piège ! Voilà finit par un à avec un accent grave, comme déjà. C\'est un mot invariable.'),
    XM('u12-ani-404', 4, T, 'Au bord de l\'étang, le', 'flama…', 'flamant', 'rose dort sur une seule patte.', 'Piège ! L\'oiseau s\'écrit flamant, avec un t muet. Avec un d, flamand désigne les habitants de la Flandre.'),
    XD('u12-ani-405', 4, T, 'Dans le désert, la', 'chame…e', 'chamelle', 'donne son lait aux enfants des nomades.', 'Piège ! La femelle du chameau est la chamelle, avec deux l, comme belle et gazelle.'),
    XA('u12-ani-406', 4, T, 'La', 'p…rruche', 'perruche', 'bleue chante dans sa cage.', 'Piège ! Pas d\'accent sur un e suivi de deux consonnes : per-ruche. On entend « è », mais on écrit e.'),
    XB('u12-ani-407', 4, T, 'En jouant, les chatons', 'e…mêlent', 'emmêlent', 'toute la pelote de laine.', 'Piège ! Devant m aussi, on écrit m : emmêler, comme emmener. On entend « an », puis un m.'),
    XS('u12-ani-408', 4, T, 'Immobile dans l\'eau, le héron guette le', 'poi…on', 'poisson', 'qui passe entre ses pattes.', 'Piège ! Avec un seul s, on lirait « poison », un tout autre mot. Pour entendre « s » entre deux voyelles, on double le s : poisson.'),
    XG('u12-ani-409', 4, T, 'Le', 'g…ai', 'geai', 'cache des glands dans la forêt pour l\'hiver.', 'Piège ! Le geai garde un e après le g pour faire le son « j » devant a, comme dans un pigeon.'),
    XT('u12-ani-410', 4, T, 'Le dresseur répète ses gestes avec patience pour faciliter la', 'compréhen…ion', 'compréhension', 'du jeune chien.', 'Piège ! Pense à « compréhensible », de la même famille : on y voit un s. On écrit donc compréhension, avec -sion.')
  ]);
})();
