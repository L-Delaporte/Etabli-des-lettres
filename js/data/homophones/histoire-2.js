/** Thème histoire : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'histoire';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-his-101', 1, T, "Le moine copiste range", "ses", "plumes et son encrier sur la table.", "On dirait « sa plume », comme « son encrier » : les plumes sont au moine, ce sont les siennes. On écrit « ses »."),
    CS('h5-his-102', 1, T, "Le bâtisseur de cathédrale prend", "ses", "outils et son tablier de cuir.", "Au singulier, on dirait « son outil », comme « son tablier » : ce sont les outils du bâtisseur. C'est « ses »."),
    CS('h5-his-103', 1, T, "Louis Pasteur observe", "ses", "flacons et son microscope.", "On dirait « son flacon », comme « son microscope » : les flacons sont à Pasteur, ce sont les siens. On écrit « ses »."),
    CS('h5-his-104', 1, T, "", "Ces", "chevaux peints que tu vois là ornent la grotte de Lascaux.", "On montre les chevaux du doigt, ceux que tu vois là. Au singulier, on dirait « ce cheval » : c'est « ces »."),
    CS('h5-his-105', 1, T, "Au château de Chambord, regarde", "ces", "cheminées-ci : il y en a des centaines !", "On montre des cheminées précises, celles-ci. Au singulier, on dirait « cette cheminée-ci » : on écrit « ces »."),
    CS('h5-his-106', 1, T, "Dans", "ces", "jardins-là, Le Nôtre a tracé de longues allées.", "On montre des jardins précis, ceux-là. Au singulier, on dirait « ce jardin-là » : c'est donc « ces »."),
    CS('h5-his-107', 1, T, "Regarde cette grande tour de fer :", "c'est", "la tour Eiffel !", "On peut dire « cela est la tour Eiffel » : on présente le monument, c'est donc « c'est »."),
    CS('h5-his-108', 1, T, "", "C'est", "en Chine que le papier a été inventé.", "On peut dire « cela est en Chine que le papier a été inventé » : on présente un pays, donc « c'est »."),
    CS('h5-his-109', 1, T, "Dans Le Prince et le Pauvre, Tom", "s'est", "habillé en prince.", "Avec « je », on dirait « je me suis habillé » : c'est le verbe « s'habiller », donc « s'est »."),
    CS('h5-his-110', 1, T, "Pour la fête du château, la princesse", "s'est", "habillée de soie.", "C'est le verbe « s'habiller » : avec « je », on dirait « je me suis habillé ». On écrit « s'est »."),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-his-201', 2, T, "Ce grand palais aux jardins immenses,", "c'est", "Versailles, le château de Louis XIV.", "On peut dire « cela est Versailles » : on présente le palais, c'est donc « c'est »."),
    CE('h5-his-202', 2, T, "", "C'est", "à Nîmes que l'on visite des arènes romaines très bien conservées.", "On peut dire « cela est à Nîmes que l'on visite… » : ça marche, on écrit donc « c'est »."),
    CE('h5-his-203', 2, T, "Le grand projet de Gutenberg,", "c'est", "une machine à imprimer les livres.", "On peut dire « le projet de Gutenberg, cela est une machine » : on la présente, donc « c'est »."),
    CE('h5-his-204', 2, T, "En 1783, la première montgolfière", "s'est", "élevée dans le ciel.", "Avec « je », on dirait « je me suis élevé » : c'est le verbe « s'élever », donc « s'est »."),
    CE('h5-his-205', 2, T, "Au matin de la fête, tout le village gaulois", "s'est", "rassemblé autour du druide.", "C'est le verbe « se rassembler » : on dirait « je me suis rassemblé ». On écrit donc « s'est »."),
    CE('h5-his-206', 2, T, "Avec ses outils, le jeune apprenti", "s'est", "installé dans l'atelier du maître verrier.", "Avec « je », on dirait « je me suis installé » : c'est le verbe « s'installer », donc « s'est »."),
    CE('h5-his-207', 2, T, "Le moine copiste", "sait", "tracer de belles lettres à la plume.", "On peut dire « le moine savait tracer des lettres » : c'est le verbe savoir, donc « sait »."),
    CE('h5-his-208', 2, T, "Le maître maçon", "sait", "tailler la pierre des cathédrales.", "On peut dire « le maçon savait tailler la pierre » : c'est le verbe savoir, on écrit « sait »."),
    CE('h5-his-209', 2, T, "Devant le roi, Molière joue la comédie avec", "ses", "comédiens et sa troupe.", "On dirait « son comédien », comme « sa troupe » : ce sont les comédiens de Molière, les siens. On écrit « ses »."),
    CE('h5-his-210', 2, T, "Léonard de Vinci arrive en France avec", "ses", "carnets et son célèbre tableau, La Joconde.", "On dirait « son carnet », comme « son tableau » : ce sont les carnets de Léonard, les siens. C'est « ses »."),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-his-301', 3, T, "Le savant Louis Pasteur, penché des heures sur son microscope, note dans", "ses", "carnets le résultat de chaque expérience.", "Le mot est loin de « Pasteur », mais au singulier on dirait « son carnet » : les carnets sont au savant, les siens. On écrit « ses »."),
    CS('h5-his-302', 3, T, "Tu aperçois, tout en haut de la façade de Notre-Dame,", "ces", "drôles de créatures de pierre ? On les appelle des chimères.", "On montre les créatures qu'on aperçoit. Au singulier, on dirait « cette créature » : ce ne sont pas « les siennes ». C'est « ces »."),
    CS('h5-his-303', 3, T, "Ce que les voyageurs venus en Chine admirent le plus depuis des siècles,", "c'est", "la Grande Muraille, longue de milliers de kilomètres.", "Ce qui est admiré vient d'abord, puis on le présente : « cela est la Grande Muraille ». On écrit « c'est »."),
    CS('h5-his-304', 3, T, "Le 25 juillet 1909, après une courte traversée au-dessus de la Manche, l'aviateur Louis Blériot", "s'est", "posé près de Douvres.", "Le verbe arrive tard dans la phrase. Avec « je », on dirait « je me suis posé » : c'est le verbe « se poser », donc « s'est »."),
    CS('h5-his-305', 3, T, "", "Ces", "arches gigantesques, bâties par les Romains il y a près de deux mille ans, enjambent encore la rivière du Gardon.", "On désigne les arches précises du pont du Gard. Au singulier, on dirait « cette arche » : c'est « ces »."),
    CE('h5-his-306', 3, T, "Ce que conserve précieusement le musée du Louvre,", "c'est", "La Joconde, peinte par Léonard de Vinci.", "Le sujet « le musée » est inversé, après le verbe « conserve ». Puis on présente ce qu'il garde : « cela est La Joconde ». C'est « c'est »."),
    CE('h5-his-307', 3, T, "Lorsque la statue de la Liberté a été inaugurée en 1886, la foule", "s'est", "pressée dans le port de New York.", "« A été inaugurée » n'a pas de « se ». Ici, c'est le verbe « se presser » : on dirait « je me suis pressé ». On écrit « s'est »."),
    CE('h5-his-308', 3, T, "Habile entre tous, le vieux maître verrier", "sait", "assembler des centaines de morceaux de verre coloré pour former un vitrail.", "On peut dire « le maître verrier savait assembler » : c'est le verbe savoir, donc « sait »."),
    CE('h5-his-309', 3, T, "Au fond de son atelier, l'enlumineur broie patiemment des pierres colorées et prépare", "ses", "pigments les plus précieux.", "Au singulier, on dirait « son pigment » : ce sont ceux de l'enlumineur, les siens. On écrit « ses »."),
    CE('h5-his-310', 3, T, "", "C'est", "à Louis Pasteur, savant infatigable, que la pasteurisation doit son nom.", "On peut dire « cela est à Louis Pasteur que la pasteurisation doit son nom » : la phrase met le savant en valeur, donc « c'est »."),

    // Palier 4 : pièges
    CE('h5-his-401', 4, T, "C'est la foire de Champagne : le marchand", "s'est", "installé avec ses étoffes de soie.", "Le premier « c'est » veut dire « cela est ». Le second vient de « s'installer » (je me suis installé) : « s'est »."),
    CS('h5-his-402', 4, T, "Ses carnets à la main, Léonard de Vinci observe", "ces", "oiseaux-là pour imaginer une machine volante.", "« Ses carnets » sont à Léonard. Mais on montre les oiseaux-là : au singulier, « cet oiseau-là ». C'est « ces »."),
    CE('h5-his-403', 4, T, "L'explorateur viking", "sait", "que c'est le soleil qui l'aide à trouver sa route en mer.", "On peut dire « le Viking savait que… » : c'est le verbe savoir, donc « sait ». Plus loin, « c'est » veut dire « cela est »."),
    CS('h5-his-404', 4, T, "Ces tissus brillent : le marchand les range avec", "ses", "soieries, dans son grand coffre.", "« Ces » montre les tissus. Ici, on dirait « sa soierie », comme « son coffre » : ce sont celles du marchand, « ses »."),
    CE('h5-his-405', 4, T, "", "C'est", "avec ses vitraux d'un bleu profond que la cathédrale de Chartres émerveille les visiteurs.", "On peut dire « cela est avec ses vitraux que… » : c'est « c'est ». Plus loin, « ses vitraux » sont ceux de la cathédrale."),
    CS('h5-his-406', 4, T, "Le jeune Louis Braille, que ses camarades admiraient beaucoup,", "s'est", "mis à écrire avec de petits points en relief.", "« Ses camarades » sont ceux de Louis. Le verbe est loin, mais c'est « se mettre » (je me suis mis) : on écrit « s'est »."),
    CS('h5-his-407', 4, T, "Si l'on peut lire autant de livres aujourd'hui,", "c'est", "grâce à l'invention de l'imprimerie.", "On peut dire « cela est grâce à l'imprimerie » : la phrase donne une raison, donc « c'est »."),
    CE('h5-his-408', 4, T, "Molière, l'auteur préféré de la cour de Louis XIV,", "sait", "aussi jouer lui-même dans ses pièces.", "Le verbe est loin de « Molière » : on peut dire « Molière savait jouer dans ses pièces ». C'est le verbe savoir : « sait »."),
    CS('h5-his-409', 4, T, "Le roi s'est promené dans son parc : regarde", "ces", "bassins-ci, dessinés pour lui par Le Nôtre !", "« S'est promené » vient de « se promener ». Ensuite, on montre les bassins-ci : « ce bassin-ci », donc « ces »."),
    CE('h5-his-410', 4, T, "Admire ces enluminures : le moine", "s'est", "appliqué à peindre chaque lettre en or.", "« Ces » montre les enluminures. Ici, c'est le verbe « s'appliquer » : on dirait « je me suis appliqué ». C'est « s'est »."),
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-his-101', 1, T, "Au Moyen Âge, les moines se réveillent", "plus tôt", "que les villageois.", "On peut dire « ils se réveillent plus tard que les villageois » : la phrase parle du moment, donc « plus tôt »."),
    PT('h6-his-102', 1, T, "Le jour de la foire, les marchands ouvrent leurs étals une heure", "plus tôt", "que d'habitude.", "On peut dire « une heure plus tard que d'habitude » : on parle de l'heure, donc « plus tôt »."),
    PT('h6-his-103', 1, T, "Grâce au train, les voyageurs arrivent", "plus tôt", "à Paris.", "On peut dire « ils arrivent plus tard à Paris » : c'est le moment qui change, donc « plus tôt »."),
    PT('h6-his-104', 1, T, "Le jeune apprenti aurait aimé finir son vitrail bien", "plus tôt", ".", "On peut dire « bien plus tard » : la phrase parle du temps du travail, donc « plus tôt » en deux mots."),
    PT('h6-his-105', 1, T, "Pour visiter Versailles, partons une heure", "plus tôt", ".", "On peut dire « une heure plus tard » : il s'agit de l'heure du départ, donc « plus tôt » en deux mots."),
    PT('h6-his-106', 1, T, "Pour écrire, le moine choisit", "plutôt", "une plume d'oie qu'un roseau.", "Ici, cela veut dire « de préférence » : « le moine choisit plus tard une plume » n'a pas de sens. En un mot !"),
    PT('h6-his-107', 1, T, "Le château de Chenonceau est", "plutôt", "élégant : il enjambe une rivière.", "Cela veut dire « assez élégant » : « le château est plus tard élégant » ne veut rien dire. On écrit « plutôt »."),
    PT('h6-his-108', 1, T, "Le Concorde était un avion", "plutôt", "rapide.", "Cela veut dire « assez rapide » : « un avion plus tard rapide » n'a pas de sens. C'est « plutôt »."),
    PT('h6-his-109', 1, T, "Les Vikings étaient", "plutôt", "doués pour construire des bateaux.", "Cela veut dire « assez doués » : on ne peut pas dire « plus tard doués ». On écrit « plutôt » en un mot."),
    PT('h6-his-110', 1, T, "La vie au château fort était", "plutôt", "animée les jours de fête.", "Cela veut dire « assez animée » : « la vie était plus tard animée » n'a pas de sens. On écrit « plutôt »."),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-his-201', 2, T, "", "Quand", "les cloches de la cathédrale sonnent, tout le village vient à la fête.", "On peut dire « lorsque les cloches sonnent » : on parle du moment, donc « quand »."),
    QQ('h6-his-202', 2, T, "La foule applaudit", "quand", "le ballon des frères Montgolfier s'élève dans le ciel.", "On peut dire « lorsque le ballon s'élève » : c'est le moment où la foule applaudit. On écrit « quand »."),
    QQ('h6-his-203', 2, T, "Les paysans se demandaient", "quand", "la moisson allait commencer.", "La question cachée est « à quel moment la moisson va-t-elle commencer ? » : on parle du temps, donc « quand »."),
    QQ('h6-his-204', 2, T, "", "Quand", "Molière joue une comédie, toute la cour éclate de rire.", "On peut dire « lorsque Molière joue une comédie » : ça marche, c'est donc « quand »."),
    QQ('h6-his-205', 2, T, "Les spectateurs restent bouche bée", "quand", "les frères Lumière projettent leurs films sur un grand écran.", "On peut dire « lorsque les frères Lumière projettent leurs films » : on parle du moment, donc « quand »."),
    QQ('h6-his-206', 2, T, "", "Quant", "au roi Louis XIV, il adorait la danse et les ballets.", "Le mot est suivi de « au » (à + le) : on veut dire « pour ce qui est du roi ». On écrit « quant » avec un t."),
    QQ('h6-his-207', 2, T, "Niépce invente la photographie ;", "quant", "à Louis Braille, il invente une écriture en relief.", "« Lorsque à Louis Braille » ne veut rien dire. Le mot est suivi de « à » : « pour ce qui est de Louis Braille ». C'est « quant »."),
    QQ('h6-his-208', 2, T, "Les Grecs aimaient le théâtre, mais", "quant", "aux Romains, ils préféraient souvent les courses de chars.", "Le mot est suivi de « aux » (à + les) : on veut dire « pour ce qui est des Romains ». On écrit « quant », avec un t."),
    QQ('h6-his-209', 2, T, "", "Qu'en", "penses-tu : la cathédrale de Chartres a-t-elle les plus beaux vitraux ?", "On peut dire « que penses-tu de cela ? » : c'est « que » + « en », donc « qu'en »."),
    QQ('h6-his-210', 2, T, "Au Moyen Âge, on ne fabriquait des livres", "qu'en", "les copiant à la main.", "On peut dire « on ne fabriquait des livres que en les copiant » : c'est « que » + « en », donc « qu'en »."),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-his-301', 3, T, "Pour assister au lever du roi à Versailles, les courtisans doivent arriver au palais le", "plus tôt", "possible.", "Dans « le plus tôt possible », on peut dire « le plus tard possible » : on parle du moment, donc « plus tôt », en deux mots."),
    PT('h6-his-302', 3, T, "Grâce au chemin de fer, les voyageurs du XIXe siècle arrivaient à destination bien", "plus tôt", "qu'en diligence.", "On peut dire « bien plus tard qu'en diligence » : la phrase parle de l'heure d'arrivée, donc « plus tôt »."),
    PT('h6-his-303', 3, T, "Pour bâtir leurs maisons, les Gaulois utilisaient", "plutôt", "le bois et le torchis que la pierre.", "Cela veut dire « de préférence » : « les Gaulois utilisaient plus tard le bois » n'a pas de sens. C'est « plutôt »."),
    PT('h6-his-304', 3, T, "La Joconde, que des millions de visiteurs viennent admirer chaque année, est un tableau", "plutôt", "petit.", "Le mot est loin de « La Joconde » ; il veut dire « assez petit » : le tableau mesure moins d'un mètre de haut. On écrit « plutôt »."),
    PT('h6-his-305', 3, T, "Pour voir le soleil se lever sur les menhirs de Carnac, il faudra te lever bien", "plus tôt", "que de coutume.", "« De coutume » veut dire « d'habitude ». On peut dire « plus tard que de coutume » : on parle de l'heure, donc « plus tôt »."),
    QQ('h6-his-306', 3, T, "", "Quand", ", selon les auteurs anciens, le druide coupe le gui avec sa serpe d'or, les Gaulois se réjouissent.", "Une incise sépare le mot du sujet, mais on peut dire « lorsque le druide coupe le gui » : c'est « quand »."),
    QQ('h6-his-307', 3, T, "Personne, parmi les bâtisseurs du Moyen Âge, ne savait", "quand", "la cathédrale serait enfin achevée.", "La question cachée est « à quel moment la cathédrale sera-t-elle achevée ? » : on parle du temps, donc « quand »."),
    QQ('h6-his-308', 3, T, "Gutenberg imprime ses premières Bibles ;", "quant", "aux moines copistes, ils continuent d'orner leurs manuscrits de belles enluminures.", "Le mot est suivi de « aux » (à + les) : on veut dire « pour ce qui est des moines copistes ». On écrit « quant »."),
    QQ('h6-his-309', 3, T, "Les Mayas ont mis au point un calendrier très précis ;", "quant", "au peuple inca, il a bâti la cité du Machu Picchu dans les Andes.", "Le mot est suivi de « au » (à + le) : on veut dire « pour ce qui est du peuple inca ». On écrit « quant », avec un t."),
    QQ('h6-his-310', 3, T, "On raconte bien des choses sur les bâtisseurs de Stonehenge ; mais", "qu'en", "savons-nous vraiment ?", "Le sujet « nous » est inversé. On peut dire « que savons-nous de cela ? » : c'est « que » + « en », donc « qu'en »."),

    // Palier 4 : pièges
    QQ('h6-his-401', 4, T, "Quand Molière écrit la pièce, Lully compose la musique ;", "quant", "au roi, il aime danser dans les ballets.", "Le premier « quand » veut dire « lorsque ». Le second est suivi de « au » : « pour ce qui est du roi ». C'est « quant »."),
    PT('h6-his-402', 4, T, "", "Plutôt", "que de recopier les livres à la main, Gutenberg invente une machine à imprimer.", "Cela veut dire « au lieu de » : « plus tard que de recopier » n'a pas de sens. On écrit « plutôt » en un mot."),
    PT('h6-his-403', 4, T, "En hiver, quand le soleil se couche", "plus tôt", ", les moines lisent à la lueur des chandelles.", "« Quand » veut dire « lorsque ». On peut dire « le soleil se couche plus tard » : on parle du moment, donc « plus tôt »."),
    QQ('h6-his-404', 4, T, "Blériot a choisi de traverser la Manche en avion plutôt qu'en bateau :", "qu'en", "dis-tu ?", "« Plutôt » veut dire « au lieu de ». Ensuite, « que dis-tu de cela ? » : c'est « que » + « en », donc « qu'en »."),
    QQ('h6-his-405', 4, T, "Quant aux enfants du village, ils ne dansent que", "quand", "la fête des moissons arrive.", "Après « que », on peut dire « que lorsque la fête arrive » : c'est « quand ». Ce n'est pas « qu'en » : « que en la fête » n'a pas de sens."),
    PT('h6-his-406', 4, T, "Le roi Louis XIV était", "plutôt", "gourmand, quand il s'asseyait à sa table.", "Cela veut dire « assez gourmand » : « le roi était plus tard gourmand » n'a pas de sens. Plus loin, « quand » veut dire « lorsque »."),
    QQ('h6-his-407', 4, T, "Le roi demande à Le Nôtre", "quand", "les jardins seront terminés.", "La question cachée est « à quel moment seront-ils terminés ? » : on parle du temps, c'est donc « quand »."),
    PT('h6-his-408', 4, T, "Quant aux Vikings, ils voyageaient", "plutôt", "en bateau qu'à cheval.", "« Quant à » veut dire « pour ce qui est de ». Ici, le mot veut dire « de préférence » : c'est « plutôt »."),
    QQ('h6-his-409', 4, T, "Ce n'est", "qu'en", "1944 que les Françaises ont obtenu le droit de vote.", "On peut dire « ce n'est que en 1944 » : c'est « que » + « en », donc « qu'en ». Ce n'est ni « quand » ni « quant »."),
    PT('h6-his-410', 4, T, "Ce jour-là, le marché de la ville a fermé", "plutôt", "tard, et les marchands étaient ravis.", "La phrase parle de l'heure, mais le mot veut dire « assez tard » : « plus tôt tard » n'a pas de sens. On écrit « plutôt »."),
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-his-101', 1, T, "Monsieur Jourdain écoute", "tous", "les conseils de ses maîtres.", "Le nom « conseils » est masculin pluriel, avec « les » devant : on écrit « tous les conseils »."),
    TT('h7-his-102', 1, T, "Le moine recopie", "tous", "les livres de l'abbaye.", "« Les livres » est un nom masculin pluriel : on écrit « tous », avec un s."),
    TT('h7-his-103', 1, T, "L'école de Jules Ferry accueille", "tous", "les élèves du village.", "Devant « les élèves », ici au masculin pluriel, on écrit « tous » avec un s."),
    TT('h7-his-104', 1, T, "Le train traverse", "tout", "le pays en une journée.", "« Le pays » est masculin singulier, avec « le » devant : on écrit « tout », sans s."),
    TT('h7-his-105', 1, T, "Les savants des Lumières veulent partager le savoir avec", "tout", "le monde.", "« Le monde » est un nom masculin singulier : on écrit « tout le monde », sans s et sans e."),
    TT('h7-his-106', 1, T, "La grande foire anime", "toute", "la ville de Troyes.", "« La ville » est un nom féminin singulier : on écrit « toute la ville », avec un e."),
    TT('h7-his-107', 1, T, "Le forgeron gaulois bat le fer", "toute", "la matinée.", "« La matinée » est féminin singulier, avec « la » devant : on écrit « toute la matinée »."),
    TT('h7-his-108', 1, T, "L'Encyclopédie explique", "toutes", "les sciences et les métiers.", "« Les sciences » est un nom féminin pluriel : on écrit « toutes », avec un e et un s."),
    TT('h7-his-109', 1, T, "Les cloches sonnent dans", "toutes", "les églises du royaume.", "« Les églises » est féminin pluriel : on écrit « toutes les églises », avec -es."),
    TT('h7-his-110', 1, T, "Le maître d'école apprend", "toutes", "les lettres de l'alphabet aux élèves.", "Devant « les lettres », un nom féminin pluriel, on écrit « toutes », avec un e et un s."),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-his-201', 2, T, "", "Quel", "beau château que Chambord avec ses tours blanches !", "On s'exclame sur « château », un nom masculin singulier : on écrit « quel », sans e."),
    QE('h7-his-202', 2, T, "Sais-tu", "quel", "roi a fait agrandir le château de Versailles ?", "Le mot va avec « roi », masculin singulier, et « qu'il roi » n'a pas de sens : on écrit « quel »."),
    QE('h7-his-203', 2, T, "", "Quelle", "joie de voir s'envoler la première montgolfière !", "On s'exclame sur « joie », un nom féminin singulier : on écrit « quelle », avec -le."),
    QE('h7-his-204', 2, T, "Devine", "quelle", "ville a accueilli les premiers Jeux olympiques modernes, en 1896.", "« Ville » est un nom féminin singulier, et « qu'il ville » ne veut rien dire : on écrit « quelle ». Réponse : Athènes !"),
    QE('h7-his-205', 2, T, "", "Quelles", "magnifiques couleurs ont les vitraux de la Sainte-Chapelle !", "« Couleurs » est un nom féminin pluriel : on écrit « quelles », avec -les et un s."),
    QE('h7-his-206', 2, T, "Dans", "quelles", "grottes trouve-t-on des peintures préhistoriques ?", "« Grottes » est féminin pluriel, et « qu'il grottes » n'a pas de sens : on écrit « quelles »."),
    QE('h7-his-207', 2, T, "Marie Curie aime tant la science", "qu'elle", "reçoit deux prix Nobel.", "On peut dire « il aime tant la science qu'il reçoit » : c'est « que » + « elle », donc « qu'elle »."),
    QE('h7-his-208', 2, T, "La cathédrale de Chartres est si haute", "qu'elle", "se voit de très loin dans la plaine.", "On peut remplacer par « si haut qu'il se voit » : le test marche, c'est « que » + « elle », « qu'elle »."),
    QE('h7-his-209', 2, T, "Les visiteurs disent de la tour Eiffel", "qu'elle", "est le symbole de Paris.", "On peut dire « ils disent qu'il est le symbole » : ça marche, c'est donc « que » + « elle », « qu'elle »."),
    QE('h7-his-210', 2, T, "La soie chinoise est si douce", "qu'elle", "voyage jusqu'en Europe par de longues routes.", "On peut dire « si doux qu'il voyage jusqu'en Europe » : c'est « que » + « elle », donc « qu'elle »."),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-his-301', 3, T, "Les manuscrits de l'abbaye étaient précieux : les moines les ont", "tous", "recopiés avec soin.", "Le nom est plus tôt : « les », ce sont « les manuscrits », masculin pluriel. On écrit « tous », avec un s."),
    TT('h7-his-302', 3, T, "Au lever du jour, le chant grave des moines résonne dans", "toute", "l'abbaye, du cloître jusqu'à l'église.", "L'apostrophe cache le genre : on dit « une abbaye », nom féminin singulier. On écrit « toute l'abbaye »."),
    TT('h7-his-303', 3, T, "Selon la tradition, Saint Louis écoutait sous son chêne", "tous", "ceux qui venaient lui demander justice.", "« Ceux » désigne des gens venus voir le roi : c'est un masculin pluriel. On écrit « tous ceux », avec un s."),
    TT('h7-his-304', 3, T, "Marco Polo, le célèbre voyageur vénitien, décrit dans son livre", "toutes", "les merveilles qu'il a découvertes en Chine.", "Le mot va avec « les merveilles », un nom féminin pluriel. On écrit « toutes »."),
    TT('h7-his-305', 3, T, "Diderot et d'Alembert veulent rassembler dans l'Encyclopédie", "tout", "le savoir de leur temps.", "« Le savoir » est un nom masculin singulier : on écrit « tout le savoir », sans s."),
    QE('h7-his-306', 3, T, "", "Quelle", "élégance que cette galerie des Glaces, où brillent plus de trois cents miroirs !", "On s'exclame sur « élégance », un nom féminin singulier (une élégance) : on écrit « quelle », avec -le."),
    QE('h7-his-307', 3, T, "Sais-tu", "quel", "est l'animal le plus souvent peint sur les parois de Lascaux ?", "Le nom vient après le verbe « est » : c'est « l'animal », masculin singulier. On écrit « quel », sans e. Réponse : le cheval !"),
    QE('h7-his-308', 3, T, "La jeune apprentie verrière sourit dès", "qu'elle", "voit la lumière traverser son vitrail.", "On peut dire « il sourit dès qu'il voit » : le test marche, c'est « que » + « elle », « qu'elle »."),
    QE('h7-his-309', 3, T, "", "Quelles", "couleurs éclatantes déploient, sous le soleil du matin, les vitraux de la rose de Chartres !", "Le sujet « les vitraux » est inversé, à la fin. Le mot va avec « couleurs », féminin pluriel : on écrit « quelles »."),
    QE('h7-his-310', 3, T, "Sais-tu par", "quelle", "invention Nicéphore Niépce est devenu célèbre ?", "« Invention » est un nom féminin singulier, et « par qu'il invention » n'a pas de sens : on écrit « quelle ». Réponse : la photographie !"),

    // Palier 4 : pièges
    QE('h7-his-401', 4, T, "Quelle belle cathédrale que Notre-Dame ! Les guides racontent", "qu'elle", "a demandé près de deux siècles de travaux.", "« Quelle belle cathédrale » s'exclame sur un nom. Ici, on peut dire « qu'il a demandé » : c'est « qu'elle »."),
    TT('h7-his-402', 4, T, "Toute la ville se rend à la foire", "tous", "les étés.", "« Toute la ville » est féminin singulier. Mais « les étés » est masculin pluriel : on écrit « tous »."),
    QE('h7-his-403', 4, T, "Tous les élèves connaissent la tour Eiffel : ils savent", "qu'elle", "a été construite pour l'Exposition universelle de 1889.", "« Tous » va avec « les élèves ». Ici, on peut dire « ils savent qu'il a été construit » : c'est « que » + « elle »."),
    TT('h7-his-404', 4, T, "Marie Curie, la grande savante aux deux prix Nobel, est admirée par", "tout", "le monde scientifique.", "Le mot est loin de « Marie Curie », qui est féminin. Il va avec « le monde », masculin singulier : « tout »."),
    QE('h7-his-405', 4, T, "", "Quelle", "que soit la saison, les jardiniers de Versailles entretiennent les allées du parc.", "« Quelle que soit » s'accorde avec le nom « la saison », féminin singulier. « Qu'il que soit » n'a pas de sens : ce n'est pas « qu'elle »."),
    TT('h7-his-406', 4, T, "Quand la montgolfière se pose dans le pré, la petite paysanne,", "tout", "émue, applaudit les voyageurs du ciel.", "Ici, le mot veut dire « tout à fait ». Devant un adjectif féminin qui commence par une voyelle ou un h muet, il ne change pas : « tout émue »."),
    QE('h7-his-407', 4, T, "Toutes les élèves admirent Marie Curie, car on raconte", "qu'elle", "travaillait sans relâche dans son laboratoire.", "« Toutes » va avec « les élèves ». Ici, on peut dire « qu'il travaillait » : c'est « que » + « elle »."),
    TT('h7-his-408', 4, T, "Le roi Louis XIV, qui aimait les fêtes, éblouit", "toute", "l'Europe avec son château de Versailles.", "Le mot est loin de « Louis XIV », qui est masculin. Il va avec « l'Europe », un nom féminin : « toute »."),
    QE('h7-his-409', 4, T, "Regarde cette enluminure : sais-tu à", "quelle", "époque elle a été peinte ?", "Le mot va avec « époque », féminin singulier. Même si « elle » suit, « à qu'il époque » n'a pas de sens : « quelle »."),
    TT('h7-his-410', 4, T, "Le bibliothécaire, que les moines trouvent si soigneux, range", "tous", "ses manuscrits avec ordre.", "Le mot est loin de « bibliothécaire ». Il va avec « ses manuscrits », un nom masculin pluriel : on écrit « tous »."),
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-his-101', 1, T, "La montgolfière", "peut", "monter très haut dans le ciel.", "On peut dire « la montgolfière pouvait monter » : c'est le verbe pouvoir, donc « peut »."),
    PP('h8-his-102', 1, T, "Grâce au train, on", "peut", "voyager bien plus vite.", "On peut dire « on pouvait voyager » : c'est le verbe pouvoir avec « on », donc « peut »."),
    PP('h8-his-103', 1, T, "Dans La Gloire de mon père, Marcel", "peut", "courir les collines.", "On peut dire « Marcel pouvait courir » : c'est le verbe pouvoir, donc « peut »."),
    PP('h8-his-104', 1, T, "Du haut de la tour Eiffel, on", "peut", "voir tout Paris.", "On peut dire « on pouvait voir » : c'est le verbe pouvoir avec « on », on écrit « peut »."),
    PP('h8-his-105', 1, T, "Le moine copiste parle", "peu", "pendant son travail.", "« Le moine parle pouvait » n'a pas de sens. Ici, le mot veut dire « pas beaucoup » : on écrit « peu »."),
    PP('h8-his-106', 1, T, "Les premiers avions volaient très", "peu", "de temps.", "On ne peut pas dire « très pouvait ». Le mot veut dire « pas beaucoup » : on écrit « peu »."),
    PP('h8-his-107', 1, T, "Les Gaulois écrivaient", "peu", ", mais ils aimaient raconter des histoires.", "« Ils écrivaient pouvait » ne veut rien dire. Ici, le mot veut dire « pas beaucoup » : c'est « peu »."),
    PP('h8-his-108', 1, T, "Je", "peux", "te montrer le château de Versailles sur la carte.", "On peut dire « je pouvais te montrer » : c'est le verbe pouvoir avec « je », donc « peux »."),
    PP('h8-his-109', 1, T, "Avec une plume d'oie, tu", "peux", "écrire comme un moine copiste.", "On peut dire « tu pouvais écrire » : c'est le verbe pouvoir avec « tu », on écrit « peux »."),
    PP('h8-his-110', 1, T, "Au musée, je", "peux", "voir de vrais outils préhistoriques.", "On peut dire « je pouvais voir » : c'est le verbe pouvoir, et avec « je », on écrit « peux »."),

    // Palier 2 : saisie ni / n'y
    NY('h8-his-201', 2, T, "Les peintres de Lascaux ne connaissaient", "ni", "l'écriture ni le métal.", "On refuse deux choses, l'écriture et le métal : on ne peut pas ajouter « là ». C'est « ni »."),
    NY('h8-his-202', 2, T, "La tour Eiffel n'est", "ni", "en pierre ni en bois : elle est en fer.", "Le mot relie deux choses qu'on écarte, la pierre et le bois. On ne peut pas dire « là » : c'est « ni »."),
    NY('h8-his-203', 2, T, "Le savant Pasteur ne se lasse", "ni", "du travail ni des expériences.", "Le mot relie deux choses, le travail et les expériences. « Ne se lasse là du travail » n'a pas de sens : c'est « ni »."),
    NY('h8-his-204', 2, T, "La montgolfière n'a besoin", "ni", "d'ailes ni de moteur pour s'envoler.", "On écarte deux choses, les ailes et le moteur : on ne peut pas ajouter « là ». On écrit « ni »."),
    NY('h8-his-205', 2, T, "Le Concorde n'était", "ni", "lent ni silencieux.", "Le mot relie deux choses qu'on écarte, lent et silencieux. On ne peut pas dire « là » : c'est « ni »."),
    NY('h8-his-206', 2, T, "La grotte de Lascaux est fragile : les visiteurs", "n'y", "entrent plus.", "On peut dire « les visiteurs n'entrent plus là » : c'est « ne » + « y », donc « n'y »."),
    NY('h8-his-207', 2, T, "Le château fort a un pont-levis : les inconnus", "n'y", "passent pas sans permission.", "On peut dire « les inconnus ne passent pas là » : c'est « ne » + « y », on écrit « n'y »."),
    NY('h8-his-208', 2, T, "Un avion au-dessus de la Manche ? Beaucoup de gens", "n'y", "croyaient pas avant Blériot !", "On peut dire « ils ne croyaient pas à cela » : c'est « ne » + « y », donc « n'y »."),
    NY('h8-his-209', 2, T, "La bibliothèque de l'abbaye est un lieu calme : les moines", "n'y", "bavardent pas.", "On peut dire « les moines ne bavardent pas là » : c'est « ne » + « y », on écrit « n'y »."),
    NY('h8-his-210', 2, T, "Il", "n'y", "a pas de château de la Loire plus grand que Chambord.", "« Il y a » devient « il n'y a pas » à la forme négative : c'est « ne » + « y », donc « n'y »."),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-his-301', 3, T, "Penché sur son microscope au fond de son laboratoire, le savant Louis Pasteur", "peut", "observer des êtres minuscules, invisibles à l'œil nu.", "Le verbe est loin de « Pasteur », mais on peut dire « Pasteur pouvait observer » : c'est le verbe pouvoir, donc « peut »."),
    PP('h8-his-302', 3, T, "Sur ce vitrail de Chartres,", "peux", "-tu reconnaître les métiers des artisans ?", "Le sujet « tu » est placé après le verbe. On peut dire « pouvais-tu reconnaître » : c'est le verbe pouvoir avec « tu », donc « peux »."),
    PP('h8-his-303', 3, T, "Les maisons gauloises avaient", "peu", "de fenêtres : la lumière venait surtout du foyer.", "« Les maisons avaient pouvait de fenêtres » n'a pas de sens. Le mot veut dire « pas beaucoup » : c'est « peu »."),
    PP('h8-his-304', 3, T, "Fabriquer un cadran solaire comme les savants d'autrefois ? Oui, je le", "peux", ", avec un simple bâton planté au soleil.", "Le pronom « le » s'intercale avant le verbe. On peut dire « je le pouvais » : c'est le verbe pouvoir avec « je », donc « peux »."),
    PP('h8-his-305', 3, T, "Au début du XXe siècle, l'automobile était encore si rare que bien", "peu", "de familles en possédaient une.", "« Bien pouvait de familles » ne veut rien dire. Le mot veut dire « pas beaucoup » : c'est « peu »."),
    NY('h8-his-306', 3, T, "Ce n'est", "ni", "Niépce ni Daguerre qui ont inventé le cinématographe : ce sont les frères Lumière.", "Le mot relie deux inventeurs qu'on écarte, Niépce et Daguerre. On ne peut pas ajouter « là » : c'est « ni »."),
    NY('h8-his-307', 3, T, "Le sommet du mont Blanc semble inaccessible, mais en 1786, Jacques Balmat et Michel Paccard", "n'y", "renoncent pas.", "On peut dire « ils ne renoncent pas à cela » : c'est « ne » + « y », donc « n'y »."),
    NY('h8-his-308', 3, T, "La salle des copistes est si paisible que jamais le bruit de la rue", "n'y", "pénètre.", "Il n'y a pas de « pas », mais « jamais ». On peut dire « le bruit ne pénètre jamais là » : c'est « ne » + « y », donc « n'y »."),
    NY('h8-his-309', 3, T, "Le cartographe, savant minutieux, ne néglige", "ni", "une rivière ni un village.", "Le mot relie deux choses, une rivière et un village. « Ne néglige là une rivière » n'a pas de sens : c'est « ni »."),
    NY('h8-his-310', 3, T, "Lire l'écriture des anciens Mayas ? Pendant très longtemps, personne", "n'y", "est parvenu ; aujourd'hui, les savants la déchiffrent.", "Avec « personne », la phrase est négative. On peut dire « personne n'est parvenu à cela » : c'est « ne » + « y », donc « n'y »."),

    // Palier 4 : pièges
    NY('h8-his-401', 4, T, "Au fond de la grotte de Lascaux, il", "n'y", "a ni vent ni pluie, ce qui protège les peintures.", "« Il y a » devient « il n'y a » à la forme négative : c'est « n'y ». Puis « ni vent ni pluie » refuse deux choses."),
    PP('h8-his-402', 4, T, "Le druide est peut-être le plus savant du village : on le voit pourtant très", "peu", ".", "« Peut-être » vient de pouvoir. Mais ici, « très pouvait » n'a pas de sens : le mot veut dire « pas beaucoup », « peu »."),
    NY('h8-his-403', 4, T, "Il n'y a pas d'autre lieu comme le Mont-Saint-Michel : il n'est", "ni", "vraiment sur terre ni vraiment en mer.", "« Il n'y a » contient « n'y ». Mais ici, le mot relie deux choses qu'on écarte, la terre et la mer : c'est « ni »."),
    PP('h8-his-404', 4, T, "Un peu d'encre suffit : le copiste", "peut", "commencer sa page.", "« Un peu » veut dire « pas beaucoup ». Ici, on peut dire « le copiste pouvait commencer » : c'est « peut »."),
    PP('h8-his-405', 4, T, "Toi qui rêves de remparts et de pont-levis, tu", "peux", "visiter la cité de Carcassonne.", "Le mot est loin de « toi », mais il va avec « tu » : on dirait « tu pouvais visiter ». C'est « peux »."),
    NY('h8-his-406', 4, T, "Ni la pluie ni le vent n'arrêtent les bâtisseurs : ils", "n'y", "prêtent guère attention.", "« Ni la pluie ni le vent » relie deux choses. Ici, on peut dire « ils ne prêtent guère attention à cela » : « n'y »."),
    PP('h8-his-407', 4, T, "Le train à grande vitesse, qui relie Paris à Lyon en deux heures environ,", "peut", "dépasser les 300 kilomètres à l'heure.", "Le mot est loin de « train », mais on peut dire « le train pouvait dépasser » : c'est le verbe pouvoir, « peut »."),
    NY('h8-his-408', 4, T, "Les Incas assemblaient leurs murs de pierre sans mortier", "ni", "ciment.", "Il n'y a pas de « ne », mais « sans » écarte deux choses : le mortier et le ciment. On ne peut pas dire « là » : c'est « ni »."),
    PP('h8-his-409', 4, T, "", "Peu", "importe le temps : les jardiniers de Versailles taillent chaque jour les buis du parc.", "« Peu importe » est une expression : elle veut dire « cela compte peu ». « Pouvait importe » n'a pas de sens : on écrit « peu »."),
    NY('h8-his-410', 4, T, "Peu de touristes connaissent cette vieille abbaye ; moi, je", "n'y", "suis allé qu'une fois.", "« Peu » veut dire « pas beaucoup ». Ici, on peut dire « je ne suis allé là qu'une fois » : c'est « n'y »."),
  ]);
})();
