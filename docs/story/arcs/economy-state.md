# Economy specialist: the state-led government

Branch `story/first-term-backbones`, real engine through `tests/routes/harness.ts` (scratch script in the appendix; the scratch folder is deleted). All figures are measured, not estimated. GDP is the sum of regional output (bn/month), FC in bn. Region order in every table: **Tekoku / Ibicuí / Mognagna / Tapira / Ibira**.

## 1. Verdict

The state-led line **works, and it is the easiest winning line in the game**. Played consistently, it ends the term with GDP +44.5% (quiet baseline +17.4%), population-weighted living conditions +16.8 (baseline +5.6), no arrears, a debt that only grows by the one Fund draw, and a **first-round re-election with 66% of the vote**. It is **not interesting yet**, because nothing pushes back:
- **Money never binds.** The Treasury ends with 587 bn unspent.
- **The costs are not enforced.** Business opinion is read by nothing and drifts back to −1. The Capital Party's hostility only closes the CP nomination. The Fund never reacts to the draw or to the tax rise. The engine has no inflation and no capital flight.
- **The signature reform loses.** The progressive tax reform makes the result *worse* on growth and votes and only adds cash nobody needs.

Several stretches of the calendar carry no decision that belongs to this line, Chapter 7 above all. Small tuning and four skeleton scenes (section 6) give each state-led lever a job and a visible price.

## 2. The plan played (route S, the main state-led line)

The harness picks the listed option; scenes not listed take the default exit. Whip deals: `term_budget` = OPP real concession (2 IPI) + CA deal + CP and NF personal appeals (3 PT); `tax_reform` = OPP small favour (1 IPI).

| Turn | Scene → decision | Depends on it? |
|---|---|---|
| 1.1 | `p1-panorama` → "No agreement until we've negotiated the budget" (`opp_price_1 = 4`) | no |
| 1.2 | `p1-treasury-briefing` → blame the last government (`hole_castelar`), cost Corvel at fair prices, **"Prepare all three options"** (keeps the Fund open; "I don't want to borrow" sets `no_more_fund` and removes the 2.3 draw) | **yes** (Fund access) |
| 1.3 | `p1-great-project` → **Housing and sanitation** (`great_project = 6`) | yes (strike meter −2, Ibicuí CoL) |
| 2.1 | `p2-fund-mission` → "credible plan" (`fund_tone = 1`); `term-port` → independent shortlist | no |
| 2.2 | `term-budget-bargain` → **"Keep the money in the national programme"** (`term_districts = national`, CV +0.2, opens the CV nomination); `term-budget-vote` → **large ceiling** (75 yes) | yes |
| 2.3 | `term-debt` → **Draw on the Fund** (176 bn, the 15% cap); `term-first-allocation` → Health, Education, Justice, Planning **regular**; mandates: **clinics**, **basic education**, **compact negotiations**, **municipal works** | **yes** |
| 3.1 | `p2-contractor` → renegotiate annex nine (`contractor = 2`); `p2-pryce` → talk to everyone; `p2-sadrah` → study it; `p3-marco` → **temporary housing, bus, clinic** (20 FC, `strike_palliatives`) | partly (the strike never fires anyway, see section 4) |
| 3.2 | `p2-dry-season` → **emergency programme** (20 FC) | yes (Mognagna) |
| 3.3 | `term-award-1-6` → sign the lower blocks (34 FC) | yes |
| 4.1 | `p2-reform-push` → oppose (poor regions keep their senators); `term-pec-draft` → **protect equalization payments** (the PEC fails, 58 yes) | weak |
| 4.2 | `p3-tax-reform` → **higher taxes on high incomes** (passes, 55 yes; domestic tax 30% → 33%) | see section 4: currently a loss |
| 4.3 | `fiscal-accounts` → timetable (admin) | no |
| 5.1 | `term-midterm-allocation` → keep the balance; `term-regional-water` → **authorize the delivery order** (10 FC) | yes |
| 5.2 | `term-tapira` planting (9 FC), `term-tekoku` intake (8 FC) | mild |
| 5.3 | `term-project-second` → **Mognagna water** (`great_project2 = 3`) | yes |
| 6.1 | `term-award-2-3` → sign (43 FC); `fiscal-payment-date` → keep current | yes |
| 6.2 | `term-final-allocation` → **Planning high**, Health/Education/Justice regular; `term-labor-compact` → **register the compact**; late mandates: transfers, research, judicial, Great Project office | yes |
| 6.3 | `region-mognagna-land-register` → fund the registry | mild |
| 7.1–7.3 | results notices, `term-late-services` publish, `term-delivery-late` → attach outstanding payments | **no decision of this line** |
| 8.1 | `term-nomination` → **Popular Movement** (approved); variant: Communist Vanguard (open because `labor_compact` and CV opinion ≥ 3) | yes |
| 8.2 | campaign: Ibicuí, Ibira, Mognagna | mild |

## 3. Results

### 3a. Route S: the main state-led line

The game ends during 8.3, so the last row is the end of Chapter 7. Final GDP is in the summary line.

| End of | FC | revenue/turn | debt | interest/turn | arrears | GDP | GDP by region | approval | stability | CoL | crises |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1.3 | 65.6 | 437.9 | 1174.3 | 47.0 | 0 | 1361.7 | 254/648/129/278/52 | 14/41/84/26/68 | 100/81/67/81/31 | 74/69/41/66/19 | — |
| 2.3 | 256.3 | 447.3 | 1350.3 | 54.0 | 0 | 1393.6 | 260/663/133/284/53 | 12/41/85/25/71 | 99/80/67/80/30 | 74/70/42/66/19 | — |
| 3.3 | 159.0 | 470.1 | 1350.3 | 54.0 | 0 | 1460.3 | 271/694/142/296/57 | 14/40/93/25/73 | 99/80/69/80/31 | 74/73/45/66/21 | — |
| 4.3 | 236.6 | 535.4 | 1350.3 | 54.0 | 0 | 1526.0 | 280/725/152/307/62 | 11/39/95/24/76 | 98/79/70/80/33 | 73/78/47/66/23 | — |
| 5.3 | 344.5 | 561.3 | 1350.3 | 54.0 | 0 | 1605.1 | 289/764/165/318/68 | 13/41/92/25/77 | 98/80/72/80/33 | 75/80/51/65/25 | — |
| 6.3 | 429.2 | 595.6 | 1350.3 | 54.0 | 0 | 1709.7 | 303/814/185/332/76 | 13/42/92/24/78 | 99/80/73/79/34 | 75/83/59/64/28 | — |
| 7.3 | 586.6 | 634.8 | 1350.3 | 54.0 | 0 | 1828.9 | 319/873/204/347/85 | 13/43/90/24/79 | 99/81/71/80/35 | 76/87/63/63/32 | — |

