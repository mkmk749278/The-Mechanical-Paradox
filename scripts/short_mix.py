#!/usr/bin/env python3
"""The sound of a film's vertical Shorts (PLAYBOOK §12), cut from the film's own stems by films/<slug>/shorts.json.

  .venv/bin/python scripts/short_mix.py films/<slug>

Run scripts/score_mix.py first (assets/mix/voice.wav and sfx.wav). Voice and effects are cut at the Short's sentences with
short fades; the music plays through unbroken, low under the voice and up for the closing card. -14 LUFS, -1.5 dBTP.
Writes assets/mix/<file>.wav and prints the length in frames, the same number the picture uses.
"""
import csv
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy.io import wavfile

from score_mix import SR, db, decode, loudness, rms_db

FPS = 60
film = Path(sys.argv[1])
plan = json.loads((film / "shorts.json").read_text())
sent = {s["id"]: s for s in json.loads((film / "vo/timing.json").read_text())["sentences"]}
tracks = {r["title"]: film / r["file"] for r in csv.DictReader((film / "sound/music_manifest.csv").open())}
stem = {k: wavfile.read(film / f"assets/mix/{k}.wav")[1] for k in ("voice", "sfx")}

for comp, p in plan["shorts"].items():
    cuts = [(sent[a]["startFrame"] - plan["lead"], sent[b]["endFrame"] + plan["gap"]) for a, b in p["cuts"]]
    said = sum(b - a for a, b in cuts)
    frames = said + p["tail"]
    n = frames * SR // FPS
    out = np.zeros((n, 2), np.float32)
    at, edge = 0, SR // 100
    for a, b in cuts:
        i, j = a * SR // FPS, b * SR // FPS
        seg = (stem["voice"][i:j] + stem["sfx"][i:j] * p.get("sfx", 1)).astype(np.float32)  # "sfx": 0 when the Short has its own picture
        seg[:edge] *= np.linspace(0, 1, edge)[:, None]
        seg[-edge:] *= np.linspace(1, 0, edge)[:, None]
        out[at:at + len(seg)] += seg
        at += len(seg)
    src = decode(tracks[p["track"]])
    o = int(p["offset"] * SR)
    bed = src[o:o + n] * db(-23 - rms_db(src) - 7.6)
    if len(bed) < n:
        raise SystemExit(f"{p['track']} is too short from {p['offset']} s")
    end = said * SR // FPS
    t = np.arange(n)
    bed *= db(1) ** np.interp(t, [0, end - SR // 2, end + SR // 4, n], [-8, -8, 2, 2])[:, None]
    bed *= np.interp(t, [0, SR // 4, n - SR, n], [0, 1, 1, 0])[:, None]
    pre, final = film / f"assets/mix/{p['file']}_pre.wav", film / f"assets/mix/{p['file']}.wav"
    wavfile.write(pre, SR, (out + bed).astype(np.float32))
    gain = -14 - loudness(pre)[0]
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(pre), "-af",
                    f"volume={gain}dB,aresample=192000,alimiter=limit={db(-1.5)}:attack=0.1:release=80:level=false,aresample={SR}",
                    "-c:a", "pcm_s24le", str(final)], check=True)
    lufs, peak = loudness(final)
    print(f"{comp}: {frames} frames, {frames / FPS:.2f} s, {lufs:.1f} LUFS, {peak:.1f} dBTP -> {final}")
