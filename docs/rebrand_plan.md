# Rebrand plan: from everyday physics to "where your money goes"

**Status, 23 DEC 2026: direction, name and pilot order accepted** (the owner sent back an outside review that accepts
them, with one change: the $100,000 film moves to second). Order: **HOA fees, Where $100,000 Goes, health insurance
denials.** Still open: the voice (test below), and the owner's go on the day for the public YouTube changes (renaming the
channel, unlisting the old films). Nothing on YouTube, in `CLAUDE.md` or in the playbook has changed yet. At relaunch the
rules move into those two files and this one is deleted.

## Recommendation
Rename the channel **The Itemized Bill**: *every charge, line by line.* Each film takes one bill an ordinary household
pays, and shows who gets each dollar, which rule allows it, and what the viewer can check on their own bill today.
First pilot: **HOA fees**. Judge the direction after three films, not one.

## Where we start (YouTube Data API, 23 DEC 2026)
2 subscribers, 285 views, 3 public films.

| Film | Published | Length | Views |
|---|---|---|---|
| How Trains Steer Without a Differential | 06 NOV 2026 | 6:25 | 252 |
| What Happens If an Elevator Cable Snaps? | 09 NOV 2026 | 7:11 | 10 |
| How Does a Seatbelt Know When to Lock? | 17 NOV 2026 | 6:42 | 23 |

There is almost no audience to lose. But three films is too small a sample to prove that the topic was the problem:
films 2 and 3 were barely shown at all. **A new name does not fix distribution by itself.**

## Demand (`scripts/yt_demand.py`, US, one main query per topic, 23 DEC 2026)
"Recent" means under 12 months old, over 50,000 views, in the first results page. It is a small snapshot, not a volume
figure.