- **Summary:** GDP 1333 → 1915 (**+44.5%**); ΔCoL +16.8; ministries 44 FC/turn; domestic tax 33%. Lara's compass ends at ECON 5, WELF 9, IDEN 0, STRUCT 3.
- **Opinions at the end:** PM 6.1, CV 5.2, CP −6.1, unions 4.3, **business −1.0** (back at its start value). Federation relation 1.7.
- **Ending:** PM nomination approved. **Re-elected in the first round:** Lara 185.0, Lucas 26.3, Solano 68.7 (population-weighted, total 280).
- **States:** Lara takes Ibicuí (33.8 v 19.2), Mognagna (40.8 v 25.4) and Ibira (37.2 v 19.8). Solano takes Tekoku (21.4 v 19.0) and Tapira (24.0 v 17.6).
- **Epilogue lines reached:**
  - "The certification came through. I've opened the new diary."
  - "Planning has filed the notices for the parts of the works people are already using."
  - "The inspectorate has the registered pay agreement…" (the compact).
  - **"The second project's outstanding payments are attached to the handover. The next Treasury inherits the bill."** This line plays with 587 bn in the Treasury. The handover text does not read the cash balance; see section 5.

### 3b. Quiet-government baseline (D)

D plays the inherited ceiling (OPP small favour, growth ceiling) and keeps every ministry at its low tier with no mandates. Sanitation is signed at 3.3. No tax reform, no borrowing, no second project, PM nomination.

| End of | FC | revenue | debt | interest | arrears | GDP | GDP by region | approval | stability | CoL | crises |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1.3 | 65.6 | 437.9 | 1174.3 | 47.0 | 0 | 1361.5 | 254/648/129/278/52 | 13/36/80/25/65 | 99/81/66/81/31 | 74/69/41/66/19 | — |
| 2.3 | 103.2 | 442.7 | 1174.3 | 47.0 | 0 | 1378.1 | 257/656/131/282/53 | 12/39/83/25/68 | 99/79/66/80/29 | 74/69/41/66/19 | — |
| 3.3 | 71.0 | 450.3 | 1174.3 | 47.0 | 0 | 1394.4 | 260/663/134/285/53 | 13/40/91/24/71 | 99/80/68/80/30 | 74/72/44/66/19 | — |
| 4.3 | 118.9 | 459.7 | 1174.3 | 47.0 | 0 | 1426.4 | 265/680/138/290/53 | 15/44/86/25/72 | 100/81/69/80/30 | 75/75/44/66/19 | — |
| 5.3 | 161.7 | 471.4 | 1174.3 | 47.0 | 0 | 1466.0 | 271/704/141/295/55 | 13/42/85/25/73 | 99/81/68/80/31 | 77/76/44/67/20 | — |
| 6.3 | 204.1 | 481.3 | 1174.3 | 47.0 | 0 | 1499.4 | 275/723/144/300/57 | 13/42/85/25/73 | 99/81/68/80/32 | 77/76/44/67/20 | — |
| 7.3 | 261.7 | 491.0 | 1174.3 | 47.0 | 0 | 1532.6 | 280/740/147/307/59 | 14/42/85/26/73 | 99/81/68/80/32 | 77/77/44/68/20 | — |

- **Summary:** GDP **+17.4%**, ΔCoL +5.6.
- **Ending:** re-elected **in a runoff against Solano** (176.1 v 103.9).
- **States:** Lara wins Ibicuí narrowly (26.1 v Lucas 25.5) and Ibira. Solano wins Tekoku, Mognagna (28.1 v 26.5) and Tapira.

### 3c. Deliberately incoherent mix (E)

E combines tax cuts for companies, a Planning-high push, Health cut in year 1 and restored later, the rare-earths mine never signed, private district money, the national consortium, a refusal to Marco, and the strike decreed at 30 FC.

| End of | FC | revenue | debt | interest | arrears | GDP | GDP by region | approval | stability | CoL | crises |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1.3 | 65.6 | 437.9 | 1174.3 | 47.0 | 0 | 1361.5 | 254/648/129/278/52 | 13/36/80/25/65 | 99/81/66/81/31 | 74/69/41/66/19 | — |
| 2.3 | 97.2 | 444.2 | 1174.3 | 47.0 | 0 | 1383.0 | 258/658/131/283/53 | 13/39/82/25/67 | 99/79/66/80/29 | 74/69/41/66/19 | — |
| 3.3 | 69.5 | 443.5 | 1174.3 | 47.0 | 0 | 1371.6 | 256/652/131/281/51 | 12/40/88/24/67 | 99/79/67/79/29 | 74/71/43/66/19 | strikes |
| 4.3 | 4.0 | 408.7 | 1174.3 | 47.0 | 0 | 1417.0 | 265/674/137/290/52 | 14/43/83/26/65 | 100/81/67/80/28 | 74/72/43/66/19 | strikes |
| 5.3 | 0.0 | 424.8 | 1174.3 | 47.0 | 107.2 | 1477.2 | 276/704/142/302/53 | 14/43/83/26/65 | 100/81/66/81/28 | 74/72/43/67/18 | strikes |
| 6.3 | 0.0 | 440.8 | 1174.3 | 47.0 | 217.2 | 1536.8 | 287/734/148/314/55 | 14/43/83/27/65 | 100/81/66/81/28 | 75/72/43/67/18 | strikes |
| 7.3 | 0.0 | 456.9 | 1174.3 | 47.0 | 325.9 | 1596.8 | 298/763/153/327/56 | 14/43/83/27/65 | 100/81/66/81/28 | 75/73/43/66/18 | strikes |

- **Summary:** GDP **+23.6%**, ΔCoL +2.8, corruption 4.6, arrears 326 at 7.3 (398 incurred, nothing repaid). The borrowing never happened because "I don't want to borrow" at 1.2 removed the Fund option.
- **Ending:** **defeated**. Lara is eliminated in the first round; Lucas beats Solano in the runoff (152 v 128).
- **States:** Lucas wins Ibicuí and Ibira; Solano wins the other three.

**Market reference (M, the min-max anchor of `tests/routes/gdp.test.ts`):** GDP **+118%**, ΔCoL −4.9, arrears 412, submission 6. Defeated: Solano wins the runoff.

### 3d. Is it solvent?

Yes, comfortably, on every state-led variant: zero arrears, interest 54 bn/turn against 635 bn revenue, and FC rising every chapter after 3.3. The reason is structural. In `rawFC` (`src/core/turn.ts`) fixed costs scale 1:1 with output (`costElasticity: 1`), while revenue scales with output × domestic tax. At the inherited 30% growth is roughly neutral; the progressive reform's +3 points adds about 50 bn/turn for the rest of the term; tax cuts make growth *open* a deficit, because trade revenue does not grow with domestic output. So money binds on the market line (arrears 412) and never binds on the state line.

