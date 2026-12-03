# Representation crisis, the Senate and the parties

Read-only specialist report, branch `story/first-term-backbones`, 2026-11-30. Scope: Lessa and her motion, the constitutional package (PEC), the equal-state presidential count and runoff, the impasse crisis, the seven benches and the independents, Mertens and the OPP price, Livia's party role, ordinary votes (budget, tax, tobacco), and the nominations. The NF and the Tekoku separation chain belong to `nationalism-identity.md`. This report only covers the parts that touch Senate votes.

## 1. Verdict

The arc has a working spine: seed at 1.2 (`p1-lessa-visit`), escalation at 4.1 (`p2-reform-push`, `term-pec-draft`, `term-pec-vote`), crisis at 4.2–4.3 (`p3-crisis-impasse`), a promised second sitting (`term-lessa-return`), and enacted clauses with at least one later consumer each. The arc is **not complete on every stance**:

- **Ignoring the issue** and **rebalancing by population** both have a seed, escalation, decision and consequence. Their consequence in the regions is mostly the impasse. Neither gets a read in the campaign.
- **GDP weighting** passes more easily than any other text, and after that nothing tells it apart: the address and the epilogue read it as the status quo.
- **Defending the status quo** has an inverted incentive. A status-quo package that fails is the quietest route in the game.
- **Decentralisation** is the best-supported stance.
- **The equal-state presidential rule** works mechanically: count, runoff and walk 4 all run. Its "exceptional crisis" gate is always open, though, and it is offered before the crisis that is supposed to justify it.

The OPP collects its price early (port, district money) but never collects any of the later promises. The Civic Alliance and the independents exist only as vote counts. The NF, CV and Capital Party have thin arcs, and the Capital Party's is the strongest of those three.

## 2. The arc today

