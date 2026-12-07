# BAL-02 results: can the government deliver its own programme?

**Status: review.** Branch `balance/claude-02`, cut from `origin/narrative/final-scene-pass` at `4835610`. Engineering
investigation and isolated experiments only: no production merge, no prose, no canon, no threshold lowered. The source
branch and main are untouched.

## Revision, commands and data

| Commit | What |
|---|---|
| `53d6155` | claim |
| `8f76e43` | diagnostic accounting (seed, ballot, refusals, stale picks), baselines under seeds 1, 4, 5 |
| `90fc4ef` | dependency inventory, formula probes, matched 2x2s, budget plans in order of preference |
| `9d0022b` | **baseline for the experiments** (tests and tooling only; `src/` as at `4835610`) |
| `dd12fc5` | experiment A: shortfall forecast (data only, on) |
| `eb64ccd` | experiment B: the austerity answer cuts (off by default) |
| `460e26b` | experiment C: a window may lower totals while bills are overdue (off by default) |

Reproduce (each about 20 s to 2 min):

```
ROUTE_SEED=1 BAL01=run BAL01_DIR=docs/collab/bal-02/baseline-seed1 npx vitest run tests/routes/bal01.test.ts
BAL02=matched npx vitest run tests/routes/bal02.test.ts
BAL02=formula npx vitest run tests/routes/bal02.test.ts
ROUTE_SEED=1 BAL02=compare npx vitest run tests/routes/bal02.test.ts
node tools/bal02/accounting.mjs docs/collab/bal-01/runs.jsonl docs/collab/bal-02/baseline-seed1 docs/collab/bal-02/baseline-seed4 docs/collab/bal-02/baseline-seed5
node tools/bal02/flag-index.mjs <flag> ...
```

Data in [`docs/collab/bal-02/`](bal-02/):
- [accounting.md](bal-02/accounting.md): BAL-01 against fixed-seed replays, duplicates, refusals, stale picks.
- [dependencies.md](bal-02/dependencies.md): the interim dependency table.
- [formula.md](bal-02/formula.md): the formula probes.
- [matched.md](bal-02/matched.md) and `matched.jsonl`: 17 matched investigations, 83 runs.
- [experiments.md](bal-02/experiments.md): experiments B and C against the baseline.
- `baseline-seed1/runs.jsonl`, plus compact files for seeds 4 and 5.

Machine-readable rows carry `seed`, `rolls`, `historyKey`, `choicesKey`, `substitutions`, `refused` and `missedIntent`.

## 1. Diagnostic accounting (fixed first; the BAL-01 baseline is kept as it was)

- **Seed.** The only source of randomness is `src/core/rng.ts` (`storyRoll` on `state.seed`). Routes can now fix it with `Route.seed` or `ROUTE_SEED`; it is written before `setup` and before any roll, and the trace reports it. A fixed seed replays a whole term byte for byte (`runs.jsonl` identical on a second run). The two replay differences are confirmed:
  - G11: the Veldra council draw (`veldra_council` ≥ 0.6 passed, below that held or failed) changes the 5.2 `party-veldra-record` answer: +9.5% against +9.9%, runoff 44% against 45%, both losses.
  - G20: the Opposition leadership draw (`opp_leadership`; Livia elected leader at 8.1 with draws 0.47 and 0.63) changes Livia's scenes and the acting chief of staff. The winner is unchanged.
  - Seeds 1, 4 and 5 cover passed, held and failed, and deferred, Livia and withdrawn. Regression test: `tests/routes/bal02-accounting.test.ts`.
- **Ballot and ending.** Each run records an actual ballot status, an outcome, and for early endings the cause:
  - Outcomes: won in round 1 or 2, lost in round 1 or 2, eliminated in round 1, not on the ballot, or ended before the vote.
  - Early-ending causes: coup, resignation and its reason, removal, death.
  - `fiscal-lines.ts` prints eliminated, not standing or no ballot instead of "Lara 0%". Its overdue peak now includes the final balance.
  - `election-fairness` reports the forced G9x apart, and the careless count includes early endings (7 of 8). The assertions were not loosened.
- **Refused and substituted plans.** A refused budget now names its reason: ceiling, cash, Fund conditions or lowered. A route may list plans in order of preference, as a player tries a smaller plan; every refusal stays in `substitutions`.
  - Duplicates: 58 distinct turn histories among the 71 BAL-01 runs, as ChatGPT found. They are now listed by name in accounting.md.