## 4. Sensitivity

All rows are deltas against route S, end of term.

| Variant (one change) | GDP | ΔCoL | Lara / Lucas / Solano | FC at 7.3 | Note |
|---|---|---|---|---|---|
| **S** | +44.5% | +16.8 | 185.0 / 26.3 / 68.7 | 587 | first-round win |
| No Fund draw | +31.7% | **+20.4** | **197.3** / 23.7 / 59.0 | 457 | borrowing buys 13 pts of GDP and costs 3.6 CoL and 12 votes |
| **No tax reform** | **+52.0%** | +17.5 | **193.6** / 26.2 / 60.2 | 68.5 | **the reform is strictly worse in-engine** |
| Progressive reform watered (no deal) | +47.1% | +17.0 | 186.0 | 326 | half the tax, half the loss |
| Left-only ceiling (growth: OPP+CV+CA) | +39.7% | +16.3 | 183.5 | 650 | a pure left bargain caps at 65 seats, "growth" |
| Sovereign tone (Fund, Pryce, Sadrah refused; projects first) | +43.2% | +16.7 | 187.4 | 574 | IDEN +3; costs Ibicuí 2 points and nothing else |
| Railway → sanitation | +47.0% | +16.0 | 184.8 | 560 | |
| National consortium on rail | +47.3% | +16.1 | 184.8 | 560 | one turn faster |
| Zharani memorandum + equipment loan | +47.8% | +15.8 | 175.6 / 27.5 / **76.9** | 578 | submission 4 tilts votes to Solano |
| Second project left uncommitted | +42.5% | +15.7 | 183.2 | 632 | |
| Compact never opened | +44.6% | +16.4 | 180.1 | 587 | −1 coalition point; the strike still never fires |
| Refuse Marco's palliatives | +44.5% | +16.1 | 184.7 | 606 | **the strike meter stays below threshold** (clinics, compact and sanitation pull it down) |
| All ministries regular at 5.1 | +45.4% | +16.9 | 185.3 | 499 | Defense, Intelligence and Chief of Staff tiers do not move growth |
| CV nomination instead of PM | same | same | 171.8 / 31.6 / 76.6 | — | still a first-round win |

**Decisions that swing the result most:** the Fund draw (±13 pts GDP), the tax reform (−7.5 pts GDP, −8.6 votes), the ceiling bargain (±5 pts GDP), and Zharan (−10 votes through `submission`). Everything else moves the result by less than three points.

**Dominant choices, right on every path:**
1. **Planning `high` at the 6.2 final allocation.** The final and mid-term allocations check only cash (`commitMinistryTotals(..., final=true)`: `extra × turnsLeft ≤ availableFC`), not the Senate ceiling. Cash is plentiful, so the 2.2 ceiling binds for only eight turns.
2. **The large ceiling through CP and NF personal appeals** (1 PT each, no flag, no later consequence). A state-led government buys its ceiling from the right for free.
3. **The Fund draw, for GDP.** No in-term consequence: the Fund never returns and `fund_terms_eased` is read nowhere. It is not dominant for the vote only because borrowing counts as "extractive" growth and drains living conditions.

**Quietly impossible?** No. The only trap is the reverse. Borrowing is scored as extractive (`growth.ts`: `extractive = max(0, taxes) + borrowing`), so a state-led government that borrows *to fund clinics and schools* loses 4.8 CoL nationally (measured with `extractiveCol = 0`: ΔCoL 16.8 → 21.6, votes 185 → 203.5). No character says so, and it contradicts the design intent of this line.

**Distinct from the market path?** In outcome, very distinct: +44% v +118% GDP, +16.8 v −4.9 CoL, won v lost. In choices, the two share the three dominant moves above (large ceiling via CP/NF appeals, Fund draw, Planning high). They diverge only at the tax direction (4.2), the project, the mandates, the contractor and Zharan.

**Harness hazard found (affects every route test).** If a whip deal is unaffordable, `resolveVote` returns null and writes no `vote.<bill>` flag. `p3-tax-reform`'s result block then has no visible option, and the runner skips it (`src/scene/runner.ts` around line 195), falling into `applied`. **The reform passes for free.** IPI is 3 on every turn of every route, so any two-IPI-deal combination triggers this; my first runs did. Fix: the harness should warn and vote without deals when the deals cost more than it holds, and the result blocks should end with an unconditional "It fails" fallback.

## 5. Where the path is thin as a story

**Silent stretches for this line:**
- **4.3** is admin only: `fiscal-accounts`, `institution-tax-notice`.
- **5.2** offers small spends only.
- **All of Chapter 7 (7.1–7.3)** has no decision that belongs to the economic line. Its scenes are results notices, the transfers record and the handover. The Treasury holds 400–600 bn throughout and nothing asks what it is for.

**The compact waits 11 turns.** It is mandated at 2.3, but `term-labor-compact` only exists at 6.2. Between them, the unions and the port workers have no scene on this line, because the strike (`p3-crisis-strikes`) never fires once clinics, the compact and sanitation hold the meter down. A government that prevents the strike never meets the port settlement the strike scenes carry.

**Mechanics with no scene to pull them, or no consumer:**
- **Business opinion:** set by `p3-tax-reform`, `p3-marco`, `term-labor-compact` and `p2-contractor`, and read by nothing. The business faction (and unions) has no compass in `content/world.json`, so every shock decays back to −1 within a few turns.
- **CP opinion:** read only by the CP nomination.
- **Dead flags** (no consumer anywhere): `fund_terms_eased` (2.1 costs 1 EPI for a flag nobody reads), `results_review`, `transfers_public`, `transfers_followup`, `forecast_protect`, `forecast_handover`, `labor_compact_status`, `midterm_budget_reserved`.
- **No second borrowing window**, no domestic bonds, no default (DECISIONS › Debt promises a chapter-5 debt decision; the great-powers arc proposes `term-debt-second`).
- **No use for a surplus** except principal pay-down at 6.1, capped at 25% of income.
- **No inflation, no capital flight, no Fund reaction** to a progressive reform.

**Scenes with no mechanical effect on this line:** `term-results`, `term-late-services`, `term-final-forecast`, the "keep the existing rules" branch of `term-labor-compact`.

**Inconsistent handover:** `term-delivery-late` → "Attach the outstanding payments" plays, and the epilogue says the next Treasury inherits the bill, while the Treasury holds 587 bn.

**IPI is flat at 3 on every route.** The bargaining economy never grows: the coalition office gives +1 once, and loyalty and capacity drift back. Combined with the free PT appeals, the vote screen offers few real trade-offs.

## 6. Proposals

