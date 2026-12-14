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
  { id: 'inventions', label: 'Inventions', emoji: '💡' },
  { id: 'histoire', label: 'Histoire', emoji: '📜' }
];

window.LETTRES_RAYONS = [
  {
    id: 'homophones', cover: 'img/rayons/rayon-1', name: 'Homophones', route: 'La route des Sosies', color: 'r1',
    intro: 'Des mots qui se prononcent de la même façon, mais ne s\'écrivent pas de la même manière. Démasque-les, terre après terre.',
    terres: [
      { id: 'homo-1', gate: 0, name: 'La Clairière des Sosies', emoji: '🌿', sub: 'a / à · et / est', bank: 'homo-1', inputFrom: 3, img: 'img/terres/homo-01', gardien: { name: 'Les renardeaux jumeaux', img: 'img/gardiens/homo-01' } },
      { id: 'homo-2', gate: 400, name: 'Le Pont des Jumeaux', emoji: '🌉', sub: 'son / sont · on / ont', bank: 'homo-2', inputFrom: 2, img: 'img/terres/homo-02', gardien: { name: 'Le héron passeur', img: 'img/gardiens/homo-02' } },
      { id: 'homo-3', gate: 900, name: 'La Ruelle des Lanternes', emoji: '🏮', sub: 'ou / où · ce / se', bank: 'homo-3', inputFrom: 2, img: 'img/terres/homo-03', gardien: { name: 'Le chat allumeur', img: 'img/gardiens/homo-03' } },
      { id: 'homo-4', gate: 1500, name: 'Le Cabinet des Clés', emoji: '🗝️', sub: 'la / l\'a / là · leur / leurs', bank: 'homo-4', inputFrom: 2, img: 'img/terres/homo-04', gardien: { name: 'La tortue aux clés', img: 'img/gardiens/homo-04' } },
      { id: 'homo-5', gate: 2200, name: 'Le Marais des Sosies trompeurs', emoji: '🌫️', sub: 'ces / ses / c\'est / s\'est / sait', bank: 'homo-5', inputFrom: 2, img: 'img/terres/homo-05', gardien: { name: 'La grenouille à lunettes', img: 'img/gardiens/homo-05' } },
      { id: 'homo-6', gate: 3000, name: 'L\'Horloge du Plus-Tôt', emoji: '🕰️', sub: 'plus tôt / plutôt · quand / quant / qu\'en', bank: 'homo-6', inputFrom: 2, img: 'img/terres/homo-06', gardien: { name: 'L\'écureuil horloger', img: 'img/gardiens/homo-06' } },
      { id: 'homo-7', gate: 3900, name: 'Le Théâtre des Masques', emoji: '🎭', sub: 'tout / tous · quel / qu\'elle', bank: 'homo-7', inputFrom: 2, img: 'img/terres/homo-07', gardien: { name: 'Le renard comédien', img: 'img/gardiens/homo-07' } },
      { id: 'homo-8', gate: 4900, name: 'Le Moulin des Peut-Être', emoji: '🌾', sub: 'peu / peut / peux · ni / n\'y', bank: 'homo-8', inputFrom: 2, img: 'img/terres/homo-08', gardien: { name: 'Le lièvre meunier', img: 'img/gardiens/homo-08' } },
      { id: 'homo-9', gate: 6000, name: 'Le Port des Sans-Souci', emoji: '⚓', sub: 'sans / s\'en · dans / d\'en', bank: 'homo-9', inputFrom: 2, img: 'img/terres/homo-09', gardien: { name: 'Le phoque capitaine', img: 'img/gardiens/homo-09' } },
      { id: 'homo-10', gate: 7200, name: 'La Forge des Mais', emoji: '⚒️', sub: 'mes / mais / met · près / prêt', bank: 'homo-10', inputFrom: 2, img: 'img/terres/homo-10', gardien: { name: 'Le blaireau forgeron', img: 'img/gardiens/homo-10' } },
      { id: 'homo-11', gate: 8500, name: 'L\'Observatoire des Quoique', emoji: '🔭', sub: 'quoique / quoi que · quelque / quel que', bank: 'homo-11', inputFrom: 2, img: 'img/terres/homo-11', gardien: { name: 'La chouette astronome', img: 'img/gardiens/homo-11' } },
      { id: 'homo-12', gate: 10000, name: 'La Tour du Grand Piège', emoji: '🏰', sub: 'tous les sosies mélangés', bank: 'homo-12', inputFrom: 1, img: 'img/terres/homo-12', gardien: { name: 'Le dragon bibliothécaire', img: 'img/gardiens/homo-12' } }
    ]
  },
  {
    id: 'usage', cover: 'img/rayons/rayon-2', name: 'Orthographe d\'usage', route: 'La route des Lettres Muettes', color: 'r2',
    intro: 'Le français cache des lettres qu\'on n\'entend pas, et des sons qui s\'écrivent de plusieurs façons. Mène l\'enquête : chaque mot a des indices qui le trahissent.',
    terres: [
      { id: 'us-1', gate: 0, name: 'Le Jardin des Lettres Muettes', emoji: '🌷', sub: 'chat → chaton, dent → dentiste', bank: 'us-1', inputFrom: 2, img: 'img/terres/us-01', gardien: { name: 'L\'escargot botaniste', img: 'img/gardiens/us-01' } },
      { id: 'us-2', gate: 400, name: 'Le Moulin des Doubles', emoji: '🌬️', sub: 'apporter, belle, chouette, bonne', bank: 'us-2', inputFrom: 2, img: 'img/terres/us-02', gardien: { name: 'Le mulot boulanger', img: 'img/gardiens/us-02' } },
      { id: 'us-3', gate: 900, name: 'La Forêt des Accents', emoji: '🌳', sub: 'été, père, forêt → forestier', bank: 'us-3', inputFrom: 2, img: 'img/terres/us-03', gardien: { name: 'Le pic-vert bûcheron', img: 'img/gardiens/us-03' } },
      { id: 'us-4', gate: 1500, name: 'Le Pont des M', emoji: '🌉', sub: 'une jambe, une pompe, emmener', bank: 'us-4', inputFrom: 2, img: 'img/terres/us-04', gardien: { name: 'Le castor bâtisseur', img: 'img/gardiens/us-04' } },
      { id: 'us-5', gate: 2200, name: 'La Grotte des Serpents', emoji: '🐍', sub: 'une rose, un poisson, un garçon', bank: 'us-5', inputFrom: 2, img: 'img/terres/us-05', gardien: { name: 'La couleuvre spéléologue', img: 'img/gardiens/us-05' } },
      { id: 'us-6', gate: 3000, name: 'Le Ruisseau des G', emoji: '💧', sub: 'un gâteau, la girafe, une guitare', bank: 'us-6', inputFrom: 2, img: 'img/terres/us-06', gardien: { name: 'Le martin-pêcheur garde-rivière', img: 'img/gardiens/us-06' } },
      { id: 'us-7', gate: 3900, name: 'La Halle des Savants', emoji: '⚗️', sub: 'pharmacie, théâtre, chorale', bank: 'us-7', inputFrom: 2, img: 'img/terres/us-07', gardien: { name: 'Le paon apothicaire', img: 'img/gardiens/us-07' } },
      { id: 'us-8', gate: 4900, name: 'Le Grenier des -tion', emoji: '🗃️', sub: 'invention, permission, décision', bank: 'us-8', inputFrom: 2, img: 'img/terres/us-08', gardien: { name: 'La souris archiviste', img: 'img/gardiens/us-08' } },
      { id: 'us-9', gate: 6000, name: 'Le Marché des [o]', emoji: '🥕', sub: 'un vélo, une sauce, un bateau', bank: 'us-9', inputFrom: 2, img: 'img/terres/us-09', gardien: { name: 'Le cochon primeur', img: 'img/gardiens/us-09' } },
      { id: 'us-10', gate: 7200, name: 'Le Phare des Finales', emoji: '🗼', sub: 'un réveil, une abeille, une feuille', bank: 'us-10', inputFrom: 2, img: 'img/terres/us-10', gardien: { name: 'La mouette gardienne de phare', img: 'img/gardiens/us-10' } },
      { id: 'us-11', gate: 8500, name: 'La Ruche des Invariables', emoji: '🐝', sub: 'toujours, beaucoup, longtemps', bank: 'us-11', inputFrom: 2, img: 'img/terres/us-11', gardien: { name: 'Le bourdon apiculteur', img: 'img/gardiens/us-11' } },
      { id: 'us-12', gate: 10000, name: 'La Cime des Lettres', emoji: '🏔️', sub: 'toute l\'orthographe d\'usage mélangée', bank: 'us-12', inputFrom: 2, img: 'img/terres/us-12', gardien: { name: 'Le chamois guide de montagne', img: 'img/gardiens/us-12' } }
    ]
  },
  {
    id: 'accords', cover: 'img/rayons/rayon-3', name: 'Accords', route: 'La route des Chaînes', color: 'r3',
    intro: "Le nom est le chef : il donne ses marques à ceux qui l'accompagnent. Suis la chaîne, maillon après maillon.",
    terres: [
      { id: 'acc-1', gate: 0, name: 'Le Jardin des Pluriels', emoji: '🌱', sub: 'un chat, des chats · un cheval, des chevaux', bank: 'acc-1', inputFrom: 2, img: 'img/terres/acc-01', gardien: { name: 'Le hérisson jardinier', img: 'img/gardiens/acc-01' } },
      { id: 'acc-2', gate: 400, name: 'Le Marché des Adjectifs', emoji: '🧺', sub: 'petit, petite, petits, petites', bank: 'acc-2', inputFrom: 2, img: 'img/terres/acc-02', gardien: { name: 'La pie marchande', img: 'img/gardiens/acc-02' } },
      { id: 'acc-3', gate: 900, name: "La Place du Chef d'Orchestre", emoji: '🎼', sub: 'il chante, ils chantent', bank: 'acc-3', inputFrom: 2, img: 'img/terres/acc-03', gardien: { name: "Le merle chef d'orchestre", img: 'img/gardiens/acc-03' } },
      { id: 'acc-4', gate: 1500, name: 'Le Fil des Chaînes', emoji: '🔗', sub: 'toute la chaîne, du nom au verbe', bank: 'acc-4', inputFrom: 2, img: 'img/terres/acc-04', gardien: { name: 'La chenille tisserande', img: 'img/gardiens/acc-04' } },
      { id: 'acc-5', gate: 2200, name: "La Fontaine d'Être", emoji: '⛲', sub: 'elles sont parties : le participe avec être', bank: 'acc-5', inputFrom: 2, img: 'img/terres/acc-05', gardien: { name: 'Le canard fontainier', img: 'img/gardiens/acc-05' } },
      { id: 'acc-6', gate: 3000, name: "Le Grenier d'Avoir", emoji: '🏚️', sub: "les fleurs que j'ai cueillies", bank: 'acc-6', inputFrom: 2, img: 'img/terres/acc-06', gardien: { name: 'Le loir collectionneur', img: 'img/gardiens/acc-06' } },
      { id: 'acc-7', gate: 3900, name: "L'Atelier des Couleurs", emoji: '🎨', sub: 'des yeux bleus, des robes orange', bank: 'acc-7', inputFrom: 2, img: 'img/terres/acc-07', gardien: { name: 'Le toucan peintre', img: 'img/gardiens/acc-07' } },
      { id: 'acc-8', gate: 4900, name: "Les Chiffres d'Or", emoji: '🔢', sub: 'quatre-vingts, deux cents, mille', bank: 'acc-8', inputFrom: 2, img: 'img/terres/acc-08', gardien: { name: 'Le pangolin trésorier', img: 'img/gardiens/acc-08' } },
      { id: 'acc-9', gate: 6000, name: 'Le Miroir de Même', emoji: '🪞', sub: 'tout, tous, toute · même, mêmes', bank: 'acc-9', inputFrom: 2, img: 'img/terres/acc-09', gardien: { name: 'L\'hermine coquette', img: 'img/gardiens/acc-09' } },
      { id: 'acc-10', gate: 7200, name: 'Le Pont des Pronominaux', emoji: '🌉', sub: 'elles se sont lavées', bank: 'acc-10', inputFrom: 2, img: 'img/terres/acc-10', gardien: { name: 'La grue danseuse', img: 'img/gardiens/acc-10' } },
      { id: 'acc-11', gate: 8500, name: 'Le Palais des Mots Composés', emoji: '🏛️', sub: 'des arcs-en-ciel, des porte-monnaie', bank: 'acc-11', inputFrom: 2, img: 'img/terres/acc-11', gardien: { name: 'L\'ornithorynque assembleur', img: 'img/gardiens/acc-11' } },
      { id: 'acc-12', gate: 10000, name: 'La Citadelle des Chaînes', emoji: '🏰', sub: 'tous les accords mélangés', bank: 'acc-12', inputFrom: 2, img: 'img/terres/acc-12', gardien: { name: 'Le lion sentinelle', img: 'img/gardiens/acc-12' } }
    ]
  },
  {
    id: 'conjugaison', cover: 'img/rayons/rayon-4', name: 'Conjugaison', route: 'La route des Saisons', color: 'r4',
    intro: 'Un verbe conjugué, c\'est un radical qui porte le sens et une terminaison qui dit qui agit et quand. Traverse les saisons, un temps après l\'autre.',
    terres: [
      { id: 'conj-1', gate: 0, name: 'Le Verger du Présent', emoji: '🍎', sub: 'je finis, nous commençons, il prend', bank: 'conj-1', inputFrom: 2, img: 'img/terres/conj-01', gardien: { name: 'La taupe jardinière', img: 'img/gardiens/conj-01' } },
      { id: 'conj-2', gate: 400, name: "La Rivière de l'Imparfait", emoji: '🏞️', sub: 'il jouait, nous criions, ils étaient', bank: 'conj-2', inputFrom: 2, img: 'img/terres/conj-02', gardien: { name: 'La loutre conteuse', img: 'img/gardiens/conj-02' } },
      { id: 'conj-3', gate: 900, name: 'La Colline du Futur', emoji: '⛰️', sub: 'je chanterai, tu iras, ils viendront', bank: 'conj-3', inputFrom: 2, img: 'img/terres/conj-03', gardien: { name: 'Le bouquetin éclaireur', img: 'img/gardiens/conj-03' } },
      { id: 'conj-4', gate: 1500, name: 'Le Carrefour é, er, ait', emoji: '🪧', sub: 'il va chanter, il a chanté, il chantait', bank: 'conj-4', inputFrom: 2, img: 'img/terres/conj-04', gardien: { name: 'Le corbeau aiguilleur', img: 'img/gardiens/conj-04' } },
      { id: 'conj-5', gate: 2200, name: 'Le Pont du Passé composé', emoji: '🌉', sub: 'j\'ai fini, il a pris, nous avons mis', bank: 'conj-5', inputFrom: 2, img: 'img/terres/conj-05', gardien: { name: 'Le kangourou porteur', img: 'img/gardiens/conj-05' } },
      { id: 'conj-6', gate: 3000, name: 'Le Lac du Conditionnel', emoji: '🛶', sub: 'je chanterai ou je chanterais ?', bank: 'conj-6', inputFrom: 2, img: 'img/terres/conj-06', gardien: { name: 'Le flamant rêveur', img: 'img/gardiens/conj-06' } },
      { id: 'conj-7', gate: 3900, name: 'Le Phare des Ordres', emoji: '🗼', sub: 'chante, finis, allons-y : l\'impératif', bank: 'conj-7', inputFrom: 2, img: 'img/terres/conj-07', gardien: { name: 'Le macareux timonier', img: 'img/gardiens/conj-07' } },
      { id: 'conj-8', gate: 4900, name: 'La Grotte du Passé simple', emoji: '🕯️', sub: 'il marcha, ils prirent, elle vint', bank: 'conj-8', inputFrom: 2, img: 'img/terres/conj-08', gardien: { name: 'La chauve-souris conteuse', img: 'img/gardiens/conj-08' } },
      { id: 'conj-9', gate: 6000, name: 'Le Grenier du Plus-que-parfait', emoji: '🧳', sub: 'j\'avais fini, elle était partie', bank: 'conj-9', inputFrom: 2, img: 'img/terres/conj-09', gardien: { name: 'Le hibou gardien des souvenirs', img: 'img/gardiens/conj-09' } },
      { id: 'conj-10', gate: 7200, name: 'La Forêt du Subjonctif', emoji: '🌲', sub: 'il faut que je sois, que tu ailles', bank: 'conj-10', inputFrom: 2, img: 'img/terres/conj-10', gardien: { name: 'La biche rêveuse', img: 'img/gardiens/conj-10' } },
      { id: 'conj-11', gate: 8500, name: 'Le Jardin des Participes', emoji: '🌻', sub: 'en chantant, une histoire passionnante', bank: 'conj-11', inputFrom: 2, img: 'img/terres/conj-11', gardien: { name: 'La coccinelle jardinière', img: 'img/gardiens/conj-11' } },
      { id: 'conj-12', gate: 10000, name: 'La Cime des Saisons', emoji: '🏔️', sub: 'tous les temps mélangés', bank: 'conj-12', inputFrom: 2, img: 'img/terres/conj-12', gardien: { name: 'Le yack montagnard', img: 'img/gardiens/conj-12' } }
    ]
  },
  {
    id: 'dictees', cover: 'img/rayons/rayon-5', name: 'Dictées', route: 'La salle d\'écoute', color: 'r7',
    intro: 'Écoute, écris, puis découvre chaque faute expliquée. Chaque dictée réussie à 80 % donne une étoile ; avec trois étoiles, le gardien de la salle te lance sa dictée-défi.',
    // dictees : numéro de la terre dans les dictées (champ terre de js/data/dictees/*.js) ; 3 dictées à étoile + 1 défi par thème
    terres: [
      { id: 'dic-1', gate: 0, name: 'Le Vestibule des Échos', emoji: '🔔', sub: 'présent · a / à · et / est', dictees: 1, img: 'img/terres/dic-01', gardien: { name: 'Le perroquet portier', img: 'img/gardiens/dic-01' } },
      { id: 'dic-2', gate: 150, name: 'Le Kiosque à Musique', emoji: '🎶', sub: 'pluriel des noms · son / sont · on / ont', dictees: 2, img: 'img/terres/dic-02', gardien: { name: 'La cigale chef d\'orchestre', img: 'img/gardiens/dic-02' } },
      { id: 'dic-3', gate: 300, name: 'La Galerie des Murmures', emoji: '🐚', sub: 'accord de l\'adjectif · ou / où · ce / se', dictees: 3, img: 'img/terres/dic-03', gardien: { name: 'Le bernard-l\'ermite conteur', img: 'img/gardiens/dic-03' } },
      { id: 'dic-4', gate: 450, name: 'Le Jardin des Carillons', emoji: '🎐', sub: 'imparfait · leur / leurs · é / er', dictees: 4, img: 'img/terres/dic-04', gardien: { name: 'Le merle carillonneur', img: 'img/gardiens/dic-04' } },
      { id: 'dic-5', gate: 600, name: 'La Volière des Mots', emoji: '🐦', sub: 'futur · ces / ses · c\'est / s\'est', dictees: 5, img: 'img/terres/dic-05', gardien: { name: 'La mésange messagère', img: 'img/gardiens/dic-05' } },
      { id: 'dic-6', gate: 750, name: 'Le Théâtre d\'Ombres', emoji: '🎭', sub: 'passé composé · questions et dialogues', dictees: 6, img: 'img/terres/dic-06', gardien: { name: 'Le chat souffleur', img: 'img/gardiens/dic-06' } },
      { id: 'dic-7', gate: 900, name: 'Le Phare des Voix', emoji: '🗼', sub: 'participe passé avec être · la / l\'a / là', dictees: 7, img: 'img/terres/dic-07', gardien: { name: 'La mouette veilleuse', img: 'img/gardiens/dic-07' } },
      { id: 'dic-8', gate: 1050, name: 'La Grotte aux Échos', emoji: '🪨', sub: 'passé simple · tout / tous · quand / quant', dictees: 8, img: 'img/terres/dic-08', gardien: { name: 'La chauve-souris écho', img: 'img/gardiens/dic-08' } },
      { id: 'dic-9', gate: 1200, name: 'Le Moulin à Paroles', emoji: '🌬️', sub: 'participe passé avec avoir · peu / peut', dictees: 9, img: 'img/terres/dic-09', gardien: { name: 'Le hamster meunier', img: 'img/gardiens/dic-09' } },
      { id: 'dic-10', gate: 1350, name: 'La Bibliothèque Chuchotante', emoji: '📚', sub: 'sujet éloigné · qui, que, où', dictees: 10, img: 'img/terres/dic-10', gardien: { name: 'Le hibou bibliothécaire', img: 'img/gardiens/dic-10' } },
      { id: 'dic-11', gate: 1500, name: 'L\'Observatoire des Sons', emoji: '🔭', sub: 'tous les accords · plus tôt / plutôt', dictees: 11, img: 'img/terres/dic-11', gardien: { name: 'La girafe astronome', img: 'img/gardiens/dic-11' } },
      { id: 'dic-12', gate: 1650, name: 'La Grande Salle de Concert', emoji: '🎻', sub: 'la grande dictée finale', dictees: 12, img: 'img/terres/dic-12', gardien: { name: 'Le cygne maestro', img: 'img/gardiens/dic-12' } }
    ]
  },
  {
    id: 'vocabulaire', cover: 'img/rayons/rayon-6', name: 'Vocabulaire', route: 'La route des Racines', color: 'r6',
    intro: 'Sous chaque mot se cachent des racines : apprends à les reconnaître, et tu comprendras des mots que tu n\'as jamais lus.',
    terres: [
      { id: 'voc-1', gate: 0, name: 'Le Verger des Familles', emoji: '🍐', sub: 'terre, terrain, terrestre', bank: 'voc-1', inputFrom: 3, img: 'img/terres/voc-01', gardien: { name: 'La marmotte arboricultrice', img: 'img/gardiens/voc-01' } },
      { id: 'voc-2', gate: 400, name: 'La Porte des Préfixes', emoji: '🚪', sub: 'faire, défaire, refaire', bank: 'voc-2', inputFrom: 3, img: 'img/terres/voc-02', gardien: { name: 'Le saint-bernard portier', img: 'img/gardiens/voc-02' } },
      { id: 'voc-3', gate: 900, name: 'L\'Atelier des Suffixes', emoji: '🪚', sub: 'jardin → jardinier, lent → lentement', bank: 'voc-3', inputFrom: 3, img: 'img/terres/voc-03', gardien: { name: 'La fourmi menuisière', img: 'img/gardiens/voc-03' } },
      { id: 'voc-4', gate: 1500, name: 'Le Lac des Synonymes', emoji: '🦢', sub: 'rapide, vif, prompt', bank: 'voc-4', inputFrom: 3, img: 'img/terres/voc-04', gardien: { name: 'Le cygne batelier', img: 'img/gardiens/voc-04' } },
      { id: 'voc-5', gate: 2200, name: 'La Colline des Contraires', emoji: '⛰️', sub: 'généreux ↔ avare', bank: 'voc-5', inputFrom: 3, img: 'img/terres/voc-05', gardien: { name: 'La chèvre funambule', img: 'img/gardiens/voc-05' } },
      { id: 'voc-6', gate: 3000, name: 'Le Miroir des Sens', emoji: '🪞', sub: 'un cœur de pierre', bank: 'voc-6', inputFrom: 3, img: 'img/terres/voc-06', gardien: { name: 'Le caméléon miroitier', img: 'img/gardiens/voc-06' } },
      { id: 'voc-7', gate: 3900, name: 'La Maison aux Mille Sens', emoji: '🏡', sub: 'la souris du chat, la souris de l\'ordinateur', bank: 'voc-7', inputFrom: 3, img: 'img/terres/voc-07', gardien: { name: 'Le koala concierge', img: 'img/gardiens/voc-07' } },
      { id: 'voc-8', gate: 4900, name: 'Le Temple des Racines grecques', emoji: '🏛️', sub: 'géographie, téléphone, biologie', bank: 'voc-8', inputFrom: 3, img: 'img/terres/voc-08', gardien: { name: 'La cigogne archéologue', img: 'img/gardiens/voc-08' } },
      { id: 'voc-9', gate: 6000, name: 'Le Forum des Racines latines', emoji: '📜', sub: 'aquarium, omnivore, multicolore', bank: 'voc-9', inputFrom: 3, img: 'img/terres/voc-09', gardien: { name: 'L\'aigle orateur', img: 'img/gardiens/voc-09' } },
      { id: 'voc-10', gate: 7200, name: 'Le Salon des Expressions', emoji: '🎩', sub: 'avoir le cœur sur la main', bank: 'voc-10', inputFrom: 3, img: 'img/terres/voc-10', gardien: { name: 'Le perroquet maître de cérémonie', img: 'img/gardiens/voc-10' } },
      { id: 'voc-11', gate: 8500, name: 'L\'Escalier des Registres', emoji: '🪜', sub: 'une bagnole, une voiture, une automobile', bank: 'voc-11', inputFrom: 3, img: 'img/terres/voc-11', gardien: { name: 'Le lama majordome', img: 'img/gardiens/voc-11' } },
      { id: 'voc-12', gate: 10000, name: 'La Grande Bibliothèque', emoji: '📚', sub: 'tous les mots mélangés', bank: 'voc-12', inputFrom: 3, img: 'img/terres/voc-12', gardien: { name: 'L\'éléphant libraire', img: 'img/gardiens/voc-12' } }
    ]
  },
  {
    id: 'lire', cover: 'img/rayons/rayon-7', name: 'Lire & comprendre', route: 'La route des Indices', color: 'r5',
    intro: 'Un texte est plein d\'indices : qui, où, quand, pourquoi… Ouvre l\'œil et mène l\'enquête, phrase après phrase.',
    terres: [
      { id: 'lire-1', gate: 0, name: 'La Loge des Personnages', emoji: '🎭', sub: 'qui fait quoi, qui parle ?', bank: 'lire-1', inputFrom: 9, img: 'img/terres/lire-01', gardien: { name: 'La belette costumière', img: 'img/gardiens/lire-01' } },
      { id: 'lire-2', gate: 400, name: 'La Carte du Lieu et du Temps', emoji: '🗺️', sub: 'où et quand se passe l\'histoire', bank: 'lire-2', inputFrom: 9, img: 'img/terres/lire-02', gardien: { name: 'L\'albatros navigateur', img: 'img/gardiens/lire-02' } },
      { id: 'lire-3', gate: 900, name: 'Le Fil des Reprises', emoji: '🧵', sub: 'il, elle, celui-ci : qui est-ce ?', bank: 'lire-3', inputFrom: 9, img: 'img/terres/lire-03', gardien: { name: 'L\'araignée couturière', img: 'img/gardiens/lire-03' } },
      { id: 'lire-4', gate: 1500, name: 'La Frise des Événements', emoji: '📅', sub: 'd\'abord, ensuite, enfin', bank: 'lire-4', inputFrom: 9, img: 'img/terres/lire-04', gardien: { name: 'Le panda historien', img: 'img/gardiens/lire-04' } },
      { id: 'lire-5', gate: 2200, name: 'Le Bureau des Déductions', emoji: '🔍', sub: 'deviner ce qui n\'est pas écrit', bank: 'lire-5', inputFrom: 9, img: 'img/terres/lire-05', gardien: { name: 'Le basset détective', img: 'img/gardiens/lire-05' } },
      { id: 'lire-6', gate: 3000, name: 'Le Jardin des Émotions', emoji: '🌸', sub: 'un grand sourire : la joie', bank: 'lire-6', inputFrom: 9, img: 'img/terres/lire-06', gardien: { name: 'Le papillon fleuriste', img: 'img/gardiens/lire-06' } },
      { id: 'lire-7', gate: 3900, name: 'La Loupe des Mots', emoji: '🔎', sub: 'deviner un mot inconnu', bank: 'lire-7', inputFrom: 9, img: 'img/terres/lire-07', gardien: { name: 'Le scarabée naturaliste', img: 'img/gardiens/lire-07' } },
      { id: 'lire-8', gate: 4900, name: 'Le Titre Secret', emoji: '🔖', sub: 'le meilleur titre, le meilleur résumé', bank: 'lire-8', inputFrom: 9, img: 'img/terres/lire-08', gardien: { name: 'Le hamster imprimeur', img: 'img/gardiens/lire-08' } },
      { id: 'lire-9', gate: 6000, name: 'Les Engrenages', emoji: '⚙️', sub: 'pourquoi ? et ensuite ?', bank: 'lire-9', inputFrom: 9, img: 'img/terres/lire-09', gardien: { name: 'La pieuvre mécanicienne', img: 'img/gardiens/lire-09' } },
      { id: 'lire-10', gate: 7200, name: 'La Tour du Narrateur', emoji: '🏯', sub: '« je » ou « il » ?', bank: 'lire-10', inputFrom: 9, img: 'img/terres/lire-10', gardien: { name: 'Le rossignol troubadour', img: 'img/gardiens/lire-10' } },
      { id: 'lire-11', gate: 8500, name: 'La Bibliothèque des Savoirs', emoji: '🧭', sub: 'trouver une information dans un documentaire', bank: 'lire-11', inputFrom: 9, img: 'img/terres/lire-11', gardien: { name: 'Le dauphin encyclopédiste', img: 'img/gardiens/lire-11' } },
      { id: 'lire-12', gate: 10000, name: 'Le Grand Livre', emoji: '📖', sub: 'de plus longs textes, toutes les enquêtes', bank: 'lire-12', inputFrom: 9, img: 'img/terres/lire-12', gardien: { name: 'La baleine écrivaine', img: 'img/gardiens/lire-12' } }
    ]
  },
  {
    id: 'grammaire', cover: 'img/rayons/rayon-8', name: 'Grammaire', route: 'La route des Architectes', color: 'r8', late: true,
    intro: 'Une phrase se construit comme une maison : chaque mot a son rôle et sa place. Mets ton casque d\'architecte !',
    terres: [
      { id: 'gram-1', gate: 0, name: 'Le Chantier des Natures', emoji: '🏗️', sub: 'nom, verbe, adjectif, adverbe', bank: 'gram-1', inputFrom: 9, img: 'img/terres/gram-01', gardien: { name: 'Le raton laveur chef de chantier', img: 'img/gardiens/gram-01' } },
      { id: 'gram-2', gate: 400, name: 'La Tour du Sujet', emoji: '🗼', sub: 'Au loin chantent les oiseaux', bank: 'gram-2', inputFrom: 9, img: 'img/terres/gram-02', gardien: { name: 'Le faucon guetteur', img: 'img/gardiens/gram-02' } },
      { id: 'gram-3', gate: 900, name: 'Le Kiosque des Phrases', emoji: '📰', sub: 'déclarative, interrogative, impérative · négative, exclamative', bank: 'gram-3', inputFrom: 9, img: 'img/terres/gram-03', gardien: { name: 'Le pingouin marchand de journaux', img: 'img/gardiens/gram-03' } },
      { id: 'gram-4', gate: 1500, name: 'L\'Atelier des Déterminants', emoji: '🧰', sub: 'le chat · je le vois', bank: 'gram-4', inputFrom: 9, img: 'img/terres/gram-04', gardien: { name: 'La mésange relieuse', img: 'img/gardiens/gram-04' } },
      { id: 'gram-5', gate: 2200, name: 'Le Pont du COD', emoji: '🌉', sub: 'Léa mange une pomme', bank: 'gram-5', inputFrom: 9, img: 'img/terres/gram-05', gardien: { name: 'Le ragondin pontonnier', img: 'img/gardiens/gram-05' } },
      { id: 'gram-6', gate: 3000, name: 'Le Pont du COI', emoji: '🌁', sub: 'il parle à sa sœur', bank: 'gram-6', inputFrom: 9, img: 'img/terres/gram-06', gardien: { name: 'Le crapaud gardien du péage', img: 'img/gardiens/gram-06' } },
      { id: 'gram-7', gate: 3900, name: 'La Place des Circonstances', emoji: '⛲', sub: 'où ? quand ? comment ? pourquoi ?', bank: 'gram-7', inputFrom: 9, img: 'img/terres/gram-07', gardien: { name: 'Le pigeon facteur', img: 'img/gardiens/gram-07' } },
      { id: 'gram-8', gate: 4900, name: 'Le Balcon de l\'Attribut', emoji: '🪴', sub: 'Léa est médecin', bank: 'gram-8', inputFrom: 9, img: 'img/terres/gram-08', gardien: { name: 'La girafe décoratrice', img: 'img/gardiens/gram-08' } },
      { id: 'gram-9', gate: 6000, name: 'Le Labyrinthe des Propositions', emoji: '🌀', sub: 'le chat dort et le chien aboie', bank: 'gram-9', inputFrom: 9, img: 'img/terres/gram-09', gardien: { name: 'Le furet cartographe', img: 'img/gardiens/gram-09' } },
      { id: 'gram-10', gate: 7200, name: 'L\'Escalier des Relatives', emoji: '🪜', sub: 'le livre que je lis', bank: 'gram-10', inputFrom: 9, img: 'img/terres/gram-10', gardien: { name: 'Le gecko couvreur', img: 'img/gardiens/gram-10' } },
      { id: 'gram-11', gate: 8500, name: 'La Boîte des Invariables', emoji: '📦', sub: 'vite, dans, mais, quand', bank: 'gram-11', inputFrom: 9, img: 'img/terres/gram-11', gardien: { name: 'Le tatou serrurier', img: 'img/gardiens/gram-11' } },
      { id: 'gram-12', gate: 10000, name: 'Le Palais de l\'Architecte', emoji: '🏰', sub: 'toute la grammaire mélangée', bank: 'gram-12', inputFrom: 9, img: 'img/terres/gram-12', gardien: { name: 'L\'ours architecte', img: 'img/gardiens/gram-12' } }
    ]
  }
];
