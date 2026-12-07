# BAL-01 round 1 | Results (Claude)

Measurement only. No production logic, coefficient, scene, threshold or existing test was changed. The only additions are
an opt-in recorder and runner (`tests/routes/bal01-*.ts`, skipped unless `BAL01` is set) and their output.

## Revision and commands

- Source: `origin/narrative/final-scene-pass` at `0eed53b` (includes `7cca53e`). Reply branch: `balance/claude-01`.
- Baseline: `TRACE=1 GOV=1 npx vitest run tests/routes/fiscal-rules.test.ts tests/routes/election-fairness.test.ts`
  → [bal-01/raw/baseline-fiscal-election.txt](bal-01/raw/baseline-fiscal-election.txt) (23 tests passed).
- Matched campaigns, replays and stress tests: `BAL01=run npx vitest run tests/routes/bal01.test.ts`
  → [bal-01/runs.jsonl](bal-01/runs.jsonl) (71 runs, one JSON object per line) and [bal-01/summary.md](bal-01/summary.md) (all tables).
- Route design aid: `BAL01=menus BAL01_OUT=<file> npx vitest run tests/routes/bal01.test.ts` dumps every option each played scene offered.
- Routes: [tests/routes/bal01-routes.ts](../../tests/routes/bal01-routes.ts). Recorder: [tests/routes/bal01-record.ts](../../tests/routes/bal01-record.ts).
- Full suite `npx vitest run` and `npm run build`: see "Verification" at the end.

The game is deterministic for a fixed route (one seed), so no run was repeated; the sample spends its runs on different
decisions instead. Each record in `runs.jsonl` holds: the goal, the preferences requested per scene, the ones the scenes
never offered (`unavailable`), every label actually taken with its turn (`selected`), harness warnings (refused budgets,
unaffordable deals), and per turn end: GDP and the turn's change, living conditions, approval, order, health and household
nationally and by state, cash, debt, debt service paid and due, overdue bills, the debt meter, the rate, Treasury income,
graft, scandal, crises fired, crisis warnings published, and meters above half their threshold. At the end: the election
stages (ticket, first-round shares, runoff and Lara's share in it, or `eliminated`, or `no ballot`), the ending and turn,
the `record.*` words, `legacy.*`, submission degrees, compass movement and the states' `response.*` travel.

**Measures that do not exist as figures** (marked, not invented): democracy is only the `record.democracy` word
(`held` on 70 of 71 runs, `strengthened` on G7b); sovereignty is the submission degrees and `record.abroad`; legacy is only
`legacy.course` / `legacy.handover` / `legacy.project*` flags; there is no measure of "the player's stated goal", so the
family tables put the goal's own figures side by side (GDP for A, living conditions for B and C, projects and states for D,
submission and export income for E). No composite score is computed.

## The three most consequential findings

### 1. In the fiscal path the first explicit warning arrives after the last remedy, and the one remedy offered after it does nothing

- **Minimal replay.** A-L2 vs A-L3-uncorrected differ only in the answer to `institution-tax-notice` (4.3): "Leave the
  state as it is. We carry the gap" / "Sell nothing" instead of "Cut procurement and payroll" / "Sell the Katanaí port
  authority". G17 vs R1, R2, R3, R5 each change one choice.
- **What happens.** On the market line the gap first shows as cash 0 at 6.2; the required `fiscal-arrears-settlement` plays
  at 6.3 and is the first explicit warning. Every revenue-changing window is already behind it (the tax notice at 4.3, the
  mid-term sale at 5.1). Its two answers change no obligation: "Use cleared cash to settle the overdue balance" pays from
  cash, which is 0 (`src/core/arrears.ts` `settleArrears`). The final allocation cannot lower a signed total
  (`src/game/term.ts` `allocationRefusal`, reason `lowered`). In a growing economy the debt meter never nears its threshold,
  so `term-crisis-debt` never plays: the term ends with 110 overdue and Lara is still reelected (first round 61% → 49%,
  runoff 65%; GDP +96.7% → +84.6%).
- **The crisis answer.** In G17 the debt crisis fires at 5.2. "We pay what is overdue first, and we cut until it is paid"
  only writes flags (`debt_crisis_response = austerity`, `arrears_settlement = pay`); `finishDebtCrisis`
  (`src/game/debt-crisis.ts`) has no branch for it and nothing is deferred, so the overdue balance goes 136 → 497 and the
  officers take over at 7.3. The Fund rescue (R2) clears the bills once (82 → 29 at 5.3), the gap reopens the next turn and
  the term ends worse than without it (overdue 770, GDP −19.8%). Only "We cannot pay. Say so" (R3, debt service to 0)
  reverses the spiral: overdue peaks at 85 and falls to 17, output recovers from −0.7% to +3.4%, but she is eliminated in the
  first round (27%). Removing the tax cut alone (R5) gives +12.2% and reelection (runoff 54%).
