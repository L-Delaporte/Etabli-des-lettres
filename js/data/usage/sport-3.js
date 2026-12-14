/** Thème sport : phrases des terres 9 à 12 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'sport';
  const O = LettresBank.form('us-9', 'us-o-au-eau');
  const L = LettresBank.form('us-10', 'us-ail-eil');
  const I = LettresBank.form('us-11', 'us-invariables');
  // Terre 12 : toutes les cartes de la route
  const M12 = LettresBank.form('us-12', 'us-muette');
  const D12 = LettresBank.form('us-12', 'us-double');
  const A12 = LettresBank.form('us-12', 'us-accent');
  const B12 = LettresBank.form('us-12', 'us-m-mbp');
  const S12 = LettresBank.form('us-12', 'us-s-ss');
  const G12 = LettresBank.form('us-12', 'us-g-gu');
  const V12 = LettresBank.form('us-12', 'us-savants');
  const N12 = LettresBank.form('us-12', 'us-tion');
  const O12 = LettresBank.form('us-12', 'us-o-au-eau');
  const L12 = LettresBank.form('us-12', 'us-ail-eil');
  const I12 = LettresBank.form('us-12', 'us-invariables');

  LettresBank.add('us-9', [
    // Palier 1 : QCM, -eau à la fin des noms masculins, au ou o grâce à la famille
    O('u9-spo-101', 1, T, 'Les supporters agitent le', 'drap…', 'drapeau', 'de leur club dans les tribunes.', 'Un drapeau est un nom masculin qui finit par le son « o » : il s\'écrit très souvent -eau, comme un bateau.', ['drapo', 'drapau', 'drapot']),
    O('u9-spo-102', 1, T, 'Les rameurs poussent leur', 'bat…', 'bateau', 'sur l\'eau calme du lac.', 'Le mot « bateau » est l\'exemple de la carte : un nom masculin qui finit par -eau. Au pluriel, on écrit des bateaux.', ['bato', 'batau', 'batot']),
    O('u9-spo-103', 1, T, 'Le premier du Tour de France porte le maillot', 'j…ne', 'jaune', '.', 'Au milieu du mot, le son « o » s\'écrit souvent au : jaune, comme une sauce. On ne met presque jamais -eau au milieu.', ['jone', 'jeaune', 'jhone']),
    O('u9-spo-104', 1, T, 'Avant la course, Inès lace sa', 'ch…ssure', 'chaussure', 'droite.', 'On écrit au comme dans « chausser » et « chaussette ». Les mots de la même famille gardent tous les lettres au.', ['chossure', 'cheaussure', 'chosure']),
    O('u9-spo-105', 1, T, 'Au trampoline, Hugo réussit un', 's…t', 'saut', 'très haut.', 'Pense au verbe « sauter » : on y retrouve au et le t. Le mot « saut » s\'écrit donc avec au et un t muet.', ['sot', 'seau', 'seaut']),
    O('u9-spo-106', 1, T, 'Après le ski, Jade boit un chocolat bien', 'ch…d', 'chaud', '.', 'Au féminin, on dit « chaude » : le d se fait entendre, et le son « o » s\'écrit au, comme dans la carte.', ['chod', 'cheaud', 'chot']),
    O('u9-spo-107', 1, T, 'À la mi-temps, le score est de', 'zér…', 'zéro', 'à zéro.', '« Zéro » finit par un simple o, comme un vélo. Ce n\'est pas un nom en -eau : c\'est un mot à mémoriser.', ['zérau', 'zéreau', 'zérot']),
    O('u9-spo-108', 1, T, 'Le public crie', 'brav…', 'bravo', 'à la gymnaste après son passage.', '« Bravo » finit par un simple o, comme vélo ou judo. C\'est un mot venu de l\'italien, à retenir tel quel.', ['bravau', 'braveau', 'bravot']),
    O('u9-spo-109', 1, T, 'Pour la nage sur le', 'd…s', 'dos', ', Lina regarde le plafond de la piscine.', 'On écrit o, comme dans « dossard », le numéro que l\'on porte dans le dos. Le s muet se retrouve aussi.', ['daus', 'deaus', 'dot']),
    O('u9-spo-110', 1, T, 'Le basketteur porte son sac sur l\'', 'ép…le', 'épaule', '.', 'Au milieu du mot, le son « o » s\'écrit ici au, comme dans « épaulette ». C\'est un mot à mémoriser.', ['épole', 'épeaule', 'épolle']),

    // Palier 2 : saisie, la famille ou le genre du nom donnent la réponse
    O('u9-spo-201', 2, T, 'La grimpeuse arrive tout en', 'h…t', 'haut', 'de la falaise.', 'Au féminin, on dit « haute » : on entend le t. Le son « o » s\'écrit au, comme dans « hauteur ».'),
    O('u9-spo-202', 2, T, 'Le cycliste fait un', 'gr…s', 'gros', 'effort dans la montée.', 'Au féminin, on dit « grosse » : le s s\'entend, et le son « o » s\'écrit avec un simple o.'),
    O('u9-spo-203', 2, T, 'Ce joueur de tennis est', 'g…cher', 'gaucher', ': il tient sa raquette à gauche.', 'Le mot vient de « gauche », qui s\'écrit avec au. Toute la famille garde ces deux lettres : gaucher, gauchère.'),
    O('u9-spo-204', 2, T, 'Le ballon de basket rebondit sur le', 'pann…', 'panneau', 'puis tombe dans le filet.', 'Un panneau est un nom masculin qui finit par le son « o » : il s\'écrit -eau. Au pluriel : des panneaux.'),
    O('u9-spo-205', 2, T, 'Le tir de l\'attaquant frôle le', 'pot…', 'poteau', 'du but.', 'Un poteau est un nom masculin terminé par le son « o » : comme un bateau, il prend -eau à la fin.'),
    O('u9-spo-206', 2, T, 'L\'arbitre inscrit les points au', 'tabl…', 'tableau', 'des scores.', 'Le mot « tableau » est masculin et finit par le son « o » : on écrit -eau, comme un drapeau.'),
    O('u9-spo-207', 2, T, 'En natation, Paul monte d\'un', 'niv…', 'niveau', 'cette année.', 'Un niveau, c\'est un nom masculin qui finit par le son « o » : il s\'écrit -eau. Au pluriel : des niveaux.'),
    O('u9-spo-208', 2, T, 'Mon sac de judo pèse trois', 'kil…s', 'kilos', '.', '« Kilo » finit par un simple o, comme vélo. Au pluriel, on ajoute juste un s : trois kilos.'),
    O('u9-spo-209', 2, T, 'L\'entraîneur nous montre une', 'vidé…', 'vidéo', 'du match.', 'Le mot « vidéo » est féminin : comme presque tous les noms féminins, il ne finit pas par -eau. Il s\'écrit avec un simple o, comme radio.'),
    O('u9-spo-210', 2, T, 'Le pilote saute une bosse avec sa', 'm…to', 'moto', 'de cross.', 'Les deux o de « moto » s\'écrivent simplement o. C\'est un mot à mémoriser : m-o-t-o, comme « vélo » et « radio ».'),

    // Palier 3 : saisie, mots plus longs, la famille est à chercher
    O('u9-spo-301', 3, T, 'Au saut en', 'h…teur', 'hauteur', ', Zoé passe la barre sans la toucher.', 'Pense à « haut » et à « haute » : le son « o » s\'y écrit au. « Hauteur » garde les mêmes lettres.'),
    O('u9-spo-302', 3, T, 'À la pétanque, Mamie tire un', 'carr…', 'carreau', 'parfait : sa boule prend la place de celle de l\'adversaire.', 'Un carreau est un nom masculin qui finit par le son « o » : il prend -eau, comme un bateau. Au pluriel : des carreaux.'),
    O('u9-spo-303', 3, T, 'Clara lance son', 'javel…t', 'javelot', 'très loin dans la pelouse.', 'Le son « o » s\'écrit ici avec un simple o, suivi d\'un t muet. C\'est un mot à mémoriser, comme un robot.'),
    O('u9-spo-304', 3, T, 'Chaque joueur reçoit un', 'maill…t', 'maillot', 'neuf avec son numéro.', 'On écrit o suivi d\'un t muet, comme dans « javelot ». Pas de -eau : ce n\'est pas la fin du mot.'),
    O('u9-spo-305', 3, T, 'Le joueur a commis une', 'f…te', 'faute', ', alors l\'arbitre siffle.', 'Au milieu du mot, le son « o » s\'écrit au, comme dans « fautif ». On ne met presque jamais -eau au milieu d\'un mot.'),
    O('u9-spo-306', 3, T, 'Au club de', 's…vetage', 'sauvetage', ', on apprend à aider un nageur.', 'Pense au verbe « sauver » : il s\'écrit avec au. Le mot « sauvetage » garde donc au au début.'),
    O('u9-spo-307', 3, T, 'Après le marathon, les coureurs ont droit à un jour de', 'rep…s', 'repos', '.', 'Pense au verbe « se reposer » : on y entend le s. Le son « o » s\'écrit avec un simple o.'),
    O('u9-spo-308', 3, T, 'Pendant le concours, la cavalière passe au', 'tr…t', 'trot', 'devant les juges.', 'Pense au verbe « trotter » : on y retrouve le o et le t. Le mot « trot » finit donc par un t muet.'),
    O('u9-spo-309', 3, T, 'Avant l\'épreuve, chaque athlète consacre vingt minutes à l\'', 'éch…ffement', 'échauffement', 'de ses muscles.', 'Cherche la famille : « chaud », « chauffer ». Le son « o » s\'y écrit au, et « échauffement » garde les mêmes lettres.'),
    O('u9-spo-310', 3, T, 'Avant le départ de la régate, la skippeuse consulte la', 'mét…', 'météo', 'pour connaître la force du vent.', '« Météo » est le début du mot « météorologie » : il finit par un simple o, comme la radio. C\'est un mot à mémoriser.'),

    // Palier 4 : saisie, avec des pièges (noms féminins, pluriels en -x)
    O('u9-spo-401', 4, T, 'Au soleil, la skieuse protège sa', 'p…', 'peau', 'avec de la crème.', 'Piège : « la peau » est féminin, et pourtant il finit par -eau. C\'est une des deux exceptions avec « l\'eau ».'),
    O('u9-spo-402', 4, T, 'En', '…tomne', 'automne', ', le club de foot reprend les matchs.', 'Le son « o » du début s\'écrit au, comme dans « automnal ». C\'est un mot à mémoriser, avec son m muet.'),
    O('u9-spo-403', 4, T, 'Le gymnaste se tient immobile aux', 'ann…x', 'anneaux', '.', 'Un anneau finit par -eau, et les mots en -eau font leur pluriel en x : des anneaux, comme des bateaux.'),
    O('u9-spo-404', 4, T, 'Les', 'chev…x', 'chevaux', 'sautent les barrières du parcours.', 'Piège : un cheval, des chevaux. Au pluriel, la fin -al devient -aux : le son « o » s\'écrit au, puis un x.'),
    O('u9-spo-405', 4, T, 'Avant l\'étape, le mécanicien colle un', 'boy…', 'boyau', 'neuf sur la roue de la coureuse.', 'Piège : « un boyau » est masculin, et pourtant il finit par -au, sans e, comme un tuyau ou un noyau. Au pluriel : des boyaux.'),
    O('u9-spo-406', 4, T, 'Le judoka serre la ceinture de son', 'kimon…', 'kimono', 'blanc.', 'Les deux sons « o » de « kimono » s\'écrivent avec un simple o. C\'est un mot japonais à mémoriser.'),
    O('u9-spo-407', 4, T, 'Quand il pleut, le cours de badminton a lieu sous le', 'pré…', 'préau', 'de l\'école.', 'Piège : « un préau » est masculin, mais il finit par -au, sans e. C\'est un mot à mémoriser, comme un boyau.'),
    O('u9-spo-408', 4, T, 'Sur le podium, les trois gagnantes prennent la', 'p…se', 'pose', 'pour la photo.', 'Piège : « la pause » sert à s\'arrêter. Ici, on prend une position, comme dans « poser » : on écrit o.'),
    O('u9-spo-409', 4, T, 'Dans un dernier', 'surs…t', 'sursaut', ', le coureur passe la ligne en tête.', 'On y lit le mot « saut », avec au et un t muet. Pense à « sauter » : la famille garde les mêmes lettres.'),
    O('u9-spo-410', 4, T, 'Dans le gymnase vide, les encouragements des joueuses résonnent comme un long', 'éch…', 'écho', '.', 'Piège : « un écho » est masculin, mais il ne finit pas par -eau. C\'est un mot venu du grec, écrit avec ch et un simple o.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, « un » donne la fin courte, « une » la fin longue
    L('u10-spo-101', 1, T, 'Les cyclistes roulent sous un beau', 'sol…', 'soleil', 'd\'été.', 'On dit « un soleil » : avec « un », la fin est courte, -eil, sans e à la fin.', ['soleille', 'solei', 'soleile']),
    L('u10-spo-102', 1, T, 'Le coureur boit une', 'bout…', 'bouteille', 'd\'eau fraîche.', 'On dit « une bouteille » : avec « une », la fin est longue, -eille, comme une abeille.', ['bouteil', 'bouteile', 'bouteye']),
    L('u10-spo-103', 1, T, 'La danseuse se tient sur le bout d\'un', 'ort…', 'orteil', '.', 'On dit « un orteil » : avec « un », la fin est courte, -eil, comme un réveil.', ['orteille', 'orteile', 'ortei']),
    L('u10-spo-104', 1, T, 'Ce maillot de basket est à ma', 'ta…', 'taille', '.', 'On dit « une taille » : avec « une », la fin est longue, -aille, comme une paille.', ['tail', 'taile', 'taye']),
    L('u10-spo-105', 1, T, 'L\'entraîneuse me donne un bon', 'cons…', 'conseil', 'pour mieux plonger.', 'On dit « un conseil » : avec « un », c\'est la fin courte -eil. « Conseille » est une forme du verbe.', ['conseille', 'conseile', 'consei']),
    L('u10-spo-106', 1, T, 'Mon bonnet de ski couvre bien chaque', 'or…', 'oreille', '.', 'On dit « une oreille » : avec « une », la fin est longue, -eille, comme une abeille.', ['oreil', 'oreile', 'oreye']),
    L('u10-spo-107', 1, T, 'Au basket en', 'faut…', 'fauteuil', ', Noé marque un panier superbe.', 'On dit « un fauteuil » : avec « un », la fin est courte, -euil, sans e à la fin.', ['fauteuille', 'fauteuile', 'fauteui']),
    L('u10-spo-108', 1, T, 'L\'arbitre écrit les noms sur la', 'feu…', 'feuille', 'de match.', 'On dit « une feuille » : avec « une », la fin est longue, -euille, avec un e à la fin.', ['feuil', 'feuile', 'feuye']),
    L('u10-spo-109', 1, T, 'Ta victoire est le fruit d\'un long', 'trav…', 'travail', '.', 'On dit « un travail » : avec « un », la fin est courte, -ail. « Travaille » est une forme du verbe.', ['travaille', 'travaile', 'travai']),
    L('u10-spo-110', 1, T, 'La gymnaste soigne chaque', 'dét…', 'détail', 'de son mouvement.', 'On dit « un détail » : avec « un », la fin est courte, -ail, comme un travail.', ['détaille', 'détaile', 'détai']),

    // Palier 2 : saisie, le petit mot devant le nom donne la fin
    L('u10-spo-201', 2, T, 'Le jour du tournoi, mon', 'rév…', 'réveil', 'sonne très tôt.', 'On dit « un réveil » : avec « un », la fin est courte, -eil, sans e. C\'est l\'exemple de la carte.'),
    L('u10-spo-202', 2, T, 'Un bon', 'somm…', 'sommeil', 'aide les sportifs à récupérer.', 'On dit « un sommeil » : avec « un », la fin est courte, -eil, comme un soleil.'),
    L('u10-spo-203', 2, T, 'Au gymnase, chaque', 'appar…', 'appareil', 'a son tapis : barres, poutre et sol.', 'On dit « un appareil » : avec « un », la fin est courte, -eil, sans e à la fin.'),
    L('u10-spo-204', 2, T, 'La', 'v…', 'veille', 'de la course, Tom prépare son sac.', 'On dit « la veille » : c\'est un nom féminin, donc la fin est longue, -eille, avec un e.'),
    L('u10-spo-205', 2, T, 'Les supporters entrent par le grand', 'port…', 'portail', 'du stade.', 'On dit « un portail » : avec « un », la fin est courte, -ail, comme un travail.'),
    L('u10-spo-206', 2, T, 'La grimpeuse glisse sa main dans une', 'fa…', 'faille', 'de la roche.', 'On dit « une faille » : avec « une », la fin est longue, -aille, comme une paille.'),
    L('u10-spo-207', 2, T, 'En plongée, Maya admire un', 'cor…', 'corail', 'rose et orange.', 'On dit « un corail » : avec « un », la fin est courte, -ail, sans e à la fin.'),
    L('u10-spo-208', 2, T, 'Le saut de la patineuse est une vraie', 'merv…', 'merveille', '.', 'On dit « une merveille » : avec « une », la fin est longue, -eille, comme une abeille.'),
    L('u10-spo-209', 2, T, 'Sur le voilier, Lou tient le', 'gouvern…', 'gouvernail', 'avec calme.', 'On dit « un gouvernail » : avec « un », la fin est courte, -ail, comme un portail.'),
    L('u10-spo-210', 2, T, 'Le ballon finit au fond des', 'ma…s', 'mailles', 'du filet.', 'On dit « une maille » : avec « une », la fin est longue, -aille. Au pluriel, on ajoute un s.'),

    // Palier 3 : saisie, les verbes prennent toujours la fin longue
    L('u10-spo-301', 3, T, 'Le maître-nageur', 'surv…', 'surveille', 'les enfants dans le bassin.', 'C\'est le verbe « surveiller » : pour les verbes, c\'est toujours la forme longue, il surveille.'),
    L('u10-spo-302', 3, T, 'Notre gardienne se', 'débrou…', 'débrouille', 'très bien sous la pluie.', 'C\'est le verbe « se débrouiller » : un verbe prend toujours la fin longue, elle se débrouille.'),
    L('u10-spo-303', 3, T, 'Arthur', 'fou…', 'fouille', 'son sac pour trouver ses lunettes de natation.', 'C\'est le verbe « fouiller » : pour un verbe, la fin est toujours longue, il fouille, comme dans la carte.'),
    L('u10-spo-304', 3, T, 'Avant de plonger, le nageur se', 'mou…', 'mouille', 'la nuque.', 'C\'est le verbe « mouiller » : un verbe prend toujours la fin longue, -ouille, il se mouille.'),
    L('u10-spo-305', 3, T, 'Le patineur', 'émerv…', 'émerveille', 'le public avec sa figure.', 'C\'est le verbe « émerveiller », de la famille de « merveille » : un verbe prend la fin longue.'),
    L('u10-spo-306', 3, T, 'Chaque matin du stage, l\'entraîneur', 'rév…', 'réveille', 'les joueurs à sept heures.', 'Ici, ce n\'est pas le nom « un réveil », mais le verbe « réveiller » : un verbe prend toujours la fin longue, il réveille.'),
    L('u10-spo-307', 3, T, 'Chaque soir, les pisteurs', 'patrou…', 'patrouillent', 'sur les pistes pour vérifier que personne n\'est resté en haut.', 'C\'est le verbe « patrouiller » : un verbe prend toujours la fin longue, puis -ent au pluriel : ils patrouillent.'),
    L('u10-spo-308', 3, T, 'Avant le match, les joueurs mangent des', 'nou…s', 'nouilles', '.', 'On dit « une nouille » : avec « une », la fin est longue, -ouille. Au pluriel, on ajoute un s.'),
    L('u10-spo-309', 3, T, 'Pendant la course d\'orientation, Léa saute par-dessus les', 'brouss…s', 'broussailles', '.', 'On dit « une broussaille » : avec « une », la fin est longue, -aille. Au pluriel, on ajoute un s.'),
    L('u10-spo-310', 3, T, 'Ce stage propose un large', 'évent…', 'éventail', 'de sports d\'hiver.', 'On dit « un éventail » : avec « un », la fin est courte, -ail, sans e à la fin.'),

    // Palier 4 : saisie, avec les pièges de la carte (-ueil, noms masculins à fin longue)
    L('u10-spo-401', 4, T, 'L\'', 'acc…', 'accueil', 'du club ouvre à neuf heures.', 'Piège : après un c, on écrit -ueil et non -euil, pour garder le son « k ». C\'est « un accueil ».'),
    L('u10-spo-402', 4, T, 'Notre équipe', 'acc…', 'accueille', 'les joueurs de la ville voisine.', 'Double piège : -ueil après le c, et la fin longue, car c\'est le verbe « accueillir » : elle accueille.'),
    L('u10-spo-403', 4, T, 'Pour payer la piscine, Papa sort son', 'portef…', 'portefeuille', '.', 'Piège : on dit « un portefeuille », mais il garde la fin longue -euille, car il contient le mot « feuille ».'),
    L('u10-spo-404', 4, T, 'Pour fêter la victoire, chacun déguste un', 'millef…', 'millefeuille', '.', 'Piège : « un millefeuille » est masculin, mais il garde la fin longue, car il est fait de « feuilles ».', { variants: ['mille-feuille'] }),
    L('u10-spo-405', 4, T, 'Le', 'vi…', 'vieil', 'entraîneur du club fête trente ans de passion pour le rugby.', 'Piège : devant un nom masculin qui commence par une voyelle, « vieux » devient « vieil », avec la fin courte. Au féminin, on écrit vieille.'),
    L('u10-spo-406', 4, T, 'Pendant le footing en forêt, un', 'écur…', 'écureuil', 'traverse le chemin.', 'On dit « un écureuil » : avec « un », la fin est courte, -euil, sans e. Le c n\'est pas juste devant.'),
    L('u10-spo-407', 4, T, 'Voici un conseil de championne : je te', 'cons…', 'conseille', 'de bien dormir la veille du match.', 'Piège : le nom « un conseil » a la fin courte, mais ici c\'est le verbe « conseiller » : je te conseille, avec la fin longue.'),
    L('u10-spo-408', 4, T, 'Je n\'ai jamais vu une course', 'par…', 'pareille', '!', 'Le mot va avec « une course », au féminin : la fin est longue, -eille. Au masculin, on dirait pareil.'),
    L('u10-spo-409', 4, T, 'Après la randonnée, Rose', 'cu…', 'cueille', 'des myrtilles.', 'Double piège : -ueil après le c, et la fin longue du verbe « cueillir » : elle cueille.'),
    L('u10-spo-410', 4, T, 'Pour ses dix ans, Léo reçoit un', 'rec…', 'recueil', 'de photos de tous ses matchs de handball.', 'Piège : après un c, on écrit -ueil et non -euil, comme dans « accueil ». C\'est « un recueil », donc la fin courte.')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les mots invariables de la carte
    I('u11-spo-101', 1, T, 'Ce gardien de but arrête', 'toujour…', 'toujours', 'les penaltys.', '« Toujours » ne change jamais et finit par un s, comme dans la liste de la carte : toujours, depuis, jamais.', ['toujour', 'toujourt', 'toujourd']),
    I('u11-spo-102', 1, T, 'Les nageurs s\'entraînent', 'beaucou…', 'beaucoup', 'avant les championnats.', '« Beaucoup » finit par un p muet, comme « trop ». C\'est un mot invariable à retenir par cœur.', ['beaucou', 'beaucous', 'beaucout']),
    I('u11-spo-103', 1, T, 'Au tir à l\'arc, Robin des Bois ne rate', 'jama…', 'jamais', 'sa cible.', '« Jamais » finit par -ais, avec un s à la fin, comme « mais ». Il ne change jamais.', ['jamai', 'jamait', 'jamaix']),
    I('u11-spo-104', 1, T, 'Hans Brinker patine', 'longtem…', 'longtemps', 'sans s\'arrêter.', '« Longtemps » contient le mot « temps », avec son p et son s muets : long + temps.', ['longtemp', 'longtems', 'longtemt']),
    I('u11-spo-105', 1, T, 'Je cherche mon ami', 'parm…', 'parmi', 'les coureurs.', 'Piège de la carte : « parmi » n\'a jamais de s, ni de t, ni de e. Il finit par un simple i.', ['parmis', 'parmit', 'parmie']),
    I('u11-spo-106', 1, T, 'Léa fait du judo', 'depui…', 'depuis', 'trois ans.', '« Depuis » finit par un s, comme « puis ». C\'est un mot invariable à apprendre par cœur.', ['depui', 'depuit', 'depuie']),
    I('u11-spo-107', 1, T, 'Nous allons', 'souv…', 'souvent', 'à la patinoire le samedi.', '« Souvent » finit par -ent et un t muet, comme dans la liste de la carte : souvent, pendant.', ['souvant', 'souvan', 'souvens']),
    I('u11-spo-108', 1, T, 'Le public chante', 'pend…', 'pendant', 'tout le match.', '« Pendant » finit par -ant avec un t muet. « Pendent » vient du verbe pendre : ce n\'est pas le même mot.', ['pendent', 'pendan', 'pendans']),
    I('u11-spo-109', 1, T, 'L\'échauffement est fini :', 'mainten…', 'maintenant', ', le match commence.', '« Maintenant » finit par -ant et un t muet, comme « pendant ». C\'est un mot à connaître par cœur.', ['maintenent', 'maintenan', 'maintenans']),
    I('u11-spo-110', 1, T, 'Ce sac de ski est', 'tro…', 'trop', 'lourd pour moi.', '« Trop » finit par un p muet, comme « beaucoup ». « Trot » est l\'allure du cheval.', ['trot', 'tros', 'tro']),

    // Palier 2 : saisie, des mots invariables courants
    I('u11-spo-201', 2, T, 'D\'abord, les joueurs s\'échauffent,', 'ensu…', 'ensuite', 'ils font un petit match.', '« Ensuite » finit par -uite avec un e, comme « la suite ». Il ne change jamais.'),
    I('u11-spo-202', 2, T, 'Nous avons un tournoi de basket', 'dem…', 'demain', 'matin.', '« Demain » finit par -ain, comme « main ». C\'est un mot invariable de la carte.'),
    I('u11-spo-203', 2, T, 'J\'ai nagé deux kilomètres', 'h…', 'hier', 'soir.', '« Hier » commence par un h muet qu\'on n\'entend pas. C\'est un mot de la carte à retenir.'),
    I('u11-spo-204', 2, T, 'Les cyclistes roulent', 'malg…', 'malgré', 'la pluie.', '« Malgré » finit par un é, sans s ni t. C\'est un mot de la carte qui ne change jamais.'),
    I('u11-spo-205', 2, T, 'Ma sœur fait du ski, et moi', 'auss…', 'aussi', '.', '« Aussi » s\'écrit au, puis deux s, et finit par un simple i, sans s à la fin.'),
    I('u11-spo-206', 2, T, 'Bois', 'ass…', 'assez', 'd\'eau pendant la course !', '« Assez » finit par -ez, comme « chez ». C\'est un mot invariable à retenir par cœur.'),
    I('u11-spo-207', 2, T, 'Le coureur a', 'enc…', 'encore', 'des forces pour le dernier tour.', '« Encore » finit par un e muet, qu\'on n\'entend pas. C\'est un mot invariable : il ne change jamais.'),
    I('u11-spo-208', 2, T, 'Après trois essais, la grimpeuse atteint', 'enf…', 'enfin', 'le sommet.', '« Enfin » s\'écrit en + fin, comme « la fin ». Il finit par -in et ne change jamais.'),
    I('u11-spo-209', 2, T, 'Le sprinteur court très', 'vi…', 'vite', 'sur la piste.', '« Vite » finit par -te, avec un e. C\'est un mot invariable : il ne prend jamais de s.'),
    I('u11-spo-210', 2, T, 'Le ballon est', 'pres…', 'presque', 'entré dans le but.', '« Presque » finit par -que, comme « lorsque ». Il ne change jamais.'),

    // Palier 3 : saisie, des mots invariables plus longs
    I('u11-spo-301', 3, T, 'Les jeux Olympiques se déroulaient', 'autref…', 'autrefois', 'en Grèce.', '« Autrefois » s\'écrit autre + fois, en un seul mot, avec un s à la fin qui ne s\'entend pas.'),
    I('u11-spo-302', 3, T, 'Je joue', 'quelquef…', 'quelquefois', 'au tennis avec mon grand-père.', '« Quelquefois » s\'écrit quelque + fois, en un seul mot, avec un s à la fin.'),
    I('u11-spo-303', 3, T, 'Le gardien joue', 'parf…', 'parfois', 'en attaque.', '« Parfois » s\'écrit par + fois, en un seul mot, avec un s muet à la fin, comme « autrefois ».'),
    I('u11-spo-304', 3, T, 'Mon ballon n\'est pas dans le sac : il doit être', 'aill…', 'ailleurs', '.', '« Ailleurs » finit par -eurs avec un s muet, comme « toujours ». Il ne change jamais.'),
    I('u11-spo-305', 3, T, 'Les supporters crient', 'part…', 'partout', 'dans le stade.', '« Partout » s\'écrit par + tout, en un seul mot, avec un t muet à la fin.'),
    I('u11-spo-306', 3, T, 'Quand il fait beau, on s\'entraîne', 'deho…', 'dehors', '.', '« Dehors » finit par un s muet, comme « alors ». C\'est un mot invariable à retenir.'),
    I('u11-spo-307', 3, T, 'Les joueurs de l\'équipe chantent', 'ensem…', 'ensemble', 'sur le terrain.', '« Ensemble » prend un m devant le b et finit par un e. Il ne change jamais.'),
    I('u11-spo-308', 3, T, 'La course dure', 'envi…', 'environ', 'une heure.', '« Environ » finit par -on, sans s ni t. C\'est un mot invariable à retenir par cœur.'),
    I('u11-spo-309', 3, T, 'Il pleuvait, et', 'pourt…', 'pourtant', 'le match a été superbe.', '« Pourtant » s\'écrit pour + tant, avec un t muet à la fin, comme « pendant ».'),
    I('u11-spo-310', 3, T, 'Pour progresser, Lucas s\'entraîne', 'davant…', 'davantage', 'cette année.', '« Davantage » s\'écrit en un seul mot et finit par un e. Il ne change jamais.'),

    // Palier 4 : saisie, avec des pièges (lettre finale muette ou inattendue)
    I('u11-spo-401', 4, T, 'L\'équipe perdait,', 'cepend…', 'cependant', 'elle a gagné à la fin.', '« Cependant » finit par -ant avec un t muet, comme « pendant », qu\'on lit à l\'intérieur.'),
    I('u11-spo-402', 4, T, 'Cette nageuse est', 'tellem…', 'tellement', 'rapide !', '« Tellement » s\'écrit avec deux l et finit par -ment, avec un t muet. Il ne change jamais.'),
    I('u11-spo-403', 4, T, 'Mon frère aime', 'aut…', 'autant', 'le football que le basket.', '« Autant » s\'écrit au, puis -tant avec un t muet. Piège : ce n\'est pas « au temps ».'),
    I('u11-spo-404', 4, T, 'Le car part dans dix minutes : les skieurs seront', 'bient…', 'bientôt', 'sur les pistes.', 'Piège : « bientôt » (dans peu de temps) s\'écrit en un seul mot, avec un ô et un t muet. En deux mots, « bien tôt » veut dire « très tôt ».'),
    I('u11-spo-405', 4, T, 'Ce soir, je préfère nager', 'plut…', 'plutôt', 'que courir.', '« Plutôt » s\'écrit plus + tôt, en un seul mot, avec un ô. Il ne prend pas de s.'),
    I('u11-spo-406', 4, T, 'Tu as', 'dé…', 'déjà', 'fini ton échauffement ?', 'Piège : « déjà » prend deux accents, un é au début et un à à la fin. Il ne change jamais.'),
    I('u11-spo-407', 4, T, 'Le club ouvre', 'désorm…', 'désormais', 'le dimanche matin.', '« Désormais » finit par -ais, avec un s muet, comme « jamais ». On lit d\'ailleurs « mais » à la fin du mot.'),
    I('u11-spo-408', 4, T, 'Malik prête', 'volonti…', 'volontiers', 'son vélo à ses amis.', 'Piège : « volontiers » finit par un s, même s\'il n\'y a qu\'un vélo. C\'est un mot qui ne change jamais.'),
    I('u11-spo-409', 4, T, 'Nous avons visité le stade', 'aupar…', 'auparavant', '.', '« Auparavant » s\'écrit au + par + avant, en un seul mot, avec un t muet à la fin.'),
    I('u11-spo-410', 4, T, 'Dans le peloton, Lina roule tout', 'pr…s', 'près', 'de son équipière.', 'Piège : « près » s\'écrit avec è et un s muet. Ne le confonds pas avec « prêt » (prête) ni avec les prés.')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte différente par phrase
    M12('u12-spo-101', 1, T, 'Dans la dernière ligne droite, la coureuse lance son', 'sprin…', 'sprint', 'final.', 'Pense au verbe « sprinter » : on y entend le t. Le mot « sprint » garde donc un t muet à la fin.', ['sprin', 'sprind', 'sprins']),
    D12('u12-spo-102', 1, T, 'Au coup d\'envoi, l\'attaquant touche le', 'ba…on', 'ballon', 'en premier.', 'On écrit deux l, comme dans « balle », un mot de la même famille. Les deux l ne changent pas le son.', ['balon', 'bayon', 'balhon']),
    A12('u12-spo-103', 1, T, 'Le sauteur en longueur prend son', '…lan', 'élan', 'avant de s\'envoler.', 'Coupe en syllabes : é-lan. Le e finit la syllabe et se prononce « é » : il prend un accent aigu.', ['èlan', 'êlan', 'elan']),
    B12('u12-spo-104', 1, T, 'Le footballeur plie la', 'ja…be', 'jambe', 'avant de tirer au but.', 'Devant la lettre b, on écrit m et non n : une jambe, comme une pompe. C\'est la règle de la carte.', ['janbe', 'janmbe', 'jammbe']),
    S12('u12-spo-105', 1, T, 'Dans la descente, Nina réussit à', 'dépa…er', 'dépasser', 'trois concurrentes.', 'Entre deux voyelles, on entend « s » : il faut deux s. Avec un seul s, on lirait « dépazer ».', ['dépaser', 'dépacer', 'dépaçer']),
    G12('u12-spo-106', 1, T, 'Le gardien de but enfile un', '…ant', 'gant', 'à chaque main.', 'Devant la lettre a, le g est dur tout seul : pas besoin de u. On écrit « gant », comme un gâteau.', ['guant', 'jant', 'ghant']),
    V12('u12-spo-107', 1, T, 'Au', 'biat…lon', 'biathlon', ', les skieurs visent aussi des cibles.', '« Biathlon » vient du grec, comme triathlon : le son « t » s\'écrit th. Pense aussi à « athlète ».', ['biatlon', 'biatlhon', 'biattlon']),
    N12('u12-spo-108', 1, T, 'Au centre d\'', 'équita…', 'équitation', ', Emma brosse son poney.', 'La fin la plus fréquente est -tion, et le t s\'y prononce « s » : comme la natation, on écrit équitation.', ['équitasion', 'équitassion', 'équitacion']),
    O12('u12-spo-109', 1, T, 'Pour skier, Théo porte un', 'fus…', 'fuseau', 'bleu bien chaud.', 'Un fuseau est un nom masculin qui finit par le son « o » : il prend -eau, comme un bateau.', ['fuso', 'fusau', 'fusot']),
    I12('u12-spo-110', 1, T, 'Le match de basket finit', 'tar…', 'tard', ', vers dix heures du soir.', 'Pense au verbe « tarder » : on y entend le d. Le mot invariable « tard » finit donc par un d.', ['tart', 'tars', 'tare']),

    // Palier 2 : saisie, cartes mélangées
    M12('u12-spo-201', 2, T, 'D\'un seul', 'bon…', 'bond', ', d\'Artagnan saute en selle.', 'Pense au verbe « bondir » : on y entend le d. Le mot « bond » finit donc par un d muet.'),
    D12('u12-spo-202', 2, T, 'Les coureurs franchissent la ligne d\'', 'a…ivée', 'arrivée', 'en souriant.', 'On écrit deux r, comme dans le verbe « arriver ». Toute la famille garde ce double r.'),
    A12('u12-spo-203', 2, T, 'L\'arbitre explique une', 'r…gle', 'règle', 'du rugby aux enfants.', 'Coupe en syllabes : rè-gle. Devant une syllabe avec un e muet, le e prend un accent grave.'),
    B12('u12-spo-204', 2, T, 'Mon cousin est', 'me…bre', 'membre', 'du club de natation.', 'Devant la lettre b, on écrit m et non n : un membre, comme une jambe. C\'est la règle de la carte.'),
    S12('u12-spo-205', 2, T, 'Le lanceur met toute sa', 'for…e', 'force', 'dans son bras.', 'Le c fait « s » devant e : on écrit « force », comme dans « forcer ». Toute la famille garde ce c.'),
    G12('u12-spo-206', 2, T, 'Le cours de judo a lieu au', '…ymnase', 'gymnase', 'de l\'école.', 'Devant y, le g devient doux comme un j : on écrit « gymnase », comme gymnastique, et pas avec un j.'),
    V12('u12-spo-207', 2, T, 'Au', '…andball', 'handball', ', on lance le ballon avec la main.', 'Le h du début ne s\'entend pas, mais il est bien là : le mot vient de l\'anglais « hand », la main.'),
    O12('u12-spo-208', 2, T, 'Le patineur présente un', 'sol…', 'solo', 'devant les juges.', '« Solo » finit par un simple o, comme vélo ou judo. C\'est un mot venu de l\'italien, comme bravo.'),
    L12('u12-spo-209', 2, T, 'Au snowpark, le skieur glisse sur un', 'ra…', 'rail', 'en métal.', 'On dit « un rail » : avec « un », la fin est courte, -ail, sans e à la fin, comme un travail.'),
    I12('u12-spo-210', 2, T, 'La lanceuse envoie le poids très', 'lo…', 'loin', '.', '« Loin » finit par -oin, comme « coin », sans s ni t. C\'est un mot invariable à retenir.'),

    // Palier 3 : saisie, phrases plus longues
    M12('u12-spo-301', 3, T, 'Dès le', 'débu…', 'début', 'du match, notre équipe se lance à l\'attaque.', 'Pense au verbe « débuter » : on y entend le t. Le mot « début » finit donc par un t muet.'),
    D12('u12-spo-302', 3, T, 'L\'', 'a…aque', 'attaque', 'rapide de notre équipe surprend les adversaires.', 'On écrit deux t, comme dans le verbe « attaquer » et dans le nom « attaquant ».'),
    A12('u12-spo-303', 3, T, 'Le nageur saute du plongeoir de trois', 'm…tres', 'mètres', '.', 'Coupe en syllabes : mè-tre. Devant la syllabe « tre », qui a un e muet, on met un accent grave.'),
    B12('u12-spo-304', 3, T, 'La nageuse améliore son', 'te…ps', 'temps', 'de deux secondes.', 'Devant la lettre p, on écrit m et non n : le temps, comme une pompe. Le p et le s restent muets.'),
    S12('u12-spo-305', 3, T, 'Le patinage artistique ressemble à une', 'dan…e', 'danse', 'sur la glace.', 'Après une consonne comme n, un seul s suffit pour faire « s » : une danse. C\'est la règle de la carte.'),
    G12('u12-spo-306', 3, T, 'Le gardien doit', 'déga…er', 'dégager', 'le ballon très vite.', 'Devant e, le g est doux comme un j : on écrit « dégager », sans u, comme le verbe nager.'),
    V12('u12-spo-307', 3, T, 'Notre entraîneuse invente un nouveau', 's…stème', 'système', 'de jeu.', 'Le son « i » s\'écrit ici y, une lettre venue du grec. Pense à « systématique » : le y reste.'),
    N12('u12-spo-308', 3, T, 'Toute l\'équipe fête sa', 'qualifica…', 'qualification', 'pour la finale.', 'La fin la plus fréquente est -tion, avec un t qui se prononce « s », comme la récréation.'),
    L12('u12-spo-309', 3, T, 'Au refuge, les alpinistes', 'somm…', 'sommeillent', 'quelques heures avant l\'ascension du sommet.', 'Ce n\'est pas le nom « un sommeil », mais le verbe « sommeiller » : un verbe prend la fin longue, puis -ent au pluriel.'),
    I12('u12-spo-310', 3, T, 'Juste', 'apr…', 'après', 'la course, les athlètes s\'étirent.', '« Après » finit par -ès, avec un accent grave et un s muet. C\'est un mot qui ne change jamais.'),

    // Palier 4 : saisie, avec des pièges de chaque carte
    M12('u12-spo-401', 4, T, 'Ce joueur de rugby est vraiment', 'costau…', 'costaud', '.', 'Piège : au féminin, on dit « costaude », avec un d. Le mot finit donc par un d muet, et non par un t.'),
    M12('u12-spo-402', 4, T, 'Après sa victoire, la boxeuse lève le', 'poin…', 'poing', 'vers le public.', 'Piège : ce n\'est pas « le point » du score. Pense à « poignet » et à « poignée » : le poing finit par un g muet.'),
    D12('u12-spo-403', 4, T, 'Tout le stade se lève pour', 'a…laudir', 'applaudir', 'les joueuses.', 'Au début du mot, ap- double souvent le p : apporter, applaudir. Attention, apercevoir n\'en a qu\'un.'),
    D12('u12-spo-404', 4, T, 'Du haut de la piste, la skieuse', 'a…erçoit', 'aperçoit', 'enfin la ligne d\'arrivée.', 'Piège : malgré son début en ap-, comme apporter, « apercevoir » ne prend qu\'un seul p. C\'est une exception à retenir.'),
    A12('u12-spo-405', 4, T, 'Avant la randonnée, mets de la', 'cr…me', 'crème', 'solaire sur ton nez.', 'Piège : on écrit è et non ê. Coupe en syllabes : crè-me ; devant le e muet, c\'est un accent grave.'),
    S12('u12-spo-406', 4, T, 'Dans la montée, le cycliste doit', 'pou…er', 'pousser', 'fort sur les pédales.', 'Piège : avec un seul s, on lirait « pouzer ». Entre deux voyelles, il faut deux s pour entendre « s ».'),
    V12('u12-spo-407', 4, T, 'Les joueurs entrent dans ce stade', 'm…ique', 'mythique', 'sous les applaudissements.', 'Pense à « mythe » et à « mythologie » : le y et le th se retrouvent dans toute la famille.'),
    N12('u12-spo-408', 4, T, 'Avant la finale, la joueuse reste calme malgré la', 'pre…', 'pression', '.', 'Piège : « pression » prend -ssion, comme « impression », un mot de la carte. Pense à « presser ».'),
    O12('u12-spo-409', 4, T, 'Après le match, le jardinier arrose la pelouse avec un long', 'tuy…', 'tuyau', '.', 'Piège : « un tuyau » est masculin, mais il finit par -au, sans e, comme un boyau. Au pluriel : des tuyaux.'),
    I12('u12-spo-410', 4, T, 'Les nageurs plongent,', 'pui…', 'puis', 'ils filent jusqu\'au mur.', 'Piège : « puis » finit par un s qu\'on n\'entend jamais, comme « depuis », qui le contient.')
  ]);
})();