### 6a. Tuning, measured in the scratch run (overrides inside the test, never in the source)

| # | Change | File | From → to | Measured effect |
|---|---|---|---|---|
| T1 | Give the business sector a compass, and give unions one. Add a growth part **"confidence"**: 0.05% per turn per point of business opinion below its start. | `content/world.json` factions `business`: compass ECON −6, WELF −3 (relevance ECON 1, WELF 0.5); `unions`: ECON 5, WELF 6, FORCE −2, STRUCT −4 (relevance .7/.7/.2/.3); `src/game/growth.ts` new `confidence: 0.05` | none → as listed | Business ends at **−6.1 on S** (it stays down), −3.4 quiet, −2.1 market. GDP: S 44.5 → **38.9**, quiet 17.4 → 14.7, market 118 → 115. S still wins (182.5). The state line now has a visible, persistent price. |
| T2 | Fixed costs grow slightly faster than output | `src/core/tuning.ts` `resources.costElasticity` | 1 → 1.1 | S FC at 7.3: 587 → 474. **S without the tax reform: arrears 22.** Quiet 262 → 208. Market arrears 412 → 670 (harsher on tax cuts). |
| T3 | **High tiers for Health (12 FC/turn) and Education (9 FC/turn)**, a sink for the surplus | `content/ministries.json` tiers; `growth.ts` `health.high 0.15`, `education.high 0.2` | none → as listed | S with high from 5.1: GDP **+49.6%**, ΔCoL **+21.1**, FC 519. **S without the reform cannot keep them** (FC 0, arrears 5.7). |
| T5 | Package T1 + T2 + T3 | as above | — | **S: GDP +43.9%, ΔCoL +20.5, FC 384, no arrears, won 185.6.** **S without the reform: the 5.1 and 6.2 high tiers cannot be signed, arrears 24, ΔCoL 14.2, 177.5 votes, Lucas up to 42.7.** S without borrowing: cannot sign at 5.1 (too little cash), signs at 6.2, GDP +25.6%, ΔCoL +21.1. Quiet +14.7%. Market arrears 664. Each state lever now has a job: the reform pays for the services, the Fund draw funds the mid-term window, and business displeasure costs growth. |
| T4 | Borrowing spent on services is not extractive. Split `extractiveCol` into `taxCutCol` (0.5) and `borrowingCol` (0.25); set `borrowingCol` to 0 while Health and Education are ≥ regular. | `src/game/growth.ts` | one constant → two | Upper bound measured with both at 0: S ΔCoL 16.8 → 21.6 and votes 185 → 203.5; market ΔCoL −4.9 → +1.9, and the market line then loses to Lucas instead of Solano. Expect about half of that with `borrowingCol` 0.25 on routes without services. |
| T6 | Make the progressive reform the gate to the services, not a free fiscal lever | `src/game/term.ts` `ministryCeiling` already adds `flags.budget_credit`: have `p3-tax-reform` `applied` (direction 1 or 3) set `budget_credit += 6` (+3 if watered) | 0 → 6 | Not run separately. It reconnects the Senate ceiling to the tax vote if the author wants the 5.1 and 6.2 windows to respect a ceiling (open question 2). |

Recommended set: **T1 + T3 + T4**, with T2 if the author wants the tax reform to be necessary rather than merely useful. Also agree with the great-powers arc that **`fund_conditions` blocks `high` tiers**. With T3 in place this becomes the line's central trade-off: borrow from the Fund for growth now, or refuse it and pass the reform to fund `high` clinics and schools. Both remain winnable.

### 6b. Skeleton scenes (four)

**1. `econ-investment-pause`: "The Order Book" (4.3, after the reform)**
- **Entry:** `flag.tax_reformed == 1 || opinion.business <= -4` (the second condition needs T1).
- **Cast:** Brandt (business sector), Fontes, Livia.
- **What it shows:** two firms have frozen an expansion in Ibicuí and a supplier has moved an order to Arenza. Brandt brings the letters, not numbers.
- **Tone:** courteous, transactional.
- **Choices:**
  - "A five-year rule: no new taxes on investment." `business_pact = true`, business +3, CV −1, ECON −1. The T1 confidence channel recovers.
  - "The state bank will lend where they won't." Cost 15 FC, `public_credit = true`, growth +0.1%/turn for 6 turns, business −1, CV +1.
  - "They'll invest when the customers are there." `confidence_ignored = true`.
- **Consumers:** the growth confidence part, Ledger news, the final address, `term-public-record`.

**2. `econ-port-contract`: "The Port Contract" (5.1, Ibicuí)**
- **Entry:** `flag.initiative.labor_compact && !flag.crisis_strikes`. This is the settlement a strike-free government never sees.
- **Cast:** Marco, Sena (unions), the port operator, Salgado.
- **What it shows:** wage talks at the port gate, with a cost per shift.
- **Choices:**
  - "Sign the sectoral agreement." `port_settlement = signed`, cost 2 FC/turn through the arrears ledger, CoL +1 Ibicuí, unions +2, business −2.
  - "Tie raises to throughput." `port_settlement = indexed`, unions +1, business 0, needs rail operating to pay off.
  - "Leave it to the compact." `port_settlement = compact`.
- **Consumers:** `term-labor-compact` (move it to 4.3, or open it 4 turns after the mandate, and quote the port deal), strike meter weight −1.5, the CV nomination text, epilogue.

**3. `econ-surplus`: "What the Treasury Kept" (7.1)**
- **Entry:** `FC >= 150 && chapter == 7`.
- **Cast:** Fontes, Dara, Marne.
- **What it shows:** the money the line has saved, which ministers want to spend and the Treasury wants to keep.
- **Choices:**
  - "Pay the Fund down." Debt −60, interest falls, and `fund_conditions` ends (the great-powers arc).
  - "A housing and clinics push before winter." Cost 60 FC, CoL +2 in Ibicuí, Mognagna and Ibira.
  - "Leave a reserve for the next government." `legacy.reserve = true`.
- **Consumers:** `term-delivery-late` (no "the next Treasury inherits the bill" line when the reserve covers the second project), the final address, the epilogue.
- **Why:** gives Chapter 7 a decision that belongs to this line and to the market one.

**4. `econ-wage-floor`: "The Minimum Wage" (7.2)**
- **Entry:** `flag.labor_compact || opinion.cv >= 4`.
- **Cast:** Ziara Keln (CV), Sena, Fontes.
- **What it shows:** the CV and the unions ask for a national wage floor before the election.
- **Choices:**
  - "Raise it now." CoL +1 nationally, business −2, growth −0.1%/turn for 4 turns, CV +2.
  - "Raise it with productivity." CV +1, business −1.
  - "Not before the election." CV −2, which closes the CV invitation at 8.1 when CV opinion falls below 3.
