# Check of Gemini's cut audit (720p v2, 23 DEC 2026)

Round 1 could not open the 262 MB file; round 2 watched six pieces under 10 MB. Verdict: FIXES_REQUIRED. Fairness, sound and sync passed.
Movement below is the share of the picture that changes each half second, measured on v2.

| # | Note | Check | Done in v3 |
|---|---|---|---|
| 1 | 2:24 all houses dark, reads as an empty neighborhood | CONFIRMED | the 23 stay lit, the company's go dark; the line still says "some" |
| 2 | 2:39 caveat too small, holds | PARTLY: it moved (20% down to 0.1% at the end); the type was 36 px | two beats, 52 px type |
| 3 | 3:56 budget strip static | CONFIRMED (1 to 3%) | the "most lots are behind" half is a new picture: the same bill lands on fewer homes |
| 4 | 0:21 crowded on a phone | CONFIRMED | bigger strip and note, picture dimmed |
| 5 | 6:55 UK card static | CONFIRMED (under 1.3%) | a lease with "service charge" marked |
| 6 | 0:00 slow | PARTLY (2 to 6%, slowest on frame 0) | the camera is already moving on frame 0 |
| 7 | 3:31 jury box quick | CONFIRMED | named on screen from its first frame |
| 8 | 1:15, 4:39, 6:15 holds | 1:15 CONFIRMED (dies to 0.6%); 4:39 and 6:15 NOT CONFIRMED (21% and 14%) | see the cause below |
| 9 | $2,156 against "about 2,150" | PARTLY | "~$2,156" |
| 10 | The same street plan stands in for Florida and California | CONFIRMED | "EXAMPLE NEIGHBORHOOD" added |
| 11 | Source lines small on a phone | CONFIRMED | 28 to 32 px; chart notes stay at 28 px, larger ones would touch |

**The cause behind most holds:** every shot-long camera move used an easing that dies away, so shots froze near their end. `ease.drift` replaces it in 28 moves.
