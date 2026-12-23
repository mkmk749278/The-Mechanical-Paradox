---

## repo: The-Mechanical-Paradox slug: hoa-fees task_type: cut-audit completed_ist: 2026-12-23 18:27 IST verdict: QUESTION

**One-sentence answer:** I cannot watch or listen to `hoa-fees_720p_v2.mp4` (`262.5 MB`) because my Google Drive download tool enforces a hard `10 MB` file-size limit, so I am returning `verdict: QUESTION` to request an unlisted YouTube URL or `<10 MB` Drive proxy/segments before completing the full visual and audio cut-audit.

## Findings (most important first)

1. **Blocker — `hoa-fees_720p_v2.mp4` cannot be opened (`275,277,655` bytes / `262.5 MB`):**

   - Link: [https\://drive.google.com/file/d/13bkk9I19_X53P6UQ2DssrFxfR7GJ5qEi/view](https://drive.google.com/file/d/13bkk9I19_X53P6UQ2DssrFxfR7GJ5qEi/view)
   - Attempting to download the file returned `File too large for download, over limit of 10 MB.` Checking the same renders folder showed only `hoa-fees_720p_v1.mp4` (`228,751,240` bytes / `218.2 MB`) alongside it—no smaller proxy or segmented files exist there.
   - **How to unblock the full cut-audit:**
     - **Option A (preferred for full eyes + ears review):** Upload `hoa-fees_720p_v2.mp4` as an **unlisted YouTube video** and link the YouTube URL in the next `to_gemini.md` round.
     - **Option B (Drive-only):** Export a low-bitrate review proxy under `9.5 MB` (e.g., 360p/480p H.264/H.265) or split the 7:33 cut into sequential `<9 MB` MP4 segments (e.g., ~90–120 seconds each) and link them in `to_gemini.md`.



2. **Spoken-line clarity watchpoint (`narration_timecodes.txt`, line 24, `1:22.4`):**

   - Link: [https\://drive.google.com/file/d/1ipN2zet7_TdOgPeQxvfpxc4xWWH1ls7k/view](https://drive.google.com/file/d/1ipN2zet7_TdOgPeQxvfpxc4xWWH1ls7k/view)
   - Line 24 reads `"The total to collect from owners, two million, seventy thousand dollars"` (`$2,070,000`), followed at `1:27.0` by `"ninety thousand a year"` (`$90,000`) to yield `23`.
   - Because `"two million, seventy thousand"` is easy to mishear as `$2.7M` on a TV or phone (in fact, Drive's auto-transcript snippet misheard it as `$2,70,000`), the on-screen `$2,070,000` figure at `1:22.4–1:34.2` needs to be unmistakable on both Denise's TV and Marcus's phone. I will verify the actual on-screen typography once the video can be opened.



3. **Thumbnail review (`thumb_b_158_2500.jpg`):**

   - Link: [https\://drive.google.com/file/d/1aGryiVFhXafQXlsl2uGX-BtmgBrrHs6q/view](https://drive.google.com/file/d/1aGryiVFhXafQXlsl2uGX-BtmgBrrHs6q/view)
   - White HOA bill paper on dark green background; bold black `MONTHLY HOA FEE`, `$158` crossed out with a red slash, and an angled yellow strip with bold black `$2,500` and a red `*`.
   - **Legibility & alignment:** Strong contrast and fast visual hierarchy for both Denise (TV across the room) and Marcus (phone). The `$158` → `$2,500` contrast matches the title (`"HOA Fees From $158 to $2,500: Who Pays, and Who's Exempt"`).
   - **Minor watchpoint:** The red asterisk `*` beside `$2,500` is small enough that at mobile feed size it may read as a stray red dot rather than a deliberate footnote cue; worth checking at phone-feed scale or nudging slightly bolder if you want viewers to spot the "small print" tease.

## What to keep (from the files I could open)

- **Hook pacing and structure (`narration_timecodes.txt`, `0:00.0–0:30.6`):** Tight 2.5–5.5 second beats that open with the shock figure (`$2,500 a month`), immediately rule out mortgage (`0:03.3`), anchor the 5-year jump (`$158`, `0:07.6`), reveal the 56-of-80 lot concentration (`0:12.7–0:18.2`) and the exemption line (`0:20.5`), then widen to HOA fee / condo fee / service charge at `0:26.1` so both Denise (HOA owner) and Marcus (renter) stay hooked.
- **Ending teaser (`narration_timecodes.txt`, `7:16.6–7:19.5`):** `"Next time, a bill you get every month. And a charge on it that isn't for the power you used."` Clean, curiosity-driven handoff to the next film (electric/utility bill) without sounding salesy.
- **Thumbnail visual clarity (`thumb_b_158_2500.jpg`):** Clean single-object bill layout with zero clutter and instant `$158` → `$2,500` contrast.

## What I could not open or check

- **Unopened file:** `hoa-fees_720p_v2.mp4` (`https://drive.google.com/file/d/13bkk9I19_X53P6UQ2DssrFxfR7GJ5qEi/view`, `262.5 MB`, blocked by the `10 MB` Drive download cap).
- **Unchecked audit items (deferred until a playable link or `<10 MB` proxy/segments are provided):**
  - Second-by-second visual review of the first 30 seconds and weakest visual second (`a`).
  - Fairness/overstatement check of every picture and on-screen line against the voice (`b`).
  - One-pass clarity of the jury box (`3:31` and `3:37`), dark houses (`2:24`), and neighbourhood model (`c`).
  - Visual/audio ending impact (`d`).
  - Denise (TV) and Marcus (phone) drop-off points (`1`), picture-to-word sync (`2`), slide-like visuals or holds over 2 seconds (`3`), small text / figure mismatches / missing `ILLUSTRATION` or `EXAMPLE FIGURES` labels (`4`), music-against-voice mix (`5`), top three shareable visual moments (`6`), and ranked timestamped fix list (`7`).

## How sure I am

- **High confidence (100%):** On the `10 MB` Drive download blocker and on every observation grounded in `narration_timecodes.txt` and `thumb_b_158_2500.jpg`.
- **Not checked (0%):** Everything inside `hoa-fees_720p_v2.mp4` (video frames, on-screen text, timing, and audio/music mix)—no guesses made from memory.
