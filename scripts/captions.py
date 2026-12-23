"""English subtitles from the measured words: at most two lines of 42 characters, broken at commas where one is near.

Usage: python3 scripts/captions.py films/<slug>   → films/<slug>/youtube/captions.en.srt
"""
import json
import sys
import textwrap
from pathlib import Path

LINE, MIN_S = 42, 0.9


def stamp(t: float) -> str:
    ms = round(t * 1000)
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def fits(ws: list[dict]) -> bool:
    return len(textwrap.wrap(" ".join(w["w"] for w in ws), LINE, break_on_hyphens=False)) <= 2


def split(ws: list[dict]) -> list[list[dict]]:
    """Cut a long sentence as evenly as it can be, at a comma if one is close to the middle."""
    if fits(ws):
        return [ws]
    size = [sum(len(w["w"]) + 1 for w in ws[: i + 1]) for i in range(len(ws))]
    half = size[-1] / 2
    best = min(range(1, len(ws)), key=lambda i: abs(size[i - 1] - half) - (18 if ws[i - 1]["w"][-1] in ",;:" else 0))
    return split(ws[:best]) + split(ws[best:])


def main() -> None:
    film = Path(sys.argv[1])
    t = json.loads((film / "vo/timing.json").read_text())
    groups = [g for s in t["sentences"] for g in split([w for w in t["words"] if w["s"] == s["id"]])]
    out = []
    for i, g in enumerate(groups):
        a, b = g[0]["start"], g[-1]["end"] + 0.25
        nxt = groups[i + 1][0]["start"] if i + 1 < len(groups) else t["duration"]
        b = min(max(b, a + MIN_S), nxt - 0.02 if nxt > a else b)
        out.append(f"{i + 1}\n{stamp(a)} --> {stamp(b)}\n" + "\n".join(textwrap.wrap(" ".join(w["w"] for w in g), LINE, break_on_hyphens=False)) + "\n")
    dest = film / "youtube/captions.en.srt"
    dest.parent.mkdir(exist_ok=True)
    dest.write_text("\n".join(out))
    said = " ".join(w["w"] for w in t["words"])
    if " ".join(" ".join(x.split("\n")[2:]) for x in out).split() != said.split():
        sys.exit("captions don't match the spoken words")
    print(f"{len(out)} captions → {dest}")


if __name__ == "__main__":
    main()