- **Consumers:** `term-nomination` (CV invitation text), campaign Ibicuí, epilogue.

No new chain beyond one follow-up line in existing scenes. Debt refinancing and domestic bonds stay in the great-powers arc's `term-debt-second` (5.1), which this line needs; do not add a second debt scene here.

## 7. Cross-dependencies

- **Great powers and debt.**
  - Agree: `fund_conditions` blocks `high` tiers (6a).
  - Domestic bonds in `term-debt-second` are the state line's second borrowing window. Bonds should count as *less* extractive than Fund money in the growth split T4.
  - Zharan costs this line about 10 votes through `submission`, which is fine.
  - `econ-surplus` gives them a pay-down consumer.
- **Great Projects.**
  - The state line is project 6 → 3, or 4 → 6.
  - The project tables already tag the domestic tender and municipal keys as state-led.
  - `term-delivery-late` must read cash or `legacy.reserve`.
- **Corruption.** On rail, "direct contracts" / the national consortium is the state line's patronage temptation: corruption +1 and one turn faster. No extra increments please; the corruption arc said the same.
- **Education and technology.** `higher_ed` enables the hub as a second project, the "public hub" variant. T3's Education high tier should feed their trial and hub prerequisites.
- **Cartels and security.** None directly. Defense and Intelligence tiers do not move growth.
- **Nationalism and identity.** The sovereign tone (IDEN +3) costs Ibicuí only 2 points on this line. Ibicuí's compass (ECON −4, IDEN −7) makes ECON drift the real electoral cost of a state-led line.
- **Religion.** No interaction found.
- **Regional and foreign.** `p2-arguedas` and the Arenza charter are neutral here. The Strawberry tariff raises the *national* trade tax (education arc finding) and suppresses all trade: a state-led player who protects Strawberry pays everywhere.
- **Other economy specialist (market).**
  - Shared dominant moves: CP/NF appeals for the ceiling, the Fund draw, Planning high at 6.2.
  - T1's confidence channel slightly *helps* the market line relatively; T2 hurts it hard (arrears 670). Agree on one of them.
  - The harness vote fall-through also affects their tax-cut runs if they used two-IPI deals.

## 8. Open questions for the author

1. **Should the business sector be an economic actor** (compass plus a confidence effect on growth), or stay a voice in news only? *Default: yes, at 0.05%/turn per point (T1). It is the believable price of this line.*
2. **Are the mid-term and final allocations meant to ignore the Senate ceiling?** Today only cash limits them. *Default: keep cash-only, but let `fund_conditions` block `high` tiers and let the reform add `budget_credit` (T6).*
3. **Is debt spent on services "extractive"?** *Default: no while Health and Education are ≥ regular; half otherwise (T4).*

## Appendix: scratch script

The orchestrator can turn this into a permanent test. It was three files under `tests/scratch/economy-state/`, all deleted. Below are the shared module and the two tests in condensed form; picks are exact regexes from the run.

```ts
// lib.ts: route builders and a per-chapter recorder
import { content, runRoute, type Route, type Trace } from '../../routes/harness';
import { taxRevenue, debtInterestDue } from '../../../src/core/turn';
import { regionScores, termRecord, coalitionCount } from '../../../src/game/election';
import type { GameState } from '../../../src/core/types';
const R = ['tekoku', 'ibicui', 'mognagna', 'tapira', 'ibira'];
const out = (s: GameState) => Object.values(s.regions).reduce((a, r) => a + r.output, 0);

export function play(name: string, route: Route) {
  const rows: Record<string, unknown>[] = []; let gdp0 = 0;
  const trace: Trace = runRoute({ hear: /./, ...route, setup: g => {
    route.setup?.(g); gdp0 = out(g.state);
    const end = g.endTurn.bind(g);
    g.endTurn = () => {
      const at = `${g.state.chapter}.${g.state.turn}`, last = g.state.turn === 3, r = end(), s = g.state;
      if (last) rows.push({ at, fc: s.resources.FC, rev: taxRevenue(s), debt: s.nation.debt, int: debtInterestDue(s), arrears: s.flags.arrears ?? 0,
        gdp: out(s), reg: R.map(id => s.regions[id]!.output), appr: R.map(id => s.regions[id]!.approval), stab: R.map(id => s.regions[id]!.stability),
        col: R.map(id => s.regions[id]!.col), crises: Object.entries(s.crisis).filter(([, c]) => c.fired).map(([k]) => k) });
      return r;
    };
  } });
  const s = trace.game.state;
  return { trace, rows, gdp0, rec: termRecord(s), coalition: coalitionCount(s),
    scores: Object.fromEntries(R.map(id => [id, regionScores(s, s.regions[id]!)])), winner: s.flags.election_winner };
}

const neutral = {
  'p2-fund-mission': [/i'll give you our position/i, /credible plan/i],
  'p2-pryce': [/here is our position/i, /talk to everyone/i],
  'p2-sadrah': [/hear/i, /here is our answer/i, /study it/i],
  'p1-treasury-briefing': [/let's talk about what we do now/i, /last government's doing/i, /fair prices/i, /prepare all three/i],
};
// S = the main state-led line; variants override picks/deals/budget (section 4 table)
export const S = (o: { p1?: 'sanitation' | 'rail'; p2?: RegExp; tax?: RegExp; taxDeals?: Record<string, string>; budgetDeals?: Record<string, string>;
  first?: Record<string, string>; mid?: Record<string, string>; final?: Record<string, string>; marco?: RegExp; nominate?: 'pm' | 'cv'; extra?: Record<string, RegExp[]> } = {}): Route => ({
  first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-labor-compact', 'term-final-allocation', 'term-midterm-allocation'],
  debt: { policy: 2, amount: 1000 },
  deals: { term_budget: o.budgetDeals ?? { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' }, tax_reform: o.taxDeals ?? { opp: 'small' } },
  budget: { first: (o.first ?? { health: 'regular', education: 'regular', justice: 'regular', planning: 'regular' }) as never, mid: o.mid as never,
    final: (o.final ?? { health: 'regular', education: 'regular', justice: 'regular', planning: 'high' }) as never },
  picks: {
    'p1-panorama': [/i'm ready to decide/i, /no agreement until we've negotiated the budget/i],
    'p1-great-project': [o.p1 === 'rail' ? /national railway/i : /housing and sanitation/i],
    'term-port': [/independent shortlist/i, /confirm the department/i, /publish the board/i],
    'term-budget-bargain': [/keep the money in the national programme/i], 'term-budget-vote': [/call the senate vote/i],
    'term-debt': [/draw on the fund offer/i],
    'term-mandate-health': [/staff additional clinics/i], 'term-mandate-health-late': [/expand household transfers/i],
    'term-mandate-education': [/expand basic education/i], 'term-mandate-education-late': [/fund research/i],
    'term-mandate-justice': [/open compact negotiations/i], 'term-mandate-justice-late': [/open compact negotiations/i, /strengthen judicial/i],
    'term-mandate-planning': [/municipal works/i], 'term-mandate-planning-late': [/great project office/i, /municipal works/i],
    'p2-contractor': [/hear the options/i, /renegotiate|mixed model/i],
    'p3-marco': [/here's what i can do now/i, o.marco ?? /temporary housing/i],
    'term-results': [/bring the office/i], 'p2-dry-season': [/here is what we'll do/i, /emergency programme/i],
    'term-award-1-6': [/lower blocks/i], 'term-award-1-4': [/existing yard/i],
    'p2-reform-push': [/let's talk about what i'll do/i, /opposes it/i],
    'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /protect equalization/i, /return to the draft/i, /file this draft/i],
    'term-pec-vote': [/call the vote/i],
    'p3-tax-reform': [/here's what we'll propose/i, o.tax ?? /higher taxes on high incomes/i],
    'term-regional-water': [/authorize the temporary|send the temporary/i, /fund the delivery/i],
    'term-tekoku': [/keep the offices open/i], 'term-tapira': [/support the costed planting/i],
    'term-project-second': [o.p2 ?? /mognagna water/i],
    'term-award-2-3': [/sign the work order/i], 'term-award-2-4': [/existing yard/i], 'term-award-2-6': [/lower blocks/i],
    'term-labor-compact': [/register the compact/i], 'term-final-allocation': [/open the final allocation/i],
    'term-midterm-allocation': [o.mid ? /open the allocation/i : /keep the balance/i],
    'term-final-forecast': [/keep the signed commitments/i], 'fiscal-arrears-settlement': [/use cleared cash/i],
    'term-nomination': o.nominate === 'cv' ? [/communist vanguard/i, /file the communist/i] : [/seek the popular movement/i, /file the popular movement/i],
    'term-campaign': [/continue with the public appearances/i],
    ...neutral, ...o.extra,
  },
});
export const quiet: Route = { deals: { term_budget: { opp: 'small' } }, picks: {
  'p1-great-project': [/housing and sanitation/i], 'term-award-1-6': [/lower blocks/i],
  'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i], 'term-project-second': [/leave the capital uncommitted/i],
  'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i] } };
export const incoherent: Route = { debt: { policy: 2, amount: 1000 }, deals: { term_budget: { opp: 'medium-ipi' }, tax_reform: { opp: 'medium-ipi' } },
  budget: { first: { planning: 'high', health: 'cut' }, final: { planning: 'high', health: 'regular' } }, picks: {
  'p1-treasury-briefing': [/let's talk about what we do now/i, /public\. this week/i, /keep it here/i, /don't want to borrow/i],
  'p1-great-project': [/rare earths/i], 'term-budget-bargain': [/leave the requests with the benches/i],
  'p2-contractor': [/hear the options/i, /national consortium/i], 'term-award-1-1': [/sign the work order/i],
  'p2-site-taua': [/let's decide how to proceed/i, /continue authorized preparatory work/i],
  'p3-marco': [/here's what i can do now/i, /what's in the budget/i], 'p3-tax-reform': [/here's what we'll propose/i, /lower and simpler taxes/i],
  'term-project-second': [/housing and sanitation/i], 'term-award-2-6': [/lower blocks/i],
  'p3-crisis-strikes': [/here is what we'll do/i, /decree what the treasury can pay/i],
  'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i] } };
```

