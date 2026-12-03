# Economy specialist: the market-oriented government

Branch `story/first-term-backbones`, measured 2026-11-30 with the route harness (`tests/routes/harness.ts`) driving the real engine for all 24 turns. Scratch script in the appendix; the scratch folder has been deleted. All numbers are from the engine, not estimates. "GDP" is the sum of regional output against inauguration; "ΔCoL" is the population-weighted change in Conditions of Living.

## 1. Verdict

A market line can be played end to end and wins re-election, but as built it is not yet a coherent strategy. Its signature decision, the "lower and simpler" tax reform at 4.2, removes about 45 bn per turn of revenue against about 35 bn of discretionary room, and the game offers no way to shrink the state to match. From that turn the Treasury sits at zero and runs 574 bn of arrears by the end. That shortfall makes the line's own second, export-led project unaffordable, and paying debt principal while in arrears only moves money from one ledger to the other. Output does beat the quiet baseline: +30% against +19%. Almost all of the market path's costs come from one choice, though: refusing Marco at 3.1. The Ibicuí strike that follows takes about 17 points of GDP and cuts the rail exports from 6 turns to 2. Ten FC of community meals avoids all of it, on every path. The best-scoring "market" term drops the tax cut for the loophole reform, buys off the strike, and runs for the Popular Movement, not the Capital Party: +42.6% GDP, +6.6 CoL, no arrears, two projects, a landslide. So the market identity is dominated by a mixed plan. The incoherent borrow-and-spend plan beats both on GDP (+53%) and CoL (+9.1), because borrowing and arrears carry almost no cost.

## 2. The plan played (route `market()` in the appendix)

| Turn | Scene | Choice | Why it belongs to the line |
|---|---|---|---|
| 1.1 | p1-panorama | Keep the port director independent; other nominees on merit (`opp_price_1 = 2`) | no patronage at the port |
| 1.2 | p1-treasury-briefing | Tell the public; cost Corvel's works at fair prices; "I don't want to borrow more" (`no_more_fund`) | fiscal restraint |
| 1.3 | p1-great-project | National railway (`great_project = 4`) | export-led capacity |
| 2.1 | p2-fund-mission | "Credible plan. Kunasai pays its debts" (`fund_tone = 1`) | openness to the Fund |
| 2.1 | term-port | Independent shortlist; confirm cleared staff; publish reasons | port settlement on business terms |
| 2.2 | term-budget-bargain / vote | Leave district requests with the benches (`term_districts = private`); OPP small favour → `growth` ceiling | needed for the CP nomination platform |
| 2.3 | term-debt | Principal paydown at the screen maximum (8.5 bn/turn) | pay down debt |
| 2.3 | term-first-allocation | Planning regular, everything else inherited low | lean state, works funded |
| 2.3 | mandates | Great Project office; higher education; coalition office; no labour compact; no clinics or transfers | — |
| 3.1 | p2-contractor | Open international tender (`contractor = 3`, +10 FC, one turn slower) | private and foreign contractors |
| 3.1 | p2-pryce / p2-sadrah | "The Federation is an important partner" (`pryce_tone = 1`); Zharan: "We'll study it" | openness to the Federation |
| 3.1 | p2-site-rail | Engineers' alignment | — |
| 3.1 | p3-marco | "The government can't buy every strike off" | settle with business, not the unions |
| 3.2 | p3-crisis-strikes | Emergency package to Congress → fails → unresolved (`strike_outcome = 4`) | no decree, no force |
| 3.2 | p2-dry-season | "The state government must use its own funds first" (`famine_relief = 3`) | no federal relief |
| 3.2 | p2-arguedas | "Trade, yes. Anything political, not yet" (`np_seed = 3`) | trade agreements |
| 3.3 | p3-strawberry | "The market stays open" | no tariff |
| 3.3 | term-award-1-4 | Existing yard (65 FC) | — |
| 4.1 | term-pec-draft / vote | Equal seats + state revenue retention + line-item veto; passed (CP appeal, OPP concession, swing senator) | CP platform |
| 4.2 | p3-tax-reform | Lower and simpler taxes; passed with the CP deal (domestic 0.30 → 0.27, trade 0.10 → 0.08) | the line's core |
| 4.2 | p3-crisis-impasse (fired) | Wait them out | — |
| 4.3 | fiscal-accounts | Timetable for authorized orders | — |
| 5.1 | term-midterm-allocation | Keep the balance for the second project | restraint |
| 5.1–5.2 | regional water, Tapira, Tekoku | Hold, wait, current office (no new spending) | restraint |
| 5.3 | term-project-second | Rare earths, cleared yard | export-led |
| 6.1 | term-award-2-1 | **Unaffordable** (cash 0) → returned for revision | — |
| 6.1 | fiscal-payment-date | "Set a principal payment" is hidden (needs FC > 0) → current | — |
| 6.3 | term-arenza / term-export-order | Sign the shared operating arrangements; Arenzan order on the shared schedule | trade agreement and exports |
| 7.1 | term-export-port-clearance | Wait for a berth (the unresolved strike suspended loading) | — |
| 8.1 | term-nomination | Capital Party invitation (offered by `cp_nomination_platform`) → filed | CP candidacy |
| 8.3 | term-election | Re-elected 141.6 to 138.4 (Solano) | — |

What the path depends on: the railway at 1.3 (the only project with an export scene); `term_districts = private` at 2.2 and the PEC passing with retention and line-item veto at 4.1 (together they make the CP offer); the CP whip deal at 4.2 (without it the cut is watered down); `np_seed ≥ 1` at 3.2 (for `term-arenza`); and whether the strike is settled at 3.1–3.2.

## 3. Results

Chapter-end values, after the turn's simulation. Region order: Ibicuí / Tekoku / Tapira / Mognagna / Ibira.

### Market line (as played above)

| At | FC | Rev/turn | Debt | Interest | Arrears | GDP (Δ%) | Output | Approval | Stability | CoL | Crises |
|---|---|---|---|---|---|---|---|---|---|---|---|
| start | 30 | 429.4 | 1174 | 47.0 | 0 | 1333 (0.0) | 634/252/272/126/50 | 41/15/25/80/70 | 80/100/80/65/30 | 68/73/64/40/18 | — |
| ch1 | 66 | 437.9 | 1174 | 47.0 | 0 | 1362 (2.1) | 648/254/278/129/52 | 36/13/25/80/65 | 81/99/81/66/31 | 69/74/66/41/19 | — |
| ch2 | 90 | 444.0 | 1166 | 46.6 | 0 | 1382 (3.7) | 658/258/282/131/53 | 39/14/25/83/68 | 79/99/80/66/29 | 69/74/66/41/19 | — |
| ch3 | 34 | 440.7 | 1140 | 45.6 | 0 | 1372 (2.9) | 652/257/280/131/52 | 38/10/25/85/70 | 78/98/79/66/29 | 70/75/66/41/19 | strikes |
| ch4 | 0 | 395.6 | 1115 | 44.6 | 62 | 1379 (3.5) | 658/257/281/132/51 | 42/12/26/83/69 | 80/96/80/66/29 | 70/75/65/41/19 | +impasse |
| ch5 | 0 | 414.4 | 1089 | 43.6 | 207 | 1449 (8.7) | 694/268/296/137/53 | 45/14/27/83/71 | 82/98/82/67/30 | 71/75/67/41/19 | |
| ch6 | 0 | 437.2 | 1064 | 42.6 | 349 | 1534 (15.1) | 737/283/315/143/56 | 46/15/27/83/72 | 82/100/81/67/31 | 73/76/67/41/18 | |
| ch7 | 0 | 460.3 | 1038 | 41.5 | 486 | 1620 (21.5) | 780/300/332/148/59 | 46/16/27/83/72 | 82/100/81/67/31 | 74/77/67/40/18 | |
| final | 0 | 488.5 | 1021 | 40.9 | 574 | 1724 (29.4) | 836/312/365/152/60 | 47/16/28/83/72 | 82/100/81/67/31 | 75/78/67/40/18 | strikes, impasse |

