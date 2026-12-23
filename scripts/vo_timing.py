#!/usr/bin/env python3
"""Join the recorded blocks into one VO and time every sentence and word on it (PLAYBOOK §10.4).

No transcription: the locked script is the truth, so only timings are needed.
1. Each block take is trimmed to its speech (0.15 s kept each side) and joined with BLOCK_GAP; every chapter turn
   (a `## ` line in vo.txt), inside a take or between takes, gets CHAPTER_GAP of silence instead.
   Every other sentence boundary gets an edit breath (BREATH: full stop, question, paragraph) on top of the read's
   own pause, which sets the pace (Eleven v4 ignores its speed setting).
2. Sentences are placed with the silence-to-script aligner (`align_script.align`: pauses snap the boundaries,
   each sentence's speech time follows its share of the text).
3. Inside a sentence, each clause boundary (comma, pause tag, dash) snaps to a pause in the audio near its expected
   place, if there is one; words are spread over their clause by spoken length.
Writes, in --out: vo_full.wav (48 kHz mono), timing.json (blocks, sentences and words with start/end in seconds and
in frames at --fps; chapter starts), captions.en.srt (one cue per sentence) and timing.md (sentences to check by ear).

A film can set its own pauses in films/<slug>/vo/pauses.json: "breath" replaces BREATH, and "after" maps the last words
of a sentence to the seconds of silence that follow it. Every value is 0.2 s or more (vo_sync.py finds the gaps).

When assets/vo/takes/bNN.words.json exists (vo_review.py's transcript of that take), sentences and words are anchored on
where each word was heard, and only snapped to the pauses. Without it, step 2 guesses from text length, and one wrong
guess puts a pause inside a sentence (HOA film, 23 DEC 2026: seven sentences near the end of a six-minute take).

Usage: scripts/vo_timing.py films/<slug> [--fps 60]
  reads films/<slug>/assets/vo/takes/bNN.mp3, films/<slug>/script/blocks_performance.md and script/vo.txt
"""
import argparse
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from align_script import align, silences  # noqa: E402

TAG = re.compile(r"\[[^\]]*\]")
BLOCK_GAP, CHAPTER_GAP, KEEP = 0.55, 1.4, 0.15
# Edit breaths added to the read's own pause after each sentence (PLAYBOOK §7.5): Eleven v4 ignores its speed setting
# (measured 2026-11-04), so the pace is set here, never by time-stretching. Chapter turns get CHAPTER_GAP instead.
BREATH = {"s": 0.35, "q": 0.6, "p": 0.8}  # after a full stop, after a question, at a paragraph break
SR = 48000


def ff(args: list[str]) -> None:
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def dur(path: Path) -> float:
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                 str(path)], capture_output=True, text=True, check=True).stdout)


def speech_span(path: Path) -> tuple[float, float]:
    total = dur(path)
    gaps = silences(path, -40, 0.1)
    start = gaps[0][1] if gaps and gaps[0][0] <= 0.05 and gaps[0][1] else 0.0
    end = gaps[-1][0] if gaps and (gaps[-1][1] is None or gaps[-1][1] >= total - 0.05) else total
    return max(0.0, start - KEEP), min(total, end + KEEP)


def sentences(block: str) -> list[str]:
    """Spoken sentences of a block, tags kept (they mark pauses)."""
    out = []
    for para in block.split("\n\n"):
        para = para.strip()
        for s in re.split(r"(?<=[.?!])(?<![ .][A-Z]\.)\s+(?=(?:\[[^\]]*\]\s*)*[A-Z0-9])", para):  # not after an initial (N. Chandrasekaran)
            if TAG.sub("", s).strip():
                out.append(s.strip())
    return out


def sentence_ends(block: str) -> list[str]:
    """What ends each spoken sentence of a block: 'p' paragraph break, 'q' question, 's' full stop."""
    ends = []
    for para in block.split("\n\n"):
        sents = sentences(para)
        ends += ["q" if x.endswith("?") else "s" for x in sents]
        if sents:
            ends[-1] = "p"
    return ends


def clauses(sentence: str) -> list[str]:
    """Split at commas, dashes and pause tags: the places a speaker may stop."""
    parts = re.split(r"(?<=,)\s+|\s+—\s+|\s*\[[^\]]*\]\s*", sentence)
    return [p.strip() for p in parts if p and TAG.sub("", p).strip()]


def spoken_weight(text: str) -> float:
    words = re.findall(r"[A-Za-z0-9'.]+", TAG.sub("", text))
    # letters, plus a little per word (onsets), plus extra for dotted acronyms (each letter is a syllable)
    return sum(len(w.replace(".", "")) + 1.5 + 2.0 * w.count(".") for w in words) or 1.0


