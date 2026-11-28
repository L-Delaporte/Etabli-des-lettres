/**
 * Terre « Le Pont des Jumeaux » : son / sont et on / ont.
 * Il n'existe pas 4 vrais sosies pour ces mots : le palier 1 est un QCM qui mélange les deux paires
 * (son / sont / on / ont), puis l'élève écrit le mot lui-même dès le palier 2 (inputFrom: 2 dans routes.js).
 * Palier 1 : QCM mélangé · Palier 2 : son / sont · Palier 3 : on / ont · Palier 4 : pièges, tout mélangé.
 * Format des questions : voir bank_homo1.js.
 */
(function () {
  const TAG = { 'son-sont': 'homo.son-sont', 'on-ont': 'homo.on-ont' };
  const INPUT_FROM = 2;
  // En début de phrase, tous les choix prennent la majuscule : sinon la bonne réponse se repère toute seule.
  const cap = (t, like) => (like.charAt(0) !== like.charAt(0).toLocaleLowerCase('fr') ? t.charAt(0).toLocaleUpperCase('fr') + t.slice(1) : t);
  const Q = astuce => (id, tier, theme, before, answer, after) => (tier >= INPUT_FROM
    ? { id, tier, theme, kind: 'input', before, after, answer, astuce, tag: TAG[astuce] }
    : {
      id, tier, theme, kind: 'mcq', before, after, astuce,
      options: window.LETTRES_ASTUCES[astuce].options.map(t => (t.toLocaleLowerCase('fr') === answer.toLocaleLowerCase('fr')
        ? { t: answer, ok: true } : { t: cap(t, answer), tag: TAG[astuce] }))
    });
  const SS = Q('son-sont');
  const OO = Q('on-ont');

  window.LETTRES_BANK = window.LETTRES_BANK || {};
  window.LETTRES_BANK['homo-2'] = [
    // Palier 1 : QCM, les deux paires mélangées
    SS('h2-101', 1, 'espace', 'Les étoiles', 'sont', 'très nombreuses cette nuit.'),
    SS('h2-102', 1, 'espace', 'Le robot a envoyé', 'son', 'premier message depuis Mars.'),
    OO('h2-103', 1, 'animaux', 'Les lionceaux', 'ont', 'joué toute la matinée.'),
    OO('h2-104', 1, 'animaux', '', 'On', 'a vu un écureuil dans le parc.'),
    SS('h2-105', 1, 'sport', 'Les joueuses', 'sont', 'prêtes pour la finale.'),
    SS('h2-106', 1, 'sport', 'Le cycliste répare', 'son', 'vélo avant la course.'),
    OO('h2-107', 1, 'oceans', 'Les pêcheurs', 'ont', 'rapporté un énorme thon.'),
    OO('h2-108', 1, 'oceans', 'Au bord de la mer,', 'on', 'entend le cri des mouettes.'),
    SS('h2-109', 1, 'cuisine', 'Les crêpes', 'sont', 'dorées à point.'),
    SS('h2-110', 1, 'cuisine', 'Mamie partage', 'son', 'secret pour réussir la pâte.'),
    OO('h2-111', 1, 'voyages', 'Mes cousins', 'ont', 'pris le bateau pour la Corse.'),
    OO('h2-112', 1, 'voyages', 'En Islande,', 'on', 'peut admirer des aurores boréales.'),
    SS('h2-113', 1, 'mystere', 'Les indices', 'sont', 'cachés dans le jardin.'),
    OO('h2-114', 1, 'inventions', 'Les frères Lumière', 'ont', 'inventé le cinématographe.'),
    SS('h2-115', 1, 'aventure', 'La navigatrice consulte', 'son', 'carnet de bord.'),
    OO('h2-116', 1, 'mythes', 'Dans les légendes,', 'on', 'raconte que Pégase volait jusqu\'aux étoiles.'),

    // Palier 2 : son / sont, à écrire
    SS('h2-201', 2, 'espace', 'Les planètes', 'sont', 'en orbite autour du Soleil.'),
    SS('h2-202', 2, 'animaux', 'Le chien attend', 'son', 'maître devant l\'école.'),
    SS('h2-203', 2, 'oceans', 'Les dauphins', 'sont', 'des animaux très joueurs.'),
    SS('h2-204', 2, 'sport', 'La gardienne de but enfile', 'son', 'maillot vert.'),
    SS('h2-205', 2, 'cuisine', 'Les tartes', 'sont', 'encore tièdes.'),
    SS('h2-206', 2, 'aventure', 'Le pirate cache', 'son', 'trésor sur une île.'),
    SS('h2-207', 2, 'voyages', 'Mes valises', 'sont', 'prêtes depuis hier soir.'),
    SS('h2-208', 2, 'mystere', 'L\'inspectrice range', 'son', 'carnet dans sa poche.'),
    SS('h2-209', 2, 'mythes', 'Zeus lance', 'son', 'éclair du haut de l\'Olympe.'),
    SS('h2-210', 2, 'inventions', 'Les robots de l\'usine', 'sont', 'programmés pour trier les colis.'),
    SS('h2-211', 2, 'inventions', 'L\'inventeur présente', 'son', 'nouveau prototype.'),
    SS('h2-212', 2, 'espace', 'Les cratères de la Lune', 'sont', 'visibles avec de simples jumelles.'),
    SS('h2-213', 2, 'animaux', 'Le koala serre', 'son', 'petit contre lui.'),
    SS('h2-214', 2, 'mythes', 'Les héros de l\'Iliade', 'sont', 'très courageux.'),

    // Palier 3 : on / ont, à écrire
    OO('h2-301', 3, 'espace', 'Les astronautes', 'ont', 'planté un drapeau sur la Lune.'),
    OO('h2-302', 3, 'espace', 'La nuit,', 'on', 'voit la Voie lactée loin des villes.'),
    OO('h2-303', 3, 'animaux', 'Les abeilles', 'ont', 'fabriqué beaucoup de miel cette année.'),
    OO('h2-304', 3, 'animaux', 'Dans la savane,', 'on', 'croise des girafes et des zèbres.'),
    OO('h2-305', 3, 'sport', 'Les supporters', 'ont', 'chanté pendant tout le match.'),
    OO('h2-306', 3, 'sport', 'Au stade,', 'on', 'attend le coup d\'envoi avec impatience.'),
    OO('h2-307', 3, 'oceans', 'Les plongeurs', 'ont', 'découvert une épave.'),
    OO('h2-308', 3, 'cuisine', 'Les cuisiniers', 'ont', 'préparé un festin.'),
    OO('h2-309', 3, 'cuisine', 'Pour faire une mayonnaise,', 'on', 'mélange un jaune d\'œuf, de la moutarde et de l\'huile.'),
    OO('h2-310', 3, 'mystere', 'Les enquêteurs', 'ont', 'relevé des empreintes.'),
    OO('h2-311', 3, 'mystere', 'Dans ce roman,', 'on', 'cherche le coupable jusqu\'à la dernière page.'),
    OO('h2-312', 3, 'mythes', 'Les Grecs', 'ont', 'imaginé des dieux sur l\'Olympe.'),
    OO('h2-313', 3, 'aventure', 'Avec une boussole,', 'on', 'retrouve toujours le nord.'),
    OO('h2-314', 3, 'inventions', 'Les ingénieurs', 'ont', 'construit un pont suspendu.'),

    // Palier 4 : pièges, tout mélangé
    SS('h2-401', 4, 'voyages', 'Où', 'sont', '-ils partis en vacances ?'),
    SS('h2-402', 4, 'oceans', 'Ils', 'sont', 'allés voir les baleines.'),
    OO('h2-403', 4, 'sport', 'Elles', 'ont', 'été félicitées par le jury.'),
    OO('h2-404', 4, 'sport', '', 'On', 'a gagné la coupe !'),
    SS('h2-405', 4, 'animaux', 'Le chat joue avec', 'son', 'ombre sur le mur.'),
    SS('h2-406', 4, 'aventure', 'L\'exploratrice déplie', 'son', 'ancienne carte.'),
    SS('h2-407', 4, 'espace', 'Le Soleil et la Lune', 'sont', 'visibles en même temps ce matin.'),
    SS('h2-408', 4, 'mythes', 'Thor et', 'son', 'marteau ne se quittent jamais.'),
    OO('h2-409', 4, 'animaux', 'Les chiots', 'ont', 'faim après leur promenade.'),
    SS('h2-410', 4, 'cuisine', 'Les biscuits que j\'ai faits', 'sont', 'délicieux.'),
    OO('h2-411', 4, 'mystere', 'Mes amis et moi,', 'on', 'adore les énigmes.'),
    OO('h2-412', 4, 'inventions', '', 'Ont', '-ils trouvé la solution ?'),
    SS('h2-413', 4, 'inventions', 'Les carnets de Léonard de Vinci', 'sont', 'remplis de dessins étonnants.'),
    SS('h2-414', 4, 'espace', 'Avec', 'son', 'télescope, Galilée a observé les lunes de Jupiter.'),
    OO('h2-415', 4, 'cuisine', 'Le chef nous a dit qu\'', 'on', 'pouvait goûter la sauce.'),
    SS('h2-416', 4, 'aventure', 'Les grottes que nous avons explorées', 'sont', 'immenses.')
  ];
})();