Ending: Capital Party candidacy, re-elected 141.6 to 138.4 against Solano. Lucas is not in the field on a CP run. Best-scoring candidate per state: Lara wins only Ibicuí (L31 / N6); Solano leads Tekoku (20.0 to 18.7), Tapira, Mognagna and Ibira. The cube-weighted population count carries it by 3 points. Epilogue lines reached: re-elected; "parts of the works people are already using"; the shared Arenzan export receipt; the published constitutional text. **No epilogue line mentions the tax reform, the debt paid down, the arrears or business.**

### Quiet baseline (railway, no reform, inherited budget, PM)

| At | FC | Rev/turn | Debt | Interest | Arrears | GDP (Δ%) | Output | Approval | Stability | CoL | Crises |
|---|---|---|---|---|---|---|---|---|---|---|---|
| ch2 | 103 | 442.7 | 1174 | 47.0 | 0 | 1378 (3.4) | 656/257/281/131/53 | 39/12/25/83/68 | 79/99/80/66/29 | 69/74/66/41/19 | — |
| ch4 | 88 | 459.6 | 1174 | 47.0 | 0 | 1426 (7.0) | 676/266/292/138/54 | 41/16/27/86/72 | 81/100/82/69/31 | 72/75/67/44/19 | — |
| ch6 | 168 | 484.6 | 1174 | 47.0 | 0 | 1510 (13.3) | 707/280/320/146/58 | 40/15/27/86/74 | 80/100/81/68/32 | 73/77/68/44/20 | — |
| final | 264 | 505.1 | 1174 | 47.0 | 0 | 1580 (18.5) | 734/291/341/152/61 | 41/15/26/86/74 | 80/100/81/68/32 | 73/78/68/44/20 | — |

Ending: PM candidacy, runoff, re-elected 179.5 to 100.5 against Lucas. The quiet government loses Ibicuí (L20 / C26) but wins the north. The strike never fires, because the harness's default at 3.1 is the housing palliative. 264 bn is left unspent at the end, with no reward for it.

### Incoherent mix (tax cut + Fund loan + large settlement + Planning high + transfers + labour compact + sanitation then mine + Zharani memorandum + nationalist tone)

| At | FC | Rev/turn | Debt | Interest | Arrears | GDP (Δ%) | Output | Approval | Stability | CoL | Crises |
|---|---|---|---|---|---|---|---|---|---|---|---|
| ch2 | 234 | 445.8 | 1350 | 54.0 | 0 | 1388 (4.2) | 660/259/283/133/53 | 40/13/24/85/71 | 80/99/80/67/30 | 69/74/65/42/20 | — |
| ch4 | 0 | 447.9 | 1350 | 54.0 | 1 | 1562 (17.2) | 748/287/313/153/62 | 43/17/27/90/76 | 81/100/81/70/32 | 75/73/65/47/23 | — |
| ch6 | 0 | 514.1 | 1350 | 54.0 | 332 | 1808 (35.7) | 873/324/355/179/77 | 43/16/27/89/79 | 81/100/81/69/34 | 78/73/63/50/27 | — |
| final | 0 | 573.8 | 1350 | 54.0 | 598 | 2030 (52.3) | 987/357/392/203/91 | 45/16/28/89/80 | 82/100/81/69/35 | 82/73/61/53/30 | — |

Ending: PM candidacy, re-elected 141.1 against 68.3 (Lucas) and 70.6 (Solano). No crisis fires. **Best GDP and best CoL of the three.** The 176 bn Fund loan adds about 0.5% growth every turn for the rest of the term, at 7 bn of interest, and the 598 bn of arrears cost nothing beyond a capped 4-point tilt to Lucas.

Summary of the three, plus the best market-flavoured variant:

| Plan | GDP | ΔCoL | FC end | Debt end | Arrears | Crises | Party | Result (totals) |
|---|---|---|---|---|---|---|---|---|
| Market line | +30.1% | +3.8 | 0 | 1021 | 574 | strikes, impasse | CP | re-elected 141.6 / Solano 138.4 |
| Quiet baseline | +19.2% | +4.6 | 264 | 1174 | 0 | — | PM | re-elected 179.5 / Lucas 100.5 (runoff) |
| Incoherent mix | +53.2% | +9.1 | 0 | 1350 | 598 | — | PM | re-elected 141.1 / 68.3 / 70.6 |
| State-led reference (light) | +12.7% | +6.4 | 784 | 1174 | 0 | — | PM | re-elected 161.7 / Lucas 118.3 (runoff) |
| "Best market": loopholes reform, meals for Marco, port window registered, PM run | +42.6% | +6.6 | 188 | 981 | 0 | impasse | PM | re-elected 192.6 / 35.0 / 52.5 |

Did the Treasury stay solvent? Only without the tax cut: no reform leaves 41 FC, the loophole reform 128 FC. Does output grow more than the quiet baseline? Yes in every market variant (+24% to +48%), mainly from Planning at regular (+5.4 points summed over the term), the tax cut (+3.5) and the railway, minus crises (−9.6).

## 4. Sensitivity

Each row changes one decision from the market line (17 variants; all other choices as in §2).

| Change | GDP | ΔCoL | Arrears | Crises | Result |
|---|---|---|---|---|---|
| reference | +30.1% | 3.8 | 574 | strikes, impasse | CP, 141.6 / 138.4 |
| no tax reform | +23.9% | 5.0 | 0 | same | 141.8 / 138.2 |
| loophole reform instead | +25.8% | 5.3 | 0 (FC 128; mine awarded and operating) | same | 150.7 / 129.3 |
| tax cut watered down (no CP deal) | +27.7% | 4.5 | 214 | same | 140.8 / 139.2 |
| no principal paydown | +30.1% | 3.8 | 473 (debt 1174) | same | identical |
| strike: decree (30 FC) | +40.1% | 6.1 | 226 | same | 149.8 / 130.2 |
| strike: force | +40.4% | 5.4 | 191 | same | 150.2 / 129.8 |
| Marco: port wage talks | +30.5% | 3.8 | 572 | strikes still fire | ≈ reference |
| **Marco: community meals (10 FC)** | **+47.6%** | 5.2 | 567 | impasse only | 149.8 / 130.2 |
| export: register the shared port window | +36.0% | 4.2 | 572 | same | 146.1 / 133.9 |
| mine first (Halvard), rail second | +28.0% | 4.0 | 605 | same | 0 export turns |
| **PM nomination instead of CP** | +30.1% | 3.8 | 574 | same | **148.3 / 66.8 / 64.8** |
| PEC withdrawn (no CP platform → PM) | +30.0% | 3.8 | 548 | same | **197.6 / 82.4** |
| dry season: army delivery | +27.7% | 4.5 | 224 | same | 140.8 / 139.2 |
| rail via Zharani loan, reserved export slots | +40.2% | 3.1 | 192 | same | **lost**: Solano 157.4 (submission 8) |

