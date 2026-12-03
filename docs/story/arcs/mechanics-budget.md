# Mechanic specialist: the budget

Branch `story/first-term-backbones`, measured 2026-11-30 with the route harness (`tests/routes/harness.ts`) driving the real engine for the whole term. Every number below comes from a scratch run (scripts in the appendix; the scratch folder `tests/scratch/mechanics-budget/` is deleted). FC in bn. "GDP" is the sum of regional output against inauguration. "dCoL" is the population-weighted change in Conditions of Living. Election totals are Lara / Lucas / Solano (population-weighted, 280); "-" means that candidate was not in the final count.

This dossier builds on `economy-market.md`, `economy-state.md`, `great-powers-debt.md`, `great-projects.md`, `representation-parties.md` and `endings-reachability.md`. Their findings are cited where they apply and are not measured again.

## 1. Verdict

The budget **runs end to end without errors**. All four Senate outcomes are reachable. The green case signs department totals and refuses totals above the ceiling. Earlier commitments cannot be lowered. Deficits go into the arrears ledger, and the ledger reaches the forecast, the settlement scene and the epilogue. **It is not yet a real economy of choices.** The meaningful content, the ministry programmes, is **free**: the inherited tier already allows one new programme per ministry. Four of the seven ministries (Defense below `high`, Justice, Intelligence, Chief of Staff) **change nothing measurable** at any tier. The Senate ceiling binds for only nine turns. After that, income grows from about 35 to 50 bn per turn while the signed totals stay frozen, so cash piles up with nothing worth buying. Measured, a player who spends nothing extra and only chooses four free mandates ends the term with **+27 % GDP and +16.8 CoL**. That beats every spending plan that leaves out borrowing. The legibility is fair in the scenes and weak at the documents: Fontes names the room in words but never in money, and the mid-term green case can refuse a signature with no explanation. Section 7 has the fixes. They are small rule changes plus changes to existing scenes, and they make money bind on the market, state-led and quiet lines.

## 2. How it works today, step by step

| Slot | Scene / screen | What happens (code) | Author decision implemented / missed |
|---|---|---|---|
| 1.1–2.3 | — | Inherited department totals (all `low`, **23.0/turn**) are charged from 1.1 through the arrears ledger (`politics.ts:64 budgetTurn`, `inherited` branch). No programme runs before the signature. | Implemented (handoff: "inherited totals charged from 1.1"). |
| 1.2 | `p1-treasury-briefing` | Fontes reveals the debt and the unpaid bills. Choices set `hole_*`, `corvel_*`, and one of `no_more_fund` (removes the 2.3 Fund draw) / `projects_first` (**no reader**) / nothing. | Debt framing implemented. The budget itself is not previewed. |
| 2.1 | `p2-fund-mission` (optional) | Fund tone. Unlocks the borrow option at 2.3 (`done.p2-fund-mission`). | — |
| 2.1 | `term-port` (optional) | Port director `port_appointed = merit / opp / acting`; staff `port_staff_decision`. Both feed the OPP position on `term_budget` (+0.27, +0.10, `bills.json`). | Bargain input implemented. |
| 2.1 | `term-budget-draft` → `[open: budget-draft]` | Working papers, one page per ministry, tier buttons with cost per turn. Saves `budget_draft.<m>`, used **only** as the default of the green case. The page always compares against the flat ceiling (23.0). | Partly. Canon: "saving records a proposal for negotiation" and "see what share of the projected surplus she needs". **The draft is read by no vote or person**, and no projected surplus is shown. |
| 2.2 | `term-budget-bargain` | Avros and Mertens. District money: `term_districts = public / private / national`. These move CA, OPP and CV on the bill. | Implemented. |
| 2.2 | `term-budget-vote` → `[vote: term_budget]` or "Let the existing authority stand" | Vote screen with whip deals (`politics.ts:146`). `game.ts:175` turns `yes = margin + 50` into `budget_outcome` (`term.ts:13`: <48 reduced, <59 flat, <70 growth, else large). **Deferral sets `budget_deferred` (no reader) and the outcome defaults to `flat`.** | Four outcomes implemented. Deferral "should offer a specific time or condition to return" (`BUDGET-OUTCOMES.md`): **missed**. |
| 2.3 | `term-debt` | Fontes reads the outcome in words. Keep / pay principal / borrow (`[open: debt]`, `debt.ts`). **In the UI only**, borrowing adds `budget_credit = loan / 12` to the ceiling (`app.ts:561`); the harness does not. | Implemented ("debt in Treasury talks alongside the allocation"). Canon's "dedicate some spending room to principal" is **missed**: paying down never lowers the room. |
| 2.3 | `term-first-allocation` (green case) → `budget-sign` | UI opens the papers directly (`app.ts:586`). `commitMinistryTotals` (`term.ts:31`) refuses `total > ministryCeiling` = 23 + {−3, 0, +8, +18} + `budget_credit`. **Cash is not checked at the first signature.** Sets `mandate_room.<m>`: cut 0, **low 1**, regular/high = all programmes. | Department totals only: implemented. "Exceeds available funds" label: implemented (`term-budget.ts:65`), against the ceiling. |
| 2.3 | seven `term-mandate-<m>` | Shown when `mandate_open.<m>`, which is true for **every** ministry at the inherited tier. Each scene offers **one** pick and ends. `activateMandates` (`term.ts:55`) starts the programme at the end of the scene. | Programmes chosen in separate ministerial encounters: implemented. One-time and ongoing costs on display: **missed** (programmes cost nothing). |
| 3.1 | `term-results` | Dara reads clinics and transfers; a district administrator reads a Health cut. `results_review` has **no reader**. | Only Health reports back. |
| 3.1–7.3 | programme result scenes | `institution-health-hours` 3.2, `institution-justice-referrals` 3.3, `institution-defense-report` 4.1, `institution-school-term` 5.2, `term-labor-compact` 6.2, `region-mognagna-land-register` 6.3, `term-late-services` 7.2, `party-livia-conference` 7.3. **No result scene for Planning's two programmes, either Intelligence programme, or the culture fund.** | — |
| 4.2–4.3 | `p3-tax-reform`, `institution-tax-notice` | Moves the domestic and trade rates. The notice speaks about filing, not about the balance. | — |
| 4.3–5.2 | `fiscal-accounts`, `fiscal-relief-*`, `fiscal-revised-estimate` | Instruction flags, mostly read only by later prose. | — |
| 5.1 | `term-midterm-allocation` (optional) → `budget-final` | Added in `5e92148`. Same rule as the final allocation: `final = true` checks **only cash**, `extra × turnsLeft ≤ availableFC`, never the ceiling. Nothing can be lowered. "Keep the balance" sets `midterm_budget_reserved` (**no reader**). | "Money binds": partly. |
| 6.1 | `term-final-forecast`, `fiscal-payment-date`, `fiscal-arrears-settlement` (`chapter >= 6 && arrears > 0`) | Forecast lines on arrears, retention and equalization. A principal payment can be set (hidden at FC 0). Settlement `pay / carry`. | "Accounts for prior obligations": implemented in words. |
| 6.2 | `term-final-allocation` → `budget-final`, then seven `term-mandate-<m>-late` | Same cash-only rule. **The late mandates require `second_budget_signed`, so "Keep in reserve" forfeits them.** | "Preserves earlier commitments, lets Lara reserve": implemented, but reserving costs the programmes already paid for (section 6, D6). |
| every turn | `budgetTurn`, `refreshResources`, `chargeProjectUpkeep` | Ministries, then project upkeep (1–2/turn), then debt service, all through `chargeObligation`. Shortfalls go into `arrears.*`. Repayment happens only after `arrears_settlement = pay`. | Implemented. |
| election | `election.ts:156` | Arrears tilt votes to Lucas at 0.08 per bn, capped at 4 points (shared with GDP loss). | The only consequence of arrears. |

