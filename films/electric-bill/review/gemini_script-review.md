---
repo: The-Mechanical-Paradox
slug: electric-bill
task_type: script-review
completed_ist: 2026-12-23 22:18 IST
verdict: FIXES_REQUIRED
---

Strong, fair, dead-on Dave script that earns its closing line, needing only light tightening around raw megawatt numbers, a faster payoff for non-PJM viewers, and one line on whether switching suppliers avoids the charge.

---

## Scores (1 to 10)
- **Hold:** **8 / 10** (sharp opening and ending; mild middle drag for non-PJM viewers during the multi-auction megawatt stretch)
- **Clarity:** **8 / 10** (fire-station analogy and bill-guide reveal are crystal clear; `"one megawatt, for one day"` and raw megawatt totals float without scale)
- **Fairness:** **9 / 10** (genuinely steelmans the data-center case and names other drivers without single-villain outrage)
- **Wish to share:** **8 / 10** (highly quotable closing line and fire-station analogy; a 30-second middle trim pushes this to 9)

---

## 1. Three-Viewer Read

### Denise (52, Phoenix, TV — outside PJM)
- **Where she drifts:**
  - `"The grid operator is called P.J.M. It runs the grid for sixty-seven million people, from New Jersey to Illinois."` → followed by Maryland, Virginia, and Ohio. She was promised `"You're probably paying for the same thing"` at 0:30, then waits nearly six minutes before hearing anything outside PJM—and even then, regulated-monopoly states like Arizona aren't mentioned by mechanism, only Florida and the U.K.
- **What she says to a friend afterwards:** *"Did you know part of your electric bill is paying power plants to sit on standby like a fire station—and back East, bills jumped \$27 a month largely because they're pricing in data centers that aren't even built yet?"*

### Marcus (38, Atlanta, phone — outside PJM)
- **Where he drifts or scrolls away:**
  - `"For eight years, the price moved around. A hundred and sixty-five dollars at the top. Twenty-nine at the bottom. That's for one megawatt, for one day."` — On a phone, `"one megawatt, for one day"` has no human scale, so `\$29` to `\$270` feels abstract until Maryland's `\$10–\$21/month` arrives later.
  - `"More than sixteen thousand megawatts short of what it says it needs."` — Second huge megawatt figure after `21,000 megawatts`, still with no plain-English scale comparison.
- **What he says to a friend afterwards:** *"Your power bill hides a standby fee inside the supply line—and three-quarters of the data-center demand pushing it up isn't even plugged in yet."*

### Alan (63, Leeds, TV)
- **Where he drifts:**
  - `"In Virginia, from January first, the biggest power users get a class of their own... Ohio ordered special terms for data centers, too."` — After New Jersey, PJM, and Maryland, two more US states right before the single-sentence U.K. mention makes it feel heavily US-local, and the `"supply / generation / price to compare"` bill walkthrough doesn't match a U.K. bill's layout (unit rate + standing charge under the price cap).
- **What he says to a friend afterwards:** *"Watched a refreshingly calm breakdown of why US electric bills jumped \$27—they're paying standby fees for future data centres, and our U.K. energy price cap has a capacity market baked into it the same way."*

---

## 2. First 45 Seconds Check

**Verdict:** Keeps the title's promise immediately (`\$156` → `\$183`, same `650 kWh`, `+\$27`, charge inside `supply` without its own line) and opens a clean question (`"So let's open the line."`).

**One weak line to tighten:**
- **Current:** `"If you live somewhere else, stay with me. You're probably paying for the same thing. It just goes by another name."`
- **Why:** `"stay with me"` sounds slightly like a YouTube retention plea rather than dry Dave.
- **Better:** `"Live outside those thirteen states? Your utility still pays power plants to sit on standby—it just folds the cost into a different line."`

---

## 3. Lines That Sound Written, Taught, or Unclear on One Listen (Word-for-Word Replacements)

1. **Stiff small-print transition**
   - **Current:** `"The energy charge, the capacity charge, and the cost of moving it all. They're listed separately here, but, it says, they're combined on customer bills."`
   - **Replacement:** `"Energy, capacity, and moving the power. The guide lists all three separately—then adds one quiet note: on your actual bill, they're lumped together."`
2. **Unanchored wholesale megawatt-day unit**
   - **Current:** `"For eight years, the price moved around. A hundred and sixty-five dollars at the top. Twenty-nine at the bottom. That's for one megawatt, for one day."`
   - **Replacement:** `"For eight years, that wholesale standby price moved between twenty-nine dollars and a hundred and sixty-five—the daily fee per megawatt of power kept on call."`
3. **Slightly ambiguous auction year**
   - **Current:** `"Then came the auction for twenty twenty-five. From twenty-nine dollars, to two hundred and seventy."`
   - **Replacement:** `"Then came the auction covering summer twenty twenty-five. The price jumped from twenty-nine dollars to two hundred and seventy."`
