#!/usr/bin/env python3
"""Put re-recorded sentences into the finished voice without moving anything else (PLAYBOOK §10.4).

  scripts/vo_patch.py films/<slug> [--only 4,40] [--out DIR]

Reads films/<slug>/vo/patches.json: {"takes": {name: file under assets/vo}, "lines": [{"s": sentence id, "take": name,
"words": [[start, end], ...] in the take, one per script word}]}. Each line starts where the old one did, is set to the old
line's level plus `gain_db` (0.7 unless given), and must end 0.25 s before the next sentence.
Reads vo_base.wav and timing.base.json (made from vo_full.wav and timing.json the first time), so it can be run again.
"""
import argparse
import json
import shutil
from pathlib import Path

import numpy as np
import soundfile as sf

ap = argparse.ArgumentParser()
ap.add_argument("film")
ap.add_argument("--only", default="")
ap.add_argument("--out", help="write here instead of into the film")
a = ap.parse_args()
film = Path(a.film)
vo = film / "assets/vo"
base, tbase = vo / "vo_base.wav", film / "vo/timing.base.json"
if not base.exists():
    shutil.copy(vo / "vo_full.wav", base)
if not tbase.exists():
    shutil.copy(film / "vo/timing.json", tbase)
x, sr = sf.read(base)
T = json.loads(tbase.read_text())
P = json.loads((film / "vo/patches.json").read_text())
only = {int(i) for i in a.only.split(",") if i}
S = {s["id"]: s for s in T["sentences"]}
fade = int(0.012 * sr)


def level(y: np.ndarray) -> float:
    v = y[np.abs(y) > 0.012]
    return 20 * np.log10(np.sqrt(np.mean(v ** 2)))


for line in P["lines"]:
    i = line["s"]
    if only and i not in only:
        continue
    y, r = sf.read(vo / P["takes"][line["take"]])
    assert r == sr and y.ndim == 1, "takes are 48 kHz mono wav"
    s, words = S[i], [w for w in T["words"] if w["s"] == i]
    assert len(words) == len(line["words"]), (i, len(words), len(line["words"]))
    t0, t1 = line["words"][0][0], line["words"][-1][1]
    y = y[int((t0 - 0.06) * sr): int((t1 + 0.14) * sr)].copy()
    old = x[int(s["start"] * sr): int(s["end"] * sr)]
    y *= 10 ** ((level(old) + line.get("gain_db", 0.7) - level(y)) / 20)
    y[:fade] *= np.linspace(0, 1, fade)
    y[-fade:] *= np.linspace(1, 0, fade)
    nxt = S[i + 1]["start"] if i + 1 in S else len(x) / sr
    end = s["start"] + t1 - t0
    assert end < nxt - 0.25, f"sentence {i} is {end - nxt + 0.25:.2f} s too long"
    prev = S[i - 1]["end"] if i - 1 in S else 0
    x[int(max(prev + 0.08, s["start"] - 0.12) * sr): int((nxt - 0.06) * sr)] = 0
    k = int((s["start"] - 0.06) * sr)
    x[k: k + len(y)] += y
    s["end"], s["endFrame"] = round(end, 3), round(end * T["fps"])
    for w, (b, e) in zip(words, line["words"]):
        w["start"], w["end"] = round(s["start"] + b - t0, 3), round(s["start"] + e - t0, 3)
        w["startFrame"], w["endFrame"] = round(w["start"] * T["fps"]), round(w["end"] * T["fps"])
    print(f"sentence {i}: {end - s['start']:.2f} s, {nxt - end:.2f} s before the next")
out = Path(a.out) if a.out else None
if out:
    out.mkdir(parents=True, exist_ok=True)
sf.write((out or vo) / "vo_full.wav", x, sr, subtype="PCM_16")
((out or film / "vo") / "timing.json").write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
