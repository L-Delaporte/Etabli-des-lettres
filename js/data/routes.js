/**
 * Les rayons (catégories) et leur route des trophées.
 * Chaque terre contient en interne 4 paliers (une étoile chacun). Une terre sans `bank` est en préparation.
 * inputFrom : premier palier en saisie libre (avant : QCM à 4 choix).
 * img / gardien.img : illustration (fichiers <img>.webp et <img>-mini.webp) ; cover : couverture du rayon (<cover>-mini.webp).
 * gate : trophées de la route nécessaires pour ouvrir la terre (route des trophées).
 * L'ordre des rayons met l'écrit concret d'abord ; la grammaire technique vient en dernier.
 */
window.LETTRES_INTERESTS = [
  { id: 'espace', label: 'Espace', emoji: '🚀' },
  { id: 'animaux', label: 'Animaux', emoji: '🦊' },
  { id: 'sport', label: 'Sport', emoji: '⚽' },
  { id: 'oceans', label: 'Océans', emoji: '🌊' },
  { id: 'aventure', label: 'Aventure', emoji: '🧭' },
  { id: 'mystere', label: 'Mystère', emoji: '🔎' },
  { id: 'mythes', label: 'Mythes et héros', emoji: '🏛️' },
  { id: 'cuisine', label: 'Cuisine', emoji: '🍰' },
  { id: 'voyages', label: 'Voyages', emoji: '✈️' },
  { id: 'inventions', label: 'Inventions', emoji: '💡' }
];

