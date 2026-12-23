#!/usr/bin/env bash
# Queue a job for the studio bridge: the Termux worker (v2) on the owner's phone (PLAYBOOK §11.1). The worker polls
# Drive Studio-Queue/pending/ every 60 s, runs the job over the phone's network, uploads Studio-Queue/logs/<job>.log,
# moves the job to done/ or failed/ and sends a phone notification. Every check below mirrors the worker's own
# allowlist, so a job that passes here is not rejected there.
#
#   scripts/studio_job.sh fetch_media      <slug> URL [URL ...]                  whole videos -> <film>/footage/
#   scripts/studio_job.sh fetch_transcript <slug> URL [URL ...]                  English .srt only -> <film>/transcripts/
#   scripts/studio_job.sh fetch_clip       <slug> NAME URL HH:MM:SS-HH:MM:SS ... spans only, <=1080p -> <film>/clips/
#   scripts/studio_job.sh upload_vo        <slug>                                the phone's ElevenLabs MP3s -> <film>/vo/
#   scripts/studio_job.sh gh_workflow      <slug> WORKFLOW.yml [REF] [key=value ...]   dispatch + watch a workflow
#   scripts/studio_job.sh ping
#   add --print to any queue command to print the JSON (for the Google Drive connector) instead of uploading it
#
# Use it whenever the cloud is blocked or rate-limited (YouTube 429/bot checks, the proxy refusing the Actions API):
# the phone's network and its own gh login do the work. Never for anything outside this channel.
# Uploads with scripts/upload_gdrive.sh (GDRIVE_RCLONE_TOKEN with access to Studio-Queue/); else --print and the
# Google Drive connector. Status: Studio-Queue/running|done|failed/<job>.json (worker v3 claims a job into running/) and logs/<job>.log (the Drive connector reads them).
set -euo pipefail
source "$(cd "$(dirname "$0")/.." && pwd)/config/studio.env"
PENDING_ID=15qwYCCI9-9CNI10wuUjstH13jgi_VvvA   # Studio-Queue/pending
ROOT=$(cd "$(dirname "$0")/.." && pwd)
usage() { sed -n 6,17p "$0"; exit 2; }
PRINT=0; ARGS=()
for a in "$@"; do [[ $a == --print ]] && PRINT=1 || ARGS+=("$a"); done
set -- "${ARGS[@]+"${ARGS[@]}"}"
action=${1:-}; shift || true
[[ -n $action ]] || usage

slug=""
[[ $action == ping ]] || { slug=${1:-}; shift || true; [[ $slug =~ ^[a-z0-9-]+$ ]] || { echo "bad slug '$slug' (a-z 0-9 -)" >&2; exit 2; }; }

json=$(python3 - "$action" "$REPO" "$slug" "$@" <<'PY'
import json, re, sys
action, repo, slug, *rest = sys.argv[1:]
def url(u):
    if not re.match(r"^https://[^\s;|&$`]+$", u): sys.exit(f"bad URL (https only, no spaces or shell characters): {u}")
    return u
j = {"action": action, "repo": repo, "slug": slug}
if action == "ping":
    j = {"action": "ping"}
elif action in ("fetch_media", "fetch_transcript"):
    if not rest: sys.exit("give at least one URL")
    j["urls"] = [url(u) for u in rest]
elif action == "fetch_clip":
    if len(rest) < 3: sys.exit("fetch_clip <slug> NAME URL HH:MM:SS-HH:MM:SS ...")
    name, u, *secs = rest
    if not re.match(r"^[A-Za-z0-9._-]+$", name): sys.exit(f"bad clip name: {name}")
    for s in secs:
        if not re.match(r"^[0-9:]+-[0-9:]+$", s): sys.exit(f"bad section (HH:MM:SS-HH:MM:SS): {s}")
    j.update(url=url(u), name=name, sections=secs)
elif action == "upload_vo":
    if rest: sys.exit("upload_vo takes only the slug")
elif action == "gh_workflow":
    if not rest: sys.exit("gh_workflow <slug> WORKFLOW.yml [REF] [key=value ...]")
    wf, *more = rest
    if not re.match(r"^[A-Za-z0-9._-]+\.(yml|yaml)$", wf): sys.exit(f"bad workflow file name: {wf}")
    ref = "main"
    if more and "=" not in more[0]: ref, *more = more
    if not re.match(r"^[A-Za-z0-9._/-]+$", ref): sys.exit(f"bad ref: {ref}")
    inputs = {}
    for kv in more:
        k, _, v = kv.partition("=")
        if not re.match(r"^[A-Za-z0-9_-]+$", k) or "\n" in v: sys.exit(f"bad input: {kv}")
        inputs[k] = v
    j.update(workflow=wf, ref=ref, inputs=inputs, watch=True)
else:
    sys.exit(f"unknown action '{action}' (Claude queues: ping fetch_media fetch_transcript fetch_clip upload_vo gh_workflow)")
print(json.dumps(j, indent=2))
PY
)
stamp=$(TZ=Asia/Kolkata date +%Y%m%d_%H%M)
name="${stamp}_${slug:-studio}_${action}.json"
if (( PRINT )); then
  echo "# Save in Drive Studio-Queue/pending/ (folder id $PENDING_ID) as: $name"
  echo "$json"; exit 0
fi
tmp=$(mktemp -d); printf '%s\n' "$json" > "$tmp/$name"
if GDRIVE_FOLDER_ID=$PENDING_ID "$ROOT/scripts/upload_gdrive.sh" "$tmp/$name" >/dev/null; then
  echo "queued: Studio-Queue/pending/$name (worker v3: quick lane every 20 s, heavy lane one download at a time; status in Studio-Queue/running|done|failed, logs/)"
else
  echo "upload failed: save this in Drive Studio-Queue/pending/ (folder id $PENDING_ID) as $name" >&2
  echo "$json"; rm -rf "$tmp"; exit 3
fi
rm -rf "$tmp"
