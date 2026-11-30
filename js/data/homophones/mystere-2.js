/** Thème mystere : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'mystere';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-mys-101', 1, T, 'L\'enquêtrice range', 'ses', 'gants et son carnet dans sa sacoche.', 'Au singulier, on dirait « son gant », comme « son carnet » : les gants sont à elle, les siens. On écrit « ses ».'),
    CS('h5-mys-102', 1, T, 'Le vieux détective essuie', 'ses', 'lunettes avec son mouchoir à carreaux.', 'Ce sont les lunettes du détective, les siennes, comme « son mouchoir ». Le mot montre à qui elles sont : « ses ».'),
    CS('h5-mys-103', 1, T, 'Regarde bien', 'ces', 'empreintes-ci : elles mènent au jardin.', 'On montre les empreintes du doigt, celles-ci. Au singulier, on dirait « cette empreinte-ci » : c\'est « ces ».'),
    CS('h5-mys-104', 1, T, '', 'Ces', 'trois clés-là ouvrent sans doute le coffre du grenier.', 'On montre des clés précises, celles-là. Au singulier, on dirait « cette clé-là » : on écrit donc « ces ».'),
    CS('h5-mys-105', 1, T, 'Qui a dessiné', 'ces', 'flèches que tu vois là, sur le mur ?', 'On montre les flèches qu\'on voit là. Au singulier, on dirait « cette flèche » : c\'est « ces ».'),
    CS('h5-mys-106', 1, T, 'Maëlle colle', 'ses', 'indices dans son cahier, un par page.', 'On peut dire « son indice », comme « son cahier » : ce sont les indices de Maëlle, les siens. On écrit « ses ».'),
    CS('h5-mys-107', 1, T, 'La trace de farine le prouve :', 'c\'est', 'le chat qui a goûté la tarte !', 'On peut dire « cela est le chat qui a goûté la tarte » : on présente quelqu\'un, c\'est donc « c\'est ».'),
    CS('h5-mys-108', 1, T, '', 'C\'est', 'dans le vieux puits que se cache la dernière énigme.', 'On peut dire « cela est dans le vieux puits que… » : la phrase présente un lieu, on écrit « c\'est ».'),
    CS('h5-mys-109', 1, T, 'Le message à la craie', 's\'est', 'effacé sous la pluie, sauf une lettre.', 'Avec « je », on dirait « je me suis effacé » : c\'est le verbe « s\'effacer », donc « s\'est ».'),
    CS('h5-mys-110', 1, T, 'Ce matin, le petit chien de Lola', 's\'est', 'faufilé sous l\'escalier secret.', 'C\'est le verbe « se faufiler » : on dirait « je me suis faufilé ». On écrit donc « s\'est ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-mys-201', 2, T, 'Le mot de passe,', 'c\'est', 'le nom du poisson rouge de la classe.', 'On peut dire « le mot de passe, cela est le nom du poisson rouge » : on le présente, donc « c\'est ».'),
    CE('h5-mys-202', 2, T, '', 'C\'est', 'Inès qui a trouvé la clé dans le pot de fleurs.', 'On peut dire « cela est Inès qui a trouvé la clé » : on présente une personne, c\'est donc « c\'est ».'),
    CE('h5-mys-203', 2, T, 'Une lettre sans signature,', 'c\'est', 'toujours un petit mystère.', 'On peut dire « une lettre sans signature, cela est un petit mystère » : ça marche, on écrit « c\'est ».'),
    CE('h5-mys-204', 2, T, 'La boîte à secrets', 's\'est', 'ouverte quand Tom a appuyé sur le bon bouton.', 'C\'est le verbe « s\'ouvrir » : on dirait « je me suis ouvert ». On écrit donc « s\'est ».'),
    CE('h5-mys-205', 2, T, 'Le détective', 's\'est', 'souvenu d\'un détail grâce à son carnet.', 'Avec « je », on dirait « je me suis souvenu » : c\'est le verbe « se souvenir », donc « s\'est ».'),
    CE('h5-mys-206', 2, T, 'Ma petite sœur', 's\'est', 'déguisée en enquêtrice, avec une loupe en carton.', 'C\'est le verbe « se déguiser » : on dirait « je me suis déguisée ». On écrit donc « s\'est ».'),
    CE('h5-mys-207', 2, T, 'Mon grand frère', 'sait', 'lire les messages écrits en morse.', 'On peut dire « mon grand frère savait lire le morse » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-mys-208', 2, T, 'Seule Mamie', 'sait', 'où se trouve la clé de la vieille horloge.', 'On peut dire « seule Mamie savait où se trouve la clé » : c\'est le verbe savoir, on écrit « sait ».'),
    CE('h5-mys-209', 2, T, 'Pour son enquête, Hugo sort', 'ses', 'jumelles et sa lampe de poche.', 'Ce sont les jumelles d\'Hugo, comme « sa lampe » : le mot montre à qui elles sont. Devant ce nom pluriel, c\'est « ses ».'),
    CE('h5-mys-210', 2, T, 'Chaque enquêteur garde', 'ses', 'indices dans sa propre boîte.', 'On peut dire « son indice », comme « sa propre boîte » : les indices sont à l\'enquêteur. On écrit « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-mys-301', 3, T, 'Avant de conclure, il faut comparer', 'ces', 'deux écritures retrouvées hier au grenier.', 'Personne ne possède ces écritures : on désigne celles retrouvées hier. Au singulier, on dirait « cette écriture » : c\'est « ces ».'),
    CS('h5-mys-302', 3, T, 'En fouillant le tas de feuilles mortes, le jardinier a enfin retrouvé', 'ses', 'clés, perdues depuis l\'automne.', 'Le jardinier est loin du mot, mais ce sont ses clés à lui, les siennes. Au singulier, « sa clé » : on écrit « ses ».'),
    CS('h5-mys-303', 3, T, 'Ce dessin bizarre ? Pour moi,', 'c\'est', 'une carte au trésor !', 'On peut dire « pour moi, cela est une carte au trésor » : on présente le dessin, c\'est donc « c\'est ».'),
    CS('h5-mys-304', 3, T, 'Le hamster, que personne ne surveillait pendant la récréation,', 's\'est', 'glissé dans la boîte aux indices.', 'Le sujet « le hamster » est séparé du verbe. Avec « je », on dirait « je me suis glissé » : c\'est « se glisser », donc « s\'est ».'),
    CS('h5-mys-305', 3, T, '', 'Ces', 'symboles étranges, gravés sur la porte, forment un message à lire dans un miroir.', 'On désigne des symboles précis, ceux de la porte, que personne ne possède. Au singulier, « ce symbole » : on écrit « ces ».'),
    CE('h5-mys-306', 3, T, 'Ouvrir un coffre sans clé,', 'c\'est', 'le défi du jour !', 'On peut dire « ouvrir un coffre sans clé, cela est le défi du jour » : ça marche, donc « c\'est ».'),
    CE('h5-mys-307', 3, T, 'Grâce à sa loupe, Romane', 's\'est', 'aperçue que le timbre était à l\'envers.', 'C\'est le verbe « s\'apercevoir » : on dirait « je me suis aperçue ». On écrit donc « s\'est ».'),
    CE('h5-mys-308', 3, T, 'Ma voisine, passionnée d\'énigmes depuis toujours,', 'sait', 'résoudre les rébus plus vite que tout le monde.', 'Une incise sépare le sujet du verbe. On peut dire « ma voisine savait résoudre les rébus » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-mys-309', 3, T, 'Le magicien a perdu', 'ses', 'cartes, mais son lapin les retrouve vite.', 'Ce sont les cartes du magicien, comme « son lapin » : le mot montre à qui elles sont. On écrit « ses ».'),
    CE('h5-mys-310', 3, T, 'Qui', 'sait', 'ouvrir ce cadenas à quatre chiffres ?', 'On peut dire « qui savait ouvrir ce cadenas ? » : c\'est le verbe savoir, on écrit donc « sait ».'),

    // Palier 4 : pièges
    CE('h5-mys-401', 4, T, 'C\'est fou : le vieux plan', 's\'est', 'déchiré pile sur la croix rouge.', 'Le premier « c\'est » veut dire « cela est ». Le second vient de « se déchirer » (je me suis déchiré) : « s\'est ».'),
    CS('h5-mys-402', 4, T, 'Ses copains l\'aident à fouiller', 'ces', 'buissons-là, près de la fontaine.', '« Ses copains » sont les siens. Mais ici, on montre des buissons précis : « ce buisson-là ». C\'est « ces ».'),
    CE('h5-mys-403', 4, T, 'Zoé', 'sait', 'que c\'est son oncle qui a caché les cadeaux.', 'On peut dire « Zoé savait que… » : c\'est le verbe savoir, donc « sait ». Plus loin, « c\'est » veut dire « cela est ».'),
    CS('h5-mys-404', 4, T, 'Ces lettres anciennes, Grand-père les range avec', 'ses', 'photos, dans son album bleu.', 'Le premier « ces » montre les lettres. Ensuite, les photos sont à Grand-père, comme « son album » : « ses ».'),
    CE('h5-mys-405', 4, T, 'Lucas s\'est trompé de piste, mais', 'c\'est', 'comme ça qu\'on apprend !', '« S\'est trompé » vient de « se tromper ». Ici, on peut dire « cela est comme ça qu\'on apprend » : « c\'est ».'),
    CS('h5-mys-406', 4, T, 'Le perroquet du pirate, après avoir répété le code toute la journée,', 's\'est', 'enfin endormi.', 'Le verbe est loin du perroquet : c\'est « s\'endormir » (je me suis endormi). On écrit donc « s\'est ».'),
    CE('h5-mys-407', 4, T, 'C\'est sûr, Léo a oublié', 'ses', 'gants et son écharpe dans la cabane.', '« C\'est sûr » veut dire « cela est sûr ». Ici, les gants sont à Léo, comme « son écharpe » : on écrit « ses ».'),
    CS('h5-mys-408', 4, T, 'Ces taches bleues sur la nappe ? Je crois que', 'c\'est', 'de la confiture de myrtilles !', '« Ces taches » les montre du doigt. Ici, on peut dire « je crois que cela est de la confiture » : « c\'est ».'),
    CE('h5-mys-409', 4, T, 'Le facteur, qui connaît toutes les rues du quartier,', 'sait', 'où habite l\'auteur de la lettre.', 'Le verbe est loin du facteur : on peut dire « le facteur savait où habite… ». C\'est le verbe savoir : « sait ».'),
    CS('h5-mys-410', 4, T, 'Ses lunettes sur le nez, la détective', 's\'est', 'penchée sur le coffret.', '« Ses lunettes » sont les siennes. Ensuite, c\'est le verbe « se pencher » (je me suis penchée) : « s\'est ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-mys-101', 1, T, 'Le jeu de piste commence une heure', 'plus tôt', 'que prévu.', 'On peut dire « une heure plus tard que prévu » : la phrase parle du moment, donc « plus tôt » en deux mots.'),
    PT('h6-mys-102', 1, T, 'Pour être les premiers sur la piste, nous partons dix minutes', 'plus tôt', '.', 'On peut dire « dix minutes plus tard » : il s\'agit de l\'heure du départ, donc « plus tôt » en deux mots.'),
    PT('h6-mys-103', 1, T, 'Cinq minutes', 'plus tôt', ', tu aurais vu le facteur déposer la lettre mystère.', 'On peut dire « cinq minutes plus tard » : on parle du moment où arrive le facteur. On écrit « plus tôt ».'),
    PT('h6-mys-104', 1, T, 'Le jour de la grande enquête, le musée ouvre deux heures', 'plus tôt', '.', 'On peut dire « deux heures plus tard » : c\'est l\'heure d\'ouverture qui change, donc « plus tôt ».'),
    PT('h6-mys-105', 1, T, 'Ce matin, Hugo s\'est levé', 'plus tôt', 'que sa sœur.', 'On peut dire « plus tard que sa sœur » : la phrase parle de l\'heure du réveil, donc « plus tôt ».'),
    PT('h6-mys-106', 1, T, 'Ce cadenas est', 'plutôt', 'facile à ouvrir si on connaît l\'astuce.', 'Cela veut dire « assez facile » : « le cadenas est plus tard facile » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-mys-107', 1, T, 'Ne cherche pas dans la cuisine : fouille', 'plutôt', 'le salon.', 'Cela veut dire « de préférence » : on ne peut pas dire « fouille plus tard le salon » ici. En un mot !'),
    PT('h6-mys-108', 1, T, 'Le message est écrit en lettres', 'plutôt', 'petites, alors prends ta loupe.', 'Cela veut dire « assez petites » : « des lettres plus tard petites » ne veut rien dire. C\'est « plutôt ».'),
    PT('h6-mys-109', 1, T, 'Pour ce jeu de piste, Anna préfère une boussole', 'plutôt', 'qu\'une carte.', 'Anna choisit la boussole « de préférence » à la carte. On ne peut pas dire « plus tard qu\'une carte » : « plutôt ».'),
    PT('h6-mys-110', 1, T, 'Cette énigme a l\'air', 'plutôt', 'simple, mais elle cache un piège.', 'Cela veut dire « assez simple » : « l\'air plus tard simple » n\'a pas de sens. On écrit « plutôt » en un mot.'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-mys-201', 2, T, '', 'Quand', 'la cloche sonne, les enquêteurs ouvrent la première enveloppe.', 'On peut dire « lorsque la cloche sonne » : on parle du moment, donc « quand ».'),
    QQ('h6-mys-202', 2, T, 'L\'écriture secrète apparaît', 'quand', 'on chauffe doucement le papier.', 'On peut dire « lorsqu\'on chauffe le papier » : c\'est le moment où l\'écriture apparaît. On écrit « quand ».'),
    QQ('h6-mys-203', 2, T, '', 'Quand', 'commence la chasse au trésor de l\'école ?', 'La question demande « à quel moment ? ». Dans une question sur le temps aussi, on écrit « quand ».'),
    QQ('h6-mys-204', 2, T, 'Mamie sourit toujours', 'quand', 'on lui demande où elle cache les bonbons.', 'On peut dire « lorsqu\'on lui demande » : ça marche, la phrase parle du moment. C\'est donc « quand ».'),
    QQ('h6-mys-205', 2, T, 'Léo lit le plan, et', 'quant', 'à moi, je tiens la boussole.', 'Le mot est suivi de « à » : on veut dire « pour ce qui est de moi ». On écrit « quant » avec un t.'),
    QQ('h6-mys-206', 2, T, '', 'Quant', 'au mystère des chaussettes disparues, il est enfin résolu !', 'Le mot est suivi de « au » : on veut dire « pour ce qui est du mystère ». On écrit « quant » avec un t.'),
    QQ('h6-mys-207', 2, T, 'Les grands fouillent le jardin, et les petits,', 'quant', 'à eux, fouillent le grenier.', '« Lorsque à eux » ne veut rien dire. Le mot est suivi de « à » : « pour ce qui est d\'eux ». C\'est « quant ».'),
    QQ('h6-mys-208', 2, T, 'Cet indice est étrange :', 'qu\'en', 'penses-tu, inspecteur ?', 'On peut dire « que penses-tu de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-mys-209', 2, T, 'Ce message codé ne se lit', 'qu\'en', 'le tenant devant un miroir.', 'On peut dire « il ne se lit que en le tenant devant un miroir » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-mys-210', 2, T, 'Nos détectives n\'ont parlé', 'qu\'en', 'langage secret pendant la récréation.', 'On peut dire « ils n\'ont parlé que en langage secret » : c\'est « que » + « en », on écrit « qu\'en ».'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant
    PT('h6-mys-301', 3, T, 'Si nous étions arrivés', 'plus tôt', ', nous aurions surpris le voleur de confitures.', 'On peut dire « si nous étions arrivés plus tard » : on parle du moment de l\'arrivée, donc « plus tôt » en deux mots.'),
    PT('h6-mys-302', 3, T, 'Le bruit venait du grenier, ou', 'plutôt', 'du placard juste en dessous.', '« Ou plutôt » veut dire « ou plus exactement » : on se corrige. « Ou plus tard du placard » n\'a pas de sens : « plutôt ».'),
    PT('h6-mys-303', 3, T, 'Ronde et appliquée, l\'écriture du message ressemble', 'plutôt', 'à celle de Papa qu\'à celle de Maman.', 'Cela veut dire « davantage » : elle ressemble davantage à celle de Papa. « Ressemble plus tard à » n\'a pas de sens : « plutôt ».'),
    PT('h6-mys-304', 3, T, 'Grand-père avait caché les œufs', 'plus tôt', 'dans la matinée, pendant que nous dormions.', 'On peut dire « plus tard dans la matinée » : on parle du moment où il a caché les œufs, donc « plus tôt ».'),
    PT('h6-mys-305', 3, T, 'Ce n\'est pas une clé, c\'est', 'plutôt', 'un petit tournevis !', 'Cela veut dire « c\'est plus exactement un tournevis » : « c\'est plus tard un tournevis » n\'a pas de sens. C\'est « plutôt ».'),
    QQ('h6-mys-306', 3, T, 'Le club ne se réunit que', 'quand', 'une nouvelle énigme arrive dans la boîte.', '« Ne… que » a déjà son « que ». Le mot suivant veut dire « lorsque » : « que lorsqu\'une énigme arrive ». On écrit « quand ».'),
    QQ('h6-mys-307', 3, T, '', 'Quant', 'aux indices, ils sont rangés dans une enveloppe jaune.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des indices ». On écrit « quant » avec un t.'),
    QQ('h6-mys-308', 3, T, 'Ce n\'est', 'qu\'en', 'reliant tous les points qu\'on découvre le dessin caché.', 'On peut dire « ce n\'est que en reliant les points » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-mys-309', 3, T, 'Personne ne sait encore', 'quand', 'le mystérieux visiteur reviendra frapper à la porte.', 'On peut dire « à quel moment il reviendra » : c\'est une question sur le temps, glissée dans la phrase. On écrit « quand ».'),
    QQ('h6-mys-310', 3, T, 'Ma cousine,', 'quant', 'à elle, a déjà deviné le code.', 'Le mot est suivi de « à » : on veut dire « pour ce qui est d\'elle ». On écrit « quant » avec un t.'),

    // Palier 4 : pièges
    PT('h6-mys-401', 4, T, 'Plus tôt dans la journée, la pièce semblait', 'plutôt', 'normale.', '« Plus tôt dans la journée » parle du moment. Ici, cela veut dire « assez normale » : on écrit « plutôt ».'),
    QQ('h6-mys-402', 4, T, 'Quant à moi, je saurai la vérité', 'quand', 'j\'aurai ouvert la dernière boîte.', '« Quant à moi » est suivi de « à ». Ici, on peut dire « lorsque j\'aurai ouvert la boîte » : c\'est « quand ».'),
    QQ('h6-mys-403', 4, T, 'Le trésor ? Je ne le chercherai', 'qu\'en', 'été, quand les jours seront longs.', 'On peut dire « je ne le chercherai que en été » : c\'est « que » + « en ». Le « quand » qui suit, lui, veut dire « lorsque ».'),
    PT('h6-mys-404', 4, T, 'Plutôt que d\'attendre, Lou est arrivée une heure', 'plus tôt', 'au rendez-vous.', '« Plutôt que » veut dire « au lieu de ». Mais on peut dire « une heure plus tard » : ici, c\'est « plus tôt ».'),
    QQ('h6-mys-405', 4, T, 'Tu sais quand la fête commence, mais', 'quant', 'au trésor, tu ne sais rien !', '« Quand la fête commence » parle du moment. Ici, le mot est suivi de « au » : « pour ce qui est du trésor », « quant ».'),
    PT('h6-mys-406', 4, T, 'Le message, que Max a mis toute la matinée à déchiffrer, est', 'plutôt', 'drôle.', 'Le mot est loin du début de la phrase. Il veut dire « assez drôle » : on ne peut pas dire « plus tard drôle ». C\'est « plutôt ».'),
    QQ('h6-mys-407', 4, T, '', 'Quand', ', d\'après toi, le colis mystère arrivera-t-il ?', 'La question demande « à quel moment ? », même si « d\'après toi » coupe la phrase. On écrit « quand ».'),
    PT('h6-mys-408', 4, T, 'Tu veux trouver le trésor avant les autres ? Lève-toi', 'plus tôt', 'qu\'eux !', 'On peut dire « lève-toi plus tard qu\'eux » (le contraire) : on parle de l\'heure du réveil, donc « plus tôt ».'),
    QQ('h6-mys-409', 4, T, '', 'Qu\'en', 'déduis-tu, toi qui as tout vu depuis la fenêtre ?', 'On peut dire « que déduis-tu de cela ? » : c\'est « que » + « en ». La question ne porte pas sur le moment : pas « quand ».'),
    QQ('h6-mys-410', 4, T, 'Quand les autres sont rentrés, Malo,', 'quant', 'à lui, a continué à chercher.', 'Le premier « quand » veut dire « lorsque ». Ici, le mot est suivi de « à » : « pour ce qui est de lui ». C\'est « quant ».')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-mys-101', 1, T, 'Les enquêteurs ont examiné', 'tous', 'les tiroirs du bureau.', '« Les tiroirs » est un nom masculin pluriel, avec « les » devant : on écrit « tous les tiroirs ».'),
    TT('h7-mys-102', 1, T, 'Le club de détectives se retrouve', 'tous', 'les mercredis après l\'école.', 'Devant « les mercredis », un nom masculin pluriel, on écrit « tous » avec un s.'),
    TT('h7-mys-103', 1, T, '', 'Tous', 'les indices mènent au vieux kiosque du parc.', '« Les indices » est masculin pluriel, avec « les » devant : on écrit « tous les indices ».'),
    TT('h7-mys-104', 1, T, 'Nina a fouillé', 'tout', 'le grenier pour retrouver sa poupée.', '« Le grenier » est un nom masculin singulier : on écrit « tout le grenier », sans s et sans e.'),
    TT('h7-mys-105', 1, T, '', 'Tout', 'le village parle du chapeau disparu de la mairie.', '« Le village » est masculin singulier, avec « le » devant : on écrit « tout ».'),
    TT('h7-mys-106', 1, T, 'Le perroquet a répété le code pendant', 'tout', 'le repas.', 'Devant « le repas », un nom masculin singulier, on écrit « tout » sans s.'),
    TT('h7-mys-107', 1, T, 'Nous avons cherché la clé', 'toute', 'la matinée.', '« La matinée » est un nom féminin singulier : on écrit « toute la matinée », avec un e.'),
    TT('h7-mys-108', 1, T, '', 'Toute', 'la classe participe au grand jeu de piste.', '« La classe » est féminin singulier, avec « la » devant : on écrit « toute la classe ».'),
    TT('h7-mys-109', 1, T, 'Le détective a ouvert', 'toutes', 'les enveloppes une par une.', '« Les enveloppes » est un nom féminin pluriel : on écrit « toutes », avec un e et un s.'),
    TT('h7-mys-110', 1, T, 'Il faut trouver', 'toutes', 'les pièces du puzzle avant midi.', '« Les pièces » est féminin pluriel : on écrit « toutes les pièces », avec -es.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-mys-201', 2, T, 'Lisa est certaine', 'qu\'elle', 'a déjà vu ce symbole quelque part.', 'On peut dire « elle est certaine qu\'il a déjà vu » : le test marche, c\'est « que » + « elle », « qu\'elle ».'),
    QE('h7-mys-202', 2, T, 'La détective sourit parce', 'qu\'elle', 'vient de comprendre le rébus.', 'On peut dire « parce qu\'il vient de comprendre » : ça marche, c\'est donc « que » + « elle », « qu\'elle ».'),
    QE('h7-mys-203', 2, T, 'Mamie dit', 'qu\'elle', 'a caché une surprise dans le jardin.', 'On peut remplacer par « qu\'il a caché une surprise » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-mys-204', 2, T, '', 'Quelle', 'clé ouvre la petite porte du jardin ?', 'On ne peut pas dire « qu\'il clé ». Le mot va avec « clé », un nom féminin singulier : « quelle ».'),
    QE('h7-mys-205', 2, T, '', 'Quelle', 'drôle d\'énigme ! Personne ne la comprend.', 'On s\'exclame sur « énigme », un nom féminin singulier : on écrit « quelle », avec -le.'),
    QE('h7-mys-206', 2, T, 'Par', 'quelle', 'porte le chat est-il sorti ?', '« Porte » est un nom féminin singulier, et « qu\'il porte » ne marche pas ici : on écrit « quelle ».'),
    QE('h7-mys-207', 2, T, '', 'Quel', 'est le mot caché dans cette grille ?', 'Le mot interroge sur « le mot caché », masculin singulier : on écrit « quel », sans e.'),
    QE('h7-mys-208', 2, T, 'Devine', 'quel', 'objet se trouve dans cette boîte !', '« Objet » est un nom masculin singulier, et « qu\'il objet » ne veut rien dire : on écrit « quel ».'),
    QE('h7-mys-209', 2, T, '', 'Quelles', 'traces vois-tu près de la fenêtre ?', '« Traces » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-mys-210', 2, T, 'Je me demande', 'quelles', 'surprises nous attendent au bout de la piste.', '« Surprises » est féminin pluriel, et « qu\'il surprises » n\'a pas de sens : on écrit « quelles ».'),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-mys-301', 3, T, 'Il a fallu', 'toute', 'l\'astuce de Lou pour ouvrir le coffre.', 'L\'apostrophe cache le genre de « astuce » : on dit « une astuce », c\'est féminin singulier. On écrit « toute ».'),
    TT('h7-mys-302', 3, T, 'Le chien a reniflé', 'tout', 'l\'escalier avant de trouver la balle perdue.', 'L\'apostrophe cache le genre : on dit « un escalier », masculin singulier. On écrit « tout », sans s et sans e.'),
    TT('h7-mys-303', 3, T, 'Le code du cadenas change', 'tous', 'les trois jours, par prudence.', 'Le nombre « trois » s\'intercale, mais « jours » reste un nom masculin pluriel : on écrit « tous ».'),
    TT('h7-mys-304', 3, T, 'La mélodie de la boîte à musique a résonné', 'toute', 'une soirée dans le salon désert.', 'Le déterminant est « une » et non « la », mais « soirée » est féminin singulier : « toute une soirée ».'),
    TT('h7-mys-305', 3, T, '', 'Tous', 'ces anciens détectives se souviennent de l\'affaire du parapluie.', '« Détectives » peut être masculin ou féminin : c\'est « anciens » qui montre le masculin pluriel. On écrit « tous ».'),
    QE('h7-mys-306', 3, T, '', 'Quel', 'mystère, ce parapluie qui change de place chaque matin !', 'On s\'exclame sur « mystère », un nom masculin singulier : on écrit « quel ».'),
    QE('h7-mys-307', 3, T, 'Jade relit la lettre pour être sûre', 'qu\'elle', 'n\'a oublié aucun indice.', 'On peut dire « pour être sûr qu\'il n\'a oublié aucun indice » : c\'est « que » + « elle », « qu\'elle ».'),
    QE('h7-mys-308', 3, T, 'Dans', 'quelle', 'vieille malle du grenier as-tu rangé la loupe ?', 'Un adjectif s\'intercale, mais le mot va avec « malle », un nom féminin singulier : on écrit « quelle ».'),
    QE('h7-mys-309', 3, T, 'Sais-tu', 'quelles', 'lettres manquent dans ce message ?', '« Lettres » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-mys-310', 3, T, 'Lina a tellement cherché', 'qu\'elle', 'connaît le grenier par cœur.', 'On peut dire « il a tellement cherché qu\'il connaît le grenier » : c\'est « que » + « elle », « qu\'elle ».'),

    // Palier 4 : pièges
    QE('h7-mys-401', 4, T, 'Maya a choisi la boîte rouge, car elle sent', 'qu\'elle', 'cache le trésor.', 'Maya sent que la boîte cache le trésor. On peut dire « elle sent qu\'il cache le trésor » : c\'est « qu\'elle ».'),
    TT('h7-mys-402', 4, T, 'Tout le monde est là :', 'tous', 'les détectives du quartier sont venus.', '« Tout le monde » est au singulier. Mais « les détectives » est masculin pluriel : on écrit « tous ».'),
    TT('h7-mys-403', 4, T, '', 'Toutes', 'ces vieilles cartes viennent du grenier de Grand-mère.', 'Il y a « ces » et non « les », mais « cartes » reste un nom féminin pluriel : on écrit « toutes ».'),
    TT('h7-mys-404', 4, T, 'Le chat a dormi', 'tout', 'cet après-midi dans le carton des indices.', 'Le mot est devant « cet après-midi », un nom masculin singulier : on écrit « tout ».'),
    QE('h7-mys-405', 4, T, 'Elle se demande', 'quelle', 'est la bonne réponse à cette énigme.', '« Elle » est déjà là, mais « elle se demande qu\'il est la réponse » ne marche pas. Le mot va avec « réponse » : « quelle ».'),
    TT('h7-mys-406', 4, T, 'Les enfants ont fouillé', 'toute', 'leur cabane pour trouver le sifflet.', 'Attention : « les enfants » est pluriel, mais le mot va avec « leur cabane », féminin singulier : « toute ».'),
    QE('h7-mys-407', 4, T, 'Clara sait qu\'elle est sur la bonne piste, mais', 'quel', 'chemin faut-il suivre ?', '« Qu\'elle est » se remplace par « qu\'il est ». Mais ici, le mot va avec « chemin », masculin : « quel ».'),
    QE('h7-mys-408', 4, T, 'Vers', 'quelles', 'cachettes mènent ces drôles de flèches ?', 'Le mot va avec « cachettes », un nom féminin pluriel, et « qu\'il cachettes » n\'a pas de sens : « quelles ».'),
    QE('h7-mys-409', 4, T, 'Quelle histoire ! La gardienne du phare raconte', 'qu\'elle', 'a trouvé une bouteille et son message.', '« Quelle histoire » va avec un nom. Ici, on peut dire « elle raconte qu\'il a trouvé » : c\'est « qu\'elle ».'),
    TT('h7-mys-410', 4, T, 'De son chapeau, le magicien a sorti', 'tous', 'nos foulards perdus !', 'Il y a « nos » et non « les », mais « foulards » est un nom masculin pluriel : on écrit « tous ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-mys-101', 1, T, 'Il reste', 'peu', 'de temps avant la fin du jeu de piste.', 'Cela veut dire « pas beaucoup de temps » : « il reste pouvait de temps » n\'a pas de sens. On écrit « peu ».'),
    PP('h8-mys-102', 1, T, 'Les indices de cette énigme sont', 'peu', 'nombreux, alors ouvre l\'œil.', 'Cela veut dire « pas très nombreux » : « sont pouvait nombreux » ne veut rien dire. C\'est « peu ».'),
    PP('h8-mys-103', 1, T, 'Encore un', 'peu', 'de patience : le code va apparaître !', '« Un peu de patience » veut dire « un petit peu ». Ce n\'est pas le verbe pouvoir : on écrit « peu ».'),
    PP('h8-mys-104', 1, T, 'Ce vieux plan est', 'peu', 'lisible, mais on devine une croix.', 'Cela veut dire « pas très lisible » : « le plan est pouvait lisible » n\'a pas de sens. On écrit « peu ».'),
    PP('h8-mys-105', 1, T, 'Le détective', 'peut', 'reconnaître une écriture en un coup d\'œil.', 'On peut dire « le détective pouvait reconnaître » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-mys-106', 1, T, 'Avec ce code, on', 'peut', 'ouvrir le coffre de la bibliothèque.', 'On peut dire « on pouvait ouvrir le coffre » : c\'est le verbe pouvoir avec « on », donc « peut ».'),
    PP('h8-mys-107', 1, T, 'Ma cousine', 'peut', 'déchiffrer le morse sans regarder la grille.', 'On peut dire « ma cousine pouvait déchiffrer » : c\'est le verbe pouvoir avec « elle », donc « peut ».'),
    PP('h8-mys-108', 1, T, 'Si tu', 'peux', ', apporte ta lampe de poche pour explorer la cave.', 'On peut dire « si tu pouvais » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux », avec un x.'),
    PP('h8-mys-109', 1, T, 'Je', 'peux', 'résoudre cette énigme avant le goûter !', 'On peut dire « je pouvais résoudre cette énigme » : c\'est le verbe pouvoir. Avec « je », c\'est « peux ».'),
    PP('h8-mys-110', 1, T, 'Maintenant que tu connais le code, tu', 'peux', 'ouvrir la boîte.', 'On peut dire « tu pouvais ouvrir la boîte » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-mys-201', 2, T, 'Sur la poignée, il', 'n\'y', 'a aucune empreinte.', 'C\'est l\'expression « il y a » avec « ne » : « il n\'y a aucune empreinte ». On écrit « n\'y ».'),
    NY('h8-mys-202', 2, T, 'Le grenier est rempli de malles, mais personne', 'n\'y', 'monte jamais.', 'On peut dire « personne ne monte jamais là » : « y » veut dire « au grenier ». C\'est « ne » + « y », « n\'y ».'),
    NY('h8-mys-203', 2, T, 'Cette énigme est si difficile que Léo', 'n\'y', 'comprend rien.', 'On peut dire « Léo ne comprend rien à cela » : c\'est « ne » + « y » (à cela), donc « n\'y ».'),
    NY('h8-mys-204', 2, T, 'La clé dans le tiroir ? Non, elle', 'n\'y', 'est plus.', 'On peut dire « elle n\'est plus là » : « y » veut dire « dans le tiroir ». C\'est « ne » + « y », « n\'y ».'),
    NY('h8-mys-205', 2, T, 'Le vieux moulin intrigue tout le monde, mais nous', 'n\'y', 'sommes jamais entrés.', 'On peut dire « nous ne sommes jamais entrés là » : « y » veut dire « dans le moulin ». C\'est « n\'y ».'),
    NY('h8-mys-206', 2, T, 'Le message n\'a', 'ni', 'date ni signature.', 'On refuse deux choses à la suite : ni date, ni signature. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-mys-207', 2, T, 'Le coffre ne contient', 'ni', 'or ni bijoux, mais des billes.', 'Deux choses sont refusées : pas d\'or et pas de bijoux. Le mot les relie, on écrit « ni ».'),
    NY('h8-mys-208', 2, T, 'Le cadenas ne s\'ouvre', 'ni', 'avec la petite clé ni avec la grande.', 'Deux essais ratent : la petite clé et la grande. Le mot les relie, on ne peut pas dire « là » : « ni ».'),
    NY('h8-mys-209', 2, T, 'Les enquêteurs n\'ont trouvé', 'ni', 'trace ni empreinte dans le sable.', 'Deux choses manquent : la trace et l\'empreinte. Le mot les relie, on écrit « ni ».'),
    NY('h8-mys-210', 2, T, 'Ce code secret n\'utilise', 'ni', 'chiffres ni lettres, mais des dessins.', 'On refuse deux choses : les chiffres et les lettres. On ne peut pas ajouter « là » : c\'est « ni ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-mys-301', 3, T, 'Cette lettre, en apparence banale,', 'peut', 'contenir un message écrit au jus de citron.', 'Une incise sépare le sujet du verbe. On peut dire « cette lettre pouvait contenir » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-mys-302', 3, T, 'Mon frère parle', 'peu', ', mais il remarque le moindre détail.', 'Cela veut dire « il ne parle pas beaucoup » : « il parle pouvait » n\'a pas de sens. On écrit « peu ».'),
    PP('h8-mys-303', 3, T, 'Toi qui', 'peux', 'lire les cartes anciennes, aide-nous à retrouver le lavoir.', '« Qui » remplace « toi » : le verbe s\'accorde comme avec « tu ». On dirait « toi qui pouvais » : verbe pouvoir, « peux ».'),
    PP('h8-mys-304', 3, T, 'Qui', 'peut', 'expliquer pourquoi la statue regarde à gauche ?', 'On peut dire « qui pouvait expliquer ? » : c\'est le verbe pouvoir avec « qui », donc « peut ».'),
    PP('h8-mys-305', 3, T, '', 'Peu', 'de gens connaissent le passage sous la bibliothèque.', 'Cela veut dire « pas beaucoup de gens » : « pouvait de gens » n\'a pas de sens. On écrit « peu ».'),
    NY('h8-mys-306', 3, T, 'Le labyrinthe de maïs est immense : on', 'n\'y', 'entre jamais sans une carte.', 'On peut dire « on n\'entre jamais là sans carte » : « y » veut dire « dans le labyrinthe ». C\'est « n\'y ».'),
    NY('h8-mys-307', 3, T, '', 'Ni', 'le gardien ni son chien n\'ont entendu le voleur entrer.', 'En tête de phrase, le mot relie deux sujets refusés : ni le gardien, ni son chien. On ne peut pas dire « là » : « ni ».'),
    NY('h8-mys-308', 3, T, 'Je pense à cette énigme, mais je', 'n\'y', 'vois pas de solution.', 'On peut dire « je ne vois pas de solution à cela » : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-mys-309', 3, T, 'Je ne connais', 'ni', 'l\'auteur de cette lettre ni la raison de son silence.', 'On refuse deux choses : l\'auteur et la raison. Le mot les relie, et on ne peut pas dire « là » : « ni ».'),
    NY('h8-mys-310', 3, T, 'Le tiroir est presque vide : il', 'n\'y', 'a qu\'un bouton doré.', 'C\'est l\'expression « il y a » avec « ne… que » : « il n\'y a qu\'un bouton ». On écrit « n\'y ».'),

    // Palier 4 : pièges
    PP('h8-mys-401', 4, T, '', 'Peut', '-être que la clé est cachée sous le paillasson.', '« Peut-être » s\'écrit avec un t : on pourrait dire « cela pouvait être ». C\'est le verbe pouvoir.'),
    PP('h8-mys-402', 4, T, 'On peut lire le message, même s\'il manque un', 'peu', 'd\'encre.', '« On peut » vient de pouvoir. Mais ici, « un peu d\'encre » veut dire « pas beaucoup » : on écrit « peu ».'),
    PP('h8-mys-403', 4, T, 'Dis-moi,', 'peux', '-tu lire ce qui est écrit à l\'envers ?', 'On peut dire « pouvais-tu lire ? » : c\'est le verbe pouvoir. Avec « tu », même placé après, c\'est « peux ».'),
    PP('h8-mys-404', 4, T, 'La petite boîte en bois, qu\'on a trouvée sous l\'escalier,', 'peut', 's\'ouvrir avec un aimant.', 'Le verbe est loin de « la boîte » : on peut dire « la boîte pouvait s\'ouvrir ». C\'est le verbe pouvoir : « peut ».'),
    PP('h8-mys-405', 4, T, 'Tu peux goûter la soupe mystère, mais juste un', 'peu', '!', '« Tu peux » vient de pouvoir. Mais « juste un peu » veut dire « pas beaucoup » : ici, on écrit « peu ».'),
    NY('h8-mys-406', 4, T, 'Dans cette valise, il n\'y a', 'ni', 'vêtements ni livres, seulement des plumes.', '« Il n\'y a » contient « n\'y ». Ensuite, on refuse deux choses, les vêtements et les livres : « ni ».'),
    NY('h8-mys-407', 4, T, 'Le phare ? Je n\'ai ni barque ni carte, alors je', 'n\'y', 'vais pas aujourd\'hui.', '« Ni barque ni carte » refuse deux choses. Ici, on peut dire « je ne vais pas là » : c\'est « n\'y ».'),
    NY('h8-mys-408', 4, T, 'Le bureau du détective est si bien rangé qu\'on', 'n\'y', 'perd jamais rien.', 'On peut dire « on ne perd jamais rien là » : « y » veut dire « dans le bureau ». C\'est « ne » + « y », « n\'y ».'),
    NY('h8-mys-409', 4, T, 'N\'y touche pas : ce n\'est', 'ni', 'à toi ni à moi !', '« N\'y touche pas » veut dire « ne touche pas à cela ». Ensuite, on refuse deux personnes : « ni ».'),
    NY('h8-mys-410', 4, T, 'Cette énigme, Grand-mère', 'n\'y', 'pense plus depuis qu\'elle l\'a résolue.', 'On peut dire « elle ne pense plus à cela » : « y » veut dire « à cette énigme ». C\'est « ne » + « y », « n\'y ».')
  ]);
})();
