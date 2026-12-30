# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Le README est la référence (organisation, commandes, format des données, règles de contenu) ; il est importé ici :

@README.md

## À retenir en plus du README

- **Publier, c'est `git push` sur `main`** : le site part en ligne pour les élèves. Ne jamais commiter ni pousser sans demande explicite du propriétaire.
- **Le dossier est sur Google Drive (G:)**, mais `.git` est un fichier qui pointe vers `C:/Users/ldela/git-depots/Etabli-des-lettres.git`. Avant un premier commit dans la session : `git config gc.auto 0`, `git config maintenance.auto false`, `git config gc.autoDetach false`. Après un commit, vérifier que le lecteur répond encore.
- Auteur des commits : `git -c user.name="Loic Delaporte" -c user.email="loic.delaporte@users.noreply.github.com" commit`.
- **Après toute modification de `js/`, `css/` ou `index.html`** : `node scripts/build_versions.js`. Après une modification des livres, fiches, auteurs, astuces, routes, dictées ou questions : `node scripts/build_refs_livres.js` et `node scripts/build_pages.js`. Sinon `run.js` échoue aux étapes correspondantes (`--check`).
- **Fichiers générés** : `js/data/manifest.js`, `js/data/dictees_index.js`, `js/data/img_versions.js`, `js/data/refs_livres.js`, la liste de pré-cache de `sw.js`, `regles/`, `exercices/`, `dictees/`, `livres/`, `auteurs/`, `mentions-legales.html`, `404.html`, `sitemap.xml`, `robots.txt`, `audio/`.
- **Corrections de contenu** : ponctuelles, avec l'outil Edit ; ne jamais réécrire un fichier de données entier par script. Ne jamais changer un identifiant de question, de dictée, de terre ou de livre (progression des élèves).
- **Sous-agents** : au plus 8 à la fois ; chacun ne modifie que les fichiers qu'on lui confie. Consignes communes : `consignes-redaction/` (dossier ignoré par git).
- Aucun téléchargement (modèles d'images, paquets) sans accord du propriétaire. Audio : Piper en local, jamais la voix de synthèse du navigateur.
- Politique de sécurité stricte (`test_csp.js`) : ni script en ligne, ni attribut `on*=`, ni style en ligne, ni ressource externe. Seul envoi hors du site : la mesure d'audience (`js/visites.js`, `connect-src`).

## Tests

- Tout : `node scripts/tests/run.js` (`--quick` : sans `test_themes.js`, qui prend plus de 4 minutes). Tout nouveau `scripts/tests/test_*.js` est lancé automatiquement.
- Un seul fichier : `node scripts/tests/test_engine.js` (scripts Node autonomes, code de sortie 0 si vert). `scripts/tests/load.js` charge le site dans un bac à sable `vm`, d'après les `<script>` d'`index.html`.
- Navigateur : `CHROME_BIN="C:\Users\ldela\AppData\Local\BraveSoftware\Brave-Browser\Application\brave.exe" node scripts/tests/e2e.js` : 0 erreur JS, 0 violation CSP.
- Outils de relecture : `consignes-redaction/audit-2026-12-14/outils/q.js <id…>` (affiche des questions), `longueur.js` (QCM dont la bonne réponse se devine à sa longueur).
