#!/usr/bin/env python3
"""Measure a rendered cut before anyone watches it (PLAYBOOK §14): flashes, black frames, holds, lengths, loudness.

Usage: scripts/cut_check.py CUT.mp4 [--sheets DIR]
Flash: one frame far brighter or darker than both the frame before and the frame after. Cuts are listed so an
unplanned one shows; a fast move is a third of a second or more of near-total change. Hold: more than 2 s in which nothing visible moves.
--sheets writes contact sheets, two frames a second with the time on each, to read beside the audio.
"""
import argparse
import json
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

W, H = 160, 90


def run(*a: str) -> subprocess.CompletedProcess:
    return subprocess.run(a, capture_output=True, check=True)


def tc(s: float) -> str:
    return f"{int(s // 60)}:{s % 60:05.2f}"


def runs(mask: np.ndarray, least: int) -> list[tuple[int, int]]:
    edge = np.flatnonzero(np.diff(np.concatenate(([0], mask.astype(int), [0]))))
    return [(a, b) for a, b in zip(edge[::2], edge[1::2]) if b - a >= least]


def picture(cut: str, fps: float) -> list[str]:
    raw = run("ffmpeg", "-v", "error", "-i", cut, "-an", "-vf", f"scale={W}:{H}:flags=area,format=gray", "-f", "rawvideo", "-").stdout
    f = np.frombuffer(raw, np.uint8).reshape(-1, H, W)
    out = [f"{len(f)} frames"]
    mean = f.mean((1, 2))
    diff = np.array([np.abs(f[i + 1].astype(np.int16) - f[i]).mean() for i in range(len(f) - 1)])
    out += [f"black at {tc(a / fps)}, {(b - a) / fps:.2f} s" for a, b in runs(mean < 4, 2)]
    up, down = mean[1:-1] - mean[:-2], mean[1:-1] - mean[2:]
    out += [f"flash at {tc((i + 1) / fps)} ({up[i]:+.0f})" for i in np.flatnonzero((np.abs(up) > 6) & (np.abs(down) > 6) & (up * down > 0))]
    fast = runs(diff > 14, 1)
    out.append("cuts at " + " ".join(tc((a + 1) / fps) for a, b in fast if b - a == 1 and diff[a] > 22))
    out += [f"fast move at {tc(a / fps)}, {(b - a) / fps:.2f} s" for a, b in fast if b - a >= 20]
    # A hold: against the frame half a second later, nothing changes anywhere by more than grain.
    half = int(fps / 2)
    still = np.array([(np.abs(f[i + half].astype(np.int16) - f[i]) > 6).mean() < 0.001 for i in range(len(f) - half)])
    out += [f"hold at {tc(a / fps)}, {(b - a + half) / fps:.1f} s" for a, b in runs(still, int(1.5 * fps))]
    return out


def sound(cut: str) -> list[str]:
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", cut, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True, check=True).stderr
    return [x.strip() for x in e.splitlines()[-14:] if x.strip().startswith(("I:", "LRA:", "Peak:"))]


def sheets(cut: str, out: Path) -> list[str]:
    out.mkdir(parents=True, exist_ok=True)
    run("ffmpeg", "-v", "error", "-y", "-i", cut, "-an", "-vf",
        "fps=2,scale=320:-2,drawtext=text='%{pts\\:hms}':x=6:y=6:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.7,tile=6x8",
        "-q:v", "3", str(out / "sheet_%02d.jpg"))
    return [f"{len(list(out.glob('sheet_*.jpg')))} sheets in {out}"]


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cut")
    ap.add_argument("--sheets", type=Path)
    a = ap.parse_args()
    info = json.loads(run("ffprobe", "-v", "error", "-show_streams", "-of", "json", a.cut).stdout)["streams"]
    v = next(s for s in info if s["codec_type"] == "video")
    n, d = map(int, v["r_frame_rate"].split("/"))
    for s in info:
        print(s["codec_type"], s["codec_name"], s.get("width", ""), s.get("height", ""), f"{float(s['duration']):.3f} s")
    with ThreadPoolExecutor() as ex:
        jobs = [ex.submit(picture, a.cut, n / d), ex.submit(sound, a.cut)]
        if a.sheets:
            jobs.append(ex.submit(sheets, a.cut, a.sheets))
        for j in jobs:
            print("\n".join(j.result()))


if __name__ == "__main__":
    main()
