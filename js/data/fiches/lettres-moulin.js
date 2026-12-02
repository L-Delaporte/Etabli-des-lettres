/** Fiche complète : Lettres de mon moulin (Alphonse Daudet). */
LettresBank.fiche('lettres-moulin', {
  auteur: [
    'Alphonse Daudet naît à Nîmes en 1840. Sa famille, ruinée, quitte le Midi quand il est enfant. Jeune homme, il part à Paris pour devenir écrivain, et devient un temps secrétaire du duc de Morny, un homme très puissant de l\'époque.',
    'Paris le fatigue souvent. Il retourne volontiers en Provence, chez des cousins, à Fontvieille, près d\'Arles. Sur les collines alentour tournent encore de vieux moulins à vent : il imagine un narrateur venu s\'installer dans l\'un d\'eux.',
    'Les lettres paraissent d\'abord une à une dans des journaux parisiens, à partir de 1866, puis en livre en 1869. Son ami provençal, le poète Paul Arène, a participé à l\'écriture de plusieurs d\'entre elles. Le recueil s\'enrichit de nouvelles lettres dans les éditions suivantes.',
    'Le succès vient lentement, puis ne s\'arrête plus : ces récits sont devenus des classiques lus dans toutes les écoles. À Fontvieille, un moulin restauré porte aujourd\'hui le nom de « moulin de Daudet ».'
  ],
  avant: {
    resume: 'Un écrivain parisien achète un vieux moulin abandonné sur une colline de Provence. De là, il écrit à ses amis de Paris : il raconte le mistral, les pins, les bergers, et surtout les histoires qu\'on lui conte à la veillée. Chaque lettre est un petit monde.',
    conseils: [
      'Chaque lettre se lit en un quart d\'heure, et dans l\'ordre que tu veux. Commence par les groupes conseillés plus bas.',
      'Lis-les à voix haute : Daudet a l\'oreille d\'un conteur, et ses phrases chantent comme l\'accent du Midi.',
      'Garde un carnet : pour chaque lettre, note son titre et l\'image qui t\'a le plus plu. Tu te feras ta propre Provence.',
      'Choisis une édition avec des notes : elles expliquent les mots provençaux et les lieux.'
    ],
    personnages: [
      { nom: 'Le narrateur', alias: 'c\'est lui qui écrit les lettres', role: 'Un écrivain qui a quitté Paris pour un moulin. Il observe, écoute et raconte avec tendresse et malice.', emoji: '✉️' },
      { nom: 'Maître Cornille', alias: 'le vieux meunier', role: 'Un meunier fier de son métier, qui refuse de voir les moulins à vent disparaître.', emoji: '🌾' },
      { nom: 'L\'abbé Martin', alias: 'le curé de Cucugnan', role: 'Un curé au grand cœur, qui voudrait que ses paroissiens reviennent à l\'église.', emoji: '⛪' },
      { nom: 'Le berger', alias: 'celui qui raconte « Les Étoiles »', role: 'Un jeune berger qui vit seul dans la montagne avec ses bêtes et son chien.', emoji: '🐑' },
      { nom: 'Le pape Boniface', alias: 'le maître de la mule, à Avignon', role: 'Un pape joyeux et bienveillant, très attaché à sa mule, qu\'il gâte comme personne.', emoji: '🐴' }
    ],
    glossaire: [
      { mot: 'mistral', def: 'vent froid et violent qui descend la vallée du Rhône jusqu\'à la mer' },
      { mot: 'minoterie', def: 'usine où l\'on fabrique de la farine avec des machines, et non plus avec le vent' },
      { mot: 'farandole', def: 'danse provençale où l\'on avance en longue file en se tenant par la main' },
      { mot: 'félibre', def: 'poète qui écrit en provençal, comme Frédéric Mistral' },
      { mot: 'garrigue', def: 'terre sèche du Midi, couverte de buissons, de thym et de romarin' }
    ]
  },
  pendant: [
    { partie: 'Arriver au moulin', reperes: 'Avant-propos, Installation, puis Le Secret de maître Cornille. On découvre le moulin et ses anciens habitants, puis l\'histoire d\'un vieux meunier. Observe comment le narrateur compare sans cesse sa colline à Paris.' },
    { partie: 'Des histoires pour rire', reperes: 'La Mule du pape, Le Curé de Cucugnan, Le Sous-préfet aux champs. Trois récits malicieux. Repère comment Daudet se moque, mais toujours avec tendresse, des petits travers de ses personnages.' },
    { partie: 'Sous le ciel de Provence', reperes: 'Les Étoiles, puis En Camargue. Une nuit en montagne, puis les étangs et les oiseaux du delta du Rhône. Note les couleurs et les bruits : Daudet peint autant qu\'il raconte.' },
    { partie: 'Des visites', reperes: 'Les Vieux, puis Le Poète Mistral. Le narrateur quitte son moulin pour rendre visite aux grands-parents d\'un ami, puis à un poète de ses amis. Observe la place que prennent les petits gestes du quotidien dans ces deux lettres.' }
  ],
  apres: {
    questions: [
      'Quelle lettre t\'a donné le plus envie de partir en Provence ? Qu\'est-ce qui t\'a attiré ?',
      'Le narrateur a quitté Paris pour un moulin isolé. Préfères-tu la ville ou la campagne ? Pourquoi ?',
      'Choisis un lieu que tu connais bien. Quelle serait la première phrase d\'une lettre écrite de là-bas ?'
    ],
    passage: { texte: 'Ce sont les lapins qui ont été étonnés !…', sens: 'La première phrase de la lettre « Installation ». Le moulin était fermé depuis si longtemps que les lapins s\'y croyaient chez eux. Daudet commence par un sourire.' },
    aime: [
      { id: 'tartarin', pourquoi: 'Même auteur, même Provence : un chasseur vantard part en Afrique, et l\'on rit à chaque page.' },
      { id: 'maison-claudine', pourquoi: 'Si ce sont les petits récits pleins de nature qui t\'ont plu : l\'enfance de Colette dans sa maison de Bourgogne.' }
    ],
    pasaime: [
      { id: 'guerre-boutons', pourquoi: 'Envie d\'une vraie histoire suivie ? Deux villages, deux bandes de garçons, et des batailles très drôles.' },
      { id: 'sherlock-holmes', pourquoi: 'Trop de descriptions ? Des nouvelles courtes, avec une énigme à résoudre à chaque fois.' }
    ]
  },
  quiz: [
    { q: 'Quels animaux le narrateur trouve-t-il installés dans le moulin à son arrivée ?', choix: ['des lapins et un hibou', 'des chats et des rats', 'des chèvres et un âne', 'des pigeons et des hirondelles'], ok: 0 },
    { q: 'Qui raconte l\'histoire des « Étoiles » ?', choix: ['un berger', 'un meunier', 'un douanier', 'un gardien de phare'], ok: 0 },
    { q: 'Dans quelle ville vit le pape de « La Mule du pape » ?', choix: ['Avignon', 'Arles', 'Nîmes', 'Marseille'], ok: 0 }
  ],
  carte: { nom: 'Alphonse Daudet', dates: '1840-1897', fait: 'Il a aussi inventé Tartarin de Tarascon, chasseur de lions vantard, autre grand héros provençal devenu proverbial.' }
});