def place_words(text: str, s: float, e: float) -> list[dict]:
    words = [w for w in TAG.sub(" ", text).split() if re.search(r"[A-Za-z0-9]", w)]
    ws = [spoken_weight(w) for w in words]
    tot, t, out = sum(ws), s, []
    for w, x in zip(words, ws):
        d = (e - s) * x / tot
        out.append({"w": w, "start": round(t, 3), "end": round(t + d, 3)})
        t += d
    return out


def time_sentence(sent: str, s: float, e: float, gaps: list[tuple[float, float]]) -> list[dict]:
    cl = clauses(sent)
    ws = [spoken_weight(c) for c in cl]
    inner = [(a, b) for a, b in gaps if a > s + 0.05 and b < e - 0.05 and b - a >= 0.08]
    bounds = [(s, None)]
    tot, acc = sum(ws), 0.0
    for i in range(len(cl) - 1):
        acc += ws[i]
        # expected boundary in speech time, then the nearest pause within 0.6 s of it
        exp = s + (e - s) * acc / tot
        near = [g for g in inner if abs((g[0] + g[1]) / 2 - exp) < 0.6 and g[0] > bounds[-1][0]]
        if near:
            g = min(near, key=lambda g: abs((g[0] + g[1]) / 2 - exp))
            bounds[-1] = (bounds[-1][0], g[0])
            bounds.append((g[1], None))
        else:
            bounds[-1] = (bounds[-1][0], exp)
            bounds.append((exp, None))
    bounds[-1] = (bounds[-1][0], e)
    words = []
    for c, (a, b) in zip(cl, bounds):
        words += place_words(c, a, b)
    return words


def heard_times(sents: list[str], heard: list[dict], shift: float) -> list[list[dict]]:
    """Every script word with the time it was heard; words written another way (numbers) share the time between neighbours."""
    from vo_review import norm_words  # heavy import, only when a transcript is used
    toks, owner, words = [], [], []
    for si, sent in enumerate(sents):
        for w in TAG.sub(" ", sent).split():
            if re.search(r"[A-Za-z0-9]", w):
                for t in norm_words(w):
                    toks.append(t)
                    owner.append(len(words))
                words.append({"s": si, "w": w, "start": None, "end": None})
    ht, hs = [], []
    for h in heard:
        ts = norm_words(h["w"])
        step = (h["end"] - h["start"]) / max(1, len(ts))
        for k, t in enumerate(ts):
            ht.append(t)
            hs.append((h["start"] + k * step - shift, h["start"] + (k + 1) * step - shift))
    for a, b, n in difflib.SequenceMatcher(None, toks, ht, autojunk=False).get_matching_blocks():
        for k in range(n):
            w, (x, y) = words[owner[a + k]], hs[b + k]
            w["start"] = x if w["start"] is None else min(w["start"], x)
            w["end"] = y if w["end"] is None else max(w["end"], y)
    known = [i for i, w in enumerate(words) if w["start"] is not None]
    if len(known) < 0.9 * len(words):
        sys.exit(f"only {len(known)} of {len(words)} words found in the transcript")
    i = 0
    while i < len(words):
        if words[i]["start"] is not None:
            i += 1
            continue
        j = i
        while j < len(words) and words[j]["start"] is None:
            j += 1
        a = words[i - 1]["end"] if i else 0.0
        b = words[j]["start"] if j < len(words) else hs[-1][1]
        tot, t = sum(spoken_weight(w["w"]) for w in words[i:j]), a
        for w in words[i:j]:
            d = max(0.0, b - a) * spoken_weight(w["w"]) / tot
            w["start"], w["end"], t = t, t + d, t + d
        i = j
    return [[w for w in words if w["s"] == k] for k in range(len(sents))]