Great Projects: the yellow folder and the "own page" in the forecast are presentation only. Awards (`[cost: 34–68 FC]`) draw on the same treasury as the ministries, so the money really does compete. That is good, and it is the only place it does.

## 3. Branch matrix

| Outcome | Inputs that produce it (measured) | Reached in engine | What it changes later |
|---|---|---|---|
| **Reduced** (20.0/turn, −3) | No deal, with the OPP unappeased: merit or acting port and `national`/`public` districts → 43 yes. Only 52 of about 3,700 affordable deal combinations land here. | Yes | Fontes lines (`term-debt`, `fiscal-revised-estimate`). Harness default cuts Planning (pauses the works, −8.3 GDP, loses the election). **Cutting Defense instead costs nothing:** identical GDP, CoL and result as flat, plus 54 FC. **"Let the existing authority stand" turns any reduced vote into flat at no cost.** |
| **Flat** (23.0) | Default route (`private` districts, 51 yes); or merit port + appeals (48); or deferral. | Yes (default) | No reader beyond Fontes's lines. |
| **Growth** (31.0, +8) | OPP nominee at the port + `private` districts = 61 with **no deal**. CP + FFF appeals = 2 PT. OPP small favour + NF + FFF appeals = 1 IPI + 2 PT. | Yes, by many combinations | Fontes lines. |
| **Large** (41.0, +18) | CP + NF + FFF appeals + the independent senator = **4 PT**. OPP real concession + NF + FFF appeals = 2 IPI + 2 PT. | Yes, by about 2,000 combinations | Fontes lines. Nothing else reads it. |
| Deferral | "Let the existing authority stand" | Yes | `budget_deferred`: **no reader**. Outcome flat. |
| Price of the port nominee | `port_appointed = opp` | Yes | `p2-kesht` line, port-gate settlement option, +1 coalition point (1.25 votes). |
| Price of `private` districts | bargain option 2 | Yes | +1 coalition point. The CP platform at 8.1 (needs PEC retention and veto too). **The canon's "outstanding commitment" never comes due.** |
| Price of `public` districts | option 1 | Yes | `party-civic-agenda`, +1 coalition point. |
| Price of `national` | option 3 | Yes | Required for the CV invitation. |
| Price of PT appeals (CP, NF, FFF, swing senator) | 1 PT each | Yes | **Nothing.** The `swing_senator.term_budget` flag has no reader. |
| Price of OPP money / ministry | 20 / 30 FC | Yes | `corruption +1`, `path_corrupt`. `opp_ministry_promised`: **no reader** (`ui/screens.ts` only). |
| Borrow at 2.3 | Fund mission seen, no `no_more_fund` | Yes | +176 FC. **UI only:** ceiling +14.7/turn. Growth bonus for the rest of the term (econ dossiers). |
| Pay down at 2.3 | — | Yes | Debt 1,174 → 1,021. No result difference (176.1 both). Room not reduced. |
| A tier above inherited | green case, within the ceiling | Yes | Only Planning, Education, Health (and Defense `high`) move the simulation (table 4.3). |
| A programme (mandate) | **any tier but cut** | Yes | Table 4.3. Result scenes for 9 of 15 programmes. |
| Second programme of a ministry | regular tier | **Only at 6.2**, and only if the final case is opened | Health transfers, Education higher-ed and so on wait 12 turns. |
| Third Justice programme | regular Justice | **Unreachable** (one pick at 2.3, one at 6.2) | — |
| Mid-term raise | 5.1, cash rule | Yes, up to ~10/turn on the quiet line | No new mandates until 6.2. |
| Final raise | 6.2, cash rule | Yes, up to ~22/turn on the quiet line | Late mandates. |
| Reserve at 6.2 | "Keep the balance in reserve" | Yes | `second_budget_reserved`. **Late mandates disappear.** |
| Arrears | spending or tax cuts beyond income | Yes (market: from 4.3; max-spender: from 5.2) | Forecast line (6.1), `fiscal-arrears-settlement` (6.1), epilogue line, Lucas tilt ≤ 4. |
| Unaffordable first signature | — | **Impossible by design:** cash is not checked, the ceiling is | — |
| Stuck at a green case | 5.1, UI only | **Yes** (section 6, D4) | Sign silently refused; only "Keep in reserve" leaves. |

Consequence-free: deferral, PT appeals, the ceiling tier itself after 4.3, paydown, and every tier of Defense (below high), Justice, Intelligence and Chief of Staff.

## 4. Measurements

### 4.1 What separates the four ceilings

Ceiling = 23.0 inherited + {−3, 0, +8, +18} per turn. It binds from 2.3 to 4.3 (nine turns). After that the windows check only cash. **Reduced to large = 21/turn × 9 turns ≈ 189 FC of authority**, bought for at most 4 PT.

Cheapest deal set per outcome at 2.2 (`ceiling.test.ts`, exhaustive over affordable whip combinations):

| Port / districts | No deal | Growth costs | Large costs |
|---|---|---|---|
| OPP nominee, private | 61 (growth) | free | CP + FFF appeals + swing = 3 PT |
| OPP nominee, public/national | 58 (flat) | swing = 1 PT | CP + NF + FFF + swing = 4 PT |
| merit/acting, private | 51 (flat) | CP + FFF = 2 PT | + OPP small + swing = 1 IPI + 3 PT |
| merit/acting, public/national | **43 (reduced)** | OPP small + NF + FFF = 1 IPI + 2 PT | OPP real concession + NF + FFF = 2 IPI + 2 PT |

`public` and `national` give identical counts. Each outcome is reached by many combinations: affordable combinations per row run reduced 0–52, flat 0–692, growth 732–1,251, large 1,838–2,962. PT is 6 at 2.1 and does not carry over, so the appeals are free.

### 4.2 Is money tight? Treasury by spending level and projects

Quiet route, sanitation as round 1 unless noted, strike averted. FC is cash available when the turn opens. Signed = ministries per turn from 2.3. The "18" row is a voluntary Planning cut.

