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
  const TAG = { 'a-a': 'homo.a-a', 'et-est': 'homo.et-est' };
  // Paliers 1 et 2 : QCM à 4 sosies (a / à / as / ah, et / est / es / ai).
  // Paliers 3 et 4 : l'élève écrit le mot lui-même (choix du professeur : moins de place au hasard).
  // En début de phrase, tous les choix prennent la majuscule : sinon la bonne réponse se repère toute seule.
  const cap = (t, like) => (like.charAt(0) !== like.charAt(0).toLocaleLowerCase('fr') ? t.charAt(0).toLocaleUpperCase('fr') + t.slice(1) : t);
  const Q = astuce => (id, tier, theme, before, answer, after) => (tier >= 3
    ? { id, tier, theme, kind: 'input', before, after, answer, astuce, tag: TAG[astuce] }
    : {
      id, tier, theme, kind: 'mcq', before, after, astuce,
      options: window.LETTRES_ASTUCES[astuce].options.map(t => (t === answer.toLocaleLowerCase('fr')
        ? { t: answer, ok: true } : { t: cap(t, answer), tag: TAG[astuce] }))
    });
  const AA = Q('a-a');
  const EE = Q('et-est');
  const IN = (id, theme, before, answer, after, astuce) => Q(astuce)(id, 4, theme, before, answer, after);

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
    // « as » et « ah » sont parfois la bonne réponse : sinon l'élève apprendrait à les écarter sans réfléchir
    AA('h1-117', 1, 'sport', 'Tu', 'as', 'couru plus vite que tout le monde !'),
    AA('h1-118', 1, 'animaux', 'Tu', 'as', 'déjà vu un hérisson de près ?'),
    AA('h1-119', 1, 'voyages', '', 'Ah', '! Voilà enfin la mer à l\'horizon.'),
    AA('h1-120', 1, 'cuisine', '', 'Ah', ', ce gâteau sent vraiment bon !'),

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
    // « es » et « ai » sont parfois la bonne réponse
    EE('h1-217', 2, 'espace', 'Tu', 'es', 'le premier à repérer l\'étoile polaire.'),
    EE('h1-218', 2, 'mythes', 'Tu', 'es', 'aussi rusé qu\'Ulysse !'),
    EE('h1-219', 2, 'aventure', 'J\'', 'ai', 'trouvé un vieux coffre au grenier.'),
    EE('h1-220', 2, 'inventions', 'J\'', 'ai', 'construit une petite éolienne en carton.'),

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
    AA('h1-315', 3, 'mystere', 'Tu', 'as', 'résolu l\'énigme en deux minutes !'),
    EE('h1-316', 3, 'oceans', 'Tu', 'es', 'un vrai poisson dans l\'eau !'),
    EE('h1-317', 3, 'sport', 'J\'', 'ai', 'gagné ma première course.'),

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