| Topic | Search phrases | Biggest long video found | Recent proof |
|---|---|---|---|
| HOA fees | 26 | 580K | **580K (7 months), 542K (2 weeks), 437K (10 days)** |
| Health insurance denials | 34 | 786K | **786K (7 months), 158K (11 months)** |
| "$100K feels broke" | 31 | 3.5M (3 years) | 66K (9 months) |
| Subscriptions that resist cancelling | 18 | 125K | 125K (6 days; a US senator's channel) |
| Dealer fees | 27 | 2.2M (7 years) | 56K (5 months) |
| Shrinkflation | 32 | 3.5M (4 years) | none |
| Airline overbooking | 15 | 1.4M (7 years) | none |
| Rent-setting software | 20 | 332K | none |
| 84-month car loans | 37 | 7K | none |
| Ticket fees | 9 | under 100 | none |

## Three pilots
1. **HOA fees: "Your HOA Can Raise This Without Asking" (working title, to be checked).** The strongest recent demand.
   Follow one monthly fee through insurance, reserves, management and repairs. Records: state statutes, court files,
   association budgets. UK bridge: leasehold service charges. *Risk:* rules differ by state, and small associations are
   private people, so use only documented cases. *Lead, not verified:* a news headline, "He Owed His HOA $977. It Took
   His House and Bought It for $8,172" (moneytalksnews.com); find the court file first.
2. **"Where $100,000 Goes" (working title).** One salary poured through tax, housing, childcare, car and insurance
   until it is gone. Records: official US and UK statistics. *Lowest legal risk*, no company accused, and the most
   visual: real money stacks shrinking in 3D.
3. **Health insurance: "What Happens in the Hours After 'Denied'" (working title).** Follow one claim through the
   system. Records: federal regulator data, court filings, Senate reports. *Risk:* the best-funded companies and the
   most emotive topic; it needs the strictest fairness pass, and no medical advice.

**Timely reserve: cancelling Amazon Prime.** Search summaries of FTC pages say refunds are still being paid and a
top-up may follow after February 2027. Demand evidence is thin, so it is a news-hook film or a Short, not the opener.

Every title above is a hypothesis. No fact in this file may go into a film until its primary record has been opened.

## Name
| Name | Clash check (YouTube search page and handle, 23 DEC 2026) |
|---|---|
| **The Itemized Bill (recommended)** | no channel found with the name; `@theitemizedbill` returned "not found" |
| Rigged by Design | at least 4 channels, the largest 560 subscribers; also accuses before the evidence does |
| The Fine Print | at least 7 channels |
| The Real Price | at least 7 channels |
| Hidden Cost | at least 7 channels |
| Terms Apply / Priced In / Itemized | many small channels each |

Not checked: trademarks, domains, other platforms. Check them before the change. "Not found" suggests that the handle is
free; only YouTube's own form confirms it. YouTube allows two name changes in 14 days, and holds the old handle for 14.

## How it speaks
**A sharp-eyed friend sliding a bill across the table.** Calm, dry, slightly incredulous. The number is allowed to be
absurd; the voice never is.
- Say "you" and "your bill". Short spoken sentences. State the worst fact flatest, then leave a beat.
- **Two receipt checks a film:** a real line the viewer can find on their own bill. This is the comment engine.
- **The pinned comment asks for a story** ("What is the strangest line on your HOA bill?"), never "leave a comment".
- Never "completely legal", "scam" or a named sum without its record, state and date. The sample lines in the outside
  review ($420 a month, $11 of grass, foreclosure over $300 on a $400,000 home, $75 for a letter) are invented examples:
  **none may be used.**
- **Not adopted: one three-beat pattern repeated every 20–30 seconds.** Viewers hear a formula, and YouTube names
  template-like content as ineligible for monetization. Vary the rhythm; use the short-line, proof, twist shape two or
  three times a film.

## The voice (test, 23 DEC 2026)
Thirteen American male voices from the ElevenLabs library, measured on their short public previews (pitch, pitch range,
pace). Previews are 3–12 seconds, so this narrows the list; it does not choose the voice.

| Finalist | Pitch | Range | Pace | Why |
|---|---|---|---|---|
| **Jeremy B. - Casual, Warm, Natural** (first pick on paper) | 131 Hz | 12.8 st | 176 wpm | mid-register, the liveliest range of the thirteen |
| **Dave - Witty, Deadpan and Dry** | 127 Hz | 6.1 st | 162 wpm | the driest; may tire over ten minutes |
| **PJ - Casual Young Storyteller** | 152 Hz | 9.1 st | 173 wpm | youngest and brightest; may lack weight on hard facts |

- Passed over: the two most-used storyteller voices in the results (0.97 and 1.4 billion characters in a year), because
  viewers have heard them on many channels; Drew (listed with vocal fry); Nubee (180-day removal notice).
- Settings: Eleven v4, stability 0.50, similarity 0.75 for all three, so only the voice differs. Then the winner again at
  0.30–0.35, the review's suggestion, and keep the better take.
- **The API key in the sessions is on the free tier (10,000 characters).** Final narration comes from the owner's paid
  account; confirm that plan's commercial licence before the first film.

## The look and the format
- **Hero object:** a real bill in 3D that itemises itself, each line lifting off as its share of the money.
- **Every film must differ in form.** YouTube's monetization page lists as ineligible content that "looks like it's
  made with a template", including "templated storylines". So "How X Traps You" every week is a risk: one film follows
  a dollar, one follows a person's claim, one follows a clause through a courtroom.
- **Keep:** the pipeline, the review panels, claims checks, render rules and "polished only".
- **Length:** 8–12 minutes to start.
- **Comments:** end on something to check ("find this line on your own bill"), never on invented blame.

## What in the outside advice we should not rely on
- *"3x–5x more comments", "12.5%" and "16.7% breakout rates", CPM figures:* no source given. Treat them as unproven.
- *"Never an AI farm":* faceless channels are still at risk if the films look alike.
- *Leading with outrage:* it raises legal risk and a claim we cannot prove costs more than a dull title.

## Rules this direction adds
1. Name a company only from a regulator's or court's record. A complaint is an allegation; a settlement is not an
   admission, unless the record says so.
2. Give the company's side in the film. Ask for comment when a film centres on one company.
3. "Legal", "illegal", "scam" and "fraud" need a ruling behind them.
4. No personal financial, legal or medical advice. Say which country or state a rule applies in.
5. Prices and rates carry a date, and are checked again on release day.

## Steps after approval
1. Trademark, domain and handle check; the owner changes the name, handle and art in Studio.
2. New logo, banner and description; update `CLAUDE.md` and the playbook.
3. Old films: recommended **unlisted**, because physics viewers would confuse the new audience signal. Reversible.
4. The elevator Shorts are dropped, unless the owner wants to keep the physics films public.
5. Pilot 1 research and package; the owner approves the title and thumbnail before the script.
6. After three films, compare impressions, click-through and average minutes watched, then keep, adjust or stop.

## Risks
- A second channel splits production time with everything else already in progress. **One film every two to three weeks,
  done well, beats a weekly schedule we cannot hold.**
- Money topics compete with established presenters who have a face and an audience.
- The evidence base is US-heavy; the UK bridge must be real or left out.

## Sources
- Channel numbers: YouTube Data API, read 23 DEC 2026. Demand: `scripts/yt_demand.py`, same day.
- YouTube monetization policies (opened): https://support.google.com/youtube/answer/1311392?hl=en
- Name and handle limits (search summary, page not opened): https://support.google.com/youtube/answer/2657964?hl=en
- Amazon refunds (search summary; ftc.gov returned 404 to this session, so **not verified**):
  https://ftc.gov/news-events/news/press-releases/2026/09/ftc-announces-additional-payments-consumers-stemming-ftcs-amazon-prime-settlement