window.LETTRES_RAYONS = [
  {
    id: 'homophones', cover: 'img/rayons/rayon-1', name: 'Homophones', route: 'La route des Sosies', color: 'r1',
    intro: 'Des mots qui se prononcent pareil mais ne s\'écrivent pas pareil. Démasquez-les, terre après terre.',
    terres: [
      { id: 'homo-1', gate: 0, name: 'La Clairière des Sosies', emoji: '🌿', sub: 'a / à · et / est', bank: 'homo-1', inputFrom: 3, img: 'img/terres/homo-01', gardien: { name: 'Les renardeaux jumeaux', img: 'img/gardiens/homo-01' } },
      { id: 'homo-2', gate: 400, name: 'Le Pont des Jumeaux', emoji: '🌉', sub: 'son / sont · on / ont', bank: 'homo-2', inputFrom: 2, img: 'img/terres/homo-02', gardien: { name: 'Le héron passeur', img: 'img/gardiens/homo-02' } },
      { id: 'homo-3', gate: 900, name: 'La Ruelle des Lanternes', emoji: '🏮', sub: 'ou / où · ce / se', bank: 'homo-3', inputFrom: 2, img: 'img/terres/homo-03', gardien: { name: 'Le chat allumeur', img: 'img/gardiens/homo-03' } },
      { id: 'homo-4', gate: 1500, name: 'Le Cabinet des Clés', emoji: '🗝️', sub: 'la / l\'a / là · leur / leurs', bank: 'homo-4', inputFrom: 2, img: 'img/terres/homo-04', gardien: { name: 'La tortue aux clés', img: 'img/gardiens/homo-04' } },
      { id: 'homo-5', gate: 2200, name: 'Le Marais des Faux-Amis', emoji: '🌫️', sub: 'ces / ses / c\'est / s\'est / sait', img: 'img/terres/homo-05', gardien: { name: 'La grenouille à lunettes', img: 'img/gardiens/homo-05' } },
      { id: 'homo-6', gate: 3000, name: 'L\'Horloge du Plus-Tôt', emoji: '🕰️', sub: 'plus tôt / plutôt · quand / quant', img: 'img/terres/homo-06', gardien: { name: 'L\'écureuil horloger', img: 'img/gardiens/homo-06' } },
      { id: 'homo-7', gate: 3900, name: 'Le Théâtre des Masques', emoji: '🎭', sub: 'tout / tous · quel / qu\'elle', img: 'img/terres/homo-07', gardien: { name: 'Le renard comédien', img: 'img/gardiens/homo-07' } },
      { id: 'homo-8', gate: 4900, name: 'Le Moulin des Peut-Être', emoji: '🌾', sub: 'peu / peut / peux · ni / n\'y', img: 'img/terres/homo-08', gardien: { name: 'Le lièvre meunier', img: 'img/gardiens/homo-08' } },
      { id: 'homo-9', gate: 6000, name: 'Le Port des Sans-Souci', emoji: '⚓', sub: 'sans / s\'en · dans / d\'en', img: 'img/terres/homo-09', gardien: { name: 'Le phoque capitaine', img: 'img/gardiens/homo-09' } },
      { id: 'homo-10', gate: 7200, name: 'La Forge des Mais', emoji: '⚒️', sub: 'mes / mais / met · près / prêt', img: 'img/terres/homo-10', gardien: { name: 'Le blaireau forgeron', img: 'img/gardiens/homo-10' } },
      { id: 'homo-11', gate: 8500, name: 'L\'Observatoire des Quoique', emoji: '🔭', sub: 'quoique / quoi que · on / on n\'', img: 'img/terres/homo-11', gardien: { name: 'La chouette astronome', img: 'img/gardiens/homo-11' } },
      { id: 'homo-12', gate: 10000, name: 'La Tour du Grand Piège', emoji: '🏰', sub: 'tous les sosies mélangés', img: 'img/terres/homo-12', gardien: { name: 'Le dragon bibliothécaire', img: 'img/gardiens/homo-12' } }
    ]
  },
  { id: 'usage', cover: 'img/rayons/rayon-2', name: 'Orthographe d\'usage', route: 'La route des Lettres Muettes', color: 'r2', terres: [] },
  {
    id: 'accords', cover: 'img/rayons/rayon-3', name: 'Accords', route: 'La route des Chaînes', color: 'r3',
    intro: "Le nom est le chef : il donne ses marques à ceux qui l'accompagnent. Suis la chaîne, maillon après maillon.",
    terres: [
      { id: 'acc-1', gate: 0, name: 'Le Jardin des Pluriels', emoji: '🌱', sub: 'un chat, des chats · un cheval, des chevaux', bank: 'acc-1', inputFrom: 2, gardien: { name: 'Le hérisson jardinier' } },
      { id: 'acc-2', gate: 400, name: 'Le Marché des Adjectifs', emoji: '🧺', sub: 'petit, petite, petits, petites', bank: 'acc-2', inputFrom: 2, gardien: { name: 'La pie marchande' } },
      { id: 'acc-3', gate: 900, name: "La Place du Chef d'Orchestre", emoji: '🎼', sub: 'il chante, ils chantent', bank: 'acc-3', inputFrom: 2, gardien: { name: "Le merle chef d'orchestre" } },
      { id: 'acc-4', gate: 1500, name: 'Le Fil des Chaînes', emoji: '🔗', sub: 'toute la chaîne, du nom au verbe', bank: 'acc-4', inputFrom: 2, gardien: { name: 'La chenille tisserande' } },
      { id: 'acc-5', gate: 2200, name: "La Fontaine d'Être", emoji: '⛲', sub: 'elles sont parties : le participe avec être' },
      { id: 'acc-6', gate: 3000, name: "Le Grenier d'Avoir", emoji: '🏚️', sub: "les fleurs que j'ai cueillies" },
      { id: 'acc-7', gate: 3900, name: "L'Atelier des Couleurs", emoji: '🎨', sub: 'des yeux bleus, des robes orange' },
      { id: 'acc-8', gate: 4900, name: "Les Chiffres d'Or", emoji: '🔢', sub: 'quatre-vingts, deux cents, mille' },
      { id: 'acc-9', gate: 6000, name: 'Le Miroir de Même', emoji: '🪞', sub: 'tout, tous, toute · même, mêmes' },
      { id: 'acc-10', gate: 7200, name: 'Le Pont des Pronominaux', emoji: '🌉', sub: 'elles se sont lavées' },
      { id: 'acc-11', gate: 8500, name: 'Le Palais des Mots Composés', emoji: '🏛️', sub: 'des arcs-en-ciel, des porte-monnaie' },
      { id: 'acc-12', gate: 10000, name: 'La Citadelle des Chaînes', emoji: '🏰', sub: 'tous les accords mélangés' }
    ]
  },
  {
    id: 'conjugaison', cover: 'img/rayons/rayon-4', name: 'Conjugaison', route: 'La route des Saisons', color: 'r4',
    intro: 'Un verbe conjugué, c\'est un radical qui porte le sens et une terminaison qui dit qui agit et quand. Traverse les saisons, un temps après l\'autre.',
    terres: [
      { id: 'conj-1', gate: 0, name: 'Le Verger du Présent', emoji: '🍎', sub: 'je finis, nous commençons, il prend', bank: 'conj-1', inputFrom: 2, gardien: { name: 'La taupe jardinière' } },
      { id: 'conj-2', gate: 400, name: "La Rivière de l'Imparfait", emoji: '🏞️', sub: 'il jouait, nous criions, ils étaient', bank: 'conj-2', inputFrom: 2, gardien: { name: 'La loutre conteuse' } },
      { id: 'conj-3', gate: 900, name: 'La Colline du Futur', emoji: '⛰️', sub: 'je chanterai, tu iras, ils viendront', bank: 'conj-3', inputFrom: 2, gardien: { name: 'Le bouquetin éclaireur' } },
      { id: 'conj-4', gate: 1500, name: 'Le Carrefour é, er, ait', emoji: '🪧', sub: 'il va chanter, il a chanté, il chantait', bank: 'conj-4', inputFrom: 2, gardien: { name: 'Le corbeau aiguilleur' } },
      { id: 'conj-5', gate: 2200, name: 'Le Pont du Passé composé', emoji: '🌉', sub: 'j\'ai fini, il a pris, nous avons mis' },
      { id: 'conj-6', gate: 3000, name: 'Le Lac du Conditionnel', emoji: '🛶', sub: 'je chanterai ou je chanterais ?' },
      { id: 'conj-7', gate: 3900, name: 'Le Phare des Ordres', emoji: '🗼', sub: 'chante, finis, allons-y : l\'impératif' },
      { id: 'conj-8', gate: 4900, name: 'La Grotte du Passé simple', emoji: '🕯️', sub: 'il marcha, ils prirent, elle vint' },
      { id: 'conj-9', gate: 6000, name: 'Le Grenier du Plus-que-parfait', emoji: '🧳', sub: 'j\'avais fini, elle était partie' },
      { id: 'conj-10', gate: 7200, name: 'La Forêt du Subjonctif', emoji: '🌲', sub: 'il faut que je sois, que tu ailles' },
      { id: 'conj-11', gate: 8500, name: 'Le Jardin des Participes', emoji: '🌻', sub: 'en chantant, une histoire passionnante' },
      { id: 'conj-12', gate: 10000, name: 'La Cime des Saisons', emoji: '🏔️', sub: 'tous les temps mélangés' }
    ]
  },
  { id: 'dictees', cover: 'img/rayons/rayon-5', name: 'Dictées', route: 'La salle d\'écoute', color: 'r7', terres: [] },
  { id: 'vocabulaire', cover: 'img/rayons/rayon-6', name: 'Vocabulaire', route: 'La route des Racines', color: 'r6', terres: [] },
  { id: 'lire', cover: 'img/rayons/rayon-7', name: 'Lire & comprendre', route: 'La route des Indices', color: 'r5', terres: [] },
  { id: 'grammaire', cover: 'img/rayons/rayon-8', name: 'Grammaire', route: 'La route des Architectes', color: 'r8', terres: [], late: true }
];
