# The Itemized Bill: playbook

`CLAUDE.md` has the short rules; this file has the how and the why. New lessons go in §16 with the reason. Section numbers
are referenced from the scripts, so keep them.

**Contents.** 1 Owner and delivery · 3a Pipeline · 4 Channel, topics, topic gate · 5 Story · 6 Look · 7 Narration ·
8 Picture toolkit · 9 Facts and fairness · 10 Engine · 11 Assets · 12 Sound · 13 Discovery · 14 Gates · 15 Tools ·
16 Lessons · 17 Decisions, first three films

---

## 1. Owner and delivery
- **Phone only.** Results are a Drive link, a finished image, or a click-to-copy block. One action per message where possible.
- **Drive:** `scripts/upload_gdrive.sh --sub <slug> FILE…` and `scripts/gdrive_pull.sh <slug>/<folder> DEST` (needs
  `GDRIVE_RCLONE_TOKEN`). They address the channel folder by id. Channel art is in `_Channel/`.
- **Git:** one branch a session, small PRs, merged the same day. *Why:* unmerged branches have hidden finished work before.
- **Once the channel admin approves a cut it is not edited again,** except to correct a fact.

## 3a. The pipeline
Ten steps. Each ends with a merged PR and one or two lines in the chat. The channel admin (Claude) decides each gate with Gemini (§14.2); the owner is told, not asked.

| # | Step | Makes | Passes when |
|---|---|---|---|
| 1 | Topic | Five candidates scored (§4.3), demand from `yt_demand.py`; `brief.md`, `STATUS.md` | 35/50 or better, sourceable, demand real |
| 2 | Package | Promise in one sentence; 20+ titles cut to 3; three finished thumbnails; search phrases | Gemini's `package-pick`, then the admin decides |
| 3 | Research | `research/`, `claims.csv`, the 3–5 strongest films on the subject and what ours adds in one sentence | Every fact the story needs has an opened record |
| 4 | Treatment | Three angles, three cold opens, this film's form (§5.4), signature moments, receipt checks, beat sheet with a picture for every beat | It differs in form from the last two films |
| 5 | Script | Opening first, through the promise check (§5.1); then `screenplay.md`, `vo.txt` | Lean-in test, `spoken_english_check.py`, `claims_check.py --vo` |
| 6 | Reviews | `fact_fairness_review.md` first, then `audience_review.md`, each in a fresh session | READY on facts and fairness; the bar of §3a.3 |
| 7 | Voice | Block 1 measured, then the rest; `vo/timing.json` | §7.6 |
| 8 | Build | Scenes on measured words, music, effects, mix | `tsc` clean; every scene's stills looked at |
| 9 | 720p cut | Our picture gate (§14), then `viewer_review.md`; fix; fresh panel | Gemini's `cut-audit` done, no must-fix; the admin approves |
| 10 | Finish | 4K, package (§13.5), Shorts, facts re-checked, release, reads at 48 h and 7 days | Lessons in §16 |

*Why the package is decided early and the cut late:* the title and thumbnail decide whether anyone watches, and the cut is
where a legal or taste problem is still cheap to fix.

### 3a.3 Independent reviews
- A new session with **no repository**, one prompt from `prompts/`, a fresh one each round, archived after. The report is saved
  in the film's `review/`.
- **The bar for the audience panel:** nobody drifts in the first minute; average satisfaction 8 or more and nobody below 6;
  at least three of five would watch the next film; at least three name a line they want to check on their own bill.
- **Every note is checked before it is fixed,** against the source, the timing and a still:
  CONFIRMED / PARTLY / NOT CONFIRMED in `review/<name>_check.md`. *Why:* reviewers misread too.
- **Getting a cut to a panel:** the Drive connector can't carry video. A small proxy (720p, 30 fps, about 30 MB) is shared by
  link for the minutes it takes to download, then **permanently deleted** (a trashed file still downloads). Ask the owner
  before the first time in a film; never post the link.
- A review session that finishes sends no notice: check it with `get_session`, read its final message, archive it.

## 4. The channel

### 4.1 Who watches
Hypotheses until our own Studio data says otherwise: US adults 30–65 who pay the bill in question, on a TV in the evening or a
phone on a break; then the UK, Canada, Australia. They distrust hype, partisan talk and being told to be angry. They like
being handed something they can use tonight.
- American spelling and dollars; a UK equivalent where one truly exists ("service charge" for an HOA fee), or none at all.
- No party politics. A law is described by what it does, not by who passed it, unless that is the story.

### 4.2 What we make
One bill per film, followed to its destinations. **Not** general money tips, get-rich topics, stock picks, crypto, outrage
compilations, or a company's bad week with no bill in it.

