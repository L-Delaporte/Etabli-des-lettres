# L'Établi des Lettres

Site sœur de L'Établi des Maths : écrire sans fautes, lire avec plaisir. Gratuit, sans publicité, sans serveur ; la progression reste sur l'appareil de l'élève (clé `lettres_progress_v1`, export et import en fichier dans les réglages).

## Organisation

- `index.html`, `css/app.css` : coquille et style (direction « moderne » validée).
- `js/data/` : contenus.
  - `taxonomy.js` : étiquettes d'erreurs.
  - `astuces.js` : cartes astuces.
  - `routes.js` : rayons, terres, centres d'intérêt.
  - `bank_*.js` : questions.
- `js/checker.js` : correcteur strict. Accents et pluriels comptent ; apostrophes, espaces et casse non.
- `js/storage.js` : progression locale, normalisée à chaque lecture.
- `js/engine.js` : paliers (6 bonnes réponses sur 8, porté du site de maths), trophées sans perte, carnet de lacunes, quêtes, cartes astuces.
- `js/app.js` : interface. Le DOM est construit avec `h()`, sans `innerHTML`.
- `maquette/` : maquettes graphiques.
- `IMAGES-NANO-BANANA.md` : toutes les images à générer, avec leur nom de fichier.

## Avant chaque mise en ligne

```
node scripts/build_versions.js
node scripts/tests/run.js
CHROME_BIN="…/brave.exe" node scripts/tests/e2e.js
```

## Ajouter une terre

1. Créer `js/data/bank_<terre>.js` : chaque mauvaise réponse porte une étiquette de `taxonomy.js`, chaque question une astuce.
2. Renseigner `bank` dans `routes.js` et ajouter le `<script>` dans `index.html`.
3. Lancer `node scripts/build_versions.js` puis les tests.

## Ajouter ou modifier une dictée

1. Écrire la dictée dans `js/data/dictees/<thème>.js` (format et annotations `{mot|étiquette}` : voir `js/dictee.js`).
2. Enregistrer l'audio : `node scripts/build_dictees_audio.js`. Seules les dictées nouvelles ou modifiées sont réenregistrées (`--force` refait tout).
   Il faut Piper dans un venv (`PIPER_DIR`, par défaut `C:/Users/ldela/piper-tts`) avec le modèle `voix/fr_FR-upmc-medium.onnx`, et ffmpeg.
   Voix : Jessica et Pierre (jeu de données UPMC, licence CC BY-SA 4.0).
3. Lancer `node scripts/build_versions.js` puis les tests.