- **Stale picks.**
  - G2: its Arenza pick never matched, because the game offers G2 only the late customs article. G2 now signs it and its railway exports, which moves G2 from +44.0% to +57.3%, won in round 1 with 58%.
  - G9 and G10: they asked for mine and rail contractors while building sanitation. They now take "Pay their prices": G10 falls from +9.2% to +8.0%, and G9 is unchanged.
  - Economy-shape lines: every one answers the Justice envelope by default ("Keep it sealed", `path_corrupt` +1, Salgado −1). This is reported, not changed.
- **G2, G9/G10 and G11 are the only runs whose GDP or winner differs** from BAL-01 across the three seeds (accounting.md).

## 2. Ranked findings

### Confirmed defects (engine or data path)

1. **The debt-crisis austerity answer promises a cut that does not exist, and no cut is possible after 2.3.**
   - What the scene says: "We pay what is overdue first, and we cut until it is paid." Fontes adds that ministers will defer what they were about to start.
   - What the engine does: it only writes `arrears_settlement = pay`, which pays from cleared cash. A government with zero cash pays nothing.
   - No window can lower a signed department total either (`allocationRefusal`, `lowered`).
   - G17 under that answer: overdue grows from 136 to 497, then a coup at 7.3.
   - Experiments B and C below.
2. **The river network's export capacity has no playable buyer.** `exports.ts` gives project 5 export capacity in Ibira, but `export_agreement` is written only by the ore desk or Pryce's first refusal, and `export_order` only by the ore desk.
   - Without the mine, the river network never ships. Matched `second-project`: `export_*` flags stay empty.
   - With the mine, Ibira already exports, so the capacity entry for project 5 adds nothing.
   - Smallest fix: a buyer choice for river freight in an existing export scene, which is ChatGPT's. Or remove project 5 from `EXPORT_TUNING.capacity`, which is an author decision.
3. **Unread writes.** No reader exists for `alien_intelligence`, `domestic_security`, `public_health` and `transfers_funded` (the `initiative.` flags are read), `project_started`, `project_progress`, `project_irregularities`, `envelope_sealed_after_budget` and `pec_services`.
   - Also `export_terms = 'revised'` (BAL-01) and `deforestation_controlled`: set true for Ibira at start, never written or read.
   - Foreign shielding therefore has no mechanical effect; scenes only.
   - Inventory in dependencies.md, generated by `flag-index.mjs`.

### Tuning candidates (the rule works; its size or reach is the question)

4. **User charges for services cost more than they save on the market line.**
   - A-L1 as played: +97.1% GDP, living +19.8, Mognagna household −23.9 and health −6, won with 61%.
   - The same plan with health and education free: +102.8%, living +27.6, Mognagna +2.1 and +33.3, won with 69%. Cash at the end is the same (113 against 114). The free line paid 60 less off the debt at 7.1.
   - The charge loses output through the health input to the workforce. Here a market president who charges for services is worse off on every measure.
   - Evidence against changing it: the middle line's partial charge is nearly neutral. In the services 2x2, the charge alone gives +0.8 GDP and −16.7 health in Mognagna and Ibira; both together give +2.8.
5. **The authority clause of the constitutional package acts mostly through the impasse meter.**
   - "Let states administer eligible services" gives +13.1 GDP points and won 69% against 66%, because it takes 3 off the impasse pressure and the impasse crisis of 4.1 does not fire.
   - The federal growth term itself is small.
   - One clause carries more output than any project except the mine. Check whether that is intended before touching anything.
6. **Administration buys almost nothing measurable.**
   - The Chief of Staff and Intelligence cut to nothing all term cost no GDP or approval on the middle line (60.4 either way). Cutting them only makes the constitutional deals unaffordable, and the package passes anyway.
   - Funding both at regular needs Planning lowered, which costs 14.1 points.
   - There is no information-quality mechanic: no earlier warning and no extra option. This is a missing system rather than a coefficient.
7. **One project dominates the second round.**
   - Same date and form on the middle line: the mine +16.2 points, river network +3.5, sanitation +2.8, water +2.2.
   - The hub replaces the mine at a cost of about 10 points and gives Tekoku +10 output.
   - The water and sanitation projects pay mainly in health and household income, as the tuning comment intends: Mognagna health +10, Ibicuí health +5.
   - Raising them would be a design choice, not a defect.
8. **Preparation does not change what the hub delivers.** The round-2 gate needs higher education and a lab partner (Veldmoor accepted, Strawberry research or `tech_partner`). The 6.3 extra cash order needs neither.
   - The hub's own increment is the same either way: Tekoku output +6.2 unprepared against +6.9 prepared, education +3.0 against +3.1.
   - The visible gain from preparation is the higher-education programme itself.
   - Smallest change, if wanted: scale the hub's education payoff by `initiative.higher_ed`. This is an author decision. Marne's new line already says what is missing.

