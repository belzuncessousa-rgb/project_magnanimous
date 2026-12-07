# BAL-03 results: make preparation matter in play

**Status: review.** Branch `balance/claude-03`, started at `c8647aa` (`balance/claude-02`); brief read at `f857964`
on `narrative/final-scene-pass` and copied here. Forecast A kept, experiments B and C still off. No prose, canon or
merge, and no assertion weakened. Engine work is on this branch only.

## Commits (each independently reviewable; switch in parentheses)

| Commit | Area | What | Keep or drop |
|---|---|---|---|
| `a451033` | — | claim | — |
| `9921742` | tooling | `Route.adapt`: a route that reads the live state at each turn start and changes later picks or deals, logged in the trace | keep (tests only) |
| `5546cca` | 1 | `src/game/staff.ts`: coalition watch and Intelligence leads (`TUNING.staff.enabled`) | keep: data only, needs scene readers |
| `626c58d` | 3a | forecast refreshed after every scene; pre-vote reform forecast | keep: data only |
| `e708ef6` | 3b | `src/game/deferral.ts`: scoped deferral of an unopened project (`TUNING.deferral.enabled`) | keep as a contract; its value is small (see 3) |
| `7021acc` | 2a | `src/game/hub.ts`: the hub delivers with training and a partner (`TUNING.projectInputs.enabled`) | keep |
| `0796935` | 2b | a project runs on the paid share of the upkeep the Treasury carries (`TUNING.projectInputs.paidUpkeep`) | keep, or drop if the author prefers projects immune to arrears (effect −0.1 to −0.3 points on the G17 family) |
| `03ceb34` | 2c | river freight hook (`river_freight_agreement`); survey road kept out of export capacity | keep: hook only until a scene writes the flag |

Reproduce:

```
npx vitest run tests/routes/bal03-staff.test.ts tests/routes/bal03-fiscal.test.ts tests/routes/bal03-delivery.test.ts
BAL03=compare npx vitest run tests/routes/bal03.test.ts
TRACE=1 npx vitest run tests/routes/bal03-staff.test.ts tests/routes/bal03-fiscal.test.ts
BAL03=votes|meters|watch|intel|defer OUT=<file> npx vitest run tests/routes/bal03-probe.test.ts
```

Data: [`bal-03/compare.md`](bal-03/compare.md) and `bal-03/compare.jsonl` hold 672 compact rows: 112 runs × 3 seeds × off/on.

**Scope reconciliation (BAL-02).** `docs/collab/bal-02/matched.jsonl` holds **91 rows in 16 families**, counting every seed. My BAL-02 results said 17 investigations and 83 runs; that was wrong. The families and their row counts:

| Family | Rows | Family | Rows | Family | Rows | Family | Rows |
|---|---|---|---|---|---|---|---|
| services | 8 | school-roads | 4 | second-project | 8 | hub-preparation | 6 |
| reform | 12 | institutions | 8 | justice-room | 6 | abroad | 4 |
| abroad-both-zharani | 2 | regions | 4 | land | 4 | administration | 4 |
| financing | 4 | financing-prevention | 4 | named | 9 | deferral | 4 |

## Effect on the sample

`compare.md` plays the BAL-01 sample plus the BAL-02 controls under seeds 1, 4 and 5: 112 runs, with every BAL-03 switch off (the `c8647aa` rules) and on.

- **12 of the 112 runs differ, and the same 12 under every seed.**
  - The G17 family: G17, R1, R2, R3 and R5, plus their copies in financing and financing-prevention. They lose 0.1 to 0.3 points through 2b, because the state company's project slows while bills are overdue. R2's loss is now in round 1 without a runoff (lost round 1 instead of eliminated).
  - The unprepared extra-order hub: +57.4% falls to +56.1% (2a).
- **No winner changes.** These keep the same turn history: A-L1, G7b, G12/T2, S0, G14, the labour compact and anti-corruption arms, the prepared hubs, every coherent government.
- **The data-only switches are checked separately.** `TUNING.staff` alone leaves every vote, crisis and output identical (`bal03-staff.test.ts`). The forecast refresh does not move any value.

The behavioural differences come from a player who reads the new information (`Route.adapt`). That is a choice, so it is measured as such below, not counted as a rule effect.

## 1. Staff time to intervene

### What each office writes

Both are written at every term turn start, after the story's own preparation (`game.ts startTurn` → `staffTurn`):

