"""Build all channel art from code (PLAYBOOK §6.2): logo, profile picture, favicon, watermark, banner.

The mark is "the pulled line": a bill with a torn foot, and one line drawn out past its edge and marked. It is the
channel's whole method in one shape: take one line out of the bill and look at it.
YouTube sizes (Help 10456525, read 23 DEC 2026): profile picture shows at 98x98 px in a circle; banner 2560x1440, 6 MB or
less, safe area 1235x338 at 2048x1152, which is 1544x423 centred at 2560x1440; watermark square, 150 px or more, under 1 MB.

Run: python3 brand/build_art.py   (needs pyyaml and the pre-installed Playwright)
"""
from __future__ import annotations

import subprocess
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
B = yaml.safe_load((ROOT / "config/brand.yaml").read_text())
C = B["colors"]
OUT = ROOT / "assets/brand"
TMP = ROOT / "out/brand"


def bill_path(x: float, y: float, w: float, h: float, teeth: int, depth: float) -> str:
    """A bill outline: square top, torn zigzag foot."""
    step = w / teeth
    foot = "".join(f"L{x + w - step * (i + .5):.1f},{y + h + depth:.1f} L{x + w - step * (i + 1):.1f},{y + h:.1f} "
                   for i in range(teeth))
    return f"M{x},{y} L{x + w},{y} L{x + w},{y + h} {foot}Z"


def mark(simple: bool = False) -> str:
    """The mark on a 1000x1000 field, inside the circle YouTube crops to."""
    x, w, y, h = 285, 380, 200, 540
    bars = []
    rows = [(300, 200), (390, 150), (600, 175)] if not simple else [(300, 250), (610, 250)]
    t = 34 if not simple else 52
    for by, bw in rows:
        bars.append(f'<rect x="{x + 50}" y="{by}" width="{bw}" height="{t}" rx="6" fill="{C["ink"]}"/>')
        if not simple:
            bars.append(f'<rect x="{x + w - 92}" y="{by}" width="42" height="{t}" rx="6" fill="{C["ink"]}"/>')
    ly, lh = (470, 96) if not simple else (430, 124)
    pulled = (f'<rect x="{x + 118}" y="{ly + 12}" width="{w + 40}" height="{lh}" rx="10" fill="#000" opacity=".22"/>'
              f'<rect x="{x + 110}" y="{ly}" width="{w + 40}" height="{lh}" rx="10" fill="{C["marker"]}"/>'
              f'<rect x="{x + 145}" y="{ly + lh / 2 - t / 2}" width="190" height="{t}" rx="6" fill="{C["ink"]}"/>'
              f'<rect x="{x + w + 40}" y="{ly + lh / 2 - t / 2}" width="72" height="{t}" rx="6" fill="{C["ink"]}"/>')
    slot = f'<rect x="{x}" y="{ly}" width="112" height="{lh}" fill="{C["paper_edge"]}"/>'
    paper = bill_path(x, y, w, h, 6, 40)
    return (f'<path d="{paper}" transform="translate(10 16)" fill="#000" opacity=".22"/>'
            f'<path d="{paper}" fill="{C["paper"]}"/>{slot}{"".join(bars)}{pulled}')


def svg(body: str, bg: str | None = None, zoom: float = 1.0) -> str:
    if zoom != 1.0:  # about the mark's own visual centre, moved to the field's centre
        body = f'<g transform="translate(500 500) scale({zoom}) translate(-530 -485)">{body}</g>'
    ground = f'<rect width="1000" height="1000" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">{ground}{body}</svg>'


def page(inner: str, w: int, h: int, css: str = "") -> str:
    fonts = "".join(
        f"@font-face{{font-family:'{fam}';src:url('{(ROOT / 'public/fonts' / f).as_uri()}');font-weight:{wt};{ex}}}"
        for fam, f, wt, ex in [("Archivo", "Archivo-Variable.woff2", "100 900", "font-stretch:62% 125%;"),
                               ("Inter", "Inter-600.woff2", "600", ""),
                               ("JetBrains Mono", "JetBrainsMono-500.woff2", "500", ""),
                               ("JetBrains Mono", "JetBrainsMono-700.woff2", "700", "")])
    return (f"<!doctype html><meta charset=utf-8><style>{fonts}*{{margin:0;box-sizing:border-box}}"
            f"body{{width:{w}px;height:{h}px;overflow:hidden}}{css}</style>{inner}")