```ts
// state.test.ts: vote projections and the route table (prints with console.log)
import { it } from 'vitest';
import { content, runRoute } from '../../routes/harness';
import { projectVote } from '../../../src/game/politics';
import { play, S, quiet, incoherent } from './lib';
it('budget ceiling by deal set', () => {
  const { game } = runRoute({ until: 2.1, picks: S().picks }); const s = game.state;
  const bill = content.bills.find(b => b.id === 'term_budget')!;
  for (const d of ['national', 'public', 'private']) { s.flags.term_districts = d;
    for (const deals of [{}, { opp: 'small' }, { opp: 'medium-ipi' }, { opp: 'medium-ipi', cv: 'deal', ca: 'deal' }, { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' }])
      console.log(d, JSON.stringify(deals), projectVote(s, bill, deals).yes); }
  // measured: national 41 / 51 / 61 / 65 (growth) / 75 (large)
});
it('tax reform yes counts at 4.2', () => { /* runRoute({...S(), until: 4.1}); set tax_direction 1..3; dir 1: none 45, OPP small 55, OPP medium 60 */ });
it.each([['S', S()], ['S-notax', S({ tax: /no reform this year/i })], ['S-noborrow', S({ extra: { 'term-debt': [/keep the existing schedule/i] } })],
  ['S-left', S({ budgetDeals: { opp: 'medium-ipi', cv: 'deal', ca: 'deal' }, first: { health: 'regular', education: 'regular' } })],
  ['D', quiet], ['E', incoherent]] as const)('%s', (name, route) => { console.log(name, JSON.stringify(play(name, route as never).rows)); });
```

```ts
// tuning.test.ts: overrides used for section 6a (module-local, restored after each test)
import { calibrateActor } from '../../../src/core/turn';
import { TUNING } from '../../../src/core/tuning';
import { GROWTH_TUNING } from '../../../src/game/growth';
import { content } from '../../routes/harness';
// T1: business/unions compass + confidence emulation (0.05 %/turn per point below start), applied before each end of turn
function confidence(k: number) { return (g: any) => { const s = g.state, b = s.actors.business;
  b.compass = { ECON: -6, WELF: -3, IDEN: 0, FORCE: 0, STRUCT: 0, RELIG: 0 }; b.relevance = { ECON: 1, WELF: 0.5, IDEN: 0, FORCE: 0, STRUCT: 0, RELIG: 0 }; calibrateActor(s, b);
  const u = s.actors.unions; u.compass = { ECON: 5, WELF: 6, IDEN: 0, FORCE: -2, STRUCT: -4, RELIG: 0 }; u.relevance = { ECON: .7, WELF: .7, IDEN: 0, FORCE: .2, STRUCT: .3, RELIG: 0 }; calibrateActor(s, u);
  const b0 = b.loyalty, end = g.endTurn.bind(g);
  g.endTurn = () => { const m = 1 + k * (s.actors.business.loyalty - b0) / 100; if (s.chapter >= 2) for (const r of Object.values<any>(s.regions)) { r.output *= m; r.base.output *= m; } return end(); };
}; }
// T2: (TUNING.resources as any).costElasticity = 1.1
// T3: high tiers
const health = content.ministries.find(m => m.id === 'health')!, edu = content.ministries.find(m => m.id === 'education')!;
health.tiers.high = { fc: 12, effects: [...health.tiers.regular!.effects, ...health.initiatives.find(i => i.id === 'public_health')!.perTurn] };
edu.tiers.high = { fc: 9, effects: [...edu.tiers.regular!.effects, ...edu.initiatives.find(i => i.id === 'basic_education')!.perTurn] };
(GROWTH_TUNING.health as any).high = 0.15; (GROWTH_TUNING.education as any).high = 0.2;
// routes take them with budget.mid/final = { planning: 'high', health: 'high', education: 'high', justice: 'regular' } and pick /open the allocation/ at 5.1
// T4: (GROWTH_TUNING as any).extractiveCol = 0   (upper bound for "borrowing on services is not extractive")
```

