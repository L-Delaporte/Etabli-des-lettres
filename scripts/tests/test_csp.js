#!/usr/bin/env node
/**
 * Content-Security-Policy : la page ne doit contenir ni script ni style en ligne,
 * ni gestionnaire d'événement en attribut, et ne charger que des fichiers du site.
 * Les scripts ne doivent pas écrire d'attribut style ni utiliser innerHTML/eval.
 */
const fs = require('fs');
const path = require('path');
const { ROOT } = require('./load');

const errors = [];
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || '';
if (!/script-src 'self'(;|$)/.test(csp)) errors.push('index.html : script-src doit être limité à \'self\'');
if (!/style-src 'self'(;|$)/.test(csp)) errors.push('index.html : style-src doit être limité à \'self\'');
if (!/media-src 'self' blob:(;|$)/.test(csp)) errors.push('index.html : media-src doit permettre blob: (audio des dictées)');
// Seul envoi permis hors du site : la mesure d'audience (js/visites.js)
if (!/connect-src 'self' https:\/\/etabli-des-lettres\.goatcounter\.com;/.test(csp)) errors.push('index.html : connect-src doit être limité à \'self\' et au compteur de visites');
if (/<script(?![^>]*\bsrc=)[^>]*>/.test(html)) errors.push('index.html : script en ligne');
if (/<style/.test(html)) errors.push('index.html : balise <style>');
if (/\sstyle="/.test(html)) errors.push('index.html : attribut style');
if (/\son[a-z]+="/.test(html)) errors.push('index.html : gestionnaire d\'événement en attribut');
// Ressources chargées (script, style, image…) ; un simple lien <a href> vers un autre site est permis
// (l'adresse canonique de la page n'est pas une ressource chargée)
if (/<(?!a\s)(?!link rel="canonical")[a-z]+\s[^>]*\b(src|href)="(https?:)?\/\//i.test(html)) errors.push('index.html : ressource externe');

(function walk(dir) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) { walk(rel); continue; }
    if (!rel.endsWith('.js')) continue;
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    if (/\.innerHTML\s*=|insertAdjacentHTML|outerHTML\s*=/.test(src)) errors.push(`${rel} : innerHTML (construire le DOM avec h())`);
    if (/\beval\(|new Function\(/.test(src)) errors.push(`${rel} : eval`);
    if (/setAttribute\(\s*['"]style['"]|['"]style['"]\s*:/.test(src)) errors.push(`${rel} : attribut style (bloqué par la CSP ; utiliser element.style ou une classe)`);
  }
})('js');

if (errors.length) {
  console.error('✖ CSP :\n  ' + errors.join('\n  '));
  process.exit(1);
}
console.log('✔ Content-Security-Policy : page et scripts conformes.');