Single decisions that swing the result most:
1. **The strike, settled or not (3.1–3.2): about 17 GDP points.** Of that, crisis shock and drag take 6.4% of growth (shock 2 + drag 1.2 + unresolved 0.2/turn for 16 turns), and the suspended port cuts rail exports from 6 turns to 2. Ten FC of community meals at 3.1 avoids all of it.
2. **The nomination: CP is a trap.** The CP run applies −8 candidacy and judges Lara halfway to the CP compass. A term that leaves the PM 197.6 to 82.4 ahead ends 141.6 to 138.4 on the CP ticket. No character says the CP ticket is weaker; the delegate's line reads as an endorsement.
3. **The tax cut: +6 GDP points for −45 bn/turn.** It is the source of every arrear on the line and of the unaffordable second award.
4. **Which way the export agreement leans.** Zharani reserved slots add 10 GDP points and lose the election (the submission tilt to Solano). The Arenzan shared order is safe but starts late (6.3) and only ships if the port is clear.

Dominant choices (right on every path):
- **Buying off Marco** (meals 10 FC, or housing 20 FC). Cheapest, largest payoff in the game.
- **Borrowing the Fund maximum at 2.3** (176 bn). The growth term `borrowing` stays on for the whole term (`growth.ts`: debt above the inherited balance, never decays), and interest is 4%/turn on the loan. Paired with arrears that cost nothing, borrowing beats restraint on every axis. The great-powers specialist measured the same thing.
- **Not paying principal.** Paydown lowers debt by 153 bn and raises arrears by 101 bn, because `scheduledDebtPrincipal` keeps charging through the arrears ledger at FC 0. No election, growth or relation term reads the debt level.

Traps with no warning a character could give:
- **The tax cut has no lever to pay for it.** Ministry cuts save at most about 18 bn/turn and hurt the line further: cutting Health sets `transfers_cut` (strike pressure +2), and the lean allocation loses IPI, the tax vote and the election (T1 in §6: Solano 150.1). Fontes's 4.2 note gives the rates, but no one says "this is more than we have".
- **The second project is gone.** The line's own export-led project (mine, 65 FC at 6.1) is unaffordable because of the line's own tax cut. Nothing at 5.3 (`term-project-second`) warns that the cash will not be there.
- **The rare-earth export route is not reachable.** `exports.ts` grows Ibira only when `flags.export_agreement` is set, and no scene sets it. Mine-first therefore gives 0 export turns. The line's most natural project (concession mining for export) is quietly impossible.
- **The CP ticket** (above).
- **Paying principal while in arrears** (above).

Quietly impossible: a market term that cuts taxes, pays down debt and completes both projects. Within the engine's numbers the three cannot coexist.

## 5. Where the path is thin as a story

Decisions that belong to the market line, by chapter (from the trace):

| Chapter | Market decisions on offer | Assessment |
|---|---|---|
| 1 | Treasury "don't borrow more", port director, railway | good |
| 2 | Fund tone, port appointments, district requests, principal paydown, lean allocation | good, but all are refusals or bookkeeping; **business never appears** |
| 3 | tender, Pryce, Sadrah, Marco, strike, Arguedas trade, dry season, Strawberry open market | dense; the best chapter for this line |
| 4 | PEC retention and veto, tax reform | good, but the tax cut's cost is invisible |
| 5 | only refusals: hold water, wait on Tapira, current Tekoku office, choose the second project | **silent**: no positive market act |
| 6 | award 2 (unaffordable), Arenza terms | thin; `fiscal-payment-date` hides "set principal" at FC 0 |
| 7 | port clearance (only if the strike is unresolved) | **silent** for this line |
| 8 | CP nomination (a trap) | present but misleading |