def shoot(name: str, html: str, w: int, h: int, out: str) -> None:
    f = TMP / f"{name}.html"
    f.write_text(html)
    subprocess.run(["node", str(ROOT / "scripts/shoot.mjs"), str(f), str(OUT / out), str(w), str(h)], check=True)


# Banner: one long bill lies across the table. Its printed lines are kinds of charge the channel covers, with no
# amounts, because an amount without a source is not allowed anywhere on this channel (PLAYBOOK §9).
LINES = ["HOA FEE", "SERVICE CHARGE", "DEDUCTIBLE", "PROCESSING FEE", "RESORT FEE", "SPECIAL ASSESSMENT", "ESCROW",
         "CONVENIENCE FEE", "ADMIN CHARGE", "INSURANCE", "LATE FEE", "DEALER FEE"]


def banner() -> str:
    def col(items: list[str], hot: int) -> str:
        rows = "".join(f'<div class="row{" hot" if i == hot else ""}"><span>{t}</span><i></i><b>?</b></div>'
                       for i, t in enumerate(items))
        return f'<div class="bill"><div class="head">ITEM<em>WHO GETS IT</em></div>{rows}</div>'

    css = f"""
body{{background:radial-gradient(ellipse 60% 75% at 50% 48%,{C['ledger']} 0%,#0a4a37 55%,{C['bg']} 100%);position:relative;font-family:Inter}}
.bill{{position:absolute;width:600px;background:{C['paper']};color:{C['ink']};font:700 31px 'JetBrains Mono';padding:46px 44px 70px;
 box-shadow:0 40px 90px rgba(0,0,0,.45);clip-path:polygon(0 0,100% 0,100% calc(100% - 22px),{','.join(f'{100 - (i + .5) * 6.25:.3f}% 100%,{100 - (i + 1) * 6.25:.3f}% calc(100% - 22px)' for i in range(16))})}}
.head{{display:flex;justify-content:space-between;border-bottom:4px solid {C['ink']};padding-bottom:16px;margin-bottom:14px;font-size:24px;letter-spacing:.06em}}
.head em{{font-style:normal}}
.row{{display:flex;align-items:baseline;padding:17px 12px;white-space:nowrap}}
.row i{{flex:1;border-bottom:4px dotted {C['rule']};margin:0 14px}}
.row.hot{{background:{C['marker']};transform:translateX(var(--pull));box-shadow:0 12px 26px rgba(0,0,0,.28)}}
.wrapl,.wrapr{{position:absolute;filter:drop-shadow(0 30px 40px rgba(0,0,0,.4))}}
.wrapl{{left:-190px;top:250px;transform:rotate(-5deg);--pull:0px}}.wrapr{{left:2140px;top:300px;transform:rotate(5deg);--pull:0px}}
.safe{{position:absolute;left:508px;top:508px;width:1544px;height:424px;display:flex;align-items:center;justify-content:center;gap:44px;color:#fff}}
.safe svg{{width:290px;height:290px;flex:none}}
h1{{font:900 104px/1 Archivo;font-stretch:112%;letter-spacing:-.015em;white-space:nowrap}}
p{{margin-top:26px;font:600 46px Inter;color:#fff}}p span{{background:{C['marker']};color:{C['ink']};padding:6px 18px 8px;border-radius:6px}}
"""
    logo = svg(mark()).replace('viewBox="0 0 1000 1000"', 'viewBox="230 170 620 640"')
    return page(f'<div class="wrapl">{col(LINES[:6] + LINES[6:9], 3)}</div><div class="wrapr">{col(LINES[5:12], 2)}</div>'
                f'<div class="safe">{logo}<div><h1>The Itemized Bill</h1><p><span>{B["tagline"]}</span></p></div></div>',
                2560, 1440, css)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    TMP.mkdir(parents=True, exist_ok=True)
    full = svg(mark(simple=True), C["ledger"], 1.2)
    (OUT / "logo.svg").write_text(svg(mark()) + "\n")
    (OUT / "avatar.svg").write_text(full + "\n")
    (OUT / "favicon.svg").write_text(svg(mark(simple=True), C["ledger"], 1.2) + "\n")
    fit = "svg{width:100vw;height:100vh;display:block}"
    shoot("avatar", page(full, 800, 800, fit), 800, 800, "avatar_800.png")
    shoot("favicon", page(svg(mark(simple=True), C["ledger"], 1.2), 64, 64, fit), 64, 64, "favicon_64.png")
    shoot("watermark", page(full, 300, 300, fit), 300, 300, "watermark_300.png")
    shoot("banner", banner(), 2560, 1440, "banner_2560x1440.jpg")


if __name__ == "__main__":
    main()
