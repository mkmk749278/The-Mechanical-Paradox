#!/usr/bin/env python3
"""Find single frames that belong to neither neighbour (a 3D frame drawn wrong), which a brightness test can miss.

  python3 scripts/glitch_scan.py CUT.mp4 [--from S --to S]

A frame is reported when at least 6% of it differs from both neighbours far more than the neighbours differ from each other.
Prints the frame number and time. PLAYBOOK §15.
"""
import argparse
import subprocess

import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("cut")
ap.add_argument("--from", dest="a", type=float, default=0)
ap.add_argument("--to", dest="b", type=float)
o = ap.parse_args()
W, H, FPS = 160, 160, 60
cmd = ["ffmpeg", "-v", "error", "-ss", str(o.a), "-i", o.cut] + (["-t", str(o.b - o.a)] if o.b else [])
p = subprocess.Popen(cmd + ["-an", "-vf", f"scale={W}:{H}:flags=area,format=gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
prev = cur = None
n, base = 0, round(o.a * FPS)
blocks = lambda d: d.reshape(H // 16, 16, W // 16, 16).mean(axis=(1, 3))
while (raw := p.stdout.read(W * H)) and len(raw) == W * H:
    nxt = np.frombuffer(raw, np.uint8).reshape(H, W).astype(np.float32)
    if prev is not None:
        odd = blocks(np.minimum(np.abs(cur - prev), np.abs(cur - nxt)))
        moved = blocks(np.abs(nxt - prev))
        bad = int((odd - 1.5 * moved > 2.5).sum())
        if bad >= 6:  # of 100 patches: a rolling counter or a page number covers fewer
            f = base + n - 1
            print(f"frame {f}  {f // 3600}:{f % 3600 / 60:05.2f}  {bad}% of the picture", flush=True)
    prev, cur = cur, nxt
    n += 1
print(f"{n} frames scanned")