Mechanics in the engine with no scene to pull them:
- `export_agreement` / `export_order` / `export_terms` (the generic export contract, mine and river capacity): no scene sets them.
- The `business` faction (opinion −1, capacity 60, portrait `brandt`): it moves only in `p3-marco`, `p3-tax-reform` and `term-labor-compact`, and every change drifts back to −1 by the end. No scene has a business character, and nothing reads `opinion.business`.
- `party-capital-chairs` and `party-capital-register` (CP scenes) are gated on the tobacco and agriculture threads, not on the economic line.
- `debt_policy = 1` and a falling debt balance: nothing reads them (no relation, election or growth term).
- `p2-budget` (Fontes's debt scene with Fund conditions) is not in the calendar; `term-debt` replaced it.

Scenes with no mechanical effect for this line: `fiscal-accounts`, `fiscal-revised-estimate` and `term-final-forecast` set instruction flags read only by later prose. `term-results` (keep) does nothing.

Story costs, and whether people show them: the Ibicuí strike is well announced (Marco in person at 3.1, the strike scene with Sena and Salgado). Mognagna's refused relief is shown at 3.2 (Porper and Dara, approval −3), but Mognagna approval recovers to 83 and its CoL stays flat (40, against 44 on the quiet path). Ibira shows no cost at all (approval 72). The Popular Movement bench never reacts to the tax cut beyond `pm opinion −1`. The arrears are the cost nobody voices: by chapter 6 the state owes 349 bn and no character says so in a way tied to the tax cut. Only the `fiscal-arrears-settlement` scene appears, as an accounting question.

Distinct from the state-led line? Yes, electorally: the market line wins Ibicuí (ECON −4, relevance 0.8, 100 of 280 population) and loses Mognagna and Ibira; the state-led and quiet lines do the reverse. In choices, though, the two converge. Both should buy off Marco and both should borrow the maximum, and the loophole reform beats both signature reforms on balance.

## 6. Proposals

### Tuning (measured in scratch overrides)

| # | Constant / place | From → to | Measured effect |
|---|---|---|---|
| T2 | `p3-tax-reform` "lower and simpler" applied effects | domestic −3% / trade −2% → **−2% / −1%** (watered −1.5% → −1%) | market arrears 574 → 362; GDP 30.1% → 28.5%; result unchanged |
| T3 | new lean-state clause carried by the same reform (procurement and payroll) | `nation.costPerCapita × 0.96` when `tax_reformed = 2` | with T2: arrears 574 → 175; with T2 + port window + meals: arrears 140, GDP +45.8%, CoL +5.6, re-elected 151.9 / 128.1 |
| T4 | rare-earth offtake (Federation, standard terms) as a scene sets `export_agreement = 'standard'`, `export_order = 'signed'` once the mine operates | none → scene (S3 below) | mine-first market: export turns 0 → 11; GDP 28.0% → 42.7%; result 142.8 → 152.3 |
| T5 | `crises.json` strikes, `flag.strike_palliatives` | −4 → −3 (do not go to −2: −2 lets the strike fire even with meals on the market line) | makes meals one tool among several instead of a switch; pair with S1 |
| T6 | `ELECTION_TUNING.candidacy.cp` when `cp_nomination_platform` | −8 → **−4** (`cpBlend` 0.5 → 0.3 optional) | CP run 141.6 / 138.4 → 163.1 / 116.9 (with blend 0.3: 172.7 / 107.3) |
| T9 | arrears drag on output (new, `growth.ts`, a `crises` part) | 0 → −0.002% per turn per bn of arrears | market 30.1% → 20.1% and lost; incoherent 53.2% → 42.2%; M-best unchanged (no arrears). Makes solvency matter for every line. |
| T10 | `GROWTH_TUNING.borrowing` lasts six turns after the loan (reference debt catches up) | permanent → 6 turns | incoherent GDP 53.2% → 43.9%; with T9 → 33.5% |
| — | `scheduledDebtPrincipal` (`turn.ts`) | pay principal even at FC 0 → skip principal when the cash cannot cover it (or refuse policy 1 when arrears > 0) | removes the paydown-into-arrears trap (paydown: arrears +101 for debt −153) |

Tested and not recommended: arrears accruing 4%/turn (T7) and a smaller `tiltArrears` (T8). Neither changes any result, because the tilt is already at its cap of 4.

T9 and T10 need agreement with the econ-state and great-powers specialists. They are the only changes that stop borrow-and-spend from dominating every line.

### Skeleton scenes (six)

**S1 `term-port-productivity` — "The Wage Floor at Katanaí"** (3.2, before the strike scene; when `done.p3-marco && !flag.strike_palliatives && !flag.port_talks`; cast: Brandt for business (the existing `business` face), Dorival Sena, Marne). The port operators offer to fund a wage floor and a shift bus in return for a five-year concession extension. Tone: hard bargaining, no villains. Choices:
1. "Extend the concession on those terms": `[flag: port_concession = wage_floor]`, `[business opinion +2]`, `[unions opinion +1]`, `[cp opinion +1]`; strike pressure −3 (new `crises.json` term). Later read by S6 and the epilogue.
2. "Extend it without the wage floor": `[flag: port_concession = plain]`, `[business opinion +3]`, `[unions opinion −2]`; strike pressure +1.
3. "No extension; the Treasury will not sell the port's future": no change.
This gives the market line its own answer to the strike: business pays, not the Treasury. It removes the "meals or ruin" switch.

**S2 `fiscal-tax-gap` — "What the Lower Rates Cost"** (4.3; when `flag.tax_reformed == 2`; cast: Fontes, Livia). Fontes brings the first month's receipts. He names the revenue shortfall in money (allowed by the author's rule) and says which bills will wait. Choices:
1. "Cut procurement and payroll to match" (lean-state clause): `[flag: lean_state = true]`; `costPerCapita × 0.96`; `[pm opinion −1]`; `[unions opinion −1]`.
2. "Sell the state's minority stakes" (one-off): `[gain: 40 FC]`, `[flag: stakes_sold = true]`, `[cv opinion −2]`.
3. "Carry the shortfall; growth will close it": `[flag: tax_gap_carried = true]`. Arrears follow, and Fontes's line returns at 6.1.
This makes the trap visible through a person and offers two market ways out.

**S3 `diplomacy-mine-offtake` — "The Buyer for Tauá"** (from 5.1; when `project1_operating == 1 || project2_operating == 1`, or awarded with `contractor == 2`; cast: Pryce, Aroun). The Federation offers a standard offtake for the rare earths. Choices:
1. "Standard terms": `[flag: export_agreement = standard]`, `[flag: export_order = signed]`, `[federation relation +1]`.
2. "Exclusive concession": `[flag: export_agreement = concession]`, `[flag: export_order = signed]`, `[federation relation +3]`, plus a submission point (add to `submission()`).
3. "Sell on the open market later": no flags.
This pulls the existing generic export contract, which currently has no scene.

**S4 `party-business-council` — "The Chamber's Dinner"** (5.2; when `opinion.business >= 1 || flag.tax_reformed == 2 || flag.contractor == 3`; cast: Brandt, Lucas Belzens). The positive market act for chapter 5. Business proposes a private co-investment for the second project. Choices:
1. "Accept co-investment for the second award": `[flag: private_coinvestment = true]`; the 6.1 award costs −20 FC, and the round-2 project is operated under concession (later epilogue line).
2. "A public–private training fund instead": `[cost: 10 FC]`, `[ca opinion +1]`, education +1 @ ibicui, tekoku.
3. "Keep the government at arm's length": `[business opinion −1]`.
This makes the second project affordable for a restrained Treasury that has earned it.

**S5 `term-ratings-review` — "The Bank's Reading"** (6.2; when `flag.debt_policy == 1 && !flag.arrears`, or alternatively `flag.arrears > 150`; cast: Fontes and a Fund officer). Two faces of one scene. A clean ledger brings a lower rate (`interestRatePerTurn` −0.5 point for the rest of the term, and a +1 Federation relation). Arrears bring a surcharge or a supervision condition, written to a flag the great-powers arc already reads (`fund_conditions`). This finally rewards restraint and punishes insolvency through people.