4. **Raw megawatt forecast without instant ratio**
   - **Current:** `"Look at the auction held this July. The forecast behind it had more than twenty-one thousand megawatts of data centers in it. And how much of that was already running? About five thousand."`
   - **Replacement:** `"Look at the auction held this July. The forecast penciled in more than twenty-one thousand megawatts of data centers. How much of that was actually plugged in and running? About five thousand—less than a quarter."`
5. **Consultant-PDF double negative**
   - **Current:** `"The same study also says the risk is not absent."`
   - **Replacement:** `"Even that study admits the risk to home bills is still real."`
6. **Unanchored December shortfall**
   - **Current:** `"More than sixteen thousand megawatts short of what it says it needs."`
   - **Replacement:** `"More than sixteen thousand megawatts short—more than three times all the data centers that were actually running in that July forecast."` *(Uses only figures already in the script.)*

---

## 4. Fairness Check (Data Center Engineer Test)

- **Overall:** A data center engineer would call this **unusually fair**. You steelman load growth spreading fixed wire costs, cite both the national lab's 6-year study and the industry study, list fuel/old wires/storms/auction rules, and frame the issue as `"not one villain. It's one question."`
- **One subtle clarification that makes it even fairer:**
  - At `"And where does the money go? To the plants that promise to be ready. Almost all of them are already standing."`, add one half-beat: `"Not to the data centers—to the power plants already standing."` That prevents viewers from mistakenly thinking the `\$29 billion` is a check written to tech companies rather than windfall revenue to existing generators.
- **No line blames one party beyond what the script's own sourced facts support.**

---

## 5. What 30 Seconds to Cut & What Is Missing (Comment Magnet Check)

### 30 Seconds to Cut
- Tighten the middle repetition in two spots (~25–30 seconds saved):
  1. Condense `"Ten times higher? Almost. But be careful with that jump. Twenty-nine was the lowest price in all those years, so anything after it looks huge. But two hundred and seventy was still the highest of the lot. And the next one was higher. So was the one after that."` down to: `"Almost ten times higher—though twenty-nine was an eight-year low, so don't get fooled by the multiplier. Still, two hundred and seventy was a record. And the next two auctions went even higher."`
  2. Condense `"The industry paid for a study of its own. It found no evidence that data centers have been pushing up home bills. The same study also says the risk is not absent."` into one crisp line: `"An industry-funded study found no proof data centers pushed up home bills—though even it admits the risk is real."`

### What Is Missing (Questions Viewers Will Ask in the Comments)
1. **"Can I just switch electric suppliers to dodge this?"** — One dry sentence inside the bill-check section (`"And switching to a third-party supplier usually won't dodge it—they pay the same auction price too."`) saves hundreds of frustrated comments.
2. **"Why don't they just build more power plants if prices hit the cap four times?"** — One short sentence right after `"brand new plants were less than one percent"` (`"Power plants take years to permit and connect; the auction resets in months."`).
3. **One-line bridge for regulated non-PJM US states (Phoenix/Atlanta):** Right beside Florida and the U.K., add `"and in regulated states, standby plants show up through regular utility rate cases"` so Denise and Marcus see their own system named.

---

## 6. Two 25-Second Shorts (Standalone Moments)

1. **Short 1 — "The Fire Station on Your Electric Bill"**
   - Hook (3s): `"Same 650 kilowatt-hours, twenty-seven dollars more—and the charge isn't even printed on your bill."`
   - Body (17s): `"Think of a fire station. You don't only pay when there's a fire. You pay for the crew to be there, all night, in case. Capacity is that, for power plants. It's there for the hottest afternoon of the year, when everybody's air conditioning is on."`
   - Closer (5s): `"You always thought that bill was for the power you used. Part of it is for the power somebody might need."`

2. **Short 2 — "Paying Now for Data Centers That Aren't Built Yet"**
   - Hook (4s): `"Here's the part of the electric-bill math I had to read twice."`
   - Body (16s): `"In July's power auction, the forecast penciled in twenty-one thousand megawatts of data centers. How much was actually running? About five thousand. Three-quarters was growth still to come—yet the price gets set on the forecast."`
   - Closer (5s): `"And where does the money go? Less than one percent went to brand-new power plants."`

---

## What to Keep
- Keep the **two-bill cold open** (`\$156` → `\$183`, `650 kWh`), the **utility guide page-3 note-5 reveal**, the **fire-station analogy**, the **data-center steelman**, and the **final two lines** (`"You always thought that bill was for the power you used. Part of it is for the power somebody might need."` + the roof-photo tease). All five are peak *The Itemized Bill*.

## What Could Not Be Opened or Checked
- Per instructions, underlying claims and sources were not re-researched or re-opened; this review evaluates spoken clarity, pacing, viewer retention, and fairness strictly from the provided script text.

## Confidence
**High** across all six editorial points and scores.
