---
repo: The-Mechanical-Paradox
slug: hoa-fees
task_type: script-review
completed_ist: 2026-12-23 14:47 IST
verdict: FIXES_REQUIRED
---

# Script Review: HOA Fees (`hoa-fees`)

**One-sentence answer:** This script is already close to lock — the voice, structure, and 80-vs-23 reveal work well — and needs only targeted fixes for one Census rounding slip (`21.6M` read as "about twenty-one million"), one Declaration-vs-Bylaws voting-power caveat, a few teacher-like rhetorical lines, ElevenLabs "Dave" TTS phrasing, and four subtle defamation/fairness tightenings.

---

## Findings (Most Important First)

### 1. Legal & Defamation Audit (Motive, Blame, and Accuracy Risks)

Overall, the narration is disciplined: it names no individuals, alleges no fraud or bad faith, and attributes both sides' claims. Five specific spots still need tightening before recording, given active defamation litigation in this case:

1. **Declaration vs. Bylaws voting power (`"That's in one document. In the other one, the bylaws, it's fifteen. Fifteen."`):**
   - **Risk:** Per `claims.csv` (C24, C25), the Declaration gives 3 votes per declarant lot *plus 1 vote per non-declarant lot*, while the Bylaws say 15 votes per declarant lot. Under North Carolina law (and the association's own website notice on `magnoliacovehoa.com/documents`), the Declaration controls over the Bylaws whenever they conflict. Dropping *"Fifteen. Fifteen."* as a punchline without noting that the Declaration controls could be attacked as exaggerating the developer's voting power.
   - **Fix:** Either stick cleanly to the Declaration's actual formula (*"An owner gets one vote per lot. The developer gets three votes per lot, plus one for every lot it doesn't own."*) or add *"though the declaration controls if the two conflict."*
2. **Implied editorial punch on the 56 lots (`"Are they just empty fields? No. On this spring's tax records, every one of those fifty-six has a building on it."`):**
   - **Risk:** Good that you followed C19's rule and avoided saying "finished" or "rented." However, the rhetorical Q\&A *"Are they just empty fields? No."* paired immediately with *"Exempt."* nudges the viewer toward an unstated motive ("ducking dues on occupied houses"). Also, `"this spring's"` will age if the video publishes in January 2027 (C19 is dated `2026-05-26`).
   - **Fix:** Keep it deadpan documentary: *"On May 2026 county tax records, every one of those fifty-six lots carries a building value, starting at three hundred four thousand dollars."*
3. **Authorship framing (`"The declarant is the developer, the company that wrote these rules."`):**
   - **Risk:** Mildly implies self-dealing ("wrote its own rules").
   - **Fix:** *"The declarant is the developer who recorded the declaration."*
4. **The board's arithmetic disclaimer (`"The board hasn't told us that's how it did the sum. But it comes out even, to the dollar."`):**
   - **Risk:** `"hasn't told us"` can imply you asked and they refused to answer.
   - **Fix:** *"The board hasn't published the full budget, so we can't say whether it counted this way. Still, the two numbers divide evenly, to the dollar."*
5. **Strengthening the lawsuit attribution (`"The association says it didn't start that fight, and that none of those claims ever reached a jury."`):**
   - **Risk:** Softens C26 slightly. Adding *"either dropped by the owners or dismissed by the court"* matches the association's statement (C26) verbatim and makes your fairness posture bulletproof.
6. **Factual rounding slip (`"About twenty-one million American households do."`):**
   - **Fix:** `claims.csv` C20 is `21.6 million` (U.S. Census Bureau, 2024 ACS). Say *"Over twenty-one million"* or *"Nearly twenty-two million American households do."*
7. **Calendar-date shelf life (`"it starts in January"` / `"this fall"` / `"next year"`):**
   - **Flag:** Accurate only if published before January 1, 2027. If publication slips into January 2027, swap to `"starting January 2027"` and `"last fall."`

---

### 2. Five-Viewer Read-Through (Where Each Stops, Tone Flags, Repeatable Line, Comment)

- **Denise (52, Phoenix, pays an HOA, TV):**
  - **Where she stops:** She doesn't — she watches to the end and rewinds the Arizona line. Closest dip is `"So what's normal? ... The grass, the insurance, maybe a pool."` (she already knows what an HOA fee buys).
  - **Line she repeats:** `"Because everybody looks at the top of that sum. The lawyers, the roof, the grass. But it's the bottom that decides what lands in your mailbox."`
  - **Her comment:** *"Thank goodness Arizona has the 20% rule, I'm pulling my CC\&Rs tonight to check if our developer ever actually turned over control."*
- **Marcus (38, Atlanta, rents, phone):**
  - **Where he stops (risk point):** `"Okay. So you get your neighbors together, and you vote it down. Right?"` (around ~2:45). Not because it's bad, but because `"Did you catch it? After. That's the word."` followed by `"How small? One lot would do it."` followed by `"Right?"` starts feeling like a classroom quiz on his phone.
  - **Line he repeats:** `"So if you stay home, your empty chair has just helped it through."`
  - **His comment:** *"An empty chair counting as a yes vote is insane. Suddenly feeling a lot better about renting."*
- **Priya (29, Columbus, nurse, new homeowner):**
  - **Where she stops (risk point):** She stays all the way through — the `"pen in one hand and the keys almost in the other"` line nails her exact closing-table experience. Slight confusion at `"That's in one document. In the other one, the bylaws, it's fifteen."` (she wonders which one actually applies).
  - **Line she repeats:** `"Just search it for three words. Declarant. Exempt. Increase."`
  - **Her comment:** *"Literally just closed on my first house last month and nobody told me to Ctrl+F for 'declarant.' Doing that after my shift tonight."*
- **Alan (63, Leeds, leaseholder, TV):**
  - **Where he stops (risk point):** `"About twenty-one million American households do. The middle fee is a hundred and thirty-five dollars a month."` (around ~0:55). The opening line (`"Call it an H.O.A. fee, a condo fee, or a service charge"`) brilliantly pulls him in, and then the next beat immediately goes full US Census trivia. Keep that beat super crisp so he rides straight into Magnolia Cove.
  - **Line he repeats:** `"Same twenty percent. Different first word."`
  - **His comment:** *"Sounds just like UK leasehold service charges — the small print always protects the freeholder first."*
- **Karen (45, Tampa, property manager, spots unfairness):**
  - **Where she stops (credibility check):** `"In the other one, the bylaws, it's fifteen. Fifteen."` — she immediately spots that the Declaration supersedes the Bylaws and will think the writer missed HOA 101 unless you note it. She also LOVES that you included Florida § 720.308 and the `"Has it? We don't know"` caveat.
  - **Line she repeats:** `"It's the same budget, with the same lawyers in it. The only thing that changed is the number you divided by."`
  - **Her comment:** *"Finally someone actually read the declaration and cited Florida 720.308 accurately. Also worth noting the declaration overrides the bylaws on voting rights, and owners should never withhold dues during a lawsuit."*

**Tone flags (lecture / news reader / robot / hype):**
- **Teacher / lecture:** `"Did you catch it? After. That's the word."`, `"How small? One lot would do it."`, `"Do you have to read all of it? No."` — Three rhetorical quiz questions in 6 minutes drift toward "explainer teacher" instead of dry friend Dave.
- **News reader:** `"About five years ago, one resident says, it was a hundred and fifty-eight."` and `"At the meeting, owners were told it would be two thousand five hundred instead."` (passive voice).
- **Slight hype / cliffhanger:** `"In the other one, the bylaws, it's fifteen. Fifteen."`

---

### 3. Ten Weakest Lines Rewritten (Same Facts, Dave's Voice)

1. **Original:** `"About five years ago, one resident says, it was a hundred and fifty-eight."`
   - **Rewrite:** `"Five years ago, one resident says it was a hundred fifty-eight."`
2. **Original:** `"About twenty-one million American households do. The middle fee is a hundred and thirty-five dollars a month. And what does that buy you? The grass, the insurance, maybe a pool."`
   - **Rewrite:** `"Over twenty-one million American households do, and the median is a hundred thirty-five dollars a month — grass, insurance, maybe a pool."`
3. **Original:** `"At the meeting, owners were told it would be two thousand five hundred instead."`
   - **Rewrite:** `"At the meeting, the board landed on two thousand five hundred instead."`
4. **Original:** `"The association says it didn't start that fight, and that none of those claims ever reached a jury."`
   - **Rewrite:** `"The association says it didn't start that fight — every homeowner claim was either dropped or dismissed before a jury ever saw it."`
5. **Original:** `"Did you catch it? After. That's the word."`
   - **Rewrite:** `"That first word — after — does all the heavy lifting."`
6. **Original:** `"And when does that end? The same document tells you. Not until the developer has let go of all of the land. Any piece still counts, no matter how small. How small? One lot would do it."`
   - **Rewrite:** `"And when does that control period end? Not until the developer lets go of every piece of the land — any portion, however small. One lot is enough."`
7. **Original:** `"And the votes aren't even. An owner here gets one vote for each lot. The developer gets three. That's in one document. In the other one, the bylaws, it's fifteen. Fifteen."`
   - **Rewrite:** `"And the votes aren't even. Regular owners get one vote a lot. Under the declaration, the developer gets three votes for every lot it owns, plus one for every lot somebody else owns."`
8. **Original:** `"Are they just empty fields? No. On this spring's tax records, every one of those fifty-six has a building on it. The lowest is valued at three hundred and four thousand dollars."`
   - **Rewrite:** `"On May 2026 county tax records, every one of those fifty-six lots carries a building value, starting at three hundred four thousand dollars."`
9. **Original:** `"That's our count, and our arithmetic. The board hasn't told us that's how it did the sum. But it comes out even, to the dollar."`
   - **Rewrite:** `"That's our count, and our math. The board hasn't published the full budget, so we can't say it counted this way — but the two numbers divide evenly, to the dollar."`
10. **Original:** `"Do you have to read all of it? No. Just search it for three words."`
    - **Rewrite:** `"You don't need to read all eighty pages. Just search for three words."` *(Note: drop `"eighty pages"` if page count isn't in `claims.csv` — safer: `"You don't need to read the whole thing. Just search for three words."`)*

---

### 4. ElevenLabs "Dave" TTS Audit (Lines That Will Trip or Sound Flat)

1. **`H.O.A.` (appears 3 times):** Periods inside acronyms often make ElevenLabs insert micro-pauses or read "H. O. A." like three separate sentences.
   - **Spoken fix:** Write `HOA` (test once; if ElevenLabs tries to pronounce it "ho-ah", use `H-O-A` with hyphens, not periods).
2. **`two million and seventy thousand dollars` / `twelve hundred and fifty` / `three hundred and four thousand dollars`:** Extra `and`s sound slightly British/stiff in American TTS.
   - **Spoken fix:** `two million, seventy thousand dollars` · `twelve fifty` (or `twelve hundred fifty`) · `three hundred four thousand dollars` · `twenty-one fifty a month`.
3. **`Here's how that sentence starts, in the rules on file with the county. After the declarant control period terminates.`:** A period before a fragment makes ElevenLabs drop pitch prematurely and then rush `"After..."`.
   - **Spoken fix:** `Here's how that sentence starts in the county rules: "After the declarant control period terminates."`
4. **`Seven thousand five hundred dollars. A month.`:** Short two-word trailing sentence `"A month."` often renders flat or clipped.
   - **Spoken fix:** `Seven thousand five hundred dollars — a month.` (em-dash gives Dave the dry beat without resetting intonation).
5. **`Fifteen. Fifteen.`:** ElevenLabs almost always repeats identical pitch on consecutive single-word sentences.
   - **Spoken fix:** Cut per Legal Fix #1 above (use the Declaration's exact `three plus one` formula instead).
6. **`since twenty twenty`:** Without a hyphen/pause, `twenty twenty` can slur into `twenny-twenny` too fast.
   - **Spoken fix:** `since 2020` (ElevenLabs reads 4-digit years cleanly as "twenty-twenty" with natural cadence).
7. **`Declarant.` / `Exempt.` / `And increase.`:** Bare one-word sentences before `"That tells you..."` get swallowed or over-punched.
   - **Spoken fix:** `First word: "declarant." That tells you who's in control, and until when.` / `Second: "exempt." That tells you who doesn't pay.` / `Third: "increase." That tells you if there's a cap, and whether it's awake.`

---

### 5. Pacing Check: Is the Wait Before "Twenty-three" and "Exempt" Earned?

- **Where they land now:** `"Twenty-three."` arrives around ~47% through the script (~3:25 in a 7.5-min read) and `"Exempt."` arrives around ~58% (~4:20).
- **Verdict:** **Yes, mostly earned** — far stronger than the earlier 6:00/10:00 outline, because the viewer gets real payoffs along the way (the 20% cap -> the `"After"` trapdoor -> the `"empty chair"` budget vote).
- **What to cut to reach `"Twenty-three"` ~25 seconds sooner:**
  1. Compress the `"So what's normal?"` paragraph from 4 sentences down to 2 (see Rewrite #2 above) — saves ~10 seconds and keeps Alan and Denise locked in.
  2. Cut the two teacher-quiz lines (`"Did you catch it? After. That's the word."` and `"How small? One lot would do it."`) — saves ~10 seconds.
  3. Cut `"In the other one, the bylaws, it's fifteen. Fifteen."` — saves ~5 seconds AND fixes the Declaration-vs-Bylaws legal issue.

---

### 6. Biggest Fair Comment-Section Argument + Suggested Pinned Comment

- **The line that will ignite the biggest fair argument:**
  > `"More than twenty owners sued the association. The association says it didn't start that fight — every homeowner claim was either dropped or dismissed before a jury ever saw it. But it still had to pay lawyers to defend itself."`
  - **Why it's fair and high-engagement:** It splits commenters cleanly along a real principle — half will argue *"If you sue your own nonprofit HOA and lose, of course the community has to pay the legal bills, and you shouldn't withhold dues"*, while the other half will argue *"How else do you challenge a board controlled by an exempt developer?"* Neither side can accuse you of hiding the ball.
- **Suggested pinned comment (Dave's voice):**
  > *Quick check if you live in an HOA, condo, or leasehold: open your declaration or lease and search three words — "declarant," "exempt," and "increase." What did you find? (Note: we haven't seen Magnolia Cove's full 2027 budget packet yet; all primary records we used — county parcel counts, recorded declaration, NC/FL/AZ statutes, and the association's full public statement — are linked in the description.)*

---

## What to Keep

- **The opening 5 paragraphs:** Punchy, universal (`"HOA fee, a condo fee, or a service charge"`), and the `"pen in one hand and the keys almost in the other"` image is genuinely great writing.
- **The `"empty chair"` line:** `"So if you stay home, your empty chair has just helped it through."` — instant comprehension, high shareability.
- **The `"same budget, same lawyers"` comparison:** `"It's the same budget, with the same lawyers in it. The only thing that changed is the number you divided by."` — best single thesis line in the entire script.
- **The Florida § 720.308 contrast and `"Has it? We don't know"` transparency:** Makes the channel feel unmistakably fair and trustworthy.
- **The closing two lines:** `"Because everybody looks at the top of that sum... But it's the bottom that decides what lands in your mailbox."` + the utility-bill teaser. Don't touch them.

---

## What Could Not Be Opened or Checked

- **Live ElevenLabs audio render:** Evaluated TTS cadence and pronunciation traps from the plain-text script (`vo.txt`) rather than listening to a rendered audio file.
- **Original county deeds & full 2027 budget packet:** Relied on `claims.csv` for C15–C28 verification; as noted in `claims.csv` C15, sample county deeds should still be spot-checked before final voice lock.

---

## Confidence Level

**High (9/10).** Every line quoted and every fact checked directly against `vo.txt`, `claims.csv`, and `GEMINI.md`.
