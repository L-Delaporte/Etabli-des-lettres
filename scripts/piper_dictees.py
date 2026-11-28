"""Synthèse des dictées avec Piper : lancé par build_dictees_audio.js avec un fichier de travaux JSON.

Chaque modèle est chargé une seule fois. Chaque texte donne un WAV temporaire, encodé en MP3 mono 48 kbit/s
par ffmpeg, avec un court silence au début et à la fin.
"""
import json
import os
import subprocess
import sys
import tempfile
import wave

from piper import PiperVoice, SynthesisConfig


def main(job_file):
    with open(job_file, encoding="utf-8") as f:
        spec = json.load(f)
    voices = {}
    tmp = tempfile.mkdtemp(prefix="dictees-")
    done = 0
    for job in spec["jobs"]:
        model = job["model"]
        if model not in voices:
            voices[model] = PiperVoice.load(os.path.join(spec["voices_dir"], model))
        cfg = SynthesisConfig(speaker_id=job.get("speaker"), length_scale=1.12 if job["slow"] else 1.0)
        wav_path = os.path.join(tmp, "tmp.wav")
        with wave.open(wav_path, "wb") as w:
            voices[model].synthesize_wav(job["text"], w, syn_config=cfg)
        out = job["out"] + ".mp3"
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-y", "-i", wav_path,
             "-af", "adelay=150,apad=pad_dur=0.35", "-ac", "1", "-b:a", "48k", out],
            check=True,
        )
        done += 1
        if done % 50 == 0:
            print(f"  {done}/{len(spec['jobs'])}", flush=True)
    os.remove(os.path.join(tmp, "tmp.wav")) if os.path.exists(os.path.join(tmp, "tmp.wav")) else None
    os.rmdir(tmp)
    print(f"  {done} fichiers enregistrés.", flush=True)


if __name__ == "__main__":
    main(sys.argv[1])