### 4.3 The topic gate
Score 1–10 each, one line of reason each, at the top of `brief.md`:
1. **On my bill.** How many households pay it, and could they put a hand on the document tonight?
2. **Didn't know that.** Is there a destination or a rule that most payers would be surprised by, and is it on the record?
3. **A person or a clause to follow.** Something that moves through the film: one fee, one claim, one dollar, one case.
4. **Packable.** The question fits in 3–6 plain words and one object.
5. **Showable.** Real places, real documents and a 3D object, not only charts.

**35–50 go. 28–34 re-angle. Under 28 drop.** Then two pass/fail lines: **sourceable** (statutes, court files, regulator data or
official statistics exist and open) and **demand** (`yt_demand.py`: a long video over 50,000 views in the last 12 months, or a
steady one from a small channel). *Why:* a beautiful film on a bill nobody searches for is not shown to anyone.

## 5. Story

### 5.1 The first 45 seconds
- **0:00–0:05** the thumbnail's object, moving, and a sentence that confirms its promise. No greeting, no logo, no "today".
- **By 0:12** the thing that shouldn't be true, stated flat.
- **By 0:25** why it is the viewer's problem too: their bill, their line.
- **By 0:45** an open question whose answer comes late.

**The promise check**, before the rest is written: reading only the title, thumbnail and sentence 1, does a stranger know they
clicked the right film? Does the opening confirm the promise without giving the answer? Is every fact in it already confirmed?
*Why:* on an earlier film, more than half the viewers had gone by 0:30, before the voice had said the thumbnail's own word.

### 5.2 The body
- Each chapter follows the money one step further and ends on something felt: a destination, a reversal, a rule.
- **The other side is a turn in the story, not a disclaimer.** The best objection (someone has to pay for the roof) arrives at
  full strength, and the film gets more interesting because of it.
- Follow one thing. Side facts go, however good.
- **Two receipt checks a film:** the voice names a real line, the picture shows where it is printed.

### 5.3 The ending
What the viewer now sees on the page that they didn't before; one thing to check; one line towards the next film. No
summary, no "so next time". The channel name only in `ChannelSting`.

### 5.4 Every film has its own form
YouTube lists as ineligible content that "looks like it's made with a template", including "templated storylines" (Help 1311392,
opened 23 DEC 2026). The treatment names the form, and it can't match either of the last two films. Starting shelf, to be
extended: **one dollar's journey** · **one person's case, in order** · **one clause and what it permits** · **one day at the
office that sends the bill** · **the same bill in two countries** · **the bill read backwards from its total** · **a budget
poured out until it is empty**. Vary the cold open, the hero shot, the chapter count and the thumbnail composition as well.

### 5.5 Length
As long as the story needs. Look for enough real cases to carry 12 minutes or more (§16, 26 DEC 2026); cut any minute with no new fact, turn or picture, even if that
makes it shorter.

## 6. The look
Tokens in `config/brand.yaml` → `python3 scripts/brand_ts.py` → `lib/remotion/brand.ts`. Never type a colour.

### 6.1 Palette and type
Night ledger `bg`, lit by `ledger` green; `paper` and `ink` for the bill. Meaning: `marker` yellow = the line in question;
`charge` red = leaving you; `keep` green = staying or coming back; `taker` blue = whoever receives it. Use a meaning colour for
nothing else. Archivo Black for headlines, Inter for labels, JetBrains Mono for every figure and printed line.

### 6.2 The mark
"The pulled line": a bill with one line marked and drawn out past its edge. `python3 brand/build_art.py` builds the logo,
profile picture, favicon, watermark and banner. The profile picture uses the simple version, because it is seen at 98 px and
smaller. The banner's bills print categories and no amounts, because an amount needs a source.

### 6.3 Every frame
1. A thing: the bill, a real place, a real document, a 3D object. 2. Light that follows the subject. 3. One accent.
Something a viewer can see moves in any 2 seconds; grain and slow drift don't count.

### 6.4 Legible
At 1080: 36 px or more for what the voice points to and for honesty labels, 28 px for other text, inside the central 90%.
Judge it in the 720p cut at phone size.

### 6.5 Avoid
Falling banknotes, stock people in suits, piggy banks, neon dashboards, glass cards, icon grids, bullet lists, red arrows and
circles, shocked faces, a zoom on a still page while the voice carries on.

### 6.6 The name
Only in the outro. No logo in the thumbnail.

## 7. Narration
The picture holds the eyes; the narration holds the person.