| Office | Requires | Flags (stable names) | Scope |
|---|---|---|---|
| Political coordination | `initiative.coalition_office` (Chief of Staff regular, its mandate) | `coalition.watch.<bill>` = pass, edge, short or fail. `.yes` = projected yes seats without deals. `.reach` = outlook with each bench's strongest admissible deal. `.reach_ipi` and `.reach_fc` = that set's price. `.d1`/`.d2`/`.d3` = per tax direction. `coalition.seen.<bill>` = first turn index | votes dated this turn or the next (`TUNING.staff.coalitionLookahead` 1) and not yet held. The calendar is read from the scenes' own `[vote: …]` choices |
| Information (domestic) | `initiative.domestic_monitoring` | `intel.lead.<crisis>` = first turn index, `.share` = meter as a share of threshold, `.projected` | strikes, impasse, avros, civilian_authority, cartel_war, cartel_dominance, nf_mobilization, faith_unrest, legitimacy |
| Information (foreign) | `initiative.foreign_shielding` | same | strait_escalation, strait_verification, tarev_border |

- **When a lead fires.** A live meter gives a lead at half its first public warning level (`TUNING.staff.leadShare` 0.5), and only while nothing about it is public yet.
- **Projected leads.** A meter that is not live yet is projected only when the calendar alone keeps it closed (`when: chapter >= n`). A meter that waits on an event (an escalation, a war) gets no lead. So no crisis is invented, and no private fact is disclosed.
- **Nothing else moves.** Public warnings, firing rules and legal choices are unchanged for an unfunded office.
- **Costs are not charged twice.** The coalition office already pays its way: +1 IPI once and opinion +0.2 a turn. The watch adds no seat, opinion or resource.
- **Mechanical vs narrative readiness.** Both offices are mechanically ready. Nothing on screen shows the flags yet, so narrative and UI integration are pending (section 5).

### Chains (`tests/routes/bal03-staff.test.ts`, seed 1)

| Case | Office | Seen | Last action still open | Choice made | Result | Control |
|---|---|---|---|---|---|---|
| **I1 matters** (G5) | domestic monitoring | impasse lead at 3.3, share 0.36. No public note exists: warned-first starts in chapter 5 | the 4.1 constitutional draft, services clause | "Let states administer eligible services" instead of "share" | no impasse; package passes | same unit, nobody acts: impasse 4.1, package fails. No unit: the same, and no warning of any kind |
| **C3 matters** (G6) | coalition office | 4.1: package reach edge (2 IPI); reform reads fail, reach pass | the 4.2 vote screen's deals, paid from the influence left after 4.1 | deals on the reform (CP deal, OPP small) | reform passes, margin 21 | office, nobody acts: amended (−4). No office: the same deals are unaffordable at 4.2 |
| **C1 unnecessary** (P1) | coalition office | 4.1: progressive reform short | 4.2 vote screen | deals (CV appeal, OPP small) | passes (+5) | no office, same deals bought at the vote screen: also passes (+5). The vote screen already does the job |
| **C2 unnecessary** (G3) | coalition office | 4.1 | — | none needed: the route already negotiates | passes (+5) | — |
| **I2 unnecessary** (G15) | foreign shielding | Tarev and Strait leads at 6.2 | — | nothing | neither crisis fires | no foreign crisis fires on the 25 governments |

