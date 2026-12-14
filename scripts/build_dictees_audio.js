#!/usr/bin/env node
/**
 * Enregistre l'audio des dictées avec Piper (voix libres, exécutées en local), puis l'encode en MP3 avec ffmpeg.
 *
 * Pour chaque dictée et chaque voix :
 *   audio/<id>/<voix>-full.mp3   lecture complète, naturelle ;
 *   audio/<id>/<voix>-<n>.mp3    groupe n (1, 2…), lu un peu plus lentement, ponctuation dite.
 * Les groupes viennent de LettresDictee.segments : le site retrouve donc exactement le même découpage.
 * audio/index.json garde une empreinte de ce que dit la voix (texte lu et découpage en groupes) : seules les dictées
 * dont l'audio change sont réenregistrées (une annotation {mot|étiquette} modifiée ne change rien à l'audio).
 * L'enregistrement se fait dans un dossier temporaire : l'ancien audio reste en place si la synthèse échoue. `--force` refait tout ; `--only d-esp-01,d-ani-02` limite à quelques dictées.
 *
 * Prérequis (hors dépôt) : Piper dans un venv (PIPER_DIR, par défaut C:/Users/ldela/piper-tts) avec les modèles
 * voix/fr_FR-upmc-medium.onnx (voix jessica et pierre, CC BY-SA 4.0), et ffmpeg dans le PATH.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const { loadSite, ROOT } = require('./tests/load');

const PIPER_DIR = process.env.PIPER_DIR || 'C:/Users/ldela/piper-tts';
const PY = path.join(PIPER_DIR, 'venv', 'Scripts', 'python.exe');
const VOICES = [
  { id: 'jessica', model: 'fr_FR-upmc-medium.onnx', speaker: 0 },
  { id: 'pierre', model: 'fr_FR-upmc-medium.onnx', speaker: 1 }
];
const OUT = path.join(ROOT, 'audio');
const INDEX = path.join(OUT, 'index.json');

const args = process.argv.slice(2);
const force = args.includes('--force');
const onlyArg = args[args.indexOf('--only') + 1];
const only = args.includes('--only') && onlyArg ? new Set(onlyArg.split(',')) : null;

const W = loadSite();
const D = W.LettresDictee;
const all = W.LETTRES_DICTEES || [];
const index = fs.existsSync(INDEX) ? JSON.parse(fs.readFileSync(INDEX, 'utf8')) : {};

/** Ce que dit la voix pour chaque fichier d'une dictée. */
function scriptOf(d) {
  const plain = D.parse(d.text).plain;
  const segs = D.segments(plain);
  const said = segs.map((s, i) => {
    const t = D.spoken(s);
    return i === segs.length - 1 ? t.replace(/point\.$/, 'point final.') : t;
  });
  return { plain, segs, said };
}
const sha = t => crypto.createHash('sha1').update(t).digest('hex').slice(0, 12);
/** Ancienne empreinte (texte annoté complet) : sert seulement à reprendre les index enregistrés avant l'empreinte « spoken ». */
const legacyHashOf = d => sha(d.text);
const spokenHashOf = sc => sha([sc.plain, ...sc.said].join('\n'));

const jobs = [];
const fresh = {};
const touched = [];
for (const d of all) {
  if (only && !only.has(d.id)) continue;
  const sc = scriptOf(d);
  const { plain, segs, said } = sc;
  const h = spokenHashOf(sc);
  fresh[d.id] = { spoken: h, segments: segs.length };
  const dir = path.join(OUT, d.id);
  const complete = VOICES.every(v => fs.existsSync(path.join(dir, `${v.id}-full.mp3`)) &&
    segs.every((_, i) => fs.existsSync(path.join(dir, `${v.id}-${i + 1}.mp3`))));
  // Sans entrée dans l'index (enregistrement interrompu), des fichiers complets sont repris tels quels
  const prev = index[d.id];
  const same = !prev || (prev.spoken ? prev.spoken === h : prev.hash === legacyHashOf(d) && prev.segments === segs.length);
  if (!force && complete && same) continue;
  const tmp = `${dir}.tmp`;
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.mkdirSync(tmp, { recursive: true });
  touched.push(d.id);
  VOICES.forEach(v => {
    jobs.push({ voice: v.id, model: v.model, speaker: v.speaker, text: plain, out: path.join(tmp, `${v.id}-full`), slow: false });
    said.forEach((t, i) => jobs.push({ voice: v.id, model: v.model, speaker: v.speaker, text: t, out: path.join(tmp, `${v.id}-${i + 1}`), slow: true }));
  });
}

if (!jobs.length) {
  console.log(`Audio des dictées : tout est à jour (${all.length} dictées).`);
} else {
  if (!fs.existsSync(PY)) { console.error(`Piper introuvable : ${PY} (réglez PIPER_DIR).`); process.exit(1); }
  const jobFile = path.join(require('os').tmpdir(), `dictees-audio-${process.pid}.json`);
  fs.writeFileSync(jobFile, JSON.stringify({ voices_dir: path.join(PIPER_DIR, 'voix'), jobs }));
  console.log(`Synthèse de ${jobs.length} fichiers…`);
  const r = spawnSync(PY, ['-I', '-X', 'utf8', path.join(__dirname, 'piper_dictees.py'), jobFile], { stdio: 'inherit' });
  fs.rmSync(jobFile, { force: true });
  if (r.status !== 0) {
    touched.forEach(id => fs.rmSync(path.join(OUT, `${id}.tmp`), { recursive: true, force: true }));
    console.error('La synthèse a échoué : l\'audio existant est conservé.');
    process.exit(1);
  }
  // Tout a réussi : le nouvel audio remplace l'ancien
  touched.forEach(id => {
    const dir = path.join(OUT, id);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.renameSync(`${dir}.tmp`, dir);
  });
}

// Index : dictées présentes seulement (une dictée supprimée perd son audio).
const ids = new Set(all.map(d => d.id));
const next = {};
for (const d of all) next[d.id] = fresh[d.id] || index[d.id];
for (const name of fs.existsSync(OUT) ? fs.readdirSync(OUT) : []) {
  if (/^d-[a-z]{3}-[\w-]+$/.test(name) && !ids.has(name)) fs.rmSync(path.join(OUT, name), { recursive: true, force: true });
}
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(INDEX, JSON.stringify({ voices: VOICES.map(v => v.id), ...Object.fromEntries(Object.entries(next).filter(([, v]) => v)) }, null, 1) + '\n');
console.log(`Audio des dictées prêt dans audio/ (${Object.keys(next).length} dictées).`);