### 7.1 The character
A sharp-eyed friend who reads the small print for fun and has just found something. Calm, dry, on the viewer's side, fair to
the other side. Not a teacher, news reader, activist or salesman.

### 7.2 What makes a viewer lean in
1. Start with a thing on a bill, not with a topic.
2. Chain with "but" and "so", never "and then".
3. Say the viewer's question before they do, then answer it.
4. **The worst fact is the flattest line.** Then stop talking for a beat.
5. One figure a sentence; five or six the viewer should remember in the whole film. Every one gets a comparison from life.
6. Long line, short line. Read it aloud.
7. Don't describe the picture. Say what it can't show.
8. The short-line, proof, twist shape is strong, and used two or three times a film at most. Repeated on a clock it becomes
   a formula that viewers can hear.

### 7.3 Words
Plain American English: "but" not "however", "about" not "approximately", "pay" not "remit". Explain a term by showing the line
it is printed on. `spoken_english_check.py` blocks fancy words, tired finance phrases and stock openers.
**For the voice:** numbers as words, initials with dots (H.O.A.), no digits, symbols, brackets or semicolons in `vo.txt`.

### 7.4 The lean-in test
For every paragraph: what question is the viewer holding? Is there a "but" or a "so"? Could it be a slide? Can it go?

### 7.5 Pace and pauses
145–165 words a minute over the film. Pauses come from punctuation and paragraph breaks, then exact gaps are cut in the edit
from the word timings: about half a second after a dry line, 1.5–2.5 seconds after a big reveal while the picture moves.
Eleven v4 ignores its speed setting, and never time-stretch.

### 7.6 The voice
**Every take goes through Resemble Enhance on Modal** (owner, 23 DEC 2026): raw take in Drive `<slug>/vo/raw/`, run `modal-enhance.yml`, result in
`<slug>/vo/enhanced/` (about $0.05). It is used only if it is at least as good: same words, same length, no new noise. Then level and time it.
"Dave - Coach, American Male", `config/voice.yaml`. Measured times come from the heard words (`takes/bNN.words.json`, §10.4). The whole narration goes in as one block (v4 takes 10,000 characters),
split only at a chapter turn when longer. Two takes. Measure each with `vo_review.py`: every word and number as written, pace,
drift, loudness. A mispronounced name is respelled for the voice only, in `script/say.json`.
**The session's API key is on the free tier.** Final narration comes from the owner's paid account: give the blocks as
click-to-copy text; the owner puts the files in Drive `<slug>/vo/`. Never clone a real person's voice.

## 8. Picture toolkit (`lib/remotion/`)

### 8.1 `Bill.tsx`, the hero
Prints line by line; `pull` marks a line and draws it out; `back` returns it. **A line with an amount must name its
`claims.csv` row or `EXAMPLE`**, otherwise the render stops; `EXAMPLE` prints EXAMPLE FIGURES on the bill. For hero shots build a
real 3D bill (thickness, folds, light) from the same lines. A different treatment each film: a wall-sized bill, a bill folded
into a house, a bill that keeps feeding, a bill cut into the shares of its takers.

### 8.2 The rest
`Table.tsx` (the lit table; `light` follows the subject) · `Mark.tsx` · `kit.tsx` (labels, honesty tags, callouts, arrows) ·
`motion.ts` (`physical()` is the paper spring) · `timing.ts` (cue by spoken phrase, never by typed frame) · `sfx.ts`.

### 8.3 What carries a money film
In this order: **the real place** (the street, the office, the courthouse), **the real record** (the statute, the docket, the
budget page, pushed in on the one line that matters, off again within about 6 seconds), **the 3D object**, then charts. A chart
is an object too: shares are cut from the bill itself or stacked as things, never a default pie.

**We make clear explainers, not cinema** (owner, 24 DEC 2026: "we are not going to make films"). The viewer should think "that's my bill, that's a real place, now I get it".
Choose each shot in this order, and take the next only when the one before can't show the idea:
1. **The bill itself**, big, a line lighting, tearing or changing. It comes back every time the story returns to the viewer's money (about once a minute).
2. **The real thing:** a photo, a clip or a place in 3D (§8.5). Everyday life too: a kitchen, a meter, a fire station at night. This was film 2's biggest gap.
3. **The real record**, one line marked. 4. **One simple moving chart**, true to scale.
5. **A 3D model, only for an idea nothing real can show.** Never a toy town, never grey boxes for buildings that exist. Real materials (brick, road, glass), soft
shadows and warm light, in three.js; no Blender. A share is shown as small squares with one turning, not as rows of models.
**Plan it in the beat sheet:** each beat names its rung above; at most a fifth of the running time on rung 5; the real photos and clips are found before any 3D is built.
**Grade it:** every new kind of shot is set beside a real photo or the best rival's frame, scored for beauty as well as for faults, and redone until it wins. "Correct" is not "good".
*Why:* a blind review of film 2 praised the real places, documents and typography and marked the model town down as toy-like; the owner saw the same.