| Signed/turn | Projects | FC 2.3 | FC 3.3 | FC 4.1 | FC 6.1 | FC end | Lowest | Arrears | Awards | GDP | dCoL | Result |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 18 (Planning cut) | sanitation | 90.5 | 103.6 | 90.2 | 208.2 | 370.8 | 41.6 | 0 | 6/– | 8.4 | 3.7 | **Solano** (Lara out in round 1) |
| 23 | none | 90.5 | 89.0 | 105.0 | 198.5 | 336.9 | 41.6 | 0 | –/– | 13.6 | 4.2 | **Solano** |
| 23 | sanitation | 90.5 | 89.0 | 71.0 | 161.7 | 301.9 | 41.6 | 0 | 6/– | 16.7 | 5.6 | won 176.1 / – / 103.9 |
| 23 | railway | 90.5 | 89.0 | 40.0 | 127.7 | 264.1 | 40.0 | 0 | 4/– | 18.6 | 4.6 | won 182.9 |
| 23 | railway + water | 90.5 | 89.0 | 40.0 | 127.7 | 216.4 | 40.0 | 0 | 4/3 | 20.2 | 5.6 | won 185.0 |
| 30 (Health + Edu regular) | sanitation | 90.5 | 68.3 | 43.5 | 95.5 | 189.6 | 41.6 | 0 | 6/– | 20.0 | 5.9 | won 184.4 |
| 30 | railway + water | 90.5 | 68.3 | 12.5 | 61.5 | 104.2 | **12.5** | 0 | 4/3 | 23.6 | 5.9 | won 196.3 |
| 39 (+ Planning, Justice regular) | sanitation | 90.5 | 41.7 | 8.5 | 13.2 | 55.7 | **8.5** | 0 | 6/– | 26.8 | 6.5 | won 153.6 / 54.6 / 71.9 |
| 39 | railway | 90.5 | 41.7 | 42.5 | 49.8 | 90.1 | 41.6 | 0 | **–/– (railway unaffordable)** | 23.5 | 5.1 | won 194.8 |
| 39 | railway + water | 90.5 | 41.7 | 42.5 | 49.8 | 42.5 | 7.5 | 0 | **–/3** | 25.2 | 6.1 | won 146.8 |
| 39 | sanitation + railway | 90.5 | 41.7 | 8.5 | 13.2 | 55.7 | 8.5 | 0 | **6/– (railway unaffordable)** | 26.8 | 6.5 | won 153.6 |

Income after interest, before ministries: 34.5 at 1.1, 39 at 3.3, 47 at 5.1, 50 at 8.2. Ministries stay at the 2.3 signature.

- **Confirmed in part, refuted in part.** Money binds at 3.3 and 6.1 only for a player who signs the large ceiling: services or the railway, not both. That is the trade-off the author wants, and it already exists. On the flat or growth ceiling it never binds, and cash then grows by 25/turn from chapter 4.
- **Cause.** (a) Income grows with output (`rawFC`, `costElasticity 1`) while the signed totals are frozen. (b) The windows can absorb at most ~10/turn at 5.1 and ~22/turn at 6.2. (c) The things on sale are weak (4.3). (d) The real goods, the programmes, are free.
- **A player who touches nothing** (all defaults): flat authority, inherited totals, the sanitation award returned for revision, the loophole reform passed watered down. **429 FC unspent** at the end, GDP +12.9 %, and **Lara is eliminated in the first round** (Lucas 136.7 / Solano 143.3). Passivity does lose, but the money plays no part in why.

### 4.3 Each ministry, tier and programme

Deltas against a base of all `low`, no mandates, large ceiling, sanitation (base: GDP 16.7 %, dCoL 5.6, FC end 301.9, won 176.1 / – / 103.9). Changes start at 2.3 and last the whole term.

| Variant | Cost /turn | GDP pts | dCoL | Approval | FC end | Result |
|---|---|---|---|---|---|---|
| Defense cut / regular | −3 / +3 | 0 | 0 | 0 | +54 / −54 | identical |
| Defense high | +7 | +0.1 | −0.6 | +0.2 | −125 | 174.9 (Mondrath aggressiveness +0.3/turn, see endings dossier) |
| Justice cut / regular | −3 / +4 | 0 | 0 | 0 | +54 / −72 | identical |
| Intelligence cut / regular | −3 / +3 | 0 | 0 | 0 | +54 / −54 | identical |
| Chief of Staff cut / regular | −2 / +2 | 0 | 0 | 0 | +36 / −36 | identical |
| **Planning cut** | −5 | **−8.3** | −1.9 | −0.9 | +69 | **lost** (Solano) |
| **Planning regular** | +5 | **+6.6** | +0.6 | +0.5 | −62 | won (first round 141.9) |
| **Planning high** | +10 | **+10.1** | +0.9 | +0.7 | −139 | won (first round 153.7); corruption +0.2/turn; project one turn early |
| Health cut / regular | −4 / +4 | −2.7 / +1.1 | −0.3 / +0.1 | −1.3 / +0.1 | +60 / −67 | 162.0 / 178.9 |
| Education cut / regular | −3 / +3 | −2.2 / +2.2 | −0.2 / +0.2 | −0.1 / +0.2 | +45 / −45 | 170.5 / 181.7 |
| **Mandate at low tier (free)**: | | | | | | |
| higher education | 0 | **+5.6** | +2.3 | +1.0 | +19 | first round 152.8 |
| municipal works | 0 | **+4.2** | +2.4 (infra +6.4) | +1.0 | +16 | first round 147.6 |
| clinics (public health) | 0 | +0.4 | **+5.2** | +1.3 | +1 | first round 149.3 |
| transfers | 0 | +0.3 | **+3.9** | +1.1 | +1 | 192.6 |
| Ballistics Institute | 0 | +1.5 | +0.7 (edu +1.6) | +0.4 | +5 | 192.0 |
| basic education | 0 | +1.3 | +1.2 (edu +3.2) | +0.6 | +5 | 189.5 |
| judicial | 0 | +0.1 | +1.4 | +0.3 | 0 | 186.5 |
| border staff | 0 | +0.7 | +0.4 | +0.3 | +3 | 183.3 |
| coalition office | 0 | 0 | 0 | 0 | 0 | 183.9 (+1 coalition point, +1 IPI once) |
| culture fund, foreign shielding, anti-corruption, labour compact, **Great Project office** | 0 | 0 | 0 | 0 | 0 | identical (story flags only; the GP office does nothing at all) |
| domestic monitoring | 0 | −0.3 | −0.1 | −0.3 | −1 | 169.0 |

Combined (`extra.test.ts`):

| Plan | Signed | GDP | dCoL | FC end | Result |
|---|---|---|---|---|---|
| Inherited, no mandates | 23 | 16.7 | 5.6 | 301.9 | 176.1 / – / 103.9 |
| **Inherited + five free mandates** (higher ed, municipal, clinics, judicial, border) | 23 | **27.8** | **17.2** | 341.4 | **192.0 / 29.2 / 58.8 (first round)** |
| **Zero-sum swap**: cut Defense, Intelligence, Justice, CoS; raise Planning, Health, Education | 24 | **26.8** | 6.5 | 325.7 | won |
| Reduced ceiling met by cutting Defense | 20 | 16.7 | 5.6 | 355.9 | same as flat |

Dominant choices: **take every free mandate**; **cut the four inert ministries and move the money to Planning**; **Planning high at 6.2** (also in `economy-state.md`). Must-buys: Planning regular, the higher-education and municipal-works mandates. Waste: every tier of Defense, Justice, Intelligence and Chief of Staff; Health regular on its own (+1.1 GDP for 88 FC).

### 4.4 Second decision: the 5.1 and 6.2 windows

| Route | At 5.1: cash / engine room / UI shows | At 6.2: cash / engine room / UI shows | What fits |
|---|---|---|---|
| Inherited, sanitation | 118.9 / **9.9** / 13.2 per turn | 179.5 / 22.4 / 19.9 | 5.1: Planning + Health regular (9), not all three services (12). 6.2: Planning high (10) but not "all max" (+33) |
| Inherited, railway + water | 87.7 / 7.3 / 9.7 | 100.6 / 12.6 / 11.2 | one or two ministries |
| Large ceiling, services from 2.3 | 12.0 / 1.0 / 1.3 | 17.6 / 2.2 / 2.0 | nothing |

- The windows are a real second decision on the inherited and growth lines (about 10/turn, then about 20/turn). They are a formality after a large first allocation.
- They preserve commitments: lowering is refused (`investment.test.ts`), and initiatives never lapse.
- **Planning high at 6.2** gives +3.8 GDP points and +10 votes (176.1 → 186.2) for 64 of 302 idle FC. Dominant.
- They ignore the Senate entirely, so the ceiling bargain stops mattering at 5.1.