- **What the player could know.** Fontes's note after `p3-tax-reform`, the wording of the 4.3 notice, the cash figure on
  the ledger. Nothing between 5.1 and the crisis names the gap or offers a lever.
- **Proposed engineering experiment (not applied).** On a branch: (a) give the austerity answer a mechanical effect (for
  example, one tier down for departments not protected by a running programme, or a temporary freeze of the most recent
  expansion) and (b) let a window lower a total while bills are overdue. Re-run A-L3-uncorrected, B-L5, G17, R1–R5 and
  `the promise and a tax cut` from `fiscal-rules`, and compare recovery time and the election. Author decides whether the
  warning should move earlier instead.

### 2. Guardrails flatten the skill gradient: most plausible mistakes are refused, harmless or rewarded

- **Causal rules.** Signed totals cannot be lowered at a window; a window refuses an expansion the balance cannot pay every
  remaining turn; programmes never lapse (`allocationRefusal`, `commitMinistryTotals`); an extra Great Project order is
  offered only when cash covers it (`term-project-works-second`, section `extra`).
- **Consequence by family** (tables below). B's mistake (state companies and expansions without the progressive reform) is
  caught by the green case: L3, L4 and the uncorrected replay are identical (+25.3%, reelected 65%); the refusal is both the
  warning and the correction. C's loan-financed expansion costs 1.6 points of GDP and 88 of debt and still wins in the
  first round. D's second commitment from cash *improves* living conditions and approval (R1 72% vs 69%). E's single-buyer
  ore concession raises GDP by 8.8 points with a one-point living-conditions cost and still wins with 67%. Excellent and
  competent differ by at most 0.4 GDP points in every family.
- **Recession.** No good-faith run in the sample produced two consecutive declining turns. The only output falls on
  coherent routes are one-turn crisis shocks (the strike at 3.1 on the market line, the impasse at 4.1). Recessions appear
  only on careless or non-operating routes. A recession caused and reversed exists only in R3 (G17 with the suspension).
- **What the player could know.** The green case states the refusal; the extra file states the price.
- **Experiment (only if the author wants mistakes to be playable in B, C and D).** Allow lowering totals at a window with
  the programme lapsing, and measure whether defunding and refunding then produce a visible slump and recovery. Otherwise
  the current result stands: skill shows mainly in taxes, borrowing and foreign commitments.

### 3. The +51% / 74% stress case and several fixtures do not measure what their names say

- **Stress test** (economy-shape `careless: concessions, a tax rise and borrowed spending`, one choice removed at a time):

  | Removed | GDP | Living | Approval | Order | Cash end | Overdue end | Vote |
  |---|---|---|---|---|---|---|---|
  | nothing (S0) | +51.0% | +15.5 | +9.7 | +4.2 | 341 | 0 | 74% R1 |
  | concessions → partnerships (S1) | +37.4% | +13.4 | +8.4 | +3.7 | 173 | 0 | 72% R1 |
  | tax rise → no reform (S2) | +52.5% | +15.2 | +6.7 | +0.4 | 0 | 66 | 61% R1 |
  | the Fund loan (S3) | +38.5% | +6.2 | +8.3 | +1.8 | 797 | 0 | 63% R1 |
  | bought ceiling and first expansion (S4) | +48.4% | +13.0 | +9.2 | +3.4 | 671 | 0 | 73% R1 |
  | mid-term expansion request (S5) | identical to S0 | | | | | | |

  The mid-term expansion is refused (harness warning `term-midterm-allocation: budget not signed`), so S5 = S0. The output
  comes from the concessions (13.6 points) and the spent loan (12.5 points; without it 797 sit idle). The tax rise is what
  keeps the case solvent. `record.incoherent` is written (private operators with the higher tax) and carries no electoral
  cost. In effect this is a funded expansion, not a careless line.
- **Measurement artefacts in shared tooling** (left unchanged; the BAL-01 recorder avoids them):
  `fiscal-lines.ts` `measureLine` takes the overdue peak from rows recorded before each turn end, so the last turn end is
  missing (G15 prints `22 (0)`, G17 `497 (401)`, the promise with a tax cut `718 (619)`), and it prints an eliminated or
  unballoted Lara as `Lara 0%` (G5, G10, G16, G18, G19, P2 eliminated; G17 has no ballot). `election-fairness` prints
  "careless lose 8/8" because its denominator includes the forced G9x and drops the early-ended G17.
- **Stale route picks** (the scenes never offered them): G2's trade line (`term-arenza` "sign the shared operating",
  `term-export-order` "arenzan order", `term-export-dispatch` "send the shared timetable"): `term-export-order` never plays
  on G2, so the "market line" does not export. Also `term-port` "publish the board", `term-mandate-justice` "keep the
  current instructions", `p1-inauguration` "turn that current" (economy-shape lines).
