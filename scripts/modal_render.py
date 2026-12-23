"""Render a film on Modal (PLAYBOOK §10.5): the picture in shards on many machines, joined there, brought back here.

Started by .github/workflows/modal-render.yml, which only launches it and collects the film: no frame is rendered on GitHub.
The code and public/ go up with the call, so Modal holds no Drive or YouTube key. Shards stay in a Modal volume, so a
second run of the same --name renders only what is missing.

Needs MODAL_TOKEN_ID and MODAL_TOKEN_SECRET in the environment, and `pip install "modal[proxy]==1.7.1"`.
Usage: python3 scripts/modal_render.py COMP --name hoa-fees_720p_v1 --audio MIX.wav --out FILE.mp4
         [--scale 2/3] [--crf 18] [--machines 20] [--seconds 5] [--test]
--test renders only the first shard and prints what the whole film would cost at that speed.
"""
import argparse
import os
import re
import subprocess
import sys
import time
from pathlib import Path

import modal

ROOT = Path(__file__).resolve().parent.parent
CORES, GIB = 4, 8
CORE_SEC, GIB_SEC = 0.0000131, 0.00000667  # US$, modal.com/pricing, read 23 DEC 2026 (the higher memory price listed)
NODE = "22.11.0"
LIBS = ["curl", "xz-utils", "ca-certificates", "ffmpeg", "libnss3", "libdbus-1-3", "libatk1.0-0", "libasound2", "libxrandr2", "libxkbcommon0",
        "libxfixes3", "libxcomposite1", "libxdamage1", "libgbm1", "libcups2", "libcairo2", "libpango-1.0-0", "libatk-bridge2.0-0"]

app = modal.App("film-render")
volume = modal.Volume.from_name("film-render", create_if_missing=True)
image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install(*LIBS)
    .run_commands(f"curl -fsSL https://nodejs.org/dist/v{NODE}/node-v{NODE}-linux-x64.tar.xz | tar -xJ -C /usr/local --strip-components=1")
)
if modal.is_local():
    image = image.add_local_file(ROOT / "package.json", "/app/package.json", copy=True).add_local_file(ROOT / "package-lock.json", "/app/package-lock.json", copy=True)
    image = image.run_commands("cd /app && npm ci --no-audit --no-fund && npx remotion browser ensure")
    for d in ("src", "lib", "config", "public"):
        image = image.add_local_dir(ROOT / d, f"/app/{d}")
    image = image.add_local_dir(ROOT / "films", "/app/films", ignore=["**/assets/**", "**/*.mp3", "**/*.wav", "**/*.mp4"])
    image = image.add_local_file(ROOT / "tsconfig.json", "/app/tsconfig.json").add_local_file(ROOT / "scripts/render_shards.mjs", "/app/scripts/render_shards.mjs")


def shards_cmd(comp: str, out: str, o: dict) -> list[str]:
    return ["node", "scripts/render_shards.mjs", ".", comp, out, "--seconds", str(o["seconds"]), "--scale", o["scale"], "--crf", str(o["crf"]), "--concurrency", str(CORES)]


@app.function(image=image, cpu=CORES, memory=GIB * 1024, timeout=3 * 3600, retries=2, volumes={"/shards": volume})
def render(comp: str, name: str, starts: list[int], o: dict) -> float:
    """Render these shards; each one is saved as soon as it is done, so a restart loses at most one."""
    import shutil

    t0, keep = time.time(), Path("/shards") / name
    keep.mkdir(parents=True, exist_ok=True)
    todo = [s for s in starts if not (keep / f"shard_{s:06d}.mp4").exists()]
    if not todo:
        return 0.0
    out = Path("/tmp/out")
    out.mkdir(exist_ok=True)
    # the first start is given twice: a list needs a comma, even with one shard
    p = subprocess.Popen([*shards_cmd(comp, str(out), o), "--frames", ",".join(map(str, todo + todo[:1])), "--render-only"], cwd="/app")

    def save() -> None:
        new = [f for f in out.glob("shard_*.mp4") if not (keep / f.name).exists()]
        for f in new:
            shutil.copy(f, keep / f"tmp_{f.name}")
            (keep / f"tmp_{f.name}").rename(keep / f.name)
        if new:
            volume.commit()

    while p.poll() is None:
        time.sleep(10)
        save()
    save()
    if p.returncode:
        raise RuntimeError(f"shards {todo}: the renderer stopped with {p.returncode}")
    return time.time() - t0


