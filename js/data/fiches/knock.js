/** Fiche complète : Knock ou le Triomphe de la médecine (Jules Romains). */
LettresBank.fiche('knock', {
  auteur: [
    'Jules Romains est le nom de plume de Louis Farigoule, fils d\'un instituteur, né dans la Haute-Loire et élevé à Paris. Professeur de philosophie, il devient poète, romancier et auteur de théâtre.',
    'Il s\'intéresse à la façon dont un groupe, une ville ou une foule pensent et réagissent ensemble. Dans Knock, il imagine ce qui arrive à tout un canton quand un seul homme décide d\'en changer les habitudes.',
    'La pièce est créée à Paris en décembre 1923 par le comédien Louis Jouvet, qui la met en scène et joue lui-même le docteur Knock. C\'est un triomphe : Jouvet reprend le rôle pendant des années, et le tourne au cinéma en 1951.',
    'Le personnage est devenu si célèbre que son nom est passé dans la langue : on parle encore aujourd\'hui d\'un « Knock » pour désigner un certain genre de médecin.'
  ],
  avant: {
    resume: 'Le docteur Parpalaid quitte Saint-Maurice, un canton de montagne, et cède sa clientèle au docteur Knock. Problème : les habitants sont en pleine santé et ne consultent presque jamais. Knock, lui, a des idées très précises sur l\'avenir de la médecine.',
    conseils: [
      'La pièce est courte : trois actes, qui se lisent en une soirée. Idéal pour une lecture à plusieurs voix.',
      'Le premier acte se passe dans une vieille voiture. Imagine le décor : il donne le ton de toute la comédie.',
      'Sois attentif à la façon dont Knock parle aux autres : ses questions, ses silences, ses mots savants. Tout le comique est là.',
      'Si tu peux, regarde ensuite une captation de la pièce ou le film : le jeu des acteurs ajoute beaucoup.'
    ],
    personnages: [
      { nom: 'Le docteur Knock', alias: 'le nouveau médecin', role: 'Calme, sûr de lui, méthodique. Il arrive avec des idées nouvelles sur la façon d\'exercer son métier.', emoji: '🩺' },
      { nom: 'Le docteur Parpalaid', alias: 'l\'ancien médecin', role: 'Un médecin de campagne tranquille, qui cède sa place et s\'en va exercer en ville.', emoji: '👴' },
      { nom: 'Madame Parpalaid', alias: 'l\'épouse du docteur Parpalaid', role: 'Elle accompagne son mari et le nouveau venu pendant le voyage du premier acte.', emoji: '👒' },
      { nom: 'Le tambour de ville', alias: 'celui qui lit les annonces', role: 'Il parcourt le bourg pour annoncer les nouvelles au son de son tambour.', emoji: '🥁' },
      { nom: 'Mousquet et Bernard', alias: 'le pharmacien et l\'instituteur', role: 'Deux notables du bourg que Knock tient beaucoup à rencontrer dès son arrivée.', emoji: '🏘️' }
    ],
    glossaire: [
      { mot: 'canton', def: 'petite division d\'un département, qui regroupe plusieurs communes autour d\'un bourg' },
      { mot: 'clientèle', def: 'ensemble des personnes qui ont l\'habitude de consulter un médecin ou d\'aller chez un commerçant' },
      { mot: 'tambour de ville', def: 'employé de la commune qui annonçait les nouvelles dans les rues en battant du tambour' },
      { mot: 'notable', def: 'personne importante d\'une ville ou d\'un village, écoutée et respectée' }
    ]
  },
  pendant: [
    { partie: 'Acte I', reperes: 'Sur la route de Saint-Maurice, dans une automobile qui a beaucoup servi. Les deux médecins font connaissance. Compare leurs idées sur la médecine : sont-ils du même avis ?' },
    { partie: 'Acte II', reperes: 'Knock s\'installe. Il reçoit le tambour de ville, puis l\'instituteur et le pharmacien, enfin ses premiers patients. Observe comment il parle à chacun, et ce qu\'il obtient de chaque rencontre.' },
    { partie: 'Acte III', reperes: 'Quelques mois ont passé, et l\'on se retrouve à l\'hôtel du bourg. Écoute ce que les personnages disent de leur médecin, et demande-toi ce que tu penses de ses méthodes.' }
  ],
  apres: {
    questions: [
      'Knock est-il un génie, un tricheur, ou un peu des deux ? Qu\'en penses-tu ?',
      'Comment Knock s\'y prend-il pour convaincre ceux qu\'il rencontre ? Cela pourrait-il arriver aujourd\'hui ?',
      'Cette comédie fait rire, mais elle parle aussi du pouvoir des mots et de la publicité. Qu\'est-ce qu\'elle t\'a fait comprendre ?'
    ],
    aime: [
      { id: 'malade-imaginaire', pourquoi: 'Deux siècles et demi plus tôt, Molière se moquait déjà des médecins et d\'un patient persuadé d\'être malade.' },
      { id: 'perrichon', pourquoi: 'Une autre comédie vive et facile à lire, qui croque avec malice les petits travers des bourgeois.' }
    ],
    pasaime: [
      { id: 'don-camillo', pourquoi: 'Le théâtre te gêne ? Des récits courts et drôles dans un petit village italien, entre un curé et un maire.' },
      { id: 'tartarin', pourquoi: 'Envie d\'un héros plus sympathique ? Un Provençal vantard part chasser le lion, pour rire.' }
    ]
  },
  quiz: [
    { q: 'Que fait annoncer Knock par le tambour de ville ?', choix: ['une consultation gratuite', 'une fête au village', 'une vente de remèdes', 'un concours de chant'], ok: 0 },
    { q: 'Où se passe le premier acte de la pièce ?', choix: ['dans une vieille automobile', 'dans une pharmacie', 'dans une salle de classe', 'dans un train'], ok: 0 },
    { q: 'Quel est le métier de Mousquet ?', choix: ['pharmacien', 'instituteur', 'aubergiste', 'notaire'], ok: 0 }
  ],
  carte: { nom: 'Jules Romains', dates: '1885-1972', fait: 'Il a écrit Les Hommes de bonne volonté, une immense fresque romanesque en vingt-sept volumes, et a été élu à l\'Académie française en 1946.' }
});