### 4.5 Debt in the allocation talk

| Route | Credit to ceiling | FC end | Arrears | Debt | GDP | dCoL | Result |
|---|---|---|---|---|---|---|---|
| Inherited, no debt move | 0 | 301.9 | 0 | 1,174 | 16.7 | 5.6 | 176.1 |
| Pay down the maximum | 0 | 200.9 | 0 | 1,021 | 16.7 | 5.6 | 176.1 (identical) |
| Borrow 176, inherited, services at 5.1 (UI credit emulated) | 14.7 | 283.3 | 0 | 1,350 | **34.8** | 2.5 | 182.2 |
| Borrow + large + credit, 52/turn, railway + water | 14.7 | 0 | **81.3 from 5.2** | 1,350 | 46.1 | 1.9 | **lost to Lucas** 150.3 / 129.7; water award unaffordable |

Paying down buys nothing a player can see. Borrowing is close to free (econ and great-powers dossiers). Spending the borrowed room on everything is the one budget plan measured to **lose**. Fontes does not warn about it until 6.1, four turns after the first shortfall.

### 4.6 Tax reform and the balance (inherited ministries, sanitation)

| Option | Rates dom/trade % | Income 4.1 → 4.3 → 8.1 | FC end | Arrears | GDP | dCoL | Result |
|---|---|---|---|---|---|---|---|
| None | 30 / 11 | 39.4 → 39.9 → 44.0 | 301.9 | 0 | 16.7 | 5.6 | 176.1 |
| Progressive (passed) | 33 / 11 | 39.4 → **81.8** → 85.1 | **839.8** | 0 | **10.6** | 4.9 | 163.8 |
| Progressive + services at 5.1 | 33 / 11 | → 89.4 | 733.9 | 0 | 16.4 | 5.5 | 179.1 |
| Lower and simpler (passed) | 27 / 9 | 39.4 → **−8.1** → −6.9 | 0 | **321.9 from 4.3** | 22.7 | 4.0 | runoff 167 / 113 |
| Loopholes (passed) | 31 / 11 | 39.4 → 54.0 → 58.5 | 488.1 | 0 | 15.2 | 5.4 | 172.2 |

- The progressive reform **improves the balance** (+42 bn/turn) but **worsens results** unless the money is spent: −6 GDP points from lower private reinvestment (`reinvestShare`). The windows can only put about 12/turn of it to work, so most of it is never used.
- The tax cut puts the treasury in deficit **every turn from 4.3** (about −8/turn). Nobody says so until 6.1.
- The loopholes reform is neutral to slightly negative on growth and adds 14/turn.
- This confirms `economy-state.md`: with nothing to buy, raising revenue only costs growth.

### 4.7 The arrears ledger

| Line | First shortfall | First person who says so | Balance at end | Cost |
|---|---|---|---|---|
| Tax cut, railway | 4.3 | Fontes, 6.1 (`term-final-forecast`, `fiscal-arrears-settlement`) | 362.9 | Lucas tilt (capped 4); still re-elected 160.2 / 119.8 |
| Borrow-and-spend 52/turn | 5.2 | Fontes, 6.1 | 81.3 | second award unaffordable; lost (mostly through low CoL) |

The ledger works as accounting and reaches the epilogue ("The next Treasury has the outstanding balances…"). It bites only through the capped vote tilt, and the player hears about it **four to six turns late**.

## 5. Legibility

| Decision | What a person says beforehand | What the player sees afterwards | Where the player guesses |
|---|---|---|---|
| Working papers (2.1) | Fontes: "working papers… no office has an instruction to spend". | Saved draft; it becomes the green case's default. | The four ceilings and their size: nobody says "cut 3.0, add 8.0 or 18.0". The page always compares against 23.0. |
| District terms (2.2) | Avros and Mertens: clear in tone; Fontes on lines and signatures. | Vote screen positions. | That districts and the port move the ceiling, and by how much. |
| Vote vs standing authority | Livia: "put it to a vote or leave the standing authority in place". | Fontes's line at 2.3. | Deferral silently equals flat: a player who sees "Likely to fail" should defer, and nobody tells them so, or what deferral costs (nothing). |
| Appeals | none | none | That appeals are free and never collected. |
| Debt (2.3) | Fontes reads the outcome in words ("less room", "room for some of the requests"). | Debt screen numbers. | That borrowing raises the ministry ceiling (UI only), and that paying down never lowers it. |
| Green case | Fontes: "the totals are on the pages inside". | Tier buttons, per-turn costs, "x remaining" / "Exceeds available funds". | **What a tier buys.** Programme names are listed, but the inherited tier already funds one programme and no page says so. Defense, Justice, Intelligence and CoS look like real choices and are not. |
| Mandates | Each minister: one line per programme, in character. Good. | Result scenes for 9 of 15 programmes (section 2). | The second programme at a regular tier is not offered until 6.2, and nobody says it will come. Planning, Intelligence and culture-fund programmes are never reported. |
| Mid-term window | Fontes: "add to a department now if every remaining turn can pay for it". | Green case. | **The UI limit (FC/9) differs from the engine rule (cash/turns left, here /12).** A total inside the shown limit can be refused with no message (D4). |
| Final allocation | Fontes: "within the balance… instructions stay in force". | Green case, "Keep in reserve" button. | That reserving cancels the late ministerial instructions. |
| Tax reform | Fontes's note gives the rates. | `institution-tax-notice` (filing). | Revenue gained or lost per turn: allowed in money, never said. |
| Arrears | Fontes at 6.1. | Settlement scene, epilogue. | Everything between 4.3 and 6.1. |

## 6. Defects, ranked