@app.function(image=image, cpu=CORES, memory=GIB * 1024, timeout=3600, volumes={"/shards": volume})
def join(comp: str, name: str, sound: bytes, o: dict) -> str:
    volume.reload()
    Path("/tmp/mix.wav").write_bytes(sound)
    out = Path("/shards") / name
    subprocess.run([*shards_cmd(comp, str(out), o), "--join-only", "--audio", "/tmp/mix.wav", "--out", "/tmp/film.mp4"], cwd="/app", check=True)
    subprocess.run(["cp", "/tmp/film.mp4", str(out / "film.mp4")], check=True)
    volume.commit()
    return f"{name}/film.mp4"


@app.function(image=image, cpu=CORES, memory=GIB * 1024, timeout=900)
def length(comp: str) -> tuple[int, int]:
    r = subprocess.run(["node", "--input-type=module", "-e", f"""
import {{bundle}} from '@remotion/bundler';
import {{selectComposition}} from '@remotion/renderer';
const serveUrl = await bundle({{entryPoint: '/app/src/index.ts', publicDir: '/app/public'}});
const c = await selectComposition({{serveUrl, id: '{comp}', chromiumOptions: {{gl: 'swangle'}}}});
console.log('LENGTH', c.durationInFrames, c.fps);
process.exit(0);
"""], cwd="/app", capture_output=True, text=True, check=True)
    m = re.search(r"LENGTH (\d+) (\d+)", r.stdout)
    if not m:
        raise RuntimeError(f"cannot read the length of {comp}")
    return int(m[1]), int(m[2])


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("comp")
    ap.add_argument("--name", required=True, help="a new name for every new version: finished shards are kept by name")
    ap.add_argument("--audio", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--scale", default="2/3")
    ap.add_argument("--crf", type=int, default=18)
    ap.add_argument("--seconds", type=int, default=5)
    ap.add_argument("--machines", type=int, default=20)
    ap.add_argument("--test", action="store_true")
    a = ap.parse_args()
    if not re.fullmatch(r"[\w.-]+", a.name):
        sys.exit("--name: letters, digits, dot, dash and underscore only")
    missing = [k for k in ("MODAL_TOKEN_ID", "MODAL_TOKEN_SECRET") if not os.environ.get(k)]
    if missing:
        sys.exit(f"{' and '.join(missing)} not set in the environment")
    sound = Path(a.audio).read_bytes()
    o = {"seconds": a.seconds, "scale": a.scale, "crf": a.crf}
    price = CORES * CORE_SEC + GIB * GIB_SEC
    with modal.enable_output(), app.run():
        total, fps = length.remote(a.comp)
        starts = list(range(0, total, a.seconds * fps))
        n = 1 if a.test else min(a.machines, len(starts))
        blocks = [starts[:1]] if a.test else [starts[k::n] for k in range(n)]  # dealt round, so heavy scenes are shared out
        print(f"{a.comp}: {total} frames, {len(starts)} shards, {n} machines, scale {a.scale}", flush=True)
        used = 0.0
        for s in render.map([a.comp] * n, [a.name] * n, blocks, [o] * n, order_outputs=False):
            used += s
            print(f"a machine finished after {s / 60:.1f} min", flush=True)
        if a.test:
            print(f"one shard took {used:.0f} s with start-up: at most ${used * price * len(starts):.2f} for the whole film")
            return
        path = join.remote(a.comp, a.name, sound, o)
        print(f"machine time {used / 3600:.2f} h, about ${used * price:.2f}")
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    tmp = Path(a.out).with_suffix(".part")
    with tmp.open("wb") as f:
        for chunk in volume.read_file(path):
            f.write(chunk)
    tmp.rename(a.out)
    print("wrote", a.out)


if __name__ == "__main__":
    main()