- C3 also shows the office's own price. On G6 the regular Chief of Staff's total fits only by cutting Planning and lowering Defense (the route's third plan). That is a deliberate trade-off, reported in the run's substitutions.
- C3's no-office control differs from the office arms by the office's +1 IPI as well as the information. The information's own effect is the gap between "office, nobody acts" (amended) and "office, acts" (passes).

## 2. Delivery depends on sustained inputs

### 2a. Technology hub (`src/game/hub.ts`)

The works and the opening's infrastructure and welcome are kept, as for every project. Teaching and research follow
`delivery = 0.25 + 0.375 × training + 0.375 × partner` (`TUNING.projectInputs.hub`):
- **Training:** `initiative.higher_ed` running on an Education total that is not cut.
- **Partner:** `tech_partner`, Strawberry, Veldmoor (exchange accepted, or academy or places), or the public university, which counts only with the training in place.

Delivery scales the hub's growth terms every turn and the share of its education and technology payoffs. The rule:
- **Same for both routes:** it applies to the round-2 hub and to the cash-paid extra order alike, so the shortcut stays.
- **Prospective:** an undelivered share waits and is delivered when the inputs arrive.
- **No double counting:** nothing is credited for turns already played, nothing is delivered twice, nothing delivered is taken back.
- **No overlap:** the higher-education programme's own effects are untouched.
- **Flags:** `hub_delivery`, `hub_missing` = training, partner, both or none, `hub_payoff_delivered`.

| Case | Delivery | Measured |
|---|---|---|
| Prepared (round 2 or extra, higher education and a partner) | 1 | identical to `c8647aa` (compare.md: unchanged) |
| Partly prepared (training only) | 0.625 | payoff 1.875 of 3 in Tekoku at opening (`bal03-delivery.test.ts`) |
| Premature (extra order, nothing) | 0.25 | +57.4% becomes +56.1% (compare.md) |
| Repaired (a partner signs after opening) | 0.625 → 1 | the rest of the payoff the turn the partner arrives, never twice; losing an input later lowers delivery, keeps what was taught |
| Simultaneous (round-2 mine with the extra-order hub) | per project | the mine is unaffected |

### 2b. The other five projects and the programmes

- **The same defect existed elsewhere.** Programmes already deliver only their paid share while bills are overdue (`politics.ts delivered`). Projects did not: they ran in full on unpaid upkeep.
- **`0796935` applies the funding rule that already exists** in proportion to the share of upkeep the Treasury carries:
  - state company: the whole shortfall
  - partnership: half
  - concession: none, because the operator pays its own upkeep
- **Real benefits are preserved.** The household, health and access payoffs of water, sanitation and the river network are delivered on opening as before, halved for a concession's users.
- **Non-campus interaction across ministries:** arrears from department totals now slow a state company's project. G17's family loses 0.1 to 0.3 points; the extra growth term is small by design.
- **Interaction with international commitments (existing, re-measured in BAL-02):** the railway's output needs a buyer.
  - The Zharani reserved order is offered at 5.1 with the equipment loan. The Arenzan shared order is offered only after `term-arenza` (6.3).
  - That is a data and decision contract, left with ChatGPT; no engine change was made.

### 2c. River freight (`exports.ts`)

- **What exists today.** Project 5 declares Ibira's capacity, but no buyer path reaches it:
  - `export_agreement` comes only from the ore desk or Pryce's first refusal; `export_order` only from the ore desk; the rail order only from Tapira.
  - A river-only route ships nothing (BAL-02 measured).
- **Hook.** `river_freight_agreement = 'standard'`, to be written by a future scene. With the river network operating, Ibira ships river freight at the standard rate times the network's operating form, and the port with it.
  - It never creates a mine, an ore sale, a concession or a free buyer. Without the flag nothing ships.
  - When ore already ships from Ibira, the producer is counted once (`river_freight_shared`).
- **Survey road.** A mine opened as the survey road only (`taua_award_scope = road`) is no longer counted as export capacity in the engine. It already shipped no ore in the scene.
- **Readiness.** Mechanical: ready. Narrative: the buyer is ChatGPT's choice. UI: none needed beyond the scene.

## 3. Fiscal recovery

### Forecast A, validated (`bal03-fiscal.test.ts`, G17, seed 1)

| When | `fiscal_shortfall_in` / net | Before the vote: if each direction passed (`fiscal_shortfall_if_reform.d1/d2/d3`) |
|---|---|---|
| 2.3, after the first signature (same turn) | 16 / −14.9 | — |
| 4.1 start | 9 / −11.8 | 99 / **2** / 99 |
| 4.2 start (the reform's sitting) | 7 / −12.6 | 99 / 2 / 99 |
| 4.2, after `p3-tax-reform` | **2** / −45.8 | cleared |
| 4.3 (the tax notice, last remedy) | 1 / −45.5 | — |
| 5.2 | 0, overdue 35 | — |

- **Refresh timing.** The forecast is written at every turn start and again after every scene (`fiscal_forecast_turn`), so spending in a scene shows the same turn.
- **The first actionable date is 4.1**, the turn before the vote: the cut alone leaves 2 turns of cash. The last remedy that changes the course is still the 4.3 notice (BAL-02).
- **The scene gate.** `fiscal-arrears-settlement` (`when: turnIndex > flag.arrears_last_turn`) never opens while the balance grows. Every overdue turn start has `arrears_last_turn ≥ turnIndex` (test).
  - That rule can suppress the meeting for a whole spiral. It never repeats the meeting.
  - The gate and its words are ChatGPT's; the condition is reported here unchanged.
- **Recoverable mistake.** A G17 player who reads `fiscal_shortfall_if_reform.d2 = 2` at 4.2 and proposes "close the loopholes" ends at **+12.7%, nothing overdue, reelected in the runoff**. The control (nobody acts): −10.6% and a coup.

### Scoped deferral (`src/game/deferral.ts`)

**The constraint, from the simulation.** Every commitment was checked for one that is identifiable, unstarted, legally deferrable and still to be paid:

| Commitment | Status | Deferrable? |
|---|---|---|
| Department totals and running programmes | started, essential services | no |
| Programme starts, works prices, extra orders, the relief, water and reimbursement orders | paid at signature | no |
| Debt principal | the Fund's own deferral | no: kept separate |
| Opening of an awarded, not-yet-open project | upkeep due from opening | **yes, the only one** |

- **What is published.** While the forecast is 3 turns or fewer, or anything is overdue:
  - `fiscal_deferral_options`
  - `fiscal_deferral.<k>.slot`, `.project`, `.saves`, `.forgoes`, `.due`
  - when there is none: `fiscal_deferral_unavailable = no_unstarted_commitment`
  - always: `fiscal_deferral_fallback = standing_order`
- **The action** (contract for a scene): `defer_opening.<slot> = <turns>`. It moves the opening once and is accounted in `deferred_opening.<slot>`: `.from`, `.to`, `.saved`, `.income_forgone`, and `.outstanding`, which stays set until opening and is a handover item if the term ends first. Nothing is cancelled retroactively, no cash is created, and no benefit is credited for closed turns.

| Case | Result |
|---|---|
| Unrecoverable deficit (G17) | from 4.3 every turn: 0 options, `no_unstarted_commitment`, standing order only. No rescue |
| Borrower with no scheduled principal (G17, G15) | the Fund's deferral offer is 0 (BAL-02); the scoped deferral is separate and also unavailable |
| Solvent government (G1) | never offered |
| Available and a poor trade (G2, 4.3, railway, two turns) | saves 2 of upkeep, forgoes 6 of partnership income, costs 1.1 points of output (+57.3% → +56.2%); still won in round 1 |

The honest conclusion: the only deferrable commitment is small. It is not a remedy for a revenue hole. The recovery that works is the reading before the vote, or the 4.3 notice.

- **Late cuts and unfunded programmes.** A late cut never keeps the benefits of an unfunded programme: programmes deliver their paid share (`delivered`), and projects now do too (2b).
- **B and C stay off.**

## 4. Required cases

| Kind | Case |
|---|---|
| Early coordination matters | I1 (G5 impasse avoided from a 3.3 lead) and C3 (G6 reform passed from a 4.1 count) |
| Coordination unnecessary | C1 (P1: the vote screen sells the same deals), C2, I2 |
| A recoverable mistake | G17 reading the pre-vote forecast: −10.6% and a coup becomes +12.7% and reelection |
| A deliberate trade-off | G2 deferring its railway (saves 2, forgoes 6, −1.1 points). C3's office paid for with Planning. The round-2 hub replacing the mine (about −10 points for Tekoku's teaching, BAL-02) |

Extraordinary growth stays possible (A-L1 +97.1%, unchanged). Political success despite economic loss stays possible (G14, unchanged). Nothing was added that caps GDP, requires a winner, penalises an ideology, or simulates the environment from a static flag.

## 5. Readiness and pending narrative integration

| Item | Mechanical | Narrative (ChatGPT) | UI |
|---|---|---|---|
| Coalition watch | ready, data | a Livia or Mertens line where she can still act: the benches' room (4.1), the coalition calendar, her mandate sitting. Trigger: `coalition.watch.<bill>` in short or fail with `.reach` in pass or edge | none, or the vote card |
| Intelligence leads | ready, data | a private note from Kesht on an existing surface (`p2-intelligence-briefing`, `institution-kesht-referral`). Trigger: `intel.lead.<crisis>` set and no public warning yet. Domestic and foreign scopes apart | none |
| Pre-vote forecast | ready, data | Fontes at 4.1 or at the reform's sitting. Trigger: `fiscal_shortfall_if_reform.d<n> ≤ 3` | none |
| Overdue meeting gate | rule reported | `fiscal-arrears-settlement` `when` (yours) | — |
| Scoped deferral | ready | a scene offering `defer_opening.<slot>` when `fiscal_deferral_options > 0`, or saying it is unavailable | none |
| Hub inputs | ready, in play | Marne or Kaval naming `hub_missing` | none |
| River freight | hook only | a buyer scene writing `river_freight_agreement` | none |

## Limits

- The responding players are scripted (`Route.adapt`): one reading, one choice. They show that a chain exists, not how often a player would follow it.
- I1 needs the Intelligence regular total with its unit. Funding it changes later crises a little (the unit's own effects): G5 with the unit does not see faith_unrest at 7.2.
- No foreign crisis fires in the sample, so the foreign leads are shown only as unnecessary.
- The coalition watch reads the count as the vote screen would compute it today. A choice made between the reading and the vote (side demands, alignment) moves it.
- `REFORM_RATES` copies the reform's rates from the scene in order to forecast them; if the scene's rates change, update it.

## Verification

- `npx vitest run`: 96 files passed, 4 skipped; 1656 tests passed, 17 skipped (the opt-in BAL-01, BAL-02 and BAL-03 modes skip unless their variable is set).
- `npx tsc --noEmit`: clean.
- `npm run build`: passes, with the existing bundle-size warning.
