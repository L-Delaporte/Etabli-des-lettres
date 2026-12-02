/** Fiche complète : Deux pour une (Les Deux Lotte) (Erich Kästner). */
LettresBank.fiche('deux-lotte', {
  auteur: [
    'Erich Kästner naît à Dresde, en Allemagne, en 1899. Il devient célèbre en 1929 avec Émile et les Détectives. Il aime écrire pour les enfants avec humour, mais sans leur cacher que la vie des grandes personnes est parfois compliquée.',
    'En 1933, les nazis arrivent au pouvoir et interdisent ses livres. Kästner choisit pourtant de rester en Allemagne. Pendant la guerre, il imagine cette histoire pour un film, mais le projet ne voit pas le jour.',
    'Après la guerre, il en fait un roman, qui paraît en 1949. Les dessins sont de Walter Trier, son ami, qui avait déjà illustré Émile et les Détectives.',
    'Le livre connaît un grand succès. Il a été adapté de très nombreuses fois au cinéma et à la télévision, dans plusieurs pays.'
  ],
  avant: {
    resume: 'C\'est l\'été. Des fillettes passent leurs vacances dans une colonie, au bord d\'un lac, dans les montagnes. Un jour, Luise et Lotte se retrouvent face à face. Stupeur : elles se ressemblent trait pour trait ! Les autres enfants n\'en reviennent pas.',
    conseils: [
      'Le narrateur parle souvent directement au lecteur, avec humour. Écoute-le : c\'est lui qui te guide dans l\'histoire.',
      'Le livre est court et se lit vite. Les chapitres sont brefs et pleins de dialogues.',
      'Note bien d\'où vient chaque fillette et comment elle vit : Vienne et Munich, ce n\'est pas du tout la même vie.',
      'Ne te fie pas aux films que tu as peut-être vus : le livre est différent, et plein de surprises.'
    ],
    personnages: [
      { nom: 'Luise', alias: 'une fillette de Vienne', role: 'Vive, rieuse et un peu bagarreuse. Elle ne se laisse pas faire.', emoji: '😄' },
      { nom: 'Lotte', alias: 'une fillette de Munich', role: 'Calme, sérieuse et appliquée. Elle a l\'habitude de beaucoup aider à la maison.', emoji: '🙂' },
      { nom: 'Trude', alias: 'une camarade de classe de Luise', role: 'Elle est venue de Vienne à la colonie, elle aussi. Elle a toujours son mot à dire.', emoji: '👧' },
      { nom: 'La directrice', alias: 'celle qui dirige la colonie', role: 'Elle veille sur toutes les pensionnaires et sur la bonne marche de la colonie.', emoji: '👩‍🏫' }
    ],
    glossaire: [
      { mot: 'colonie de vacances', def: 'séjour où des enfants passent leurs vacances ensemble, loin de leur famille, avec des adultes qui s\'occupent d\'eux' },
      { mot: 'pensionnaire', def: 'personne logée et nourrie dans un établissement, comme une colonie ou un internat' },
      { mot: 'narrateur', def: 'celui qui raconte l\'histoire dans un livre' },
      { mot: 'audacieux', def: 'qui ose faire des choses hardies, sans avoir peur du risque' }
    ]
  },
  pendant: [
    { partie: 'À la colonie', reperes: 'Les deux fillettes découvrent leur ressemblance. Observe comment elles réagissent d\'abord, puis comment elles apprennent à se connaître. Qu\'ont-elles en commun ? En quoi sont-elles différentes ?' },
    { partie: 'Entre Vienne et Munich', reperes: 'L\'histoire se partage entre deux grandes villes. Remarque les différences entre les deux maisons, les deux familles, les deux façons de vivre.' },
    { partie: 'Derniers chapitres', reperes: 'Observe le courage des deux fillettes et la façon dont le narrateur te parle, mi-sérieux, mi-amusé. Qu\'apprennent-elles l\'une de l\'autre ?' }
  ],
  apres: {
    questions: [
      'Aimerais-tu avoir quelqu\'un qui te ressemble trait pour trait ? Qu\'est-ce que tu en ferais ?',
      'Luise et Lotte sont très différentes de caractère. Laquelle te ressemble le plus, et pourquoi ?',
      'Le narrateur dit que les enfants peuvent comprendre des choses sérieuses. Es-tu d\'accord avec lui ?'
    ],
    aime: [
      { id: 'emile-detectives', pourquoi: 'Même auteur, même humour : un garçon et une bande d\'enfants mènent l\'enquête dans Berlin.' },
      { id: 'quatre-filles', pourquoi: 'Si tu as aimé les histoires de sœurs : quatre filles très différentes, unies par une grande tendresse.' }
    ],
    pasaime: [
      { id: 'deux-ans-vacances', pourquoi: 'Pas assez d\'aventure ? Des enfants naufragés doivent survivre seuls sur une île.' },
      { id: 'moumines', pourquoi: 'Envie de plus de fantaisie ? Une famille étrange et douce dans une vallée pleine de surprises.' }
    ]
  },
  quiz: [
    { q: 'De quelle ville vient Luise ?', choix: ['Vienne', 'Munich', 'Berlin', 'Salzbourg'], ok: 0 },
    { q: 'De quelle ville vient Lotte ?', choix: ['Munich', 'Vienne', 'Hambourg', 'Zurich'], ok: 0 },
    { q: 'Où Luise et Lotte se rencontrent-elles ?', choix: ['dans une colonie de vacances', 'à l\'école', 'dans un train', 'chez le médecin'], ok: 0 }
  ],
  carte: { nom: 'Erich Kästner', dates: '1899-1974', fait: 'Ses livres ont été interdits par les nazis. Il est pourtant resté en Allemagne, et il a continué à écrire pour les enfants après la guerre.' }
});