**S6 `term-market-record` — the late-term account** (7.2; when `tax_reformed == 2 || port_concession || export_agreement || private_coinvestment`; cast: Marco and Brandt in the same week, with Amanda's diary). Marco's neighbourhood and the Chamber report what the lower rates and concessions did. Choices to publish the concession terms (`[flag: concession_terms_public = true]`, adds to the coalition count) or keep them private (`[flag: corruption += 0.5]` if `port_concession == plain`). Later consumers: the final address, the last interview and two epilogue lines (tax reform; concessions).

Also: give `term-nomination` one line from Livia or Mertens before the CP option, saying the PM base will not follow her onto that ticket. Better still, apply T6 so the CP run is a real choice.

## 7. Cross-dependencies

- **Cartels and security:** none direct. The `famine_relief = 3` refusal raises strike pressure; the cartels arc may read Ibira's stagnant CoL (18 throughout) for recruitment.
- **Religion:** none measured. FFF backs the tax cut (`tax_reform` fff +0.5).
- **Nationalism and identity:** submission tilt (`election.ts submission()`). Pryce deference and the Fund's "credible plan" count +2 on this line; the Zharani reserved slots (+5) lose the election. S3's concession variant must add to `submission()`.
- **Corruption:** CP nomination requires `term_districts = private` (district money "left with the benches"). The market line's path to the CP ticket runs through the patronage the line otherwise rejects. Flag for the corruption arc: the platform should not require `private`.
- **Education and technology:** "The market stays open" at Strawberry closes the hub (`strawberry_research` needed). The ed-tech hand-over proposes a `tech_partner == 'federation'` gate, which would reopen the hub for this line.
- **Regional foreign politics:** `term-arenza` (6.3) is the only reachable export agreement for a Federation-friendly line, and it arrives late (order at 6.3, first dispatch at 7.1 at the earliest). Moving `term-arenza` earlier (5.2) would add up to three export turns; this was not measured.
- **Great powers and debt:** the borrowing and paydown findings match their note: pay max costs −101 cash against hold, and borrowing has no cost beyond CoL. T9, T10 and S5 overlap with their proposals.
- **Great Projects:** award 2 is unaffordable after the tax cut; the export contract is unwired for mine and river; the open-tender pace (+1 turn) and the 4.1 incident ("full investigation", the harness default, sets `project_delayed`) push the railway's opening back.
- **econ-state specialist:** both lines' dominant choices are the same: meals for Marco and the maximum Fund loan. Both should agree on T9/T10 and on whether the strike needs S1-style alternatives on their side (a public housing answer).

## 8. Open questions for the author

1. **Should a tax cut be able to pay for itself within a term?** Recommended default: no, but the line must offer a way to finance it (S2: lean state or asset sales) and a person who names the gap.
2. **Should running for the Capital Party be a viable re-election path, or a sacrifice?** Default: viable but harder than the PM ticket (T6 at −4), announced by a character.
3. **Should unpaid bills hurt the economy and the polls during the term?** Default: yes (T9 plus S5). Without it, solvency means nothing on any line.

## Appendix: scratch script

Three files under `tests/scratch/economy-market/` (deleted after the run). Run with `npx vitest run tests/scratch/economy-market`; output goes to the scratchpad as Markdown tables.

### lib.ts

```ts
// Scratch harness for the market-oriented line (economy-market specialist). Drives the real engine via the route harness.
import { runRoute, type Route, type Trace } from '../../routes/harness';
import { taxRevenue, debtInterestDue } from '../../../src/core/turn';
import { regionScores, termRecord, coalitionCount, submission } from '../../../src/game/election';
import type { GameState } from '../../../src/core/types';
import { nationalGrowth } from '../../../src/game/growth';

export const R = ['ibicui', 'tekoku', 'tapira', 'mognagna', 'ibira'] as const;
const out = (s: GameState) => Object.values(s.regions).reduce((a, r) => a + r.output, 0);
const r0 = (x: number) => Math.round(x);
const r1 = (x: number) => (Math.round(x * 10) / 10).toFixed(1);

export interface Row { at: string; fc: number; rev: number; debt: number; int: number; arrears: number; gdp: number; reg: Record<string, { out: number; app: number; stab: number; col: number }>; crises: string[] }
export interface Result { parts: Record<string, number>; name: string; rows: Row[]; trace: Trace; gdp0: number; col0: Record<string, number>; final: Row; summary: Record<string, unknown> }

function row(s: GameState, at: string): Row {
  const reg: Row['reg'] = {};
  for (const id of R) { const r = s.regions[id]!; reg[id] = { out: r.output, app: r.approval, stab: r.stability, col: r.col }; }
  return { at, fc: s.resources.FC, rev: taxRevenue(s), debt: s.nation.debt ?? 0, int: debtInterestDue(s), arrears: Number(s.flags.arrears ?? 0), gdp: out(s), reg,
    crises: Object.entries(s.crisis).filter(([, c]) => c.fired).map(([id]) => id) };
}

export function play(name: string, route: Route, tweak?: () => () => void): Result {
  const undo = tweak?.();
  const rows: Row[] = [];
  const parts: Record<string, number> = {};
  let gdp0 = 0; const col0: Record<string, number> = {};
  try {
    const trace = runRoute({ ...route, setup: g => {
      route.setup?.(g);
      gdp0 = out(g.state); for (const id of R) col0[id] = g.state.regions[id]!.col;
      rows.push(row(g.state, 'start'));
      const start = g.startTurn.bind(g);
      // growth components per turn, computed on a clone so the real crisis-shock bookkeeping is untouched
      g.startTurn = () => { if (!g.state.flags.term_ending && !g.state.flags['growth.paused']) { const p = nationalGrowth(structuredClone(g.state)).parts; for (const [k, v] of Object.entries(p)) parts[k] = (parts[k] ?? 0) + v; } return start(); };
      const end = g.endTurn.bind(g);
      g.endTurn = () => { const at = `${g.state.chapter}.${g.state.turn}`; const res = end(); if (at.endsWith('.3')) rows.push(row(g.state, 'end ch' + at[0])); return res; };
    } });
    const s = trace.game.state, f = s.flags;
    const final = row(s, 'final');
    const scores: Record<string, string> = {};
    for (const id of R) { const sc = regionScores(s, s.regions[id]!); scores[id] = `L${r1(sc.lara)}/C${r1(sc.lucas)}/N${r1(sc.solano)}`; }
    const rec = termRecord(s);
    const summary = {
      ending: f.term_ending, winner: f.election_winner, candidate: f.candidate, runoff: f.runoff,
      totals: ['lara', 'lucas', 'solano'].map(c => `${c} ${r1(Number(f['election.total.' + c] ?? 0))}`).join(', '),
      gdpPct: r1(rec.gdpPct), colNat: r1(rec.col), submission: submission(s), coalition: coalitionCount(s),
      budget: f.budget_outcome, tax: `${f.tax_direction ?? '-'}:${f['vote.tax_reform'] ?? '-'} dom ${s.taxes.domestic.toFixed(3)} trade ${s.taxes.trade.toFixed(3)}`,
      projects: `${f.project1_awarded ?? '-'}/${f.project2_awarded ?? '-'} op ${f.project1_operating ?? '-'}/${f.project2_operating ?? '-'}`,
      exportTurns: f.export_turns ?? 0, strike: `${f.strike_outcome ?? '-'}${f.strike_unresolved ? ' unresolved' : ''}`,
      pec: f['vote.term_pec'], cpPlatform: !!f.cp_nomination_platform, scores, warnings: trace.warnings.length,
    };
    return { name, rows, trace, gdp0, col0, final, summary, parts };
  } finally { undo?.(); }
}
```

### routes.ts (market line and comparison routes)

```ts
import type { Route } from '../../routes/harness';

export const nominate = {
  cpFirst: [/capital party invitation/i, /take up the capital party/i, /file the capital party/i, /seek the popular movement/i, /ask the popular movement/i, /file the popular movement/i],
  pm: [/seek the popular movement/i, /file the popular movement/i],
};

export function market(over: Partial<Record<string, RegExp[]>> = {}, extra: Partial<Route> = {}): Route {
  return {
    first: ['p2-site-rail', 'p2-pryce', 'p2-sadrah', 'term-arenza', 'term-export-order', 'term-export-dispatch', 'region-taua-second-scope'],
    skip: ['diplomacy-financing-request'],
    deals: { term_budget: { opp: 'small' }, tax_reform: { cp: 'deal', opp: 'small' }, term_pec: { cp: 'appeal', opp: 'medium-ipi', independents: 'swing' } },
    debt: { policy: 1, amount: 99 },
    budget: { first: { planning: 'regular' } },
    ...extra,
    picks: {
      'p1-panorama': [/i'm ready to decide/i, /keep the director independent/i],
      'p1-treasury-briefing': [/let's talk about what we do now/i, /in plain language/i, /at fair prices/i, /don't want to borrow more/i],
      'p1-great-project': [/national railway/i],
      'p2-fund-mission': [/i'll give you our position/i, /credible plan/i],
      'term-port': [/independent shortlist/i, /confirm the department/i, /publish the board/i],
      'term-budget-bargain': [/leave the requests with the benches/i],
      'term-debt': [/direct some of the balance to principal/i],
      'term-mandate-planning': [/staff the great project office/i],
      'term-mandate-health': [/keep the current instructions/i],
      'term-mandate-education': [/fund research and higher education/i],
      'term-mandate-justice': [/keep the current instructions/i],
      'term-mandate-chief_of_staff': [/staff the coalition office/i],
      'term-mandate-defense': [/keep the current instructions/i],
      'term-mandate-intelligence': [/keep the current instructions/i],
      'p2-contractor': [/hear the options/i, /open international tender/i],
      'p2-pryce': [/here is our position/i, /important partner/i],
      'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /study it/i],
      'p2-site-rail': [/establish the direction/i, /engineers' alignment/i],
      'p3-marco': [/here's what i can do now/i, /buy every strike off/i],
      'p3-crisis-strikes': [/here is what we'll do/i, /emergency package/i, /keep trying/i],
      'p2-dry-season': [/here is what we'll do/i, /state government must use its own funds/i],
      'p2-arguedas': [/here's my answer/i, /trade, yes/i],
      'p3-strawberry': [/here's my answer/i, /market stays open/i],
      'term-award-1-4': [/existing yard/i],
      'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /retain more receipts/i, /take up presidential powers/i, /veto on separable lines/i, /file this draft/i],
      'term-pec-vote': [/call the vote/i],
      'p3-tax-reform': [/here's what we'll propose/i, /lower and simpler/i],
      'term-midterm-allocation': [/keep the balance for the second project/i],
      'term-regional-water': [/leave the existing schedule/i],
      'term-tapira': [/return after/i],
      'term-tekoku': [/use the current office/i],
      'term-project-second': [/rare earths/i],
      'region-taua-second-scope': [/use the cleared yard/i],
      'term-award-2-1': [/sign the work order/i],
      'term-final-forecast': [/keep the signed commitments/i],
      'term-final-allocation': [/keep the balance in reserve/i],
      'fiscal-payment-date': [/set a principal payment/i],
      'fiscal-revised-estimate': [/protect the schedule/i],
      'term-arenza': [/sign the shared operating/i],
      'term-export-order': [/arenzan order/i],
      'term-export-dispatch': [/send the shared timetable/i],
      'term-labor-compact': [/keep the existing rules/i],
      'term-nomination': nominate.cpFirst,
      'term-campaign': [/continue with the public appearances/i],
      ...over,
    } as Record<string, RegExp[]>,
  };
}

export function quiet(): Route {
  return {
    skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
    deals: { term_budget: { opp: 'small' } },
    picks: {
      'p1-great-project': [/national railway/i], 'term-award-1-4': [/existing yard/i],
      'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i],
      'term-project-second': [/leave the capital uncommitted/i],
      'term-nomination': nominate.pm, 'term-campaign': [/continue with the public appearances/i],
    },
  };
}

export function incoherent(): Route {
  return {
    first: ['p2-sadrah', 'term-export-order', 'term-export-dispatch'],
    skip: ['diplomacy-financing-request'],
    debt: { policy: 2, amount: 1000 },
    deals: { term_budget: { opp: 'medium-fc', cv: 'favours', ca: 'appeal', cp: 'appeal', fff: 'appeal' }, tax_reform: { cp: 'deal', opp: 'small' } },
    budget: { first: { planning: 'high', health: 'regular', justice: 'regular' } },
    picks: {
      'p1-treasury-briefing': [/let's talk about what we do now/i, /make clear it was the last government/i, /keep it here/i, /room for a great project first/i],
      'p1-great-project': [/housing and sanitation/i],
      'p2-fund-mission': [/i'll give you our position/i, /decide what is good for kunasai first/i],
      'term-budget-bargain': [/restore district funds/i], 'term-debt': [/draw on the fund offer/i],
      'term-mandate-health': [/expand household transfers/i], 'term-mandate-justice': [/open compact negotiations/i],
      'term-mandate-planning': [/municipal works/i], 'p2-contractor': [/hear the options/i, /pay their prices/i],
      'p2-pryce': [/here is our position/i, /choose its partners on its own terms/i],
      'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i],
      'p3-marco': [/here's what i can do now/i, /temporary housing/i],
      'p2-dry-season': [/here is what we'll do/i, /emergency programme/i],
      'p3-strawberry': [/here's my answer/i, /import tax on foreign phones/i],
      'term-award-1-6': [/lower blocks/i, /sign the work order/i],
      'p3-tax-reform': [/here's what we'll propose/i, /lower and simpler/i],
      'term-project-second': [/rare earths/i], 'region-taua-second-scope': [/use the cleared yard/i],
      'term-award-2-1': [/sign the work order/i], 'term-labor-compact': [/register the compact/i],
      'term-regional-water': [/authorize the temporary delivery/i], 'term-tapira': [/support the costed planting/i],
      'term-tekoku': [/keep the offices open/i], 'term-final-allocation': [/open the final allocation/i],
      'term-nomination': nominate.pm, 'term-campaign': [/continue with the public appearances/i],
    },
  };
}
```

### tuning hooks (sensitivity and tuning trials)

```ts
import { content, type Route } from '../../routes/harness';
import { ELECTION_TUNING } from '../../../src/game/election';
import type { Game } from '../../../src/game/game';

function onTurn(route: Route, fn: (g: Game) => void): Route {
  return { ...route, setup: g => { route.setup?.(g); const start = g.startTurn.bind(g); g.startTurn = () => { fn(g); return start(); }; } };
}
function crisisWeight(id: string, expr: string, w: number) {
  return () => { const t = content.crises.find(c => c.id === id)!.terms.find(x => x.expr === expr)!; const old = t.weight; t.weight = w; return () => { t.weight = old; }; };
}
function election(patch: Partial<typeof ELECTION_TUNING>) {
  return () => { const old = { ...ELECTION_TUNING }; Object.assign(ELECTION_TUNING, patch); return () => { Object.assign(ELECTION_TUNING, old); }; };
}
// T2 smaller cut; T3 lean-state clause; T4 mine offtake; T9 arrears drag; T10 loan effect fades
const smallerCut = (g: Game) => { const f = g.state.flags; if (f.tax_reformed === 2 && f['vote.tax_reform'] === 'passed' && !f['t2.adj']) { g.state.taxes.domestic += 0.01; g.state.taxes.trade += 0.01; f['t2.adj'] = true; } };
const leanState = (g: Game) => { const f = g.state.flags; if (f.tax_reformed === 2 && !f['t3.adj']) { g.state.nation.costPerCapita *= 0.96; f['t3.adj'] = true; } };
const mineOfftake = (g: Game) => { const f = g.state.flags; if ((f.project1_operating === 1 || f.project2_operating === 1) && !f.export_agreement) { f.export_agreement = 'standard'; f.export_order = 'signed'; } };
const arrearsDrag = (g: Game) => { const a = Number(g.state.flags.arrears ?? 0); if (a > 0) for (const r of Object.values(g.state.regions)) { const k = 1 - a * 0.00002; r.output *= k; r.base.output *= k; } };
const loanFades = (g: Game) => { const f = g.state.flags; if (f.debt_borrowed && typeof f['t10.loan'] !== 'number') f['t10.loan'] = g.state.turnIndex; if (typeof f['t10.loan'] === 'number' && g.state.turnIndex >= Number(f['t10.loan']) + 6) f['baseline.debt'] = g.state.nation.debt ?? 0; };

// examples:
// play('T2+T3', onTurn(onTurn(market(), smallerCut), leanState));
// play('T5', market({ 'p3-marco': [/here's what i can do now/i, /free meals/i] }), crisisWeight('strikes', 'flag.strike_palliatives', -3));
// play('T6', market(), election({ candidacy: { pm: 0, cv: -7, cp: -4 } }));
// play('M-best', market({ 'p3-tax-reform': [/here's what we'll propose/i, /close the loopholes/i], 'p3-marco': [/here's what i can do now/i, /free meals/i], 'term-export-port-clearance': [/register the shared window/i], 'term-nomination': nominate.pm }));
```

Suggested permanent test (for the orchestrator): assert that `market()` with T2+T3 and S1 in place ends with arrears < 50 and GDP between the quiet baseline and the min-max anchor, and that the CP run's result is within 10% of the PM run's.

## Review of merged proposal, draft 1

Read against `_MERGED-PROPOSAL.md` (draft 1) and `mechanics-budget.md` §1, 6 and 7. Nothing was re-measured for this review; the numbers below come from this dossier and from the budget dossier.

### Verdict: whole, with three repairable damages

Every part of the market line has a host: the operators' lever in `p3-marco` (3.1), the gap face of `institution-tax-notice` (4.3), the ore offtake in `term-export-order` and `power-pryce-return`, co-investment in the `term-project-second` hub (5.3), the ratings review in `fiscal-bank-reply` (6.2), and the market face of `term-katanai-terms` (7.2). Ignoring the line (quiet) is unaffected. Three merges, as written, would leave the line damaged.

**D-a. Paying down debt shrinks the room (R6) on top of the tax-cut debit (R5).** As written, R6 debits the full principal (8.5 bn a turn at the screen maximum) from `budget_credit`. If that debit applies at the 2.3 first allocation, a growth ceiling (+8.0) minus 8.5 cannot sign Planning `regular` (+5.0). Planning regular is the line's largest growth term (+5.4 points summed). Add the tax cut's −4 credit and the line can raise nothing at 5.1 or 6.2. The two virtues the market line is built on, paying debt and cutting taxes, would then be the two things that lock it. The budget dossier's market run (43.7 %, re-elected) used R1–R4 only, without R5 or R6. **Smallest repair:** the paydown debit applies from the windows (5.1, 6.2) only, at half the principal; or it is capped so it never takes the ceiling below the signed total plus Planning's step.

**D-b. Co-investment does not reach a Treasury at zero.** With the tax cut, cash is 0 from 4.3, and awards are paid from cash. A 20 FC discount on a 65 FC award (my S4) still leaves a cash call the line cannot meet. Without T2/T3 the round-two project stays unaffordable. **Smallest repair:** in the 5.3 hub, the private co-investment option brings the 6.1 cash call to about 15–20 FC. Its cost is lasting and comes from the partner's share (lower local growth or a CoL drain while the concession runs, plus a submission or corruption point if the terms stay private). Also make the `institution-tax-notice` gap face carry the lean-state choice as a real engine change (`costPerCapita × 0.96`, T3), not prose.

**D-c. The ratings review is gated behind a request the market player never makes.** `fiscal-bank-reply` today needs `fiscal_payment_instruction == 'revised_terms_requested'`. A restrained Treasury that pays principal never asks the Fund for revised dates, so it never hears the reward. **Smallest repair:** widen the `when` to `revised_terms_requested || (debt_policy == 1 && !flag.arrears) || arrears > 150`, with one face per case. Section 3 "Economy" should also list a reward for restraint (my S5: interest −0.5 point per turn for a clean ledger); today it lists only penalties.

### Other points

1. **The CP ticket gets worse under VF.** Section 3 now lets a market president lose the Popular Movement nomination. Combined with the current CP penalty (−8 candidacy, 0.5 blend), the CP ticket becomes the only route, and it is the trap measured in §4: 141.6 against 138.4, versus 197.6 against 82.4 on the PM ticket. Adopt T6 (CP −4 when `cp_nomination_platform` is earned) in the VF calibration, and give `term-nomination` one character line on what the PM base will do. Separately, the platform still requires `term_districts == 'private'`, so a clean market line has to buy the benches to get the ticket. Corruption arc: consider accepting `public` as well.
2. **`term-export-order` must stay unslotted.** Section 2 places the ore offtake at 5.1. If the scene becomes 5.1-only, a mine taken as the round-two project (awarded 6.1, operating from 6.2) never exports, and the "quietly impossible" route returns. Keep it available the turn after its gate holds, as today. Widen the gate to `project*_operating == 1` (mine) together with `ore_offtake` from `power-pryce-return`, and make that path write `export_agreement` / `export_order` (`exports.ts` reads only those). A concession variant adds to the single combined `submission()` term.
3. **Business opinion rests at −1.** The `business` faction's rest value is −1 and every change decays at 0.6 a turn (measured: −1.0 at the end of every route, including the tax cut). A gate "on low business opinion" (`econ-investment-pause`) at `<= -1` would fire on the quiet and market lines too. Set the threshold relative to rest (`<= -3`) or give the faction a rest value the economic line moves.
4. **The operators' lever and the one-crisis rule.** The strike can now fire at the end of 3.1, and `p3-marco` is optional. A player who skips Marco never sees the market lever. Make `p3-marco` required at 3.1, or add the 0.3 signal step to Brandt's line at 2.3. In `crises.json`, `port_settlement == 'wage_floor'` should weigh −3 and `'plain'` +1 (my S1). Keep the meals palliative at −3 (T5) so it stops being the only switch.
5. **Principal paid into arrears.** Not addressed. Add to the engine list: `scheduledDebtPrincipal` skips (or `term-debt` refuses policy 1) while cash cannot cover it. Otherwise paying down produces 101 bn of arrears for 153 bn of debt.
6. **Gate of `term-katanai-terms` (market face).** Widen it beyond `port_settlement` to `tax_reformed == 2 || export_agreement || private_coinvestment`, so a line that never touched the port still gets its late account.

### Nothing wrong about the repo

The proposal states nothing wrong about the repo that I could find. One note: `term-arenza` is already reachable (`np_seed >= 1`, played at 6.3 in my run); "made reachable" presumably means for other `np_seed` values.

### Numbers that change (section 0)

- **Populations are unchanged**, so none of my measured numbers move from section 0 alone. My runs kept equal seats, and no seat or bench delta came from this dossier.
- **Election.** My result rows (CP 141.6 / 138.4; PM 148.3 / 66.8 / 64.8; PEC withdrawn 197.6 / 82.4) are on the old election rules. All of them change under VF: lighter starting approvals, the railway counting in Tapira and the mine in Ibira, and runoff consolidation. A GDP Senate would favour this line's base (Ibicuí 20 → 47 seats; CP and CA strong there). However, a seat change crosses the OPP red line, and GDP seats cross the CV red line, so the CP platform (which needs the package to pass) stays tied to "keep the current seats".

### Measurements to rerun after implementation, and what "still works" looks like

| Run | Pass criterion |
|---|---|
| Market line as in §2 (renamed flags, R1–R6, new hosts) | Planning `regular` signable at 2.3 under a growth ceiling while paying principal (D-a); re-elected on at least one ticket |
| Market + `p3-marco` "let the operators pay" (`wage_floor`), no meals | strike does not fire, or fires and is settled; GDP within 5 points of the meals variant (was 30.1 against 47.6) |
| Market + tax cut + lean-state choice at 4.3 | arrears < 50 at the end (was 574); Fontes names the gap by 4.3 |
| Market + co-investment at 5.3 | round-two award signed at 6.1 with the tax cut in force (was unaffordable) |
| Mine first, offtake through `term-export-order` | export turns ≥ 6 (was 0) |
| CP ticket vs PM ticket on the same record | CP total within 10 % of PM |
| Clean ledger vs arrears (S5 faces) | the paying-down line ends with lower interest than hold and hears it in `fiscal-bank-reply` |
| Incoherent borrow-and-spend vs best market vs state-led | no line beats every other on **both** GDP and CoL (incoherent was +53.2 % / +9.1) |
| Quiet baseline | unchanged reference (+19.2 % then) for the comparisons |

The market line still works if it ends **above the quiet line on GDP by at least 8 points and above the state-led line on GDP**, **below the state-led line on CoL**, solvent when it took the lean-state or loophole route, able to build both projects, winnable on the PM or CP ticket, and still with the distinct map: it wins Ibicuí and loses Mognagna and Ibira.

## Review of the skeleton pass, round 2

**Verdict: satisfied with the listed fixes.** The market path is complete and feels different in play, not only in the numbers. Its weak spots: the measured route settles the strike with the state's meals, careless lines are not punished at the ballot, and two market decisions have no person who comes back for them.

**1. Complete from first decision to epilogue?** Yes. The chain runs from the inauguration speech ("unbind the hands") to the open tender (3.1) and Marco's "let the operators pay" with Brandt (3.1). It continues through the lower-and-simpler reform (4.2) and the gap face at 4.3: lean state plus a sale. Then the 5.1 sale or debt sitting, co-investment at 5.3, the export desk, and Katanaí's market face at 7.2. Lucas presses on arrears or taxes at 5.3, and Mertens warns at 7.1. The nomination follows, with the Capital Party as fallback, and the epilogue reads `port_settlement`.

Missing link: no person comes back for `lean_state`. Its only effect is an immediate −1 living conditions and −2 approval in Mognagna and Ibira, then news. `business_pact` and `confidence_ignored` have no scene reader at all.

**2. Does each decision matter?** Mostly yes, and the ECON axis moves the intended way. Every market option is ECON −1 or −2: the operators' lever, lean state, each sale, the pact, the no-new-taxes pledge and the reform. Marco, Brandt, Lucas, Mertens and the 7.2 Katanaí meeting each answer for a market decision. Exception: the measured market route (+96.9%) still uses `calm`, meaning state-paid meals at 3.1 and the federal emergency programme in the dry season. So the market answer to the strike is not what produces the market number.

**3. What is wrong**
- **Careless lines win comfortably** (rerun of `economy-shape`). State companies with a tax cut builds no project, carries 254 in arrears, and still wins round 1 with 60%. Concessions with a tax rise and borrowing wins with 71%, the best result of any line. They lose in the table but not at the ballot.
- **Lucas as running mate ignores the relationship.** `running_mate = lucas` is set whatever `bond.lucas` is, and the Lucas of 5.3 has just attacked her on arrears or taxes. On the Popular Movement ticket the path arrives naturally, via the 7.1 warning and the delegates naming the tax law. The partnership itself needs one earlier beat. Mertens's fate on that ticket is also unwritten.
- **The measured market line never takes the Capital Party route.** It keeps the Popular Movement ticket (66%), so the "Capital Party ticket 50%" figure is not tested on a coherent market line.

**4. Three changes first** (tie existing things together):
1. `tests/routes/economy-shape.test.ts`, market route: replace `calm` with `p3-marco` "let the operators pay" and the dry-season "state funds first". Assert GDP stays in 85–110 and the strike does not fire (or is settled at the port table). This proves the line works on its own answer.
2. `term-record-review` (7.1) and `term-late-services` (7.2): add a Dara (or acting minister) line `[if: flag.lean_state]` naming the hours cut in Mognagna and Ibira. Make `party-capital-chairs` (5.3) read `business_pact`: the pledge is already given, so Lucas cannot charge on taxes and says so. One person comes back for each.
3. `party-capital-chairs` (5.3): end it with Lucas's ask for the ticket (the "who stands with us" question), writing `bond.lucas`. Then `term-nomination` reads it: Lucas comes onto the ticket warm or with a condition, and Mertens gets one line. For careless lines, the 8.2 forum charge should read arrears and "nothing was built" through Lucas, the existing `rival.lucas.charge`, with real weight. Today the arrears tilt is capped at 4.

**5. Extras**
- **Does it feel different?** Yes. The cast is Brandt, Lucas, Pryce and the buyers' desk. It sells the port authority, the bank and concessions. The strain shows at 4.3: living conditions −0.6 against +5.3 on the state line, and Marco and the unions pull away.
- **Is the incoherent mix punished enough?** Only in the books, not in votes; see point 3.
- **Does the story lead to Lucas as running mate?** It leads to the Capital Party, not yet to Lucas personally; change 3 fixes that.

## How it feels now (after the simulation pass, 3 December)

The market line is still a run of meetings in which Lara gives business room and someone else pays, and the choice between a smaller state and a sale is still its hinge. It grows most: about 97% over the term, about 121% played for output alone. The tax reform no longer adds growth by itself. Lower and simpler taxes make business more confident and investment follows that confidence. The smaller state is now a standing choice: Mognagna and Ibira stay two points colder and lose some of their clinics for the rest of the term. Charging at the clinic and the school takes health and household money from the poorer states for as long as the charge stands, which is why the south ends worse off on this line while roads and a larger output lift everyone else. A concession's export terms cost every household a little each turn they are kept. A Planning total cut to nothing with a tax cut now wins about half the time. Still weak: the strike usually settles on the state's kitchens, and the Senate's spending room after the reform is a fixed figure.

## Problems in the night's additions (3 December)

1. In `term-emergency-orders`, the port order never reads the five-year concession extension the operators were given at 3.1 for paying Marco's wage floor, so a president who struck that bargain breaks it without anyone (Brandt, Marco or Salgado) naming it.
2. In the same scene, Salgado says the statute "is the one we used at the port" and her note says she gave the ninety-day warning at the strike, which is untrue for a president whose strike never fired or was settled without a decree.
