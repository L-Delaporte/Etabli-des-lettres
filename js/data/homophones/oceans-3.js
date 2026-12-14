/** Thème oceans : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'oceans';
  const SS = LettresBank.maker('homo-9', 'sans-sen'), DD = LettresBank.maker('homo-9', 'dans-den');
  const MM = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QO = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');

  const A = LettresBank.maker('homo-12', 'a-a'), ET = LettresBank.maker('homo-12', 'et-est');
  const SO = LettresBank.maker('homo-12', 'son-sont'), ON = LettresBank.maker('homo-12', 'on-ont');
  const OU = LettresBank.maker('homo-12', 'ou-ou'), CE = LettresBank.maker('homo-12', 'ce-se');
  const LA = LettresBank.maker('homo-12', 'la-la'), LR = LettresBank.maker('homo-12', 'leur-leurs');
  const CS = LettresBank.maker('homo-12', 'ces-ses'), CT = LettresBank.maker('homo-12', 'cest-sest');
  const PT = LettresBank.maker('homo-12', 'plus-tot'), QQ = LettresBank.maker('homo-12', 'quand-quant');
  const TT = LettresBank.maker('homo-12', 'tout-tous'), QE = LettresBank.maker('homo-12', 'quel-quelle');
  const PP = LettresBank.maker('homo-12', 'peu-peut'), NY = LettresBank.maker('homo-12', 'ni-ny');
  const SN = LettresBank.maker('homo-12', 'sans-sen'), DN = LettresBank.maker('homo-12', 'dans-den');
  const ME = LettresBank.maker('homo-12', 'mes-mais'), PE = LettresBank.maker('homo-12', 'pres-pret');
  const QU = LettresBank.maker('homo-12', 'quoique'), QK = LettresBank.maker('homo-12', 'quelque');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SS('h9-oce-101', 1, T, 'La tortue marine nage', 'sans', 'effort au milieu des courants chauds.', 'Le contraire « avec effort » a un sens : « sans » est le contraire de « avec ». On écrit donc « sans ».'),
    SS('h9-oce-102', 1, T, 'Le petit voilier glisse sur la mer', 'sans', 'aucun bruit.', 'Le contraire serait « avec du bruit » : « sans » est le contraire de « avec ». Il s\'écrit donc « sans ».'),
    SS('h9-oce-103', 1, T, '', 'Sans', 'masque, on distingue mal les poissons sous l\'eau.', 'On peut dire le contraire, « avec un masque » : « sans » est le contraire de « avec ». On écrit « sans ».'),
    SS('h9-oce-104', 1, T, 'Quand la marée monte, le crabe', 's\'en', 'va vite vers son trou.', 'Avec « je », on dirait « je m\'en vais » : c\'est le verbe « s\'en aller ». On écrit donc « s\'en ».'),
    SS('h9-oce-105', 1, T, 'Ce plongeur a vu une raie manta et il', 's\'en', 'souvient encore.', 'Avec « je », on dirait « je m\'en souviens » : il se souvient de cela. On écrit donc « s\'en ».'),
    SS('h9-oce-106', 1, T, 'Le pêcheur trouve une bouée et il', 's\'en', 'sert.', 'Avec « je », on dirait « je m\'en sers » : c\'est le verbe « se servir de ». On écrit donc « s\'en ».'),
    SS('h9-oce-107', 1, T, 'Sur le pont du bateau, Noé', 'sent', 'le vent salé sur son visage.', 'On peut dire « Noé sentait le vent salé » : c\'est le verbe sentir. On écrit donc « sent ».'),
    SS('h9-oce-108', 1, T, 'Cette plage', 'sent', 'bon les algues et le sel marin.', 'On peut dire « cette plage sentait bon » : c\'est le verbe sentir, conjugué avec « elle ». On écrit « sent ».'),
    SS('h9-oce-109', 1, T, 'Ce phare a plus de', 'cent', 'marches à monter jusqu\'à la lampe.', 'On compte les marches du phare : plus de 100. C\'est le nombre « cent », qui s\'écrit avec un c.'),
    SS('h9-oce-110', 1, T, 'Certaines tortues marines pondent plus de', 'cent', 'œufs dans le sable.', '« cent » est ici le nombre 100 : on compte les œufs de la tortue. On écrit donc « cent ».'),

    // Palier 2 : saisie dans / d'en / dent
    DD('h9-oce-201', 2, T, 'Le poisson-clown se cache', 'dans', 'les tentacules de son anémone.', '« dans » dit où se cache le poisson : à l\'intérieur des tentacules. Aucun verbe ne suit, donc pas « d\'en ».'),
    DD('h9-oce-202', 2, T, 'D\'après le calendrier des marées affiché au port, la mer haute reviendra', 'dans', 'six heures environ.', '« dans » dit dans combien de temps la mer reviendra. Aucun verbe ne suit : ce n\'est pas « d\'en ».'),
    DD('h9-oce-203', 2, T, '', 'Dans', 'la cale du bateau, on range les filets et les cordes.', '« Dans » dit où l\'on range les filets : à l\'intérieur de la cale. On ne peut pas dire « de cela ».'),
    DD('h9-oce-204', 2, T, 'Le plongeur glisse son appareil photo', 'dans', 'une pochette étanche.', '« dans » dit où va l\'appareil : à l\'intérieur de la pochette. Un nom suit, pas un verbe : c\'est « dans ».'),
    DD('h9-oce-205', 2, T, 'Les coquillages sont si jolis que Léa a envie', 'd\'en', 'ramasser un panier entier.', '« d\'en ramasser » veut dire « ramasser de ces coquillages » : « d\'en » est suivi du verbe ramasser.'),
    DD('h9-oce-206', 2, T, 'Le guide a vu des baleines hier et il a hâte', 'd\'en', 'revoir aujourd\'hui.', 'On peut dire « il a hâte de revoir de ces baleines » : « d\'en » est suivi du verbe revoir.'),
    DD('h9-oce-207', 2, T, 'Le capitaine connaît bien les marées : il vient', 'd\'en', 'parler aux enfants.', 'On peut dire « il vient de parler de cela » : « d\'en » est suivi du verbe parler. On écrit « d\'en ».'),
    DD('h9-oce-208', 2, T, 'Ce livre sur les tortues marines est passionnant : Zoé est ravie', 'd\'en', 'lire un chapitre chaque soir.', '« d\'en lire » veut dire « lire un chapitre de ce livre » : « d\'en » est suivi du verbe lire.'),
    DD('h9-oce-209', 2, T, 'Le requin perd souvent une', 'dent', ', mais une nouvelle la remplace vite.', '« une dent » est un nom : c\'est une des dents du requin. On peut dire « des dents », on écrit « dent ».'),
    DD('h9-oce-210', 2, T, 'Le narval a une longue', 'dent', 'en spirale qui traverse sa lèvre du haut.', '« une longue dent » est un nom : la corne du narval est en fait une vraie dent. On écrit « dent ».'),

    // Palier 3 : saisie, 5 sans / s'en / sent / cent puis 5 dans / d'en / dent
    SS('h9-oce-301', 3, T, 'Les baleines voyagent des milliers de kilomètres', 'sans', 'presque rien manger.', '« sans presque rien manger » veut dire « en ne mangeant presque rien ». Avec « je », pas de « m\'en » possible : c\'est « sans ».'),
    SS('h9-oce-302', 3, T, 'Le bernard-l\'ermite trouve un coquillage vide et il', 's\'en', 'fait une nouvelle maison.', 'Avec « je », on dirait « je m\'en fais une maison » : c\'est « se » + « en ». On écrit « s\'en ».'),
    SS('h9-oce-303', 3, T, 'Le plongeur', 'sent', 'l\'eau devenir plus fraîche en descendant.', 'On peut dire « le plongeur sentait l\'eau devenir fraîche » : c\'est le verbe sentir. On écrit « sent ».'),
    SS('h9-oce-304', 3, T, 'Ce vieux phare, battu par les tempêtes depuis plus de', 'cent', 'ans, guide encore les marins.', '« cent » est le nombre 100 : on compte les années. On ne peut ni le conjuguer ni dire « avec ans » : c\'est « cent ».'),
    SS('h9-oce-305', 3, T, 'Le sable est si doux que Malo, accroupi au bord de l\'eau,', 's\'en', 'remplit les mains.', 'Le sujet « Malo » est loin du trou. Avec « je », on dirait « je m\'en remplis les mains » : c\'est « s\'en ».'),
    DD('h9-oce-306', 3, T, 'C\'est', 'dans', 'la brume épaisse du petit matin que le phare se dresse, immobile.', 'Le lieu est mis en avant par « c\'est… que ». « dans » dit où se dresse le phare : un nom suit, pas un verbe.'),
    DD('h9-oce-307', 3, T, 'Ces coquillages sont magnifiques, mais il est interdit', 'd\'en', 'emporter dans cette réserve.', '« d\'en emporter » veut dire « emporter de ces coquillages » : « d\'en » est suivi du verbe emporter.'),
    DD('h9-oce-308', 3, T, 'Ce rocher pointu, qui sort de l\'eau comme une', 'dent', ', inquiète les marins depuis des siècles.', '« une dent » est un nom, ici au sens figuré : le rocher a la forme d\'une dent. On pourrait dire « des dents ».'),
    DD('h9-oce-309', 3, T, 'Les tortues marines reviennent pondre', 'dans', 'le sable de la plage où elles sont nées.', '« dans » dit où les tortues pondent : à l\'intérieur du sable. Un nom suit, pas un verbe : c\'est « dans ».'),
    DD('h9-oce-310', 3, T, 'Le vieux gardien du phare a mille souvenirs et il ne se lasse pas', 'd\'en', 'raconter.', '« d\'en raconter » veut dire « raconter de ces souvenirs » : « d\'en » est suivi du verbe raconter.'),

    // Palier 4 : pièges, les deux cartes mélangées
    SS('h9-oce-401', 4, T, 'Le petit crabe', 's\'en', 'va sans bruit sur le sable mouillé.', 'Avec « je », on dirait « je m\'en vais » : c\'est « s\'en ». Le « sans » qui suit, lui, est le contraire de « avec ».'),
    SS('h9-oce-402', 4, T, 'Le dauphin aperçoit le bateau et s\'en approche', 'sans', 'hésiter.', '« je m\'en hésiter » n\'a pas de sens : ici le mot veut dire « en n\'hésitant pas ». C\'est « sans », pas « s\'en ».'),
    DD('h9-oce-403', 4, T, 'La plongeuse explore longtemps la grotte sous-marine avant', 'd\'en', 'sortir.', 'On peut dire « avant de sortir de cette grotte » : « d\'en » est suivi du verbe sortir. On écrit « d\'en ».'),
    DD('h9-oce-404', 4, T, 'Il y a des poissons dans ce récif et Lou rêve', 'd\'en', 'photographier un.', '« d\'en photographier un » veut dire « photographier un de ces poissons » : un verbe suit. Le « dans » d\'avant dit où.'),
    SS('h9-oce-405', 4, T, 'Sans masque ni tuba, Nina', 'sent', 'déjà l\'eau fraîche sur ses pieds.', 'On peut dire « Nina sentait l\'eau fraîche » : c\'est le verbe sentir. Le « Sans » du début est un autre sosie.'),
    DD('h9-oce-406', 4, T, 'Dans le musée de la mer, on peut admirer la', 'dent', 'géante d\'un mégalodon.', '« la dent » est un nom : on pourrait dire « les dents ». Le « Dans » du début est un autre sosie, il dit où.'),
    SS('h9-oce-407', 4, T, 'Sans compter les petits, il y a', 'cent', 'dauphins dans ce groupe.', '« cent » est le nombre 100 : on compte les dauphins. Le « Sans » du début veut dire « en ne comptant pas ».'),
    SS('h9-oce-408', 4, T, 'Les grandes baleines filtrent l\'eau et avalent le krill', 'sans', 'le mâcher.', '« sans le mâcher » veut dire « en ne le mâchant pas » : les baleines n\'ont pas de dents pour mâcher. C\'est « sans ».'),
    DD('h9-oce-409', 4, T, 'Mon grand-père s\'en souvient : c\'était', 'dans', 'une petite crique de Bretagne.', '« dans » dit où était ce souvenir : dans une crique. Un nom suit, pas un verbe : ce n\'est pas « d\'en ».'),
    SS('h9-oce-410', 4, T, 'La tortue marine, après avoir mangé une méduse,', 's\'en', 'retourne vers le large.', 'Le sujet est loin du trou. Avec « je », on dirait « je m\'en retourne » : c\'est « s\'en ».')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    MM('h10-oce-101', 1, T, 'Je range', 'mes', 'palmes et mon masque dans le sac.', 'Au singulier, on dirait « ma palme », comme « mon masque » : ce sont les miennes. On écrit « mes ».'),
    MM('h10-oce-102', 1, T, '', 'Mes', 'cousins ont aperçu des dauphins depuis leur voilier.', '« Mes cousins » : ce sont les miens. Au singulier, on dirait « mon cousin ». On écrit donc « mes ».'),
    MM('h10-oce-103', 1, T, 'Regarde', 'mes', 'coquillages : je les ai trouvés ce matin !', '« mes coquillages » : ce sont les miens, je les ai trouvés. Au singulier, on dirait « mon coquillage ».'),
    MM('h10-oce-104', 1, T, 'La baleine bleue est énorme,', 'mais', 'elle se nourrit de minuscules crevettes.', 'On peut dire « pourtant elle se nourrit de minuscules crevettes » : les idées s\'opposent. C\'est « mais ».'),
    MM('h10-oce-105', 1, T, 'Le récif semble immobile,', 'mais', 'il grouille de vie.', 'On peut dire « pourtant il grouille de vie » : le récif paraît calme, et il est plein d\'animaux. C\'est « mais ».'),
    MM('h10-oce-106', 1, T, 'L\'eau est profonde,', 'mais', 'avec les scaphandres du Nautilus, on s\'y promène à pied.', 'On peut dire « pourtant on s\'y promène à pied » : les deux idées s\'opposent. On écrit donc « mais ».'),
    MM('h10-oce-107', 1, T, 'Le marin', 'met', 'son ciré jaune avant de monter sur le pont.', 'On peut dire « le marin mettait son ciré » : c\'est le verbe mettre. Avec « il », on écrit « met ».'),
    MM('h10-oce-108', 1, T, 'Le gardien du phare', 'met', 'la grande lampe en marche chaque soir.', 'On peut dire « le gardien mettait la lampe en marche » : c\'est le verbe mettre, avec « il ». On écrit « met ».'),
    MM('h10-oce-109', 1, T, 'Avant de plonger, je', 'mets', 'toujours de la crème solaire.', 'On peut dire « je mettais de la crème » : c\'est le verbe mettre avec « je », qui s\'écrit « mets ».'),
    MM('h10-oce-110', 1, T, 'Tu', 'mets', 'ton gilet de sauvetage avant de monter dans le canot ?', 'Avec « tu », on peut dire « tu mettais ton gilet » : c\'est le verbe mettre. On écrit « mets ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-oce-201', 2, T, 'Les phoques se reposent sur les rochers', 'près', 'du phare.', '« près du phare » veut dire « pas loin du phare ». « prête du phare » n\'a pas de sens : c\'est « près ».'),
    PR('h10-oce-202', 2, T, 'Poussé par une brise légère, notre bateau navigue tout', 'près', 'de la côte.', 'Le bateau n\'est pas loin de la côte. On ne peut pas dire « prête de la côte » : on écrit « près ».'),
    PR('h10-oce-203', 2, T, 'Le plongeur reste', 'près', 'de son binôme pendant toute la plongée.', 'Il reste « pas loin » de son binôme. Au féminin, « prête de son binôme » ne veut rien dire : c\'est « près ».'),
    PR('h10-oce-204', 2, T, '', 'Près', 'des récifs, l\'eau est claire et pleine de couleurs.', '« Près des récifs » veut dire « pas loin des récifs ». On ne peut pas dire « prête des récifs » : c\'est « près ».'),
    PR('h10-oce-205', 2, T, 'Après avoir écouté la météo marine, le capitaine est', 'prêt', 'à lever l\'ancre.', 'Pour une femme, on dirait « elle est prête » : le mot veut dire « préparé ». Le capitaine est un homme : « prêt ».'),
    PR('h10-oce-206', 2, T, 'Le voilier est', 'prêt', 'pour la grande course autour du monde.', '« prêt » veut dire « préparé » : on dirait « la barque est prête ». Le voilier est masculin : « prêt ».'),
    PR('h10-oce-207', 2, T, 'Emma enfile sa combinaison : elle est', 'prête', 'pour sa première plongée.', '« prête » veut dire « préparée » : Emma est une fille, alors on accorde au féminin.'),
    PR('h10-oce-208', 2, T, 'La baleine est', 'prête', 'à partir vers les mers chaudes pour l\'hiver.', 'La baleine est « préparée » à partir : le mot s\'accorde, et « baleine » est féminin. On écrit « prête ».'),
    PR('h10-oce-209', 2, T, 'Sur le pont du grand voilier, les matelots sont', 'prêts', 'à hisser les voiles.', '« prêts » veut dire « préparés ». Le sujet est « les matelots », pas « grand voilier » : on accorde au masculin pluriel.'),
    PR('h10-oce-210', 2, T, 'Nos masques et nos tubas sont', 'prêts', ': on peut aller explorer le récif !', 'Les masques et les tubas sont « préparés » : le mot s\'accorde au masculin pluriel. On écrit « prêts ».'),

    // Palier 3 : saisie, 5 mes / mais / met / mets puis 5 près / prêt
    MM('h10-oce-301', 3, T, 'Avant de partir, le pêcheur vérifie ses casiers et les', 'met', 'dans sa barque.', '« les » remplace « ses casiers » : on peut dire « il les mettait ». C\'est le verbe mettre avec « il » : « met ».'),
    MM('h10-oce-302', 3, T, 'Ces coquillages nacrés, ce sont', 'mes', 'plus belles trouvailles de l\'été.', 'Un adjectif s\'intercale. Au singulier, on dirait « ma plus belle trouvaille » : ce sont les miennes, « mes ».'),
    MM('h10-oce-303', 3, T, 'Le récif n\'abrite pas seulement des poissons,', 'mais', 'aussi des tortues et des requins.', '« pas seulement… mais aussi » ajoute une idée. On ne peut pas dire « mettait aussi » : c\'est le mot de liaison « mais ».'),
    MM('h10-oce-304', 3, T, 'Avant d\'aller sur la plage,', 'mets', 'ta casquette et de la crème solaire !', 'C\'est un ordre donné à « tu », sans sujet écrit : à plusieurs, on dirait « mettez ». Le verbe mettre s\'écrit « mets ».'),
    MM('h10-oce-305', 3, T, 'Les phoques sont maladroits sur le sable,', 'mais', 'une fois dans l\'eau, ils nagent avec une grâce étonnante.', 'On peut dire « pourtant, une fois dans l\'eau, ils nagent » : les idées s\'opposent. On écrit « mais ».'),
    PR('h10-oce-306', 3, T, 'Une baleine bleue adulte peut mesurer à peu', 'près', 'trente mètres de long.', '« à peu près » veut dire « environ ». On ne peut pas dire « à peu prête » : le mot ne s\'accorde pas, c\'est « près ».'),
    PR('h10-oce-307', 3, T, 'L\'équipe de biologistes, après des mois de préparation, est enfin', 'prête', 'à observer les baleines.', 'Le sujet est « l\'équipe », féminin singulier, et pas « biologistes » ni « mois ». Elle est « préparée » : « prête ».'),
    PR('h10-oce-308', 3, T, 'Le dauphin et son petit, côte à côte, sont', 'prêts', 'à bondir au-dessus des vagues.', 'Deux sujets, « le dauphin » et « son petit » : ils sont « préparés ». On accorde au masculin pluriel, « prêts ».'),
    PR('h10-oce-309', 3, T, 'Le plongeur s\'approche lentement pour observer de', 'près', 'la pieuvre cachée.', '« de près » veut dire « à faible distance ». Le mot ne s\'accorde pas avec « pieuvre » : on écrit « près ».'),
    PR('h10-oce-310', 3, T, 'Gonflé, chargé et bien amarré, le canot de sauvetage est', 'prêt', 'à partir.', 'Le canot est « préparé » : on dirait « la barque est prête ». « canot » est masculin singulier : « prêt ».'),

    // Palier 4 : pièges, les deux cartes mélangées
    MM('h10-oce-401', 4, T, 'Je mets mes palmes,', 'mais', 'la mer est encore trop agitée.', 'On peut dire « pourtant la mer est agitée » : c\'est « mais ». Les mots « mets » et « mes » d\'avant sont d\'autres sosies.'),
    MM('h10-oce-402', 4, T, 'Pour la sortie en mer, Papa', 'met', 'mes affaires et les siennes dans le même sac.', 'On peut dire « Papa mettait mes affaires » : c\'est le verbe mettre avec « il ». On écrit « met ».'),
    MM('h10-oce-403', 4, T, 'Tu mets le seau dans le coffre, mais où sont', 'mes', 'pelles ?', '« mes pelles » : ce sont les miennes. Au singulier, on dirait « ma pelle ». Ce n\'est pas le verbe mettre.'),
    PR('h10-oce-404', 4, T, 'Le bateau est tout près du port, et l\'équipage est', 'prêt', 'à débarquer.', 'On dirait « l\'équipe est prête » : le mot veut dire « préparé ». Le « près » d\'avant veut dire « pas loin ».'),
    PR('h10-oce-405', 4, T, 'Prêts à partir, les plongeurs attendent', 'près', 'du bateau.', '« près du bateau » veut dire « pas loin du bateau » : il ne s\'accorde pas. Le « Prêts » du début veut dire préparés.'),
    PR('h10-oce-406', 4, T, 'Vite, le ferry est', 'près', 'de partir : montons à bord !', '« près de partir » veut dire « sur le point de partir ». On est « prêt à » quelque chose : devant « de », c\'est « près ».'),
    PR('h10-oce-407', 4, T, 'Ma sœur et mon cousin sont', 'prêts', 'pour la plongée de nuit.', 'Une fille et un garçon : quand les sujets mélangent les genres, on accorde au masculin pluriel. On écrit « prêts ».'),
    MM('h10-oce-408', 4, T, 'Où', 'mets', '-tu tes palmes après la plongée ?', 'Le sujet « tu » est après le verbe. On peut dire « où mettais-tu tes palmes ? » : verbe mettre avec « tu », « mets ».'),
    MM('h10-oce-409', 4, T, 'Les mouettes volent près du phare,', 'mais', 'elles ne s\'en approchent pas trop.', 'On peut dire « pourtant elles ne s\'en approchent pas » : les idées s\'opposent. On écrit « mais ».'),
    MM('h10-oce-410', 4, T, 'Prêt ou pas, je pars avec', 'mes', 'amis voir les dauphins.', '« mes amis » : ce sont les miens, au singulier « mon ami ». Le « Prêt » du début est un autre sosie.')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QO('h11-oce-101', 1, T, '', 'Quoique', 'la mer soit froide, les phoques s\'y baignent joyeusement.', 'On peut dire « Bien que la mer soit froide » : le sens ne change pas. On écrit « quoique » en un seul mot.'),
    QO('h11-oce-102', 1, T, 'Le phare brille fort,', 'quoique', 'le brouillard soit épais ce soir.', 'On peut dire « bien que le brouillard soit épais » : c\'est le même sens. On écrit « quoique » en un mot.'),
    QO('h11-oce-103', 1, T, 'Les dauphins nous suivent,', 'quoique', 'notre bateau file à toute vitesse.', 'On peut dire « bien que notre bateau file vite » : le sens reste le même. C\'est « quoique » en un mot.'),
    QO('h11-oce-104', 1, T, 'La tortue marine nage lentement,', 'quoique', 'ses nageoires soient puissantes.', 'On peut remplacer par « bien que » : « bien que ses nageoires soient puissantes ». On écrit « quoique ».'),
    QO('h11-oce-105', 1, T, '', 'Quoique', 'le récif paraisse calme, des milliers d\'animaux y vivent.', 'On peut dire « Bien que le récif paraisse calme » : même sens. On écrit donc « quoique » en un mot.'),
    QO('h11-oce-106', 1, T, '', 'Quoi que', 'tu trouves dans les flaques, remets-le doucement dans l\'eau.', 'Cela veut dire « peu importe ce que tu trouves ». « Bien que tu trouves dans les flaques » n\'a pas de sens : deux mots.'),
    QO('h11-oce-107', 1, T, '', 'Quoi que', 'nous fassions, la marée remonte toujours.', 'Cela veut dire « peu importe ce que nous faisons ». On ne peut pas dire « Bien que nous fassions » : deux mots.'),
    QO('h11-oce-108', 1, T, 'Notre guide sait répondre,', 'quoi que', 'nous lui demandions.', 'Cela veut dire « peu importe ce que nous demandons ». « bien que nous lui demandions » n\'a pas de sens ici.'),
    QO('h11-oce-109', 1, T, '', 'Quoi que', 'tu en penses, les requins-baleines sont inoffensifs.', 'Cela veut dire « peu importe ce que tu en penses ». « Bien que tu en penses » ne marche pas : en deux mots.'),
    QO('h11-oce-110', 1, T, 'Pendant la plongée,', 'quoi que', 'tu croises, admire-le sans le toucher.', 'Cela veut dire « peu importe ce que tu croises ». On ne peut pas dire « bien que tu croises » : deux mots.'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-oce-201', 2, T, 'Le crabe cache', 'quelque', 'chose sous son rocher.', 'Devant le nom « chose », on écrit « quelque » en un seul mot. Il n\'y a pas « soit » après : pas « quel que ».'),
    QL('h11-oce-202', 2, T, 'Les baleines restent', 'quelque', 'temps dans la baie avant de repartir.', '« quelque temps » veut dire « un certain temps » : devant un nom singulier, un seul mot, sans s.'),
    QL('h11-oce-203', 2, T, 'Pendant la marée basse, nous avons ramassé', 'quelques', 'coquillages nacrés près des rochers.', '« quelques » veut dire « un petit nombre de » : « coquillages » est au pluriel, donc un s.'),
    QL('h11-oce-204', 2, T, 'Ce matin,', 'quelques', 'jeunes dauphins sont venus jouer à côté du voilier.', 'Un adjectif s\'intercale : un petit nombre de « jeunes dauphins », au pluriel. On écrit « quelques » avec un s.'),
    QL('h11-oce-205', 2, T, 'Depuis la falaise, on aperçoit', 'quelques', 'grands voiliers qui filent vers le large.', 'Un petit nombre de « grands voiliers », au pluriel : on écrit « quelques » en un mot, avec un s.'),
    QL('h11-oce-206', 2, T, '', 'Quel que', 'soit le temps, le gardien allume le phare.', 'Devant « soit », on écrit en deux mots. « le temps » est masculin singulier : on écrit « quel que ».'),
    QL('h11-oce-207', 2, T, 'Les tortues marines retrouvent leur plage,', 'quel que', 'soit le chemin parcouru.', 'Devant « soit », deux mots. « le chemin » est masculin singulier : on écrit « quel que », sans e.'),
    QL('h11-oce-208', 2, T, '', 'Quelle que', 'soit la saison, ce récif reste plein de couleurs.', 'Devant « soit », deux mots. « la saison » est féminin singulier : on accorde, « quelle que ».'),
    QL('h11-oce-209', 2, T, 'Ce plongeur reste calme,', 'quelle que', 'soit la profondeur.', 'Devant « soit », on écrit en deux mots. « la profondeur » est féminin : on accorde, « quelle que ».'),
    QL('h11-oce-210', 2, T, 'Les baleines à bosse chantent,', 'quelle que', 'soit l\'heure du jour.', 'Devant « soit », deux mots. « l\'heure » est un nom féminin singulier : on écrit « quelle que ».'),

    // Palier 3 : saisie, 5 quoique / quoi que puis 5 quelque / quel que
    QO('h11-oce-301', 3, T, 'Le bébé phoque,', 'quoique', 'encore maladroit, plonge déjà avec sa mère.', 'On peut dire « bien qu\'encore maladroit » : c\'est « quoique » en un mot, même sans verbe juste après.'),
    QO('h11-oce-302', 3, T, '', 'Quoi que', 'dise la météo, Lola a préparé son sac de plage.', 'Cela veut dire « peu importe ce que dit la météo ». « Bien que dise la météo » n\'a pas de sens : deux mots.'),
    QO('h11-oce-303', 3, T, 'Des centaines de coquillages couvrent cette crique,', 'quoique', 'les vagues en emportent chaque jour.', 'On peut dire « bien que les vagues en emportent » : le sens ne change pas. On écrit « quoique » en un mot.'),
    QO('h11-oce-304', 3, T, 'Mon frère adore la plongée,', 'quoique', 'l\'eau lui semble souvent froide.', 'On peut remplacer par « bien que » : « bien que l\'eau lui semble froide ». On écrit « quoique » en un mot.'),
    QO('h11-oce-305', 3, T, 'Garde ton calme sous l\'eau,', 'quoi que', 'tu découvres au fond.', 'Cela veut dire « peu importe ce que tu découvres ». « bien que tu découvres au fond » ne marche pas : deux mots.'),
    QL('h11-oce-306', 3, T, 'Ma sœur a caché un trésor', 'quelque', 'part sur la plage.', 'Devant le nom « part », un seul mot sans s : « quelque part » veut dire « à un endroit ». Pas de « soit » après.'),
    QL('h11-oce-307', 3, T, 'Au fond d\'une flaque, le guide nous montre', 'quelques', 'minuscules étoiles de mer orange cachées sous les algues.', 'Le nom est loin : un petit nombre de « minuscules étoiles de mer », au pluriel. On écrit « quelques ».'),
    QL('h11-oce-308', 3, T, '', 'Quel que', 'soit ton âge, tu peux apprendre à nager avec un masque.', 'Devant « soit », deux mots. « ton âge » est masculin singulier : on écrit « quel que », sans e.'),
    QL('h11-oce-309', 3, T, 'Le phare guide les bateaux,', 'quelle que', 'soit la météo.', 'Devant « soit », on écrit en deux mots. « la météo » est féminin singulier : on accorde, « quelle que ».'),
    QL('h11-oce-310', 3, T, 'Les', 'quelques', 'phoques que nous avons vus dormaient sur la digue.', 'Après « les », le mot veut dire « le petit nombre de » : « phoques » est au pluriel. On écrit « quelques ».'),

    // Palier 4 : pièges, les deux cartes mélangées
    QL('h11-oce-401', 4, T, 'Quoique la mer soit agitée, nous verrons', 'quelques', 'dauphins.', '« quelques dauphins » : un petit nombre de dauphins, en un mot avec un s. Le « Quoique » du début est un autre sosie.'),
    QO('h11-oce-402', 4, T, 'Quelques vagues arrivent encore,', 'quoique', 'le vent soit tombé.', 'On peut dire « bien que le vent soit tombé » : c\'est « quoique ». Le « Quelques » du début est un autre sosie.'),
    QO('h11-oce-403', 4, T, 'Quel que soit le récif choisi,', 'quoi que', 'tu y trouves, laisse tout à sa place.', 'Cela veut dire « peu importe ce que tu y trouves » : deux mots. Le « Quel que » du début est une autre carte.'),
    QL('h11-oce-404', 4, T, 'Quoique la plage semble vide, Lou a repéré', 'quelque', 'chose de brillant dans le sable.', 'Devant le nom « chose », « quelque » s\'écrit en un mot, sans s. Il n\'y a pas de « soit » après.'),
    QL('h11-oce-405', 4, T, 'Ces deux plongeurs reviendront demain,', 'quelle que', 'soit la couleur du ciel.', 'Devant « soit », deux mots. On accorde avec « la couleur », féminin singulier, pas avec « plongeurs » : « quelle que ».'),
    QO('h11-oce-406', 4, T, 'Le capitaine sourit,', 'quoique', 'le vent souffle fort et que la pluie tombe.', 'On peut dire « bien que le vent souffle fort » : le sens reste le même. On écrit « quoique » en un mot.'),
    QL('h11-oce-407', 4, T, 'La tortue marine, qui vient de très loin, retrouve sa plage,', 'quel que', 'soit le temps qu\'il fait.', 'Devant « soit », deux mots. On accorde avec « le temps », masculin, et pas avec « la tortue » : « quel que ».'),
    QO('h11-oce-408', 4, T, 'Dans la réserve naturelle, on ne ramasse pas', 'quoi que', 'ce soit.', '« quoi que ce soit » veut dire « n\'importe quoi ». « bien que ce soit » n\'a pas de sens ici : en deux mots.'),
    QL('h11-oce-409', 4, T, 'Ce vieux phare de granit veille sur la côte depuis', 'quelque', 'deux cents ans.', 'Devant un nombre, le mot veut dire « environ » : il ne s\'accorde pas, même devant « ans ». Pas de s.'),
    QO('h11-oce-410', 4, T, 'Le phare tourne,', 'quoique', 'quelques nuages le cachent.', 'On peut dire « bien que quelques nuages le cachent » : c\'est « quoique » en un mot, suivi de « quelques ».')
  ]);

  LettresBank.add('homo-12', [
    // Palier 1 : saisie, phrases simples
    A('h12-oce-101', 1, T, 'Le dauphin', 'a', 'une nageoire sur le dos.', 'On peut dire « le dauphin avait une nageoire » : c\'est le verbe avoir, on écrit « a » sans accent.'),
    ET('h12-oce-102', 1, T, 'Ce matin, la mer', 'est', 'calme comme un lac.', 'On peut dire « la mer était calme » : c\'est le verbe être, on écrit donc « est ».'),
    SO('h12-oce-103', 1, T, 'Les coquillages', 'sont', 'rangés dans un petit seau.', 'On peut dire « les coquillages étaient rangés » : c\'est le verbe être, on écrit donc « sont ».'),
    ON('h12-oce-104', 1, T, 'Les marins de L\'Île au trésor', 'ont', 'hissé la voile.', 'On peut dire « les marins avaient hissé la voile » : c\'est le verbe avoir, on écrit donc « ont ».'),
    OU('h12-oce-105', 1, T, 'Veux-tu observer les phoques', 'ou', 'les dauphins ?', 'On peut dire « ou bien les dauphins » : c\'est un choix entre deux animaux. On écrit « ou » sans accent.'),
    CE('h12-oce-106', 1, T, 'La tortue', 'se', 'repose sur le sable chaud.', 'Avec « je », on dirait « je me repose » : on peut remplacer par « me ». On écrit donc « se ».'),
    LA('h12-oce-107', 1, T, 'Le phare éclaire', 'la', 'mer toute la nuit.', '« la » est devant le nom « mer ». On ne peut pas dire « l\'avait mer » : on écrit « la » sans accent.'),
    LR('h12-oce-108', 1, T, 'Avant de plonger, les deux amis ajustent', 'leurs', 'palmes.', 'Chaque ami a deux palmes : le nom est au pluriel. On écrit donc « leurs » avec un s.'),
    CS('h12-oce-109', 1, T, 'Le pêcheur répare', 'ses', 'filets et son bateau.', 'Au singulier, on dirait « son filet », comme « son bateau » : ce sont les siens. On écrit « ses ».'),
    ME('h12-oce-110', 1, T, 'J\'aime nager,', 'mais', 'je préfère lire Le Royaume de Kensuké.', 'On peut dire « pourtant je préfère lire » : les deux idées s\'opposent. On écrit « mais ».'),

    // Palier 2 : saisie, autres cartes
    PP('h12-oce-201', 2, T, 'Pour échapper à ses ennemis, le poulpe', 'peut', 'changer de couleur en un instant.', 'On peut dire « le poulpe pouvait changer de couleur » : c\'est le verbe pouvoir, on écrit « peut ».'),
    TT('h12-oce-202', 2, T, 'Les baleines à bosse reviennent ici', 'tous', 'les hivers.', 'Devant « les hivers », nom masculin pluriel, on écrit « tous » avec un s.'),
    PT('h12-oce-203', 2, T, 'Ce soir, le soleil se couche', 'plus tôt', 'qu\'hier sur le port.', 'On peut dire le contraire, « plus tard qu\'hier » : on parle de l\'heure. On écrit « plus tôt » en deux mots.'),
    QQ('h12-oce-204', 2, T, '', 'Quand', 'la marée descend, les crabes sortent de leur trou.', 'On peut dire « Lorsque la marée descend » : on parle du moment. On écrit donc « quand ».'),
    CT('h12-oce-205', 2, T, 'Le voilier', 's\'est', 'éloigné doucement du port.', 'C\'est le verbe « s\'éloigner » : avec « je », on dirait « je me suis éloigné ». On écrit « s\'est ».'),
    PE('h12-oce-206', 2, T, 'Les enfants pique-niquent', 'près', 'des rochers, au bord de l\'eau.', '« près des rochers » veut dire « pas loin des rochers ». « prête des rochers » n\'a pas de sens : c\'est « près ».'),
    QE('h12-oce-207', 2, T, '', 'Quelle', 'belle vague arrive vers les surfeurs !', '« vague » est un nom féminin singulier : on écrit « quelle ». « Qu\'il belle vague » n\'a pas de sens.'),
    NY('h12-oce-208', 2, T, 'Ce rocher est glissant : Léo', 'n\'y', 'monte pas.', 'On peut dire « Léo ne monte pas là, sur ce rocher » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    SN('h12-oce-209', 2, T, 'La lumière du phare tourne', 'sans', 'arrêt toute la nuit.', 'Le contraire serait « avec des arrêts » : « sans » est le contraire de « avec ». On écrit donc « sans ».'),
    DN('h12-oce-210', 2, T, 'Des centaines de petits poissons argentés nagent', 'dans', 'le bleu du lagon.', '« dans » dit où nagent les poissons : à l\'intérieur du lagon. Aucun verbe ne suit : ce n\'est pas « d\'en ».'),

    // Palier 3 : saisie, cas un peu plus fins
    LA('h12-oce-301', 3, T, 'Ce coquillage, Lucie', 'l\'a', 'trouvé sous une algue.', 'On peut dire « Lucie l\'avait trouvé » : c\'est « le » + le verbe avoir. On écrit « l\'a ».'),
    A('h12-oce-302', 3, T, 'Le chalutier a mis le cap sur le port', 'à', 'la tombée de la nuit.', 'Le « a » de « a mis » est le verbe avoir. Ici, « avait la tombée de la nuit » n\'a pas de sens : c\'est « à ».'),
    OU('h12-oce-303', 3, T, 'Voici la plage', 'où', 'pondent les tortues marines.', '« où » indique un lieu, la plage. On ne peut pas dire « ou bien pondent » : on met un accent.'),
    LR('h12-oce-304', 3, T, 'Les marins aiment les dauphins et', 'leur', 'parlent doucement.', 'Devant le verbe « parlent », on peut dire « lui parlent » : le pronom personnel « leur », devant un verbe, ne prend jamais de s.'),
    SO('h12-oce-305', 3, T, 'Le phoque et', 'son', 'petit se chauffent au soleil sur la digue.', 'On peut dire « mon petit » : le petit est au phoque. « étaient petit » n\'a pas de sens : c\'est « son ».'),
    ON('h12-oce-306', 3, T, '', 'On', 'n\'aperçoit aucun bateau dans la brume.', 'On peut dire « Il n\'aperçoit aucun bateau » : c\'est « on ». Le « n\' » de la négation ne change rien.'),
    QU('h12-oce-307', 3, T, 'Les surfeurs restent à l\'eau,', 'quoique', 'les vagues, ce matin, soient bien petites.', 'Un groupe de mots s\'intercale. On peut dire « bien que les vagues soient petites » : c\'est « quoique ».'),
    QK('h12-oce-308', 3, T, '', 'Quel que', 'soit le vent, les mouettes planent au-dessus du port.', 'Devant « soit », deux mots. « le vent » est masculin singulier : on écrit « quel que », sans e.'),
    NY('h12-oce-309', 3, T, 'Cette petite île n\'a', 'ni', 'port ni phare.', 'Le « ne » est déjà dans « n\'a ». Ici, le mot relie deux choses absentes, le port et le phare : c\'est « ni ».'),
    TT('h12-oce-310', 3, T, 'Le gardien a nettoyé', 'toute', 'la lanterne du phare.', '« la lanterne » est un nom féminin singulier : on écrit « toute », avec un e et sans s.'),

    // Palier 4 : pièges, deux sosies dans la même phrase
    A('h12-oce-401', 4, T, 'Le marin', 'a', 'à réparer sa voile avant demain.', 'On peut dire « le marin avait à réparer » : c\'est « a ». Le « à » qui suit ne passe pas le test : il garde l\'accent.'),
    ET('h12-oce-402', 4, T, 'Le phare est haut', 'et', 'il est peint en rouge et blanc.', 'On peut dire « et puis il est peint » : le mot relie deux idées, c\'est « et ». Les deux « est » sont le verbe être.'),
    SO('h12-oce-403', 4, T, 'Le capitaine et son second', 'sont', 'sur le pont.', 'On peut dire « étaient sur le pont » : c\'est le verbe être, « sont ». Le « son » de « son second » est un autre sosie.'),
    CE('h12-oce-404', 4, T, '', 'Ce', 'que les baleines se disent en chantant reste un mystère.', 'On ne peut pas dire « Me que les baleines… » : c\'est « ce ». Le « se » de « se disent » est devant le verbe.'),
    CT('h12-oce-405', 4, T, 'La mouette', 's\'est', 'posée sur la jetée, là où c\'est calme.', 'Avec « je », on dirait « je me suis posée » : c\'est « s\'est ». Le « c\'est » plus loin veut dire « cela est ».'),
    QQ('h12-oce-406', 4, T, '', 'Quant', 'aux baleines, elles chantent pour communiquer.', '« Quant à » veut dire « pour ce qui est de ». « Lorsque aux baleines » n\'a pas de sens : on écrit « quant ».'),
    PT('h12-oce-407', 4, T, 'Ce n\'est pas un requin, c\'est', 'plutôt', 'un gros dauphin.', 'Ici, le mot veut dire « de préférence », « mieux dit ». « plus tard un gros dauphin » n\'a pas de sens : en un mot.'),
    TT('h12-oce-408', 4, T, 'Après la plongée, nous rinçons', 'tout', 'le matériel à l\'eau douce.', '« le matériel » est un nom masculin singulier : on écrit « tout », sans s, même s\'il y a beaucoup d\'objets.'),
    QE('h12-oce-409', 4, T, 'Ma sœur est en haut du phare : je crois', 'qu\'elle', 'a vu une baleine au large.', 'Il s\'agit de ma sœur, et on peut dire « je crois qu\'il a vu une baleine » : c\'est « que » + « elle ». On écrit « qu\'elle ».'),
    PP('h12-oce-410', 4, T, 'Il y a peu de vent : le voilier ne', 'peut', 'pas avancer.', 'On peut dire « ne pouvait pas avancer » : c\'est « peut ». Le « peu » de « peu de vent » veut dire « pas beaucoup ».')
  ]);
})();