## Review of merged proposal, draft 1

Read: `_MERGED-PROPOSAL.md` (all), `mechanics-budget.md` sections 1, 6 and 7, and the matching rows of `_PROPOSAL-INDEX.md`. No measurements were rerun.

### Verdict: whole on every stance, with one damage to repair

**Where each of my four scenes landed:**
- **econ-investment-pause** became the "order book" face of `institution-tax-notice` (4.3).
- **econ-port-contract** became the third face of the 4.2 port table.
- **econ-surplus** became the surplus face of `term-treasury-late` (7.1).
- **econ-wage-floor** became the Keln branch of `term-record-review` (7.1).

**What the merge fixes:**
- Chapter 7 is no longer silent for this line, and 4.3 gets a decision.
- R1, R4 and R5 make money bind: programmes cost money and the Senate ceiling still applies at 5.1 and 6.2.
- R2 (my T3) gives the surplus a sink.
- R5's tax credit (my T6) gives the progressive reform a job.
- R6 makes borrowing and paying down visible in the room the player can sign.
- Bench debts collected at 6.2 remove the free CP and NF appeals, the dominant move I found.

**How each stance plays after the merge:**
- **Raise taxes:** credit, then the high tiers.
- **No reform:** the high tiers cannot be afforded.
- **Borrow:** credit and growth now; the Fund's conditions block `high` tiers.
- **Refuse the Fund:** the domestic bonds at 5.1.
- **Ignore the unions:** the strike can now fire from 3.1, and the port table plays its post-strike face.
- **Ignore business:** see the damage below.

### Damage, and the smallest repair

1. **Business confidence is deferred to the tuning pass, but two scenes depend on it.**
   - Section 2 gates the order-book face "also on low business opinion". Section 3 leaves "business confidence as a live cost" to measurement.
   - In the repo, the business faction has **no compass** (`content/world.json`), so every opinion change decays back to −1 within a few turns. Low business opinion is unreachable, and the order-book choices ("five-year rule", "state bank lends") have no reader.
   - If the tuning pass drops it, the state line is costless again: its only price is the 5.1 ceiling.
   - **Repair:** build the structure now and tune only the number. Put the business and unions compasses in `world.json` (values in 6a, T1). Add a `confidence` part in `growth.ts` with its coefficient in `GROWTH_TUNING`; 0 is allowed, 0.05 is my measured default. Then the face's gate, its choices and the tuning pass all have something to act on.
2. **`port_settlement` has no value for my "sign the sectoral agreement".**
   - Section 4's values are `strike / compact / indexed / wage_floor / plain`. Here `wage_floor` and `plain` are economy-market's Katanaí port concession, with strike weights of −3 and +1.
   - My "signed" (−1.5, 2 FC/turn through the ledger) fits none of them. Mapping it to `plain` would invert its sign on the strike meter.
   - **Repair:** add the value `sectoral`.
3. **The national minimum wage must not write `port_settlement`.**
   - The Keln branch at 7.1 is a national wage floor. If it writes `port_settlement = wage_floor`, it overwrites the port deal made at 4.2, and the strike meter and epilogue lose that deal.
   - **Repair:** give it its own flag, `minimum_wage = raised / indexed / refused`, read by `term-nomination` (CV text) and the epilogue.
4. **`term-treasury-late`'s two faces are not exclusive.**
   - A state line that drew from the Fund can hold a surplus and face the creditor at the same time.
   - **Repair:** play the creditor face whenever the creditor collects. When `FC >= 150`, that face offers the surplus's "pay the Fund down" as one of its answers, and the reserve option stays available. Play the surplus face only otherwise.
5. **The compact's registration slot is not stated.**
   - The compact table is at 4.2, but the proposal does not say whether `term-labor-compact` still waits for 6.2.
   - **Repair:** registration is an option at the 4.2 table (sets `labor_compact`). `term-labor-compact` stays only as the fallback for a government whose talks went past 4.2. The CV invitation and the strike meter then see the compact from 4.3.

### Wrong or imprecise

- **"Also on low business opinion" (4.3)** cannot fire in the current repo; see damage 1.
- **D5 in `mechanics-budget.md` (borrowing raises the ceiling only in the UI)** does not change my conclusions. My main route already had the large ceiling, and my 5.1 and 6.2 windows were cash-only in the engine.
- **A harness defect not named in the proposal must be fixed before any re-measure:**
  - When whip deals are unaffordable, `resolveVote` returns null and writes no vote flag.
  - The empty result block is then skipped, and `p3-tax-reform` falls into `applied`: the reform passes free.
  - IPI is 3 on every turn, so any two-IPI deal set triggers it. With "favours on at most two benches", more routes will hit it.
  - Fix: the harness warns and votes without deals; the result blocks get an unconditional "It fails".
- **Section 0 does not move my numbers directly.** Populations are unchanged, and the Year 1 dates do not change the number of turns.
- **Every end-of-term figure in my sections 3–4 is now stale.** R1, R4, R5 and R6, R9 (reform +2%), election package VF (an operating project counts in its state: sanitation in Ibicuí, water in Mognagna) and bench debts all change them. Expect the state line's GDP to fall from +44.5% towards the +30% that `mechanics-budget.md` measured for its state package, and its unspent cash to fall from 587 bn.

### Measurements to rerun after implementation, and what passing looks like

Fix the harness vote hazard and D5 first.

**Routes to rerun:**
- S, the main line: progressive reform, the Fund draw, Health and Education high at the windows, compact, PM nomination.
- S without the reform.
- S without borrowing, plus a variant with domestic bonds at 5.1.
- S with a left-only ceiling.
- S with a CV nomination.
- S refusing Marco's palliatives.
- The quiet baseline D, the incoherent mix E and the market reference M.

