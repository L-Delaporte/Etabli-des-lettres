/**
 * Terre « La Clairière des Sosies » : a / à et et / est.
 * Palier 1 : a / à · Palier 2 : et / est · Palier 3 : les deux mélangés · Palier 4 : pièges et saisie libre.
 *
 * Format d'une question :
 *   before / after : la phrase de part et d'autre du trou (after commence par sa ponctuation éventuelle)
 *   kind           : 'mcq' (options) ou 'input' (saisie libre, correction stricte : accents compris)
 *   options        : [{ t, ok }] pour la bonne, [{ t, tag }] pour chaque mauvaise (étiquette du carnet)
 *   answer / tag   : pour la saisie libre, la réponse attendue et l'étiquette de toute autre réponse
 *   astuce         : la carte astuce qui s'applique à la phrase
 * Contenus : textes originaux, positifs, rangés par centre d'intérêt (theme).
 */
(function () {
  const AA = (id, tier, theme, before, answer, after) => ({
    id, tier, theme, kind: 'mcq', before, after, astuce: 'a-a',
    options: answer === 'a' || answer === 'A'
      ? [{ t: answer, ok: true }, { t: answer === 'A' ? 'À' : 'à', tag: 'homo.a-a' }]
      : [{ t: answer === 'À' ? 'A' : 'a', tag: 'homo.a-a' }, { t: answer, ok: true }]
  });
  const EE = (id, tier, theme, before, answer, after) => ({
    id, tier, theme, kind: 'mcq', before, after, astuce: 'et-est',
    options: answer === 'est'
      ? [{ t: 'et', tag: 'homo.et-est' }, { t: 'est', ok: true }]
      : [{ t: 'et', ok: true }, { t: 'est', tag: 'homo.et-est' }]
  });
  const IN = (id, theme, before, answer, after, astuce) => ({
    id, tier: 4, theme, kind: 'input', before, after, answer, astuce,
    tag: astuce === 'a-a' ? 'homo.a-a' : 'homo.et-est'
  });

  window.LETTRES_BANK = window.LETTRES_BANK || {};
  window.LETTRES_BANK['homo-1'] = [
    // Palier 1 : a / à
    AA('h1-101', 1, 'espace', 'La fusée', 'a', 'quitté la Terre ce matin.'),
    AA('h1-102', 1, 'espace', 'Les astronautes partent', 'à', 'la découverte de Mars.'),
    AA('h1-103', 1, 'animaux', 'Le renard', 'a', 'traversé la clairière sans bruit.'),
    AA('h1-104', 1, 'animaux', 'Le chat dort', 'à', 'côté de la cheminée.'),
    AA('h1-105', 1, 'sport', 'Léna', 'a', 'marqué le but de la victoire.'),
    AA('h1-106', 1, 'sport', 'Nous allons', 'à', 'la piscine tous les mercredis.'),
    AA('h1-107', 1, 'oceans', 'Le dauphin', 'a', 'sauté au-dessus des vagues.'),
    AA('h1-108', 1, 'oceans', 'Le phare s\'allume', 'à', 'la tombée de la nuit.'),
    AA('h1-109', 1, 'cuisine', 'Mon frère', 'a', 'préparé une tarte aux pommes.'),
    AA('h1-110', 1, 'cuisine', 'Cette soupe', 'à', 'la tomate sent délicieusement bon.'),
    AA('h1-111', 1, 'voyages', 'Ma tante', 'a', 'visité Lisbonne l\'été dernier.'),
    AA('h1-112', 1, 'voyages', 'Le train pour Marseille part', 'à', 'huit heures.'),
    AA('h1-113', 1, 'mystere', 'Le détective', 'a', 'trouvé un indice sous le tapis.'),
    AA('h1-114', 1, 'inventions', 'Cette machine', 'à', 'vapeur fascinait les foules.'),
    AA('h1-115', 1, 'aventure', 'L\'exploratrice', 'a', 'franchi la rivière sur un tronc d\'arbre.'),
    AA('h1-116', 1, 'mythes', 'Thésée part', 'à', 'la recherche du Minotaure.'),

    // Palier 2 : et / est
    EE('h1-201', 2, 'espace', 'La Lune', 'est', 'très lumineuse ce soir.'),
    EE('h1-202', 2, 'espace', 'On voit Vénus', 'et', 'Jupiter juste après le coucher du soleil.'),
    EE('h1-203', 2, 'animaux', 'Le hibou', 'est', 'un oiseau qui chasse la nuit.'),
    EE('h1-204', 2, 'animaux', 'Le lièvre', 'et', 'la tortue font la course.'),
    EE('h1-205', 2, 'sport', 'Le match', 'est', 'reporté à cause de la pluie.'),
    EE('h1-206', 2, 'sport', 'Il court vite', 'et', 'ne s\'arrête jamais.'),
    EE('h1-207', 2, 'oceans', 'L\'eau de la crique', 'est', 'claire comme du cristal.'),
    EE('h1-208', 2, 'oceans', 'Les mouettes', 'et', 'les goélands survolent le port.'),
    EE('h1-209', 2, 'aventure', 'La carte du trésor', 'est', 'cachée dans un vieux coffre.'),
    EE('h1-210', 2, 'aventure', 'Les explorateurs ont grimpé', 'et', 'ont enfin vu la vallée.'),
    EE('h1-211', 2, 'mythes', 'Ulysse', 'est', 'le héros de l\'Odyssée.'),
    EE('h1-212', 2, 'mythes', 'Le cheval ailé', 'et', 'son cavalier traversent les nuages.'),
    EE('h1-213', 2, 'inventions', 'Cette lampe', 'est', 'alimentée par le soleil.'),
    EE('h1-214', 2, 'cuisine', 'Ajoute le sucre', 'et', 'mélange doucement.'),
    EE('h1-215', 2, 'voyages', 'Le village', 'est', 'perché en haut de la colline.'),
    EE('h1-216', 2, 'mystere', 'La clé', 'et', 'le cadenas ont disparu.'),

    // Palier 3 : les deux sosies mélangés
    AA('h1-301', 3, 'voyages', 'Notre avion', 'a', 'décollé avec dix minutes d\'avance.'),
    EE('h1-302', 3, 'voyages', 'Le musée', 'est', 'fermé le lundi.'),
    AA('h1-303', 3, 'sport', 'Elle s\'entraîne', 'à', 'la course tous les matins.'),
    EE('h1-304', 3, 'animaux', 'Le panda mange du bambou', 'et', 'dort beaucoup.'),
    AA('h1-305', 3, 'espace', 'Le satellite', 'a', 'envoyé des photos magnifiques.'),
    EE('h1-306', 3, 'oceans', 'La baleine bleue', 'est', 'le plus grand animal du monde.'),
    AA('h1-307', 3, 'mystere', 'Le château', 'a', 'une porte secrète derrière la bibliothèque.'),
    EE('h1-308', 3, 'cuisine', 'Le gâteau', 'est', 'au four depuis vingt minutes.'),
    AA('h1-309', 3, 'aventure', 'Ils sont partis', 'à', 'pied à travers la forêt.'),
    AA('h1-310', 3, 'inventions', 'L\'imprimerie', 'a', 'changé la diffusion des livres.'),
    EE('h1-311', 3, 'mythes', 'Le Minotaure vivait dans un labyrinthe', 'et', 'ne pouvait pas en sortir.'),
    EE('h1-312', 3, 'espace', 'Une comète', 'est', 'passée près de la Terre.'),
    AA('h1-313', 3, 'oceans', 'Le voilier navigue', 'à', 'travers la tempête.'),
    EE('h1-314', 3, 'sport', 'Le gardien plonge', 'et', 'arrête le ballon.'),

    // Palier 4 : pièges, puis saisie libre
    AA('h1-401', 4, 'oceans', 'Le capitaine', 'a', 'à cœur de ramener tout l\'équipage.'),
    AA('h1-402', 4, 'voyages', 'Il', 'a', 'à peine dix ans et il a déjà fait le tour de l\'Europe.'),
    EE('h1-403', 4, 'sport', 'C\'', 'est', 'à toi de jouer !'),
    EE('h1-404', 4, 'animaux', 'Mon chien', 'et', 'mon chat s\'entendent à merveille.'),
    AA('h1-405', 4, 'espace', '', 'À', 'quelle heure la fusée décolle-t-elle ?'),
    EE('h1-406', 4, 'mystere', 'Ce mystère', 'est', 'à la fois étrange et passionnant.'),
    IN('h1-411', 'cuisine', 'Le chef', 'a', 'goûté la sauce avant de servir.', 'a-a'),
    IN('h1-412', 'aventure', 'Nous partons', 'à', 'l\'aventure dès demain.', 'a-a'),
    IN('h1-413', 'voyages', 'Cette île', 'est', 'couverte de palmiers.', 'et-est'),
    IN('h1-414', 'animaux', 'Le soleil brille', 'et', 'les oiseaux chantent.', 'et-est'),
    IN('h1-415', 'espace', 'L\'astronaute', 'a', 'hâte de revoir sa famille.', 'a-a'),
    IN('h1-416', 'sport', 'Le marathon', 'est', 'long de 42 kilomètres.', 'et-est'),
    IN('h1-417', 'oceans', 'Il habite', 'à', 'deux pas de la mer.', 'a-a'),
    IN('h1-418', 'mythes', 'Hercule', 'est', 'célèbre pour ses douze travaux.', 'et-est')
  ];
})();