1. **D1. Programmes are free at the inherited tier.** `term.ts:48` gives `low` one mandate room. Measured: five free mandates add +11.1 GDP points, +11.6 CoL and 16 votes for 0 FC. The tiers then buy only marginal tier effects. Canon (§ "Two budget allocations"): "Unchanged Health funding maintains inherited services and gives no automatic new initiative"; only Intelligence gets a track at unchanged funding.
2. **D2. Four ministries are inert.** Defense (below high), Justice, Intelligence and Chief of Staff tiers move no index, no growth and no vote (table 4.3; they move only minister loyalty, and `economy-state.md` measured IPI flat at 3 on every route). Cutting them is 11 FC/turn of free money. That makes the reduced ceiling costless and the zero-sum swap dominant (+10 GDP points). `intelligence_cut` and `domestic_security` have no reader.
3. **D3. Money stops binding after 4.3.** Income rises 35 → 50/turn, signed totals stay frozen, the windows absorb ≤ 22/turn, and there is little worth buying. Quiet lines end with 216–429 FC unspent, the progressive line with 840. The tax reform is a loss unless spent.
4. **D4. Green case UI and engine disagree at the windows.** `term-budget.ts:23` uses `previous + FC / 9`; `term.ts:37` uses `availableFC / turnsLeft` (12 at 5.1). At 5.1 the UI shows 13.2 of room against 9.9 real. A total of 10–13 shows "remaining", and Sign does nothing (`sign.onclick` returns silently). The UI also ignores arrears (`FC`, not `availableFC`). The 5.1 "Keep in reserve" button writes `second_budget_reserved`, the 6.2 flag.
5. **D5. Borrowing raises the ceiling only in the UI** (`app.ts:561`, `budget_credit = loan / 12`). Every route test, including the econ dossiers' and `binding.test.ts`, understates what borrowing lets the player sign by 14.7/turn. Paying down never lowers the room, against the canon.
6. **D6. Late programmes are lost by reserving, and the windows get no mandates.** `term-mandate-*-late` need `second_budget_signed`. "Keep the balance in reserve" at 6.2 forfeits them (measured: transfers never offered). A 5.1 raise gets no mandate until 6.2. Each mandate scene offers one pick, so the second programme of a regular tier waits 12 turns, and Justice's third is unreachable.
7. **D7. Deferral dominates a losing vote and has no reader.** `game.ts:177` defaults to `flat`; `budget_deferred` is unread. That contradicts `BUDGET-OUTCOMES.md` (deferral needs a return time and a concrete delay).
8. **D8. Bargain prices are mostly uncollected.** PT appeals buy up to +18/turn for nothing. `opp_ministry_promised` and `swing_senator.term_budget` are dead. Private district promises never come due ("remains an outstanding commitment", `BUDGET-OUTCOMES.md`).
9. **D9. Arrears are heard late and cost little.** `fiscal-arrears-settlement` waits for `chapter >= 6`. The first shortfall is at 4.3 (tax cut) or 5.2 (overspending). The only cost is the capped Lucas tilt.
10. **D10. Planning's own programmes.** "Staff the Great Project office" (`great_project_works`) does nothing: `project_progress` only feeds prose, `project_started` is unread. Municipal works is the second-best programme in the game and has no result scene. Intelligence's two programmes have no effect and no scene (`alien_intelligence` unread).
11. **D11. The working papers are read by nobody.** `budget_draft.*` only pre-fills the green case. No negotiator reacts to the draft, and it never shows the four possible rooms.
12. **D12. Dead budget flags:** `results_review`, `midterm_budget_reserved`, `forecast_protect`, `forecast_handover`, `budget_deferred`, `projects_first`, `intelligence_cut`, `domestic_security`, `alien_intelligence`, `project_started`, `transfers_funded`.

Harness note for the orchestrator: besides D5, the harness overlays a route's `budget.first` on top of its own "reduced → cut Planning" default (`harness.ts:104`). A test that means to cut something else at a reduced ceiling must also pass `planning: 'low'`.

## 7. Proposals

### 7a. Rules and tuning

| # | Where | From → to | Measured effect |
|---|---|---|---|
| R1 | `term.ts:48` `mandate_room` | cut 0 / **low 1** / regular all / high all → cut 0 / **low 0 (Intelligence low 1, per canon)** / **regular 1** / **high all** | The free-mandate plan falls from 27.1 % / +16.8 back to 16.7 % / +5.6. Programmes now need money. With R2, the swap (cut Defense, Intelligence, CoS → Health and Education regular) buys clinics and higher education for 22/turn: 26.2 % / +13.4, won 184.3. |
| R2 | `ministries.json` + `growth.ts` | Health `high` 12.0, Education `high` 9.0 (growth 0.15 / 0.2), as `economy-state.md` T3 | Gives the state line its sink. Measured state-led package (large ceiling; Health high, Education and Planning regular; progressive reform; Education high at 5.1): 30.0 % / +18.9, **won in round 1, 194.0**. Without the reform the 5.1 raise is refused for cash: the reform now has a job. |
| R3 | mandate scenes (engine support) | one pick per scene → the scene loops back while `mandate_room` is left (new derived flag `mandate_left.<m>`) | Justice's third programme becomes reachable. A regular Health tier can start both programmes at once when the room allows. |
| R4 | `activateMandates` | programmes free → **start cost 6.0 FC** each, shown on the minister's page ("one-time 6.0, ongoing in the department total"), per the canon's "common entry cost" | Measured with R1+R2: the state-led line can no longer afford sanitation at 3.3 (FC short). Services and the project now compete, as the author wants. Tune with the balance pass (4.0–6.0). |
| R5 | `commitMinistryTotals(final)` + `term-budget.ts` | windows check cash only → cash **and** `ministryCeiling + 5 per window passed + budget_credit`. The tax reform writes `budget_credit` (progressive +6, loopholes +3, tax cut −4), per `economy-state.md` T6. One shared helper `allocationRoom(state, content, final)` for UI and engine. | Fixes D4. Keeps the Senate ceiling meaningful after 4.3. Gives the reform a lever the player can feel at the next green case. Planning high at 6.2 then needs either a growth ceiling or a reform. |
| R6 | `debt.ts applyDebtPolicy` | move `app.ts:561` into the engine: borrowing `budget_credit += loan / 12`; **paying down `budget_credit -= principal per turn`** | Harness matches the game (D5). Canon's "dedicate some spending room to principal" is honoured, and paying down finally has a visible cost and meaning. |
| R7 | `ministries.json` tier effects for the inert four | e.g. Justice regular `[cartels capacity -0.5]`, cut `[cartels capacity +0.5] [stability -0.2 @ ibira]`; Defense regular `[stability +0.2 @ ibira, tekoku]`, cut keeps `armed_forces opinion -0.5` and adds a Voss line in `institution-defense-report`; Intelligence cut sets a flag read by the palace and survival checks (endings dossier); Chief of Staff regular `+1 IPI` at each chapter start | Not measured here: the effects run through crises the cartels and armed-forces dossiers own. Goal: cutting any of them costs something a person names, so a reduced ceiling or a tax cut forces a real loss. |
| R8 | `fiscal-arrears-settlement` `when` | `chapter >= 6 && arrears > 0` → `arrears > 0 && turnIndex > arrears_last_turn`, i.e. the turn after the first shortfall | Fontes speaks at 4.3 (market) or 5.3 (overspending) instead of 6.1. Endorse `economy-market.md` T9 (arrears drag on output) for teeth. |
| R9 | `p3-tax-reform` applied | progressive +3 % → **+2 %** (watered +1 %) | Not measured. By rate arithmetic it cuts the reform's +42/turn to about +28 and the GDP loss by a third. Pair with R2 and R5 so the money has a use. |

Recommended set: **R1 + R2 + R3 + R4 + R5 + R6** (rules), then R7 with the cartels and armed-forces owners, R8 with T9, R9 at balance. Result by line:
- **Market:** a growth or large ceiling bought from the right, Planning high, Defense and Intelligence cut (now costly, R7), tax cut (−4 credit, arrears named at 4.3). Measured with R1–R4: 43.7 % GDP, +8.6 CoL, arrears 392, still re-elected 166.0. It needs the econ-market lean-state clause (T2/T3) to stay solvent.
- **State-led:** progressive reform → credit → Health and Education high at the windows.
- **Quiet:** inherited totals and no programmes unless something is raised. The quiet line keeps its services but has to pick one or two raises at 2.3 to get any programme. That is a small, legible choice.

### 7b. Skeleton changes to scenes (all in existing scenes unless marked)

