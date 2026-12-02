/** Fiche complète : Le Ramayana (Valmiki). */
LettresBank.fiche('ramayana', {
  auteur: [
    'La tradition attribue le Ramayana à Valmiki, un sage que l\'on appelle en Inde le « premier poète ». On ne sait presque rien de sa vie, et les légendes à son sujet sont nombreuses.',
    'Le poème est écrit en sanskrit, la langue ancienne de l\'Inde. Il est immense, divisé en sept livres. Les savants pensent qu\'il a pris forme sur plusieurs siècles, avant d\'être fixé dans la version que nous connaissons.',
    'Selon une légende, Valmiki aurait inventé la forme de ses vers sous le coup d\'une émotion, en voyant un couple d\'oiseaux séparé. Sa tristesse serait devenue poésie.',
    'Le Ramayana a été raconté dans toute l\'Asie : en hindi, en thaï, en javanais, en théâtre d\'ombres, en danse. En Inde, on le rejoue encore chaque année, lors de grands spectacles en plein air.'
  ],
  avant: {
    resume: 'Dans la ville d\'Ayodhya, le vieux roi Dasharatha a quatre fils. L\'aîné, Rama, est aimé de tous : courageux, juste et généreux. Il épouse la princesse Sita. Mais une vieille promesse du roi va bouleverser la vie de toute la famille.',
    conseils: [
      'Commence par une version pour la jeunesse : le poème complet est immense.',
      'Les noms changent selon les traductions (Rama ou Râma, Sita ou Sîtâ) : ce sont bien les mêmes personnages.',
      'Ne te décourage pas si le début se passe à la cour : les aventures arrivent vite.',
      'Cherche des images de théâtre d\'ombres ou de danse qui racontent le Ramayana en Asie : elles aident à imaginer les scènes.'
    ],
    personnages: [
      { nom: 'Rama', alias: 'Râma, prince d\'Ayodhya', role: 'Le fils aîné du roi, brave archer, juste et fidèle à sa parole.', emoji: '🏹' },
      { nom: 'Sita', alias: 'Sîtâ, princesse de Mithila', role: 'Fille du roi Janaka et épouse de Rama. Courageuse, fidèle, elle a un caractère bien à elle.', emoji: '🌸' },
      { nom: 'Lakshmana', alias: 'Lakshman, frère de Rama', role: 'Le frère inséparable de Rama, toujours prêt à le suivre et à le défendre.', emoji: '🛡️' },
      { nom: 'Dasharatha', alias: 'Daśaratha, roi d\'Ayodhya', role: 'Le vieux roi, père de Rama. Il est très attaché à ses fils et à sa parole.', emoji: '👑' },
      { nom: 'Hanuman', alias: 'le dieu-singe', role: 'Fils du dieu du Vent, fort, rapide et capable de bonds immenses. Tu le rencontreras en chemin.', emoji: '🐒' }
    ],
    glossaire: [
      { mot: 'sanskrit', def: 'langue ancienne de l\'Inde, dans laquelle est écrit le poème' },
      { mot: 'ermitage', def: 'lieu isolé, souvent en forêt, où vivent des sages loin de la ville' },
      { mot: 'dharma', def: 'le devoir, la juste conduite que chacun doit suivre selon sa place dans le monde' },
      { mot: 'rakshasa', def: 'créature malfaisante de la mythologie indienne, capable de changer d\'apparence' },
      { mot: 'Ayodhya', def: 'la capitale du royaume de Rama, dans le nord de l\'Inde' }
    ]
  },
  pendant: [
    { partie: 'À la cour d\'Ayodhya', reperes: 'L\'enfance de Rama, ses premiers exploits, son mariage avec Sita, puis une décision qui change tout. Observe le poids des promesses et du devoir : chacun essaie de bien agir, mais à quel prix ?' },
    { partie: 'La forêt et les singes', reperes: 'Rama découvre la forêt, ses sages, ses créatures étranges et de nouveaux alliés. Guette l\'arrivée de Hanuman et du peuple des singes : qu\'est-ce qui fait d\'eux des amis précieux ?' },
    { partie: 'Les exploits de Hanuman', reperes: 'Le cinquième livre, appelé « le Beau Livre », est consacré à Hanuman, puis le récit devient une grande épopée. Note les qualités de chacun : courage, loyauté, ruse. Qui t\'impressionne le plus ?' }
  ],
  apres: {
    questions: [
      'Rama fait passer son devoir avant tout. Admires-tu ce choix, ou te paraît-il parfois trop dur ?',
      'Hanuman est l\'un des héros les plus aimés en Inde. D\'après toi, qu\'est-ce qui fait de lui un ami exceptionnel ?',
      'Le Ramayana est raconté depuis plus de deux mille ans, en spectacle, en danse ou en bande dessinée. Toi, comment le raconterais-tu ?'
    ],
    aime: [
      { id: 'voyage-ouest', pourquoi: 'Un autre singe héroïque, Sun Wukong, dans une longue route pleine de démons et de merveilles.' },
      { id: 'jataka', pourquoi: 'D\'autres récits de l\'Inde ancienne, où animaux et humains montrent courage et bonté.' }
    ],
    pasaime: [
      { id: 'panchatantra', pourquoi: 'Trop long ? Des contes indiens courts et malicieux, où les animaux donnent des leçons.' },
      { id: 'livre-jungle', pourquoi: 'Envie d\'une aventure plus simple ? L\'Inde, la jungle et un enfant élevé par les loups.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle la ville du roi Dasharatha ?', choix: ['Ayodhya', 'Lanka', 'Mithila', 'Bénarès'], ok: 0 },
    { q: 'Comment s\'appelle le dieu-singe, ami de Rama ?', choix: ['Hanuman', 'Ganesh', 'Shiva', 'Krishna'], ok: 0 },
    { q: 'Quel frère accompagne Rama partout ?', choix: ['Lakshmana', 'Arjuna', 'Bhima', 'Krishna'], ok: 0 }
  ],
  carte: { nom: 'Valmiki', dates: 'Ier millénaire av. J.-C.', fait: 'En Inde, on l\'appelle le « premier poète ». La tradition lui attribue l\'invention de la forme de vers du Ramayana.' }
});