- **Experiment.** Tooling-only: take the peak after the turn end, print `eliminated` / `no ballot`, count careless routes
  without G9x, refresh G2's export picks. Then re-measure G2 and the stress case. Not applied in this round.

## Baseline reproduction and drift

| Prior observation | Now | Drift |
|---|---|---|
| Coherent routes won 14 of 17 | 14 of 17 (G5, G11, G12 lose) | none |
| 7 of 8 careless failed, including an early ending; G14 won | 7 of 8 (G10, G15, G16, G17 coup at 7.3, G18, G19, P2 fail; G14 wins its runoff with 55%). G9x excluded | none |
| G15 and G17 contracted | G15 −21.8%, G17 −10.6% | none |
| Non-operating controls −11.8% and −16.2% | −11.8% (eight crises, 2% first round); −16.2% (coup at 7.1) | none |
| Stress case +51% and 74% | +51.0%, 74% in the first round | none |

Matched experiments (families, pairs, stress, remedies), forced fixtures (G9x only, not replayed) and actual playable runs
are kept separate in `runs.jsonl` by `family`. A premature ending is counted once (G17; N2; R4).

## Five approaches at five skill levels

All levels are built from one playable base per family and change only the mistake and the response. Inputs were set before
outcomes were read. Two first-probe designs were unplayable and were replaced (recorded in the route file and below).
"Pair" = the error kept, against the replay that changes only the corrective choice.

| Family | First divergent choice | Earliest warning actually seen | Last affordable remedy | Time to recovery | Damage that persists |
|---|---|---|---|---|---|
| A private investment | 4.3 `institution-tax-notice` | 6.3 `fiscal-arrears-settlement` (cash 0 at 6.2) | 5.1 sale (before the warning); none after | none: overdue grows to the end | 110 overdue at the end, −12 GDP points, first round 61 → 49% |
| B state-led | 4.2 `p3-tax-reform` (no reform) | 5.1 green case refuses the expansion | the same window (sign increased totals) | immediate (game-enforced) | −7.6 GDP and −6.3 living points against the funded line |
| C services | 2.3 `term-debt` (Fund draw) | none published (no crisis, no refusal) | 5.1 `term-debt-second` bonds | n/a | +88 debt; −1.6 to −1.7 GDP points; first round 52 → 50–51% |
| D infrastructure | 6.3 extra order (state-run) | none | same signature (partnership form) | n/a | none: the extra order is a gain |
| E autonomy and trade | 6.3 `term-export-order` (whole output on their terms) | none | none exists (see story gaps) | n/a | federation submission +2 degrees; GDP +8.8; living −1.1 |

Per-level tables (GDP, living, approval, order, cash, overdue end and peak, debt, output shape, crises with their first
warning, vote, ending) are in [bal-01/summary.md](bal-01/summary.md). Headlines:

- **A.** Excellent +97.1%, competent +96.7%, average +85.6% (sale at 5.1), inexperienced = the error kept +84.6% (no later
  remedy is offered; the debt crisis never fires), reckless +73.3% with the Fund draw. All reelected; the mistake costs the
  first-round win (runoff 62–66%).
- **B.** Excellent and competent +32.9% (living +24); average, inexperienced and the error kept are identical at +25.3%
  (living +17.8); reckless (economy-shape `careless: state companies and a tax cut`) +19%, 345 overdue, debt crisis 8.1,
  output falling over the last three turn ends, defeated in a 50/50 runoff.
- **C.** +16.6% / living +15.7 for excellent and competent; the loan variants 14.4–15.8% / +15.3–16.7; reckless goes to a
  runoff (61%). Every level wins.
- **D.** Every level wins with 69–72%; the state-run extra order and the partnership both beat the base on living conditions.
- **E.** Every level wins with 66–71%. The concession and the reckless set (port lease, Zharani memorandum and credit)
  raise GDP; reckless ends `record.abroad = dependent` (Zharan 4 degrees) and still wins 66%.

**Classification of output paths** (recorder `shape`): *temporary slump* = isolated declining turns, recovered;
*consecutive declining turns, recovered*; *end-of-term contraction* = output fell over the last quarter with two or more
declining turns in it (B-L5, G18, P2); *term-long contraction* = ends below inauguration after a run of declines (G15, N1,
R1, R2); *early collapse* = the term ended before the calendar (G17 and R4 coup at 7.3, N2 coup at 7.1).

**Early endings compared at the same turn end (6.3):** G17 GDP −4.3%, approval 30.6, order 57.3, overdue 320; R4 (G17
without the loan) −5.9%, 30.7, 56.6, overdue 371; N2 −16.2%, 37.2, 57.4, no overdue bills. The coup comes at nearly the
same order level from very different economies: N2 through the civilian-authority meter (1.27 of threshold), G17 and R4
through legitimacy (1.15) and the civilian-authority meter (0.88).

