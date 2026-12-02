/** Fiche complète : Fifi Brindacier (Astrid Lindgren). */
LettresBank.fiche('fifi-brindacier', {
  auteur: [
    'Astrid Lindgren naît en 1907 dans une ferme près de Vimmerby, en Suède. Elle grandit à la campagne avec ses frère et sœurs, entre jeux dans les arbres et travaux des champs. Elle dira plus tard que ce fut une enfance très heureuse.',
    'En 1941, sa fille Karin, malade et alitée, lui demande de lui raconter l\'histoire de « Pippi Långstrump », un nom qu\'elle vient d\'inventer. En français, Pippi est devenue Fifi Brindacier. Astrid improvise alors les aventures d\'une petite fille pas comme les autres.',
    'Quelques années plus tard, immobilisée par une entorse à la cheville, elle met ces histoires par écrit et les offre à Karin pour ses dix ans. Un premier éditeur refuse le manuscrit. Le livre paraît finalement en 1945, après avoir gagné un concours.',
    'Fifi choque certains adultes de l\'époque, qui la trouvent trop insolente. Mais les enfants l\'adorent tout de suite, et le livre fait bientôt le tour du monde.'
  ],
  avant: {
    resume: 'Dans une petite ville de Suède, une vieille maison était vide. Un jour, une fillette de neuf ans vient s\'y installer, toute seule, avec un cheval et un petit singe. Les voisins, Tommy et Annika, deux enfants très sages, n\'ont jamais rencontré quelqu\'un comme elle.',
    conseils: [
      'Chaque chapitre raconte une aventure complète. Tu peux les lire dans l\'ordre, un par soir.',
      'Fifi invente beaucoup d\'histoires sur ses voyages. Ne crois pas tout ce qu\'elle dit, et amuse-toi à démêler le vrai du faux.',
      'C\'est un livre idéal à lire à voix haute, en famille ou avec un petit frère ou une petite sœur.',
      'Observe Tommy et Annika : ils voient Fifi un peu comme toi, avec des yeux émerveillés.'
    ],
    personnages: [
      { nom: 'Fifi Brindacier', alias: 'la petite fille la plus forte du monde', role: 'Elle vit seule, fait ce qu\'elle veut et invente des jeux incroyables. Très généreuse, elle a un cœur immense.', emoji: '💪' },
      { nom: 'Tommy', alias: 'le petit voisin de Fifi', role: 'Un garçon bien élevé et obéissant, qui rêve en secret d\'aventures.', emoji: '👦' },
      { nom: 'Annika', alias: 'la sœur de Tommy', role: 'Une fillette sage et un peu timide, qui découvre avec Fifi le goût de l\'aventure.', emoji: '👧' },
      { nom: 'Monsieur Nilsson', alias: 'le petit singe de Fifi', role: 'Il accompagne Fifi partout et loge avec elle dans la vieille maison.', emoji: '🐒' },
      { nom: 'Le cheval', alias: 'le cheval de Fifi', role: 'Il habite sous la véranda de la maison. Fifi est assez forte pour le soulever.', emoji: '🐴' }
    ],
    glossaire: [
      { mot: 'véranda', def: 'galerie couverte le long d\'une maison, ouverte ou fermée par des vitres' },
      { mot: 'pièce d\'or', def: 'ancienne monnaie en or, de grande valeur' },
      { mot: 'capitaine', def: 'chef d\'un navire, qui commande tout l\'équipage' },
      { mot: 'insolent', def: 'qui parle aux adultes sans le respect qu\'on attend, de façon effrontée' }
    ]
  },
  pendant: [
    { partie: 'Premiers chapitres', reperes: 'Fifi s\'installe et fait la connaissance de Tommy et Annika. Observe tout ce qu\'elle fait autrement que les autres : se coucher, cuisiner, marcher dans la rue…' },
    { partie: 'Fifi chez les grandes personnes', reperes: 'Fifi rencontre l\'école, les policiers, les dames d\'un goûter… Remarque comment les adultes réagissent face à elle, et qui finit par paraître le plus ridicule.' },
    { partie: 'Derniers chapitres', reperes: 'Les aventures continuent, toujours plus folles. Mais regarde aussi les moments où Fifi est plus douce et plus pensive : elle n\'est pas seulement une petite fille qui fait rire.' }
  ],
  apres: {
    questions: [
      'Aimerais-tu vivre comme Fifi, sans personne pour te dire quoi faire ? Qu\'est-ce qui te plairait, et qu\'est-ce qui te manquerait ?',
      'Fifi est très forte, mais elle ne s\'en sert jamais pour faire du mal. Qu\'en penses-tu ?',
      'Quelle aventure de Fifi aurais-tu aimé vivre avec Tommy et Annika ?'
    ],
    aime: [
      { id: 'ronya', pourquoi: 'Même autrice : une autre fille libre et courageuse, qui grandit au milieu d\'une forêt sauvage.' },
      { id: 'anne-pignons', pourquoi: 'Une autre héroïne pleine d\'imagination, qui bouscule les habitudes de son village.' }
    ],
    pasaime: [
      { id: 'jardin-secret', pourquoi: 'Trop de bêtises ? Une fillette apprend à s\'épanouir en soignant un jardin caché.' },
      { id: 'totto-chan', pourquoi: 'Envie de vraie vie ? Les souvenirs d\'une petite fille libre dans une école pas comme les autres.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle le petit singe de Fifi ?', choix: ['Monsieur Nilsson', 'Monsieur Pommier', 'Monsieur Svensson', 'Monsieur Karlsson'], ok: 0 },
    { q: 'Comment s\'appellent les deux voisins de Fifi ?', choix: ['Tommy et Annika', 'Émile et Ida', 'Pierre et Lucie', 'Nils et Karin'], ok: 0 },
    { q: 'Où habite le cheval de Fifi ?', choix: ['sous la véranda', 'dans une écurie', 'dans le jardin', 'au grenier'], ok: 0 }
  ],
  carte: { nom: 'Astrid Lindgren', dates: '1907-2002', fait: 'Elle a aussi écrit Ronya, fille de brigand, et a défendu toute sa vie les droits des enfants et le bien-être des animaux.' }
});