**The state-led line works if:**
1. **Solvent:** S has 0 arrears through 8.2, and FC at 7.3 sits between about 20 and 150 bn. Money is used, not piled up.
2. **Better than the quiet line:** S beats D by at least 8 GDP points and at least 8 CoL points, and beats M on CoL by at least 10.
3. **Winnable:** S re-elected on the PM ticket with a first-round share around 45–60%, not a landslide. S on the CV ticket stays winnable, possibly through a runoff.

**It costs something if:**
4. **Business stays down:** business opinion on S is ≤ −4 at 4.3 and still ≤ −3 at 7.3, and the order-book face plays.
5. **The reform has a job:** without the reform, the high tiers are refused at 5.1 or 6.2, or arrears appear.
6. **No variant wins on every count:** S and S without borrowing trade off. Neither may beat the other on all three of GDP, CoL and votes.
7. **Planning high at 6.2 needs a reason:** it is refused on a route with no reform and only a left ceiling.
8. **The strike reacts to choices:** E still fires the strike; S refusing Marco does not.
9. **The lines are distinct:** S and M share at most the Fund draw among dominant picks, and each has a decision unique to its line in chapters 3, 4, 5 and 7.

## Review of the skeleton pass, round 2

**Verdict: satisfied with the listed fixes.** The democratic welfare state plays from the inauguration to the epilogue. The Communist path reaches an election but has no ending of its own, and the state's service advantage over the middle line is not felt.

**1. Is the path complete, and what link is missing?**

The chain holds: the state inauguration address, the Fund draw at 2.3, who pays at the ministers' sittings, the contractor at 3.1, the progressive reform at 4.2, the order book at 4.3, the bonds at 5.1, state companies at the awards, the treasury visit at 7.1, Keln's price at 7.1, the compact held at 7.2, then the epilogue's state line.

Two links are missing:
- **The compact still registers only at 6.2.** The 4.2 port table sets `compact_partner` but not `labor_compact`, so the compact waits 11 turns after its mandate, then is tested one chapter later at 7.2.
- **The Communist ticket has no outcome.** Nothing reads `candidate == 'cv'`: no epilogue line, no power, no seed for a second-term revolution. "Hard but powerful" is today the same state line with a −7 ballot penalty.

**2. Does each decision matter?**

Mostly yes. People come back for the decisions:
- Brandt for the reform at 4.3.
- Fontes for the bonds and at the 7.1 treasury visit.
- Sena and the delegates at the port table.
- Keln at the 7.1 record review.
- The contractor case at 7.2, when the compact is held.

ECON and WELF move the intended way: state companies +2 ECON, user charges −1 or −2, the reform +2 ECON and +1 WELF, the compact, the wage floor, the port delegates and the winter push +1 WELF each. Bonds move IDEN, not ECON, which is right. Business confidence is now built in `growth.ts`, so the cost reads.

**3. What is wrong**

- **The service advantage is a penalty, not a bonus.** In `TUNING.control.service`, a free service's "flat bonus" exists only as the living conditions lost when users start paying (−0.5 or −2 under mixed). The middle line funds the same `high` Health and Education tiers more cheaply and grows faster. Hence +18.8 against +18.2 living conditions.
- **"More state money" is not visible.** Cash at 7.3 is 106 on the state line and 217 on the middle line. The extra income goes to project prices and the high tiers, which the middle line buys as well.
- **The measured "state" route is not either of the author's two paths.** It builds the railway and the mine (output projects), has no compact, runs on the PM ticket, and gives free meals at 3.1. The welfare-state shape (sanitation then water, compact, transfers) and the Vanguard route are both unmeasured.

**4. The three changes I would make first**

1. **`content/scenes/term/region-ibicui-port-gate.md`, the `exemption` beat after the `compact` face.** Signing writes `labor_compact = true` at 4.2. `term-labor-compact` becomes the fallback, shown only when `compact_paused` is set or the table was skipped. The 7.2 contractor case, Keln's call and the strike meter then read a compact that has lived three years.
2. **`src/core/tuning.ts`, `control.service.col.state`.** Change it from `{ rich: 0, poor: 0 }` to roughly `{ rich: 0.5, poor: 2 }` while the tier is regular or above. That is the author's flat bonus, in an existing table.
   - Rerun `economy-shape` with two new routes: welfare (sanitation then water, compact, PM ticket) and Vanguard (the same with the CV ticket).
   - Pass: the state line leads the middle line by at least 3 points of living conditions, GDP stays at 25–35%, and both new routes reach an ending.
3. **The Vanguard's ending: `term-nomination` `answer` beat and `term-epilogue`.**
   - At the nomination, Keln names the price: the ministries the Vanguard covets, Defense and Intelligence. The answer writes `cv_terms = ministries | programme`.
   - The epilogue gets a `candidate == 'cv'` block that reads `minimum_wage`, `compact_enforced` and `record.economy_direction`, and sets `legacy.vanguard` as the second-term seed.
   - No new system: it is the existing price beat and the existing legacy mechanism.

**5. Verdict:** satisfied with the listed fixes.

## How it feels now (after the simulation pass, 3 December)

The state-led line runs through the same meetings: the inaugural speech, the Senate bargain, ministers asking who pays for clinics and schools, the tax reform, the port table, the Treasury sitting, and the awards where a state company runs the railway or the mine. What changed is where its results come from. Nothing hands out living conditions any more. Clinics raise health, transfers and the labour compact raise what households have to live on, public works raise infrastructure, and living conditions are worked out from those. Mognagna ends the third year near 61 where the middle road reaches about 51 and the market line stays under 41. Growth is about 33% against 60% for the middle road: business distrusts her from the first year, and distrust can now cost more than trust can give. A promise she cannot pay fails faster, because a clinic nobody pays builds nothing. Still weak: the extra money through the Treasury never becomes something Lara can spend, and the national average hides how much better the poor states live.

## Problems in the night's additions (3 December)

1. `term-treasury-late` floats through chapter 7 while `term-orders-ninety` is pinned to 7.3, so orders signed at 7.2 come due one turn later and orders signed at 7.3 come due the same evening; Salgado's "ninety days" holds only when the Treasury sitting is taken at 7.1.
2. The hidden fifth answer at `term-treasury-late` needs the Vanguard's sheet signed, but Keln's call sits in the required 7.1 record review of the same chapter, so a president who opens the Treasury sitting first finds the door shut, and nothing tells her the order matters (Marco's kitchen at 6.3 is the only safe way to sign in time).
3. `stateProvision` ignores the three inherited companies, so when the emergency orders take the port authority, the development bank and the utility back into public hands, the strike and vigil meters, the housekeeper and her "delivered" face notice nothing, though the port returning to the state is exactly what Marco telephones about.
4. The public turnover lives only in the ledger: at 8.1 the state line's slip shows about 750 received a turn, yet its cash at 7.3 (106) is still below the middle road's (133), and no scene lets Fontes or Lara say why a richer-looking state has less to spend.
