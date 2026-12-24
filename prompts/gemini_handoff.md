# Gemini request templates
`scripts/gemini_handoff.sh new <slug> <task>` copies one section into `films/<slug>/handoff/to_gemini.md`, plus "How to answer".
Fill every `<fill: …>`. Each request stands alone: the Gemini that answers may be a different one each time.

## task: topic-pick
**You lead this one.** Your pick stands unless the record fails it.
1. Use Google Search, Trends and YouTube (watch the videos, read their top comments) for the US first, then the UK, Canada, Australia.
2. Find ten household bills or money questions people are searching for and arguing about **now**. For each: the phrase typed;
   the three most-watched long videos of the last 12 months with link, views and upload date (a topic whose best video has under
   100,000 views has no proven demand: say so and score it lower); what the comments fight about; what no video answered.
3. Score each 1–10 on: on my bill, didn't know that, something to follow, packable, showable (brief, §Topic gate). One line of reason each.
4. Pick the top three in order. For the first: the one-sentence promise, the primary records that should prove it (with links), and
   what could sink it.
Candidates we already hold: <fill: list, or none>

## task: research
Case or question: <fill>. Brief: <fill: Drive link>
1. **Use the Deep Research mode, not a general search or an answer from memory** (owner, 23 DEC 2026). Say in the reply that it ran, and how many pages it opened. Open every page you cite. 2. Primary records first: statutes, dockets, regulators, official statistics.
Give the URL, date, place and the **exact sentence**. 3. The other side's best answer, in its own words. 4. The latest status, this
week. 5. The strongest five videos on it: what they say, what viewers still ask, what they got wrong. 6. What nobody has shown.
Mark anything you could not open. No script.

## task: package-pick
**You lead this one.** Brief: <fill>. Our thumbnails: <fill: links>. Titles: <fill>
1. Search YouTube for <fill: phrase> as a US viewer. Watch the first minute of the top eight and look at their thumbnails at phone size.
2. Put ours among them. Which would Denise (52, Phoenix, TV), Marcus (38, Atlanta, phone) and Alan (63, Leeds, TV) tap, and why?
3. Rank our three title-and-thumbnail pairs. Say what to change in the winner, exactly.
4. Offer up to five better titles (60 characters or fewer, the searched words first, true, no question bait) and one new thumbnail idea.

## task: thumbnail
Brief: <fill>. Facts it may show: <fill: claims link>. Concepts: <fill>
Make three 16:9 images, 1280x720 or larger: one hero object, bright, readable at 168x94, at most three words exactly as given, the
bottom-right corner empty. No real person's face, no company logo, no fake bill or court page that could pass as real; every figure as in
the claims file. Save them in the film's `thumbnails/` folder.

## task: fact-check
Narration: <fill>. Claims: <fill>
For every row, open the source. Does the quote exist? Does it support the sentence, for that place and date? OK / WRONG / UNSUPPORTED /
COULD NOT OPEN. List facts with no row, allegations said as facts, and rules told as if they applied everywhere.

## task: script-review
Narration: <fill>. Title and thumbnail: <fill>
Read it aloud as a sharp, dry American friend would, then as our five viewers (brief). Where does each stop? Quote the line. What sounds
like a lecture, a news reader, a robot or hype? Which line would they repeat, and what would each write in the comments? Then rewrite the
ten weakest lines with the same facts. Any new fact is marked NEW with its source.

## task: audio-pick
**You lead this one.** Takes: <fill: MP3 links>. Script: <fill>
Listen to every take in full, more than once.
1. Pick the best take for each paragraph, and say why. 2. Wrong, missing or extra words; every number, name and date.
3. Does he sound like a friend who found something, or a man reading? Mark where interest drops, where a joke misses, where a pause is
needed or too long. 4. Glitches, clicks, breaths, level or tone changes. 5. The exact sentences to record again, most important first.
6. Is the voice right for a US and UK audience? Verdict: APPROVED or FIXES_REQUIRED.

## task: media-scout
Beat sheet: <fill>
For each beat find real footage, photos or records: government video, Wikimedia Commons, YouTube marked Creative Commons, Pexels, Pixabay.
Whole videos with URL, publisher, licence, length, what you saw and the credit line. Your timestamps are hints; we choose the seconds.
News footage only as a lead to the original. Check that the picture cannot mislead: right state, right kind of building, right event.

## task: cut-audit
<!-- Claude: Gemini can't open a file over 10 MB (24 DEC 2026). Attach a whole 360p copy, 720p parts and the sound as MP3, each under 9 MB. -->
Cut: <fill>. Narration with timecodes: <fill>. Title and thumbnail: <fill>
Watch it all as Denise on a TV, then as Marcus on a phone. 1. Where does each leave, and why? 2. Does each picture land on its word?
3. Anything that looks like slides, or holds still over 2 seconds. 4. Text too small; figures that differ from the voice; missing
ILLUSTRATION or EXAMPLE FIGURES labels. 5. Music against voice. 6. The three moments people will send to a friend. 7. A ranked fix list
with timestamps and the exact change.

## task: fresh-facts
Claims: <fill>. Package: <fill>
What changed in the last 30 days (rulings, settlements, new laws, statements)? Is every "now" and "still" true today? Link and date.

## task: analytics
Film: <fill: link>. Studio export: <fill>
Use what you can see in the owner's YouTube account. Click-through by source, share still watching at 0:30, where viewers leave and what is
on screen there, what comments ask for. Three changes for this film today, and three for the next one.

## task: second-opinion
Files: <fill>
Question: <fill>

## How to answer (every task)
Save the answer as `from_gemini.md`, or a Google Doc named `from_gemini`, at the `return_path` above. Start with:
```
---
repo: <repo>
slug: <slug>
task_type: <task_type>
completed_ist: YYYY-MM-DD HH:MM IST
verdict: APPROVED | FIXES_REQUIRED | DO_NOT_PROCEED | QUESTION | PROPOSAL
---
```
Then: the answer in one sentence; findings, most important first, each with its link, line or timestamp; what to keep; what you could not
open or check. Say how sure you are. Never fill a gap from memory.