def anchored_spans(said: list[list[dict]], gaps: list[tuple[float, float]], length: float) -> list[tuple]:
    """Sentence spans: each boundary is the pause nearest to where one sentence was heard to end and the next to begin."""
    lead = gaps[0][1] if gaps and gaps[0][0] <= 0.05 else 0.0
    trail = gaps[-1][0] if gaps and gaps[-1][1] >= length - 0.05 else length
    edges, last = [], lead
    for a, b in zip(said, said[1:]):
        mid = (a[-1]["end"] + b[0]["start"]) / 2
        near = [g for g in gaps if g[0] > last and abs((g[0] + g[1]) / 2 - mid) < 0.6]
        if not near:
            sys.exit(f"no pause near {mid:.2f} s, after: {' '.join(w['w'] for w in a)[-60:]}")
        # a long pause a little further off beats a stop consonant right at the word
        g = min(near, key=lambda g: abs((g[0] + g[1]) / 2 - mid) - 0.8 * (g[1] - g[0]))
        edges.append(g)
        last = g[0]
    starts, ends = [lead, *(g[1] for g in edges)], [*(g[0] for g in edges), trail]
    return [(round(x, 3), round(y, 3), 1.0, 9.9) for x, y in zip(starts, ends)]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("film", type=Path)
    ap.add_argument("--fps", type=int, default=60)
    a = ap.parse_args()
    film = a.film
    out = film / "assets" / "vo"
    md = (film / "script" / "blocks_performance.md").read_text()
    blocks = re.findall(r"^```\n(.*?)\n```$", md, flags=re.S | re.M)
    # Said-as spellings (script/say.json: real → said) exist only in the recording text; map them back so every block
    # sentence matches vo.txt and the captions keep the real spelling (film 2, 2026-11-07: "Elisha" → "Ih-LYE-shuh").
    say_path = film / "script" / "say.json"
    if say_path.exists():
        for real, said in json.loads(say_path.read_text()).items():
            blocks = [b.replace(said, real) for b in blocks]
    vo = (film / "script" / "vo.txt").read_text()
    pauses = json.loads((film / "vo" / "pauses.json").read_text()) if (film / "vo" / "pauses.json").exists() else {}
    breath, after = {**BREATH, **pauses.get("breath", {})}, dict(pauses.get("after", {}))
    if min([*breath.values(), *after.values()]) < 0.2:
        sys.exit("pauses.json: every pause is 0.2 s or more")
    unused = set(after)
    # chapter of each beat, from the `## ` headers of vo.txt (beats compared without tags), in spoken order
    norm = lambda t: re.sub(r"\s+", " ", TAG.sub("", t)).strip()  # noqa: E731
    beats, chap = [], None
    for para in vo.split("\n\n"):
        para = para.strip()
        if para.startswith("## "):  # a header may sit directly on its first paragraph
            head, _, para = para.partition("\n")
            chap = head[3:].strip()
            para = para.strip()
        if para:
            beats.append((norm(para), chap))
    takes = sorted((out / "takes").glob("b*.mp3"))
    if len(takes) != len(blocks):
        sys.exit(f"{len(takes)} takes for {len(blocks)} blocks")

    tmp = out / "tmp"
    tmp.mkdir(exist_ok=True)
    pieces, t0, bi = [], 0.0, 0
    timing = {"fps": a.fps, "blocks": [], "sentences": [], "words": [], "chapters": []}
    prev_chap = None

    def silence(name: str, sec: float) -> None:
        nonlocal t0
        sil = tmp / f"{name}.wav"
        ff(["-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", f"{sec}", sil.as_posix()])
        pieces.append(sil)
        t0 += sec

    for n, (take, block) in enumerate(zip(takes, blocks), 1):
        s, e = speech_span(take)
        wav = tmp / f"b{n:02d}.wav"
        ff(["-ss", f"{s}", "-to", f"{e}", "-i", take.as_posix(), "-ac", "1", "-ar", str(SR), wav.as_posix()])
        length = dur(wav)
        gaps = [(x, y if y is not None else length) for x, y in silences(wav, -35, 0.08)]
        sents = sentences(block)
        lines = [{"te": TAG.sub("", x).strip(), "en": ""} for x in sents]
        heard = take.with_suffix(".words.json")
        said = heard_times(sents, json.loads(heard.read_text()), s) if heard.exists() else None
        long_gaps = [g for g in gaps if g[1] - g[0] >= 0.15]
        spans = anchored_spans(said, long_gaps, length) if said else align(length, long_gaps, lines, 0.35)
        # chapter of each sentence: walk the script's beats in order
        chaps = []
        for sent in sents:
            t = norm(sent)
            while bi < len(beats) and t not in beats[bi][0]:
                bi += 1
            if bi == len(beats):
                sys.exit(f"sentence not found in vo.txt (in order): {t}")
            chaps.append(beats[bi][1])
        # cut the take mid-pause after each sentence: a chapter turn gets CHAPTER_GAP, any other boundary a breath
        ends = sentence_ends(block)
        if len(ends) != len(sents):
            sys.exit(f"block {n}: {len(ends)} sentence ends for {len(sents)} sentences")
        cuts, gap_after = [0.0], []
        for i in range(1, len(sents)):
            chapter_turn = chaps[i] != chaps[i - 1]
            cuts.append(round((spans[i - 1][1] + spans[i][0]) / 2, 3))
            prior = norm(sents[i - 1])
            hits = [k for k in after if prior == k or prior.endswith(" " + k)]
            unused -= set(hits)
            gap_after.append(CHAPTER_GAP if chapter_turn else max((after[k] for k in hits), default=breath[ends[i - 1]]))
        cuts.append(length)
        if n > 1:
            silence(f"gap{n:02d}", CHAPTER_GAP if chaps[0] != prev_chap else BLOCK_GAP)
        block_start = t0
        for k in range(len(cuts) - 1):
            c0, c1 = cuts[k], cuts[k + 1]
            if k:
                silence(f"gap{n:02d}_{k}", gap_after[k - 1])
            seg = tmp / f"b{n:02d}_{k}.wav"
            # atrim cuts on the exact sample; `-ss -to -c copy` rounded each piece's end up to a 2048-sample packet,
            # and the uncounted 0–43 ms a piece drifted film 2's voice 2.3 s behind its picture (vo_sync.py).
            ff(["-i", wav.as_posix(), "-af", f"atrim=start_sample={round(c0 * SR)}:end_sample={round(c1 * SR)}",
                "-c:a", "pcm_s16le", seg.as_posix()])
            pieces.append(seg)
            off = t0 - c0  # global time = take time + off
            for i, (sent, (ss, se, ratio, margin)) in enumerate(zip(sents, spans)):
                if not c0 <= ss < c1:
                    continue
                if chaps[i] != prev_chap:
                    timing["chapters"].append({"title": chaps[i], "start": round(off + ss, 3)})
                    prev_chap = chaps[i]
                if said:
                    # heard times, kept inside the sentence and in order
                    t, words = ss, []
                    for w in said[i]:
                        x = min(max(w["start"], t), se)
                        t = min(max(w["end"], x + 0.02), se)
                        words.append({"w": w["w"], "start": round(x, 3), "end": round(t, 3)})
                    words[0]["start"], words[-1]["end"] = ss, se
                else:
                    words = time_sentence(sent, ss, se, gaps)
                sid = len(timing["sentences"])
                timing["sentences"].append({
                    "id": sid, "block": n, "chapter": chaps[i], "text": norm(sent), "tagged": sent,
                    "start": round(off + ss, 3), "end": round(off + se, 3), "ratio": ratio, "margin": margin})
                for w in words:
                    timing["words"].append({"s": sid, "w": w["w"], "start": round(off + w["start"], 3),
                                            "end": round(off + w["end"], 3)})
            t0 += c1 - c0
        timing["blocks"].append({"block": n, "start": round(block_start, 3), "end": round(t0, 3)})
    if unused:
        sys.exit(f"pauses.json: no sentence ends with {sorted(unused)}")
    lst = tmp / "list.txt"
    lst.write_text("".join(f"file '{p.resolve().as_posix()}'\n" for p in pieces))
    ff(["-f", "concat", "-safe", "0", "-i", lst.as_posix(), "-c:a", "pcm_s16le", (out / "vo_full.wav").as_posix()])
    total = dur(out / "vo_full.wav")
    if abs(total - t0) > 0.002:  # the picture is timed on t0; the voice must be exactly that long
        sys.exit(f"vo_full.wav is {total:.3f} s but the timing adds up to {t0:.3f} s")
    timing["duration"] = round(total, 3)
    timing["durationInFrames"] = round(total * a.fps)
    for key in ("blocks", "sentences", "words", "chapters"):
        for x in timing[key]:
            for k in ("start", "end"):
                if k in x:
                    x[k + "Frame"] = round(x[k] * a.fps)
    (out / "timing.json").write_text(json.dumps(timing, indent=1, ensure_ascii=False))

    def srt(t: float) -> str:
        ms = round(t * 1000)
        return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    cues = [f"{i}\n{srt(x['start'])} --> {srt(x['end'] + 0.2)}\n{x['text']}\n"
            for i, x in enumerate(timing["sentences"], 1)]
    (out / "captions.en.srt").write_text("\n".join(cues))
    weak = [x for x in timing["sentences"] if x["margin"] < 0.05 or not 0.6 < x["ratio"] < 1.6]
    rep = [f"# VO timing: {film.name}", "", f"{total:.1f} s · {len(timing['sentences'])} sentences · "
           f"{len(timing['words'])} words · {len(timing['chapters'])} chapters", "",
           "## Sentences to check (low margin or odd length)"]
    rep += [f"- {x['start']:.2f}s b{x['block']:02d} ratio {x['ratio']} margin {x['margin']}: {x['text'][:70]}"
            for x in weak] or ["- none"]
    (out / "timing.md").write_text("\n".join(rep) + "\n")
    print("\n".join(rep[:3]))
    print(f"{len(weak)} sentences to check")


if __name__ == "__main__":
    main()