1. **`term-budget-draft` (2.1).** Add Fontes, in money: "If the Senate cuts the ceiling we lose 3.0 a turn. If it gives us room, 8.0 or 18.0 more." The draft page footer reads "Senate room not yet set" instead of comparing to 23.0. Write `budget_draft_total`. Consumer: Mertens at 2.2 ("Odel has seen your papers: you're asking for 12.0 more") and the CA/OPP position (+0.05 if the draft asks for no more than growth).
2. **`term-budget-bargain` (2.2).** Mertens names what appeals cost: "A personal appeal is a favour. They'll ask for it back before the next allocation." Whip deals on `term_budget` write `budget_debt.<party> = appeal|deal|money|ministry` (deal flags, `politics.ts` `flags`). Consumer: item 4.
3. **`term-budget-vote` (2.2), deferral.** "Let the existing authority stand" → `budget_deferred = true`, `mandate_room.* = 0` until the vote returns. Fontes: "Then no new programme starts until the Senate votes. I can bring it back with the first results." **`term-results` (3.1)** gets the returning vote as one more option, `[show if: flag.budget_deferred]` `[vote: term_budget]`, and sets the outcome there. That merges the canon's "return time" into a scene Lara already plays, with no new scene.
4. **`term-midterm-allocation` (5.1) becomes "Green Case and the Benches".** Mertens joins Fontes. The bench debts come due here (canon: "outstanding commitment"): CP appeal → a line for the business districts (2.0/turn added to Planning); OPP money or ministry → the promised list or post; `private` districts → the list the benches drafted. Choices: honour (cost in money or a post), renegotiate (opinion −1), refuse (opinion −2; closes the CP invitation if the CP was owed). Flag `bench_debts = honoured|renegotiated|broken`. **Use the same values as `representation-parties.md`'s proposed `opp_collected`** so one flag serves both. Consumers: `term-nomination`, `coalitionCount`, the final address.
5. **`term-results` (3.1): first results for every funded programme.** Add Marne (municipal works, Planning tier), Kaval (Education tier) and one Kesht line (Intelligence programme), each `[if: flag.initiative.<id>]` or `[if: flag.budget.<m> == 'cut']`, merged into the meeting that already exists. Add an early Fontes line `[if: flag.arrears > 0]`. This gives the Planning and Intelligence programmes a visible result (D10) without a new scene.
6. **`institution-tax-notice` (4.3).** Fontes gives the balance in money: `[if: flag.tax_reformed == 2]` "From this month we collect about 8.0 less than we pay each turn. That goes on the overdue list." `[if: flag.tax_reformed == 1]` "About 40.0 more each turn. It does nothing until it's allocated." Point to the 5.1 case (R5 credit).
7. **`term-final-allocation` (6.2).** Fontes warns before the reserve: "If you keep it all in reserve, the ministers keep their current instructions and nothing new starts." Make the late mandates `when: flag.first_budget_signed && done.term-final-allocation && flag.mandate_open.<m>`, so a reserve still lets ministers use room already paid for (D6). Also offer the late mandates right after a 5.1 raise: the same scenes become `chapter >= 5` and are available from the turn `second_budget_signed` is set.
8. **`term-mandate-planning(-late)`.** Replace "Staff the Great Project office" (inert) with the pace lever the code comment describes: `great_project_works` = one turn faster for awarded works, instead of Planning `high`. Planning high then keeps growth and corruption only. Consumer: `recordTermDecision` pace.
9. **New scene, optional (1): `term-treasury-surplus` (7.1, `FC >= 150`).** It is the same scene as `economy-state.md`'s `econ-surplus`; adopt theirs instead of adding a second. With R5 it also handles the money a progressive reform leaves.

No other new scenes.

## 8. Open questions for the author

1. **Should the inherited (unchanged) tier allow one new programme?** The canon allows it for Intelligence and says "no automatic new initiative" for Health. *Default: no new programme at the inherited tier, except Intelligence (R1).*
2. **Do the mid-term and final allocations respect a Senate ceiling?** The canon says "under existing congressional authority". *Default: cash and the ceiling plus a small per-window headroom plus tax and borrowing credit (R5).*
3. **Should borrowing raise the spending authority, and paying down lower it?** The UI does the first today. *Default: yes to both, as an engine rule (R6).*

## Appendix: scratch script

Seven files under `tests/scratch/mechanics-budget/` (deleted). The shared module and the essential tests follow in condensed form, with picks as run. To make a permanent test: assert the four ceilings and their cheapest deal sets (4.1), the touch-nothing result, `low + mandate` > 0 (it should fail once R1 lands), and the UI/engine allocation room being equal (D4) once R5 adds the helper.

```ts
// lib.ts
import { content, runRoute, type Route, type Trace } from '../../routes/harness';
import { taxRevenue, debtInterestDue, formulaFC } from '../../../src/core/turn';
import { budgetCostPerTurn, currentBudget } from '../../../src/game/politics';
import type { GameState } from '../../../src/core/types';
export const R = ['tekoku', 'ibicui', 'mognagna', 'tapira', 'ibira'];
export const r1 = (x: number) => Math.round(x * 10) / 10;
const out = (s: GameState) => R.reduce((a, id) => a + s.regions[id]!.output, 0);
const pop = (s: GameState) => R.reduce((a, id) => a + s.regions[id]!.population, 0);
const w = (s: GameState, k: 'col' | 'approval') => R.reduce((a, id) => a + s.regions[id]![k] * s.regions[id]!.population, 0) / pop(s);
export const ceilings = { reduced: {}, flat: { opp: 'small' }, growth: { opp: 'medium-ipi' }, large: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } } as Record<string, Record<string, string>>;
export function play(route: Route) {
  const rows: { at: string; fc: number; arrears: number; ministries: number; income: number }[] = []; const fcAt: Record<string, number> = {};
  let g0 = 0, c0 = 0, a0 = 0;
  const trace: Trace = runRoute({ ...route, setup: g => {
    route.setup?.(g); g0 = out(g.state); c0 = w(g.state, 'col'); a0 = w(g.state, 'approval');
    const st = g.startTurn.bind(g); g.startTurn = () => { const r = st(); fcAt[`${g.state.chapter}.${g.state.turn}`] = g.state.resources.FC - Number(g.state.flags.arrears ?? 0); return r; };
    const end = g.endTurn.bind(g); g.endTurn = () => { const s = g.state, at = `${s.chapter}.${s.turn}`;
      const ministries = budgetCostPerTurn(content.ministries, currentBudget(s, content.ministries)), income = formulaFC(s) - debtInterestDue(s);
      const r = end(); rows.push({ at, fc: s.resources.FC, arrears: Number(s.flags.arrears ?? 0), ministries, income }); return r; };
  } });
  const s = trace.game.state, f = s.flags;
  return { trace, rows, s, fcAt, gdp: r1((out(s) / g0 - 1) * 100), dcol: r1(w(s, 'col') - c0), app: r1(w(s, 'approval') - a0), fcEnd: r1(s.resources.FC),
    arrears: r1(Number(f.arrears ?? 0)), winner: f.election_winner ?? f.term_ending,
    totals: ['lara', 'lucas', 'solano'].map(c => typeof f['election.total.' + c] === 'number' ? r1(f['election.total.' + c] as number) : '-').join('/') };
}
export const quiet = (o: Partial<Route> = {}): Route => ({ ...o, deals: { term_budget: { opp: 'small' }, ...(o.deals ?? {}) }, picks: {
  'p1-great-project': [/housing and sanitation/i], 'term-award-1-6': [/lower blocks/i], 'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i],
  'term-project-second': [/leave the capital uncommitted/i], 'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
  'term-campaign': [/continue with the public appearances/i], ...(o.picks ?? {}) } });
```

