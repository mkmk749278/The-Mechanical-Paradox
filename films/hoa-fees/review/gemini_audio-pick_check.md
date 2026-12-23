# Gemini audio-pick, checked (23 DEC 2026): APPROVED, one take, nothing to record again

| Gemini said | Our check | Result |
|---|---|---|
| No wrong, missing or extra words | `vo_review.py` (medium.en): 99.2% as written; every flag is a number written as digits ("$1,250") or "Realtor.com" | CONFIRMED |
| -24.8 LUFS, true peak -1.2 dBFS | Same figures | CONFIRMED |
| Volume falls about 3.2 dB by the end | 3.1 LU between the first and the last 30 seconds; levelled to within 0.5 LU before the join | CONFIRMED, fixed |
| Pauses are flat at about 0.37 s; add 21 | Pause length matches; all 21 are in `vo/pauses.json` | CONFIRMED, used |
| No other pause needed | Overruled: a small breath after every sentence (0.2 s, 0.35 s after a question, 0.45 s at a paragraph), and 1.0 to 1.2 s on the three biggest reveals so the picture can land. 183 words a minute becomes 168; the target is 145 to 165 | OUR DECISION |

**Voice as used:** 7:22, 131 sentences. A second model (base.en) on the finished join: 95% of words within 0.25 s of `timing.json`, no drift.
**Found on the way:** the length-based aligner put seven pauses inside sentences near the end, because "Okay. So" is spoken with no pause.
`vo_timing.py` now anchors on the heard words; the script reads "Okay, so".
