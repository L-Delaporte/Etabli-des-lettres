/** Thème cuisine : phrases des terres 5 à 8 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'cuisine';
  const S = LettresBank.form('us-5', 'us-s-ss');
  const G = LettresBank.form('us-6', 'us-g-gu');
  const V = LettresBank.form('us-7', 'us-savants');
  const N = LettresBank.form('us-8', 'us-tion');

  LettresBank.add('us-5', [
    // Palier 1 : QCM, le son « s » ou « z » s'entend bien dans la phrase
    S('u5-cui-101', 1, T, 'Le chef ajoute une', 'pin…ée', 'pincée', 'de sel dans la soupe.', 'Après le n, le c fait « s » devant é : une pincée. Devant le é, pas besoin de cédille.', ['pinsée', 'pinssée', 'pinçée']),
    S('u5-cui-102', 1, T, 'Le matin, je bois mon chocolat chaud dans une grande', 'ta…e', 'tasse', '.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « taze ».', ['tase', 'tace', 'taçe']),
    S('u5-cui-103', 1, T, 'Dans mon jus de fruits, je mets un', 'gla…on', 'glaçon', 'pour le rafraîchir.', 'Devant le o, le c prend une cédille pour faire « s » : un glaçon. Sans elle, on lirait « glakon », avec un son « k ».', ['glacon', 'glason', 'glasson']),
    S('u5-cui-104', 1, T, 'Au marché, nous achetons une barquette de', 'frai…es', 'fraises', 'bien sucrées.', 'On entend « z » entre deux voyelles : un seul s suffit, comme dans « une rose ».', ['fraisses', 'fraices', 'fraiçes']),
    S('u5-cui-105', 1, T, 'Au pique-nique, papa fait griller une', 'sauci…e', 'saucisse', 'pour chacun.', 'On entend « s » entre deux voyelles : on double le s. Avec un seul s, on lirait « saucize ».', ['saucise', 'saucice', 'sauciçe']),
    S('u5-cui-106', 1, T, 'Le', 'cui…inier', 'cuisinier', 'du restaurant porte une grande toque blanche.', 'On entend « z » entre deux voyelles : un seul s suffit. C\'est la même famille que « cuisine ».', ['cuissinier', 'cuicinier', 'cuiçinier']),
    S('u5-cui-107', 1, T, 'Doucement, je commence à', 'ver…er', 'verser', 'le lait dans la pâte à crêpes.', 'Après une consonne comme le r, un seul s suffit pour faire « s » : verser, comme une danse.', ['versser', 'vercer', 'verçer']),
    S('u5-cui-108', 1, T, 'La baguette est un pain', 'fran…ais', 'français', 'célèbre dans le monde entier.', 'Devant le a, le c a besoin d\'une cédille pour faire « s » : français. Sans elle, on lirait « frankais ».', ['francais', 'fransais', 'franssais']),
    S('u5-cui-109', 1, T, 'Au petit-déjeuner, je bois un jus d\'orange', 'pre…é', 'pressé', '.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « prézé ».', ['presé', 'precé', 'preçé']),
    S('u5-cui-110', 1, T, 'Un filet de jus de', '…itron', 'citron', 'rend la salade de fruits plus fraîche.', 'Le c fait « s » devant e, i, y : un citron. Pense à « citronnade », de la même famille.', ['sitron', 'ssitron', 'çitron']),

    // Palier 2 : saisie, cas simples
    S('u5-cui-201', 2, T, 'Au goûter, une', 'boi…on', 'boisson', 'fraîche accompagne les crêpes.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « boizon ».'),
    S('u5-cui-202', 2, T, 'Mamie fait sécher des grains de', 'rai…in', 'raisin', 'au soleil.', 'Le son « z » entre deux voyelles s\'écrit avec un seul s : raisin, comme rose et maison.'),
    S('u5-cui-203', 2, T, 'Le lait chauffe doucement dans la', 'ca…erole', 'casserole', '.', 'On entend « s » entre deux voyelles : on écrit deux s. Avec un seul s, on lirait « cazerole ».'),
    S('u5-cui-204', 2, T, 'Papa nappe les pâtes d\'une', 'sau…e', 'sauce', 'tomate maison.', 'Le c fait « s » devant e : une sauce. Avec un seul s, on entendrait « z » entre deux voyelles.'),
    S('u5-cui-205', 2, T, 'Mamie prépare la soupe à sa', 'fa…on', 'façon', ', avec beaucoup de poireaux.', 'Devant le o, le c prend une cédille pour faire « s » : une façon. Sans elle, on lirait « facon » avec « k ».'),
    S('u5-cui-206', 2, T, 'Mon frère adore la', 'mou…e', 'mousse', 'au chocolat bien légère.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « mouze ».'),
    S('u5-cui-207', 2, T, 'Ajoute une cuillère de', '…ucre', 'sucre', 'dans la pâte à gâteau.', 'Au début d\'un mot, un seul s suffit pour faire « s » : le sucre, comme un sac. Pense à « sucré ».'),
    S('u5-cui-208', 2, T, 'Papa pèse la farine sur la', 'balan…e', 'balance', 'de la cuisine.', 'Après le n, le c fait « s » devant e : une balance. Devant le e, pas besoin de cédille.'),
    S('u5-cui-209', 2, T, 'Le temps de', 'cui…on', 'cuisson', 'des pâtes est écrit sur le paquet.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « cuizon ».'),
    S('u5-cui-210', 2, T, 'Le soir, Lina boit une', 'ti…ane', 'tisane', 'au tilleul avant de dormir.', 'Entre le i et le a, on entend « z » : un seul s suffit. Avec deux s, on lirait « tissane ».'),

    // Palier 3 : saisie, tous les cas mêlés
    S('u5-cui-301', 3, T, 'Nous achetons des éclairs à la', 'pâti…erie', 'pâtisserie', 'du quartier.', 'On entend « s » entre deux voyelles : on double le s. Pense à « pâtissier », de la même famille.'),
    S('u5-cui-302', 3, T, 'Le dimanche, je trempe mon', 'croi…ant', 'croissant', 'dans mon chocolat chaud.', 'On entend « s » entre deux voyelles : il faut deux s. Avec un seul s, on lirait « croizant ».'),
    S('u5-cui-303', 3, T, 'Cette soupe de potiron est vraiment', 'déli…ieuse', 'délicieuse', '!', 'Le c fait « s » devant i : délicieuse. Pense à « délice », de la même famille, qui s\'écrit aussi avec un c.'),
    S('u5-cui-304', 3, T, 'Le pâtissier étale un', 'gla…age', 'glaçage', 'rose sur les beignets.', 'Devant le a, le c prend une cédille pour faire « s ». Pense à « glace » : la cédille garde le c doux.'),
    S('u5-cui-305', 3, T, 'Ce soir, nous mangeons des', 'la…agnes', 'lasagnes', 'au four.', 'Entre deux voyelles, on entend « z » : un seul s suffit. Avec deux s, on lirait « lassagnes ».'),
    S('u5-cui-306', 3, T, 'Avec un', 'pin…eau', 'pinceau', ', le boulanger dore les brioches au jaune d\'œuf.', 'Après le n, le c fait « s » devant e : un pinceau. Devant le e, pas besoin de cédille.'),
    S('u5-cui-307', 3, T, 'Après le repas, toute la famille fait la', 'vai…elle', 'vaisselle', 'en chantant.', 'Entre deux voyelles, on entend « s » : on double le s. Avec un seul s, on lirait « vaizelle ».'),
    S('u5-cui-308', 3, T, 'Pour accompagner les frites, je prends de la', 'mayonnai…e', 'mayonnaise', '.', 'Le son « z » entre deux voyelles s\'écrit avec un seul s. Mayonnaise finit comme « fraise ».'),
    S('u5-cui-309', 3, T, 'À la boulangerie, je choisis un', 'chau…on', 'chausson', 'aux pommes.', 'Entre deux voyelles, on entend « s » : il faut deux s. Avec un seul s, on lirait « chauzon ».'),
    S('u5-cui-310', 3, T, 'Nous', 'commen…ons', 'commençons', 'la recette par la pâte à tarte.', 'Devant le o, le c prend une cédille pour garder le son « s » : nous commençons, comme dans « commencer ».'),

    // Palier 4 : pièges, une lettre de plus et le mot change de sens
    S('u5-cui-401', 4, T, 'Le pâtissier fouette une crème bien', 'épai…e', 'épaisse', '.', 'Au féminin, épais devient épaisse : deux s pour garder le son « s ». Avec un seul, on lirait « épaize ».'),
    S('u5-cui-402', 4, T, 'Avant de servir la salade, le chef l\'', 'assai…onne', 'assaisonne', 'd\'huile et de citron.', 'Piège : le mot commence par deux s qui font « s », puis un seul s entre deux voyelles qui fait « z ». Assaisonner est de la même famille que « saison ».'),
    S('u5-cui-403', 4, T, 'Le chef', 're…oit', 'reçoit', 'ses invités avec un grand sourire.', 'Devant le o, le c prend une cédille : il reçoit. Devant e, elle disparaît : recevoir, nous recevons.'),
    S('u5-cui-404', 4, T, 'Pendant la cuisson, papa doit', 'arro…er', 'arroser', 'le poulet avec son jus.', 'Pense à « arrosoir » : un seul s, qui chante « z » entre deux voyelles. Avec deux s, on entendrait « s » et non « z ».'),
    S('u5-cui-405', 4, T, 'Avant de cuisiner, le chef nous donne un', 'aper…u', 'aperçu', 'de son menu de fête.', 'Devant le u, le c prend une cédille pour faire « s » : un aperçu. Pense à « apercevoir » : devant le e, le c reste sans cédille.'),
    S('u5-cui-406', 4, T, 'Pour faire une omelette, je dois', 'ca…er', 'casser', 'quatre œufs dans un bol.', 'Deux s pour entendre « s » : casser des œufs. Avec un seul s, c\'est « caser », ranger dans une petite place.'),
    S('u5-cui-407', 4, T, 'Le boulanger saupoudre ses petits pains de graines de', 'sé…ame', 'sésame', '.', 'Entre le é et le a, on entend « z » : un seul s suffit. Le début du mot, lui, prend un s simple.'),
    S('u5-cui-408', 4, T, 'Ensemble, nous', 'pla…ons', 'plaçons', 'les biscuits sur la plaque du four.', 'Le verbe placer s\'écrit avec un c. Devant le o, ce c prend une cédille pour garder « s » : nous plaçons.'),
    S('u5-cui-409', 4, T, 'Sur la terrasse du restaurant, un grand', 'para…ol', 'parasol', 'protège les clients du soleil.', 'Piège : un seul s entre deux voyelles, et pourtant on entend « s ». Parasol est formé de « para » et de « sol », le soleil : le s garde le son qu\'il a au début de « sol ».'),
    S('u5-cui-410', 4, T, 'Je coupe un peu de', '…iboulette', 'ciboulette', 'au-dessus de l\'omelette.', 'Ce mot commence par un c, qui fait « s » devant i : la ciboulette. On ne l\'écrit pas avec un s.')
  ]);

  LettresBank.add('us-6', [
    // Palier 1 : QCM, g dur, g doux, gu, ge
    G('u6-cui-101', 1, T, 'Pour mon anniversaire, mamie prépare un', '…âteau', 'gâteau', 'aux fraises.', 'Devant le a, le g est dur : un gâteau. Pas besoin de u pour garder le son « g ».', ['guâteau', 'jâteau', 'geâteau']),
    G('u6-cui-102', 1, T, 'Ce jus de', '…oyave', 'goyave', 'vient des Antilles.', 'Devant le o, le g est dur : une goyave. Pas besoin d\'ajouter un u pour garder le son « g ».', ['guoyave', 'joyave', 'geoyave']),
    G('u6-cui-103', 1, T, 'Le matin, je presse une', 'oran…e', 'orange', 'pour faire du jus.', 'Devant le e, le g devient doux comme un j : une orange. Avec gu, on lirait « orang-gue ».', ['oranje', 'orangue', 'orangge']),
    G('u6-cui-104', 1, T, 'Sur ma tartine, je mets du', 'froma…e', 'fromage', 'de chèvre.', 'Le son « j » devant e s\'écrit souvent g : un fromage. Pense à « fromager », le marchand de fromages.', ['fromaje', 'fromague', 'fromagge']),
    G('u6-cui-105', 1, T, 'Pendant le repas, papi raconte une', 'bla…e', 'blague', 'qui fait rire toute la table.', 'Pour garder un g dur devant e, on ajoute un u : une blague. Sans lui, on lirait « blaje ».', ['blage', 'blaje', 'blaggue']),
    G('u6-cui-106', 1, T, 'Au marché, je goûte une', 'man…e', 'mangue', 'bien juteuse et sucrée.', 'Pour entendre un g dur à la fin, on écrit gue : une mangue. « Mange » vient du verbe manger.', ['mange', 'manje', 'mangeue']),
    G('u6-cui-107', 1, T, 'Je souffle les dix', 'bou…ies', 'bougies', 'de mon gâteau d\'anniversaire.', 'Devant le i, le g est doux comme un j : une bougie. Avec gu, on entendrait « bou-gui ».', ['boujies', 'bouguies', 'bougeies']),
    G('u6-cui-108', 1, T, 'À la cantine, nous luttons contre le', '…aspillage', 'gaspillage', 'de nourriture.', 'Devant le a, le g est dur : le gaspillage. Pense au verbe « gaspiller », de la même famille.', ['guaspillage', 'jaspillage', 'geaspillage']),
    G('u6-cui-109', 1, T, 'Papa coupe une', 'cour…ette', 'courgette', 'en rondelles pour le gratin.', 'Devant le e, le g est doux comme un j : une courgette. Avec gu, on dirait « cour-guette ».', ['courjette', 'courguette', 'courgeette']),
    G('u6-cui-110', 1, T, 'Mamie fait de la confiture de', 'fi…es', 'figues', 'bien violettes.', 'Pour garder le g dur devant e, on ajoute un u : des figues. Sans lui, on lirait « fije ».', ['figes', 'fijes', 'figgues']),

    // Palier 2 : saisie, cas simples
    G('u6-cui-201', 2, T, 'Léo est très', '…ourmand', 'gourmand', ': il adore les tartes aux pommes.', 'Devant le o, le g est dur : gourmand. Pense à « gourmandise », de la même famille.'),
    G('u6-cui-202', 2, T, 'Ce soir, papa cuisine une', 'auber…ine', 'aubergine', 'farcie au riz.', 'Devant le i, le g se prononce comme un j : une aubergine. Inutile d\'écrire un j.'),
    G('u6-cui-203', 2, T, 'Avec une cuillère en bois, je dois', 'mélan…er', 'mélanger', 'la farine et les œufs.', 'Devant le e, le g est doux comme un j : mélanger. Pense à « mélange », de la même famille.'),
    G('u6-cui-204', 2, T, 'En hiver, un bon', 'pota…e', 'potage', 'aux carottes nous réchauffe.', 'Le son « j » devant e s\'écrit avec un g : un potage, comme un nuage ou une plage.'),
    G('u6-cui-205', 2, T, 'Sur le feu de camp, nous faisons griller des', '…imauves', 'guimauves', 'roses.', 'Pour entendre un g dur devant i, on ajoute un u : une guimauve. Sans lui, on lirait « jimauve ».'),
    G('u6-cui-206', 2, T, 'Le pâtissier coupe une', '…énoise', 'génoise', 'en deux pour la garnir de crème.', 'Devant le é, le g est doux comme un j : une génoise. On ne l\'écrit pas avec un j.'),
    G('u6-cui-207', 2, T, 'Pour le pique-nique, chacun boit dans son', '…obelet', 'gobelet', 'en carton.', 'Devant le o, le g est dur : un gobelet. Pas besoin d\'ajouter un u pour garder le son « g ».'),
    G('u6-cui-208', 2, T, 'Ce repas de fête est un vrai', 'ré…al', 'régal', '!', 'Devant le a, le g est dur : un régal. Pense à « se régaler », de la même famille.'),
    G('u6-cui-209', 2, T, 'Mamie parfume le rôti avec une feuille de', 'sau…e', 'sauge', '.', 'Devant le e, le g est doux comme un j : la sauge, une herbe qui sent bon. On n\'écrit pas de j.'),
    G('u6-cui-210', 2, T, 'Après le repas, je nettoie la table avec une', 'épon…e', 'éponge', '.', 'Le son « j » devant e s\'écrit avec un g : une éponge. Pense à « éponger », de la même famille.'),

    // Palier 3 : saisie, ge devant a ou o, gu devant e ou i
    G('u6-cui-301', 3, T, 'Ce midi, nous', 'man…ons', 'mangeons', 'une salade de pâtes au jardin.', 'Pour garder un g doux devant o, on glisse un e : nous mangeons. Sans lui, on lirait « mangons ».'),
    G('u6-cui-302', 3, T, 'Le marchand pose un', 'ca…ot', 'cageot', 'de pêches sur l\'étal.', 'Devant le o, il faut un e pour garder le g doux : un cageot. Sans lui, on lirait « cagot ».'),
    G('u6-cui-303', 3, T, 'Sur la tarte au citron, le chef dépose une', 'merin…e', 'meringue', 'légère.', 'Pour garder le g dur devant le e final, on écrit gue : une meringue, comme une mangue.'),
    G('u6-cui-304', 3, T, 'Au goûter, je bois une', 'oran…ade', 'orangeade', 'bien fraîche.', 'Devant le a, on glisse un e pour garder le g doux : une orangeade. Elle vient du mot « orange ».'),
    G('u6-cui-305', 3, T, 'Sur la table du réveillon, un', 'bou…oir', 'bougeoir', 'en argent éclaire les assiettes.', 'Devant le o, on glisse un e pour garder le g doux : un bougeoir. Sans lui, on lirait « bougoir ». Pense à « bougie », de la même famille.'),
    G('u6-cui-306', 3, T, 'Pour le repas de Pâques, papa fait cuire un', 'gi…ot', 'gigot', 'avec de l\'ail.', 'Devant le o, le g est dur : un gigot. Le premier g, devant i, est doux comme un j.'),
    G('u6-cui-307', 3, T, 'Le', 'boulan…er', 'boulanger', 'se lève très tôt pour faire le pain.', 'Devant le e, le g est doux comme un j : le boulanger. Pense à « boulangerie », de la même famille.'),
    G('u6-cui-308', 3, T, 'Pour la fête, nous dressons une table très', 'lon…e', 'longue', 'dans le jardin.', 'Pour garder le g dur devant e, on ajoute un u : longue. Sans lui, on lirait « longe ».'),
    G('u6-cui-309', 3, T, 'Chaque matin, le boulanger sort du four des', 'ba…ettes', 'baguettes', 'bien dorées.', 'Pour garder le g dur devant e, on ajoute un u : une baguette. Sans lui, on lirait « bajette ».'),
    G('u6-cui-310', 3, T, 'Pour obtenir une pâte bien lisse, le pâtissier la pétrit', 'lon…ement', 'longuement', '.', 'L\'adverbe se forme sur le féminin « longue » : longuement garde le u pour que le g reste dur devant e.'),

    // Palier 4 : pièges, le u muet et le e glissé
    G('u6-cui-401', 4, T, 'Hier, mon frère', 'parta…ait', 'partageait', 'son goûter avec ses amis.', 'Pour garder le g doux devant a, on glisse un e : il partageait. Sans lui, on lirait « partagait ».'),
    G('u6-cui-402', 4, T, 'Nous', 'plon…ons', 'plongeons', 'les pâtes dans l\'eau bouillante.', 'Le e glissé garde le g doux devant o : nous plongeons. Sans lui, on lirait « plon-gons ».'),
    G('u6-cui-403', 4, T, 'Au jardin de mamie, le', 'fi…ier', 'figuier', 'est couvert de fruits.', 'Pour garder le g dur devant i, on ajoute un u : le figuier, l\'arbre qui donne les figues.'),
    G('u6-cui-404', 4, T, 'Préparer le repas de fête pour trente invités est', 'fati…ant', 'fatigant', ', mais quelle joie !', 'Piège : l\'adjectif s\'écrit sans u, fatigant, car devant a le g est déjà dur. Seul le verbe garde le u : « en se fatiguant ».'),
    G('u6-cui-405', 4, T, 'Ce plat asiatique est parfumé au', 'gin…embre', 'gingembre', '.', 'Devant le e, le g est doux comme un j : le gingembre. Le premier g, devant i, est doux lui aussi.'),
    G('u6-cui-406', 4, T, 'Le caviar, ces petits œufs noirs, vient d\'un grand poisson : l\'', 'estur…on', 'esturgeon', '.', 'Devant le o, on glisse un e pour garder le g doux : l\'esturgeon, comme un pigeon. Sans lui, on lirait « esturgon ».'),
    G('u6-cui-407', 4, T, 'Je bois une', 'gor…ée', 'gorgée', 'de jus de pomme bien frais.', 'Le premier g est dur devant o, le second est doux devant é : une gorgée. Pense à « gorge ».'),
    G('u6-cui-408', 4, T, 'Avant de découper le rôti, le chef', 'ai…ise', 'aiguise', 'la lame de son couteau.', 'Ici, le u de gu se prononce : ai-gu-ise. Il faut l\'écrire, sinon on lirait « aijise ». Pense à « aiguille », de la même famille.'),
    G('u6-cui-409', 4, T, 'Quand nous étions petits, nous', 'man…ions', 'mangions', 'chez mamie le dimanche.', 'Piège : devant i, le g est déjà doux, pas besoin de e : nous mangions. Le e glissé ne sert que devant a ou o, comme dans « nous mangeons ».'),
    G('u6-cui-410', 4, T, 'Pour le repas du dimanche, papa mijote un bœuf', 'bour…ignon', 'bourguignon', '.', 'Devant le i, il faut un u pour garder le g dur : bourguignon. Sans lui, on lirait « bourjignon ». Ce plat vient de Bourgogne.')
  ]);

  LettresBank.add('us-7', [
    // Palier 1 : QCM, ph, th, y, h des mots savants
    V('u7-cui-101', 1, T, 'Le grand-père de Lou boit un', '…é', 'thé', 'vert venu de Chine.', 'Le th se prononce « t » dans ce mot venu de loin : le thé. C\'est un mot à retenir.', ['té', 'tée', 'thée']),
    V('u7-cui-102', 1, T, 'Papa fait dorer les légumes dans un peu d\'', '…uile', 'huile', 'd\'olive.', 'Le h du début ne se prononce pas : l\'huile. Pense à « huiler » un moule, de la même famille.', ['uile', 'huil', 'uil']),
    V('u7-cui-103', 1, T, 'Le pâtissier fait sortir la chantilly d\'un', 'si…on', 'siphon', '.', 'Le ph se prononce « f » : un siphon. C\'est un mot savant venu du grec, à mémoriser.', ['sifon', 'siffon', 'sipon']),
    V('u7-cui-104', 1, T, 'Je prends une', '…oto', 'photo', 'du gâteau avant de le couper.', 'Le ph se prononce « f » : une photo. Pense à « photographie », le mot complet.', ['foto', 'ffoto', 'fhoto']),
    V('u7-cui-105', 1, T, 'Au marché, nous achetons des', '…aricots', 'haricots', 'verts tout frais.', 'Le h de haricot ne se prononce pas, mais il empêche la liaison : on dit « les / haricots ».', ['aricots', 'haricos', 'aricos']),
    V('u7-cui-106', 1, T, 'La salade niçoise contient du', '…on', 'thon', ', des tomates et des œufs.', 'Le th se prononce « t » : le thon, un poisson. « Ton » sans h est un autre mot : ton livre.', ['ton', 'tton', 'tont']),
    V('u7-cui-107', 1, T, 'Le pâtissier monte une', 'p…ramide', 'pyramide', 'de choux à la crème.', 'Le y se prononce « i » : une pyramide. Ce mot savant vient du grec ancien.', ['piramide', 'pïramide', 'pyramyde']),
    V('u7-cui-108', 1, T, 'Dans ma soupe, les pâtes ont la forme des lettres de l\'', 'al…abet', 'alphabet', '.', 'Le ph se prononce « f » : l\'alphabet. Ce mot vient des deux premières lettres grecques, alpha et bêta.', ['alfabet', 'alpabet', 'alffabet']),
    V('u7-cui-109', 1, T, 'En forêt, nous cueillons des', 'm…rtilles', 'myrtilles', 'pour faire une tarte.', 'Le y se prononce « i » : une myrtille. C\'est un mot à mémoriser, comme « pyramide ».', ['mirtilles', 'mïrtilles', 'myrtiles']),
    V('u7-cui-110', 1, T, 'Cette tarte à la', 'r…ubarbe', 'rhubarbe', 'est acide et sucrée à la fois.', 'Après le r, on écrit un h qui ne se prononce pas : la rhubarbe. C\'est un mot à mémoriser.', ['rubarbe', 'rrubarbe', 'hrubarbe']),

    // Palier 2 : saisie, cas simples
    V('u7-cui-201', 2, T, 'Ma soupe aux carottes est parfumée au', 't…m', 'thym', '.', 'Le thym cache deux lettres savantes : un h après le t et un y. Ce mot est à mémoriser.'),
    V('u7-cui-202', 2, T, 'Vérifie bien l\'', 'or…ographe', 'orthographe', 'de ta liste de courses.', 'Le th se prononce « t » : l\'orthographe. Le ph, lui, se prononce « f ». Ce mot est à mémoriser.'),
    V('u7-cui-203', 2, T, 'En cuisine, on se lave les mains : c\'est une règle d\'', '…ygiène', 'hygiène', '.', 'Ce mot savant commence par hy : l\'hygiène. Le h ne se prononce pas et le y se lit « i ».'),
    V('u7-cui-204', 2, T, 'Le chef nous montre sa', 'te…nique', 'technique', 'pour retourner une crêpe.', 'Dans ce mot savant, ch se prononce « k » : la technique. Pense à « technicien », de la même famille.'),
    V('u7-cui-205', 2, T, 'Pour réussir la pâte, suis bien la', 'mé…ode', 'méthode', 'de la recette.', 'Le th se prononce « t » : la méthode. C\'est un mot savant venu du grec, à mémoriser.'),
    V('u7-cui-206', 2, T, 'La recette du gâteau de mamie reste un', 'm…stère', 'mystère', 'pour toute la famille.', 'Le y se prononce « i » : un mystère. Pense à « mystérieux », de la même famille.'),
    V('u7-cui-207', 2, T, 'Au restaurant de la plage, papa commande un', '…omard', 'homard', '.', 'Le h de homard ne se prononce pas, mais on dit « le homard », sans apostrophe. À mémoriser.'),
    V('u7-cui-208', 2, T, 'Le persil est vite coupé grâce au', '…achoir', 'hachoir', 'électrique.', 'Pense au verbe « hacher », de la même famille : le h du début se garde, même s\'il est muet.'),
    V('u7-cui-209', 2, T, 'Quand on fait frire, on allume la', '…otte', 'hotte', 'pour chasser la fumée.', 'Le h du début ne se prononce pas, mais on dit « la hotte », sans élision. C\'est un mot à retenir.'),
    V('u7-cui-210', 2, T, 'Le', '…ermomètre', 'thermomètre', 'du pâtissier mesure la chaleur du caramel.', 'Le th se prononce « t » : le thermomètre. « Thermo » veut dire chaleur en grec.'),

    // Palier 3 : saisie, mots plus longs
    V('u7-cui-301', 3, T, 'La vanille est le fruit d\'une fleur, l\'', 'or…idée', 'orchidée', '.', 'Dans ce mot savant, ch se prononce « k » : une orchidée. Ce mot est à mémoriser.'),
    V('u7-cui-302', 3, T, 'Papa lance le', '…ronomètre', 'chronomètre', 'pour cuire les œufs à la coque.', 'Le ch se prononce « k » : un chronomètre. « Chrono » veut dire le temps en grec.'),
    V('u7-cui-303', 3, T, 'Quand il fait chaud, on boit de l\'eau pour s\'', '…ydrater', 'hydrater', '.', 'Ce mot savant commence par hy : s\'hydrater. « Hydro » veut dire eau en grec, comme dans « hydravion ».'),
    V('u7-cui-304', 3, T, 'Le gâteau à étages de Léna est un vrai', 'triom…e', 'triomphe', ': tout le monde l\'applaudit.', 'Le ph se prononce « f » : un triomphe. C\'est un mot savant à mémoriser, comme « photo ».'),
    V('u7-cui-305', 3, T, 'Mon rouleau en bois pour étaler la pâte a la forme d\'un', 'c…lindre', 'cylindre', '.', 'Le y se prononce « i » : un cylindre. C\'est un mot de géométrie à mémoriser.'),
    V('u7-cui-306', 3, T, 'Au marché du port, le marchand vend du', '…areng', 'hareng', 'fumé.', 'Le h du hareng ne se prononce pas, mais il empêche la liaison : « des / harengs ». À retenir.'),
    V('u7-cui-307', 3, T, 'Le boulanger façonne une brioche en forme d\'', 'élé…ant', 'éléphant', '.', 'Le ph se prononce « f » : un éléphant. C\'est un mot savant venu du grec, à mémoriser.'),
    V('u7-cui-308', 3, T, 'Je pétris la pâte au', 'r…thme', 'rythme', 'de la musique.', 'Le y se prononce « i » : le rythme. Ce mot savant cache aussi un th, comme dans « rythmique ».'),
    V('u7-cui-309', 3, T, 'L\'', '…orloge', 'horloge', 'de la cuisine annonce l\'heure du goûter.', 'Le h du début ne se prononce pas : une horloge. C\'est un mot à mémoriser, comme « heure ».'),
    V('u7-cui-310', 3, T, 'Au goûter, je mange un', '…aourt', 'yaourt', 'nature avec du miel.', 'Ce mot venu de la langue turque commence par un y, qu\'on entend comme au début de « yeux » : un yaourt. À mémoriser.'),

    // Palier 4 : pièges, mots savants moins fréquents
    V('u7-cui-401', 4, T, 'Avec le rôti, mamie sert un gratin', 'dau…inois', 'dauphinois', '.', 'Le ph se prononce « f » : dauphinois. Ce plat vient du Dauphiné, une région des Alpes.'),
    V('u7-cui-402', 4, T, 'La soupe au lait de coco est une recette', '…aïlandaise', 'thaïlandaise', '.', 'Le th se prononce « t » : la Thaïlande, une recette thaïlandaise. Le tréma fait entendre a puis i.'),
    V('u7-cui-403', 4, T, 'Fouette bien pour obtenir une pâte', '…omogène', 'homogène', ', sans grumeaux.', 'Ce mot savant commence par un h muet : homogène, c\'est-à-dire pareil partout. À mémoriser.'),
    V('u7-cui-404', 4, T, 'En cuisine, le chef dirige sa brigade comme un chef d\'', 'or…estre', 'orchestre', '.', 'Dans ce mot savant venu du grec, ch se prononce « k » : un orchestre, comme une orchidée ou une chorale.'),
    V('u7-cui-405', 4, T, 'Le samedi, nous faisons les courses à l\'', '…permarché', 'hypermarché', '.', 'En grec, « hyper » veut dire « au-dessus » : il s\'écrit avec un h muet et un y qui se lit « i ».'),
    V('u7-cui-406', 4, T, 'Les enfants goûtent leur premier plat avec', 'en…ousiasme', 'enthousiasme', '.', 'Le th se prononce « t » : l\'enthousiasme. Ce mot savant est long, il faut le mémoriser.'),
    V('u7-cui-407', 4, T, 'Dans la cuisine de grand-mère règne une', 'atmos…ère', 'atmosphère', 'joyeuse.', 'Le ph se prononce « f » : une atmosphère. On le retrouve dans « sphère », une boule.'),
    V('u7-cui-408', 4, T, 'J\'emprunte un livre de recettes à la', 'biblio…èque', 'bibliothèque', '.', 'Le th se prononce « t » : la bibliothèque. On le retrouve dans « discothèque » et « ludothèque ».'),
    V('u7-cui-409', 4, T, 'Pour mamie, le grand repas du dimanche est un', 's…mbole', 'symbole', 'de partage.', 'Le y se prononce « i » : un symbole. C\'est un mot savant à mémoriser, comme « cymbale ».'),
    V('u7-cui-410', 4, T, 'Dans la grande cuisine vide, ma voix fait de l\'', 'é…o', 'écho', '.', 'Ici, ch se prononce « k », comme dans « chorale » : un écho. C\'est un mot savant à mémoriser.')
  ]);

  LettresBank.add('us-8', [
    // Palier 1 : QCM, -tion, -ssion, -sion
    N('u8-cui-101', 1, T, 'La', 'prépara…ion', 'préparation', 'de la pâte à crêpes prend dix minutes.', '-tion est la fin la plus fréquente : la préparation, comme la récréation. Le t s\'y prononce « s ».', ['préparassion', 'préparasion', 'préparacion']),
    N('u8-cui-102', 1, T, 'Mon grand frère a la', 'pa…ion', 'passion', 'de la cuisine.', 'Passion fait partie des noms courants en -ssion qu\'il faut retenir. Pense à « passionné ».', ['pation', 'pasion', 'pacion']),
    N('u8-cui-103', 1, T, 'Choisir entre la tarte et le flan : quelle', 'déci…ion', 'décision', 'difficile !', 'On entend « zion » : c\'est -sion avec un seul s. Une décision, comme la télévision.', ['décition', 'décission', 'décicion']),
    N('u8-cui-104', 1, T, 'À la ferme, nous visitons une', 'planta…ion', 'plantation', 'de tomates.', 'Pense au verbe « planter » : il contient un t, donc on écrit -tion. Une plantation.', ['plantassion', 'plantasion', 'plantacion']),
    N('u8-cui-105', 1, T, 'Avant de dormir, Zoé boit une', 'infu…ion', 'infusion', 'de fleurs.', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « infuser », de la même famille.', ['infution', 'infussion', 'infucion']),
    N('u8-cui-106', 1, T, 'Ce gâteau en forme de château est une', 'créa…ion', 'création', 'de Léo.', 'Création finit par -tion, la fin la plus fréquente. Pense aussi à « récréation ».', ['créassion', 'créasion', 'créacion']),
    N('u8-cui-107', 1, T, 'Ce soir, nous regardons une', 'émi…ion', 'émission', 'de cuisine à la télévision.', 'Le verbe de la famille est « émettre » : avec les verbes en -mettre, c\'est -ssion. Une émission.', ['émition', 'émision', 'émicion']),
    N('u8-cui-108', 1, T, 'La', 'décora…ion', 'décoration', 'du gâteau est en sucre coloré.', '-tion est la fin la plus fréquente : la décoration. Pense aussi à « récréation » ou « natation ».', ['décorassion', 'décorasion', 'décoracion']),
    N('u8-cui-109', 1, T, 'Mamie prépare la', 'ver…ion', 'version', 'sucrée de sa recette de galette.', 'Après le r, on écrit souvent -sion : une version. Le s, après une consonne, se prononce « s ».', ['vertion', 'verssion', 'vercion']),
    N('u8-cui-110', 1, T, 'Lina envoie une', 'invita…ion', 'invitation', 'pour son goûter d\'anniversaire.', 'Pense au verbe « inviter » : il contient un t, donc on écrit -tion. Une invitation.', ['invitassion', 'invitasion', 'invitacion']),

    // Palier 2 : saisie, le verbe de la famille aide
    N('u8-cui-201', 2, T, 'La', 'dégusta…ion', 'dégustation', 'de fromages a lieu au marché.', 'Pense au verbe « déguster » : il contient un t, donc on écrit -tion. La dégustation.'),
    N('u8-cui-202', 2, T, 'La', 'présenta…ion', 'présentation', 'du plat compte autant que le goût.', 'Pense au verbe « présenter » : il a un t, donc le nom s\'écrit -tion. La présentation.'),
    N('u8-cui-203', 2, T, 'Maman nous donne la', 'permi…ion', 'permission', 'de lécher la cuillère.', 'Pense au verbe « permettre » : avec les verbes en -mettre, on écrit -ssion. La permission.'),
    N('u8-cui-204', 2, T, 'Les fruits frais sont bons pour notre', 'alimenta…ion', 'alimentation', '.', 'Pense au verbe « alimenter » : il contient un t, donc on écrit -tion. L\'alimentation.'),
    N('u8-cui-205', 2, T, 'Ce gâteau aux trois chocolats est une', 'explo…ion', 'explosion', 'de saveurs !', 'On entend « zion » : c\'est -sion avec un seul s. Pense au verbe « exploser », de la même famille.'),
    N('u8-cui-206', 2, T, 'Pour l\'', 'occa…ion', 'occasion', ', papa prépare un repas de fête.', 'On entend « zion » après une voyelle : c\'est -sion avec un seul s. Une occasion, comme une décision.'),
    N('u8-cui-207', 2, T, 'La', 'nutri…ion', 'nutrition', 'étudie les aliments et leurs bienfaits.', 'Pense à « nutritif », de la même famille, qui a un t : on écrit -tion. La nutrition.'),
    N('u8-cui-208', 2, T, 'Ce gâteau renversé est une', 'inven…ion', 'invention', 'de mon grand-père.', 'Pense au verbe « inventer » : il contient un t, donc on écrit -tion. Une invention.'),
    N('u8-cui-209', 2, T, 'Chez nous, les crêpes de la Chandeleur sont une', 'tradi…ion', 'tradition', '.', '-tion est la fin la plus fréquente : une tradition. Le t se prononce « s », comme dans « traditionnel ».'),
    N('u8-cui-210', 2, T, 'Avant la randonnée, nous préparons les', 'provi…ions', 'provisions', 'du pique-nique.', 'On entend « zion » après une voyelle : c\'est -sion avec un seul s. Des provisions, comme une division.'),

    // Palier 3 : saisie, mots plus longs
    N('u8-cui-301', 3, T, 'Le fromager propose une', 'sélec…ion', 'sélection', 'de fromages de montagne.', 'Pense au mot « sélectif » : on y entend le t. On écrit donc -tion : la sélection.'),
    N('u8-cui-302', 3, T, 'Ce gâteau donne l\'', 'impre…ion', 'impression', 'd\'être léger comme un nuage.', 'Impression fait partie des noms courants en -ssion à retenir. Pense à « impressionnant ».'),
    N('u8-cui-303', 3, T, 'Pendant le repas, la', 'discu…ion', 'discussion', 'est joyeuse autour de la table.', 'Attention : le verbe « discuter » a un t, mais discussion est un nom courant en -ssion à retenir.'),
    N('u8-cui-304', 3, T, 'Nous visitons une usine de', 'fabrica…ion', 'fabrication', 'de chocolat.', '-tion est la fin la plus fréquente : la fabrication. Pense aussi à « éducation » ou « natation ».'),
    N('u8-cui-305', 3, T, 'Au frais, la', 'conserva…ion', 'conservation', 'des fruits dure plus longtemps.', '-tion est la fin la plus fréquente : la conservation. Le t se prononce « s », comme dans « natation ».'),
    N('u8-cui-306', 3, T, 'Pour réussir des macarons, il faut peser avec', 'préci…ion', 'précision', '.', 'On entend « zion » après une voyelle : -sion avec un seul s. Pense à « précis », de la même famille.'),
    N('u8-cui-307', 3, T, 'Mamie sourit avec', 'émo…ion', 'émotion', 'en goûtant notre premier gâteau.', 'Pense à « émotif », de la même famille, qui contient un t : on écrit -tion. Une émotion.'),
    N('u8-cui-308', 3, T, 'Être fromager est une belle', 'profe…ion', 'profession', '.', 'Profession fait partie des noms courants en -ssion à retenir. Pense à « professionnel ».'),
    N('u8-cui-309', 3, T, 'Fais bien', 'atten…ion', 'attention', ': le plat sort du four, il est très chaud.', 'Pense à « attentif », de la même famille : on y entend le t. On écrit donc -tion.'),
    N('u8-cui-310', 3, T, 'Notre classe part en', 'excur…ion', 'excursion', 'dans une ferme qui fabrique du fromage.', 'Après le r, la fin est -sion : une excursion, comme une version. Ici, un seul s suffit.'),

    // Palier 4 : pièges, la fin entendue ne suffit pas
    N('u8-cui-401', 4, T, 'Vérifie les', 'dimen…ions', 'dimensions', 'du moule avant d\'y mettre la pâte.', 'Attention : après le n, on écrit ici -sion, qui se prononce « s ». Les dimensions, comme une pension.'),
    N('u8-cui-402', 4, T, 'À la cantine, chaque élève a une', 'por…ion', 'portion', 'de frites.', 'Attention : après le r, on écrit ici -tion, et non -sion comme dans « version ». Une portion, à retenir.'),
    N('u8-cui-403', 4, T, 'Une petite promenade après le repas aide à la', 'diges…ion', 'digestion', '.', 'Piège : après le s, le t garde son vrai son « t » : on dit « diges-tion ». On écrit -tion, jamais -ssion. Pense à « digestif ».'),
    N('u8-cui-404', 4, T, 'Ce plat compliqué demande un moment de', 'réfle…ion', 'réflexion', 'avant de commencer.', 'Piège : on entend « ksion », et cela s\'écrit avec un x : la réflexion, comme la connexion. On n\'écrit pas « réflection ».'),
    N('u8-cui-405', 4, T, 'Le serveur nous remercie de notre', 'compréhen…ion', 'compréhension', 'pendant l\'attente.', 'Après le n, on écrit ici -sion : la compréhension, comme une dimension. Pense à « compréhensif », de la même famille, avec un s.'),
    N('u8-cui-406', 4, T, 'Ce gâteau est préparé à l\'', 'inten…ion', 'intention', 'de mon parrain.', 'Après le n, on écrit ici -tion, comme dans « attention ». Pense à « intentionnel ».'),
    N('u8-cui-407', 4, T, 'À dix heures, nous prenons une petite', 'colla…ion', 'collation', ': une pomme et un verre de lait.', 'Le t de collation se prononce « s ». C\'est un nom en -tion à mémoriser : aucun verbe proche ne l\'explique.'),
    N('u8-cui-408', 4, T, 'Le chef sourit avec', 'satisfac…ion', 'satisfaction', ': ses invités ont tout mangé.', 'Après le c, la fin est -tion : la satisfaction, comme une réaction. Pense à « satisfait », avec son t.'),
    N('u8-cui-409', 4, T, 'Ce soir, à titre d\'', 'excep…ion', 'exception', ', nous dînons sur la terrasse.', 'Après le p, on écrit -tion : une exception, comme une réception. Pense à « exceptionnel ». Ici, le c se prononce « k ».'),
    N('u8-cui-410', 4, T, 'Au salon du chocolat, une', 'exposi…ion', 'exposition', 'présente des sculptures sucrées.', 'Le verbe « exposer » n\'a pas de t, mais le nom finit par -tion : une exposition. À retenir.')
  ]);
})();
