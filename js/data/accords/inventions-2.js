/** Thème inventions : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'inventions';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-inv-101', 1, T, 'Les deux inventrices sont', 'arriver', 'arrivées', 'au laboratoire de bonne heure.', 'Avec « être », le participe s\'accorde avec le sujet « les deux inventrices », féminin pluriel : on ajoute -es.', ['arrivé', 'arrivés', 'arriver']),
    E('a5-inv-102', 1, T, 'Le robot aspirateur est', 'passer', 'passé', 'sous le canapé du salon.', 'Le sujet « le robot aspirateur » est masculin singulier : avec « être », le participe reste « passé », sans e ni s.', ['passée', 'passés', 'passer']),
    E('a5-inv-103', 1, T, 'À Annonay, la première montgolfière est', 'monter', 'montée', 'devant une foule émerveillée.', 'Qui est-ce qui est monté ? « La montgolfière », féminin singulier : avec « être », le participe prend un e.', ['monté', 'montées', 'monter']),
    E('a5-inv-104', 1, T, 'Les garçons du club de robotique sont', 'venir', 'venus', 'à la fête de la science.', 'Le sujet « les garçons du club » est masculin pluriel : avec « être », le participe prend un s, venus.', ['venu', 'venues', 'venir']),
    E('a5-inv-105', 1, T, 'Ma tante Clara est', 'devenir', 'devenue', 'ingénieure en robotique.', 'Le sujet « ma tante Clara » est féminin singulier : avec « être », on ajoute un e au participe, devenue.', ['devenu', 'devenues', 'devenir']),
    E('a5-inv-106', 1, T, 'Le nouveau prototype est', 'sortir', 'sorti', 'de l\'atelier sous les applaudissements.', 'Qui est-ce qui est sorti ? « Le nouveau prototype », masculin singulier : le participe reste « sorti ».', ['sortie', 'sortis', 'sortir']),
    E('a5-inv-107', 1, T, 'Cette petite pièce de métal est', 'tomber', 'tombée', 'sous l\'établi.', 'Le sujet « cette petite pièce de métal » est féminin singulier : avec « être », le participe prend un e, tombée.', ['tombé', 'tombés', 'tomber']),
    E('a5-inv-108', 1, T, 'Les deux ingénieurs sont', 'rester', 'restés', 'tard pour finir leur prototype.', 'Le sujet « les deux ingénieurs » est masculin pluriel : avec « être », le participe prend un s, restés.', ['resté', 'restées', 'rester']),
    E('a5-inv-109', 1, T, 'Mes cousines sont', 'entrer', 'entrées', 'dans le musée des inventions.', 'Le sujet « mes cousines » est féminin pluriel : avec « être », le participe prend -es, entrées.', ['entré', 'entrés', 'entrer']),
    E('a5-inv-110', 1, T, 'Le drone de la classe est', 'descendre', 'descendu', 'doucement sur la piste du gymnase.', 'Le sujet « le drone de la classe » est masculin singulier : avec « être », le participe s\'écrit « descendu ».', ['descendue', 'descendus', 'descendre']),

    // Palier 2 : saisie, sujet clair, verbes de mouvement et d'état
    E('a5-inv-201', 2, T, 'En 1903, l\'avion des frères Wright est', 'monter', 'monté', 'à quelques mètres du sol.', 'Le sujet « l\'avion des frères Wright » est masculin singulier (le chef est « avion ») : le participe reste « monté ».'),
    E('a5-inv-202', 2, T, 'Hier, Nina est', 'aller', 'allée', 'à la fête de la science avec son père.', 'Le sujet « Nina » est une fille, féminin singulier : avec « être », le participe prend un e, allée.'),
    E('a5-inv-203', 2, T, 'Les nouvelles imprimantes 3D sont', 'arriver', 'arrivées', 'au collège lundi matin.', 'Le sujet « les nouvelles imprimantes 3D » est féminin pluriel : avec « être », on ajoute -es, arrivées.'),
    E('a5-inv-204', 2, T, 'Les visiteurs sont', 'entrer', 'entrés', 'un par un dans le laboratoire.', 'Qui est-ce qui est entré ? « Les visiteurs », masculin pluriel : avec « être », le participe prend un s.'),
    E('a5-inv-205', 2, T, 'La photographie est', 'naître', 'née', 'en France grâce à Nicéphore Niépce.', 'Le sujet « la photographie » est féminin singulier : le participe de « naître » est « né », et il prend un e, née.'),
    E('a5-inv-206', 2, T, 'Ces deux robots sont', 'devenir', 'devenus', 'les vedettes du salon.', 'Le sujet « ces deux robots » est masculin pluriel : avec « être », le participe prend un s, devenus.'),
    E('a5-inv-207', 2, T, 'Mon grand-père est', 'retourner', 'retourné', 'dans l\'atelier où il fabriquait des horloges.', 'Le sujet « mon grand-père » est masculin singulier : avec « être », le participe reste « retourné ».'),
    E('a5-inv-208', 2, T, 'La lettre de l\'inventrice est', 'partir', 'partie', 'par la poste ce matin.', 'Le chef du sujet est « la lettre », féminin singulier : avec « être », le participe prend un e, partie.'),
    E('a5-inv-209', 2, T, 'Les petites voitures solaires sont', 'sortir', 'sorties', 'du garage pour la course.', 'Le sujet « les petites voitures solaires » est féminin pluriel : avec « être », on ajoute -es, sorties.'),
    E('a5-inv-210', 2, T, 'Le savant est', 'rester', 'resté', 'des heures devant son microscope.', 'Qui est-ce qui est resté ? « Le savant », masculin singulier : avec « être », le participe reste « resté ».'),

    // Palier 3 : saisie, nous et vous, verbes en -i, -u, sujets plus longs
    E('a5-inv-301', 3, T, 'Nous, les filles du club de robotique, nous sommes', 'arriver', 'arrivées', 'premières au concours.', '« Nous » désigne « les filles du club », féminin pluriel : avec « être », le participe prend -es, arrivées.'),
    E('a5-inv-302', 3, T, 'Vous, les garçons de 5e, vous êtes', 'partir', 'partis', 'chercher des piles pour la maquette.', '« Vous » désigne « les garçons de 5e », masculin pluriel : avec « être », le participe prend un s, partis.'),
    E('a5-inv-303', 3, T, 'Marie Curie, la célèbre physicienne, est', 'naître', 'née', 'à Varsovie, en Pologne, en 1867.', 'Le sujet est « Marie Curie » ; « la célèbre physicienne » la présente entre virgules : féminin singulier, née.'),
    E('a5-inv-304', 3, T, 'Plus tard, Louis Braille est', 'devenir', 'devenu', 'professeur dans l\'école où il avait étudié.', 'Le sujet « Louis Braille » est masculin singulier : avec « être », le participe reste « devenu », sans e ni s.'),
    E('a5-inv-305', 3, T, 'La presse et les caractères mobiles de Gutenberg sont', 'devenir', 'devenus', 'célèbres dans toute l\'Europe.', 'Le sujet réunit « la presse » (féminin) et « les caractères » (masculin) : on accorde au masculin pluriel, devenus.'),
    E('a5-inv-306', 3, T, 'Les sœurs du savant sont', 'venir', 'venues', 'admirer sa nouvelle machine.', 'Le chef du sujet est « les sœurs », pas « savant » : féminin pluriel, le participe prend -es, venues.'),
    E('a5-inv-307', 3, T, 'Après des années à l\'étranger, cette inventrice audacieuse est enfin', 'retourner', 'retournée', 'dans son ancien laboratoire.', 'Le sujet « cette inventrice audacieuse » est féminin singulier ; « enfin » s\'intercale sans rien changer : retournée.'),
    E('a5-inv-308', 3, T, 'Les pièces du moteur sont', 'descendre', 'descendues', 'de l\'étagère grâce à une poulie.', 'Le chef du sujet est « les pièces », pas « moteur » : féminin pluriel, le participe prend -es, descendues.'),
    E('a5-inv-309', 3, T, 'Hier soir, les lampes que les visiteurs admiraient sont', 'rester', 'restées', 'allumées très tard.', 'Le chef du sujet est « les lampes », pas « visiteurs », qui appartient à la relative : féminin pluriel, restées.'),
    E('a5-inv-310', 3, T, 'Les bras chargés de plans, l\'architecte Sophie est', 'entrer', 'entrée', 'dans l\'atelier.', 'Le sujet est « l\'architecte Sophie », une femme, féminin singulier : le participe prend un e, entrée.'),

    // Palier 4 : saisie, pièges (sujet éloigné ou inversé, masculin et féminin, nom collectif)
    E('a5-inv-401', 4, T, 'Madame Laporte, vous êtes', 'arriver', 'arrivée', 'la première au laboratoire ce matin.', 'Ce « vous » de politesse désigne une seule femme : le participe s\'accorde au féminin singulier, arrivée, sans s.'),
    E('a5-inv-402', 4, T, 'Le carnet de croquis des inventrices est', 'rester', 'resté', 'ouvert sur la table.', 'Le chef du sujet est « le carnet », masculin singulier, pas « inventrices » : le participe reste « resté ».'),
    E('a5-inv-403', 4, T, 'Inès, accompagnée de ses deux frères, est', 'aller', 'allée', 'à la fête de la science.', 'Le sujet est « Inès » seule : « accompagnée de ses deux frères » est mis à part entre virgules. Féminin singulier, allée.'),
    E('a5-inv-404', 4, T, 'Où sont', 'partir', 'parties', 'les deux mallettes d\'outils ?', 'Le sujet est placé après le verbe : « les deux mallettes », féminin pluriel. Le participe prend -es, parties.'),
    E('a5-inv-405', 4, T, 'Juste après la démonstration sont', 'arriver', 'arrivées', 'les photos du prototype.', 'Qui est-ce qui est arrivé ? « Les photos », placées après le verbe : féminin pluriel, le participe prend -es.'),
    E('a5-inv-406', 4, T, 'Toi, Julie, et toi, Marc, vous êtes', 'venir', 'venus', 'avec votre maquette de moulin à vent.', '« Vous » réunit Julie et Marc, une fille et un garçon : on accorde au masculin pluriel, venus.'),
    E('a5-inv-407', 4, T, 'C\'est nous, les inventrices de la classe, qui sommes', 'monter', 'montées', 'sur l\'estrade pour recevoir le prix.', '« Qui » reprend « nous, les inventrices de la classe » : le sujet est féminin pluriel, montées.'),
    E('a5-inv-408', 4, T, 'Au XVIIIe siècle, grâce à la machine à vapeur, de grandes usines sont', 'naître', 'nées', 'en Angleterre.', 'Le sujet « de grandes usines » est loin du début de phrase : féminin pluriel, « né » devient nées.'),
    E('a5-inv-409', 4, T, 'L\'équipe des ingénieures est', 'sortir', 'sortie', 'du laboratoire en chantant.', 'Le chef du sujet est « l\'équipe », un seul groupe, féminin singulier : le participe prend un e, sans s.'),
    E('a5-inv-410', 4, T, 'Les deux robots, Rob et Zia, que tout le monde attendait, sont enfin', 'arriver', 'arrivés', 'sur la scène.', 'Le sujet « les deux robots » est loin du verbe : masculin pluriel, avec « être », le participe prend un s.')
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, la réponse à « quoi ? » est après le verbe, ou il n'y en a pas : pas d'accord
    H('a6-inv-101', 1, T, 'En 1876, Graham Bell a', 'déposer', 'déposé', 'un brevet pour le téléphone.', 'Bell a déposé quoi ? « un brevet », placé après le verbe : avec « avoir », pas d\'accord, déposé.', ['déposée', 'déposés', 'déposer']),
    H('a6-inv-102', 1, T, 'Vers 1455, Gutenberg a', 'imprimer', 'imprimé', 'une célèbre Bible avec sa presse.', 'Il a imprimé quoi ? « une Bible », placée après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['imprimée', 'imprimés', 'imprimer']),
    H('a6-inv-103', 1, T, 'Les apprentis horlogers ont', 'construire', 'construit', 'une grande pendule pour la mairie.', 'Ils ont construit quoi ? « une pendule », après le verbe : pas d\'accord avec « avoir », et jamais avec le sujet.', ['construits', 'construite', 'construire']),
    H('a6-inv-104', 1, T, 'Ma sœur a', 'programmer', 'programmé', 'son robot pour qu\'il danse.', 'Avec « avoir », on n\'accorde pas avec le sujet « ma sœur » : la réponse à « quoi ? », son robot, vient après.', ['programmée', 'programmés', 'programmer']),
    H('a6-inv-105', 1, T, 'Louis Braille a', 'inventer', 'inventé', 'une écriture pour les personnes aveugles.', 'Il a inventé quoi ? « une écriture », placée après le verbe : avec « avoir », pas d\'accord, inventé.', ['inventée', 'inventés', 'inventer']),
    H('a6-inv-106', 1, T, 'Les inventrices ont', 'travailler', 'travaillé', 'tout l\'après-midi sur leur prototype.', 'Rien ne répond à « quoi ? » avant le verbe, et « avoir » ne s\'accorde pas avec le sujet : travaillé.', ['travaillées', 'travaillés', 'travailler']),
    H('a6-inv-107', 1, T, 'Au laboratoire, nous avons', 'observer', 'observé', 'des cellules d\'oignon au microscope.', 'Nous avons observé quoi ? « des cellules », placées après le verbe : avec « avoir », pas d\'accord.', ['observés', 'observées', 'observer']),
    H('a6-inv-108', 1, T, 'Thomas Edison a', 'améliorer', 'amélioré', 'l\'ampoule électrique à filament.', 'Il a amélioré quoi ? « l\'ampoule », placée après le verbe : avec « avoir », le participe reste amélioré.', ['améliorée', 'améliorés', 'améliorer']),
    H('a6-inv-109', 1, T, 'Les visiteuses ont', 'applaudir', 'applaudi', 'très fort à la fin de la démonstration.', 'Rien ne répond à « quoi ? » avant le verbe : avec « avoir », pas d\'accord avec le sujet « les visiteuses ».', ['applaudies', 'applaudis', 'applaudir']),
    H('a6-inv-110', 1, T, 'En 1895, les frères Lumière ont', 'présenter', 'présenté', 'leur cinématographe à Paris.', 'Ils ont présenté quoi ? « leur cinématographe », placé après le verbe : avec « avoir », pas d\'accord.', ['présentés', 'présentée', 'présenter']),

    // Palier 2 : saisie, toujours sans accord
    H('a6-inv-201', 2, T, 'Nos parents ont', 'visiter', 'visité', 'une exposition sur Cinq semaines en ballon.', 'Ils ont visité quoi ? « une exposition », placée après le verbe : avec « avoir », le participe ne s\'accorde pas.'),
    H('a6-inv-202', 2, T, 'L\'inventrice a', 'dessiner', 'dessiné', 'les plans de sa machine dans un carnet.', 'Elle a dessiné quoi ? « les plans », placés après le verbe : avec « avoir », pas d\'accord, dessiné.'),
    H('a6-inv-203', 2, T, 'Ces chercheuses ont', 'découvrir', 'découvert', 'un nouveau matériau très léger.', 'Elles ont découvert quoi ? « un matériau », après le verbe : pas d\'accord, ni avec lui, ni avec le sujet.'),
    H('a6-inv-204', 2, T, 'En 1885, Karl Benz a', 'construire', 'construit', 'l\'une des premières voitures à moteur.', 'Il a construit quoi ? « l\'une des premières voitures », placée après le verbe : avec « avoir », pas d\'accord.'),
    H('a6-inv-205', 2, T, 'Le petit robot a', 'ramasser', 'ramassé', 'toutes les billes du tapis.', 'Il a ramassé quoi ? « toutes les billes », placées après le verbe : avec « avoir », le participe reste ramassé.'),
    H('a6-inv-206', 2, T, 'Les filles de 4e ont', 'gagner', 'gagné', 'le concours de robotique.', 'Avec « avoir », pas d\'accord avec le sujet « les filles » : la réponse à « quoi ? », le concours, vient après.'),
    H('a6-inv-207', 2, T, 'Nous avons', 'réussir', 'réussi', 'notre expérience du premier coup.', 'Nous avons réussi quoi ? « notre expérience », placée après le verbe : avec « avoir », pas d\'accord.'),
    H('a6-inv-208', 2, T, 'Denis Papin a', 'imaginer', 'imaginé', 'une machine qui utilise la force de la vapeur.', 'Il a imaginé quoi ? « une machine », placée après le verbe : avec « avoir », le participe reste imaginé.'),
    H('a6-inv-209', 2, T, 'Toute la classe a', 'fabriquer', 'fabriqué', 'des lampes avec des piles et des fils.', 'La classe a fabriqué quoi ? « des lampes », placées après le verbe : avec « avoir », pas d\'accord.'),
    H('a6-inv-210', 2, T, 'Mes cousines ont', 'écrire', 'écrit', 'un article sur le Nautilus du capitaine Nemo.', 'Elles ont écrit quoi ? « un article », après le verbe : avec « avoir », pas d\'accord avec le sujet.'),

    // Palier 3 : saisie, la réponse à « quoi ? » est avant (que, la, l', les) : accord
    H('a6-inv-301', 3, T, 'Les filaments que Thomas Edison a', 'essayer', 'essayés', 'se comptent par milliers.', 'Il a essayé quoi ? « que », qui remplace « les filaments », placé avant : accord au masculin pluriel.'),
    H('a6-inv-302', 3, T, 'La machine que nous avons', 'construire', 'construite', 'trie les déchets toute seule.', 'Nous avons construit quoi ? « que », c\'est-à-dire « la machine », placé avant : accord au féminin singulier.'),
    H('a6-inv-303', 3, T, 'Ces robots, la maîtresse les a', 'programmer', 'programmés', 'avec nous.', 'Elle a programmé quoi ? « les », qui remplace « ces robots », placé avant : accord au masculin pluriel.'),
    H('a6-inv-304', 3, T, 'Ma maquette de phare, je l\'ai', 'peindre', 'peinte', 'avec soin.', 'J\'ai peint quoi ? « l\' », qui remplace « ma maquette », placé avant : accord au féminin singulier, peinte.'),
    H('a6-inv-305', 3, T, 'Les lunettes que Benjamin Franklin a', 'imaginer', 'imaginées', 'permettent de voir de près et de loin.', 'Il a imaginé quoi ? « que », c\'est-à-dire « les lunettes », placé avant : accord au féminin pluriel.'),
    H('a6-inv-306', 3, T, 'Quelle belle invention tu as', 'faire', 'faite', '!', 'Tu as fait quoi ? « quelle belle invention », placée avant le verbe : accord au féminin singulier, faite.'),
    H('a6-inv-307', 3, T, 'Les plans que l\'architecte a', 'tracer', 'tracés', 'couvrent tout le mur.', 'L\'architecte a tracé quoi ? « que », qui remplace « les plans », placé avant : accord au masculin pluriel.'),
    H('a6-inv-308', 3, T, 'Cette vieille lampe, mon grand-père l\'a', 'réparer', 'réparée', 'en une heure.', 'Il a réparé quoi ? « l\' », qui remplace « cette vieille lampe », placé avant : accord au féminin singulier.'),
    H('a6-inv-309', 3, T, 'Les photos en couleurs que les frères Lumière ont', 'prendre', 'prises', 'nous émerveillent encore.', 'Ils ont pris quoi ? « que », c\'est-à-dire « les photos », placé avant : accord au féminin pluriel, prises.'),
    H('a6-inv-310', 3, T, 'Les jeunes inventrices, le jury les a', 'féliciter', 'félicitées', 'chaleureusement.', 'Le jury a félicité qui ? « les », qui remplace « les jeunes inventrices », placé avant : féminin pluriel.'),

    // Palier 4 : saisie, accord plus difficile à voir (combien de, quelles, chef éloigné)
    H('a6-inv-401', 4, T, 'La lunette que Galilée a', 'pointer', 'pointée', 'vers la Lune en 1609 lui a montré des montagnes.', 'Galilée a pointé quoi ? « que », c\'est-à-dire « la lunette », placé avant : accord au féminin singulier.'),
    H('a6-inv-402', 4, T, 'Des bonbons nouveaux, Willy Wonka en a', 'fabriquer', 'fabriqué', 'plus de deux cents.', '« En » placé avant n\'entraîne pas d\'accord : le participe reste fabriqué, même si « en » parle des bonbons.'),
    H('a6-inv-403', 4, T, 'Les trois heures que la machine a', 'fonctionner', 'fonctionné', 'ont suffi à tout trier.', '« Fonctionner » n\'a pas de COD : « que » indique la durée (pendant trois heures). Pas d\'accord, fonctionné.'),
    H('a6-inv-404', 4, T, 'Les robots que la professeure a', 'faire', 'fait', 'construire par ses élèves sont prêts.', '« Fait » suivi d\'un infinitif reste invariable : les robots ne sont pas « faits », ils sont construits.'),
    H('a6-inv-405', 4, T, 'Combien de prototypes les élèves ont-ils', 'fabriquer', 'fabriqués', '?', 'Ils ont fabriqué quoi ? « combien de prototypes », placés avant le verbe : accord au masculin pluriel.', { variants: ['fabriqué'] }),
    H('a6-inv-406', 4, T, 'La maquette qu\'ont', 'construire', 'construite', 'les élèves de 3e a gagné le premier prix.', 'Les élèves ont construit quoi ? « qu\' », c\'est-à-dire « la maquette », placé avant : féminin singulier. Le sujet inversé ne compte pas.'),
    H('a6-inv-407', 4, T, 'L\'inventrice a réalisé toutes les expériences qu\'elle a', 'vouloir', 'voulu', '.', 'On comprend « qu\'elle a voulu réaliser » : « que » est le COD de l\'infinitif sous-entendu. Pas d\'accord, voulu.'),
    H('a6-inv-408', 4, T, 'Ces calculs de trajectoire, Katherine Johnson les a', 'vérifier', 'vérifiés', 'pour la NASA en 1962.', '« Les » reprend « ces calculs », masculin pluriel, placés avant : vérifiés. Le sujet, une femme, ne compte pas.'),
    H('a6-inv-409', 4, T, 'Les dessins de machines volantes que Léonard de Vinci a', 'laisser', 'laissés', 'fascinent les ingénieurs.', 'Il a laissé quoi ? « que », qui remplace « les dessins » (pas « machines »), placé avant : masculin pluriel.'),
    H('a6-inv-410', 4, T, 'Quelles inventions la classe a-t-elle', 'choisir', 'choisies', 'pour l\'exposition ?', 'La classe a choisi quoi ? « quelles inventions », placées avant le verbe : accord au féminin pluriel, choisies.')
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples et couleurs venant d'un nom
    K('a7-inv-101', 1, T, 'Le robot de Lina a deux yeux', 'bleu', 'bleus', 'qui clignotent.', '« Bleu » est une couleur simple : elle s\'accorde avec « deux yeux », masculin pluriel, et prend un s.', ['bleu', 'bleue', 'bleues']),
    K('a7-inv-102', 1, T, 'Les murs de l\'atelier sont', 'blanc', 'blancs', 'et bien éclairés.', '« Blanc » est une couleur simple : il s\'accorde avec « les murs », masculin pluriel, et prend un s.', ['blanc', 'blanche', 'blanches']),
    K('a7-inv-103', 1, T, 'L\'inventrice porte des bottes', 'marron', 'marron', 'dans l\'atelier.', '« Marron » vient du nom d\'un fruit : cette couleur ne s\'accorde pas, même avec « des bottes ».', ['marrons', 'marronnes', 'marronne']),
    K('a7-inv-104', 1, T, 'Le circuit possède des voyants', 'vert', 'verts', 'qui s\'allument.', '« Vert » est une couleur simple : il s\'accorde avec « des voyants », masculin pluriel, et prend un s.', ['vert', 'verte', 'vertes']),
    K('a7-inv-105', 1, T, 'Ma tante a une imprimante', 'noir', 'noire', 'très silencieuse.', '« Noir » est une couleur simple : il s\'accorde avec « une imprimante », féminin singulier, et prend un e.', ['noir', 'noirs', 'noires']),
    K('a7-inv-106', 1, T, 'Les ampoules de la guirlande sont', 'violet', 'violettes', 'et clignotent.', '« Violet » s\'accorde avec « les ampoules », féminin pluriel : au féminin, on double le t, violettes.', ['violets', 'violet', 'violette']),
    K('a7-inv-107', 1, T, 'Le robot jardinier a des bras', 'kaki', 'kaki', 'et une tête ronde.', '« Kaki » vient d\'un mot de l\'Inde qui veut dire « couleur de poussière » : cette couleur reste invariable, même avec « des bras ».', ['kakis', 'kakie', 'kakies']),
    K('a7-inv-108', 1, T, 'Les capsules de la fusée à eau sont', 'jaune', 'jaunes', 'et brillantes.', '« Jaune » est une couleur simple : il s\'accorde avec « les capsules », au pluriel, et prend un s.', ['jaune', 'jaunis', 'jaunies']),
    K('a7-inv-109', 1, T, 'Le savant range ses lunettes', 'gris', 'grises', 'dans sa poche.', '« Gris » est une couleur simple : il s\'accorde avec « ses lunettes », féminin pluriel, et devient grises.', ['gris', 'grise', 'grisses']),
    K('a7-inv-110', 1, T, 'Les boutons du tableau de commande sont', 'argent', 'argent', 'et noirs.', '« Argent » est le nom d\'un métal employé comme couleur : il reste invariable, même avec « les boutons ».', ['argents', 'argentes', 'argente']),

    // Palier 2 : saisie, couleurs simples et couleurs venant d'un nom
    K('a7-inv-201', 2, T, 'Les chimistes enfilent des blouses', 'blanc', 'blanches', 'avant chaque expérience.', '« Blanc » s\'accorde avec « des blouses », féminin pluriel : au féminin, il devient « blanche », ici blanches.'),
    K('a7-inv-202', 2, T, 'Le prototype a des ailes', 'orange', 'orange', 'pour qu\'on le voie de loin.', '« Orange » vient du nom d\'un fruit : cette couleur ne s\'accorde pas, même avec « des ailes ».'),
    K('a7-inv-203', 2, T, 'Entre 1914 et 1925, presque toutes les Ford T étaient', 'noir', 'noires', '.', '« Noir » est une couleur simple : il s\'accorde avec « les Ford T », des voitures, féminin pluriel.'),
    K('a7-inv-204', 2, T, 'Le robot de la cantine a des yeux', 'turquoise', 'turquoise', 'très doux.', '« Turquoise » est le nom d\'une pierre employé comme couleur : il reste invariable avec « des yeux ».'),
    K('a7-inv-205', 2, T, 'Ma sœur colle des étoiles', 'jaune', 'jaunes', 'sur sa fusée en carton.', '« Jaune » est une couleur simple : il s\'accorde avec « des étoiles », au pluriel, et prend un s.'),
    K('a7-inv-206', 2, T, 'Les lampes de bureau de l\'inventeur sont', 'citron', 'citron', 'et très lumineuses.', '« Citron » vient du nom d\'un fruit : cette couleur ne s\'accorde pas, même avec « les lampes ».'),
    K('a7-inv-207', 2, T, 'Les manettes de la console sont', 'gris', 'grises', 'et légères.', '« Gris » est une couleur simple : il s\'accorde avec « les manettes », féminin pluriel, et devient grises.'),
    K('a7-inv-208', 2, T, 'Les vieilles machines à écrire de mon grand-père sont', 'vert', 'vertes', 'et très lourdes.', '« Vert » s\'accorde avec « les vieilles machines », féminin pluriel : on ajoute -es, vertes.'),
    K('a7-inv-209', 2, T, 'Le robot ménager a des boutons', 'crème', 'crème', 'et une poignée noire.', '« Crème » est un nom employé comme couleur : il reste invariable, même avec « des boutons ».'),
    K('a7-inv-210', 2, T, 'Autrefois, les tabliers des imprimeurs étaient', 'brun', 'bruns', 'et tachés d\'encre.', '« Brun » est une couleur simple : il s\'accorde avec « les tabliers », masculin pluriel, et prend un s.'),

    // Palier 3 : saisie, couleurs composées et exceptions (rose, mauve, pourpre, fauve, écarlate)
    K('a7-inv-301', 3, T, 'Ce robot jouet a des joues', 'rose', 'roses', 'qui s\'allument quand il sourit.', '« Rose » fait partie des exceptions qui s\'accordent : avec « des joues », au pluriel, il prend un s.'),
    K('a7-inv-302', 3, T, 'Les écrans affichent des chiffres', 'vert foncé', 'vert foncé', 'sur un fond noir.', '« Vert foncé » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « des chiffres ».'),
    K('a7-inv-303', 3, T, 'Les lunettes de protection sont', 'bleu clair', 'bleu clair', 'et très solides.', '« Bleu clair » est une couleur faite de deux mots : aucun des deux ne s\'accorde avec « les lunettes ».'),
    K('a7-inv-304', 3, T, 'Les rideaux du laboratoire sont', 'mauve', 'mauves', 'et épais.', '« Mauve » vient du nom d\'une fleur, mais c\'est une exception : il s\'accorde avec « les rideaux », mauves.'),
    K('a7-inv-305', 3, T, 'Les voitures électriques du salon sont', 'gris perle', 'gris perle', 'et silencieuses.', '« Gris perle » est une couleur faite de deux mots : elle reste invariable avec « les voitures ».'),
    K('a7-inv-306', 3, T, 'Les feutres du dessinateur sont', 'pourpre', 'pourpres', 'et noirs.', '« Pourpre » fait partie des exceptions qui s\'accordent : avec « les feutres », au pluriel, il prend un s.'),
    K('a7-inv-307', 3, T, 'Les câbles du robot sont', 'jaune citron', 'jaune citron', 'pour qu\'on les repère vite.', '« Jaune citron » est une couleur faite de deux mots : elle ne s\'accorde pas avec « les câbles ».'),
    K('a7-inv-308', 3, T, 'Les chats robots du salon ont des poils', 'fauve', 'fauves', 'très doux.', '« Fauve » fait partie des exceptions qui s\'accordent : avec « des poils », au pluriel, il prend un s.'),
    K('a7-inv-309', 3, T, 'Les capes des magiciens de la fête de la science sont', 'écarlate', 'écarlates', 'et dorées.', '« Écarlate » fait partie des exceptions qui s\'accordent : avec « les capes », au pluriel, il prend un s.'),
    K('a7-inv-310', 3, T, 'Les tasses imprimées en 3D sont', 'bleu marine', 'bleu marine', 'avec un liseré blanc.', '« Bleu marine » est une couleur faite de deux mots : elle reste invariable avec « les tasses ».'),

    // Palier 4 : saisie, pièges (chef éloigné, masculin et féminin, noms de pierres et de métaux)
    K('a7-inv-401', 4, T, 'Les maquettes et les robots de l\'exposition sont', 'noir', 'noirs', 'comme la nuit.', '« Noir » parle des maquettes (féminin) et des robots (masculin) : on accorde au masculin pluriel, noirs.'),
    K('a7-inv-402', 4, T, 'Sur le stand du club flottent des fanions bleu, blanc et', 'rouge', 'rouge', '.', 'Chaque fanion porte les trois couleurs à la fois : aucune ne s\'accorde, ni bleu, ni blanc, ni rouge.'),
    K('a7-inv-403', 4, T, 'Les boutons du robot jouet de ma petite sœur sont', 'rose bonbon', 'rose bonbon', 'et très doux.', '« Rose » seul s\'accorde, mais « rose bonbon » est une couleur faite de deux mots : elle reste invariable.'),
    K('a7-inv-404', 4, T, 'Les deux inventrices aux cheveux', 'châtain', 'châtains', 'présentent leur robot.', '« Châtain » est un adjectif de couleur, pas un nom employé comme couleur : il s\'accorde avec « cheveux ».'),
    K('a7-inv-405', 4, T, 'Les ailes du prototype de l\'avion solaire sont', 'blanc', 'blanches', 'comme la neige.', 'Le chef est « les ailes », pas « prototype » ni « avion » : la couleur simple « blanc » devient blanches.'),
    K('a7-inv-406', 4, T, 'Les lampes de l\'atelier donnent des reflets', 'orangé', 'orangés', 'très doux.', '« Orange » reste invariable, mais « orangé » est un adjectif dérivé : il s\'accorde avec « des reflets », orangés.'),
    K('a7-inv-407', 4, T, 'La table et le tabouret de l\'atelier sont', 'gris', 'gris', 'et solides.', 'Une table et un tabouret : on accorde au masculin pluriel, et « gris » ne change pas, il finit déjà par s.'),
    K('a7-inv-408', 4, T, 'Ce soir, les guirlandes lumineuses de la fête de la science sont', 'violet', 'violettes', '.', '« Violet » s\'accorde avec « les guirlandes », féminin pluriel, loin devant : on double le t, violettes.'),
    K('a7-inv-409', 4, T, 'Mes deux cousines inventent des robots aux yeux', 'marron', 'marron', 'et rieurs.', '« Marron » vient du nom d\'un fruit : il ne s\'accorde pas avec « yeux », alors que « rieurs » s\'accorde.'),
    K('a7-inv-410', 4, T, 'Les blouses et les tabliers de l\'atelier sont', 'bleu', 'bleus', 'et propres.', 'Des blouses (féminin) et des tabliers (masculin) : on accorde au masculin pluriel, la couleur simple devient bleus.')
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt et cent multipliés, mille
    N('a8-inv-101', 1, T, 'Ce petit robot pèse', '400', 'quatre cents', 'grammes seulement.', '« Cent » est multiplié par quatre et termine le nombre : il prend un s, quatre cents.', ['quatre cent', 'quatres cents', 'quatre cens']),
    N('a8-inv-102', 1, T, 'La fête de la science accueille', '80', 'quatre-vingts', 'stands cette année.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatres-vingts', 'quatre vingts']),
    N('a8-inv-103', 1, T, 'Notre imprimante 3D a fabriqué', '82', 'quatre-vingt-deux', 'petites pièces.', '« Vingt » est suivi de « deux » : il ne termine pas le nombre et ne prend pas de s. « Deux » ne change jamais.', ['quatre-vingts-deux', 'quatre-vingt-deuxs', 'quatre vingt deux']),
    N('a8-inv-104', 1, T, 'L\'atelier possède', '600', 'six cents', 'outils de toutes les tailles.', '« Cent » est multiplié par six et termine le nombre : il prend un s, six cents.', ['six cent', 'sixs cents', 'six cens']),
    N('a8-inv-105', 1, T, 'Le prototype a parcouru', '2 000', 'deux mille', 'mètres sans aucune panne.', '« Mille » ne prend jamais de s, même multiplié par deux : on écrit deux mille.', ['deux milles', 'deux mils', 'deux-milles']),
    N('a8-inv-106', 1, T, 'Ce robot sait dire', '300', 'trois cents', 'mots en français.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.', ['trois cent', 'troix cents', 'trois cens']),
    N('a8-inv-107', 1, T, 'La maquette du moulin compte', '220', 'deux cent vingt', 'petites planches.', '« Cent » est suivi de « vingt » : pas de s. « Vingt » n\'est pas multiplié : pas de s non plus.', ['deux cents vingt', 'deux cent vingts', 'deux cents vingts']),
    N('a8-inv-108', 1, T, 'Il y a', '90', 'quatre-vingt-dix', 'ampoules sur la grande guirlande.', '« Vingt » est suivi de « dix » : il ne termine pas le nombre, donc pas de s, quatre-vingt-dix.', ['quatre-vingts-dix', 'quatre-vingt-dixs', 'quatre-vingts dix']),
    N('a8-inv-109', 1, T, 'Le laboratoire commande', '101', 'cent un', 'tubes à essai.', '« Cent » n\'est pas multiplié : il ne prend pas de s. Après cent, on ne met pas « et » : cent un.', ['cents un', 'cent-et-un', 'cents-un']),
    N('a8-inv-110', 1, T, 'Le club a fabriqué', '200', 'deux cents', 'fusées en papier.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.', ['deux cent', 'deuxs cents', 'deux cens']),

    // Palier 2 : saisie, nombres simples avec vingt, cent et mille
    N('a8-inv-201', 2, T, 'Le salon des inventions reçoit', '700', 'sept cents', 'visiteurs chaque jour.', '« Cent » est multiplié par sept et termine le nombre : il prend un s, sept cents.'),
    N('a8-inv-202', 2, T, 'La boîte de l\'apprentie contient', '500', 'cinq cents', 'vis et écrous.', '« Cent » est multiplié par cinq et rien ne le suit : il prend un s, cinq cents.'),
    N('a8-inv-203', 2, T, 'La fête de la science de notre ville a lieu en', '2026', 'deux mille vingt-six', '.', '« Mille » ne prend jamais de s. On met un trait d\'union entre « vingt » et « six », plus petits que cent.'),
    N('a8-inv-204', 2, T, 'Le drone de la classe vole à', '81', 'quatre-vingt-un', 'mètres de haut.', '« Vingt » est suivi de « un » : pas de s. Avec quatre-vingts, on ne met pas « et » : quatre-vingt-un.'),
    N('a8-inv-205', 2, T, 'Notre école a construit', '99', 'quatre-vingt-dix-neuf', 'robots en carton.', '« Vingt » est suivi de « dix-neuf » : il ne termine pas le nombre, donc pas de s. Traits d\'union partout.'),
    N('a8-inv-206', 2, T, 'L\'imprimante 3D fonctionne depuis', '1 000', 'mille', 'heures.', '« Mille » s\'écrit sans « un » devant et ne prend jamais de s : on écrit simplement mille.'),
    N('a8-inv-207', 2, T, 'Ce prototype de voiture solaire pèse', '120', 'cent vingt', 'kilogrammes.', '« Cent » n\'est pas multiplié et il est suivi de « vingt » : aucun s. On écrit traditionnellement « cent vingt », sans trait d\'union ; depuis 1990, on peut aussi écrire cent-vingt.'),
    N('a8-inv-208', 2, T, 'Le savant a rempli', '33', 'trente-trois', 'carnets de croquis.', 'Les nombres plus petits que cent sont reliés par un trait d\'union : trente-trois.'),
    N('a8-inv-209', 2, T, 'Les ouvriers ont soudé', '3 000', 'trois mille', 'pièces métalliques.', '« Mille » ne prend jamais de s, même multiplié par trois : on écrit trois mille.'),
    N('a8-inv-210', 2, T, 'La vieille presse imprime', '250', 'deux cent cinquante', 'affiches par heure.', '« Cent » est multiplié par deux, mais suivi de « cinquante » : il ne termine pas le nombre, donc pas de s.'),

    // Palier 3 : saisie, nombres plus longs
    N('a8-inv-301', 3, T, 'Le robot jardinier arrose', '480', 'quatre cent quatre-vingts', 'fleurs chaque matin.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt », multiplié par quatre, termine le nombre : un s.'),
    N('a8-inv-302', 3, T, 'Mon livre sur les inventeurs a', '280', 'deux cent quatre-vingts', 'pages.', '« Cent » est suivi de quatre-vingts : pas de s. « Vingt » est multiplié et finit le nombre : quatre-vingts.'),
    N('a8-inv-303', 3, T, 'L\'usine assemble', '1 500', 'mille cinq cents', 'vélos électriques par mois.', '« Mille » ne change jamais. « Cent » est multiplié par cinq et termine le nombre : cinq cents.', { variants: ['quinze cents', 'quinze-cents'] }),
    N('a8-inv-304', 3, T, 'Le musée des inventions expose', '1 200', 'mille deux cents', 'objets anciens.', '« Mille » ne change jamais. « Cent » est multiplié par deux et termine le nombre : deux cents.', { variants: ['douze cents', 'douze-cents'] }),
    N('a8-inv-305', 3, T, 'Pour la fête de la science, la ville installe', '71', 'soixante et onze', 'stands.', 'Pour 71, on écrit « soixante et onze », avec « et » et sans trait d\'union, comme vingt et un. Depuis 1990, on peut aussi écrire soixante-et-onze.'),
    N('a8-inv-306', 3, T, 'Le compteur de la machine indique', '803', 'huit cent trois', 'tours.', '« Cent » est multiplié par huit, mais il est suivi de « trois » : il ne prend pas de s.'),
    N('a8-inv-307', 3, T, 'Le grand salon accueille', '5 090', 'cinq mille quatre-vingt-dix', 'élèves curieux.', '« Mille » ne prend jamais de s. « Vingt » est suivi de « dix » : il ne termine pas le nombre, donc pas de s.'),
    N('a8-inv-308', 3, T, 'Ce vieux moulin à vent tourne depuis', '380', 'trois cent quatre-vingts', 'ans.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt » est multiplié par quatre et finit le nombre : un s.'),
    N('a8-inv-309', 3, T, 'Le robot du musée salue', '4 080', 'quatre mille quatre-vingts', 'visiteurs par semaine.', '« Mille » ne change pas. « Vingt » est multiplié par quatre et termine le nombre : quatre-vingts.'),
    N('a8-inv-310', 3, T, 'Notre maquette de train a', '321', 'trois cent vingt et un', 'rails.', '« Cent » est suivi d\'autres nombres : pas de s. Pour 21, on écrit « vingt et un », avec « et », sans trait d\'union. Depuis 1990, on peut aussi tout relier : trois-cent-vingt-et-un.'),

    // Palier 4 : saisie, pièges (vingt et cent devant mille, grands nombres)
    N('a8-inv-401', 4, T, 'Cette usine fabrique', '80 000', 'quatre-vingt mille', 'ampoules par jour.', '« Vingt » est suivi de « mille » : il ne termine pas le nombre, donc pas de s. « Mille » reste invariable.'),
    N('a8-inv-402', 4, T, 'La grande imprimerie imprime', '480 000', 'quatre cent quatre-vingt mille', 'pages par jour.', 'Ni « cent » ni « vingt » ne terminent le nombre : « mille » les suit. Donc aucun s, et mille ne change pas.'),
    N('a8-inv-403', 4, T, 'Le laboratoire a reçu', '6 200', 'six mille deux cents', 'euros pour son projet.', '« Mille » ne prend jamais de s. « Cent » est multiplié par deux et termine le nombre : deux cents.'),
    N('a8-inv-404', 4, T, 'Chaque année, les usines du monde produisent plus de', '80 000 000', 'quatre-vingts millions', 'de véhicules.', '« Million » est un nom, pas comme « mille » : il prend un s. Devant un nom, « quatre-vingts » garde son s.'),
    N('a8-inv-405', 4, T, 'La lumière parcourt environ', '300 000', 'trois cent mille', 'kilomètres par seconde.', '« Cent » est multiplié par trois, mais il est suivi de « mille » : il ne prend pas de s. Mille reste invariable.'),
    N('a8-inv-406', 4, T, 'Thomas Edison a obtenu', '1 093', 'mille quatre-vingt-treize', 'brevets aux États-Unis.', '« Mille » ne change pas. « Vingt » est suivi de « treize » : il ne termine pas le nombre, donc pas de s.'),
    N('a8-inv-407', 4, T, 'Le club a vendu', '2 080', 'deux mille quatre-vingts', 'billets pour la fête de la science.', '« Mille » ne prend jamais de s. « Vingt » est multiplié par quatre et termine le nombre : quatre-vingts.'),
    N('a8-inv-408', 4, T, 'La tour Eiffel est faite d\'environ', '18 000', 'dix-huit mille', 'pièces de fer.', '« Mille » ne prend jamais de s, même multiplié par dix-huit. Trait d\'union entre « dix » et « huit ».'),
    N('a8-inv-409', 4, T, 'La bibliothèque du laboratoire rassemble', '8 400', 'huit mille quatre cents', 'livres de sciences.', '« Mille » ne change jamais. « Cent » est multiplié par quatre et termine le nombre : quatre cents.'),
    N('a8-inv-410', 4, T, 'Ouvre le grand livre des inventions à la page', '280', 'deux cent quatre-vingt', '.', 'Ici le nombre indique un rang (la deux cent quatre-vingtième page) : « cent » et « vingt » restent sans s.')
  ]);
})();
