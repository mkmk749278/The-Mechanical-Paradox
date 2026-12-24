---

## repo: The-Mechanical-Paradox slug: electric-bill task_type: fresh-facts completed_ist: 2026-12-24 16:00 IST verdict: FIXES_REQUIRED

# Fresh-Facts Check: electric-bill (24 Dec 2026)

## 1. One-sentence answer

Most core claims hold on 24 Dec 2026—no FERC ruling in `EL27-21`, no ACC vote on reopening APS, no revision to the 22 Dec PJM auction numbers, and H.R. 2347 was signed on 3 Dec 2026—but **fixes are required** because APS announced on **23 Dec 2026** that the final residential rate increase is **9.6%** (not **10%–11%**) and `claims.csv` `E38` counts **four** consumer advocates instead of **five**.

## 2. Findings (most important first)

### 1. Arizona / APS: Final residential hike announced 23 Dec 2026 is **9.6%**, not **10%–11%** — **FIX REQUIRED**

- **Affected**: `E47` (`claims.csv`), `vo.txt` (~4:44, *"For homes, it was expected to be between ten and eleven percent."*)
- **What changed**: On Wednesday, **23 Dec 2026**, APS formally filed/announced the calculated bill impacts from the ACC's 3–2 vote (taken 17 Dec 2026, Docket `E-01345A-25-0105`): the **residential net impact is expected to be 9.6%** (while the extra-large high load factor commercial class faces an increase of roughly **43%**). Consumer advocate Diane Brown (Arizona PIRG) noted APS's filing does not clarify whether charges such as the basic service charge are included.
- **Reopen status (`E51`, `vo.txt` ~4:48)**: The ACC has **not** acted on Commissioner René Lopez's 22 Dec 2026 letter requesting to reopen the case and discuss it at the next meeting. On **23 Dec 2026**, APS wrote to the ACC opposing reopening (*"reopening the proceeding is unnecessary"*). Unless the reshaped commission acts in January (when Democrats Clara Pratte and Jonathon Hill replace departing Commissioners Nick Myers and Kevin Thompson), the new rates still take effect **1 Jan 2027**.
- **Action**: Update `vo.txt` (~4:44) and `E47` from *"between ten and eleven percent"* to **9.6%** (APS's 23 Dec 2026 calculated net residential impact), and optionally note APS's 23 Dec opposition to reopening in `claims.csv` `E51`.
- **Sources**:
  - 12News (23 Dec 2026, updated 5:53 PM MST): [https\://www.12news.com/article/news/local/arizona/aps-reveals-how-much-more-customers-will-pay-on-electric-bills-in-arizona/75-b206fa42-186d-4df6-afca-27e695f78208](https://www.12news.com/article/news/local/arizona/aps-reveals-how-much-more-customers-will-pay-on-electric-bills-in-arizona/75-b206fa42-186d-4df6-afca-27e695f78208)
  - KTAR News (22 Dec 2026, updated 23 Dec 2026): [https\://ktar.com/arizona-news/aps-rate-hike-lopez-reopen-case](https://ktar.com/arizona-news/aps-rate-hike-lopez-reopen-case)
  - ACC Meeting Notice (1 Dec 2026, Docket `E-01345A-25-0105`): [http\://azcc.gov/news/home/2026/12/01/acc-to-vote-on-aps-rate-case-at-december-17--2026-open-meeting](http://azcc.gov/news/home/2026/12/01/acc-to-vote-on-aps-rate-case-at-december-17--2026-open-meeting)

### 2. `claims.csv` `E38` says **four** consumer advocates filed `EL27-21`; the record shows **five** — **FIX REQUIRED (if on screen)**

- **Affected**: `E38` (`claims.csv`, marked `on_screen = yes`: *"Four consumer advocates filed a complaint asking to postpone the December auction"*). Note: `vo.txt` does not state a count.
- **Primary record**: Both FERC's Pending Complaints table and Monitoring Analytics' 17 Dec 2026 comments list **five** joint complainants: (1) Office of the Ohio Consumers' Counsel, (2) Maryland Office of People's Counsel, (3) Pennsylvania Office of Consumer Advocate, (4) Delaware Division of the Public Advocate, and (5) Illinois Citizens Utility Board.
- **Action**: If any on-screen card or graphic displays *"Four consumer advocates"*, change it to **five** and update `E38`.
- **Sources**:
  - FERC Pending Complaints (updated 16 Dec 2026): [https\://www.ferc.gov/complaints/pending-complaints](https://www.ferc.gov/complaints/pending-complaints)
  - Monitoring Analytics Comments in `EL27-21-000` (17 Dec 2026, p. 1): [https\://www.monitoringanalytics.com/filings/2026/IMM_Comments_Docket_No_EL27-21_20261217.pdf](https://www.monitoringanalytics.com/filings/2026/IMM_Comments_Docket_No_EL27-21_20261217.pdf)

### 3. FERC Docket `EL27-21`: Still **no ruling or order** as of 24 Dec 2026 (plus a new PJM complaint `EL27-27-000`)

- **Affected**: `E20`, `E38`, `E39`, `E40`, `vo.txt` (~3:35, *"As we finished this, there was no ruling."*), `package.md` description.
- **Status**: `EL27-21-000` remains pending on FERC's docket with filings through 17 Dec 2026 (including PJM's answer and the IMM's comments) and a 21 Dec 2026 Federal Register ex parte communications notice. No Commission order has been issued; FERC's next Open Meeting is **21 Jan 2027**.
- **Related 30-day development (context only)**: On **16 Dec 2026**, Pennsylvania Governor Josh Shapiro, the Commonwealth of Pennsylvania, et al. filed a separate complaint against PJM (`EL27-27-000`), noticed in the Federal Register Public Inspection on 23 Dec 2026 with comments due **8 Jan 2027**. This does not invalidate `vo.txt`, which focuses on the consumer advocates / IMM dispute in `EL27-21`.
- **Sources**:
  - FERC Pending Complaints (16 Dec 2026): [https\://www.ferc.gov/complaints/pending-complaints](https://www.ferc.gov/complaints/pending-complaints)
  - FERC eLibrary Docket Sheet `EL27-21-000` (18 Dec 2026): [https\://elibrary.ferc.gov/eLibrary/docketsheet?docket_number=EL27-21\&sub_docket=000](https://elibrary.ferc.gov/eLibrary/docketsheet?docket_number=EL27-21&sub_docket=000)
  - Federal Register Notice of Complaint (8 Dec 2026): [https\://www.federalregister.gov/documents/2026/12/08/2026-24850/the-office-of-the-ohio-consumers-counsel-maryland-office-of-peoples-counsel-pennsylvania-office-of](https://www.federalregister.gov/documents/2026/12/08/2026-24850/the-office-of-the-ohio-consumers-counsel-maryland-office-of-peoples-counsel-pennsylvania-office-of)
  - Federal Register Ex Parte Notice listing `EL27-21-000` (21 Dec 2026): [https\://www.govinfo.gov/content/pkg/FR-2026-12-21/html/2026-25851.htm](https://www.govinfo.gov/content/pkg/FR-2026-12-21/html/2026-25851.htm)
  - Federal Register Public Inspection Notice for `EL27-27-000` (23 Dec 2026): [https\://public-inspection.federalregister.gov/2026-26313.pdf](https://public-inspection.federalregister.gov/2026-26313.pdf)

### 4. 22 Dec 2026 PJM 2029/2030 BRA Result: **No correction or new reading** — all film figures confirmed

- **Affected**: `E16`, `E17`, `E18`, `E19`, `E20`, `E52`, `vo.txt` (~2:50 and ~4:25).
- **Status**: PJM's official 22 Dec 2026 report remains unchanged as of 24 Dec 2026 and directly confirms every figure in the film:
  - Clearing price: **\$337.83/MW-day** UCAP across RTO and all LDAs (4th consecutive cap; 0 constrained LDAs).
  - Cleared UCAP: **131,466.2 MW** (total cleared MW × price = **\$16.2B**).
  - Shortfall: **16,313.3 MW** UCAP below the RTO Reliability Requirement; **8.0%** total RTO reserve margin (including FRR) / **7.1%** RPM-only vs. **20.4%** target IRM.
  - New generation: **1,028.4 MW** UCAP new generation (**0.78%**, under 1% of 131,466.2 MW) plus **315.3 MW** uprates (**1,343.7 MW** combined).
- **Sources**:
  - PJM 2029/2030 Base Residual Auction Report (22 Dec 2026): [https\://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf](https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf)
  - EMT Pilot summary confirming figures (23 Dec 2026): [https\://emtpilot.com/insights/pjm-2029-2030-bra-results-337-83-cap-16313-mw-shortfall-elcc-byog-emt](https://emtpilot.com/insights/pjm-2029-2030-bra-results-337-83-cap-16313-mw-shortfall-elcc-byog-emt)

### 5. H.R. 2347 / FPA Section 229: **Signed 3 Dec 2026 confirmed**; FERC named an implementation advisor on 17 Dec 2026; no Section 229 guidance or lawsuit yet

- **Affected**: `E41`, `E50`, `vo.txt` (~5:07–5:35).
- **Status**:
  - **Signed 3 Dec 2026**: Confirmed by primary White House statement (3 Dec 2026) signing `H.R. 2347`, the *Bipartisan American Affordability and Jobs Act of 2026* (BAAJA), into law. Enrolled text (`BILLS-119hr2347enr`) is live on GovInfo (Division B, Title I, Sec. 2107 *Ratepayer protection*, adding FPA Section 229).
  - **FERC action**: On **17 Dec 2026**, FERC Chairman Laura V. Swett named **Michael Haddad** as Special Advisor for BAAJA Implementation. No formal FERC rulemaking or written guidance on Section 229 has been issued yet (legal advisories note FERC/CEQ rulemakings will roll out over 18 months).
  - **Legal challenges**: No lawsuit specifically challenging FPA Section 229 / ratepayer protection surfaced as of 24 Dec 2026 (early litigation disputes noted by Arnold & Porter on 17 Dec 2026 concern retroactivity of BAAJA's permitting provisions, not Section 229).
- **Sources**:
  - White House Statement (3 Dec 2026): [https\://www.whitehouse.gov/briefings-statements/2026/12/congressional-bill-h-r-2347-signed-into-law/](https://www.whitehouse.gov/briefings-statements/2026/12/congressional-bill-h-r-2347-signed-into-law/)
  - Enrolled Bill Text on GovInfo (3 Dec 2026): [https\://www.govinfo.gov/content/pkg/BILLS-119hr2347enr/html/BILLS-119hr2347enr.htm](https://www.govinfo.gov/content/pkg/BILLS-119hr2347enr/html/BILLS-119hr2347enr.htm)
  - FERC News Release (17 Dec 2026): [https\://www.ferc.gov/news-events/news/ferc-chairman-names-baaja-implementation-advisor](https://www.ferc.gov/news-events/news/ferc-chairman-names-baaja-implementation-advisor)
  - Arnold & Porter Advisory (17 Dec 2026): [https\://www.arnoldporter.com/en/perspectives/advisories/2026/12/the-bipartisan-american-affordability-and-jobs-act-new-permitting-paradigm-starts-now](https://www.arnoldporter.com/en/perspectives/advisories/2026/12/the-bipartisan-american-affordability-and-jobs-act-new-permitting-paradigm-starts-now)
  - Legal 500 / Simpson Thacher Analysis (21 Dec 2026): [https\://www.legal500.com/intelligence/united-states/environment/congress-passes-the-bipartisan-american-affordability-and-jobs-act-of-2026-overhauling-federal-permitting-creating-damages-remedies-against-bad-faith-agency-action-and-reshaping-transmission-siting-and-data-center-cost-allocation](https://www.legal500.com/intelligence/united-states/environment/congress-passes-the-bipartisan-american-affordability-and-jobs-act-of-2026-overhauling-federal-permitting-creating-damages-remedies-against-bad-faith-agency-action-and-reshaping-transmission-siting-and-data-center-cost-allocation)

### 6. Secondary 30-day check (24 Nov – 24 Dec 2026) & `"now"` / `"still"` audit

- **UK Ofgem Energy Price Cap (`E26`, `vo.txt` ~1:45)**: On **25 Nov 2026**, Ofgem announced that the **1 Jan – 31 Mar 2027** price cap will rise **26%** to **£2,166/yr** (up from £1,723/yr). The capacity market remains inside the wholesale allowance, so `vo.txt` (*"And in Great Britain, it's tucked inside the energy price cap"*) remains accurate, and the Apr–Jun 2026 PDF linked in `package.md` is still live. (Source: [https\://www.ofgem.gov.uk/press-release/energy-price-cap-rise-26-january-2027](https://www.ofgem.gov.uk/press-release/energy-price-cap-rise-26-january-2027))
- **Dominion Energy Virginia GS-5 (`E21`, Case `PUR-2025-00058`)**: Still scheduled to take effect **1 Jan 2027** with the exact terms in `E21` (25 MW+, 14-year contracts, 85% distribution/transmission minimums, 60% generation minimum). Confirmed 21 Dec 2026: [https\://virginiasolar.org/education-hub/dominion-january-2027-rate-increase-gs5-data-centers](https://virginiasolar.org/education-hub/dominion-january-2027-rate-increase-gs5-data-centers)
- **Georgia Power (`E35`) & Conemaugh coal plant (`E55`)**: No reversal or change surfaced in the last 30 days.
- **Every `"now"` and `"still"` in `vo.txt` checked as of 24 Dec 2026**:
  - *"And it's **still** happening. The newest price came out on December twenty-second."* (~2:50, `E16`) — **True.**
  - *"By the watchdog's count, the other six were **still** to come."* (~3:15, `E44`) — **True** (`16,821.6 / 27,604.0 = 60.9%`).
  - *"It wants the auction run again, without the data centers **still** to come."* (~3:25, `E39`) — **True.**
  - *"**Now**, the data centers have an answer, and it's a fair one."* (~3:41) — Transitional phrasing, not a temporal claim; **OK.**
  - *"A conservation group says homes are **still** picking up part of their tab."* (~4:58, `E49`) — **True.**
  - *"But that's **still** about twenty-four dollars more than where we started."* (~6:10, `E01` + `E33`) — **True.**

### 7. Dead-link check on all 13 URLs in `package.md`

- **11 of 13 verified LIVE directly**:
  1. `https://www.nj.gov/bpu/newsroom/2024/approved/20250212.html` — **LIVE**
  2. `https://www.nj.gov/bpu/newsroom/2026/approved/20260212.html` — **LIVE**
  3. `https://nj.gov/bpu/pdf/reports/AN_INVESTIGATION_OF_PJMs_CAPACITY_MARKET_FINAL_8.12.26.pdf` — **LIVE**
  4. `https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf` — **LIVE**
  5. `https://www.monitoringanalytics.com/reports/Reports/2026/IMM_Analysis_of_the_20282029_RPM_Base_Residual_Auction_Part_A_20261030.pdf` — **LIVE**
  6. `https://www.monitoringanalytics.com/filings/2026/IMM_Comments_Docket_No_EL27-21_20261217.pdf` — **LIVE**
  7. `https://www.datacentercoalition.org/cpages/e3-energy-white-paper` — **LIVE**
  8. `https://www.govinfo.gov/content/pkg/BILLS-119hr2347enr/html/BILLS-119hr2347enr.htm` — **LIVE**
  9. `https://www.ofgem.gov.uk/sites/default/files/2026-02/Summary-of-changes-to-energy-price-cap-1-April-to-30-June-2026.pdf` — **LIVE**
  10. `https://www.gpb.org/news/2023/12/19/regulators-approve-deal-pay-for-georgia-powers-new-nuclear-reactors` — **LIVE**
  11. `https://creativecommons.org/licenses/by-sa/3.0/` — **LIVE** (note: automated text fetch returned `BY-ND 3.0` boilerplate, likely a crawler quirk; URL itself is the standard CC BY-SA 3.0 canonical path).
- **2 of 13 could not be fetched directly** (see Section 4):
  - `https://www.pjm.com/-/media/DotCom/documents/ferc/filings/2026/20261217-el27-21-000.pdf`
  - `https://www.azfamily.com/2026/12/18/arizona-regulators-approve-aps-rate-increase-after-nearly-15-hour-meeting/`

## 3. What to keep

- **All PJM 2029/2030 BRA figures (`E16`–`E20`, `E52`)**: `$337.83/MW-day`, 4th straight cap, `131,466.2 MW` cleared, `16,313 MW` short, `8.0%` vs `20.4%` reserve margin, under 1% new generation (`1,028.4 MW`).
- **FERC `EL27-21` line (`vo.txt` ~3:35)**: *"As we finished this, there was no ruling."* Still accurate on 24 Dec 2026 (re-check on release day and after the 21 Jan 2027 FERC Open Meeting).
- **H.R. 2347 / FPA Section 229 lines (`E41`, `E50`, `vo.txt` ~5:07–5:35)**: Signed 3 Dec 2026; covers new data centers; state-approved arrangements stand; no change to how PJM's auction sets its price.
- **New Jersey, Georgia, Great Britain, Virginia GS-5, and IMM `$29.4B` / `4 parts in 10` lines**: All confirmed current as of 24 Dec 2026.
- **Arizona reopen line (`E51`, `vo.txt` ~4:48)**: *"Days later, one of the yes votes asked to reopen it."* Still accurate on 24 Dec 2026.

## 4. What could not be opened or checked

1. **`https://www.pjm.com/-/media/DotCom/documents/ferc/filings/2026/20261217-el27-21-000.pdf`** (`package.md` under `THE RECORDS`, `E40`/`E46`): Not yet indexed in web search and blocked from direct automated fetch. PJM's earlier 30 Nov 2026 preliminary answer in the same folder (`https://www.pjm.com/-/media/DotCom/documents/ferc/filings/2026/20261130-el27-21-000.pdf`) is indexed and live, and FERC's eLibrary docket sheet shows filings through 17 Dec 2026, so the 17 Dec PDF likely exists—**verify this URL manually in a browser before publishing**.
2. **`https://www.azfamily.com/2026/12/18/arizona-regulators-approve-aps-rate-increase-after-nearly-15-hour-meeting/`** (`package.md` under `REPORTING`, `E47`): Direct automated fetch was blocked by the site. Search confirmed the exact URL was shared on 18 Dec 2026 (including via AZFamily's own YouTube upload description), so it appears real, **but verify in a browser—or swap to the 23 Dec 2026 12News article (`https://www.12news.com/article/news/local/arizona/aps-reveals-how-much-more-customers-will-pay-on-electric-bills-in-arizona/75-b206fa42-186d-4df6-afca-27e695f78208`) which has the final 9.6% figure**.
3. **Interactive FERC eLibrary full filing list**: Only the search-indexed docket sheet snapshot (18 Dec 2026) and FERC's Pending Complaints table (16 Dec 2026) plus Federal Register notices through 23 Dec 2026 were accessible; a filing posted after 23 Dec 2026 afternoon EST could not be checked live inside eLibrary.

## 5. How sure you are

- **High confidence** on all four priority checks (`EL27-21` no ruling, APS 9.6% residential impact on 23 Dec 2026 and no ACC vote on reopening, PJM 2029/2030 BRA figures unchanged, H.R. 2347 signed 3 Dec 2026 with FERC naming an implementation advisor on 17 Dec 2026), on the `E38` five-vs-four complainant correction, and on the 11 directly verified `package.md` URLs.
- **Medium confidence** on the 2 unfetchable `package.md` URLs (`20261217-el27-21-000.pdf` and `azfamily.com`), which need a quick manual browser click before release.