### Intended trade-offs (working, with a price)

9. **The labour compact.** Opened deliberately (port delegates seated, registered with the port), it costs about 3 GDP points through business confidence. It gives Ibicuí household +26 and col +5.8, and the race is still won.
   - Opened carelessly (the port table's default answer, the Confederation alone), the port is left unsettled. The strike fires at 4.3 and the loss doubles: −4.7 points, eliminated in round 1.
   - The difference is the port table, which the compact's open state turns into a different scene.
10. **The anti-corruption department works on its own government.** On G9 it exposes the existing deeds: scandal +1.5 alone, +10.1 with the corrupt contract. Graft does not change.
    - Lara is eliminated in round 1 (28%, and 8% with the contract) where the plain G9 wins.
    - A policy that succeeds while its author loses; see section 4.
11. **Diversification arrives after the commitment.** The Arenza customs article is signed only at 6.3 (`term-arenza`). The Zharani reserved order comes at 5.1 with the equipment loan.
    - With both partners on the table, the shared Arenzan order is never offered: "both" equals "loan only" (+47.5%, lost the runoff with 49%).
    - Without the loan, the Arenzan order exports from 6.3: +11 points and a first-round win with 55%.
    - The sequence is a real foregone opportunity. Whether Arenza should be reachable earlier is the author's call.
12. **Infrastructure and order substitute, schooling and roads add.** The output target's efficiency is (infrastructure + order)/200, so 5 points of either give the same +0.025 at any level. The education cross term is about 3% of the education gain (formula.md).
    - Played: basic education and municipal works give +1.5 and +2.1 GDP, and +3.6 together. The extra value of one under the other is 0.0.
    - Their gains are relatively larger in poor states: +11% of Ibira's multiplier against +3% of Ibicuí's.
    - No bottleneck exists in the formula. Substitution is legitimate here.

### Presentation gaps (the rules work; the player is not told; for ChatGPT)

13. **The explicit overdue-bills scene never reaches a government in a continuing spiral.** `fiscal-arrears-settlement` opens only when `turnIndex > flag.arrears_last_turn`, that is, on a turn with no new shortfall.
    - G17 adds to the balance every turn from 5.1 and never sees it.
    - R3 sees it at 6.1, once the suspension stops the leak.
    - Scene and state: `content/scenes/term/fiscal-arrears-settlement.md` `when`; G17 at 5.2, overdue 82, cash 0.
14. **The forecast exists only as data now (experiment A).** G17's committed flows leave it 14 turns of cash at 3.1 and 7 at 4.2. At 4.3, the turn the tax cut takes effect and the last turn a remedy still changes the course, it has 1.
    - The earliest honest warning is therefore the reform vote (4.2): the scene that cuts the revenue could state the forecast after the cut.
    - The 4.3 tax notice is the last remedy: R1 there gives −2.8% against −10.6%, and no coup.
    - Flags for scenes: `fiscal_shortfall_in`, `fiscal_net_turn`.
15. **Record labels average away who paid.**
    - `record.social` is the national living-conditions change: A-L1 reads "broad" with Mognagna +5.1 and Tapira +35.9.
    - `record.abroad` reads "dependent" for both G12 and T2, with Zharani submission 6 against 5, but the release of one shared departure flips the election: lost the runoff with 49% against won with 59%. It also turns Mognagna's household from −14.3 to +2.5.
    - The per-state words (`record.col.<state>`) exist for scenes to read.
16. **G14's Mognagna approval +7.3 with living −0.2** is not a defect. The approval rest value has no living-conditions term (`turn.ts regionRV`: base, order, output change, alignment, fiscal). Mognagna's output grew 11.2% and its order +1.
    - A neglect signal would have to be written, not tuned.

### Missing systems (logged, not built)

17. Land use has no moving state (`deforestation_controlled`). No national environmental mechanic was manufactured, and Ibira's flag was not attached to Tapira.
18. Information quality and administrative capacity (finding 6).
19. Relief for a borrower in trouble:
    - The Fund's one-instalment deferral works (`fund_deferral_turn` skips the principal), but it exists only while principal is scheduled (`debt_policy = 1`).
    - G17 and G15 ask, and are told the dates stand (`fund_deferral_offer = 0`).
    - The deferral is real for the one who pays down and absent for the one who borrowed.

## 3. Experiments (one mechanism each; baseline `9d0022b`)

| Experiment | Mechanism | Default | Effect on the 92 compared runs | Evidence against | Regression risk |
|---|---|---|---|---|---|
| A, forecast | `src/game/fiscal-forecast.ts`: turns of cash at committed flows, written at turn start | on | none: every BAL-01 run identical apart from the two new fields (checked by full comparison) | it projects today's flows; it cannot see a vote not yet passed (G17's cliff at 4.3) | new flags only; full suite green |
| B, austerity cuts | `politics.ts austerityTiers`: while `debt_crisis_response = austerity` and overdue, departments are paid and run one tier lower | **off** (`TUNING.arrears.austerityStep = 0`) | 10 runs change (experiments.md). G17 and R4 escape the coup but end at −19.0% and −24.9% with 712 and 864 overdue, eliminated. R1 improves from −2.8% to −0.4%. B-L5 turns a 50% runoff loss into a win | the cut saves about 10 a turn against a hole of about 50: it delays and does not reverse. It makes the careless state-company line with a tax cut win, which `fiscal-rules` and `election-fairness` reject | on by default, two acceptance tests fail; off, the code path is unchanged |
| C, lower when overdue | `term.ts allocationRefusal`: `lowered` waived while anything is overdue | **off** (`TUNING.budget.lowerWhenOverdue`) | none in the sample (no route tries); G17 cutting every department to low at 6.2: 417 against 497 overdue at 7.2, coup avoided, −20.2%, eliminated | same as B: the window comes after the spiral started | running programmes keep their room when the tier falls (never lapse), so a cut keeps them cheap; review that before turning it on |