```ts
// ceiling.test.ts: exhaustive deal combinations at the vote (section 4.1)
const bill = content.bills.find(b => b.id === 'term_budget')!;
const parties = ['opp', 'cv', 'ca', 'cp', 'nf', 'fff', 'independents'];
const combos = (s: any) => parties.reduce((acc, p) => acc.flatMap(c => ['', ...whipOptions(bill, p, s).map(d => d.id)].map(o => o ? { ...c, [p]: o } : c)), [{}] as Record<string, string>[]);
// for each panorama pick (/let the opp nominate/, /no political appointments/, /no agreement until we've negotiated the budget/) and port pick:
const { game } = runRoute({ until: 2.1, picks: { 'p1-panorama': [/i'm ready to decide/i, pre], 'term-port': portPicks } });
for (const d of ['public', 'private', 'national']) { game.state.flags.term_districts = d;
  for (const c of combos(game.state)) if (canAfford(game.state, dealsCost(bill, c, game.state))) tally[budgetSettlement(projectVote(game.state, bill, c).yes)]++; }
```

```ts
// cash.test.ts (4.2): fill = { reduced: { planning: 'cut' }, flat: {}, growth: { health: 'regular', education: 'regular' },
//   large: { health: 'regular', education: 'regular', planning: 'regular', justice: 'regular' } }
// projects: none ('term-award-1-6': /reserve the capital/), sanitation, rail ('p1-great-project': /national railway/, 'term-award-1-4': /existing yard/),
//   rail+water (+ 'term-project-second': /mognagna water/, 'term-award-2-3': /sign the work order/), sanit+rail ('term-award-2-4': /existing yard/)
play(quiet({ strike: 'avert', deals: { term_budget: ceilings[c] }, budget: { first: fill[c] }, picks }));
play({}); // touch nothing
```

```ts
// ministries.test.ts (4.3): base = large ceiling, every term-mandate-<m> → /keep the current instructions/
run({ [m]: 'cut' | 'regular' | 'high' });                 // tiers
run({}, { [`term-mandate-${m}`]: [labelRegex] });          // one mandate at the inherited tier
// labels: /staff the coalition office/, /staff the cultural fund/, /fund the ballistics/, /modernise the border/, /expand basic education/,
// /fund research/, /staff additional clinics/, /expand household transfers/, /foreign shielding/, /domestic monitoring/, /strengthen judicial/,
// /anti-corruption/, /open compact/, /great project office/, /municipal works/
// second-programme check: budget first+final { justice: 'regular', health: 'regular' }, first: ['term-final-allocation'],
//   'term-final-allocation': [/open the final allocation/] vs [/keep the balance in reserve/] → late mandates offered or not
```

```ts
// windows.test.ts (4.4–4.6): probe the green case at 5.1 / 6.2
g.startScene = (id, o) => { if (/midterm-allocation|final-allocation/.test(id)) { const s = g.state;
  const left = content.chapters.reduce((a, c) => a + c.turns.length, 0) - s.turnIndex + 1;
  log(availableFC(s) / left /* engine */, s.resources.FC / 9 /* UI, term-budget.ts:23 */); } return st(id, o); };
// UI borrowing credit (app.ts:561), which the harness lacks:
g.completeScene = (id, next) => { if (id === 'term-debt' && g.state.flags.debt_borrowed_amount) g.state.flags.budget_credit = Number(g.state.flags.debt_borrowed_amount) / 12; return done(id, next); };
// tax: 'p3-tax-reform': [/here's what we'll propose/i, /higher taxes on high incomes|lower and simpler|close the loopholes|no reform this year/i],
//   deals tax_reform: { opp: 'small' } (lower and simpler: { cp: 'deal', opp: 'small' })
```

```ts
// package.test.ts (7a, overrides only): R2 high tiers, R1 room rule, R3 fill every room at 2.3, R4 start cost 6
health.tiers.high = { fc: 12, effects: [...health.tiers.regular!.effects] }; edu.tiers.high = { fc: 9, effects: [...edu.tiers.regular!.effects] };
(GROWTH_TUNING.health as any).high = 0.15; (GROWTH_TUNING.education as any).high = 0.2;
g.completeScene = (id, next) => { const f = g.state.flags;
  if (/term-(first|final|midterm)-allocation/.test(id)) { for (const m of content.ministries) { const t = f['budget.' + m.id];
      f['mandate_room.' + m.id] = t === 'high' ? m.initiatives.length : t === 'regular' ? 1 : t === 'low' && m.id === 'intelligence' ? 1 : 0; }
    for (const w of wanted) if (!f['initiative.' + w]) f['mandate.' + w] = true; }
  const before = countInitiatives(f); const r = done(id, next); if (id === 'term-midterm-allocation') activateMandates(g.state, content);
  g.state.resources.FC -= 6 * (countInitiatives(f) - before); return r; };
```

## Review of merged proposal, draft 1

Read-only review of `_MERGED-PROPOSAL.md` (draft 1) against this dossier. I ran no new measurements: section 0 changes none of the budget's numbers. Populations, the GDP motion and Tekoku's grievance do not enter `rawFC`, the ceiling or the tier costs.

### Verdict: whole, with three repairs

The cycle is whole: 2.1 the rooms in money, 2.2 the bargain and the debts, 2.3 debt, then the green case, then the looping mandates, 3.1 results and the returning vote, 4.3 the tax gap, 5.1 debt and then funding, 6.1 the forecast, 6.2 the final case and the bench debts, 7.1 the surplus or the creditor. Every stance has a way through, including ignoring it: deferral, keeping the inherited totals, reserving at both windows, and the arrears path. It is legible if the three repairs below are made. Without them, the 6.2 merge and the 3.1 deferral each produce a decision the player makes blind.

1. **The 6.2 order (damage, small fix).** `party-coalition-calendar` and `term-final-allocation` share 6.2, and the final case is `required`, `order: 1`. If the coalition meeting plays after the case, honouring a debt draws on cash Lara has just committed for nine turns. The honour option is then either unaffordable or puts her into arrears, and she could not have known. Fix: give `party-coalition-calendar` `order: 0` and make it required when any `bench_debt.*` is set, so it plays before the case. An honoured debt is an obligation that `allocationRoom` subtracts, and Fontes reads it on the case's first page ("The benches' list is on the first page"). Add one line at the 5.1 sitting, Mertens or Fontes: "The benches will ask for what they were promised before the final allocation." Then the 5.1 player knows to keep room for it. Collecting at 6.2 rather than 5.1 is fine: the price arrives later, with fewer turns left to pay it, and that matches the canon's "outstanding commitment". Without that 5.1 line, though, it is a trap with no warning.
2. **The deferral return (damage, small fix).** Section 2 blocks new programmes "until the vote returns at 3.1". The 2.3 mandate scenes will already have passed. Fix: when `term-results` resolves the returning vote, the green case reopens as `term-first-allocation` with `when: flag.budget_deferred && done.term-results` at 3.1. The mandate scenes are then offered that turn (their `when` already reads `first_budget_signed`). Otherwise deferral silently means no programmes until 6.2, a far heavier price than anyone states.
3. **Debt first at 5.1, with credit priced by the turns left (correction).** Debt before funding in one sitting is the right order: R6's credit or debit must be in the room before the case opens. But R6 as I wrote it (`loan / 12`) was calibrated for 2.3. At 5.1 the credit must be `loan / turnsLeft` (about 12), and a 2.3 credit must not be counted twice. Write it as `budget_credit = Σ loans / turns left at the time of borrowing`. Bonds decided at 5.1 follow the same rule. `fiscal-payment-date` (6.1) principal debits the room from 6.2 onwards.

### Wrong or missing in the draft

