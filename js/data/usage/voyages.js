/** Thème voyages : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'voyages';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, le féminin ou un mot de la famille réveille la lettre muette
    M('u1-voy-101', 1, T, 'Avant de monter dans le train, je montre mon', 'bille…', 'billet', 'au contrôleur.', 'Pense à « billetterie », l\'endroit où l\'on achète les billets : on y entend le t. « Billet » a un t muet.', ['billed', 'billes', 'bille']),
    M('u1-voy-102', 1, T, 'Du dos du jars, Nils Holgersson survole un pays tout', 'pla…', 'plat', ', sans colline.', 'Au féminin, on dit « plate » : on y entend le t. Le mot « plat » finit donc par un t muet.', ['plas', 'plad', 'pla']),
    M('u1-voy-103', 1, T, 'Le paquebot de Phileas Fogg arrive au', 'por…', 'port', 'de Suez, en Égypte.', 'Pense à « portuaire », comme une ville portuaire : on y entend le t. « Port » finit donc par un t muet.', ['pors', 'pord', 'pore']),
    M('u1-voy-104', 1, T, 'À Londres, tout le monde parle', 'anglai…', 'anglais', 'dans la rue.', 'Au féminin, on dit « anglaise » : on entend le s, qui chante « z ». « Anglais » garde donc un s muet.', ['anglait', 'anglaix', 'anglai']),
    M('u1-voy-105', 1, T, 'À Paris, nous traversons la Seine sur un très vieux', 'pon…', 'pont', '.', 'Pense au « ponton », le petit pont de bois où l\'on attache les barques : on y entend le t.', ['pond', 'pons', 'pon']),
    M('u1-voy-106', 1, T, 'Le train est arrivé avec dix minutes de', 'retar…', 'retard', '.', 'Pense au verbe « retarder » : on y entend le d. Le mot « retard » finit donc par un d muet.', ['retart', 'retars', 'retar']),
    M('u1-voy-107', 1, T, 'Le musée du Louvre est', 'ouver…', 'ouvert', 'presque tous les jours.', 'Au féminin, on dit « ouverte » : on y entend le t. Le mot « ouvert » finit donc par un t muet.', ['ouvers', 'ouverd', 'ouver']),
    M('u1-voy-108', 1, T, 'Ce musée de Madrid est rempli d\'œuvres d\'', 'ar…', 'art', 'magnifiques.', 'Pense à « artiste » : on y entend le t. Le mot « art » finit donc par un t muet, même s\'il est tout petit.', ['ard', 'ars', 'are']),
    M('u1-voy-109', 1, T, 'Pour aller à la gare, continuez tout', 'droi…', 'droit', 'jusqu\'au feu.', 'Au féminin, on dit « droite » : le t s\'entend. Le mot « droit » garde donc un t muet à la fin.', ['droid', 'drois', 'droi']),
    M('u1-voy-110', 1, T, 'Les randonneurs grimpent jusqu\'en haut du', 'mon…', 'mont', 'couvert de sapins.', 'Pense à « montagne » et à « monter » : on y entend le t. Le mot « mont » finit donc par un t muet.', ['mond', 'mons', 'mon']),

    // Palier 2 : saisie, mots de la famille faciles à trouver
    M('u1-voy-201', 2, T, 'L\'avion est un moyen de', 'transpor…', 'transport', 'très rapide.', 'Pense au verbe « transporter » : on y entend le t. Le mot « transport » finit donc par un t muet.'),
    M('u1-voy-202', 2, T, 'Depuis Lisbonne, j\'envoie un', 'paque…', 'paquet', 'de souvenirs à ma cousine.', 'Pense au verbe « empaqueter » : on y entend le t. Le mot « paquet » finit donc par un t muet.'),
    M('u1-voy-203', 2, T, 'Ce petit train en bois est mon premier', 'acha…', 'achat', 'à Prague.', 'Pense au verbe « acheter » : on y entend le t. Le mot « achat » finit donc par un t muet.'),
    M('u1-voy-204', 2, T, 'Chaque', 'habitan…', 'habitant', 'du village nous salue avec le sourire.', 'Au féminin, on dit « habitante » : on y entend le t. Le mot « habitant » finit donc par un t muet.'),
    M('u1-voy-205', 2, T, 'Ce train de nuit offre beaucoup de', 'confor…', 'confort', 'aux voyageurs.', 'Pense à « confortable » : on y entend le t. Le mot « confort » finit donc par un t muet.'),
    M('u1-voy-206', 2, T, 'Notre', 'proje…', 'projet', 'pour l\'été est de visiter l\'Italie en train.', 'Pense au verbe « projeter » : on y entend le t. Le mot « projet » finit donc par un t muet.'),
    M('u1-voy-207', 2, T, 'À Bruxelles, nous buvons un', 'chocola…', 'chocolat', 'chaud délicieux.', 'Pense au « chocolatier », celui qui fabrique le chocolat : on y entend le t. « Chocolat » a un t muet.'),
    M('u1-voy-208', 2, T, 'Sur le quai de la gare, je m\'assois sur un', 'ban…', 'banc', 'en bois.', 'Pense à « banquette », un long siège : on y entend le son « k ». Le mot « banc » finit donc par un c muet.'),
    M('u1-voy-209', 2, T, 'Cet hiver, nous allons découvrir un', 'pay…', 'pays', 'lointain.', 'Pense à « paysage » ou à « paysan » : on y entend le s, qui chante « z ». « Pays » finit par un s muet.'),
    M('u1-voy-210', 2, T, 'Au marché de Marrakech, un', 'marchan…', 'marchand', 'vend des tapis colorés.', 'Au féminin, on dit « marchande » : on y entend le d. Le mot « marchand » finit donc par un d muet.'),

    // Palier 3 : saisie, familles moins connues
    M('u1-voy-301', 3, T, 'Au', 'guiche…', 'guichet', 'de la gare, nous achetons deux billets pour Lyon.', 'Pense au « guichetier », la personne qui vend les billets : on y entend le t. « Guichet » a un t muet.'),
    M('u1-voy-302', 3, T, 'Papa ferme notre valise avec un petit', 'cadena…', 'cadenas', 'doré.', 'Pense au verbe « cadenasser » : on y entend le s. Même au singulier, « cadenas » finit par un s muet.'),
    M('u1-voy-303', 3, T, 'Sous la tente, chacun gonfle son', 'matela…', 'matelas', 'pour dormir.', 'Pense à « matelassé », bien rembourré : on y entend le s. « Matelas » garde un s muet, même au singulier.'),
    M('u1-voy-304', 3, T, 'Sur le sentier, un vieux', 'tron…', 'tronc', 'couvert de mousse nous sert de siège.', 'Pense au « tronçon », un morceau coupé : on y entend le son « s ». Le mot « tronc » finit par un c muet.'),
    M('u1-voy-305', 3, T, 'À la montagne, nous achetons un', 'forfai…', 'forfait', 'pour les remontées mécaniques.', 'Pense à « forfaitaire », un prix fixé d\'avance : on y entend le t. « Forfait » finit donc par un t muet.'),
    M('u1-voy-306', 3, T, 'Grimper jusqu\'au sommet du volcan est un vrai', 'exploi…', 'exploit', 'pour nous.', 'Pense au verbe « exploiter » ou à « exploitation » : on y entend le t. « Exploit » a donc un t muet.'),
    M('u1-voy-307', 3, T, 'Mon plus grand', 'souhai…', 'souhait', 'est de voir les pyramides d\'Égypte.', 'Pense au verbe « souhaiter » : on y entend le t. Le mot « souhait » finit donc par un t muet.'),
    M('u1-voy-308', 3, T, 'Dans une ruelle de Rome, nous trouvons par', 'hasar…', 'hasard', 'une jolie fontaine.', 'Pense au verbe « se hasarder », s\'aventurer : on y entend le d. Le mot « hasard » finit par un d muet.'),
    M('u1-voy-309', 3, T, 'Notre chalet se trouve à l\'', 'écar…', 'écart', 'du village, au calme.', 'Pense au verbe « écarter » : on y entend le t. Le mot « écart » finit donc par un t muet.'),
    M('u1-voy-310', 3, T, 'Cette plage de sable blanc est un vrai', 'paradi…', 'paradis', 'pour les nageurs.', 'Pense à « paradisiaque », très beau : on y entend le s, qui chante « z ». « Paradis » a un s muet.'),

    // Palier 4 : pièges (famille trompeuse ou absente)
    M('u1-voy-401', 4, T, 'Le', 'pri…', 'prix', 'du billet est affiché sur l\'écran de la gare.', 'Piège ! Aucun mot de la famille ne t\'aide : « prix » finit par un x muet, comme « la paix ». À mémoriser.'),
    M('u1-voy-402', 4, T, 'Nous visitons la vieille ville à', 'pie…', 'pied', ', sans prendre le bus.', 'Piège ! « Piéton » n\'a pas de d, mais « pied » finit par un d muet. C\'est un mot à mémoriser.'),
    M('u1-voy-403', 4, T, 'Au café de la gare, je bois un', 'siro…', 'sirop', 'de menthe bien frais.', 'Piège ! « Siroter » a un t, mais « sirop » finit par un p muet. C\'est un mot à mémoriser.'),
    M('u1-voy-404', 4, T, 'Dans le wagon-restaurant, je commande un grand verre de', 'ju…', 'jus', 'd\'orange pressée.', 'Piège ! « Juteux » a un t, mais « jus » finit par un s muet. C\'est un mot à mémoriser.'),
    M('u1-voy-405', 4, T, 'Le', 'parcour…', 'parcours', 'de notre marche longe la rivière.', 'Piège ! « Parcourir » ne le montre pas, mais « parcours » finit par un s muet, même au singulier.'),
    M('u1-voy-406', 4, T, 'Notre logement se trouve sur un grand', 'boulevar…', 'boulevard', 'plein de cafés.', 'Piège ! Aucun mot de la famille ne t\'aide : « boulevard » finit par un d muet, comme « regard ».'),
    M('u1-voy-407', 4, T, 'À l\'aéroport, on vérifie le', 'poi…', 'poids', 'de chaque valise.', 'Piège ! « Poids » finit par deux lettres muettes, d et s, même au singulier. C\'est un mot à mémoriser.'),
    M('u1-voy-408', 4, T, 'Dans le bus de la ville, je reste', 'debou…', 'debout', 'près de la porte.', '« Debout » vient de « bout ». Pense au verbe « aboutir », arriver au bout : on y entend le t, muet dans « debout ».'),
    M('u1-voy-409', 4, T, 'Avant la marche, je fais un double', 'nœu…', 'nœud', 'à mes lacets.', 'Piège ! « Nouer » n\'a pas de d, mais « nœud » finit par un d muet. C\'est un mot à mémoriser.'),
    M('u1-voy-410', 4, T, 'Ce matin, un léger', 'brouillar…', 'brouillard', 'cache le sommet de la montagne.', 'Piège ! Aucun mot de la famille ne t\'aide : « brouillard » finit en -ard avec un d muet, comme « bavard ».')
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, of- et les finales -elle, -ette, -onne
    D('u2-voy-101', 1, T, 'Au sommet de la colline, une petite', 'chape…e', 'chapelle', 'domine le village.', 'Pour la fin -elle, on double le l : une chapelle, comme une belle cloche nouvelle.', ['chapèle', 'chapele', 'chapel']),
    D('u2-voy-102', 1, T, 'Dans le train de nuit, je dors sur une', 'couche…e', 'couchette', 'en hauteur.', 'Pour la fin -ette, on double le t : une couchette, comme une chouette.', ['couchète', 'couchete', 'couchet']),
    D('u2-voy-103', 1, T, 'Nous nous promenons dans une', 'rue…e', 'ruelle', 'fleurie de Venise.', 'La ruelle est une petite rue : pour la fin -elle, on double le l, comme dans « belle ».', ['ruèle', 'ruele', 'ruel']),
    D('u2-voy-104', 1, T, 'Maman colle une', 'étique…e', 'étiquette', 'avec notre nom sur la valise.', 'Pour la fin -ette, on double le t : une étiquette, comme une raquette.', ['étiquète', 'étiquete', 'étiquet']),
    D('u2-voy-105', 1, T, 'Dans cette rue', 'piéto…e', 'piétonne', ', les voitures ne passent pas.', 'Pense au masculin « piéton » : au féminin, on double le n, comme bon → bonne. Une rue piétonne !', ['piétone', 'piétône', 'piéttone']),
    D('u2-voy-106', 1, T, 'À la sortie de la gare, nous allons', 'a…eler', 'appeler', 'un taxi.', 'Au début du mot, ap- double souvent le p : appeler, comme apporter et applaudir.', ['apeler', 'apperler', 'abeler']),
    D('u2-voy-107', 1, T, 'Le bateau va bientôt', 'a…oster', 'accoster', 'dans le petit port.', 'Au début du mot, ac- double souvent le c : accoster, comme accrocher. Le bateau s\'approche du quai.', ['acoster', 'aquoster', 'akoster']),
    D('u2-voy-108', 1, T, 'L\'', 'o…ice', 'office', 'de tourisme nous donne un plan de la ville.', 'Au début du mot, of- double souvent le f : un office, comme offrir.', ['ofice', 'ophice', 'auffice']),
    D('u2-voy-109', 1, T, 'Pour marcher au soleil, je mets ma', 'casque…e', 'casquette', 'bleue.', 'Pour la fin -ette, on double le t : une casquette, comme une baguette.', ['casquète', 'casquete', 'casquet']),
    D('u2-voy-110', 1, T, 'À Quimper, nous mangeons une galette', 'breto…e', 'bretonne', '.', 'Pense au masculin « breton » : au féminin, on double le n, comme bon → bonne.', ['bretone', 'bretône', 'brettone']),

    // Palier 2 : saisie, les mêmes débuts et les mêmes finales
    D('u2-voy-201', 2, T, 'Pour monter dans l\'avion, nous prenons la', 'passere…e', 'passerelle', '.', 'Pour la fin -elle, on double le l : une passerelle, comme une échelle.'),
    D('u2-voy-202', 2, T, 'Ma valise à', 'roule…es', 'roulettes', 'glisse sur le quai.', 'Pour la fin -ette, on double le t : des roulettes, comme des lunettes.'),
    D('u2-voy-203', 2, T, 'À la plage de Nice, j\'étends ma', 'servie…e', 'serviette', 'sur les galets.', 'Pour la fin -ette, on double le t : une serviette, comme une assiette.'),
    D('u2-voy-204', 2, T, 'Au-dessus du port, la vieille', 'citade…e', 'citadelle', 'protège la ville depuis des siècles.', 'Pour la fin -elle, on double le l : une citadelle, comme une chapelle.'),
    D('u2-voy-205', 2, T, 'Nous logeons dans une maison', 'migno…e', 'mignonne', 'au bord de la mer.', 'Pense au masculin « mignon » : au féminin, on double le n, comme bon → bonne.'),
    D('u2-voy-206', 2, T, 'Pendant les vacances, nous louons un', 'a…artement', 'appartement', 'à Barcelone.', 'Au début du mot, ap- double souvent le p : un appartement, comme apporter.'),
    D('u2-voy-207', 2, T, 'En quittant la gare, le train', 'a…élère', 'accélère', 'doucement.', 'Au début du mot, ac- double souvent le c : accélère, comme accrocher. Ici, on entend bien « ks ».'),
    D('u2-voy-208', 2, T, 'Le coucher du soleil sur la mer fait un bel', 'e…et', 'effet', '.', 'Au début du mot, ef- double souvent le f : un effet, comme un effort.'),
    D('u2-voy-209', 2, T, 'Je ferme mon sac de voyage avec une', 'fice…e', 'ficelle', 'solide.', 'Pour la fin -elle, on double le l : une ficelle, comme une pelle.'),
    D('u2-voy-210', 2, T, 'À Amsterdam, tout le monde se déplace à', 'bicycle…e', 'bicyclette', '.', 'Pour la fin -ette, on double le t : une bicyclette, comme une trottinette.'),

    // Palier 3 : saisie, mots plus longs (at-, af-, -onne)
    D('u2-voy-301', 3, T, 'Dans dix minutes, l\'avion va', 'a…errir', 'atterrir', 'à Montréal.', 'Au début du mot, at- double souvent le t : atterrir, comme attendre. Pense aussi aux deux r de « terre ».'),
    D('u2-voy-302', 3, T, 'Notre avion', 'déco…e', 'décolle', 'à l\'heure pour Rome.', 'Pense au verbe « coller » et à la « colle » : « décolle » garde les deux l de la famille.'),
    D('u2-voy-303', 3, T, 'Toute la famille part en', 'rando…ée', 'randonnée', 'dans les Alpes.', 'Pense au « randonneur », celui qui marche : on double le n, comme dans « bonne » et « donner ».'),
    D('u2-voy-304', 3, T, 'Du haut de la tour, nous pouvons', 'a…récier', 'apprécier', 'la vue sur la ville.', 'Au début du mot, ap- double souvent le p : apprécier, comme apprendre.'),
    D('u2-voy-305', 3, T, 'Au restaurant du port, le serveur apporte l\'', 'a…ition', 'addition', '.', 'Deux d dans « addition », comme dans « additionner » en calcul : le serveur additionne les prix.'),
    D('u2-voy-306', 3, T, 'Avant le décollage, il faut', 'a…acher', 'attacher', 'sa ceinture.', 'Au début du mot, at- double souvent le t : attacher, comme attendre et atterrir.'),
    D('u2-voy-307', 3, T, 'La', 'patro…e', 'patronne', 'du petit hôtel nous accueille avec un sourire.', 'Pense au masculin « patron » : au féminin, on double le n, comme bon → bonne.'),
    D('u2-voy-308', 3, T, 'Sur le toit du phare, la', 'giroue…e', 'girouette', 'tourne avec le vent.', 'Pour la fin -ette, on double le t : une girouette, comme une mouette.'),
    D('u2-voy-309', 3, T, 'Pour voyager toute l\'année en train, maman prend un', 'abo…ement', 'abonnement', 'mensuel.', 'Pense au verbe « s\'abonner » : on double le n, comme dans « donner ». Mais le début ab- ne prend qu\'un b.'),
    D('u2-voy-310', 3, T, 'Une grande', 'a…iche', 'affiche', 'montre les horaires des trains.', 'Au début du mot, af- double souvent le f, comme ef- et of- : une affiche, comme une affaire.'),

    // Palier 4 : pièges, les mots qui ne doublent pas (ou pas comme leur famille)
    D('u2-voy-401', 4, T, 'Au Japon, la', 'mo…aie', 'monnaie', 's\'appelle le yen.', 'Piège ! « Monétaire » n\'a qu\'un n, mais « monnaie » en prend deux. C\'est un mot à mémoriser.'),
    D('u2-voy-402', 4, T, 'Ce soir, nous faisons une', 'ba…ade', 'balade', 'le long du canal.', 'Piège ! La promenade « balade » ne prend qu\'un l. La « ballade » avec deux l est un poème chanté.'),
    D('u2-voy-403', 4, T, 'Dans cette', 'zo…e', 'zone', 'de l\'aéroport, on récupère les bagages.', 'Piège ! Ce n\'est pas la fin -onne : « zone » n\'a qu\'un n, comme « téléphone ».'),
    D('u2-voy-404', 4, T, 'Au musée de Tokyo, une', 'interprè…e', 'interprète', 'traduit les explications du guide.', 'Piège ! Avec l\'accent grave sur le è, pas besoin de doubler : « interprète » n\'a qu\'un t.'),
    D('u2-voy-405', 4, T, 'Au marché, un artisan vend un masque', 'a…ricain', 'africain', 'sculpté.', 'Piège ! Contrairement à « affiche », « africain » ne prend qu\'un f, comme « Afrique ». À mémoriser.'),
    D('u2-voy-406', 4, T, 'Ce grand pont de Sydney, en forme d\'arc, est construit en', 'a…ier', 'acier', '.', 'Piège ! Malgré son début en ac-, « acier » ne prend qu\'un c. C\'est un mot à mémoriser.'),
    D('u2-voy-407', 4, T, 'Depuis le train, nous avons un bel', 'a…erçu', 'aperçu', 'des champs de lavande.', 'Piège ! Comme « apercevoir », « aperçu » ne prend qu\'un p, malgré son début en ap-.'),
    D('u2-voy-408', 4, T, 'À Murano, près de Venise, nous visitons l\'', 'a…elier', 'atelier', 'd\'un souffleur de verre.', 'Piège ! « Atelier » commence comme « attacher », mais ne prend qu\'un t. C\'est un mot à mémoriser.'),
    D('u2-voy-409', 4, T, 'À Kyoto, nous dormons dans une maison', 'japo…aise', 'japonaise', 'traditionnelle.', 'Piège ! Ce n\'est pas la fin -onne : on garde le n unique de « Japon », comme dans « japonais ».'),
    D('u2-voy-410', 4, T, 'À New York, le', 'tra…ic', 'trafic', 'des taxis jaunes est très animé.', 'Piège ! En anglais, on écrit « traffic » avec deux f, mais en français « trafic » n\'en prend qu\'un.')
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é en fin de syllabe, è devant un e muet, ê et â à mémoriser
    A('u3-voy-101', 1, T, 'Cet', '…té', 'été', ', nous partons camper en Bretagne.', 'Coupe le mot : é-té. Chaque e finit sa syllabe et se dit « é » : il prend un accent aigu.', ['èté', 'êté', 'eté']),
    A('u3-voy-102', 1, T, 'Nous traversons Amsterdam à', 'v…lo', 'vélo', 'le long des canaux.', 'Coupe le mot : vé-lo. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['vèlo', 'vêlo', 'velo']),
    A('u3-voy-103', 1, T, 'À Londres, nous prenons le', 'm…tro', 'métro', 'pour rejoindre la grande roue.', 'Coupe : mé-tro. Le e finit la syllabe et se dit « é » : on écrit é, avec un accent aigu.', ['mètro', 'mêtro', 'metro']),
    A('u3-voy-104', 1, T, 'Le', 'mus…e', 'musée', 'expose des statues de l\'Égypte ancienne.', 'Coupe : mu-sée. Le e finit la syllabe et se dit « é » : accent aigu. Le e final, lui, est muet.', ['musèe', 'musêe', 'musee']),
    A('u3-voy-105', 1, T, 'Le train passe la', 'fronti…re', 'frontière', 'entre la France et l\'Espagne.', 'Coupe : fron-tiè-re. Devant la syllabe « re » avec un e muet, on écrit è, comme dans « rivière ».', ['frontiére', 'frontiêre', 'frontiere']),
    A('u3-voy-106', 1, T, 'Dans l\'avion, mon', 'si…ge', 'siège', 'est près du hublot.', 'Coupe : siè-ge. Devant la syllabe « ge » avec un e muet, on écrit è, comme dans « manège ».', ['siége', 'siêge', 'siege']),
    A('u3-voy-107', 1, T, 'La tour Eiffel est un monument', 'c…lèbre', 'célèbre', 'dans le monde entier.', 'Coupe : cé-lè-bre. Le premier e finit la syllabe et se dit « é » : il prend un accent aigu.', ['cèlèbre', 'cêlèbre', 'celèbre']),
    A('u3-voy-108', 1, T, 'En Bretagne, je goûte une', 'cr…pe', 'crêpe', 'au sucre.', 'Le ê remplace un ancien s : autrefois, on écrivait « crespe ». C\'est un mot à mémoriser.', ['crèpe', 'crépe', 'crepe']),
    A('u3-voy-109', 1, T, 'Le', 'ch…teau', 'château', 'de Chambord a plus de quatre cents pièces.', 'Le â remplace un ancien s : autrefois, on disait « chastel ». On le retrouve dans le mot anglais « castle ».', ['chateau', 'chàteau', 'chéteau']),
    A('u3-voy-110', 1, T, 'Notre', 'h…tel', 'hôtel', 'a une piscine sur le toit.', 'Le ô remplace un ancien s, comme dans « hôpital » : on le retrouve dans « hospitalité », l\'art d\'accueillir.', ['hotel', 'hòtel', 'hétel']),

    // Palier 2 : saisie, couper en syllabes
    A('u3-voy-201', 2, T, 'Cette année, nous partons à l\'', '…tranger', 'étranger', 'pour la première fois.', 'Coupe : é-tran-ger. Le e du début finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-voy-202', 2, T, 'Dans le village, l\'', '…glise', 'église', 'a un clocher très pointu.', 'Coupe : é-gli-se. Le e du début finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-voy-203', 2, T, 'La', 'cath…drale', 'cathédrale', 'Notre-Dame se dresse au cœur de Paris.', 'Coupe : ca-thé-dra-le. Le e finit la syllabe « thé » et se dit « é » : il prend un accent aigu.'),
    A('u3-voy-204', 2, T, 'Le sentier traverse un tapis de', 'foug…res', 'fougères', '.', 'Coupe : fou-gè-res. Devant la syllabe « res » avec un e muet, on écrit è, comme dans « lumière ».'),
    A('u3-voy-205', 2, T, 'Sur le port, un', 'p…cheur', 'pêcheur', 'répare ses filets.', 'Le ê remplace un ancien s : autrefois, on écrivait « pescheur ». Le pêcheur attrape des poissons.'),
    A('u3-voy-206', 2, T, 'Ma valise est', 'pr…te', 'prête', 'pour le grand départ.', 'Au Moyen Âge, on écrivait « prest » : le ê de « prête » remplace cet ancien s. À mémoriser !'),
    A('u3-voy-207', 2, T, 'J\'ai', 'h…te', 'hâte', 'de voir les volcans d\'Islande.', 'Le â remplace un ancien s : autrefois, on écrivait « haste ». C\'est un mot à mémoriser.'),
    A('u3-voy-208', 2, T, 'Sur une place de Rome, je savoure une', 'cr…me', 'crème', 'glacée.', 'Coupe : crè-me. Devant la syllabe « me » avec un e muet, on écrit è, comme dans « problème ».'),
    A('u3-voy-209', 2, T, 'Le', 't…léphérique', 'téléphérique', 'nous emmène jusqu\'au sommet.', 'Coupe : té-lé-phé-ri-que. Chaque e qui finit sa syllabe se dit « é » : accent aigu, trois fois !'),
    A('u3-voy-210', 2, T, 'Du haut du col, nous admirons la', 'vall…e', 'vallée', 'verte.', 'Coupe : val-lée. Le e de la dernière syllabe se dit « é » : accent aigu. Le e final reste muet.'),

    // Palier 3 : saisie, mots plus longs et ancien s
    A('u3-voy-301', 3, T, 'Ce vieux quartier de Séville a beaucoup d\'', 'intér…t', 'intérêt', '.', 'Le ê remplace un ancien s, qu\'on retrouve dans « intéressant » : un quartier plein d\'intérêt.'),
    A('u3-voy-302', 3, T, 'En forêt, nous pique-niquons à l\'ombre d\'un grand', 'h…tre', 'hêtre', '.', 'Le ê remplace un ancien s : autrefois, on écrivait « hestre ». Le hêtre est un grand arbre des forêts.'),
    A('u3-voy-303', 3, T, 'Sur la route de Compostelle, un', 'p…lerin', 'pèlerin', 'marche avec son bâton.', 'Coupe : pè-le-rin. Devant la syllabe « le » avec un e muet, on écrit è, comme dans « père ».'),
    A('u3-voy-304', 3, T, 'Le petit café se cache', 'derri…re', 'derrière', 'la cathédrale.', 'Coupe : der-riè-re. Devant la syllabe « re » avec un e muet, on écrit è, comme dans « frontière ».'),
    A('u3-voy-305', 3, T, 'Sur le canal, la péniche attend devant l\'', '…cluse', 'écluse', '.', 'Coupe : é-clu-se. Le e du début finit la syllabe et se dit « é » : il prend un accent aigu.'),
    A('u3-voy-306', 3, T, 'Pendant la classe verte, les', '…lèves', 'élèves', 'découvrent la montagne.', 'Coupe : é-lè-ves. Le premier e finit sa syllabe et se dit « é » : accent aigu. Le second est un è.'),
    A('u3-voy-307', 3, T, 'Sur la lande, la', 'bruy…re', 'bruyère', 'fleurit en violet.', 'Coupe : bru-yè-re. Devant la syllabe « re » avec un e muet, on écrit è, comme dans « fougère ».'),
    A('u3-voy-308', 3, T, 'Ce grand', 'b…timent', 'bâtiment', 'de verre abrite la gare.', 'Le â de « bâtiment » remplace un ancien s : il vient d\'un vieux verbe, « bastir », devenu « bâtir ».'),
    A('u3-voy-309', 3, T, 'Notre petit train longe la', 'c…te', 'côte', 'rocheuse de la Bretagne, face à l\'océan.', 'Le ô remplace un ancien s : on écrivait « coste ». Pense à « accoster », s\'approcher de la côte, ou à l\'anglais « coast ».'),
    A('u3-voy-310', 3, T, 'Ce vieux moulin nous sert de point de', 'rep…re', 'repère', 'pendant la marche.', 'Coupe : re-pè-re. Devant la syllabe « re » avec un e muet, on écrit è. Le premier e, muet, n\'a pas d\'accent.'),

    // Palier 4 : pièges, les e sans accent
    A('u3-voy-401', 4, T, 'En juillet, nous allons à un', 'f…stival', 'festival', 'de musique en plein air.', 'Piège ! Coupe : fes-ti-val. Le e est suivi du s, prononcé dans sa syllabe : pas d\'accent.'),
    A('u3-voy-402', 4, T, 'Un long', '…scalier', 'escalier', 'mène en haut du phare.', 'Piège ! Coupe : es-ca-lier. Le e est suivi du s dans la même syllabe : pas d\'accent.'),
    A('u3-voy-403', 4, T, 'Ce soir, nous dormons dans une', 'aub…rge', 'auberge', 'de montagne.', 'Piège ! Coupe : au-ber-ge. Le e est suivi du r, prononcé dans sa syllabe : pas d\'accent.'),
    A('u3-voy-404', 4, T, 'Pour aller à Londres, le train passe dans un', 'tunn…l', 'tunnel', 'sous la mer.', 'Piège ! Le e est suivi du l, prononcé dans la même syllabe : « tun-nel » n\'a pas d\'accent.'),
    A('u3-voy-405', 4, T, 'Avant d\'arriver à Lisbonne, notre avion fait une courte', '…scale', 'escale', 'à Madrid.', 'Piège ! Coupe : es-ca-le. Le e est suivi du s dans la même syllabe : pas d\'accent, comme « escalier ».'),
    A('u3-voy-406', 4, T, 'Après la pluie, ce', 'ch…min', 'chemin', 'de terre bordé de genêts mène tout droit au lac.', 'Piège ! Dans « che-min », le e ne se dit ni « é » ni « è » : c\'est un e muet, sans accent.'),
    A('u3-voy-407', 4, T, 'Nous déjeunons sur la', 't…rrasse', 'terrasse', 'd\'un café.', 'Piège ! Le e est suivi de deux r : pas d\'accent, même si on entend « è », comme dans « terre ».'),
    A('u3-voy-408', 4, T, 'Au sommet, le vent se lève et il fait frais : je sors vite ma', 'v…ste', 'veste', 'de mon sac.', 'Piège ! Coupe : ves-te. Le e est suivi du s, prononcé dans la même syllabe : pas d\'accent.'),
    A('u3-voy-409', 4, T, 'Le lundi, ce petit musée de la marine est', 'f…rmé', 'fermé', ', mais son jardin reste ouvert aux promeneurs.', 'Piège ! Coupe : fer-mé. Le premier e est suivi du r dans sa syllabe : pas d\'accent. Seul le dernier a un é.'),
    A('u3-voy-410', 4, T, 'Dans l\'avion, l\'', 'hôt…sse', 'hôtesse', 'nous sert un plateau-repas.', 'Piège ! Le e est suivi de deux s : pas d\'accent. Seul le ô porte un chapeau, comme dans « hôtel ».')
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant m, b, p
    B('u4-voy-101', 1, T, 'Pendant les vacances, nous dormons dans un', 'ca…ping', 'camping', 'au bord de la mer.', 'Devant le p, on écrit m au lieu de n : un camping, comme une lampe.', ['canping', 'cemping', 'campping']),
    B('u4-voy-102', 1, T, 'Je colle un', 'ti…bre', 'timbre', 'sur ma carte postale.', 'Devant le b, on écrit m au lieu de n : un timbre, comme une ombre.', ['tinbre', 'tymbre', 'teimbre']),
    B('u4-voy-103', 1, T, 'À Athènes, nous visitons un', 'te…ple', 'temple', 'grec très ancien.', 'Devant le p, on écrit m au lieu de n : un temple, comme un exemple.', ['tenple', 'tample', 'tanple']),
    B('u4-voy-104', 1, T, 'Dans le train, je mange un sandwich au', 'ja…bon', 'jambon', '.', 'Devant le b, on écrit m : jam-bon. Mais « bon » garde son n, car il finit le mot.', ['janbon', 'jambom', 'jenbon']),
    B('u4-voy-105', 1, T, 'À la douane, on met un', 'ta…pon', 'tampon', 'sur mon passeport.', 'Devant le p, on écrit m au lieu de n : un tampon, comme une pompe.', ['tanpon', 'tempon', 'tampom']),
    B('u4-voy-106', 1, T, 'Stevenson demande', 'co…bien', 'combien', 'coûte l\'ânesse Modestine.', 'Devant le b, on écrit m au lieu de n : combien, comme le nombre.', ['conbien', 'cobien', 'combiens']),
    B('u4-voy-107', 1, T, 'Nous rentrons de voyage début', 'septe…bre', 'septembre', ', juste avant l\'école.', 'Devant le b, on écrit m au lieu de n : septembre, comme novembre et décembre.', ['septenbre', 'septambre', 'septanbre']),
    B('u4-voy-108', 1, T, 'Nous faisons le tour de la ville sur le', 're…part', 'rempart', 'de pierre.', 'Devant le p, on écrit m au lieu de n : un rempart, comme remplir.', ['renpart', 'rampart', 'ranpart']),
    B('u4-voy-109', 1, T, 'En gare, il faut parfois', 'co…poster', 'composter', 'son billet avant de monter.', 'Devant le p, on écrit m au lieu de n : composter, comme compter.', ['conposter', 'compposter', 'komposter']),
    B('u4-voy-110', 1, T, 'Le soir, chaque', 'la…padaire', 'lampadaire', 'éclaire la place du village.', 'Devant le p, on écrit m au lieu de n : un lampadaire, comme une lampe.', ['lanpadaire', 'lempadaire', 'lenpadaire']),

    // Palier 2 : saisie, m devant m, b, p
    B('u4-voy-201', 2, T, 'Nous attendons devant la porte d\'', 'e…barquement', 'embarquement', '.', 'Devant le b, on écrit m au lieu de n : l\'embarquement, comme embrasser.'),
    B('u4-voy-202', 2, T, 'Mon chien est mon meilleur', 'co…pagnon', 'compagnon', 'de voyage.', 'Devant le p, on écrit m : com-pa-gnon. À la fin, « gnon » garde son n, car il finit le mot.'),
    B('u4-voy-203', 2, T, 'Sous la pluie, je sors mon', 'i…perméable', 'imperméable', 'de mon sac à dos.', 'Devant le p, on écrit m au lieu de n : imperméable, comme impossible.'),
    B('u4-voy-204', 2, T, 'À Hong Kong, cet', 'i…euble', 'immeuble', 'touche presque les nuages.', 'Devant le m, on écrit m au lieu de n : un immeuble, avec deux m, comme immense.'),
    B('u4-voy-205', 2, T, 'Avant de partir, papa va', 'i…primer', 'imprimer', 'nos cartes d\'embarquement.', 'Devant le p, on écrit m au lieu de n : imprimer, comme important.'),
    B('u4-voy-206', 2, T, 'Au petit-déjeuner de l\'hôtel, je bois un jus de', 'pa…plemousse', 'pamplemousse', '.', 'Devant le p, on écrit m au lieu de n : un pamplemousse, comme une rampe.'),
    B('u4-voy-207', 2, T, 'Pour monter au refuge, nous allons', 'e…prunter', 'emprunter', 'un petit sentier.', 'Devant le p, on écrit m au lieu de n : emprunter, comme emporter.'),
    B('u4-voy-208', 2, T, 'Avec ses maisons colorées, ce village', 'se…ble', 'semble', 'sortir d\'un conte.', 'Devant le b, on écrit m au lieu de n : il semble, comme il tremble.'),
    B('u4-voy-209', 2, T, 'Sur le sable, nous suivons les', 'e…preintes', 'empreintes', 'd\'une mouette.', 'Devant le p, on écrit m au lieu de n : des empreintes, comme emporter.'),
    B('u4-voy-210', 2, T, 'Le soir, l\'', 'a…biance', 'ambiance', 'du marché de nuit est joyeuse.', 'Devant le b, on écrit m au lieu de n : une ambiance, comme une jambe.'),

    // Palier 3 : saisie, mots plus longs
    B('u4-voy-301', 3, T, 'À Arles, nous visitons un', 'a…phithéâtre', 'amphithéâtre', 'romain.', 'Devant le p, même suivi d\'un h, on écrit m : un amphithéâtre, comme une amphore.'),
    B('u4-voy-302', 3, T, 'Le vieux phare', 'surplo…be', 'surplombe', 'la mer.', 'Devant le b, on écrit m au lieu de n : il surplombe, comme une colombe.'),
    B('u4-voy-303', 3, T, 'À Barcelone, nous montons au stade', 'oly…pique', 'olympique', 'sur la colline.', 'Devant le p, on écrit m au lieu de n : olympique, comme l\'Olympe. Le y fait ici le son « i ».'),
    B('u4-voy-304', 3, T, 'Sur l\'autoroute des vacances, nous roulons au pas dans un', 'e…bouteillage', 'embouteillage', '.', 'Devant le b, on écrit m au lieu de n : un embouteillage, comme embarquer.'),
    B('u4-voy-305', 3, T, 'Le Grand Canyon est un paysage', 'i…pressionnant', 'impressionnant', '.', 'Devant le p, on écrit m au début : im-pres-sion-nant. À la fin, devant le t, on garde le n.'),
    B('u4-voy-306', 3, T, 'Dans ce palais de Vienne, nous découvrons la vie de l\'', 'i…pératrice', 'impératrice', 'Sissi.', 'Devant le p, on écrit m au lieu de n : une impératrice, comme un empereur et un empire.'),
    B('u4-voy-307', 3, T, 'À la montagne, nous admirons le grand', 'tre…plin', 'tremplin', 'de saut à ski.', 'Devant le p, on écrit m : trem-plin. À la fin, « plin » garde son n, car il finit le mot.'),
    B('u4-voy-308', 3, T, 'Sur la promenade, une dame se protège du soleil sous une', 'o…brelle', 'ombrelle', 'fleurie.', 'Devant le b, on écrit m au lieu de n : une ombrelle, comme l\'ombre qu\'elle donne.'),
    B('u4-voy-309', 3, T, 'Au marché, le vendeur', 'e…balle', 'emballe', 'mes souvenirs dans du papier.', 'Devant le b, on écrit m au lieu de n : il emballe, comme il embarque.'),
    B('u4-voy-310', 3, T, 'À l\'aéroport, nous déposons les valises au', 'co…ptoir', 'comptoir', 'd\'enregistrement.', 'Devant le p, on écrit m au lieu de n : un comptoir, comme compter. Le p reste muet, mais il est là !'),

    // Palier 4 : pièges, les exceptions et le n devant les autres lettres
    B('u4-voy-401', 4, T, 'Dans l\'avion, je suce un', 'bo…bon', 'bonbon', 'au décollage.', 'Piège ! « Bonbon » est une exception : on écrit n devant le b, car c\'est « bon » répété deux fois.'),
    B('u4-voy-402', 4, T, 'Le voyage est long,', 'néa…moins', 'néanmoins', 'nous sommes ravis de partir.', 'Piège ! « Néanmoins » est une exception : on garde le n devant le m. C\'est un mot à mémoriser.'),
    B('u4-voy-403', 4, T, 'Au loin, nous apercevons un sommet', 'e…eigé', 'enneigé', '.', 'Piège ! Devant le n, on écrit n : en-nei-gé, avec deux n, comme dans « neige ». Le m va devant m, b, p.'),
    B('u4-voy-404', 4, T, 'Sur la place, d\'', 'i…ombrables', 'innombrables', 'pigeons picorent des miettes.', 'Piège ! Au début, devant le n, on écrit n : in-nom-bra-bles. Puis, devant le b, c\'est un m.'),
    B('u4-voy-405', 4, T, 'Le', 'co…trôleur', 'contrôleur', 'vérifie les billets dans le train.', 'Piège ! Devant le t, on écrit n : un contrôleur. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-voy-406', 4, T, 'Chargés de nos sacs, nous montons doucement la', 'pe…te', 'pente', 'qui serpente jusqu\'au col.', 'Piège ! Devant le t, on écrit n, pas m : une pente. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-voy-407', 4, T, 'Un jour, à bord d\'un grand voilier, je ferai le tour du', 'mo…de', 'monde', 'en suivant les vents.', 'Piège ! Devant le d, on écrit n : le monde. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-voy-408', 4, T, 'De Rome, Léa', 'e…voie', 'envoie', 'une carte postale à son grand-père.', 'Piège ! Devant le v, on écrit n : elle envoie. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-voy-409', 4, T, 'Le soir de la fête, des centaines de', 'la…ternes', 'lanternes', 'illuminent la rivière.', 'Piège ! Devant le t, on écrit n : des lanternes. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-voy-410', 4, T, 'Nous déjeunons sur un balcon', 'e…soleillé', 'ensoleillé', 'face au lac.', 'Piège ! Devant le s, on écrit n : en-so-leil-lé. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.')
  ]);
})();