The experiments agree with the BAL-01 finding. The remedy that works is on the revenue side and early: no tax cut (R5)
reaches +12.2% and wins; the 4.3 notice (R1) gives −2.8% and no coup; suspension (R3) gives +3.4% and is eliminated
(matched `financing`, `financing-prevention`). Spending cuts after 6.2 cannot close a revenue hole. The smallest
defensible fix is therefore a signal (A, plus finding 13 in the scenes) before 4.3. A mechanical cut that makes the
fiscal line's promise true (B) is a secondary option for the author, with its two failing acceptance tests as the
price.

## 4. Different definitions of success (actual votes, payments, service states)

| Case | Delivery | Election | What it shows |
|---|---|---|---|
| R5 (G17 without the tax cut) | +12.2%, living +12.9, 49 overdue | won runoff 54% | prevention with reelection |
| R3 (suspension at 5.3) | +3.4%, overdue cleared to 17 | eliminated 27% | economic recovery with electoral defeat |
| G17 | −10.6%, 497 overdue | coup 7.3 | collapse |
| G9 with the anti-corruption department | scandal exposed, graft unchanged, the department stays (`anticorruption_formed`) | eliminated 28% | institution built and working after its author loses |
| Labour compact (deliberate) | Ibicuí household +26, port settled | won runoff | social gain at an output price, reelected |
| T2 against G12 | one shared departure: Mognagna household +2.5 against −14.3 | won 59% against lost 49% | same label, different delivery and result |
| G14 | +12%, Mognagna living −0.2 | won runoff 55% | electoral success with neglect not voiced |
| Administration cut to nothing | same output and approval | won | a solvent government that buys no capacity and is not punished |

No case was forced: every arm is a played route (`forced: false` in the data).

## 5. For ChatGPT (story only; no dialogue written, no canon decided)

1. `fiscal-arrears-settlement`: a spiralling government never reaches it (finding 13). State: G17 at 5.2, cash 0, overdue 82, rising every turn.
2. The flags `fiscal_shortfall_in` and `fiscal_net_turn` are available. G17 at 4.2 reads 7 turns, at 4.3 reads 1. The reform vote at 4.2 and the 4.3 tax notice are where a warning still leads to a remedy.
3. River freight has no buyer scene (finding 2).
4. The Arenzan order is never offered when the Zharani loan exists, because `term-arenza` is fixed at 6.3 (finding 11).
5. The compact table's default answer leaves the port unsettled (finding 9). Is that face's first option the intended default?
6. The record words for social and abroad hide who paid (finding 15).
7. The Fund's deferral answer to a borrower who owes no principal (finding 19).

## Verification

- `npx vitest run`: 93 files passed, 2 skipped; 1641 tests passed, 11 skipped (the BAL-02 modes are skipped unless `BAL02` is set).
- `npx tsc --noEmit`: clean.
- `npm run build`: passes, with the existing bundle-size warning.

Every BAL-02 mode runs only when `BAL02` is set.
