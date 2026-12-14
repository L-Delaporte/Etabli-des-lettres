/** Thème voyages : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'voyages';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-voy-101', 1, T, 'Le train de Michel Strogoff est', 'arriver', 'arrivé', 'à Nijni-Novgorod, sur la Volga.', 'Le sujet « le train de Michel Strogoff » est masculin singulier : avec « être », le participe reste « arrivé », sans e ni s.', ['arrivée', 'arrivés', 'arriver']),
    E('a5-voy-102', 1, T, 'Nos deux valises sont', 'rester', 'restées', 'à la consigne de la gare toute la journée.', 'Qui est-ce qui est resté ? « Nos deux valises », féminin pluriel : avec « être », le participe prend -es, restées.', ['resté', 'restés', 'rester']),
    E('a5-voy-103', 1, T, 'Ma cousine est', 'partir', 'partie', 'en randonnée dans les Pyrénées.', 'Le sujet « ma cousine » est féminin singulier : avec « être », le participe prend un e, partie.', ['parti', 'parties', 'partir']),
    E('a5-voy-104', 1, T, 'Les touristes allemands sont', 'monter', 'montés', 'en haut de la tour Eiffel.', 'Le sujet « les touristes allemands » est masculin pluriel : avec « être », le participe prend un s, montés.', ['monté', 'montées', 'monter']),
    E('a5-voy-105', 1, T, 'Ta carte postale est', 'arriver', 'arrivée', 'dans la boîte aux lettres.', 'Qui est-ce qui est arrivé ? « Ta carte postale », féminin singulier : avec « être », on ajoute un e, arrivée.', ['arrivé', 'arrivés', 'arriver']),
    E('a5-voy-106', 1, T, 'Les randonneurs sont', 'descendre', 'descendus', 'du sommet avant la tombée du jour.', 'Le sujet « les randonneurs » est masculin pluriel : avec « être », le participe prend un s, descendus.', ['descendu', 'descendues', 'descendre']),
    E('a5-voy-107', 1, T, 'Ma grand-mère est', 'aller', 'allée', 'au Cambodge pour découvrir les temples d\'Angkor.', 'Le sujet « ma grand-mère » est féminin singulier : avec « être », le participe prend un e, allée.', ['allé', 'allées', 'aller']),
    E('a5-voy-108', 1, T, 'Le petit avion jaune est', 'rester', 'resté', 'deux heures sur la piste de l\'aérodrome.', 'Qui est-ce qui est resté ? « Le petit avion », masculin singulier : avec « être », le participe reste « resté ».', ['restée', 'restés', 'rester']),
    E('a5-voy-109', 1, T, 'Les deux sœurs sont', 'entrer', 'entrées', 'dans la basilique Saint-Pierre de Rome.', 'Le sujet « les deux sœurs » est féminin pluriel : avec « être », le participe prend -es, entrées.', ['entré', 'entrés', 'entrer']),
    E('a5-voy-110', 1, T, 'Mon oncle est', 'revenir', 'revenu', 'du Pérou avec un poncho tissé à la main.', 'Le sujet « mon oncle » est masculin singulier : avec « être », le participe s\'écrit « revenu », sans e ni s.', ['revenue', 'revenus', 'revenir']),

    // Palier 2 : saisie, sujet clair, verbes de mouvement et d'état
    E('a5-voy-201', 2, T, 'Les mouettes sont', 'venir', 'venues', 'jusqu\'au pont du ferry.', 'Le sujet « les mouettes » est féminin pluriel : avec « être », le participe prend -es, venues.'),
    E('a5-voy-202', 2, T, 'Ce matin, Clara est', 'sortir', 'sortie', 'de l\'hôtel très tôt pour voir le lever du soleil.', 'Qui est-ce qui est sorti ? « Clara », une fille, féminin singulier : avec « être », on ajoute un e, sortie.'),
    E('a5-voy-203', 2, T, 'Les passagers du vol pour Montréal sont', 'monter', 'montés', 'à bord à midi.', 'Le sujet est « les passagers », masculin pluriel, et non « vol » : avec « être », le participe prend un s.'),
    E('a5-voy-204', 2, T, 'La montgolfière est', 'descendre', 'descendue', 'doucement au-dessus des vignes.', 'Le sujet « la montgolfière » est féminin singulier : avec « être », le participe prend un e, descendue.'),
    E('a5-voy-205', 2, T, 'Mes parents sont', 'naître', 'nés', 'à Marseille, une grande ville de port.', 'Le sujet « mes parents » est masculin pluriel : avec « être », le participe de « naître » s\'écrit nés.'),
    E('a5-voy-206', 2, T, 'Notre guide, Sofia, est', 'devenir', 'devenue', 'une spécialiste des châteaux de la Loire.', 'Le guide s\'appelle Sofia, c\'est une femme : avec « être », le participe s\'accorde au féminin singulier, devenue.'),
    E('a5-voy-207', 2, T, 'Les trains pour Lyon sont', 'partir', 'partis', 'à l\'heure malgré la neige.', 'Qui est-ce qui est parti ? « Les trains », masculin pluriel : avec « être », le participe prend un s, partis.'),
    E('a5-voy-208', 2, T, 'Les cartes postales de mon frère sont', 'arriver', 'arrivées', 'de Grèce après un long voyage.', 'Le sujet est « les cartes postales », féminin pluriel, et non « mon frère » : le participe prend -es.'),
    E('a5-voy-209', 2, T, 'Après la visite du musée, Paul est', 'retourner', 'retourné', 'à son hôtel.', 'Le sujet « Paul » est masculin singulier : avec « être », le participe reste « retourné », sans e ni s.'),
    E('a5-voy-210', 2, T, 'Les fleurs de cerisier sont', 'tomber', 'tombées', 'sur les allées du parc de Kyoto.', 'Qui est-ce qui est tombé ? « Les fleurs de cerisier », féminin pluriel : avec « être », on ajoute -es.'),

    // Palier 3 : saisie, nous, vous et je, deux sujets
    E('a5-voy-301', 3, T, 'Léo et moi, nous sommes', 'aller', 'allés', 'jusqu\'au sommet du mont Ventoux à vélo.', '« Nous », c\'est Léo et moi : il y a au moins un garçon dans le groupe, donc masculin pluriel, allés.'),
    E('a5-voy-302', 3, T, 'Lina et Zoé, vous êtes', 'partir', 'parties', 'bien tôt pour attraper le premier train !', '« Vous » désigne Lina et Zoé, deux filles : avec « être », le participe se met au féminin pluriel, parties.'),
    E('a5-voy-303', 3, T, 'Je suis', 'rester', 'restée', 'trois jours à Venise, écrit Chloé sur sa carte postale.', 'Qui est « je » ? C\'est Chloé, une fille : avec « être », le participe est au féminin singulier, restée.'),
    E('a5-voy-304', 3, T, 'Ma tante et mon oncle sont', 'revenir', 'revenus', 'enchantés de leur voyage au Maroc.', 'Deux sujets, un féminin et un masculin : ensemble, ils font un masculin pluriel, le participe prend un s.'),
    E('a5-voy-305', 3, T, 'Monsieur Petit, vous êtes', 'arriver', 'arrivé', 'à la gare de Bordeaux : bon séjour !', 'Ce « vous » de politesse désigne un seul homme, monsieur Petit : le participe est au masculin singulier, arrivé.'),
    E('a5-voy-306', 3, T, 'Nous sommes', 'entrer', 'entrées', 'dans la Sagrada Família, racontent fièrement Inès et Nora.', '« Nous », ce sont Inès et Nora, deux filles : avec « être », le participe prend -es, entrées.'),
    E('a5-voy-307', 3, T, 'Ma mère et ma tante sont', 'naître', 'nées', 'dans un petit village des Alpes.', 'Deux sujets, « ma mère » et « ma tante », tous deux féminins : ensemble, féminin pluriel, le participe de « naître » s\'écrit nées.'),
    E('a5-voy-308', 3, T, 'Elles sont', 'venir', 'venues', 'de Montréal pour visiter Paris, ces trois amies québécoises.', '« Elles », ce sont les trois amies, féminin pluriel : avec « être », le participe prend -es, venues.'),
    E('a5-voy-309', 3, T, 'Mon frère et ses amies sont', 'partir', 'partis', 'en croisière sur le Nil.', 'Deux sujets : « mon frère », masculin, et « ses amies », féminin : ensemble, ils font un masculin pluriel, partis.'),
    E('a5-voy-310', 3, T, 'Le car et la voiture sont', 'arriver', 'arrivés', 'ensemble au pied du Mont-Saint-Michel.', 'Un nom masculin, « le car », et un féminin, « la voiture » : ensemble, masculin pluriel, arrivés.'),

    // Palier 4 : saisie, sujet éloigné, inversé ou trompeur
    E('a5-voy-401', 4, T, 'Les moniteurs, après une longue journée sur le glacier, sont', 'descendre', 'descendus', 'jusqu\'au refuge.', 'Le sujet « les moniteurs » est loin du verbe, mais c\'est lui le chef : masculin pluriel, descendus.'),
    E('a5-voy-402', 4, T, 'Chacune des randonneuses est', 'revenir', 'revenue', 'du glacier avec de belles photos.', 'Piège : le sujet est « chacune », féminin singulier, et non « des randonneuses » : le participe prend un seul e, revenue.'),
    E('a5-voy-403', 4, T, 'Ce matin sont', 'arriver', 'arrivées', 'à l\'auberge deux cyclistes italiennes.', 'Le sujet est placé après le verbe : qui est-ce qui est arrivé ? « Deux cyclistes italiennes », féminin pluriel.'),
    E('a5-voy-404', 4, T, 'La famille de mes voisins est', 'partir', 'partie', 'pour un mois au Québec.', 'Le chef est « la famille », féminin singulier, et non « mes voisins » : le participe prend un e, partie.'),
    E('a5-voy-405', 4, T, 'Le groupe de randonneuses est', 'arriver', 'arrivé', 'au sommet avant midi.', 'Le chef est « le groupe », masculin singulier, et non « randonneuses » : le participe reste « arrivé ».'),
    E('a5-voy-406', 4, T, 'Ma cousine et son petit chien sont', 'monter', 'montés', 'dans le téléphérique de Chamonix.', 'Un nom féminin, « ma cousine », et un masculin, « son petit chien » : ensemble, masculin pluriel, montés.'),
    E('a5-voy-407', 4, T, 'Nous sommes', 'naître', 'nés', 'tous les deux à Dakar, disent Moussa et son frère.', '« Nous », ce sont Moussa et son frère, deux garçons : le participe de « naître » est au masculin pluriel, nés.'),
    E('a5-voy-408', 4, T, 'La lettre de mes deux cousins est', 'arriver', 'arrivée', 'de Tokyo ce matin.', 'Le chef est « la lettre », féminin singulier, et non « mes deux cousins » : le participe prend un e, arrivée.'),
    E('a5-voy-409', 4, T, 'C\'est nous qui sommes', 'arriver', 'arrivées', 'les premières au refuge, s\'écrient Lou et Mia.', '« Qui » reprend « nous », c\'est-à-dire Lou et Mia, deux filles : le participe se met au féminin pluriel, arrivées.'),
    E('a5-voy-410', 4, T, 'Au-dessus des volcans d\'Auvergne est', 'passer', 'passée', 'une montgolfière rouge et jaune.', 'Le sujet est après le verbe : qui est-ce qui est passé ? « Une montgolfière », féminin singulier, passée.')
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, la réponse à « quoi ? » est après le verbe, ou il n'y en a pas
    H('a6-voy-101', 1, T, 'À Pékin, nous avons', 'visiter', 'visité', 'la Cité interdite.', 'Avec « avoir », on ne regarde pas le sujet. Nous avons visité quoi ? « La Cité interdite », placée après : pas d\'accord.', ['visitée', 'visités', 'visiter']),
    H('a6-voy-102', 1, T, 'Mes cousines ont', 'prendre', 'pris', 'le train pour Barcelone.', 'Avec « avoir », jamais d\'accord avec le sujet. Elles ont pris quoi ? « Le train », placé après : pas d\'accord.', ['prises', 'prise', 'prendre']),
    H('a6-voy-103', 1, T, 'Maman a', 'acheter', 'acheté', 'une carte de la ville à la gare.', 'Maman a acheté quoi ? « Une carte », placée après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['achetée', 'achetés', 'acheter']),
    H('a6-voy-104', 1, T, 'Les pilotes ont', 'atterrir', 'atterri', 'sans secousse à Montréal.', 'Avec « avoir », on ne s\'accorde pas avec « les pilotes », et rien ne répond à « quoi ? » : atterri, sans s.', ['atterris', 'atterrie', 'atterrit']),
    H('a6-voy-105', 1, T, 'Comme Stevenson avec Modestine, Julie a', 'marcher', 'marché', 'dans les Cévennes.', 'Avec « avoir », pas d\'accord avec le sujet « Julie », et rien ne répond à « quoi ? » : le participe reste marché.', ['marchée', 'marchés', 'marcher']),
    H('a6-voy-106', 1, T, 'Les voyageurs ont', 'admirer', 'admiré', 'les fjords depuis le pont du bateau.', 'Ils ont admiré quoi ? « Les fjords », placés après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['admirés', 'admirée', 'admirer']),
    H('a6-voy-107', 1, T, 'Lucas a', 'écrire', 'écrit', 'une carte postale à sa grand-mère.', 'Lucas a écrit quoi ? « Une carte postale », placée après : avec « avoir », pas d\'accord, on écrit « écrit ».', ['écrite', 'écrits', 'écrire']),
    H('a6-voy-108', 1, T, 'Ma sœur a', 'photographier', 'photographié', 'les moulins de Kinderdijk, aux Pays-Bas.', 'Elle a photographié quoi ? « Les moulins », placés après le verbe : avec « avoir », pas d\'accord.', ['photographiée', 'photographiés', 'photographier']),
    H('a6-voy-109', 1, T, 'Nous avons', 'dormir', 'dormi', 'dans une yourte en Mongolie.', 'Avec « avoir », pas d\'accord avec « nous », et rien ne répond à « quoi ? » : le participe reste dormi.', ['dormis', 'dormie', 'dormir']),
    H('a6-voy-110', 1, T, 'Les filles ont', 'choisir', 'choisi', 'une auberge au bord du lac.', 'Elles ont choisi quoi ? « Une auberge », placée après : avec « avoir », on n\'accorde pas avec « les filles ».', ['choisies', 'choisie', 'choisir']),

    // Palier 2 : saisie, toujours sans accord
    H('a6-voy-201', 2, T, 'Au marché de Marrakech, Yanis a', 'goûter', 'goûté', 'des dattes délicieuses.', 'Yanis a goûté quoi ? « Des dattes », placées après le verbe : avec « avoir », le participe ne s\'accorde pas.'),
    H('a6-voy-202', 2, T, 'Ces deux voyageuses ont', 'traverser', 'traversé', 'le désert d\'Atacama en jeep.', 'Avec « avoir », jamais d\'accord avec le sujet. Elles ont traversé quoi ? « Le désert », placé après.'),
    H('a6-voy-203', 2, T, 'En Norvège, nous avons', 'voir', 'vu', 'des aurores boréales magnifiques.', 'Nous avons vu quoi ? « Des aurores boréales », placées après le verbe : avec « avoir », pas d\'accord.'),
    H('a6-voy-204', 2, T, 'Léna a', 'remplir', 'rempli', 'sa valise de souvenirs d\'Écosse.', 'Léna a rempli quoi ? « Sa valise », placée après le verbe : avec « avoir », le participe reste rempli.'),
    H('a6-voy-205', 2, T, 'Pendant tout le trajet en téléphérique, les enfants ont', 'rire', 'ri', 'aux éclats.', 'Avec « avoir », pas d\'accord avec « les enfants », et rien ne répond à « quoi ? » : on écrit ri, sans s.'),
    H('a6-voy-206', 2, T, 'Cet été, mes deux cousines ont', 'faire', 'fait', 'le tour de l\'Islande en dix jours.', 'Elles ont fait quoi ? « Le tour de l\'Islande », placé après : avec « avoir », pas d\'accord avec « mes deux cousines ».'),
    H('a6-voy-207', 2, T, 'Mes parents ont', 'louer', 'loué', 'un petit bateau pour visiter les calanques.', 'Ils ont loué quoi ? « Un petit bateau », placé après le verbe : avec « avoir », le participe ne s\'accorde pas.'),
    H('a6-voy-208', 2, T, 'À la gare de Lyon, Sarah a', 'attendre', 'attendu', 'son train sur le quai.', 'Sarah a attendu quoi ? « Son train », placé après le verbe : avec « avoir », le participe reste attendu.'),
    H('a6-voy-209', 2, T, 'Les randonneuses ont', 'cueillir', 'cueilli', 'des myrtilles sur le chemin.', 'Avec « avoir », pas d\'accord avec le sujet. Elles ont cueilli quoi ? « Des myrtilles », placées après.'),
    H('a6-voy-210', 2, T, 'Ma grand-mère a', 'ranger', 'rangé', 'ses cartes postales dans une boîte en fer.', 'Elle a rangé quoi ? « Ses cartes postales », placées après le verbe : avec « avoir », pas d\'accord.'),

    // Palier 3 : saisie, la réponse à « quoi ? » est placée avant (que, l', les) : accord
    H('a6-voy-301', 3, T, 'Les cartes postales que tu as', 'envoyer', 'envoyées', 'sont arrivées hier.', 'Tu as envoyé quoi ? « Que », c\'est-à-dire « les cartes postales », placé avant : accord au féminin pluriel.'),
    H('a6-voy-302', 3, T, 'La valise que j\'ai', 'prendre', 'prise', 'a quatre roues.', 'J\'ai pris quoi ? « Que », qui remplace « la valise », placé avant le verbe : accord au féminin singulier.'),
    H('a6-voy-303', 3, T, 'Ces monuments, nous les avons', 'visiter', 'visités', 'avec un guide passionné.', 'Nous avons visité quoi ? « Les », qui remplace « ces monuments », placé avant : accord au masculin pluriel.'),
    H('a6-voy-304', 3, T, 'Les photos que papa a', 'faire', 'faites', 'au Grand Canyon sont superbes.', 'Papa a fait quoi ? « Que », c\'est-à-dire « les photos », placé avant : accord au féminin pluriel, faites.'),
    H('a6-voy-305', 3, T, 'Cette ville de Suède, je l\'ai', 'découvrir', 'découverte', 'grâce à Nils Holgersson.', 'J\'ai découvert quoi ? « L\' », qui remplace « cette ville », placé avant : accord au féminin singulier.'),
    H('a6-voy-306', 3, T, 'Les montagnes que nous avons', 'gravir', 'gravies', 'dominent la vallée de Chamonix.', 'Nous avons gravi quoi ? « Que », c\'est-à-dire « les montagnes », placé avant : accord au féminin pluriel.'),
    H('a6-voy-307', 3, T, 'Les billets d\'avion, maman les a', 'réserver', 'réservés', 'il y a trois mois.', 'Maman a réservé quoi ? « Les », qui remplace « les billets », placé avant : accord au masculin pluriel.'),
    H('a6-voy-308', 3, T, 'Le train que nous avons', 'prendre', 'pris', 'traverse les Alpes suisses.', 'Nous avons pris quoi ? « Que », c\'est-à-dire « le train », placé avant : accord au masculin singulier, pris.'),
    H('a6-voy-309', 3, T, 'La tour de Pise, nous l\'avons', 'voir', 'vue', 'de très près.', 'Nous avons vu quoi ? « L\' », qui remplace « la tour de Pise », placé avant : accord au féminin singulier, vue.'),
    H('a6-voy-310', 3, T, 'Les amis que j\'ai', 'rencontrer', 'rencontrés', 'à Dublin m\'écrivent souvent.', 'J\'ai rencontré qui ? « Que », c\'est-à-dire « les amis », placé avant : accord au masculin pluriel.'),

    // Palier 4 : saisie, accord avec la réponse placée avant, dans des phrases plus longues
    H('a6-voy-401', 4, T, 'Quelle belle randonnée nous avons', 'faire', 'faite', 'hier dans les Vosges !', 'Nous avons fait quoi ? « Quelle belle randonnée », placée avant le verbe : accord au féminin singulier.'),
    H('a6-voy-402', 4, T, 'Les lettres que ma correspondante japonaise m\'a', 'écrire', 'écrites', 'sont pleines de dessins.', 'Elle a écrit quoi ? « Que », c\'est-à-dire « les lettres », placé avant : accord au féminin pluriel, écrites.'),
    H('a6-voy-403', 4, T, 'Les souvenirs que mes cousins nous ont', 'offrir', 'offerts', 'viennent du Mexique.', 'Ils ont offert quoi ? « Que », c\'est-à-dire « les souvenirs », placé avant : accord au masculin pluriel.'),
    H('a6-voy-404', 4, T, 'Cette chanson portugaise, ma grand-mère nous l\'a', 'apprendre', 'apprise', 'pendant le voyage.', 'Elle a appris quoi ? « L\' », qui remplace « cette chanson », placé avant : accord au féminin singulier.'),
    H('a6-voy-405', 4, T, 'Les cyclistes que nous avons croisés hier ont', 'parcourir', 'parcouru', 'les routes de la côte croate.', 'Piège : le « que » va avec « croisés ». Ils ont parcouru quoi ? « Les routes », placées après le verbe : pas d\'accord.'),
    H('a6-voy-406', 4, T, 'Les cartes de randonnée que mon père a', 'acheter', 'achetées', 'à l\'office de tourisme sont très précises.', '« Que » remplace « les cartes », et non « randonnée » : placé avant le verbe, il donne un féminin pluriel.'),
    H('a6-voy-407', 4, T, 'Des paysages comme ceux de Patagonie, j\'en ai', 'peindre', 'peint', 'beaucoup dans mon carnet de voyage.', 'Piège : avec « en » placé avant, le participe ne s\'accorde pas, car « en » n\'a ni genre ni nombre : j\'en ai peint.'),
    H('a6-voy-408', 4, T, 'La petite auberge que Lina et Tom avaient', 'choisir', 'choisie', 'donne sur le port.', 'On ne regarde pas le sujet « Lina et Tom ». Ils avaient choisi quoi ? « Que », la petite auberge : féminin singulier.'),
    H('a6-voy-409', 4, T, 'Le pont et la tour que nous avons', 'admirer', 'admirés', 'datent du Moyen Âge.', '« Que » remplace « le pont et la tour », un masculin et un féminin, placés avant : accord au masculin pluriel.'),
    H('a6-voy-410', 4, T, 'Quelles villes d\'Italie avez-vous', 'préférer', 'préférées', '?', 'Vous avez préféré quoi ? « Quelles villes », placées avant le verbe : accord au féminin pluriel, préférées.')
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples et couleurs venant d'un nom
    K('a7-voy-101', 1, T, 'À Londres, les bus à deux étages sont', 'rouge', 'rouges', 'et très connus.', '« Rouge » est une couleur simple : elle s\'accorde avec « les bus », masculin pluriel, et prend un s.', ['rouge', 'rougent', 'rougies']),
    K('a7-voy-102', 1, T, 'Sur les îles grecques, les petites maisons sont', 'blanc', 'blanches', 'avec des volets bleus.', '« Blanc » s\'accorde avec « les petites maisons », féminin pluriel : au féminin, il devient blanche, ici blanches.', ['blancs', 'blanche', 'blanc']),
    K('a7-voy-103', 1, T, 'Au marché de Bangkok, j\'ai acheté des sandales', 'turquoise', 'turquoise', 'pour la plage.', '« Turquoise » est d\'abord le nom d\'une pierre : cette couleur vient d\'un nom et ne s\'accorde pas avec « sandales ».', ['turquoises', 'turquoisent', 'turquoisées']),
    K('a7-voy-104', 1, T, 'En Provence, la lavande forme de longues bandes', 'violet', 'violettes', 'sous le soleil.', '« Violet » est une couleur simple : elle s\'accorde avec « bandes », féminin pluriel, et double son t : violettes.', ['violets', 'violet', 'violette']),
    K('a7-voy-105', 1, T, 'Les guides du safari portent des chemises', 'kaki', 'kaki', 'et des chapeaux de toile.', '« Kaki » vient d\'un nom, comme orange ou marron : cette couleur ne s\'accorde pas avec « des chemises ».', ['kakis', 'kakies', 'kakie']),
    K('a7-voy-106', 1, T, 'À la plage, nous avons loué des transats', 'bleu', 'bleus', 'et blancs.', '« Bleu » est une couleur simple : il s\'accorde avec « des transats », masculin pluriel, et prend un s.', ['bleu', 'bleue', 'bleues']),
    K('a7-voy-107', 1, T, 'Mon carnet de voyage a une couverture', 'vert', 'verte', 'et un élastique.', '« Vert » est une couleur simple : elle s\'accorde avec « une couverture », féminin singulier, et prend un e.', ['vert', 'verts', 'vertes']),
    K('a7-voy-108', 1, T, 'Dans le désert marocain, nous avons dormi sous des tentes', 'crème', 'crème', '.', '« Crème » est d\'abord un nom, celui de la crème du lait : cette couleur ne s\'accorde pas avec « des tentes ».', ['crèmes', 'crémes', 'crèment']),
    K('a7-voy-109', 1, T, 'Sur les cartes postales de Paris, on voit souvent des toits', 'gris', 'gris', 'et des cheminées.', '« Gris » est une couleur simple qui s\'accorde avec « des toits », masculin pluriel : il finit déjà par s, gris.', ['grises', 'grise', 'grisent']),
    K('a7-voy-110', 1, T, 'Au Japon, beaucoup d\'écoliers portent des cartables', 'noir', 'noirs', 'ou rouges.', '« Noir » est une couleur simple : il s\'accorde avec « des cartables », masculin pluriel, et prend un s.', ['noir', 'noire', 'noires']),

    // Palier 2 : saisie, couleurs simples et couleurs venant d'un nom
    K('a7-voy-201', 2, T, 'À Amsterdam, nous avons loué des vélos', 'orange', 'orange', 'pour visiter la ville.', '« Orange » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des vélos ».'),
    K('a7-voy-202', 2, T, 'Les gondoles de Venise sont', 'noir', 'noires', 'et glissent sur les canaux.', '« Noir » est une couleur simple : elle s\'accorde avec « les gondoles », féminin pluriel, et prend -es.'),
    K('a7-voy-203', 2, T, 'Les vieux tramways de Lisbonne sont', 'jaune', 'jaunes', 'et grimpent les collines.', '« Jaune » est une couleur simple : elle s\'accorde avec « les vieux tramways », masculin pluriel, et prend un s.'),
    K('a7-voy-204', 2, T, 'Dans le Sahara, les dunes paraissent', 'ocre', 'ocre', 'au coucher du soleil.', '« Ocre » est d\'abord le nom d\'une terre colorée : cette couleur vient d\'un nom et ne s\'accorde pas avec « les dunes ».'),
    K('a7-voy-205', 2, T, 'Mon petit frère a une valise', 'bleu', 'bleue', 'avec des roues qui clignotent.', '« Bleu » est une couleur simple : elle s\'accorde avec « une valise », féminin singulier, et prend un e.'),
    K('a7-voy-206', 2, T, 'Le long de la plage, on loue des parasols', 'citron', 'citron', 'et des chaises longues.', '« Citron » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des parasols ».'),
    K('a7-voy-207', 2, T, 'En août, les landes d\'Écosse se couvrent de bruyères', 'violet', 'violettes', '.', '« Violet » s\'accorde avec « bruyères », féminin pluriel : au féminin, il double son t, violettes.'),
    K('a7-voy-208', 2, T, 'Au bord du lac, les cabanes des pêcheurs sont', 'brun', 'brunes', 'et en bois.', '« Brun » est une couleur simple : elle s\'accorde avec « les cabanes », féminin pluriel, et prend -es.'),
    K('a7-voy-209', 2, T, 'Ma tante m\'a rapporté du Pérou des bonnets', 'marron', 'marron', 'en laine d\'alpaga.', '« Marron » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des bonnets ».'),
    K('a7-voy-210', 2, T, 'Les petites barques du port de Collioure sont', 'vert', 'vertes', 'et jaunes.', '« Vert » est une couleur simple : elle s\'accorde avec « les petites barques », féminin pluriel, et prend -es.'),

    // Palier 3 : saisie, rose, mauve, pourpre, fauve et écarlate, et d'autres couleurs venant d'un nom
    K('a7-voy-301', 3, T, 'Au Japon, au printemps, les allées des parcs se couvrent de pétales', 'rose', 'roses', '.', '« Rose » vient d\'une fleur, mais il fait partie des couleurs qui s\'accordent : avec « pétales », il prend un s.'),
    K('a7-voy-302', 3, T, 'Autour de l\'île de Malte, la mer prend des reflets', 'émeraude', 'émeraude', 'près des rochers.', '« Émeraude » est le nom d\'une pierre précieuse : cette couleur vient d\'un nom et ne s\'accorde pas avec « reflets ».'),
    K('a7-voy-303', 3, T, 'Les avions de cette compagnie ont des ailes', 'argent', 'argent', 'qui brillent dans le ciel.', '« Argent » est le nom d\'un métal : cette couleur vient d\'un nom et ne s\'accorde pas avec « des ailes ».'),
    K('a7-voy-304', 3, T, 'Pendant le safari, nous avons observé des antilopes', 'fauve', 'fauves', 'dans les hautes herbes.', '« Fauve » fait partie des couleurs qui s\'accordent, comme rose et mauve : avec « des antilopes », il prend un s.'),
    K('a7-voy-305', 3, T, 'Au Rajasthan, les danseuses portent des voiles', 'écarlate', 'écarlates', 'et dorés.', '« Écarlate » fait partie des couleurs qui s\'accordent : avec « des voiles », masculin pluriel, il prend un s.'),
    K('a7-voy-306', 3, T, 'Le soir, les montagnes du Colorado deviennent', 'mauve', 'mauves', 'à l\'horizon.', '« Mauve » vient d\'une fleur, mais il s\'accorde quand même : avec « les montagnes », il prend un s.'),
    K('a7-voy-307', 3, T, 'En automne, dans les vignes de Bourgogne, les feuilles deviennent', 'pourpre', 'pourpres', '.', '« Pourpre » fait partie des couleurs qui s\'accordent, comme rose : avec « les feuilles », il prend un s.'),
    K('a7-voy-308', 3, T, 'Au marché flottant de Bangkok, les vendeuses nouent des foulards', 'safran', 'safran', 'autour de leur tête.', '« Safran » est le nom d\'une épice : cette couleur vient d\'un nom et ne s\'accorde pas avec « des foulards ».'),
    K('a7-voy-309', 3, T, 'Les bagages des passagers de première classe portent des étiquettes', 'or', 'or', '.', '« Or » est le nom d\'un métal précieux : cette couleur vient d\'un nom et ne s\'accorde pas avec « des étiquettes ».'),
    K('a7-voy-310', 3, T, 'En Norvège, les maisons de bois des pêcheurs, alignées le long du fjord, sont', 'rouge', 'rouges', '.', 'Le nom qui commande est « les maisons », loin de la couleur : « rouge », couleur simple, s\'accorde au féminin pluriel.'),

    // Palier 4 : saisie, couleurs composées et pièges
    K('a7-voy-401', 4, T, 'Dans les calanques de Marseille, l\'eau a des reflets', 'bleu clair', 'bleu clair', 'et transparents.', 'Une couleur faite de deux mots, comme « bleu clair », ne s\'accorde pas, même avec « des reflets ».'),
    K('a7-voy-402', 4, T, 'Les wagons du vieux train des Andes sont', 'vert foncé', 'vert foncé', 'et rouges.', '« Vert foncé » est une couleur de deux mots : elle reste invariable, même avec « les wagons ».'),
    K('a7-voy-403', 4, T, 'Les gardes du palais de Buckingham portent des vestes', 'rouge vif', 'rouge vif', 'et de hauts bonnets noirs.', '« Rouge vif » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des vestes ».'),
    K('a7-voy-404', 4, T, 'Les valises de mes parents sont', 'gris perle', 'gris perle', 'avec des poignées noires.', '« Gris perle » est une couleur faite de deux mots : elle reste invariable, même avec « les valises ».'),
    K('a7-voy-405', 4, T, 'À Copenhague, les maisons du port sont jaunes, bleues ou', 'rouge', 'rouges', '.', 'Chaque couleur simple s\'accorde à part avec « les maisons », féminin pluriel : rouges prend un s.'),
    K('a7-voy-406', 4, T, 'Les hôtesses de l\'air portent des uniformes', 'bleu marine', 'bleu marine', 'et des foulards blancs.', '« Bleu marine » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des uniformes ».'),
    K('a7-voy-407', 4, T, 'En Islande, nos chevaux de randonnée avaient des crinières', 'marron clair', 'marron clair', '.', '« Marron clair » réunit deux pièges : une couleur venant d\'un nom et une couleur de deux mots. Aucun accord.'),
    K('a7-voy-408', 4, T, 'Au Brésil, nous avons vu des perroquets aux plumes', 'bleu', 'bleues', 'et jaunes.', '« Bleu » et « jaune » sont deux couleurs séparées : chacune s\'accorde avec « plumes », féminin pluriel.'),
    K('a7-voy-409', 4, T, 'Dans ce jardin de Lisbonne, les bancs sont', 'vert pomme', 'vert pomme', '.', '« Vert pomme » est une couleur faite de deux mots, dont un fruit : elle reste invariable avec « les bancs ».'),
    K('a7-voy-410', 4, T, 'Le soir, au-dessus de la baie d\'Along, le ciel se remplit de nuages roses et', 'orange', 'orange', '.', '« Roses » s\'accorde, mais « orange » vient du nom d\'un fruit : il ne s\'accorde pas avec « nuages ».')
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt, cent et mille
    N('a8-voy-101', 1, T, 'Le TGV peut rouler à plus de', '300', 'trois cents', 'kilomètres à l\'heure.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.', ['trois cent', 'trois cens', 'troi cents']),
    N('a8-voy-102', 1, T, 'La tour Eiffel mesure environ', '330', 'trois cent trente', 'mètres de haut.', '« Cent » est multiplié par trois, mais il est suivi de « trente » : il ne prend pas de s.', ['trois cents trente', 'trois cent trentes', 'trois cents-trente']),
    N('a8-voy-103', 1, T, 'Dans le roman de Jules Verne, Phileas Fogg fait le tour du monde en', '80', 'quatre-vingts', 'jours.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatres-vingts', 'quatre vingts']),
    N('a8-voy-104', 1, T, 'Ce gros avion transporte', '500', 'cinq cents', 'passagers.', '« Cent » est multiplié par cinq et termine le nombre : il prend un s, cinq cents.', ['cinq cent', 'cinqs cents', 'cinq cens']),
    N('a8-voy-105', 1, T, 'La Grande Muraille de Chine mesure plus de', '20 000', 'vingt mille', 'kilomètres de long.', '« Mille » ne prend jamais de s. « Vingt » est suivi de « mille » : il ne termine pas le nombre, pas de s.', ['vingt milles', 'vingts mille', 'vingts milles']),
    N('a8-voy-106', 1, T, 'Le car de la colonie a parcouru', '92', 'quatre-vingt-douze', 'kilomètres avant la pause.', '« Vingt » est suivi d\'un autre nombre, « douze » : il ne prend pas de s, quatre-vingt-douze.', ['quatre-vingts-douze', 'quatres-vingt-douze', 'quatre-vingt douze']),
    N('a8-voy-107', 1, T, 'Notre hôtel à Prague compte', '205', 'deux cent cinq', 'chambres.', '« Cent » est multiplié par deux, mais il est suivi de « cinq » : il ne termine pas le nombre, pas de s.', ['deux cents cinq', 'deux cent cinqs', 'deux cents-cinq']),
    N('a8-voy-108', 1, T, 'Le mont Blanc mesure plus de', '4 000', 'quatre mille', 'mètres.', '« Mille » ne prend jamais de s, même multiplié par quatre : quatre mille.', ['quatre milles', 'quatres mille', 'quatres milles']),
    N('a8-voy-109', 1, T, 'Dans ce train de nuit, il y a', '71', 'soixante et onze', 'couchettes.', 'Pour 71, on dit « soixante et onze » : le petit mot « et » remplace le trait d\'union (depuis 1990, on peut aussi écrire soixante-et-onze), et rien ne prend de s.', ['soixante-onze', 'soixantes et onze', 'soixante et onzes']),
    N('a8-voy-110', 1, T, 'Mon carnet de voyage compte déjà', '100', 'cent', 'pages remplies de dessins.', '« Cent » tout seul n\'est pas multiplié : il ne prend pas de s, et on ne dit pas « un cent ».', ['cents', 'un cent', 'cens']),

    // Palier 2 : saisie, nombres courants avec vingt, cent et mille
    N('a8-voy-201', 2, T, 'Les deux tours de Notre-Dame de Paris mesurent', '69', 'soixante-neuf', 'mètres de haut.', 'On met un trait d\'union entre les nombres plus petits que cent : soixante-neuf, sans s.'),
    N('a8-voy-202', 2, T, 'Notre randonnée dans les Vosges fait', '28', 'vingt-huit', 'kilomètres.', '« Vingt » est suivi de « huit » : il ne prend pas de s, et un trait d\'union relie les deux mots.'),
    N('a8-voy-203', 2, T, 'Ce bateau-mouche peut accueillir', '400', 'quatre cents', 'passagers sur la Seine.', '« Cent » est multiplié par quatre et termine le nombre : il prend un s, quatre cents.'),
    N('a8-voy-204', 2, T, 'Mon grand-père a collectionné', '1 000', 'mille', 'cartes postales du monde entier.', '« Mille » ne prend jamais de s, et on ne dit pas « un mille » : on écrit simplement mille.'),
    N('a8-voy-205', 2, T, 'La gare de Shinjuku, à Tokyo, a plus de', '200', 'deux cents', 'sorties.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.'),
    N('a8-voy-206', 2, T, 'Le pont du Gard a été construit par les Romains il y a près de', '2 000', 'deux mille', 'ans.', '« Mille » ne prend jamais de s, même quand il est multiplié par deux : deux mille.'),
    N('a8-voy-207', 2, T, 'Dans notre groupe de voyage, il y a', '81', 'quatre-vingt-un', 'touristes.', '« Vingt » est suivi de « un » : pas de s. Pour 81, on ne met pas « et » : quatre-vingt-un.'),
    N('a8-voy-208', 2, T, 'Pour monter en haut de l\'Arc de triomphe, il faut gravir', '284', 'deux cent quatre-vingt-quatre', 'marches.', '« Cent » est suivi de « quatre-vingt-quatre » et « vingt » de « quatre » : ni l\'un ni l\'autre ne prend de s.'),
    N('a8-voy-209', 2, T, 'Ce paquebot accueille', '3 600', 'trois mille six cents', 'passagers.', '« Mille » ne prend jamais de s. « Cent », multiplié par six et à la fin du nombre, prend un s.'),
    N('a8-voy-210', 2, T, 'Jusqu\'au deuxième étage de la tour Eiffel, on gravit', '674', 'six cent soixante-quatorze', 'marches.', '« Cent » est multiplié par six, mais suivi de « soixante-quatorze » : il ne prend pas de s.'),

    // Palier 3 : saisie, grands nombres
    N('a8-voy-301', 3, T, 'Le Transsibérien parcourt environ', '9 288', 'neuf mille deux cent quatre-vingt-huit', 'kilomètres entre Moscou et Vladivostok.', '« Mille » est invariable ; « cent » et « vingt » sont suivis d\'autres nombres : ni l\'un ni l\'autre ne prend de s.'),
    N('a8-voy-302', 3, T, 'Le château de Chambord compte', '426', 'quatre cent vingt-six', 'pièces.', '« Cent » est multiplié par quatre, mais suivi de « vingt-six » : il ne prend pas de s.'),
    N('a8-voy-303', 3, T, 'Notre avion vole à', '880', 'huit cent quatre-vingts', 'kilomètres à l\'heure.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt », multiplié par quatre et à la fin, prend un s.'),
    N('a8-voy-304', 3, T, 'La ville de Venise est bâtie sur', '118', 'cent dix-huit', 'petites îles.', '« Cent » n\'est pas multiplié : pas de s. Un trait d\'union relie « dix » et « huit », plus petits que cent.'),
    N('a8-voy-305', 3, T, 'Le sommet de l\'Everest culmine à', '8 849', 'huit mille huit cent quarante-neuf', 'mètres.', '« Mille » ne prend jamais de s, et « cent » est suivi de « quarante-neuf » : il n\'en prend pas non plus.'),
    N('a8-voy-306', 3, T, 'Le musée du Louvre expose environ', '35 000', 'trente-cinq mille', 'œuvres d\'art.', 'Un trait d\'union relie « trente » et « cinq », et « mille » ne prend jamais de s : trente-cinq mille.'),
    N('a8-voy-307', 3, T, 'Le car a roulé', '380', 'trois cent quatre-vingts', 'kilomètres jusqu\'à la mer.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt », multiplié par quatre et à la fin, prend un s.'),
    N('a8-voy-308', 3, T, 'Ce trek au Népal grimpe jusqu\'à', '5 200', 'cinq mille deux cents', 'mètres d\'altitude.', '« Mille » ne prend jamais de s. « Cent », multiplié par deux et à la fin du nombre, prend un s.'),
    N('a8-voy-309', 3, T, 'Ma correspondante habite à', '1 280', 'mille deux cent quatre-vingts', 'kilomètres de chez moi.', '« Mille » est invariable, « cent » est suivi d\'autres nombres, mais « vingt » finit le nombre : quatre-vingts.', { variants: ['douze cent quatre-vingts', 'douze-cent-quatre-vingts'] }),
    N('a8-voy-310', 3, T, 'Pendant le voyage, nous avons pris', '297', 'deux cent quatre-vingt-dix-sept', 'photos.', '« Cent » est suivi d\'autres nombres, et « vingt » de « dix-sept » : ni l\'un ni l\'autre ne prend de s.'),

    // Palier 4 : saisie, pièges (vingt et cent devant mille, cent un, vingt et un mille)
    N('a8-voy-401', 4, T, 'Ce grand aéroport accueille', '80 000', 'quatre-vingt mille', 'voyageurs chaque jour.', '« Vingt » est multiplié par quatre, mais il est suivi de « mille » : il ne termine pas le nombre, pas de s.'),
    N('a8-voy-402', 4, T, 'Ce festival de cerfs-volants accueille', '200 000', 'deux cent mille', 'visiteurs chaque année.', '« Cent » est multiplié par deux, mais il est suivi de « mille » : il ne prend pas de s, deux cent mille.'),
    N('a8-voy-403', 4, T, 'Le chemin qui monte au monastère compte', '101', 'cent un', 'marches.', '« Cent » n\'est pas multiplié : pas de s. Après cent, on ne met pas « et » : on écrit « cent un ».'),
    N('a8-voy-404', 4, T, 'Le guide de Rome raconte la visite du Colisée à la page', '200', 'deux cent', '.', 'Piège : ici, le nombre indique un rang (la deux-centième page) : « cent » ne prend pas de s, page deux cent.'),
    N('a8-voy-405', 4, T, 'Cette grande gare voit passer', '21 000', 'vingt et un mille', 'trains par mois.', 'On écrit « vingt et un » avec « et », sans s. « Mille » ne prend jamais de s : vingt et un mille.'),
    N('a8-voy-406', 4, T, 'Au dernier étage de l\'hôtel, notre chambre porte le numéro', '300', 'trois cent', '.', 'Piège : « numéro trois cent » indique un rang (la trois-centième chambre) : « cent » ne prend pas de s.'),
    N('a8-voy-407', 4, T, 'Cet été, nous avons parcouru', '1 480', 'mille quatre cent quatre-vingts', 'kilomètres en train à travers l\'Europe.', '« Mille » ne change pas et « cent » est suivi d\'autres nombres, mais « vingt » finit le nombre : quatre-vingts.'),
    N('a8-voy-408', 4, T, 'En Tanzanie, le Kilimandjaro culmine à', '5 895', 'cinq mille huit cent quatre-vingt-quinze', 'mètres.', '« Mille » est invariable. « Cent » et « vingt » sont suivis d\'autres nombres : aucun des deux ne prend de s.'),
    N('a8-voy-409', 4, T, 'Plus de', '300 000', 'trois cent mille', 'personnes visitent ce château chaque été.', '« Cent » est multiplié par trois, mais il est suivi de « mille » : il ne prend pas de s, trois cent mille.'),
    N('a8-voy-410', 4, T, 'Le Grand Canyon atteint près de', '1 800', 'mille huit cents', 'mètres de profondeur.', '« Mille » ne prend jamais de s, et on ne dit pas « un mille ». « Cent », multiplié par huit et à la fin, prend un s.', { variants: ['dix-huit cents', 'dix-huit-cents'] })
  ]);
})();
