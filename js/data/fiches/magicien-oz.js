/** Fiche complète : Le Magicien d'Oz (L. Frank Baum). */
LettresBank.fiche('magicien-oz', {
  auteur: [
    'Lyman Frank Baum naît en 1856 dans l\'État de New York, aux États-Unis. Avant d\'écrire pour les enfants, il essaie beaucoup de métiers : acteur, journaliste, marchand, voyageur de commerce. Le soir, il invente des histoires pour ses quatre fils.',
    'Il vit quelques années dans les grandes plaines du Dakota, puis s\'installe à Chicago. C\'est là qu\'il écrit Le Magicien d\'Oz, publié en 1900 avec les illustrations en couleurs de son ami W. W. Denslow.',
    'Dans sa préface, Baum explique qu\'il veut écrire un conte de fées moderne : garder l\'émerveillement des contes anciens, mais laisser de côté les cauchemars.',
    'Le succès est immense. Les enfants lui écrivent pour réclamer la suite, et Baum publie encore treize autres livres sur le pays d\'Oz.'
  ],
  avant: {
    resume: 'Dorothée vit avec son oncle et sa tante dans une petite maison, au milieu des prairies grises du Kansas. Un jour, une tornade emporte la maison, avec Dorothée et son chien Toto, et la dépose dans un pays inconnu, plein de couleurs. Pour rentrer chez elle, il faudra aller voir le grand magicien d\'Oz.',
    conseils: [
      'Les chapitres sont courts et l\'aventure démarre dès les premières pages : c\'est un livre idéal pour lire seul.',
      'Compare les couleurs du Kansas et celles du pays d\'Oz : Baum y fait très attention.',
      'Si tu as vu un film tiré du livre, oublie-le un peu : le roman contient beaucoup d\'épisodes que le film n\'a pas gardés.',
      'Cherche une édition avec les illustrations d\'origine de W. W. Denslow : elles font partie du plaisir.'
    ],
    personnages: [
      { nom: 'Dorothée', alias: 'Dorothy en anglais, l\'héroïne', role: 'Une petite fille du Kansas, courageuse et polie, qui n\'a qu\'une idée en tête : rentrer chez elle.', emoji: '👧' },
      { nom: 'Toto', alias: 'son petit chien noir', role: 'Il suit Dorothée partout et la fait rire même dans les jours gris.', emoji: '🐕' },
      { nom: 'L\'Épouvantail', alias: 'l\'homme de paille', role: 'Planté dans un champ de maïs, il rêve d\'avoir une cervelle pour pouvoir penser.', emoji: '🌾' },
      { nom: 'Le Bûcheron de fer-blanc', alias: 'l\'homme en fer', role: 'Rouillé au milieu de la forêt, il voudrait un cœur pour pouvoir aimer.', emoji: '🪓' },
      { nom: 'Le Lion peureux', alias: 'le roi des animaux… en principe', role: 'Il rugit très fort, mais il a peur de tout. Il rêve de courage.', emoji: '🦁' }
    ],
    glossaire: [
      { mot: 'tornade', def: 'tempête de vent très violente qui tourne sur elle-même et peut arracher des maisons' },
      { mot: 'épouvantail', def: 'mannequin habillé de vieux vêtements qu\'on plante dans un champ pour faire fuir les oiseaux' },
      { mot: 'fer-blanc', def: 'fine tôle de fer recouverte d\'étain, qui sert à faire des boîtes et des ustensiles' },
      { mot: 'émeraude', def: 'pierre précieuse d\'un vert vif' }
    ]
  },
  pendant: [
    { partie: 'Du Kansas au pays d\'Oz', reperes: 'Les premiers chapitres : la ferme, la tornade, l\'arrivée dans un pays inconnu. Note tout ce qui oppose le Kansas gris au pays coloré où Dorothée se réveille.' },
    { partie: 'La route de briques jaunes', reperes: 'Dorothée se met en chemin et rencontre trois compagnons. Chacun dit qu\'il lui manque quelque chose. Observe ce que chacun fait vraiment pendant le voyage, et compare avec ce qu\'il dit de lui-même.' },
    { partie: 'La Cité d\'émeraude', reperes: 'Les voyageurs arrivent enfin dans la ville du magicien. Ici, tout est vert. Observe bien la façon dont le magicien reçoit chacun d\'eux.' },
    { partie: 'Les autres pays d\'Oz', reperes: 'Le voyage continue à travers d\'autres régions du pays d\'Oz. Chaque région a sa couleur et ses habitants : repère-les et dessine la carte du pays.' }
  ],
  apres: {
    questions: [
      'L\'Épouvantail, le Bûcheron et le Lion cherchent une qualité qui leur manque. Laquelle aurais-tu demandée au magicien, et pourquoi ?',
      'Le pays d\'Oz est plein de merveilles, mais Dorothée veut rentrer au Kansas. La comprends-tu ?',
      'Quel compagnon de route aimerais-tu avoir avec toi pour un long voyage ?'
    ],
    aime: [
      { id: 'alice', pourquoi: 'Une autre petite fille qui tombe dans un monde étrange, plein de personnages farfelus.' },
      { id: 'narnia', pourquoi: 'Des enfants passent dans un pays magique, avec un lion et une sorcière.' }
    ],
    pasaime: [
      { id: 'emile-detectives', pourquoi: 'Trop de magie ? Ici, une enquête bien réelle dans les rues de Berlin, menée par une bande d\'enfants.' },
      { id: 'histoires-comme-ca', pourquoi: 'Trop long ? Des histoires courtes et drôles, à lire une par une.' }
    ]
  },
  quiz: [
    { q: 'Dans le livre, en quoi sont les souliers magiques de Dorothée ?', choix: ['en argent', 'en rubis', 'en or', 'en verre'], ok: 0 },
    { q: 'Que doit porter chaque visiteur de la Cité d\'émeraude ?', choix: ['des lunettes vertes', 'un chapeau pointu', 'des gants blancs', 'une cape dorée'], ok: 0 },
    { q: 'Qui sort le Lion du champ de fleurs où il s\'est endormi ?', choix: ['des milliers de souris', 'des singes ailés', 'un grand aigle', 'les gardes de la cité'], ok: 0 }
  ],
  carte: { nom: 'L. Frank Baum', dates: '1856-1919', fait: 'Après le succès du Magicien d\'Oz, il a écrit encore treize livres sur ce pays, pour répondre aux lettres de ses jeunes lecteurs.' }
});
