"""Read or update this channel's own page through the YouTube Data API: description, keywords, banner, video visibility.

  python3 scripts/yt_channel.py show
  python3 scripts/yt_channel.py apply                 dry run: prints what would change
  python3 scripts/yt_channel.py apply --yes           sets description and keywords from config/channel.json and the banner
  python3 scripts/yt_channel.py privacy unlisted ID [ID ...] --yes

The API ignores a new channel name and has no call for the handle or profile picture (developers.google.com, read
23 DEC 2026): the owner changes those three in the YouTube app. `apply` therefore refuses to run while the live name
differs from config/brand.yaml, so the page never carries half of each brand. Uses 50 quota units a write.
"""
import argparse
import json
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from yt_api import api, token  # noqa: E402


def channel(tok: str) -> dict:
    return api("GET", "/youtube/v3/channels?part=snippet,brandingSettings,statistics&mine=true", tok)["items"][0]


def show(tok: str) -> None:
    c = channel(tok)
    s, st = c["snippet"], c["statistics"]
    print(f"{s['title']} {s.get('customUrl', '')} · {st['subscriberCount']} subscribers · {st['viewCount']} views")
    print(c["brandingSettings"]["channel"].get("description", ""), "\nkeywords:", c["brandingSettings"]["channel"].get("keywords", "none"))
    up = "UU" + c["id"][2:]
    items = api("GET", f"/youtube/v3/playlistItems?part=contentDetails&playlistId={up}&maxResults=50", tok)["items"]
    ids = ",".join(i["contentDetails"]["videoId"] for i in items)
    for v in api("GET", f"/youtube/v3/videos?part=snippet,status,statistics&id={ids}", tok)["items"] if ids else []:
        print(v["id"], v["status"]["privacyStatus"], v["statistics"].get("viewCount", "0"), v["snippet"]["title"])


def apply(tok: str, yes: bool) -> None:
    want = json.loads((ROOT / "config/channel.json").read_text())
    brand = yaml.safe_load((ROOT / "config/brand.yaml").read_text())
    c = channel(tok)
    live = c["snippet"]["title"]
    print(f"live name: {live}\nnew description ({len(want['description'])} characters):\n{want['description']}\n"
          f"keywords: {want['keywords']}\nbanner: {brand['logo']['banner']}")
    if live != brand["channel_name"]:
        sys.exit(f"the live name is not yet '{brand['channel_name']}': the owner renames it first")
    if not yes:
        sys.exit("dry run; add --yes to change the live page")
    api("POST", "/upload/youtube/v3/channelBanners/insert?uploadType=media", tok,
        raw=(ROOT / brand["logo"]["banner"]).read_bytes(), ctype="image/jpeg")
    ch = {**c["brandingSettings"]["channel"], **want}
    ch.pop("title", None)
    api("PUT", "/youtube/v3/channels?part=brandingSettings", tok, {"id": c["id"], "brandingSettings": {"channel": ch}})
    print("applied; read back:")
    show(tok)


def privacy(tok: str, status: str, ids: list[str], yes: bool) -> None:
    for v in api("GET", f"/youtube/v3/videos?part=snippet,status&id={','.join(ids)}", tok)["items"]:
        print(f"{v['id']} {v['status']['privacyStatus']} -> {status}: {v['snippet']['title']}")
        if yes:
            keep = ("embeddable", "license", "publicStatsViewable", "selfDeclaredMadeForKids", "containsSyntheticMedia")
            body = {"id": v["id"], "status": {"privacyStatus": status, **{k: v["status"][k] for k in keep if k in v["status"]}}}
            print("  now", api("PUT", "/youtube/v3/videos?part=status", tok, body)["status"]["privacyStatus"])
    if not yes:
        print("dry run; add --yes")


ap = argparse.ArgumentParser()
sub = ap.add_subparsers(dest="cmd", required=True)
sub.add_parser("show")
sub.add_parser("apply").add_argument("--yes", action="store_true")
p = sub.add_parser("privacy")
p.add_argument("status", choices=["public", "unlisted", "private"])
p.add_argument("ids", nargs="+")
p.add_argument("--yes", action="store_true")
a = ap.parse_args()
T = token()[0]
if a.cmd == "show":
    show(T)
elif a.cmd == "apply":
    apply(T, a.yes)
else:
    privacy(T, a.status, a.ids, a.yes)