| Slot | Scene | What happens | Flags / effects written | Read by |
|---|---|---|---|---|
| 1.1 | `p1-panorama` | Mertens and Livia brief on every bench (`q-pm` … `q-ind`). OPP port price. | `opp_price_1` 1–4, `patronage_redline` | `p1-first-night`, `term-port`, `term-budget-bargain`, impasse meter (+1.5 if 3/4), `decentralisation_pact` (dead bill) |
| 1.2 | `p1-lessa-visit` | Lessa (CP, Ibicuí) brings the seat table; population vs GDP vs decentralisation | `reform_stance` 1 open / 2 sceptical / 3 defer / 4 decentralise; `reform_stance_public`; `decentralisation_seed`; `lessa_met` | `p1-avros-bench`, news `c1t2-ledger-lessa*`, `c2t2-ledger-reform-*`, `term-pec-vote` option 2, `term-pec-draft` gate (`== 3`). **`reform_stance_public` and `decentralisation_seed` are never read.** |
| 1.3 | `p1-avros-bench` | Avros reacts to the stance (eleven deputies from Mognagna and Ibira) | — | — |
| 2.1 | `term-port` | OPP collects #1: port director | `port_appointed`, `port_staff_decision` | `term_budget` positions, `coalitionCount` |
| 2.2 | `term-budget-bargain` / `term-budget-vote` | District money: public / private / national; ceiling vote; whip deals | `term_districts`, `budget_outcome`, `opp_ministry_promised` (OPP "high" deal), `swing_senator.<bill>` | `term_districts`: budget positions, `coalitionCount`, `term-nomination` (CV national, CP private), `party-civic-agenda` (public). **`opp_ministry_promised` (UI tooltip only), `swing_senator.*` and `budget_deferred` are never read.** |
| 3.1–3.2 | `party-civic-agenda`, `party-civic-record` | Livia's municipal submissions bill (OPP/Livia arc, not the CA's) | `civic_*`, `vote.civic_submissions` | civic commencement and midterm, `party-livia-conference` |
| 3.1 | `institution-tobacco-bill` | Sollis's bill, CP agriculture dispute | `tobacco_draft_action`, `cp_agriculture_dispute` | tobacco vote, `party-capital-chairs` |
| 3.2 | news `c2t2-ledger-reform-*` | Headlines on "the government's position" | — | Reads the 1.2 `reform_stance` with 4.1 meanings: "free vote" news for a private "sceptical" remark |
| 4.1 | `p2-reform-push` | Government position on the motion | overwrites `reform_stance` (1 support, **2 free vote**, 3 oppose, 4 substitute); approval ±3/4 by region; `reform_bench_freed` | `term-pec-draft` gate (`== 3`). `reform_bench_freed` is read only by the retired `senate_reform` bill. |
| 4.1 | `term-pec-draft` | Representation (equal/population/GDP/stay out); authority, finance, veto, emergency, immunity; equal-state count | `pec_representation`, `pec_authority`, `pec_finance`, `pec_veto`, `pec_emergency`, `pec_immunity`, `pec_electoral_proposed`, `pec_ready` | `term_pec` positions; `term.ts` commencement (next turn) → `constitution.*` |
| 4.1 | `term-pec-vote` | Package vote, or Lessa's motion (support/free/oppose), or let rules stand (Tekoku −2) | `vote.term_pec`, `vote.term_lessa`, `lessa_floor_position`, `pec_withdrawn`, `pec_due`, `lessa_motion_due` | impasse meter, news `c2t3-*`, `p3-year-end`, `term-final-address`, epilogue, `coalitionCount` |
| 4.2 | `p3-tax-reform` | Ordinary vote, three directions | `tax_direction`, `vote.tax_reform`, `tax_reformed`, `tax_failed` | `institution-tax-notice`, news, crisis meter |
| 4.2 | `institution-tobacco-vote` | Ordinary vote; line-item veto lets Lara return the levy | `vote.tobacco_public_health`, `tobacco_signature` | commencement, `term-public-record` |
| 4.2–4.3 | `p3-crisis-impasse` (crisis `impasse`, threshold 7) | Blocked (Lessa's bloc) or backlash (losers) | `impasse_outcome` 1–7, `reform_second_vote`, `shielded_avros`, `corruption`, `crisis_impasse` | `reform_second_vote` → `term-lessa-return`; `crisis_impasse` → Tekoku petition 5.1, status 6.1. **`impasse_outcome` is never read** (only in a test fixture). |
| 5.x | `term-lessa-return` | The promised sitting; refiled population schedule | `vote.term_lessa_return`, `lessa_second_sitting_closed` | epilogue (Amanda) |
| 5.1 | `institution-mertens-petition`, `term-regional-water` (emergency review clause) | | `mertens_petition_result` | `term-forum`, `term-public-record`, epilogue |
| 5.2 | `region-mognagna-route` (authority clause) | | | |
| 5.3–6.1 | `party-capital-chairs`, `party-capital-register` | CP rural wing stays, goes independent or joins FFF (seats change) | `cp_agriculture_response`, `cp_wing_registered` | `election.ts`, `term-story.ts`, later vote arithmetic |
| 6.1 | `term-final-forecast` (finance clause), `institution-registrar` (immunity clause), `region-tekoku-status` | | | |
| 7.3 | `party-livia-conference` | Livia's party standing | `livia_opp_endorsement` | **never read** |
| 8.1 | `term-nomination` | PM; CV (opinion ≥ 3 and national districts or labour compact); CP (opinion ≥ 4 and private districts or `pec_veto` line-item, or `cp_nomination_platform`); fallbacks after a refusal | `candidate`, `nomination_*`, `retired` | `resolveElection` (CP → two-way field) |
| 8.1 | `term-public-record` | Livia: "Lessa's amendment is in force" (population only) | | |
| 8.2 | `term-final-address` | Constitution topic | `address_constitution` | **never read** |
| 8.3 | `term-election` → `term-runoff` | Population-weighted tally, or one vote per state if `pec_electoral_effective`; runoff if no majority | `runoff*`, `runoff_statement` | **`runoff_statement` is never read** |
| epilogue | `term-epilogue` | Livia (`pec_passed`); Amanda (second sitting only) | | |

Vote arithmetic (no deals, alignment term ignored; `politics.ts` graded stances):
- `term_pec` with no clauses: 58 yes (60 needed).
- **Population alone: 62. GDP alone: 71. Equalization alone: 67.** Each passes on a single clause.
- Equal-state count (OPP and NF immovable): 46–50 yes. It passes only with retention and state authority plus IPI favours to PM, CV and CA, and the swing post: 64 yes, for 4 IPI and 1 PT.
- `term_lessa` with government support: 65 (passes). Free vote: 42. Oppose: 36. `term_lessa_return`: exactly 60.

Impasse reach, from `TRACE=1 tekoku.test.ts`: it fires on 57 of 64 draft × floor × port rows. Whenever it fires, the Tekoku petition and the status talks also play, because Tekoku starts at approval 15 and those gates sit at ≤ 20 and ≤ 30. Four rows stay quiet: a passed package with state authority (three rows) and a **failed** status-quo package (two rows). Every row that ignores the issue or hears Lessa's motion fires.

## 3. Canon and author constraints

- `NARRATIVE-CANON.md` §24 *Representation crisis*. Equal seats were a founding compromise, not a plain error. Populations are Ibicuí 100M, Mognagna 70M, Tekoku 50M, Tapira 30M, Ibira 30M. The single Senate holds 20 seats per state. Lessa carries the motion.
- §25 *Federalism and the PEC*. One vote on the whole text; six to eight areas of three or four outcomes. Hard red lines must differ from strong objections. "Each new rule must change an existing vote, budget, investigation, election, or governing decision." "Do not imply the player must pass a PEC." NF opposition to the equal-state count is a proposed red line. The OPP's electoral-system red line is tracked in the same negotiation.
- §49 *Political commitments*. "Spending influence alone must not purchase passage" of the PEC. A betrayed promise has persistent consequences, and later deals then need concessions delivered up front.
- §07. Bargaining should be conversations with parties, not automatic purchases.
- §17–23 *Parties*. CA is a pure knowledge/meritocracy party that can steer toward literacy restrictions. OPP seeks patronage and indispensability and is reliable when honoured. Mertens is not a plotter.
- §46–47. Mertens is alienated by repeated refusal of workable concessions. Livia wants credit, honoured commitments and an OPP leadership path.
- *Election design review*. The equal-state count is available only in a **serious representation crisis**. A 2–2–1 split goes to a runoff. PM, CV and CP nominations; FFF and OPP "also possibilities".
- §15–16. The final chapter covers securing alliances and negotiating next-term cabinet positions.
- `DECISIONS.md` *Politics & representation (topic 4)*. No simple majority. Lara is from Ibicuí, so rebalancing hurts PM's poor base. *Cabinet (topic 5)*: "Mertens shows up to collect the alliance price."
- `FIRST-TERM-HANDOFF.md` *Senate and constitutional package*. Ordinary votes stay straightforward. Keep the NF deal breaker. The equal-state route is separate from Senate seats.
- `opp-order-and-progress-party.md` *Price structure*. Transformational legislation costs "Money AND promises of one or two ministries". Red lines: prosecution of its members, modification of electoral systems.
- `ca-civic-alliance.md`. Will "always demand compromise in passing meritocratic and education improving legislation".
- `cv-communist-vanguard.md` and canon §25. CV opposes GDP weighting.
- Author rules from the brief: learn from people, not numbers; locked options hidden; reuse scenes; refusal, failure and deferral each need a way forward.

## 4. Gaps and defects, ranked

1. **The package is far easier than the motion it contains (a choice that dominates).** `term_pec` positions ignore the zero-sum fight. PM, FFF and OPP lose nothing when the package moves seats to population or GDP; the OPP even votes *for* (+0.28). CV does not object to GDP. In `term_lessa` the same change draws PM −0.2, OPP −0.7 and FFF −0.2. One clause (population, GDP or equalization) passes the whole package. This contradicts §25 (red lines, objections) and §49 (no passage by IPI alone). The equal-state version is the only one that takes real work.
2. **GDP weighting has no consequence of its own.** `constitution.representation == 'output'` is read only by the impasse meter, together with population. `term-final-address` and `term-epilogue` test `== 'population'`, so a GDP route gets the status-quo or "clerk still has to register" line. Nothing shows Tapira gaining, or Ibira and Mognagna losing most of their seats.
3. **Enacted seat changes do nothing in the regions.** Apart from the impasse, no approval, stability or transfer change follows the commencement of a population or GDP schedule, or a confirmed status quo. The only regional deltas come from the 4.1 stance line, which plays before the vote. Mertens's "more federal money would follow the population" never happens.
4. **The equal-state rule is neither exceptional nor post-crisis.** The gate is `pec_representation == 'equal' && (reform_stance == 3 || approval@tekoku < 45)`. Tekoku starts at 15, so the clause is always offered at 4.1, before the impasse it is meant to answer. Canon wants it as the answer to a serious crisis.
5. **The status-quo incentive is inverted.** A failed status-quo package adds no pressure and does not fire the impasse. A *passed* status-quo package adds +4.5 and fires it. "Let the current rules stand" fires it. Losing a vote on purpose is the calmest route.
6. **The impasse and separatism doors are near-automatic** (57 of 64 rows; the petition and status talks follow every firing). `nationalism-identity.md` (C1, gates) covers the separatism side. From my side, the stance should change *who* obstructs and *how hard*. Today the crisis nearly always fires whatever the stance.
7. **`impasse_outcome` is dead.** The commission (2 IPI) costs nothing later, the OPP "Ports ministry" is never collected, the regional development fund (20 FC) has no later effect, and "the courts will settle it" has no ruling.
8. **The OPP never collects after chapter 2.** `opp_ministry_promised` (whip "a ministry, later") and the impasse option 4 promise are never called in, so breaking them costs nothing. That contradicts §49 and DECISIONS topic 5. The OPP also asks no price for the package, against its own GDD rule for transformational legislation.
9. **The CA and the independents are only vote counts.** Telves appears only in the panorama; the CA's meritocracy and education agenda never reaches a negotiation. The independents' swing senator (`politics.ts` whip, `swing_senator.<bill>`) has no name, no scene and no reader. `term_pec` and `term_lessa` give the independents no position.
10. **`reform_stance` changes meaning between scenes.** At 1.2 the value 2 means "sceptical"; at 4.1 it means "free vote". News `c2t2-ledger-reform-*` runs at 3.2 with the 4.1 wording, before the government has a position, and ignores `reform_stance_public`. `decentralisation_seed` and stance 4 lead nowhere; the standalone `decentralisation_pact` and `senate_reform` bills are dead, because `p2-reform-vote` has left the calendar.
11. **Stale numbers and terms.** `p2-reform-push` says "Ibicuí would get about six senators and Tekoku three". `bills.json senate_reform` says "three per state". `p3-crisis-impasse` says "Congress", "deputies", "In October". `p2-reform-push` Lessa says "I'll lose in July". Canon has a single 100-seat Senate with 20 seats per state.
12. **The election and epilogue read the issue thinly.** No campaign stop reads the constitution. The epilogue has no line for a Lessa motion passed at 4.1 (only the second sitting), for the equal-state count, for GDP weighting or for a defended status quo. Election night under the equal-state count has no line saying the count changed.
13. **`term-nomination` reads the draft, not the law.** The CP invitation accepts `pec_veto == 'line_item'` even when the package failed. It should read `constitution.veto`; `cp_nomination_platform` already reads the enacted clauses.
14. **Unused clause outcomes.** Veto, emergency and immunity move no bench. Canon §25 gives NF executive powers, OPP immunity and CA administration as bargaining positions.
15. **Dead flags in scope.** Written, never read: `reform_stance_public`, `decentralisation_seed`, `reform_bench_freed` (live), `impasse_outcome`, `opp_ministry_promised`, `swing_senator.*`, `budget_deferred`, `livia_opp_endorsement`, `address_constitution`, `runoff_statement`. No read without a writer was found in scope.
16. **Dead content.** The news `c2t3-ledger-vote-watered` works but is misnamed, since constitutional votes cannot be watered.

## 5. Proposed skeleton

Five new scenes plus changes. Calendar slots with spare room: 3.3, 5.1, 5.2, 6.2, 7.2.

### CHANGE `bills.json term_pec` and `term_lessa` (positions)
- Zero-sum terms in `term_pec`. Each is the direction in a party's own interest; the sizes are first guesses.
  - PM −0.3 if `pec_representation` is population or output, offset +0.3 by equalization (its poor base asks for transfer safeguards).
  - FFF −0.3 if population or output (Mognagna base).
  - CV −0.5 if output (canon).
  - OPP: population or output fixes the OPP against (`immovableParties` adds `opp`), matching its electoral red line and making the package as hard as the motion.
  - NF +0.5 and CA +0.3 if population. CP +0.15 if population (+0.55 for output already exists). Independents 0, with +0.2 if `pec_authority == 'state'`.
- Clause objections (strong, not red lines):
  - Immunity: OPP +0.3, CA −0.4, CV −0.2.
  - Line-item veto: CP +0.2, OPP −0.2 (it threatens district earmarks).
  - Emergency review: CA +0.2, NF −0.2.
- Give `term_pec` explicit `whip_costs` = none, so that only the generic "favours" and "appeal" remain. Cap favours at two benches for constitutional bills, so IPI alone cannot carry it (§49).
- `term_lessa` and `term_lessa_return`: independents 0.

Result: population needs equalization plus CA and NF; GDP needs CP and loses CV and PM; status quo is the easy text. That is the intended zero-sum.

### CHANGE `p2-reform-push` (4.1)
- Fix the numbers in Mertens's answer. Population: Ibicuí ~36, Mognagna ~25, Tekoku ~18, Tapira and Ibira ~10–11 each. GDP: Ibicuí ~48, Tapira ~20, Tekoku ~19, Mognagna ~9, Ibira ~4. Mertens adds a line: "By output, Tapira gains. That is why the Capital Party likes it." Remove "July".
- Write `reform_position` (new; 1 support, 2 free, 3 oppose, 4 substitute) instead of overwriting `reform_stance`. Point `p1-avros-bench` and the `c1t2` news at `reform_stance` (1.2 meanings), and `term-pec-draft` at `reform_position`.
- Stance 4 sets `decentralisation_seed`. Read it in `term-pec-draft` (Livia proposes authority and finance first) and in `term-pec-second-reading`.
- If skipped: it is required; no skip route.

### CHANGE news `c2t2-ledger-reform-*` (3.2)
- Retarget to `reform_stance_public` and the 1.2 meanings ("Lessa says the President is open / sceptical / prefers state powers / has other priorities"). Without `reform_stance_public`, a single neutral "Lessa met the President" item.

### NEW `party-ca-terms`: "The Alliance's Condition"
- **Slot** 3.3. **When** `seats.ca > 0 && !flag.pec_ready`. Always plays once.
- **Location** palace library. **Cast** Roan Telves, Livia, and Maria Curite (CA notable) silent.
- **Shows** Telves offers eight votes for the package on the CA's terms: competence before patronage. He brings the port appointment file if `port_appointed == 'opp'`. The literacy-franchise idea is on the table; Lara can refuse it without ending the talk.
- **Tone**: courteous, cold, sure he is right.
- **Choices**
  - Merit appointments clause, i.e. senior offices filled by competitive selection. Writes `pec_service = merit`, a new 8th area (canon §25 lists electoral eligibility and institutional safeguards). CA +large on `term_pec`, OPP −medium. Later consumers: OPP appointments in `party-opp-collects` must go through selection; `term-port` line in the late port scenes.
  - Fund the education commitment instead: `ca_terms = education`. Costs 1 IPI plus the Education tier at least regular at the final allocation, read in 6.2. CA +medium.
  - Refuse the franchise, keep talking: `ca_terms = refused_franchise`. CA small −; Amanda or Salgado line approves.
  - Decline everything: `ca_terms = none`. CA −small.
- **Later consumers**: `term_pec` positions; `party-benches-late`; `coalitionCount` (CA loyalty); epilogue line if `constitution.service == 'merit'`.
- **If skipped**: not skippable. `ca_terms` stays unset and reads as `none`.

### CHANGE `term-pec-draft` (4.1)
- Add an **OPP price block** when `seats.opp > 0`, after the terms. Mertens relays Odel's text price:
  - Accept a named office later: `opp_package_price = ministry`, and `opp_ministry_promised = true` (now read).
  - A regional fund in OPP districts: 15 FC, `corruption +1`, `opp_package_price = funds`.
  - Refuse: OPP −0.3 on `term_pec`, `opp_package_price = refused`; Mertens loyalty −1 only if Lara also refused the port.
- Add the CA clause (shown if `ca_terms == 'merit'`): "Include the selection rule for senior offices." `pec_service = merit`.
- **Remove the equal-state option here.** It moves to `term-pec-second-reading`, where the crisis justifies it.
- Mertens names the red lines aloud when Lara picks population or GDP: "Odel will not vote for a seat change. That is not a price; that is the party."

### CHANGE `term-pec-vote` (4.1)
- "Let the current rules stand" stays as it is (Tekoku −2).
- Add a deferral line: "Hold the package for the next sitting." Writes `pec_deferred = true`. Impasse pressure +2 (smaller than refusal). Opens `term-pec-second-reading` without the crisis gate. This is the valid deferral route.

### CHANGE `crises.json impasse` (pressure)
- Add +4 for `vote.term_pec == 'failed' && pec_representation == 'equal'` (a status-quo package that fails still leaves Lessa's bloc unanswered). Add −2 for `constitution.finance == 'equalization'` on backlash routes (compensation in law). Add +2 for `pec_deferred`.
- Aim for the stance to set the branch, not whether it fires. Coordinate gates with `nationalism-identity.md` C1.

### CHANGE `p3-crisis-impasse` (4.2–4.3)
- Terms: Senate, senators, "this season". Read `impasse_outcome` downstream:
  - **2 commission**: its report becomes the entry to `term-pec-second-reading` (5.2).
  - **4 OPP procedure**: `party-opp-collects` (6.2).
  - **5 regional fund**: Mognagna and Ibira CoL +small at 5.1, plus a line in `term-constitution-commencement` and the epilogue.
  - **7 "won't buy it twice"**: court ruling line at 5.1.
- Add to the blocked branch: "Offer Lessa a different package: equal seats, one presidential vote per state." Shown if the package did not pass. Writes `impasse_outcome = 8` and `pec_second_reading = true`, Lessa loyalty +1, NF −1.

### NEW `term-constitution-commencement`: "The Seat Schedule"
- **Slot** 5.1. **When** `flag.pec_passed || flag.lessa_motion_due || flag.crisis_impasse || flag.pec_withdrawn`. In practice it plays on every route except one where the package was never voted and no crisis fired.
- **Location** Senate clerk's office, then a phone call with a governor. **Cast** Livia, the clerk, and one governor by branch: Porper (Mognagna), Gaciarez (Ibira), Matel (Ibicuí, OPP) or Trembolo (Tapira).
- **Shows** what the enacted rule actually does in the states. Branches:
  - **population**: Tekoku and Ibicuí delegations grow; Porper on the phone about transfers.
  - **GDP**: Arturo Trembolo pleased; Gaciarez: "Ibira will have four senators."
  - **status quo confirmed**: Lessa's office sends the seat table back with a note.
  - **state authority**: the first route signed over.
  - **nothing passed**: the old schedule and the open file.
  - **court ruling**: if impasse 7.
- **Tone**: administrative, with one human voice per branch.
- **Choices** (one per branch, mostly about softening):
  - Population or GDP: "Write transfer safeguards into the regulations" (1 IPI; `transfer_safeguard = true`; offsets the Mognagna/Ibira loss) or "Apply the schedule as written" (`transfer_safeguard = false`).
  - Status quo: "Send Lessa a reply" (Lessa loyalty +1, Tekoku approval −small) or "No reply" (`lessa_unanswered`, read by `term-campaign-tekoku`).
  - Others: acknowledge only.
- **Effects at commencement**, applied in `advanceTermRecords` so they are not tied to the scene:
  - population: Ibicuí and Tekoku approval +medium; Mognagna and Ibira approval −medium.
  - output: Ibicuí, Tapira and Tekoku +medium; Mognagna −medium; Ibira −large and stability −small.
  - Without `transfer_safeguard` or equalization: Mognagna and Ibira CoL −small per chapter for the rest of the term (federal money follows the new weights).
  - status quo passed: Mognagna and Ibira approval +small; Tekoku approval −small.
- **Later consumers**: campaign stops (below), `term-public-record`, epilogue, `coalitionCount`.
- **If skipped**: commencement effects still apply; only the safeguard choice is lost (defaults to none).

### NEW `term-pec-second-reading`: "One Vote per State"
- **Slot** 5.2. **When** `!flag.pec_passed && (flag.pec_second_reading || flag.impasse_outcome == 2 || flag.pec_deferred)`.
- **Location** Senate gallery anteroom. **Cast** Lessa, Mertens, Livia; Daur passes in the corridor.
- **Shows** the commission report or Lessa's counter-offer. A shorter second package: equal Senate seats kept, the presidential count to one vote per state (offered only when the entry was a crisis, i.e. `crisis_impasse`), plus at most two clauses already drafted. With `pec_deferred` and no crisis, only the representation and finance areas reopen.
- **Tone**: tired, late-night bargaining. Lessa wants a win she can announce.
- **Choices**
  - Include the equal-state count: `pec_electoral_proposed = true`. NF and OPP become immovable, as today.
  - Keep the count; refile a smaller package.
  - Call the vote: `[vote: term_pec]`. A pass sets `pec_due` (the existing `recordTermDecision` hook, extended to this scene id); commencement lands at 5.3, before the election.
  - Let it lapse: `pec_second_lapsed = true`; Lessa loyalty −1.
- **Later consumers**: `tally()` via `pec_electoral_effective`; `term-runoff`; epilogue; the existing news `c2t3-ledger-vote-watered` (rename it `...-vote-states`, slot 5.3).
- **If skipped** (no entry condition): the term continues under the existing count. Walk 4 moves its package step from 4.1 to 5.2.

### NEW `party-opp-collects`: "Odel's Calendar"
- **Slot** 6.2, the late mandates and restricted reshuffle window (§44). **When** `seats.opp > 0 && (flag.opp_ministry_promised || flag.impasse_outcome == 4 || flag.opp_package_price == 'ministry' || flag.opp_price_1 == 4)`.
- **Location** the VP's office. **Cast** Mertens and Odel Harvan. Livia is present if she is still Chief of Staff.
- **Shows** the OPP collecting. Odel reads the list of what he was promised and when. Mertens is amused rather than threatening.
- **Tone**: dry, ledger-like. Nobody raises a voice.
- **Choices**
  - Honour it: name an OPP figure to a secretariat or ministry. If `constitution.service == 'merit'`, through selection, and Odel grumbles. Writes `opp_collected = honoured`; OPP opinion +medium, loyalty +medium; Amanda or Salgado line; `corruption` +0 (an appointment is not an offence, per `corruption.md`).
  - Renegotiate: 15 FC to OPP districts instead. `opp_collected = renegotiated`; OPP opinion +small; `corruption +1`.
  - Break it: `opp_collected = broken`; OPP opinion −large; `opp_trust = upfront` (§49). Later whip deals with the OPP only allow cash or upfront favours; the "a ministry, later" option is hidden.
  - Remind him the deferred port talks never closed (only if `opp_price_1 == 4`): reopens a port appointment.
- **Later consumers**: `coalitionCount` (OPP loyalty); `term-civilian-authority` and `term-hearing-finding` (`opinion.opp` already read); `party-benches-late`; Livia's conference.
- **If skipped** (no promise outstanding): nothing owed. The OPP arc ends at the port and district money, which is a valid "clean" route.

### NEW `party-benches-late`: "Before the Conventions"
- **Slot** 7.2. **When** always (required, short). It gives the CV, CA, NF and independents their chapter 6–8 beat.
- **Location** palace terrace. **Cast** Mertens, plus Livia or her successor. The scene is told through notes and phone calls, not a parade of leaders. One leader appears in person, the bench with the best relationship: Keln, Telves, Muul or Trembolo.
- **Shows** each bench's verdict on what it got:
  - PM: Avros's district delegates.
  - OPP: `opp_collected`.
  - CP: `cp_wing_registered`, tax direction.
  - CV: `labor_compact`, `term_districts == 'national'`, equalization.
  - CA: `ca_terms`, `constitution.service`.
  - FFF: the `fff_negotiating_relationship` route, already strong.
  - NF: a line from the nationalism arc's course.
  - Independents: the swing senator's post history (`swing_senator.*`).
- **Tone**: a stock-take; quietly funny about who remembers what.
- **Choices**: pick at most two benches to approach for the next term. Writes `coalition_offer.<party> = accepted | declined`, gated by each bench's record; locked options hidden. CA declines a Lara who chose `refused_franchise` and gave no merit or education concession.
- **Later consumers**:
  - `term-nomination`: an accepted CV or CP offer can replace the current opinion checks for the invitation.
  - `term-campaign-*`: one endorsement line per accepted bench (reuse the `party-fff-endorsement` pattern).
  - `coalitionCount` (+1 per accepted offer, cap 2).
  - Epilogue next-term line.
- **If skipped**: not skippable. Declining both is valid; the nomination falls back to today's checks.

### CHANGE campaign and endings
- `term-campaign-tekoku`, `-ibicui`, `-mognagna`, `-ibira`: one conditional line each.
  - Tekoku and Ibicuí: an honest-record claim if population or GDP is enacted, a damage-control answer if `lessa_unanswered` or the impasse was waited out.
  - Mognagna and Ibira: the reverse, plus a claim for `transfer_safeguard` or equalization.
  - Under `pec_electoral_effective`, Livia reminds Lara that each state now counts once.
- `term-election`: one clerk line when `pec_electoral_effective`.
- `term-runoff`: read `runoff_statement` in the epilogue, or delete it.
- `term-final-address`: lines for `output` and `pec_electoral_effective`.
- `term-epilogue`: add lines for `vote.term_lessa == 'passed'` (first sitting), `constitution.representation == 'output'`, `pec_electoral_effective`, a passed status quo, `impasse_outcome == 5` (fund), and `opp_collected`.
- `term-nomination`: replace `flag.pec_veto == 'line_item'` with `flag.constitution.veto == 'line_item'`.
- Swing senator: name the independent (an Ibira or Ibicuí senator with an online following). Add one news item per bill where `swing_senator.<bill>` is set. Read the flag in `party-benches-late`. No scene of their own.

## 6. Balance notes

- **Regional approval at commencement** (new): population ±medium (Ibicuí and Tekoku up; Mognagna and Ibira down); GDP larger and lopsided (Ibira −large); status quo passed small (poor states up, Tekoku down). These move `regionScores`, so the election reads them with no new formula.
- **CoL drift** without a safeguard: Mognagna and Ibira −small per chapter after population or GDP commencement. This is the welfare cost the GDD names.
- **Impasse**: keep threshold 7. Add the status-quo-failure (+4), deferral (+2) and equalization (−2 on backlash) terms. Target: fires on roughly two thirds of the 64 rows, with the branch set by stance. Fewer petition/status runs follow from the nationalism arc's gate change.
- **`term_pec`**: the new terms make population or GDP need two concessions. Retention and state authority stay the main CP and FFF levers; equalization the PM and CV lever. A two-bench cap on generic favours for constitutional bills (`politics.ts whipOptions` / `constitutionalVote`). Keep the 60 threshold.
- **`coalitionCount`** (`election.ts`): add `opp_collected == 'honoured'` and accepted `coalition_offer.*` (cap 2). Remove nothing.
- **OPP trust**: `opp_trust == 'upfront'` hides the "a ministry, later" whip option (`politics.ts whipOptions`).
- **Epilogue**: one representation line on every stance, including "the rules were left in force".

## 7. Cross-arc dependencies

- **nationalism-identity**: owns the Tekoku petition and status gates and `crisis_nf_mobilization`. I hand over `lessa_unanswered`, the commencement deltas and `pec_electoral_effective`. Their NF course should feed the NF line in `party-benches-late`. I agree with keeping the NF red line (`politics.ts:141`).
- **corruption**: `opp_collected` (renegotiated → `corruption +1`), `impasse_outcome 4/6`, `opp_trust`. Keep `opinion.opp` in removal checks; the blocking-minority idea fits `opp_collected == 'honoured'`.
- **economy-state / great-powers-debt**: the CoL drift after reapportionment, the regional fund (impasse 5) and the equalization or retention fiscal effects (`turn.ts:193`).
- **education-technology**: `ca_terms == 'education'` needs an Education tier check at 6.2.
- **religion**: FFF's −0.3 on population or GDP; FFF stays the best-built bench arc.
- **personal-arc**: Livia in `party-opp-collects` and `party-benches-late` (credit, honoured commitments, the OPP leadership path). `livia_opp_endorsement` should be read there.
- **endings-reachability / pacing**: walk 4 moves its package to 5.2. 3.3, 5.1, 5.2, 6.2 and 7.2 gain one scene each.

## 8. Open questions for the author

1. **Is a Senate seat change an OPP red line (immovable) or a strong objection?** Default: red line, which makes the OPP immovable on population or GDP, consistent with "modification of electoral systems".
2. **Should the equal-state count be offered only after the impasse (5.2), not at 4.1?** Default: yes, per "a serious representation crisis could let Lara propose a different package".
3. **Is merit appointment the CA's eighth package area, or should it stay outside the package as an ordinary bill?** Default: inside the package as `pec_service`, because canon lists institutional safeguards and the area gives the OPP and CA opposite stakes.
4. **Should the CP rural wing that leaves for the FFF also change its stance on the package?** Default: no; it only changes later ordinary votes.

## Review of merged proposal, draft 1

Read against `_MERGED-PROPOSAL.md` (sections 0–6) and `mechanics-pec.md` (sections 1, 6, 7), 2026-11-30. All seat figures use the unchanged populations (Tekoku 50, Ibicuí 100, Mognagna 70, Tapira 30, Ibira 30) and the `world.json` output values (Ibicuí 630, Tapira 270, Tekoku 250, Mognagna 125, Ibira 50).

### R1. Verdict: damaged, repairable with data changes only

The scene placement is sound. Every scene I proposed survives in a host:
- `party-ca-terms`: 3.3.
- `p2-reform-push` folded into `term-pec-draft`: 4.1.
- `term-constitution-commencement`: 5.1.
- The second reading: 5.2, in `term-lessa-return`.
- `party-opp-collects`: 6.2, as `party-coalition-calendar`.
- `party-benches-late`: 7.1, as `term-record-review`.

Two red-line rules in section 3 break stances, though.

1. **One vote per state cannot pass.** The section 3 red lines fix the OPP (20), the CP (17) and the CA (8) against it. That is 45 seats, so the maximum is 55, under the 60 required. The stance is dead on arrival.
   - Repair: make the CP a **strong objection** (about −0.30), not a red line.
   - The CP is split on this rule. Tapira, its 45% stronghold, goes from 10.7% to 20% of the count. Its Ibicuí elite falls from 35.7% to 20%.
   - Keep the CA as the Ibicuí red line. The red lines then total 28, which leaves a reachable maximum of 72.
2. **The National Front red line now has no target, or blocks both seat schedules.** "Any text that lowers Tekoku's weight", read literally, catches both schedules: GDP takes Tekoku from 20 to 19 Senate seats, population from 20 to 18. With the OPP and CV, a GDP text would then face 38 immovable seats and stay pinned at a 62-seat maximum with the PM leaning against. Read as the presidential count, the red line objects to the one rule that *raises* Tekoku (17.9% → 20%) and that, by `mechanics-pec.md` §4.6, elects Solano.
   - Repair, consistent with provisional decision 0.4 (Tekoku's grievance is money and autonomy):
     - The NF red line moves to **`finance = equalization`** ("Tekoku pays for the others").
     - On seats the NF becomes a strong objection to population (−0.15) and mildly favours GDP (+0.15).
     - On the count the NF leans for it (+0.30) and Daur says why.
   - If the author keeps the red line on the count, it must be described as principle over interest: "a Tekoku vote would weigh no more than an Ibira vote".

Every other stance is whole after the merge: ignoring, GDP, population, status quo, decentralisation, deferral and Lessa alone. The condition is that the section 3 rule "each has a regional and electoral consequence" is built with the corrected signs in R3.

### R2. How each bench lines up: GDP (Lessa's motion) against population (the 4.1 substitute)

Seat changes per state: GDP gives Ibicuí +28, Tapira 0, Tekoku −1, Mognagna −11, Ibira −16. Population gives Ibicuí +15, Mognagna +5, Tekoku −2, Tapira −9, Ibira −9 (with the R4 schedule).

Bench interests below come from the GDD state vote shares. "✗" marks a red line.

| Bench | Base (GDD) | GDP | Population | One vote per state |
|---|---|---|---|---|
| PM | Mognagna 45%, Ibira 26%, Ibicuí 23% | **−0.45**: both poor strongholds collapse | **+0.15**: Mognagna and Ibicuí gain, only Ibira loses. Population is the PM's natural substitute. | −0.10: Ibicuí and Mognagna lose weight |
| OPP | 20% everywhere | ✗ (electoral systems) | ✗ | ✗ |
| CP | Tapira 45%, Ibicuí 15%, Ibira 13% | **+0.55**: Tapira holds 20, Ibicuí +28 | **−0.30**: Tapira −9. Splits Belzens (for) from Trembolo (against). | −0.30 (split; see R1) |
| NF | Tekoku 32%, Ibicuí 12% | +0.15 | −0.15: "the south outvotes Tekoku" | +0.30 |
| FFF | Tapira 22%, Mognagna 18% | −0.30: Mognagna −11 | +0.05: Mognagna gains, Tapira loses | +0.15 |
| CA | Tekoku 25%, Ibicuí 13% | +0.35: Ibicuí, and its "contribution" rhetoric | +0.20 | ✗ (Ibicuí 35.7% → 20%) |
| CV | Ibira 18%, Mognagna 8% | ✗ (canon) | −0.20: Ibira −9, Mognagna +5 | +0.15 |
| Independents | spread | −0.10 | 0 | +0.20 |

**Mognagna is the hinge.** It moves from −11 seats under GDP to +5 under population, and the PM bench and the FFF follow it. This turns `p1-avros-bench` and the 4.1 drama around:
- Under GDP, the PM's Mognagna and Ibira senators lose.
- Under population, only Ibira loses, and the angry party is the Capital Party's Tapira wing.
- Lara (Ibicuí) gains under both, so her conflict is with Ibira under population and with all the poor states under GDP.

Rough single-clause yes counts (current `term_pec` bases plus these deltas, no deals): **population ≈ 39, GDP ≈ 38, status quo ≈ 58**. Both seat changes need two concessions; the status quo is the easy text. That is the intended zero-sum. `mechanics-pec` must rerun its enumeration.

**Party seat deltas at commencement.** These replace `mechanics-pec.md` §7.3, which assumed the population fix. They are estimated from GDD state shares; implied current seats come out close to `world.json`.

| Schedule | PM | OPP | CP | NF | FFF | CA | CV | Ind |
|---|---|---|---|---|---|---|---|---|
| population | +3 | +1 | −3 | 0 | −1 | +1 | −1 | 0 |
| GDP | −3 | +1 | +3 | +1 | −1 | +2 | −3 | 0 |

### R3. Signs that change in my dossier (section 5) and in section 3 of the proposal

- **Commencement approval** (`term-constitution-commencement` and `advanceTermRecords`):
  - population: Ibicuí +medium, Mognagna +small, Tekoku −small, Tapira −medium, Ibira −medium.
  - GDP: Ibicuí +medium, Tapira 0, Tekoku 0, Mognagna −medium, Ibira −large (stability −small).
  - status quo confirmed: Tapira and Ibira +small, Ibicuí −small.
  - one vote per state: Tapira and Ibira +small, Ibicuí −medium.
- **CoL drift without a transfer safeguard or equalization.** Population: Tapira and Ibira (not Mognagna). GDP: Mognagna and Ibira.
- **Governor on the phone at 5.1.** Population: Trembolo (Tapira) or Gaciarez (Ibira). GDP: Porper (Mognagna) or Gaciarez. Porper does **not** protest a population schedule.
- **`p3-crisis-impasse` backlash needs two faces.**
  - GDP: Avros with the Mognagna and Ibira PM senators, plus the FFF.
  - Population: Vando Trembolo's Tapira senators, with the Ibira PM and CV senators.
  - The "blocked" bloc becomes Ibicuí's: Lessa, the CA and the CP's urban wing, with the NF only on autonomy. Drop "the Tekoku deputies".
- **Campaign lines.** Ibicuí and Mognagna claim a population schedule; Tapira and Ibira answer for it. Under GDP, Ibicuí claims it and Mognagna and Ibira answer for it.

### R4. Figures that must change

- **Proposal 0.3 does not sum to 100.**
  - GDP as written is 47/19/20/9/4 = 99. Largest remainder gives **Ibicuí 48**, Tekoku 19, Tapira 20, Mognagna 9, Ibira 4.
  - Population as written is 36/25/18/11/11 = 101. Exact shares tie Ibicuí, Tapira and Ibira at .714 for the last two seats.
  - Recommended population schedule: **Ibicuí 35, Mognagna 25, Tekoku 18, Tapira 11, Ibira 11**. It uses the guaranteed minimum of 11 per state that Lessa already mentions in `p1-lessa-visit` ("a minimum number for every state").
- **My dossier §5, `p2-reform-push`.** "Tapira gains by output" is wrong. Mertens should say: "By output, Tapira keeps its twenty and Ibira drops to four. By population, Mognagna gains five and Tapira and Ibira lose nine each." My other figures (36/25/18/11/11 and 48/20/19/9/4) were the unrounded shares; use R4's schedules.
- **Mertens at 4.1** ("Eleven of the PM's twenty-four … will vote against") holds only for GDP. Under population: "Our Mognagna senators gain. Ibira's lose nine seats, and they will say so."
- **`p1-avros-bench` stance 1 line.** Keep, since the 1.2 motion is GDP.
- **Lessa, `p1-lessa-visit` `distribution`.** Flip her preference:
  - She proposes **economic contribution** ("Ibicuí pays for the federation"). Livia raises population as the defensible alternative.
  - Lessa: "I will read a population schedule on its merits. It costs Tapira, and my own party sits there."
  - `supporters`: the CA and Ibicuí business, with the NF lukewarm. Remove "Ibicuí and Tekoku" as the seat coalition.
  - `small-states`: Livia names Ibira and Mognagna as the losers under her text.
- **`bills.json term_lessa`** becomes the GDP schedule. `term_lessa_return` refiles whichever schedule failed. **`term.ts:137`** must write `constitution.representation = 'output'` for the motion, not `'population'`.
- **`term-public-record`, `term-final-address`, `term-epilogue`** test `== 'population'` for Lessa's amendment; they must test the enacted value.

### R5. Smaller points on the merge

- **Hosting the second reading in `term-lessa-return` (5.2).**
  - Widen its `when` to `!flag.pec_passed && (flag.pec_deferred || flag.crisis_impasse || flag.reform_second_vote)`.
  - Extend `recordTermDecision` (`term.ts:123-129`) so a package passed there sets `pec_due`.
  - Keep the refiled-motion branch for `impasse_outcome == 1`.
- **`bench_debts` (section 4) replaces `opp_collected`.** Keep my `opp_trust = upfront` consequence: after `broken`, `whipOptions` hides "A ministry, later" for the OPP. Without it, breaking the promise is still free.
- **The independents** lose their only proposed beat unless `term-record-review` reads `swing_senator.*` (one line) and the news item on `swing_senator.term_pec` is kept.
- **Tekoku chain.** If the grievance is money and autonomy (0.4), `region-tekoku-representation-petition` and `region-tekoku-status` should be gated on a refused retention or authority clause, as well as on `crisis_impasse`. Owner: nationalism-identity.

### R6. Measurements to rerun after implementation

1. `mechanics-pec` enumeration (§4.1, §4.7), with R1's red lines, R2's deltas and the two-bench favours cap.
2. The impasse matrix in `tekoku.test.ts` (`TRACE=1`), target about two thirds firing, with the branch set by the stance.
3. Election under each enacted schedule with the R2 seat deltas and the R3 commencement approvals (`elections.test.ts`, `mechanics-pec` `count.test.ts`). In particular, check whether one vote per state still hands Solano 9 of 45 routes once the Tapira and Ibira approvals move.

## Review round 2 (commit cd6f6fa, 1 December)

Read: `_HANDOFF.md`, the 1 December answers in `AUTHOR-DIRECTION-2026-11-30.md`, and the live scenes of this arc:
- chapter 1: `p1-lessa-visit`;
- chapter 3: `party-ca-terms`;
- chapter 4: `p2-reform-push`, `term-pec-draft`, `term-pec-vote`, `p3-crisis-impasse`;
- chapter 5: `term-constitution-commencement`, `term-lessa-return`;
- chapters 6 to 8: `party-coalition-calendar`, `term-record-review`, `term-nomination`, `term-forum`.

The engine files read were `politics.ts`, `election.ts`, `term.ts` and `chapter-six.ts`; the bill data was `bills.json` (`term_pec`, `term_lessa`).

### Q1. The chain for each bench

| Bench | First appearance | Asks | Paid or refused | Chapters 6–8 | Gap |
|---|---|---|---|---|---|
| PM | panorama 1.1, Avros 1.3 | district money, bench round 4.1 | debts 6.2 | the nomination, the Movement's candidate on a Capital Party run | No Senate consequence after Lara files for the Capital Party (Q6) |
| OPP | panorama, port 2.1 | port, ministry later, the seat red line | debts 6.2 (`bench_debts`), ministry closed when broken | record review line | Mertens's place on a Capital Party ticket (Q6) |
| CP | panorama, dinner 3.2, bench round 4.1 | GDP, retention; Vando against population | chairs 5.3, register 6.1, impasse 8 | the ticket with Lucas, the forum | `impasse_outcome = 8` has no reader (the note says `party-capital-chairs`; not built) |
| NF | Solano 3.2, Daur 3.3 | "not behind Mognagna" | `party-nf-terms` 6.3 | record review line, rally meter | complete |
| FFF | centre 4.2, donations 5.3 | authority, kitchens | Baal 6.2 | Muul call 7.1, endorsement 8.2 | complete |
| CA | `party-ca-terms` 3.3 | merit clause or education | second reading, debts 6.2 | Telves call 7.1 | complete. `ca_terms = education` is never checked against the Education tier |
| CV | panorama, `p2-celia` | equalization, the GDP red line | Marco 6.3 (`cv_price`) | Keln call 7.1, the nomination | complete |
| Independents | panorama line | the swing post | none | one Mertens line at 7.1 | `swing_senator.*` still unread; acceptable as a minor bench |

Lessa's chain is: 1.2 → 4.1 → impasse → 5.1 commencement (clerk) → 5.2 second reading → epilogue. **Missing link:** a package passed at the second reading commences at 5.3, after `term-constitution-commencement` (5.1) has already played. No person acknowledges the new rule until the clerk's line on election night.

### Q2. Does each decision come back?

- **Yes:** seat schedule, finance, authority, merit, count, impasse outcomes 5 and 7, the ministry promise, `ca_terms` (second reading, 7.1), `cv_price`, `coalition_offer.*`.
- **No reader:**
  - `lessa_unanswered`: my campaign line was not built.
  - `lucas_tempered`: the scene note promises the forum and the epilogue; neither reads it.
  - `running_mate`.
  - `opp_ministry_honoured`.
  - `impasse_outcome = 8`.
  - `reform_stance_public`, `decentralisation_seed`, `swing_senator.*`.
- **Compass:** the drafting table marks STRUCT in a sensible direction (devolution and Senate checks −, line-item veto and immunity +), WELF for equalization and GDP. Lessa's motion and the nomination carry no mark. Choosing the Capital Party ticket should move ECON toward the market; today it moves nothing. One mark on "File the Capital Party papers" would make the axis tell the story the delegates tell.

### Q3. Wrong or against canon

1. **A personal appeal is billed as a debt.** `politics.ts:351-356` writes `bench_debt.<party> = 'appeal'` and `bench_debt.any` for every deal on the budget or the package, including the 1 PT appeal and the independents' swing post. A president who only asked in person is presented at 6.2 with "your own bench, which never asks, has asked". Breaking that list costs the OPP −4 if the OPP was only appealed to. That contradicts canon §49 (betrayal requires a promise). **Fix:** do not record `appeal` (weight 0).
2. **On a Capital Party run, the PM can still shield her.** The removal hearing (`term-hearing-finding.md:24`) and the coup supports (`term-civilian-authority.md:33`) count `opinion.pm >= 3` as a blocking minority. Filing for the Capital Party moves no PM opinion, so the Movement that runs Avros against her still shields her.
3. **Stale prose:** `p3-crisis-impasse` still says "Congress", "In October", "your deputies" (opening and blocked branch).
4. **The 6.2 list is all or nothing at a flat 8 FC,** whatever is owed. Acceptable for a skeleton. The balance pass should price it by the heaviest debt (`DEBT_WEIGHT`).

### Q4. First three changes (tie-ins, no new systems)

1. **`term-nomination.md`, "File the Capital Party papers" and `ticket`:**
   - Add `[pm opinion -3]` `[-1 ECON]` to the filing. This one edit makes the Movement's bench an opposition bench for the rest of chapter 8: it no longer counts as a blocking minority at the hearing or among the coup supports, through rules that already exist.
   - In `ticket`, after Lucas signs, add one Mertens line: "I am Vice President until the oath in January, and I will do the job until then. After that Odel will find a ticket that needs him." Key it on `bench_debts`: honoured, the OPP sits the campaign out; broken, "Odel's people will carry Avros's posters."
   - Read `running_mate` in the epilogue's handover line ("Vice President-elect Belzens").
2. **`term-lessa-return.md` outcome:** when `vote.term_pec == 'passed'` here, add one Livia line naming what commences next turn and how the count changes. This closes the 5.2 → 5.3 gap without moving the commencement scene. Also read `lucas_tempered` in `term-forum`, in the green-room line: Lucas does not raise the count charge if he tempered his bench.
3. **`party-coalition-calendar.md` `departure`** (Dara):
   - Tie his reason to the seat schedule. Under `constitution.representation == 'output'`: "Mognagna's party has one of its nine seats for me." Under population: "one of Mognagna's five new seats". Under the current schedule, today's line.
   - The departure then reads as a consequence, not a filler.
   - In `politics.ts`, appeals no longer create debts (Q3.1). A government that truly owes nothing then meets this face, which is the intended quiet-government beat.

### Q5. The Capital Party ticket, with the fewest lines

- **Mertens:** one line, as in Q4.1. He stays Vice President to the end of the term (no mechanism needed). The OPP's position follows `bench_debts`; no new flag.
- **The Movement's bench in chapter 8:** `pm opinion -3` at filing. There are no ordinary votes in chapter 8, so the bench's behaviour lives only in the hearing and coup checks. Optional: one Avros or bench-clerk line in `term-forum` saying the bench "will sit with the opposition until December".
- **Withdrawal after filing for the Capital Party** (`term-campaign` `withdrawn`): the engine already returns the field to Lucas against Solano (`thirdCandidate`). Add one clerk line: "The Movement has withdrawn its filing; its conference endorses nobody." There are three candidate slots, so Lucas and Avros cannot both stand.

### Q6. Bench debts and Dara

- The 6.2 collection reads right for a government that made promises: Odel's dated "later", Trembolo's line, Telves's posts.
- It reads wrong for a government that only appealed in person (Q3.1).
- Dara's near-mandatory departure is acceptable once appeals stop counting, and once his reason is tied to the seat schedule or the cut Health budget (Q4.3). "Keep him" stays valid.

### Q7. Verdict

Satisfied with the listed fixes. The seat arithmetic, red lines, second reading and count now tell one consistent story.


## The benches in person (3 December, after the author's note on rooms and agreeability)

Built: `party-benches-rooms` "The Benches in Person", 4.1, hosted by the bench round (`follows: p2-reform-push`, no stop of its own) and played before the drafting table. Mertens conducts. Seven optional rooms, leader and bench leader in each: Odel and Mantel Harvan; Lucas Belzens and Vando Trembolo; Edvar Solano and Henrick Daur (Daur alone after a refusal at 3.2); Pastors Baal and Muul; Roan Telves and Maria Curite; Ziara Keln and Amber Babau; Pelan Avros for the Movement while he leads the bench. Mantel, Babau and Curite speak for the first time. This replaces the planned `party-benches-late` for the "meet everyone" purpose; the stock-take of 7.1 stays in `term-record-review`.

| Bench | Will not sign | Would sign it anyway with (at the opinion it starts with) | Asks outside the text |
|---|---|---|---|
| Order and Progress | any seat change; the presidential count | one promise and senators' immunity in the text (no veto on separable lines, no selection rule); or, with no promise, every clause it likes | a ministry in the next cabinet; or the works list in its order |
| Capital Party | one vote per state | one promise, retention and one more of its clauses | the federal road to Tapira's farm districts |
| National Front | seats by population | both requests (it starts hostile), retention and state services | the border road in Tekoku; a public statement that no state ranks behind another |
| Civic Alliance | immunity for senators and President together | one promise, the selection rule, temporary orders ended and the veto on separable lines | the audit office posts by competition |
| Communist Vanguard | seats by GDP | one promise, equalization and temporary orders ended; or both requests and equalization | a housing line in Social Programmes; a seat for Babau on the wage council |
| Faith and Family | nothing | (no red line) | the family centres as a line in Social Programmes |
| Popular Movement | nothing | (no red line) | its districts first on the works list |

Collisions (one of each pair): the road (Front / Capital Party), the Social Programmes line (Vanguard housing / family centres), the works list (OPP / Movement), how offices are filled (OPP ministry / Alliance audit posts). Mertens carries three promises at most. Each promise costs something on the day (influence, money or time) and goes on the list of 6.2.

How a promise counts: it raises that party's opinion of Lara for good (six points; four for a second promise to the same bench; three to a bench already owed from the budget). The vote reads the opinion, not the promise. Kept at 6.2, the road is infrastructure in that state, the line is living conditions, the council seat is the unions' opinion. Broken, the party's opinion falls for good by eight, its home state's approval rests lower, and every later favour from that bench costs more. Mertens names each at the record review (7.1); a resident names the road at the Tekoku and Tapira stops (8.2).

Changed in existing scenes: `p2-reform-push` (Mertens and Livia no longer say "never" of a red line), `term-pec-draft` (the red-line lines play only for a bench she did not receive), `term-pec-vote` (Livia on promises), `party-coalition-calendar`, `term-record-review`, `term-campaign-tekoku`, `term-campaign-tapira` (conditional lines). `term-record-review` was not shortened: its read-out is the stock-take of 7.1, a different subject from the positions of 4.1, and it gained one line per promise kept or broken.

Not built: a room for the Movement after Avros falls (the bench has no named leader then); a reply from Lara in each room that moves nothing (left for the prose pass); the independents (no leader).

## How it feels now (3 December)

Senator Lessa brings the representation question in the first month, asking for Senate seats by wealth. It returns in the second year in the Vice President's office. First Mertens and Livia report; then, if Lara wants, the parties come in one at a time, leader and bench leader together, and each says what it wants in the text, the one clause it refuses, what would make it vote that clause anyway, and something it wants for itself. She can promise three things at most, and several parties want the same road or the same budget line. A promise makes that party think better of her, and that is what moves its vote; a party that already likes her needs less. Promises come due before the final budget. Kept, the road gets built. Broken, the party stays cold. Still weak: the rooms are skeletons, Lara mostly listens in them, and her own bench has no room once Avros is gone.

### After the vote and the crises were moved into the simulation (4 December)

The benches now count at the vote by what they think of her, weighted by their seats. A post given to the OPP, a list paid as promised or an offer accepted leave a party's opinion higher for good, and that is what it brings to the ballot; a broken list leaves it lower, and a party that thinks ill of her brings nothing. On another party's ticket that party campaigns for her as hard as it thinks well of her: the Capital Party embraces a candidate who earned its platform, and that is now the whole difference between the earned ticket and the unearned one.
