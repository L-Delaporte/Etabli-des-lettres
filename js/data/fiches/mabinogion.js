/** Fiche complète : Les Mabinogion (auteurs anonymes). */
LettresBank.fiche('mabinogion', {
  auteur: [
    'Les Mabinogion sont onze récits en prose galloise. Leurs auteurs sont inconnus : ce sont des conteurs du Moyen Âge, qui ont repris des histoires bien plus anciennes, racontées de génération en génération.',
    'Ces récits nous sont parvenus grâce à deux grands manuscrits de la fin du Moyen Âge : le Livre blanc de Rhydderch et le Livre rouge de Hergest. Les savants pensent qu\'ils ont été mis par écrit entre le XIe et le XIIIe siècle environ.',
    'Le cœur du recueil, ce sont les « Quatre Branches du Mabinogi ». Autour d\'elles, on trouve des contes où paraît le roi Arthur, et trois récits proches des romans de Chrétien de Troyes.',
    'Au XIXe siècle, Lady Charlotte Guest, qui avait appris le gallois après s\'être installée au pays de Galles, les traduit en anglais et rend célèbre le titre « Mabinogion ». En France, Joseph Loth en publie une traduction complète en 1889.'
  ],
  avant: {
    resume: 'Un prince gallois part à la chasse et croise une meute de chiens d\'un blanc éclatant, aux oreilles rouges, venus d\'un autre monde. Ainsi commence un recueil de récits où se mêlent rois, enchanteurs, géants, objets magiques, et où paraît le roi Arthur.',
    conseils: [
      'Commence par les Quatre Branches du Mabinogi, le cœur du recueil. Lis ensuite Culhwch et Olwen pour rencontrer Arthur.',
      'Les noms gallois sont difficiles à prononcer : ne bloque pas dessus, lis-les comme ils te viennent.',
      'Les récits sautent parfois d\'un épisode à l\'autre sans prévenir : lis lentement, un conte à la fois.',
      'La traduction française de Joseph Loth, publiée en 1889, est ancienne mais encore lue.'
    ],
    personnages: [
      { nom: 'Pwyll', alias: 'prince de Dyfed', role: 'Un jeune prince du sud du pays de Galles, dont une partie de chasse va changer la vie.', emoji: '🏹' },
      { nom: 'Arawn', alias: 'roi d\'Annwn, l\'Autre Monde', role: 'Le maître d\'un royaume magique, propriétaire de la meute aux oreilles rouges.', emoji: '🐕' },
      { nom: 'Rhiannon', alias: 'la dame au cheval blanc', role: 'Une mystérieuse dame qui passe sur un cheval blanc, sans que personne ne parvienne à la rattraper.', emoji: '🐎' },
      { nom: 'Gwydion', alias: 'l\'enchanteur', role: 'Magicien puissant et conteur hors pair, que tu rencontreras plus loin dans les Branches.', emoji: '🪄' },
      { nom: 'Arthur', alias: 'le roi Arthur', role: 'Le célèbre roi, entouré de ses guerriers, tel que l\'imaginaient les conteurs gallois.', emoji: '👑' }
    ],
    glossaire: [
      { mot: 'Annwn', def: 'l\'Autre Monde des récits gallois, un royaume magique proche du nôtre et pourtant caché' },
      { mot: 'Dyfed', def: 'ancien royaume du sud-ouest du pays de Galles' },
      { mot: 'branche', def: 'chacun des quatre récits du Mabinogi, liés entre eux comme les branches d\'un arbre' },
      { mot: 'barde', def: 'poète et chanteur au service d\'un roi ou d\'un seigneur' },
      { mot: 'celte', def: 'se dit des peuples et des langues d\'Irlande, d\'Écosse, du pays de Galles et de Bretagne' }
    ]
  },
  pendant: [
    { partie: 'Les Quatre Branches', reperes: 'Quatre récits liés entre eux, dans les royaumes du pays de Galles. Observe les épreuves, les métamorphoses et les règles étranges de l\'Autre Monde : ici, chaque promesse compte. La deuxième branche est plus sombre.' },
    { partie: 'Culhwch et Olwen', reperes: 'L\'un des plus anciens récits gallois où paraît Arthur. Un jeune homme vient demander l\'aide du roi. La longue liste des guerriers d\'Arthur peut se survoler ; note plutôt les épreuves impossibles et les talents de chacun.' },
    { partie: 'Owain, Peredur, Geraint', reperes: 'Trois récits de chevalerie qui ressemblent aux romans de Chrétien de Troyes : Owain à Yvain, Peredur à Perceval, Geraint à Érec. Si tu connais ces romans, compare : qu\'est-ce qui change ?' }
  ],
  apres: {
    questions: [
      'Dans ces récits, la parole donnée compte énormément. Penses-tu qu\'une promesse doit toujours être tenue ?',
      'Quel objet ou quel animal magique du recueil aurais-tu aimé posséder ?',
      'Ces histoires ont été racontées pendant des siècles avant d\'être écrites. Qu\'est-ce qui se perd, ou se gagne, quand on écrit un récit raconté ?'
    ],
    aime: [
      { id: 'yvain', pourquoi: 'La même histoire qu\'Owain, racontée en vers par Chrétien de Troyes : un chevalier, une fontaine et un lion.' },
      { id: 'dieux-irlande', pourquoi: 'Les cousins irlandais de ces légendes : dieux, guerriers et autres mondes celtes.' }
    ],
    pasaime: [
      { id: 'roi-arthur', pourquoi: 'Trop déroutant ? Arthur et ses chevaliers dans des récits plus simples et bien construits.' },
      { id: 'contes-bretons', pourquoi: 'Envie d\'histoires plus courtes ? Des contes merveilleux de Bretagne, une autre terre celte.' }
    ]
  },
  quiz: [
    { q: 'Pendant combien de temps Pwyll prend-il la place d\'Arawn ?', choix: ['un an', 'un mois', 'sept jours', 'sept ans'], ok: 0 },
    { q: 'Avec quoi Math et Gwydion façonnent-ils une épouse pour Lleu ?', choix: ['des fleurs', 'de l\'argile', 'de la neige', 'de l\'écume de mer'], ok: 0 },
    { q: 'De quel royaume Pwyll est-il le prince ?', choix: ['Dyfed', 'Gwynedd', 'Powys', 'Cornouailles'], ok: 0 }
  ],
  carte: { nom: 'Les conteurs gallois', dates: 'XIe-XIIIe siècle', fait: 'Leurs récits nous sont parvenus grâce à deux manuscrits du Moyen Âge : le Livre blanc de Rhydderch et le Livre rouge de Hergest.' }
});