### 8.4 Charts
True to scale, zero-based bars, one message, place and year on screen. Counters land on the word, not before.

### 8.5 Real places in 3D (owner, 24 DEC 2026)
`RealMap.tsx` lays a government aerial photo (USDA NAIP, 30 cm) over laser-scanned heights (USGS 3DEP): a real fly-over, public domain, any US place.
`tools/maps/dsm.py` and `tex.py` fetch the patch; heights go in as a PNG (metres × 100 in red and green). Check the scan's date against the photo's:
a new building looks flat, a crane becomes a spike, and an unfinished plant has the wrong shape (Vogtle: use the photo from above instead). Steam from a cooling tower scans as a jagged column: use a flat photo for a running plant. Older, thinner scans make houses
lumpy, so look down steeply. Put the place, the photo's month and the source on screen; never a private home as the subject. About 2.7 s a frame at 720p.
Google Earth clips are allowed in monetised YouTube films with its attribution left on, but need a desktop browser and a login.

## 9. Facts and fairness

### 9.1 `claims.csv`
One row for every factual claim in the voice, on screen, in the title, thumbnail and description. `scripts/claims_check.py`
documents the columns and statuses. `place` and `as_of` are required. *Why:* most errors about money are true statements in the
wrong state or the wrong year.

### 9.2 Sources, best first
Statutes and regulations on the official site · court dockets, orders, judgments · regulators (FTC, CFPB, state attorneys general,
insurance departments; the CMA, FCA, Ofcom) · official statistics (Census, BLS, BEA, Federal Reserve; the ONS) · company filings
and published price lists · reporting by major outlets, two independent ones · trade bodies, named as such.
A search summary is a lead. So is anything an AI says, ours included.

### 9.3 Fairness, line by line
- Finding, allegation or our view: the sentence itself says which.
- The other side's answer is in the film, in its strongest form.
- The case's **latest** status, including a reversal, repayment or dismissal.
- One case is one case. How common it is needs its own source, or the film says that it doesn't know.
- A small association or business is not made the villain of a national story.
- Opinion is clearly opinion and rests on facts shown in the film.
This is care, not legal clearance. If a film's centre is a serious accusation against a named party, tell the owner that a
media lawyer should read it, and hold it until they decide.

### 9.4 Labels
`ILLUSTRATION` on a mock document or a realistic render; `EXAMPLE FIGURES` on numbers made up to explain a sum; `ALLEGATION` on
a complaint's page. YouTube's synthetic-content question is answered truthfully for each film.

### 9.5 Corrections
Fix the description and pin a comment the same day, with the time in the film. If the error touches a named party or the
film's main point, unlist first and tell the owner.

## 10. Engine

### 10.1 Setup
One workspace; every film registers in `src/Root.tsx` in its own `<Folder>`. Exact pins; upgrade only between films. Remotion is
free for companies of up to three people; beyond that it needs a licence.

### 10.2 Code
Strict TypeScript, no `any`. Everything from `useCurrentFrame()`. Assets through `staticFile()`; fonts through
`loadBrandFonts()`. Every visual event exports an effect cue, and `scripts/export_cues.mjs` hands them to the mix.

### 10.4 Timing
`vo_timing.py` joins the takes and times every word; `vo_sync.py films/<slug> --wav …` must pass before every render.
A film's own pauses go in `vo/pauses.json`. `provisional_timing.py` gives a stand-in so scenes can start early. *Why:* a voice once slid 2.3 seconds behind its picture, and
ten cuts missed it because every check read the same wrong clock. Check against the audio itself.

### 10.5 Rendering
- **GitHub's runners, at most 18 at once, for 720p and 4K** (owner, 23 DEC 2026; replaces Modal-only). `.github/workflows/remotion-render.yml`
  plans the shards, renders them, joins them under the mix and puts the film in Drive `<slug>/renders/`. Before it: media in Drive
  `<slug>/render-media/`, the mix in `<slug>/mix/mix.wav`, and a look at what else is running. *Known risk:* GitHub removed another repo
  over video rendering, so keep every film's media, mix and masters in Drive, and don't render what a still can answer.
- **Time a few frames of every kind of 3D shot before a full render.** Stacked full-screen layers are the cost under software GL: 45 pages in a
  pile took 1.9 seconds a frame, eight pages and a block 0.8 (HOA film).
