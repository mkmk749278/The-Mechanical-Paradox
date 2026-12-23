#!/usr/bin/env python3
"""Fact and fairness gate (PLAYBOOK §9). Run before every render and again on release day.

films/<slug>/claims.csv has one row per factual claim in the narration, on screen, in the title, thumbnail or description:

  id,claim,place,as_of,on_screen,timecode,status,source_url,source_quote,note

place   where it is true: US, Arizona, England, "US, one association" ... A money rule is rarely true everywhere.
as_of   YYYY (annual figures only), YYYY-MM or YYYY-MM-DD: the date the figure or rule describes, not the day we read it.
status  confirmed    a primary record, or two independent reputable reports
        ruling       a court or regulator decided it (the only support for "illegal", "fraud", "unlawful" ...)
        allegation   a complaint, lawsuit or person says so; the voice says whose allegation it is; note = their reply
        disputed     sources disagree; note = the other figure
        unverified | wrong

Fails on: unverified or wrong rows; a missing source, quote, place or date; an allegation or dispute without a note.
With --vo FILE it also fails on verdict words in the narration that no `ruling` row carries.

  python3 scripts/claims_check.py films/<slug>/claims.csv --vo films/<slug>/script/vo.txt
"""
import argparse
import csv
import re
import sys
from pathlib import Path

STATUSES = ("confirmed", "ruling", "allegation", "disputed", "unverified", "wrong")
FIELDS = ["id", "claim", "place", "as_of", "on_screen", "timecode", "status", "source_url", "source_quote", "note"]
VERDICT = re.compile(r"\b(illegal(?:ly)?|unlawful(?:ly)?|legal(?:ly)?|fraud(?:ulent)?|scam(?:s|med|mers?)?|steal(?:s|ing)?|stole"
                     r"|stolen|theft|crime|criminal|guilty|extort\w*|racket\w*|predatory|deceptive|cheat(?:s|ed|ing)?)\b", re.I)


def check(rows: list[dict[str, str]], vo: str = "") -> list[str]:
    bad = []
    for r in rows:
        r = {k: (r.get(k) or "").strip() for k in FIELDS}
        rid, st = r["id"] or "?", r["status"].lower()
        if st not in STATUSES:
            bad.append(f"{rid}: unknown status {r['status']!r}")
            continue
        if st in ("unverified", "wrong"):
            bad.append(f"{rid}: {st}: {r['claim'][:80]}  -> fix the script or find a source")
            continue
        if not r["source_url"].startswith("http") or not r["source_quote"]:
            bad.append(f"{rid}: {st} without source URL and quote")
        if not r["place"]:
            bad.append(f"{rid}: no place (where is this true?)")
        if not re.fullmatch(r"\d{4}(-\d{2}(-\d{2})?)?", r["as_of"]):
            bad.append(f"{rid}: as_of must be YYYY, YYYY-MM or YYYY-MM-DD, got {r['as_of']!r}")
        if st in ("allegation", "disputed") and not r["note"]:
            bad.append(f"{rid}: {st} without a note (" + ("the other side's reply" if st == "allegation" else "the other figure") + ")")
    ruled = " ".join((r.get("claim") or "").lower() for r in rows if (r.get("status") or "").strip().lower() == "ruling")
    for m in VERDICT.finditer(vo):
        if not re.search(rf"\b{re.escape(m.group(1).lower())}\b", ruled):
            bad.append(f"verdict word '{m.group(1)}' in \"...{vo[max(0, m.start() - 40):m.end() + 30].strip()}...\" has no ruling row")
    return bad


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("csv")
    ap.add_argument("--vo", help="the narration, checked for verdict words")
    a = ap.parse_args()
    with Path(a.csv).open(newline="") as f:
        reader = csv.DictReader(f)
        missing = [c for c in FIELDS if c not in (reader.fieldnames or [])]
        if missing:
            sys.exit(f"{a.csv}: missing columns {missing}")
        rows = list(reader)
    if not rows:
        sys.exit(f"{a.csv}: no claims yet")
    bad = check(rows, Path(a.vo).read_text() if a.vo else "")
    count = {s: sum((r["status"] or "").strip().lower() == s for r in rows) for s in STATUSES}
    print(f"{len(rows)} claims: " + ", ".join(f"{k} {v}" for k, v in count.items() if v))
    if bad:
        sys.exit("\n".join(bad))
    print("fact and fairness gate passed" + ("" if a.vo else " (narration not checked: add --vo)"))


if __name__ == "__main__":
    main()