**Where GDP, welfare, survival and the goal diverge.** E's concession and D's extra order raise GDP and do not cost the
election; G12 (+47.5% GDP, living +3.1) loses while T2 (the same route with one shared departure restored) gives up 6.7 GDP
points and wins; G3 (+23.7%, living +22.1) and the market line (+96.7%, living +19.8) win by similar first-round margins;
B-L5 (+19%, living +12.9) is defeated by its overdue bills, not its output.

## Specific checks

- **G14's neglected region.** Mognagna's living conditions end −0.2 (other states +1.1 to +6.3; Mognagna gains +11.1 on G4
  and +16.0 on G1), output +11.2%. Its approval nevertheless rises from 78 to 86 (+7.3 over the term), and Lara wins the runoff
  (55%). The neglect is not felt politically in that state.
- **G17's debt spiral.** Fund draw at 2.3 (meter +1.2), tax cut at 4.2, "we carry the gap" at 4.3. Cash 0 at 5.1, the crisis
  signal at 4.2 and step at 5.1, the crisis at 5.2. Overdue 35 at 5.1 → 497 at 7.2; output turns negative at 6.2;
  legitimacy at 7.1, civilian authority at 7.2, coup at 7.3. Final overdue equals the peak (497). Remedies: see finding 1.
- **Profitable trade vs political submission.** T1 (G12: reserved Zharani slots retained) +47.5%, approval +0.7, order −4.1,
  runoff 49%, defeated. T2 changes only `term-export-dispatch` to "Accept one shared departure": +40.8%, approval +6.4,
  order +2.7, runoff 59%, reelected; `record.abroad` stays `dependent` (Zharan 5 degrees). T3 (middle line, ore at the market
  price): +60.1%, living +22.6, 69% first round, `balanced`. The dispatch choice is a readable, timely remedy.
- **The eight crises listed as unfinished** (pressure terms counted from `content/crises.json`; "flag terms" read scene flags
  rather than simulation figures, approximate):

  | Crisis | Terms (flag / figure) | Fired in this sample | Earliest | Fired with no earlier warning |
  |---|---|---|---|---|
  | strikes | 18 / 5 | 14 runs | 3.1 | 8 (market family and both controls, at 3.1) |
  | impasse | 7 / 5 | 14 | 4.1 | 7 (G5, G7b, G17, R1–R3, R5, at 4.1) |
  | civilian_authority | 17 / 6 | 3 | 6.3 | 0 |
  | cartel_war | 11 / 2 | 0 | — | — |
  | cartel_dominance | 12 / 2 | 2 | 5.1 | 0 |
  | brain_drain | 10 / 2 | 3 (G2, G11, G15 at 6.2) | 6.2 | 0; no scene exists for it |
  | legitimacy | 7 / 3 | 4 | 7.1 | 0 |
  | faith_unrest | 11 / 2 | 11 | 5.1 | 0 |

  The two crises without warning are the earliest ones: "warned first" starts at chapter 5 (`TUNING.crisis.warnedFirstFromChapter`).

## Story gaps for ChatGPT (no dialogue written, no canon decided)

1. `export_terms = 'revised'` is read by `household-last-winter` and written by no scene: nothing lets Lara revise the ore
   concession taken in `term-export-order`, so family E has no remedy.
2. `term-crisis-debt`, answer 1: Fontes says ministers "will have to defer anything they were about to start"; nothing is
   deferred (finding 1). Either the line or the engine has to change; the engine side is mine to propose.
3. `fiscal-arrears-settlement` offers "Use cleared cash" when there is none; it is the first explicit warning of the gap and
   has no lever.
4. `brain_drain` (and `strait_war`) have no scene in `content/crises.json`; brain drain fired at 6.2 on G2, G11 and G15.
5. G14: Mognagna's flat living conditions are not voiced anywhere the player sees, and its approval rises.
6. On the state line with bonds, `term-treasury-late` offers only "Sign the auction notice": no pay-down or reserve answer.

## Limits

No app walk; automated routes do not show reading, interface warnings or pace. Two first-probe family designs were
unplayable (defunding at a window, cutting Planning at a window) and the D base moved from G4 to the middle line because the
extra order is never affordable on G4; both are recorded in the route file. One seed, deterministic.

## Verification

`npx vitest run`: 91 files passed, 1 skipped (the opt-in `bal01.test.ts`); 1,632 tests passed, 8 skipped (the six
existing opt-in diagnostics and the two BAL-01 modes). `npm run build` passed with the existing bundle-size warning.
`npx tsc --noEmit` clean. The BAL-01 run takes about 20 seconds.