- Section 3 routes R7 "through the cartel, armed-forces and survival systems". The Chief of Staff tier is in none of those. My R7 gave Chief of Staff regular +1 IPI per chapter. Keep that line, or Chief of Staff stays inert.
- My 7b-7 is not mentioned: the late mandates should no longer need `second_budget_signed`, and they should be offered right after a 5.1 raise. Please adopt it explicitly. It also relieves 6.2, which now holds the final case, the coalition calendar, Amanda, the bank reply, `party-fff-baal` and up to seven looping late mandates.
- My 7b-8 (Great Project office → pace lever) and my R8 scene change (`fiscal-arrears-settlement` `when`) are also not mentioned. I assume both are accepted under the draft's rule for unmentioned changes.
- `term-midterm-allocation` becoming required removes the dead `midterm_budget_reserved`. "Keep the balance" still needs a consumer: the 6.2 case should read it ("You kept the mid-term balance; it is all here").

### Implementation order and what to re-measure after each

| Step | Change | Re-measure (dossier section → test) |
|---|---|---|
| 1 | One `allocationRoom()` for screen and engine (D4). Move the borrowing credit and the paydown debit into `applyDebtPolicy` (R6). Fix the harness default "reduced → cut Planning" so a route's `budget.first` replaces it. | 4.4 window probe (UI room = engine room); 4.5 borrowing table; `binding`, `investment`, `fiscal`, `arrears` route tests; the econ dossiers' borrow rows (they understated borrowing by 14.7/turn) |
| 2 | R1 + R3 together (room rule and looping mandates). R1 alone strands `high` tiers with one pick. | 4.3 mandate rows (each should now be 0 at `low`); "five free mandates" row; second-programme and reserve checks; every walk that picks a mandate at the inherited tier (`walks.test.ts`, the econ and education routes) |
| 3 | R2 Health and Education `high` | 4.3 tier rows; the package table in 7a; `endings-reachability` CP/CV candidacy split (it reads service tiers) |
| 4 | R5 windows respect the ceiling, plus tax credit | 4.4; 4.6 tax table (the progressive reform must stop losing GDP when spent); Planning high at 6.2 no longer dominant on the inherited ceiling |
| 5 | Scene rules: deferral blocks programmes and returns at 3.1; `bench_debt.*` written at 2.2 and collected at 6.2; R8 | 4.1 ceiling matrix (deferral no longer equals a free flat; appeals now carry a price); 4.7 arrears timing (first voice the turn after the first shortfall) |
| 6 | R4 start cost (3.0–6.0) | 4.2 cash table (which awards still fit at 3.3 and 6.1 on each ceiling); package rows |
| 7 | Joint economy pass, then R7 and R9 | everything in section 4, plus the market, state and quiet lines of both econ dossiers |

Rule for all steps: change engine and harness together, so route tests never measure a rule the game does not play.

## Review of the skeleton pass, round 2

**Satisfied with the listed fixes.** The chain is complete, but the 6.2 bench-debt price is too flat and too cheap, the 5.1 and 6.2 allocations still can't use spare cash, and the OPP's "a ministry, later" deal on the budget bill is paid twice. I made no edits and ran no measurements this round.

**1. Is the chain complete?** Yes.
- The chain runs 1.2 → 2.1 draft (the rooms named in money) → 2.2 bargain and vote (bench debts written) → 2.3 debt screen, green case, looping mandates with a start cost → 3.1 results and the returning vote → 4.2 tax credit → 4.3 tax notice → 5.1 second debt decision, then the mid-term case (sale, the Fund's ceiling, Fontes's warning about the benches) → 6.1 arrears voiced the turn after the first shortfall → 6.2 the coalition list (order −1) before the final case → 7.1 creditor or surplus → 7.3 delivery → address and epilogue. R1–R8 are in the engine, and one shared room function now feeds both the screen and the signature.
- One link is thin: nothing in `record.*` describes what was funded. The address and the epilogue read individual programme flags; `record.social` names no tier.

**2. Does each decision come back with a person?** Mostly.
- Each way of owing at 5.1 returns with a creditor at 7.1. The surplus goes to Dara or Marne. Bench debts come back with Mertens and Odel and close the OPP's ministry offer.
- The weak spot is honouring the bench list. It costs a flat 8.0, whether the list holds one free appeal or six benches including a promised ministry. With 200–300 unspent, honouring is never a decision.

**3. What is wrong or contradicts canon.**
- On the budget bill, the OPP's "a ministry, later" costs 30 FC at the vote **and** writes `bench_debt.opp = ministry`, so it is paid twice. On the constitutional package it is a promise only, which is the right model.
- `term-debt-second` is titled "Five Ways to Owe" but offers eight.
- The `⚙️` note in `term-debt.md` still says the Fund's ceiling is "reader still to build" and the second decision is "planned". Both now exist.

**4. Three changes, first to last.**
1. **Weight the honour price** in `party-coalition-calendar`. Use the existing `DEBT_WEIGHT` in `politics.ts`: about 2.0 per appeal plus 4.0 per deal, money or ministry step, roughly 6.0 to 20.0. Livia states the total. The quiet version through the district offices costs half.
2. **Let the 5.1 and 6.2 allocations use spare cash** (the smallest change). Make `TUNING.budget.windowHeadroom` add up instead of repeating: +5.0 at 5.1 and +10.0 at 6.2. Read `midterm_budget_reserved` so a balance kept at 5.1 is spendable at 6.2. Also give "What the Treasury Kept" at 7.1 a larger push option, about 120.0, from 250 in cash. All of this uses existing scenes, and the Senate ceiling stays meaningful in years 1–2. It needs a rerun of `economy-shape.test.ts`; the aim is quiet and middle lines ending under about 100 unspent.
3. **Remove the 30 FC from the budget bill's "a ministry, later" deal**, leaving the promise, so it is collected once, at 6.2.

**Writers' figures** (all judged by ratio, none measured):
- **The thirty-year lease at 25.0:** sane. It is under selling the whole port authority (40) and about half a turn of revenue. A range of 20 to 30 is fine.
- **The port table, 12.0 for a whole-port pay scale and 6.0 to replace the decree:** sane next to the 10.0 and 20.0 offers at 3.1. A permanent scale could add 1.0 a turn, charged like project upkeep.
- **Cazal's 6.0:** sane, a little over one step of Defense for a year.
- **The bench list at 8.0:** the one figure I would change (fix 1).

**The Fund's ceiling** is coherent: borrowed money pays for raised totals, not expanded ones, and bonds, easier terms or a paydown at 7.1 lift it.

## How it feels now (after the simulation pass, 3 December)

The budget is still lived in three sittings with Fontes and one afternoon in the Senate, and money still binds. What a department total does has changed. No total carries a growth figure. Planning builds infrastructure, Education builds schooling, Health builds health: the increased total a little every turn, the expanded one more; the inherited one lets things wear slowly and a total cut to nothing lets them go fast. A player who raises Planning sees roads improve in every state and the economy answer a few turns later. While bills are overdue the departments build only the share that is really paid. The Defense total builds the armed forces' strength, which makes Mondrath more careful, and cutting it to nothing invites trouble. The universities programme builds technology, which lifts every state's output. A tax cut still has to be paid for with a smaller state or a sale. Still weak: with every department cut and nothing else happening the economy only stands still; a president who spends nothing keeps her pile; the spending room the tax reform gives is a fixed figure.

## Problems in the night's additions (3 December)

None found in what I could check: the public turnover is added to both the income and the cost side (src/core/turn.ts), so it cannot change what the green case or the arrears ledger see. Not checked, because the usage limit cut the review short: whether the company operating accounts paid in by the emergency orders can be collected a second time when the orders are renewed or lapse back to the buyers, and whether the sale cash is returned on that lapse.
