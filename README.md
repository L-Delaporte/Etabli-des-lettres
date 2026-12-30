# L'Établi des Lettres

Site sœur de L'Établi des Maths : écrire sans fautes, lire avec plaisir (<https://etabli-des-lettres.fr>).
Gratuit, sans publicité, sans compte et sans serveur : la progression reste sur l'appareil de l'élève (clé `lettres_progress_v1`, export et import en fichier dans les réglages).
HTML, CSS et JavaScript sans compilation ni dépendance npm, publié par GitHub Pages depuis `main`. Les scripts n'ont besoin que de Node.

Publier (`git push` sur `main`) met le site en ligne pour les élèves : c'est toujours une décision du propriétaire.

## Organisation

| Emplacement | Rôle |
| --- | --- |
| `index.html` | l'application (navigation par l'ancre `#/…`) |
| `js/app.js` | interface ; le DOM est construit avec `h()`, sans `innerHTML` |
| `js/engine.js` | paliers (6 bonnes réponses sur les 8 dernières), trophées sans perte, portes, gardiens, test express, carnet, quêtes, dictées |
| `js/storage.js` | progression locale, normalisée à chaque lecture (seuls les champs connus sont gardés) |
| `js/checker.js` | correcteur des saisies : accents et pluriels comptent ; casse, apostrophes, tirets, œ/oe et rectifications de 1990 non |
| `js/dictee.js` | correction des dictées (alignement mot à mot, causes des fautes, cartes d'aide) |
| `js/visites.js` | mesure d'audience anonyme (GoatCounter, compte `etabli-des-lettres`), sur l'application et les pages statiques ; refus possible dans les mentions légales. Un nouvel écran `#/…` doit y être ajouté (`AVEC_ID` ou `SANS_ID`), sinon il compte pour l'accueil |
| `js/data/taxonomy.js`, `astuces.js` | étiquettes d'erreurs et cartes astuces |
| `js/data/consignes.js` | consigne affichée au-dessus de la phrase, par terre ou par astuce ; les sosies l'obtiennent de leurs `options` (`LettresEngine.consigne`) |
| `js/data/routes.js` | rayons, terres (`gate` : trophées pour l'ouvrir ; le coffre de la terre précédente l'ouvre aussi), gardiens, centres d'intérêt |
| `js/data/<route>/<thème>[-2\|-3].js` | questions, chargées à la demande ; `js/data/manifest.js` les liste (généré), avec la terre à charger pour chaque étiquette (quêtes) |
| `js/data/dictees_index.js` | sommaire des dictées sans leurs textes, chargé au départ (**généré** par `build_versions.js`) |
| `js/data/dictees/<thème>.js` | dictées, chargées à l'ouverture de l'une d'elles ; annotées `{mot\|étiquette}` ou `{mot\|étiquette\|autre/forme}` quand l'oreille ne tranche pas |
| `js/data/livres.js`, `fiches/`, `auteurs/` | la librairie : catalogue, fiches complètes, pages d'auteurs |
| `regles/`, `exercices/`, `dictees/`, `livres/`, `auteurs/`, `mentions-legales.html`, `404.html`, `sitemap.xml`, `robots.txt` | pages statiques **générées** par `scripts/build_pages.js` : ne pas les modifier à la main |
| `sw.js` | service worker ; sa liste de pré-cache est générée par `build_versions.js` |
| `audio/` | voix des dictées (Piper), générées par `build_dictees_audio.js` |
| `maquette/` | maquettes graphiques (hors site) |

Les fichiers `IMAGES-*.md` (consignes de génération des images) restent sur le Drive et ne sont pas publiés (`.gitignore`).

## Commandes

```sh
python -m http.server 8765 --bind 127.0.0.1   # aperçu local (pas de file://)
node scripts/build_versions.js                # empreintes ?v=, manifest des questions, pré-cache du service worker
node scripts/build_refs_livres.js             # liens « En savoir plus » des exercices vers les livres
node scripts/build_pages.js                   # pages statiques (règles, exercices, dictées, livres, auteurs, mentions, sitemap)
node scripts/build_dictees_audio.js           # audio des dictées nouvelles ou modifiées
node scripts/tests/run.js                     # tous les tests, en parallèle (--quick : sans test_themes.js, le plus long)
CHROME_BIN="…/brave.exe" node scripts/tests/e2e.js   # parcours dans un navigateur : 0 erreur JS, 0 violation CSP
```

Après une mise en ligne, une fois GitHub Pages à jour : `node scripts/indexnow.js --changed` signale à Bing et aux moteurs partenaires les pages modifiées par le dernier commit (`--since=<commit>` pour plusieurs, sans option pour tout le sitemap, `--dry-run` pour voir la liste). La clé est le fichier `<clé>.txt` à la racine : ne pas le supprimer. Google n'utilise pas IndexNow : le sitemap se déclare dans la Search Console.

Avant une mise en ligne : `build_versions.js`, `build_refs_livres.js`, `build_pages.js`, puis `run.js` (entièrement vert) et `e2e.js`.
`.github/workflows/tests.yml` relance `run.js` à chaque push : c'est un contrôle informatif, GitHub Pages publie sans l'attendre.

## Ajouter des questions ou une terre

1. Écrire les questions dans `js/data/<route>/<thème>[-2|-3].js` : identifiant unique, palier 1 à 4, astuce ; chaque mauvaise réponse d'un QCM porte une étiquette de `taxonomy.js`. Quatre choix, une seule bonne réponse. Une phrase à compléter sans `prompt` doit avoir une consigne (`consignes.js`, vérifié par `test_engine.js`) ; le groupe `[…]` d'une question garde ses crochets à l'écran quand elle parle de « crochets ».
2. Pour une nouvelle terre : la déclarer dans `routes.js` (`bank` = nom de sa banque, `gate`, `gardien`).
3. `node scripts/build_versions.js` (met à jour `manifest.js`), puis les tests (`test_bank.js` contrôle le format, les doublons, les majuscules des choix).

## Pages publiques des règles

`regles/<astuce>/` présente chaque carte astuce avec des exemples tirés des exercices : un par palier, réponses et thèmes variés, sans les phrases dont la note renvoie à la carte ou à un choix que la page ne montre pas (`seule`). `IMPOSEES` (`build_pages.js`) ajoute un cas que le tirage ne montrerait pas. Le bouton ouvre `#/entrainement/<étiquette>`, accessible à tout moment ; les quêtes (`#/quete/…`) restent réservées aux lacunes du carnet.

## Ajouter ou modifier une dictée

1. Écrire la dictée dans `js/data/dictees/<thème>.js` (format et annotations : voir l'en-tête de `js/dictee.js`).
2. Enregistrer l'audio : `node scripts/build_dictees_audio.js`. Seules les dictées dont le texte lu a changé sont réenregistrées (`--force` refait tout).
   Il faut Piper dans un venv (`PIPER_DIR`, par défaut `C:/Users/ldela/piper-tts`) avec le modèle `voix/fr_FR-upmc-medium.onnx`, et ffmpeg.
   Voix : Jessica et Pierre (jeu de données UPMC, licence CC BY-SA 4.0). Pas de voix de synthèse du navigateur en secours.
3. `node scripts/build_versions.js`, puis les tests.

## Ajouter un livre ou un auteur

1. Le livre dans `js/data/livres.js`, sa fiche dans `js/data/fiches/<id>.js`, l'auteur dans `js/data/auteurs/<id>.js`.
2. `node scripts/build_versions.js`, `node scripts/build_refs_livres.js`, `node scripts/build_pages.js`, puis les tests (`test_livres.js`).

## Règles de contenu

- Contenu toujours positif : ni violence, ni peur, ni mort, ni insulte, ni alcool, rien de triste. Faits exacts, citations mot pour mot.
- Tutoiement partout. Terminologie grammaticale de 2020 (trois types de phrases ; l'exclamation est une forme ; « donc » est un adverbe).
- Les notes ne sont pas absolues (« presque toujours », « ici ») quand la règle a des exceptions.
