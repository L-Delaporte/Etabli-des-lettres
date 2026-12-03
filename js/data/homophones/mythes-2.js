/** Thème mythes : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'mythes';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-myt-101', 1, T, 'Hermès attache', 'ses', 'sandales ailées et son casque pour porter un message.', 'On dirait « sa sandale », comme « son casque » : les sandales sont à Hermès, ce sont les siennes. On écrit « ses ».'),
    CS('h5-myt-102', 1, T, 'La déesse Isis déploie', 'ses', 'ailes et son voile sur Horus.', 'Au singulier, on dirait « son aile », comme « son voile » : ce sont les ailes d\'Isis. C\'est « ses ».'),
    CS('h5-myt-103', 1, T, 'Le dieu Thor attelle', 'ses', 'deux chèvres à son char.', 'On dirait « sa chèvre », comme « son char » : les chèvres sont à Thor, ce sont les siennes. On écrit « ses ».'),
    CS('h5-myt-104', 1, T, '', 'Ces', 'pommes d\'or que tu vois là viennent du jardin des Hespérides.', 'On montre les pommes du doigt, celles que tu vois là. Au singulier, on dirait « cette pomme » : c\'est « ces ».'),
    CS('h5-myt-105', 1, T, 'Au musée, admire', 'ces', 'statues-ci : elles représentent les neuf Muses.', 'On montre des statues précises, celles-ci. Au singulier, on dirait « cette statue-ci » : on écrit « ces ».'),
    CS('h5-myt-106', 1, T, 'Dans', 'ces', 'temples-là, les Égyptiens honoraient le dieu Râ.', 'On montre des temples précis, ceux-là. Au singulier, on dirait « ce temple-là » : c\'est donc « ces ».'),
    CS('h5-myt-107', 1, T, 'Regarde ce cheval blanc avec des ailes :', 'c\'est', 'Pégase !', 'On peut dire « cela est Pégase » : on présente le cheval ailé, c\'est donc « c\'est ».'),
    CS('h5-myt-108', 1, T, '', 'C\'est', 'Poséidon qui règne sur les mers dans la mythologie grecque.', 'On peut dire « cela est Poséidon qui règne sur les mers » : on présente le dieu, donc « c\'est ».'),
    CS('h5-myt-109', 1, T, 'Après son long voyage, Ulysse', 's\'est', 'enfin reposé sur son île d\'Ithaque.', 'Avec « je », on dirait « je me suis reposé » : c\'est le verbe « se reposer », donc « s\'est ».'),
    CS('h5-myt-110', 1, T, 'Pour guider Ulysse, la déesse Athéna', 's\'est', 'déguisée en jeune berger.', 'C\'est le verbe « se déguiser » : avec « je », on dirait « je me suis déguisé ». On écrit « s\'est ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-myt-201', 2, T, 'Ce dieu à tête de faucon,', 'c\'est', 'Horus, le fils d\'Isis.', 'On peut dire « cela est Horus » : on présente le dieu au faucon, c\'est donc « c\'est ».'),
    CE('h5-myt-202', 2, T, '', 'C\'est', 'sur le mont Olympe que vivent les dieux grecs.', 'On peut dire « cela est sur le mont Olympe que… » : ça marche, on écrit donc « c\'est ».'),
    CE('h5-myt-203', 2, T, 'Le trésor préféré de Thor,', 'c\'est', 'son marteau magique, Mjöllnir.', 'On peut dire « le trésor de Thor, cela est son marteau » : on le présente, donc « c\'est ».'),
    CE('h5-myt-204', 2, T, 'Le jour de sa naissance, le petit Hermès', 's\'est', 'glissé hors de son berceau.', 'Avec « je », on dirait « je me suis glissé » : c\'est le verbe « se glisser », donc « s\'est ».'),
    CE('h5-myt-205', 2, T, 'Au terme de sa longue vie, le phénix', 's\'est', 'envolé dans un éclat de lumière dorée.', 'C\'est le verbe « s\'envoler » : on dirait « je me suis envolé ». On écrit donc « s\'est ».'),
    CE('h5-myt-206', 2, T, 'Grâce à ses sandales ailées, Persée', 's\'est', 'élancé dans le ciel.', 'Avec « je », on dirait « je me suis élancé » : c\'est le verbe « s\'élancer », donc « s\'est ».'),
    CE('h5-myt-207', 2, T, 'Le vieux dieu Odin', 'sait', 'déchiffrer les runes, les lettres magiques du Nord.', 'On peut dire « Odin savait déchiffrer les runes » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-myt-208', 2, T, 'Le sage centaure Chiron', 'sait', 'soigner les blessures avec des plantes.', 'On peut dire « Chiron savait soigner les malades » : c\'est le verbe savoir, on écrit « sait ».'),
    CE('h5-myt-209', 2, T, 'Apollon joue de la lyre pour', 'ses', 'amies les Muses et pour sa sœur Artémis.', 'On dirait « son amie », comme « sa sœur » : ce sont les amies d\'Apollon, les siennes. On écrit « ses ».'),
    CE('h5-myt-210', 2, T, 'Odin voyage avec', 'ses', 'deux corbeaux et son cheval à huit pattes.', 'On dirait « son corbeau », comme « son cheval » : ce sont les corbeaux d\'Odin, les siens. C\'est « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-myt-301', 3, T, 'Le dieu Thot, scribe infatigable des dieux, consigne dans', 'ses', 'rouleaux de papyrus le jugement des morts.', 'Le mot est loin de « Thot », mais au singulier on dirait « son rouleau » : les rouleaux sont à Thot, les siens. On écrit « ses ».'),
    CS('h5-myt-302', 3, T, 'Tu aperçois, perchés sur les colonnes du temple,', 'ces', 'oiseaux aux grands yeux ronds ? Ce sont des chouettes, l\'animal d\'Athéna.', 'On montre les oiseaux qu\'on aperçoit. Au singulier, on dirait « cet oiseau » : ce ne sont pas « les siens ». C\'est « ces ».'),
    CS('h5-myt-303', 3, T, 'Ce qu\'Ulysse redoute le plus en approchant de l\'île des sirènes,', 'c\'est', 'leur chant envoûtant.', 'Ce qui est redouté vient d\'abord, puis on le présente : « cela est leur chant ». On écrit « c\'est ».'),
    CS('h5-myt-304', 3, T, 'Ce matin encore, après avoir vaincu durant la nuit le serpent Apophis, le dieu Râ', 's\'est', 'levé à l\'horizon dans sa barque dorée.', 'Le verbe arrive tard dans la phrase. Avec « je », on dirait « je me suis levé » : c\'est le verbe « se lever », donc « s\'est ».'),
    CS('h5-myt-305', 3, T, '', 'Ces', 'colonnes gigantesques, aujourd\'hui couchées dans l\'herbe, soutenaient jadis le temple de Zeus à Olympie.', 'On désigne des colonnes précises, celles qu\'on voit dans l\'herbe. Au singulier, on dirait « cette colonne » : c\'est « ces ».'),
    CE('h5-myt-306', 3, T, 'Ce que garde nuit et jour le dieu Heimdall,', 'c\'est', 'le Bifröst, le pont arc-en-ciel qui mène à Asgard.', 'Le sujet « Heimdall » est inversé, après le verbe « garde ». Puis on présente ce qu\'il garde : « cela est le Bifröst ». C\'est « c\'est ».'),
    CE('h5-myt-307', 3, T, 'Lorsque sa fille Perséphone est remontée des Enfers, Déméter', 's\'est', 'réjouie, et la terre a refleuri.', '« Est remontée » n\'a pas de « se ». Ici, c\'est le verbe « se réjouir » : on dirait « je me suis réjoui ». On écrit « s\'est ».'),
    CE('h5-myt-308', 3, T, 'Habile entre toutes, la tisseuse Arachné', 'sait', 'mêler sur sa toile des fils si fins qu\'elle ose défier Athéna.', 'On peut dire « Arachné savait mêler des fils » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-myt-309', 3, T, 'Au fond de sa forge brûlante, Héphaïstos martèle sans relâche le bronze et polit', 'ses', 'chefs-d\'œuvre destinés aux dieux.', 'Au singulier, on dirait « son chef-d\'œuvre » : ce sont ceux d\'Héphaïstos, les siens. On écrit « ses ».'),
    CE('h5-myt-310', 3, T, '', 'C\'est', 'à Prométhée, puni ensuite par Zeus, que les humains doivent, selon la légende, le don du feu.', 'On peut dire « cela est à Prométhée que les humains doivent le feu » : la phrase met le héros en valeur, donc « c\'est ».'),

    // Palier 4 : pièges
    CE('h5-myt-401', 4, T, 'C\'est jour de fête sur l\'Olympe : Héra', 's\'est', 'parée de ses plus beaux bijoux.', 'Le premier « c\'est » veut dire « cela est ». Le second vient de « se parer » (je me suis paré) : « s\'est ».'),
    CS('h5-myt-402', 4, T, 'Ses ailes repliées, le cheval Pégase regarde', 'ces', 'nuages-là avec envie.', '« Ses ailes » sont à Pégase. Mais on montre les nuages-là : au singulier, « ce nuage-là ». C\'est « ces ».'),
    CE('h5-myt-403', 4, T, 'Thor', 'sait', 'que c\'est son marteau qui fait gronder le tonnerre.', 'On peut dire « Thor savait que… » : c\'est le verbe savoir, donc « sait ». Plus loin, « c\'est » veut dire « cela est ».'),
    CS('h5-myt-404', 4, T, 'Ces colliers brillent : Freyja les range avec', 'ses', 'bijoux, dans son coffre d\'or.', '« Ces » montre les colliers. Ici, on dirait « son bijou », comme « son coffre » : ce sont ceux de Freyja, « ses ».'),
    CE('h5-myt-405', 4, T, '', 'C\'est', 'avec ses huit pattes que Sleipnir, le cheval d\'Odin, galope si vite.', 'On peut dire « cela est avec ses huit pattes que… » : c\'est « c\'est ». Plus loin, « ses pattes » sont à Sleipnir.'),
    CS('h5-myt-406', 4, T, 'Jason, que ses compagnons croyaient perdu à jamais,', 's\'est', 'emparé de la Toison d\'or.', '« Ses compagnons » sont ceux de Jason. Le verbe est loin, mais c\'est « s\'emparer » (je me suis emparé) : on écrit « s\'est ».'),
    CS('h5-myt-407', 4, T, 'Si les chats étaient respectés en Égypte,', 'c\'est', 'grâce à la déesse Bastet.', 'On peut dire « cela est grâce à la déesse Bastet » : la phrase donne une raison, donc « c\'est ».'),
    CE('h5-myt-408', 4, T, 'Hermès, le messager rapide aux sandales ailées,', 'sait', 'aussi jouer de la lyre.', 'Le verbe est loin d\'« Hermès » : on peut dire « Hermès savait jouer de la lyre ». C\'est le verbe savoir : « sait ».'),
    CS('h5-myt-409', 4, T, 'Le jour s\'est levé sur Delphes : admire', 'ces', 'colonnes-ci du temple d\'Apollon !', '« S\'est levé » vient de « se lever ». Ensuite, on montre les colonnes-ci : « cette colonne-ci », donc « ces ».'),
    CE('h5-myt-410', 4, T, 'Admire ces fresques : la déesse Aurore', 's\'est', 'réveillée et ouvre les portes du ciel.', '« Ces » montre les fresques. Ici, c\'est le verbe « se réveiller » : on dirait « je me suis réveillé ». C\'est « s\'est ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-myt-101', 1, T, 'La déesse Aurore se lève', 'plus tôt', 'que le soleil.', 'On peut dire « elle se lève plus tard que le soleil » : la phrase parle du moment, donc « plus tôt ».'),
    PT('h6-myt-102', 1, T, 'Les jours de fête, les dieux se réunissent', 'plus tôt', 'que d\'habitude.', 'On peut dire « ils se réunissent plus tard que d\'habitude » : on parle de l\'heure, donc « plus tôt ».'),
    PT('h6-myt-103', 1, T, 'En été, la barque du dieu Râ apparaît', 'plus tôt', 'dans le ciel.', 'On peut dire « elle apparaît plus tard dans le ciel » : c\'est le moment qui change, donc « plus tôt ».'),
    PT('h6-myt-104', 1, T, 'Ulysse aurait aimé retrouver Pénélope bien', 'plus tôt', '.', 'On peut dire « bien plus tard » : la phrase parle du temps du voyage, donc « plus tôt » en deux mots.'),
    PT('h6-myt-105', 1, T, 'Pour le festin d\'Asgard, Thor part une heure', 'plus tôt', '.', 'On peut dire « une heure plus tard » : il s\'agit de l\'heure du départ, donc « plus tôt » en deux mots.'),
    PT('h6-myt-106', 1, T, 'Pour voyager, Hermès choisit', 'plutôt', 'ses sandales ailées qu\'un char.', 'Ici, cela veut dire « de préférence » : « Hermès choisit plus tard ses sandales » n\'a pas de sens. En un mot !'),
    PT('h6-myt-107', 1, T, 'Le dieu Pan est', 'plutôt', 'joyeux : il danse et joue de la flûte.', 'Cela veut dire « assez joyeux » : « Pan est plus tard joyeux » ne veut rien dire. On écrit « plutôt ».'),
    PT('h6-myt-108', 1, T, 'Le phénix est un oiseau', 'plutôt', 'rare.', 'Cela veut dire « assez rare » : « un oiseau plus tard rare » n\'a pas de sens. C\'est « plutôt ».'),
    PT('h6-myt-109', 1, T, 'Les nains sont', 'plutôt', 'doués pour forger des trésors.', 'Cela veut dire « assez doués » : on ne peut pas dire « plus tard doués ». On écrit « plutôt » en un mot.'),
    PT('h6-myt-110', 1, T, 'Le lutin des contes du Nord est', 'plutôt', 'farceur, mais très gentil.', 'Cela veut dire « assez farceur » : « le lutin est plus tard farceur » n\'a pas de sens. On écrit « plutôt ».'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-myt-201', 2, T, '', 'Quand', 'Orphée joue de la lyre, les arbres se penchent pour l\'écouter.', 'On peut dire « lorsque Orphée joue de la lyre » : on parle du moment, donc « quand ».'),
    QQ('h6-myt-202', 2, T, 'Les arbres se couvrent de fleurs', 'quand', 'Perséphone revient auprès de sa mère.', 'On peut dire « lorsque Perséphone revient » : c\'est le moment où les arbres fleurissent. On écrit « quand ».'),
    QQ('h6-myt-203', 2, T, 'Les Égyptiens se demandaient', 'quand', 'le Nil allait monter.', 'La question cachée est « à quel moment le Nil va-t-il monter ? » : on parle du temps, donc « quand ».'),
    QQ('h6-myt-204', 2, T, '', 'Quand', 'Thor lance son marteau, celui-ci revient toujours dans sa main.', 'On peut dire « lorsque Thor lance son marteau » : ça marche, c\'est donc « quand ».'),
    QQ('h6-myt-205', 2, T, 'Le ciel tout entier s\'illumine', 'quand', 'le dieu Hélios conduit son char doré à travers les nuages.', 'On peut dire « lorsque le dieu Hélios conduit son char » : on parle du moment, donc « quand ».'),
    QQ('h6-myt-206', 2, T, '', 'Quant', 'au dieu Poséidon, frère de Zeus, il règne sur les océans avec son trident.', 'Le mot est suivi de « au » (à + le) : on veut dire « pour ce qui est de Poséidon ». On écrit « quant » avec un t.'),
    QQ('h6-myt-207', 2, T, 'Zeus lance la foudre ;', 'quant', 'à Hermès, il porte les messages des dieux.', '« Lorsque à Hermès » ne veut rien dire. Le mot est suivi de « à » : « pour ce qui est d\'Hermès ». C\'est « quant ».'),
    QQ('h6-myt-208', 2, T, 'Thor adore les festins, mais', 'quant', 'à Odin, il cherche surtout la sagesse.', 'Le mot est suivi de « à » : on veut dire « pour ce qui est d\'Odin ». On écrit « quant », avec un t.'),
    QQ('h6-myt-209', 2, T, '', 'Qu\'en', 'penses-tu : Pégase est-il le plus beau des chevaux ?', 'On peut dire « que penses-tu de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-myt-210', 2, T, 'Selon la légende, le phénix ne renaît', 'qu\'en', 'sortant de ses propres cendres.', 'On peut dire « il ne renaît que en sortant de ses cendres » : c\'est « que » + « en », donc « qu\'en ».'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-myt-301', 3, T, 'Pour échapper au Cyclope, Ulysse et ses compagnons doivent quitter la caverne le', 'plus tôt', 'possible.', 'Dans « le plus tôt possible », on peut dire « le plus tard possible » : on parle du moment, donc « plus tôt », en deux mots.'),
    PT('h6-myt-302', 3, T, 'Privée de sa fille pendant tout l\'hiver, Déméter aurait voulu que Perséphone remonte des Enfers bien', 'plus tôt', '.', 'On peut dire « bien plus tard » : la phrase parle du moment du retour, donc « plus tôt ».'),
    PT('h6-myt-303', 3, T, 'Pour sortir du Labyrinthe, Thésée se fie', 'plutôt', 'au fil d\'Ariane qu\'à sa propre mémoire.', 'Cela veut dire « de préférence » : « se fie plus tard au fil » n\'a pas de sens. C\'est « plutôt ».'),
    PT('h6-myt-304', 3, T, 'La licorne, que les chasseurs n\'ont jamais pu capturer, est', 'plutôt', 'farouche.', 'Le mot est loin de « licorne » ; il veut dire « assez farouche », c\'est-à-dire sauvage et craintive. On écrit « plutôt ».'),
    PT('h6-myt-305', 3, T, 'Pour admirer le char d\'Hélios surgir de l\'horizon, il faudra te lever bien', 'plus tôt', 'que d\'ordinaire.', '« D\'ordinaire » veut dire « d\'habitude ». On peut dire « plus tard que d\'ordinaire » : on parle de l\'heure, donc « plus tôt ».'),
    QQ('h6-myt-306', 3, T, '', 'Quand', ', d\'un coup de sabot, Pégase frappe le rocher de l\'Hélicon, une source jaillit aussitôt.', 'Une incise sépare le mot du sujet, mais on peut dire « lorsque Pégase frappe le rocher » : c\'est « quand ».'),
    QQ('h6-myt-307', 3, T, 'Personne, parmi les mortels, ne sait', 'quand', 'Thor traversera de nouveau le ciel sur son char grondant.', 'La question cachée est « à quel moment Thor traversera-t-il le ciel ? » : on parle du temps, donc « quand ».'),
    QQ('h6-myt-308', 3, T, 'Apollon dirige le chœur ;', 'quant', 'aux neuf Muses, filles de Zeus et de Mnémosyne, elles veillent chacune sur un art.', 'Le mot est suivi de « aux » (à + les) : on veut dire « pour ce qui est des Muses ». On écrit « quant ».'),
    QQ('h6-myt-309', 3, T, 'Freyja voyage sur un char tiré par des chats ;', 'quant', 'au char de Thor, ce sont deux boucs qui le tirent.', 'Le mot est suivi de « au » (à + le) : on veut dire « pour ce qui est du char de Thor ». On écrit « quant », avec un t.'),
    QQ('h6-myt-310', 3, T, 'Les Grecs racontaient bien des choses sur le phénix ; mais', 'qu\'en', 'savaient-ils vraiment ?', 'Le sujet « ils » est inversé. On peut dire « que savaient-ils de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),

    // Palier 4 : pièges
    QQ('h6-myt-401', 4, T, 'Quand Apollon chante, les Muses dansent ;', 'quant', 'à Pan, il joue de la flûte.', 'Le premier « quand » veut dire « lorsque ». Le second est suivi de « à » : « pour ce qui est de Pan ». C\'est « quant ».'),
    PT('h6-myt-402', 4, T, '', 'Plutôt', 'que de marcher, Hermès vole grâce à ses sandales ailées.', 'Cela veut dire « au lieu de » : « plus tard que de marcher » n\'a pas de sens. On écrit « plutôt » en un mot.'),
    PT('h6-myt-403', 4, T, 'En hiver, quand la nuit tombe', 'plus tôt', ', les Vikings racontent les légendes d\'Odin.', '« Quand » veut dire « lorsque ». On peut dire « la nuit tombe plus tard » : on parle du moment, donc « plus tôt ».'),
    QQ('h6-myt-404', 4, T, 'Ulysse a choisi de rentrer chez lui plutôt que de rester avec Calypso :', 'qu\'en', 'dis-tu ?', '« Plutôt » veut dire « au lieu de ». Ensuite, « que dis-tu de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-myt-405', 4, T, 'Quant aux nymphes des sources, on raconte qu\'elles ne chantent que', 'quand', 'le printemps revient.', 'Après « que », on peut dire « que lorsque le printemps revient » : c\'est « quand ». Ce n\'est pas « qu\'en » : « que en le printemps » n\'a pas de sens.'),
    PT('h6-myt-406', 4, T, 'Le dieu Pan est', 'plutôt', 'joueur, quand il ne fait pas la sieste à midi.', 'Cela veut dire « assez joueur » : « Pan est plus tard joueur » n\'a pas de sens. Plus loin, « quand » veut dire « lorsque ».'),
    QQ('h6-myt-407', 4, T, 'Héra demande à Iris', 'quand', 'elle partira sur l\'arc-en-ciel.', 'La question cachée est « à quel moment partira-t-elle ? » : on parle du temps, c\'est donc « quand ».'),
    PT('h6-myt-408', 4, T, 'Quant à Bellérophon, il voyageait', 'plutôt', 'à dos de Pégase qu\'à pied.', '« Quant à » veut dire « pour ce qui est de ». Ici, le mot veut dire « de préférence » : c\'est « plutôt ».'),
    QQ('h6-myt-409', 4, T, 'Ce n\'est', 'qu\'en', 'été que la barque de Râ reste le plus longtemps dans le ciel.', 'On peut dire « ce n\'est que en été » : c\'est « que » + « en », donc « qu\'en ». Ce n\'est ni « quand » ni « quant ».'),
    PT('h6-myt-410', 4, T, 'Ce matin-là, Hélios a lancé son char', 'plutôt', 'tard, et les dieux s\'en sont étonnés.', 'La phrase parle de l\'heure, mais le mot veut dire « assez tard » : « plus tôt tard » n\'a pas de sens. On écrit « plutôt ».')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-myt-101', 1, T, 'Zeus règne sur', 'tous', 'les dieux de l\'Olympe.', 'Le nom « dieux » est masculin pluriel, avec « les » devant : on écrit « tous les dieux ».'),
    TT('h7-myt-102', 1, T, 'Sun Wukong, le Roi des singes, connaît', 'tous', 'les chemins du ciel.', '« Les chemins » est un nom masculin pluriel : on écrit « tous », avec un s.'),
    TT('h7-myt-103', 1, T, 'Le dieu Thor protège', 'tous', 'les habitants de Midgard, le monde des humains.', 'Devant « les habitants », un nom masculin pluriel, on écrit « tous » avec un s.'),
    TT('h7-myt-104', 1, T, 'Les deux corbeaux d\'Odin survolent', 'tout', 'le monde chaque jour.', '« Le monde » est masculin singulier, avec « le » devant : on écrit « tout », sans s.'),
    TT('h7-myt-105', 1, T, 'Prométhée a offert le feu à', 'tout', 'le peuple des humains.', '« Le peuple » est un nom masculin singulier : on écrit « tout le peuple », sans s et sans e.'),
    TT('h7-myt-106', 1, T, 'Le dieu Râ éclaire', 'toute', 'la terre d\'Égypte.', '« La terre » est un nom féminin singulier : on écrit « toute la terre », avec un e.'),
    TT('h7-myt-107', 1, T, 'Le dieu Héphaïstos travaille dans sa forge', 'toute', 'la journée.', '« La journée » est féminin singulier, avec « la » devant : on écrit « toute la journée ».'),
    TT('h7-myt-108', 1, T, 'Les neuf Muses connaissent', 'toutes', 'les chansons du monde.', '« Les chansons » est un nom féminin pluriel : on écrit « toutes », avec un e et un s.'),
    TT('h7-myt-109', 1, T, 'Iris porte les messages à', 'toutes', 'les déesses de l\'Olympe.', '« Les déesses » est féminin pluriel : on écrit « toutes les déesses », avec -es.'),
    TT('h7-myt-110', 1, T, 'Les nymphes veillent sur', 'toutes', 'les sources de la forêt.', 'Devant « les sources », un nom féminin pluriel, on écrit « toutes », avec un e et un s.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-myt-201', 2, T, '', 'Quel', 'beau cheval que Pégase avec ses ailes blanches !', 'On s\'exclame sur « cheval », un nom masculin singulier : on écrit « quel », sans e.'),
    QE('h7-myt-202', 2, T, 'Sais-tu', 'quel', 'dieu grec porte un trident ?', 'Le mot va avec « dieu », masculin singulier, et « qu\'il dieu » n\'a pas de sens : on écrit « quel ».'),
    QE('h7-myt-203', 2, T, '', 'Quelle', 'chance d\'avoir vu un phénix renaître !', 'On s\'exclame sur « chance », un nom féminin singulier : on écrit « quelle », avec -le.'),
    QE('h7-myt-204', 2, T, 'Devine', 'quelle', 'déesse a donné son nom à la ville d\'Athènes.', '« Déesse » est un nom féminin singulier, et « qu\'il déesse » ne veut rien dire : on écrit « quelle ».'),
    QE('h7-myt-205', 2, T, '', 'Quelles', 'jolies sandales ailées porte Hermès !', '« Sandales » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-myt-206', 2, T, 'Dans', 'quelles', 'forêts vivent les elfes des légendes nordiques ?', '« Forêts » est féminin pluriel, et « qu\'il forêts » n\'a pas de sens : on écrit « quelles ».'),
    QE('h7-myt-207', 2, T, 'Athéna aime tant sa ville', 'qu\'elle', 'a offert un olivier aux Athéniens.', 'On peut dire « il aime tant sa ville qu\'il a offert » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-myt-208', 2, T, 'La déesse Isis est si sage', 'qu\'elle', 'connaît le nom secret du dieu Râ.', 'On peut remplacer par « si sage qu\'il connaît » : le test marche, c\'est « que » + « elle », « qu\'elle ».'),
    QE('h7-myt-209', 2, T, 'Les Grecs disent de la déesse Iris', 'qu\'elle', 'voyage sur l\'arc-en-ciel.', 'On peut dire « ils disent qu\'il voyage » : ça marche, c\'est donc « que » + « elle », « qu\'elle ».'),
    QE('h7-myt-210', 2, T, 'La licorne est si discrète', 'qu\'elle', 'se montre rarement aux humains.', 'On peut dire « si discret qu\'il se montre rarement » : c\'est « que » + « elle », donc « qu\'elle ».'),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-myt-301', 3, T, 'Les géants de glace menaçaient Asgard : Thor les a', 'tous', 'repoussés à grands coups de marteau.', 'Le nom est plus tôt : « les », ce sont « les géants », masculin pluriel. On écrit « tous », avec un s.'),
    TT('h7-myt-302', 3, T, 'Arquée comme une voûte étoilée, la déesse Nout recouvre de son corps', 'toute', 'l\'étendue de la terre.', 'L\'apostrophe cache le genre : on dit « une étendue », nom féminin singulier. On écrit « toute l\'étendue ».'),
    TT('h7-myt-303', 3, T, 'Le dieu Pan protège', 'tous', 'ceux qui gardent leurs troupeaux dans les collines d\'Arcadie.', '« Ceux » désigne des bergers : c\'est un masculin pluriel. On écrit « tous ceux », avec un s.'),
    TT('h7-myt-304', 3, T, 'Les sirènes, à en croire Homère, attiraient par leur chant', 'toutes', 'les embarcations qui passaient près de leur île.', 'Le mot va avec « les embarcations », c\'est-à-dire les bateaux : un nom féminin pluriel. On écrit « toutes ».'),
    TT('h7-myt-305', 3, T, 'Le grand frêne Yggdrasil porte', 'tout', 'l\'univers des Vikings dans ses branches.', '« L\'univers » est un nom masculin singulier : on écrit « tout l\'univers », sans s.'),
    QE('h7-myt-306', 3, T, '', 'Quelle', 'splendeur que ce Valhalla, le palais aux boucliers d\'or où Odin accueille les héros !', 'On s\'exclame sur « splendeur », un nom féminin singulier (une splendeur) : on écrit « quelle », avec -le.'),
    QE('h7-myt-307', 3, T, 'Dis-moi', 'quel', 'est l\'animal qui accompagne la déesse Athéna.', 'Le nom vient après le verbe « est » : c\'est « l\'animal », masculin singulier. On écrit « quel », sans e. Réponse : la chouette !'),
    QE('h7-myt-308', 3, T, 'Déméter sourit dès', 'qu\'elle', 'retrouve sa fille au printemps.', 'On peut dire « il sourit dès qu\'il retrouve » : le test marche, c\'est « que » + « elle », « qu\'elle ».'),
    QE('h7-myt-309', 3, T, '', 'Quelles', 'nuances éclatantes déploie, après l\'orage, l\'écharpe de la messagère Iris !', 'Le sujet « l\'écharpe » est inversé, à la fin. Le mot va avec « nuances », féminin pluriel : on écrit « quelles ».'),
    QE('h7-myt-310', 3, T, 'Sais-tu sous', 'quelle', 'forme on représente la déesse Bastet ?', '« Forme » est un nom féminin singulier, et « sous qu\'il forme » n\'a pas de sens : on écrit « quelle ».'),

    // Palier 4 : pièges
    QE('h7-myt-401', 4, T, 'Quelle belle déesse ! Les poètes disent', 'qu\'elle', 'est née de l\'écume de la mer.', '« Quelle belle déesse » s\'exclame sur un nom. Ici, on peut dire « qu\'il est né » : c\'est « qu\'elle ».'),
    TT('h7-myt-402', 4, T, 'Toute la famille des dieux se réunit sur l\'Olympe', 'tous', 'les jours.', '« Toute la famille » est féminin singulier. Mais « les jours » est masculin pluriel : on écrit « tous ».'),
    QE('h7-myt-403', 4, T, 'Tous les Grecs connaissent Athéna : ils savent', 'qu\'elle', 'aime la sagesse.', '« Tous » va avec « les Grecs ». Ici, on peut dire « ils savent qu\'il aime » : c\'est « que » + « elle ».'),
    TT('h7-myt-404', 4, T, 'Isis, la grande déesse au trône sur la tête, est aimée de', 'tout', 'le peuple égyptien.', 'Le mot est loin d\'« Isis », qui est féminin. Il va avec « le peuple », masculin singulier : « tout ».'),
    QE('h7-myt-405', 4, T, '', 'Quelle', 'que soit la tempête, Poséidon sait la calmer d\'un coup de trident.', '« Quelle que soit » s\'accorde avec le nom « la tempête », féminin singulier. « Qu\'il que soit » n\'a pas de sens : ce n\'est pas « qu\'elle ».'),
    TT('h7-myt-406', 4, T, 'Quand Perséphone remonte des Enfers, Déméter,', 'tout', 'heureuse, fait refleurir les prairies.', 'Ici, le mot veut dire « tout à fait ». Devant un adjectif féminin qui commence par une voyelle ou un h muet, il ne change pas : « tout heureuse ».'),
    QE('h7-myt-407', 4, T, 'Toutes les déesses admirent Freyja, car on raconte', 'qu\'elle', 'possède un collier merveilleux.', '« Toutes » va avec « les déesses ». Ici, on peut dire « qu\'il possède » : c\'est « que » + « elle ».'),
    TT('h7-myt-408', 4, T, 'Le dieu Hapi, qui fait monter les eaux du Nil, nourrit', 'toute', 'l\'Égypte.', 'Le mot est loin de « Hapi », qui est masculin. Il va avec « l\'Égypte », un nom féminin : « toute ».'),
    QE('h7-myt-409', 4, T, 'Regarde cette chouette : sais-tu à', 'quelle', 'déesse elle appartient ?', 'Le mot va avec « déesse », féminin singulier. Même si « elle » suit, « à qu\'il déesse » n\'a pas de sens : « quelle ».'),
    TT('h7-myt-410', 4, T, 'Hermès, que les dieux trouvent si rapide, livre', 'tous', 'ses messages à temps.', 'Le mot est loin d\'« Hermès ». Il va avec « ses messages », un nom masculin pluriel : on écrit « tous ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-myt-101', 1, T, 'Le phénix', 'peut', 'renaître de ses cendres.', 'On peut dire « le phénix pouvait renaître » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-myt-102', 1, T, 'Grâce à son kantele, le barde Väinämöinen', 'peut', 'enchanter le monde entier.', 'On peut dire « Väinämöinen pouvait enchanter » : c\'est le verbe pouvoir avec « il », donc « peut ».'),
    PP('h8-myt-103', 1, T, 'Le dieu Thor', 'peut', 'faire gronder le tonnerre avec son marteau.', 'On peut dire « Thor pouvait faire gronder le tonnerre » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-myt-104', 1, T, 'Depuis son trône, Odin', 'peut', 'voir tous les mondes.', 'On peut dire « Odin pouvait voir » : c\'est le verbe pouvoir avec « il », on écrit « peut ».'),
    PP('h8-myt-105', 1, T, 'Le dieu Pan dort un', 'peu', 'chaque jour à midi.', '« Pan dort un pouvait » n\'a pas de sens. Ici, le mot veut dire « pas beaucoup » : on écrit « peu ».'),
    PP('h8-myt-106', 1, T, 'Les licornes se montrent très', 'peu', 'aux humains.', 'On ne peut pas dire « très pouvait ». Le mot veut dire « pas beaucoup » : on écrit « peu ».'),
    PP('h8-myt-107', 1, T, 'Les nains des légendes parlent', 'peu', ', mais ils forgent des trésors merveilleux.', '« Ils parlent pouvait » ne veut rien dire. Ici, le mot veut dire « pas beaucoup » : c\'est « peu ».'),
    PP('h8-myt-108', 1, T, 'Je', 'peux', 'te raconter l\'histoire du cheval Pégase.', 'On peut dire « je pouvais te raconter » : c\'est le verbe pouvoir avec « je », donc « peux ».'),
    PP('h8-myt-109', 1, T, 'Avec une lyre, tu', 'peux', 'jouer de la musique comme Orphée.', 'On peut dire « tu pouvais jouer » : c\'est le verbe pouvoir avec « tu », on écrit « peux ».'),
    PP('h8-myt-110', 1, T, 'Moi aussi, je', 'peux', 'dessiner mon prénom en hiéroglyphes.', 'On peut dire « je pouvais dessiner » : c\'est le verbe pouvoir, et avec « je », on écrit « peux ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-myt-201', 2, T, 'Les dieux de l\'Olympe ne connaissent', 'ni', 'la maladie ni la vieillesse.', 'On refuse deux choses, la maladie et la vieillesse : on ne peut pas ajouter « là ». C\'est « ni ».'),
    NY('h8-myt-202', 2, T, 'La licorne n\'est', 'ni', 'un cheval ni une chèvre : c\'est une créature unique.', 'Le mot relie deux choses qu\'on écarte, un cheval et une chèvre. On ne peut pas dire « là » : c\'est « ni ».'),
    NY('h8-myt-203', 2, T, 'Apollon ne se sépare', 'ni', 'de sa lyre ni de son arc.', 'Le mot relie deux choses, la lyre et l\'arc. « Ne se sépare là de sa lyre » n\'a pas de sens : c\'est « ni ».'),
    NY('h8-myt-204', 2, T, 'Pégase n\'a besoin', 'ni', 'de route ni de pont pour traverser la mer.', 'On écarte deux choses, la route et le pont : on ne peut pas ajouter « là ». On écrit « ni ».'),
    NY('h8-myt-205', 2, T, 'Le centaure Chiron n\'est', 'ni', 'tout à fait cheval ni tout à fait homme.', 'Le mot relie deux choses qu\'on écarte, le cheval et l\'homme. On ne peut pas dire « là » : c\'est « ni ».'),
    NY('h8-myt-206', 2, T, 'Le jardin des Hespérides est si lointain qu\'on', 'n\'y', 'arrive pas facilement.', 'On peut dire « on n\'arrive pas là facilement » : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-myt-207', 2, T, 'Les dieux nordiques vivent à Asgard, mais les humains', 'n\'y', 'vont pas.', 'On peut dire « les humains ne vont pas là » : c\'est « ne » + « y », on écrit « n\'y ».'),
    NY('h8-myt-208', 2, T, 'Un cheval qui vole ? Je', 'n\'y', 'croyais pas avant de lire l\'histoire de Pégase !', 'On peut dire « je ne croyais pas à cela » : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-myt-209', 2, T, 'Le palais de Poséidon est au fond de la mer : les humains', 'n\'y', 'entrent pas.', 'On peut dire « les humains n\'entrent pas là » : c\'est « ne » + « y », on écrit « n\'y ».'),
    NY('h8-myt-210', 2, T, 'Il', 'n\'y', 'a pas de dieu plus rapide qu\'Hermès sur l\'Olympe.', '« Il y a » devient « il n\'y a pas » à la forme négative : c\'est « ne » + « y », donc « n\'y ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-myt-301', 3, T, 'Messagère des dieux, la déesse Iris, en déployant son arc-en-ciel,', 'peut', 'relier en un instant le ciel et la terre.', 'Le verbe est loin de « Iris », mais on peut dire « Iris pouvait relier le ciel et la terre » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-myt-302', 3, T, 'Sur ce vase grec,', 'peux', '-tu reconnaître Poséidon à son trident ?', 'Le sujet « tu » est placé après le verbe. On peut dire « pouvais-tu reconnaître » : c\'est le verbe pouvoir avec « tu », donc « peux ».'),
    PP('h8-myt-303', 3, T, 'L\'Égypte reçoit', 'peu', 'de pluie : c\'est le dieu Hapi qui fait monter le Nil.', '« L\'Égypte reçoit pouvait de pluie » n\'a pas de sens. Le mot veut dire « pas beaucoup » : c\'est « peu ».'),
    PP('h8-myt-304', 3, T, 'Graver mon prénom en runes, comme les Vikings ? Bien sûr, je le', 'peux', '!', 'Le pronom « le » s\'intercale et le verbe finit la phrase. On peut dire « je le pouvais » : c\'est le verbe pouvoir avec « je », donc « peux ».'),
    PP('h8-myt-305', 3, T, 'L\'ambroisie est un mets si rare que bien', 'peu', 'de mortels ont pu y goûter.', '« Bien pouvait de mortels » ne veut rien dire. Le mot veut dire « pas beaucoup » : c\'est « peu ». Plus loin, « pu » vient de pouvoir.'),
    NY('h8-myt-306', 3, T, 'Ce n\'est', 'ni', 'Zeus ni Héra qui porte les messages : c\'est Hermès.', 'Le mot relie deux dieux qu\'on écarte, Zeus et Héra. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-myt-307', 3, T, 'L\'île d\'Ithaque est loin, mais Ulysse', 'n\'y', 'renonce pas.', 'On peut dire « Ulysse ne renonce pas à cela » : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-myt-308', 3, T, 'Heimdall garde le pont du Bifröst avec tant de vigilance que jamais les géants', 'n\'y', 'posent le pied.', 'Il n\'y a pas de « pas », mais « jamais ». On peut dire « les géants ne posent jamais le pied là » : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-myt-309', 3, T, 'Le dieu Thot, scribe parfait, n\'oublie', 'ni', 'un mot ni une date.', 'Le mot relie deux choses, un mot et une date. « N\'oublie là un mot » n\'a pas de sens : c\'est « ni ».'),
    NY('h8-myt-310', 3, T, 'Suivre Hermès à la course ? Inutile d\'essayer : personne', 'n\'y', 'parvient.', 'Avec « personne », la phrase est négative. On peut dire « personne ne parvient à cela » : c\'est « ne » + « y », donc « n\'y ».'),

    // Palier 4 : pièges
    NY('h8-myt-401', 4, T, 'Sur l\'Olympe, il', 'n\'y', 'a ni pluie ni neige, raconte Homère.', '« Il y a » devient « il n\'y a » à la forme négative : c\'est « n\'y ». Puis « ni pluie ni neige » refuse deux choses.'),
    PP('h8-myt-402', 4, T, 'La licorne est peut-être timide : on la voit très', 'peu', '.', '« Peut-être » vient de pouvoir. Mais ici, « très pouvait » n\'a pas de sens : le mot veut dire « pas beaucoup », « peu ».'),
    NY('h8-myt-403', 4, T, 'Il n\'y a pas d\'autre cheval comme Pégase : il n\'est', 'ni', 'oiseau ni simple cheval.', '« Il n\'y a » contient « n\'y ». Mais ici, le mot relie deux choses qu\'on écarte, oiseau et cheval : c\'est « ni ».'),
    PP('h8-myt-404', 4, T, 'Avec un peu de patience, Héphaïstos', 'peut', 'forger des bijoux magnifiques.', '« Un peu » veut dire « pas beaucoup ». Ici, on peut dire « Héphaïstos pouvait forger » : c\'est « peut ».'),
    PP('h8-myt-405', 4, T, 'Toi qui aimes tant les légendes nordiques, tu', 'peux', 'lire l\'histoire de Thor.', 'Le mot est loin de « toi », mais il va avec « tu » : on dirait « tu pouvais lire ». C\'est « peux ».'),
    NY('h8-myt-406', 4, T, 'Ni le froid ni la nuit n\'arrêtent Odin : il', 'n\'y', 'fait même pas attention.', '« Ni le froid ni la nuit » relie deux choses. Ici, on peut dire « il ne fait pas attention à cela » : « n\'y ».'),
    PP('h8-myt-407', 4, T, 'Le dieu Râ, qui traverse le ciel dans sa barque dorée,', 'peut', 'éclairer toute la Terre.', 'Le mot est loin de « Râ », mais on peut dire « Râ pouvait éclairer » : c\'est le verbe pouvoir, « peut ».'),
    NY('h8-myt-408', 4, T, 'Pégase traverse les mers sans voile', 'ni', 'rame.', 'Il n\'y a pas de « ne », mais « sans » écarte deux choses : la voile et la rame. On ne peut pas dire « là » : c\'est « ni ».'),
    PP('h8-myt-409', 4, T, '', 'Peu', 'importe la distance : avec ses sandales ailées, Hermès arrive toujours à temps.', '« Peu importe » est une expression : elle veut dire « cela compte peu ». « Pouvait importe » n\'a pas de sens : on écrit « peu ».'),
    NY('h8-myt-410', 4, T, 'Peu de gens ont vu un phénix, et moi, je', 'n\'y', 'crois qu\'à moitié.', '« Peu » veut dire « pas beaucoup ». Ici, on peut dire « je ne crois à cela qu\'à moitié » : c\'est « n\'y ».')
  ]);
})();
