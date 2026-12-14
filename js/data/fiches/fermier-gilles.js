/** Fiche complète : Le Fermier Gilles de Ham (J. R. R. Tolkien). */
LettresBank.fiche('fermier-gilles', {
  auteur: [
    'J. R. R. Tolkien enseigne les langues anciennes à l\'université d\'Oxford, en Angleterre. Il connaît très bien les vieilles histoires de dragons et de chevaliers… et il sait aussi en rire.',
    'Ce conte est d\'abord une histoire racontée à ses enfants. Tolkien le réécrit plusieurs fois et l\'allonge. En 1938, il le lit à Oxford devant un club d\'étudiants.',
    'Son éditeur trouve le texte trop court pour en faire un livre. Il paraît finalement en 1949, avec des images de Pauline Baynes, qui illustrera ensuite les livres de Narnia.',
    'Pour s\'amuser, Tolkien fait semblant d\'avoir seulement traduit une très vieille chronique écrite en latin. Bien sûr, il a tout inventé !'
  ],
  avant: {
    resume: 'Gilles mène une vie tranquille dans son village de Ham. Une nuit d\'été, son chien Garm le réveille, affolé : un géant perdu approche de la ferme ! Gilles n\'a aucune envie d\'être un héros, mais il faut bien sortir voir.',
    conseils: [
      'Ne te laisse pas impressionner par les noms en latin : ils sont là pour faire rire.',
      'L\'avant-propos imite un livre très savant. Tu peux le passer et y revenir après l\'histoire.',
      'Lis les discussions avec le dragon à voix haute, en lui donnant une voix très polie.',
      'Nul besoin de connaître Le Hobbit : c\'est une histoire à part, courte et complète.'
    ],
    personnages: [
      { nom: 'Gilles', alias: 'Ægidius en latin', role: 'Un fermier qui aime son confort et ne cherche pas les ennuis.', emoji: '👨‍🌾' },
      { nom: 'Garm', alias: 'le chien de Gilles', role: 'Il parle, mais il n\'est pas très courageux.', emoji: '🐕' },
      { nom: 'Le géant', alias: 'un promeneur égaré', role: 'Un peu sourd et très myope, il ne voit pas bien où il met les pieds.', emoji: '👣' },
      { nom: 'Chrysophylax', alias: 'le dragon', role: 'Riche, rusé et beau parleur : il aime mieux discuter que se battre.', emoji: '🐉' }
    ],
    glossaire: [
      { mot: 'espingole', def: 'ancien fusil court, dont le bout s\'élargit comme une trompette' },
      { mot: 'chronique', def: 'récit qui raconte les événements d\'un pays dans l\'ordre où ils se sont passés' },
      { mot: 'anachronisme', def: 'objet ou idée placé dans une époque où il n\'existait pas encore' }
    ]
  },
  pendant: [
    { partie: 'La visite du géant', reperes: 'Compare ce qui se passe vraiment cette nuit-là et ce que le village en pense ensuite. D\'où vient la réputation de Gilles ?' },
    { partie: 'L\'arrivée du dragon', reperes: 'Observe les excuses de chacun pour ne pas y aller. Tolkien se moque gentiment des chevaliers des vieux récits.' },
    { partie: 'La suite du récit', reperes: 'Écoute bien ce que se disent Gilles et le dragon. Chacun essaie d\'être plus malin que l\'autre : qui marchande le mieux ?' }
  ],
  apres: {
    questions: [
      'Gilles est-il un vrai héros, selon toi ? Qu\'est-ce qui te fait répondre oui ou non ?',
      'As-tu trouvé le dragon effrayant, drôle ou sympathique ?',
      'Quel personnage de conte aimerais-tu réinventer avec humour ?'
    ],
    aime: [
      { id: 'hobbit', pourquoi: 'Encore un héros qui préférait rester chez lui, et un dragon qui aime parler.' },
      { id: 'roman-renart', pourquoi: 'Dans ce classique du Moyen Âge aussi, la ruse et la parole valent bien la force.' }
    ],
    pasaime: [
      { id: 'roi-arthur', pourquoi: 'Tu préfères de vrais chevaliers, sans moquerie ? Voici ceux de la Table ronde.' },
      { id: 'swami', pourquoi: 'Pas envie de dragons ? Suis la vie quotidienne et très drôle d\'un écolier en Inde.' }
    ]
  },
  quiz: [
    { q: 'Que le roi envoie-t-il à Gilles pour le remercier d\'avoir chassé le géant ?', choix: ['une vieille épée', 'un cheval blanc', 'une couronne d\'or', 'un sac de pièces'], ok: 0 },
    { q: 'Comment s\'appelle le dragon ?', choix: ['Chrysophylax', 'Smaug', 'Fáfnir', 'Galathée'], ok: 0 },
    { q: 'Qui fabrique une cotte de mailles pour Gilles avant qu\'il parte ?', choix: ['le forgeron', 'le meunier', 'le curé', 'le roi'], ok: 0 }
  ],
  carte: { nom: 'J. R. R. Tolkien', dates: '1892-1973', fait: 'Jeune homme, il a travaillé pour un grand dictionnaire anglais. Il y étudiait surtout l\'histoire de mots commençant par la lettre W.' }
});
