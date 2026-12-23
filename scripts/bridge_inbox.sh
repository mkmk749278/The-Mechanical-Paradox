#!/usr/bin/env bash
# Gemini's messages waiting for a Claude session (PLAYBOOK §11.1). Every message from Gemini arrives as a comment
# `@claude [GEMINI-RESULT] <repo> <slug> <task>` posted by the studio bridge on the PR (or the [STUDIO-BRIDGE] issue)
# named in the request. The session that sent the handoff is woken by it; when that session has ended, the next
# session finds it here at its start and picks up the conversation.
#
#   scripts/bridge_inbox.sh [DAYS]            unanswered Gemini messages of the last DAYS days (default 7)
#   scripts/bridge_inbox.sh ack N "one line"  mark the message on issue/PR N handled: posts "[CLAUDE-ACK] one line"
set -euo pipefail
source "$(cd "$(dirname "$0")/.." && pwd)/config/studio.env"
if [[ ${1:-} == ack ]]; then
  n=${2:?issue or PR number}; [[ $n =~ ^[0-9]+$ ]] || { echo "bad number: $n" >&2; exit 2; }
  msg=${3:?one line saying what was done}
  gh api "repos/$OWNER/$REPO/issues/$n/comments" -f body="[CLAUDE-ACK] $msg" --jq .html_url
  exit 0
fi
days=${1:-7}
since=$(date -u -d "-$days days" +%Y-%m-%dT%H:%M:%SZ)
page=1; : > "${TMPDIR:-/tmp}/bridge_inbox.$$"
while :; do
  out=$(gh api "repos/$OWNER/$REPO/issues/comments?since=$since&sort=created&direction=asc&per_page=100&page=$page" \
        --jq '.[] | [.issue_url, .created_at, (.body|split("\n")[0]), .html_url, ((.body|capture("\\*\\*Verdict:\\*\\* (?<v>[^\n]*)").v) // "")] | @tsv')
  [[ -n $out ]] || break
  printf '%s\n' "$out" >> "${TMPDIR:-/tmp}/bridge_inbox.$$"
  (( $(printf '%s\n' "$out" | wc -l) < 100 )) && break
  page=$((page + 1))
done
python3 - "${TMPDIR:-/tmp}/bridge_inbox.$$" <<'PY'
import datetime as dt, sys
last = {}  # issue -> (kind, row)
for line in open(sys.argv[1], encoding="utf-8"):
    parts = line.rstrip("\n").split("\t")
    if len(parts) < 5:
        continue
    issue, when, first, url, verdict = parts
    if first.startswith("@claude [GEMINI-RESULT]"):
        last[issue] = ("gemini", when, first, url, verdict)
    elif first.startswith("[CLAUDE-ACK]") and issue in last:
        last[issue] = ("ack",)
waiting = [v for v in last.values() if v[0] == "gemini"]
if not waiting:
    print("no Gemini message waiting")
for _, when, first, url, verdict in waiting:
    t = (dt.datetime.fromisoformat(when.replace("Z", "+00:00")) + dt.timedelta(hours=5, minutes=30)).strftime("%d %b %I:%M %p")
    print(f"{t} IST  {first.replace('@claude [GEMINI-RESULT] ', '')}"
          f"  verdict: {verdict or '?'}  {url}")
PY
rm -f "${TMPDIR:-/tmp}/bridge_inbox.$$"