- `--scale 2/3` as a fraction; a decimal gives a non-integer frame and fails. 3D uses `swangle`. Mount a 3D canvas only with its textures loaded, and only while it
  is visible. Hold the frame until every image has loaded.

## 11. Assets
Commercial-use licences only (no NC or ND), one row each in `media_manifest.csv`. US federal works are generally public domain;
**state and court documents are not automatically**, so check. Real footage: the Pixabay API, Wikimedia Commons, government video;
YouTube only with a Creative Commons licence, checked in the file's own record. News footage isn't ours to use. Blur names,
addresses and account numbers of private people in every document. What the cloud can't reach, the owner's phone fetches
(`scripts/termux_fetch_to_drive.sh`).

### 11.1 The phone worker
A worker on the owner's phone runs jobs from Drive `Studio-Queue/pending/`: `scripts/studio_job.sh fetch_media | fetch_transcript |
fetch_clip | upload_vo | ping`. Use it first for anything on YouTube: the phone isn't blocked. Results land in the film's Drive folder; status in
`Studio-Queue/running|done|failed/`, logs in `logs/`. A job still pending after 10 minutes means the worker is off: tell the owner once,
never queue it twice. This channel's route is in the worker's private list (added 23 DEC 2026, under the old and new repo names). The phone reads **its own copy**,
`~/.studio_worker/routes.tsv`; a restart does not refresh it from Drive, only the installer does. "REJECTED: unknown repo" means the phone's copy lacks the line.

## 12. Sound
- −14 LUFS, −1 dBTP in the final file, measured. Music about 20 dB under the voice in speech and in the pauses alike; effects 7–13 dB under it.
- The channel's sounds are small and real: paper, a printer, a stamp, a pen, coins sparingly. No whoosh on every cut.
- **No room tone and no big duck** (24 DEC 2026). The owner heard "some noise": a made-up room rumble, and music that jumped 11 dB in every pause, left the
  pauses only 6 dB under the voice. Now one quiet bed runs without a stop: 6.5 dB of duck, slow ramps, pauses under 1.3 s stay ducked, tracks cross over 2 s,
  and it leans back (`dips`) for a reveal. The library's tracks arrive clipped: `music_filter` repairs them and clears the voice's range. Measure the pauses, not only the total.
- **Effects are real recordings** (`assets/sfx/`, CC0), set by measure under the voice. The synthesized ones are shaped static and sound like it.
- `scripts/score_mix.py` mixes; give it the same `--tail-frames` as the render, or the picture is cut to the sound.

### 12.1 Music
The library listed in `config/music_library.csv` (Google Lyria, Drive `Music-Library/blueprint/`), pulled with
`scripts/music_pull.sh`. It was made for the earlier films: curious and light tracks fit; the "stress" and "tension" ones make a
bill sound like a thriller. New tracks through `scripts/lyria_library.py` (paid by the take: ask first), checked for stray voices.

## 13. Discovery

### 13.1 How we judge
Click-through by traffic source against our own films, the share still watching at 0:30, average minutes watched, comments that tell
a story. Read at 48 hours and 7 days and log in §16. A title or thumbnail under half our best click-through after about 100
impressions is swapped the same day.

### 13.2 Title
The bill's searched name in the first 40 characters and one concrete tension. 60 characters or fewer. No question bait, no
capitals for shouting, no verdict words without a ruling. It must be true in the places it seems to cover.

### 13.3 Thumbnail
One object and at most three words. It asks; it never answers. Bright subject: YouTube's app is dark. Test at 168×94 beside eight
real rivals. Three that differ in composition, for Test & Compare. A bill shown with an amount uses a sourced amount.
*Why:* earlier films earned 5.2% with a question and 0.6% with an answer (974 and 164 impressions: a hint, not proof).

### 13.4 Comments
The pinned question asks for a story or a line on the viewer's own bill. Remind viewers not to post account numbers or
addresses. Replies use facts from `claims.csv`, give no advice, and never accuse anyone. No seeded or bought engagement.

### 13.5 The package, every film
Three thumbnails; title and description as click-to-copy blocks (what it covers, chapters, the main records with links, "not
financial, legal or medical advice"); English subtitles from the script; pinned question; end screen; two or three Shorts, each
one surprising line that works alone, built upright (1080x1920) from the film's own 3D and never cropped from the wide cut. `films/<slug>/shorts.json`
lists the sentences; `scripts/short_mix.py` cuts the sound from it; render with `remotion-render.yml` and its `frames` and `mix` inputs.
Facts stay inside x 60-940, y 200-1550. Saved in `films/<slug>/youtube/`. Upload with `scripts/yt_upload.py` as private first;
making it public is the owner's word.

### 13.6 The growth plan (26 DEC 2026, admin decision)
**What YouTube itself says** (Help 16533387, 11914225, 16559651, 12340300, 72851; opened 26 DEC 2026): it asks whether viewers offered a video choose it, stay (minutes and share
watched) and enjoyed it (likes, surveys). No ideal length; don't stretch. Publish time isn't known to affect long-term views. A viewer moving from Shorts to long films is "not
common". Expect swings at major holidays. Watch time in the Shorts feed doesn't count toward the watch hours.
**The size of the job.** 8,000 hours (applications from 1 FEB 2027) is 480,000 minutes: about 96,000 long-film views at 5 minutes each. A steady shelf plus one or two films
that break out, not a trick. 4,000 hours before 1 FEB isn't realistic from here, so we plan for 8,000.
**First 30 days (to 25 JAN 2027).** 1. Films 2 to 5 out, about one a week. 2. Every topic passes §4.3 plus one small channel (under 10,000 subscribers) over 10,000 views on it in
90 days. 3. News hook in the title and the first 30 s. 4. Two Shorts a film to find strangers, never instead of a film. 5. Each film ends pointing to the next one worth watching;
one playlist. 6. The owner sends a Studio Reach and Retention screenshot 7 days after each film.
**Days 31 to 90 (to 26 MAR 2027).** Films 6 to 12. Double the topic and form that hold viewers best; drop the weakest.
**What we read, only after 500 impressions on a film:** click rate against our own films; share still watching at 0:30; average minutes. Few clicks: change title and picture. Clicks but
early exits: change the opening of the next film. Little shown at all: change the topic.
**The turning point.** After 8 films, if none has passed 1,000 views, we stop and change the subject range or the form, not the thumbnails.

**The rule that could stop us earning** (Help 1311392, opened 26 DEC 2026, found by Gemini): channels that use "AI-generated personas" on health, legal issues or finances can't monetize; examples are
hosts "offering financial guidance" and personas "giving legal advice or interpreting laws". **So:** the voice is a narrator of reported cases and records, never an adviser. No "here's what I'd
do", no "you should". What to do is said as what a named record, regulator or consumer group says, or as what worked in the cases. A law is quoted, not interpreted. `spoken_english_check.py`
does not catch this: read the last quarter of every script for it. Whether a reviewer would apply the rule to a narrator like ours isn't stated anywhere; this lowers the risk, it doesn't remove it.
**Gemini's research, checked** (`films/growth-plan/review/`): same direction as our plan. Taken: 10 to 14 minutes as the usual length; keep this channel; judge 0:30 retention against 55%; one playlist
per bill type; a full reset if 8 films together are under 1,500 views. Not taken: Sunday 9:30 a.m. as a rule (YouTube says the hour isn't known to matter long term; harmless, so we use it when free).
Fan funding opens at 500 subscribers and 3,000 hours.

## 14. Gates before the owner sees a cut
- [ ] `claims_check.py --vo` passes; every on-screen figure matches the voice and its row.
- [ ] Frames read beside the **audio**, two a second; each shows what is being said.
- [ ] No flash, black frame or hold over 2 seconds; no stretch over 8 seconds of only paper or text.
- [ ] Every mock document labelled; no private person's details legible.
- [ ] Legible at phone size; nothing under YouTube's buttons.
- [ ] Sound measured; picture and sound the same length.
- [ ] Both sides present; latest case status checked this week.

### 14.2 Gemini: who leads what
Measured 23 DEC 2026 over 34 checked Gemini reviews on earlier films (about 300 findings): fully confirmed / not confirmed were audio 67% / 13%, cut
audits 66 / 17, narration 65 / 18, thumbnails 64 / 17, research 61 / 15, media scouting 39 / 17; the rest partly.
Gemini 4 Neon (18 NOV 2026) takes text, images, audio and video together with a 1M-token context. In the Gemini app a Pro or Ultra plan
allows 1 hour of video and 3 hours of audio per prompt; use is limited per 5 hours and per week (support.google.com/gemini, 14903178, 16275805).

| Task | Role | Why |
|---|---|---|
| `topic-pick`, `package-pick` | **leads** | it can watch the rival videos, read comments and search as Google does; Claude can't watch YouTube |
| `audio-pick` | **leads** | it hears; Claude only measures. Single "wrong word" notes are checked with `vo_review.py` |
| `analytics` | **leads** | it sees the owner's YouTube account |
| `research`, `fact-check`, `fresh-facts` | first pass | wide and fast, but 4 in 10 findings needed correcting: every fact's record is still opened by us |
| `script-review`, `cut-audit`, `thumbnail` | first pass | a real viewer's eye; timestamps are measured again |
| `media-scout` | first pass | its weakest area: most rejects were real footage of the wrong event |
These rates come from another kind of film and from how strict our checks were. Recount after three films here.

**The loop.** `gemini_handoff.sh new <slug> <task>` → fill → `push <slug> <task> --pr N [--attach …]` → subscribe to that PR → carry on. A
dispatcher wakes a free Gemini within about 10 minutes (`status <slug>` shows a `working_G…` file). The reply wakes the session through the PR;
one check-in after 45 minutes in case it doesn't. `pull <slug>` → `review/gemini_<task>_check.md`: for a task it leads, record the decision
and any overrule with its reason; otherwise CONFIRMED / PARTLY / NOT CONFIRMED. No answer in 90 minutes: decide without it and say so.
Keep `GEMINI.md` and its Drive copy in step.
**Gemini opens Drive files under 10 MB only** (23 DEC 2026: it couldn't open a 262 MB cut, and a round was lost). Send a cut as pieces of about 75 s,
720p30 at about 720 kb/s, split where the film cuts, with each piece's start time; audio as MP3.

**The blind review** (`blind-review`, owner 24 DEC 2026): after the cut audit, a fresh Gemini gets only the film and what it wants to say: no brief, rules, earlier
notes or list of fixes. Four viewers, then the ear alone, the eye alone, then the filmmaker with a free hand. A checklist finds errors; this finds what it feels like.

## 15. Tools
`claims_check.py` facts and fairness · `spoken_english_check.py` script · `eleven_tts.py`, `vo_review.py`, `vo_timing.py`, `vo_sync.py`
voice · `stills.mjs`, `render_shards.mjs`, `cut_check.py`, `glitch_scan.py`, `contact_sheet.py` picture · `export_cues.mjs`, `score_mix.py`, `music_pull.sh` sound ·
`yt_demand.py` demand (about 100 searches a day, shared by every project on the same key) · `yt_channel.py`, `yt_upload.py`
YouTube · `upload_gdrive.sh`, `gdrive_pull.sh`, `termux_fetch_to_drive.sh` files · `radar.sh` leads · `gemini_handoff.sh`, `bridge_inbox.sh`, `studio_job.sh` Gemini and the phone · `brand/build_art.py` art.

## 16. Lessons (newest first)
**26 DEC 2026, 48 hours after film 1, and what small channels show us**
- *Our numbers.* Film 1: 3 views at 48 hours. Shorts: 167 and 8 (the second only hours old). Too few people saw them to judge a title or a picture, so nothing was changed.
- *What the field does.* 314 long videos on household bills, 1 OCT to 20 DEC 2026, channels under 10,000 subscribers, YouTube search by relevance. Median under 300 views at
  every length. Over 10,000 views: 4-8 min 0 of 78; 8-12 min 3%; 12-17 min 0 of 50; 17-25 min 27% of 37, from 8 channels; over 25 min 18% of 22. A sample, and length may not be
  the cause: the winners carry many ordinary people's stories. **Rule:** a film follows several people with different endings, and what made the difference, before it explains a system.
- *The winners' method is not ours to copy.* They cut together strangers' social clips around a narrator; viewers complain, and YouTube has a reused-content rule. We tell
  reported cases from the record, without private names, each with its ending.
- *The ending of a story can be in a second report.* The Santa Ana case was reversed three weeks later; many sites still tell the first half. **Rule:** search every case for its update.
- *Gemini's review of our films* (`films/channel-review/review/`). **Rules:** a news hook is in the first 30 seconds and the title, never minute five; an open question isn't interrupted
  by another country (those lines go together near the end); no still picture over 2 seconds, even for "I'll wait"; one contrast between two states, not a tour; cautions one at a time.
- *Private names hide in source quotes.* `claims.csv` is public. **Rule:** quotes say [the owner].

**24 DEC 2026, film 2**
- *"Why is some noise there?"* Loudness passed; nobody had measured the pauses. **Rule:** §12, and Gemini hears every mix alone, without the picture.
- *Scenes were clear and still looked like toys.* I moved on when a shot was correct. **Rule:** §8.3's order and grading, from film 3 on.
- *Six lines read again, three won.* A new take isn't better because it's new. **Rule:** old and new go to Gemini shuffled, in place between their neighbours;
  `vo_patch.py` puts in only the winners. One recording with all the lines in it works.
- *A music track opened with 2 s of nothing* and left a hole at a cut. **Rule:** look at a track's first seconds before giving it an offset.
- *A runner hung 40 minutes in the join.* The shards are kept: download them and join here with `render_shards.mjs --join-only`.

**23 DEC 2026, first cuts of film 1**
- *One bad frame in the 4K.* At one camera angle the renderer stretched a photo over its whole triangle for a frame; the brightness test barely saw
  it. **Rule:** `glitch_scan.py` on every master and Short; big textured planes are tiled. A single bad frame is patched (its shard only), not a new render.
- *Shots froze near their end.* Shot-long moves used an in-out curve that dies away. **Rule:** `ease.drift` for any move as long as its shot;
  `cut_check.py` lists every hold.
- *Long runs of documents.* 37 seconds of one page. **Rule:** a page shows the words, then the picture shows what they do; no run over about 12 seconds.

**23 DEC 2026, before film 1**
- *An outside script can sound perfect and be false.* The voice-test text said an average HOA fee is $420. The Census Bureau's
  2024 figure is a **median of $135 a month** among owners who pay one. **Rule:** no line from any review or AI enters a script
  before its record is opened.
- *A story can turn after the headline.* The best HOA case lead was later reversed by the association. **Rule:** the latest status
  is the first thing to look for, not the last.

**Carried over from the earlier films, because they still apply**
- *Viewers who felt taught left.* Stakes first, few figures, no classroom voice.
- *Real footage beats drawings for everyday moments.* Never a still photo under a line about something moving.
- *Text-heavy frames read as an automated video.* Plan the footage before the graphics.
- *Lyria adds voices it was told not to.* Listen to every take.
- *Speech-to-text can't judge a mispronounced name.* Test the name alone and in its sentence.

## 17. Decisions

### 17.1 The owner's (23 DEC 2026)
0. Claude is the channel admin and decides with Gemini (§14.2, `CLAUDE.md`). 1. The channel becomes The Itemized Bill: household bills and money math. 2. Voice: Dave. 3. First three films, in order: HOA
fees; Where $100,000 Goes; health insurance denials. 4. Docs, brand and repo first, then the film.
Earlier and still standing: renders on GitHub's runners (18 at most); no fixed length; polished only; the newest Eleven vN model.

### 17.2 Open
- Done 23 DEC 2026: name, handle, picture, banner, description and keywords live; the three earlier films unlisted (owner).
- Trademark search for the name: not done. YouTube handle and `theitemizedbill.com` looked free on 23 DEC 2026.
- The commercial licence of the owner's ElevenLabs plan.
- **After three films:** compare impressions, click-through and minutes watched, then keep, adjust or stop.

### 17.3 The first three films
**Films 4 to 6 (26 DEC 2026, admin decision with Gemini):** mortgage escrow; property tax on paid-off homes; hospital bills (demand checked again first).

**Order now (23 DEC 2026, admin decision with Gemini):** 1. HOA fees. 2. Electric bills and data centers. 3. Home insurance dropped after a
roof photo. The other two below stay on the list. *Why:* checked view counts, `films/next-films/review/gemini_topic-pick_check.md`.

Everything here is a **lead**. Open the record before using any of it. Demand is from `yt_demand.py`, US, 23 DEC 2026.

**1. HOA fees.** (Current brief: `films/hoa-fees/brief.md`; it replaces the case lead below.) Demand: 580K views in 7 months, 542K in 2 weeks, 437K in 10 days for the strongest recent long videos.
- Opened: Census Bureau, 2024 ACS: 21.6M of 86.6M owner households pay a condo or HOA fee; median $135 a month; 26% pay under $50;
  about 3M pay over $500 (census.gov/library/stories/2025/09/condo-hoa-fees.html).
- Opened: Arizona A.R.S. 33-1807: foreclosure only after 18 months or $10,000 of delinquency; the board must offer a reasonable
  payment plan (azleg.gov/ars/33/01807.htm).
- Case lead, one outlet: a Mesa, Arizona owner, $977 at first, a $6,579 judgment, a sale at auction to the association, then
  **the association reversed course and the owner stays**. Needs the court file and the association's side. Private person: §9.3.
- UK bridge: leasehold service charges. Form to try: one case in order.

**2. Where $100,000 Goes.** Demand: 3.5M (3 years old), 66K recent. Official statistics only; nobody accused; the most visual.
Form to try: a budget poured out until it is empty.

**3. Health insurance denials.** Demand: 786K in 7 months. The strictest fairness pass, no medical advice. Form to try: one
claim's path through the system.

**Weaker on demand, kept for later:** subscriptions that resist cancelling (125K in 6 days, one political channel), dealer fees,
shrinkflation, airline overbooking, rent-setting software, long car loans, ticket fees.
