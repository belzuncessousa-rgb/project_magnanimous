# Arc audit: the Great Projects

Branch audited: `story/first-term-backbones` at `5e92148`. Read-only audit. No game content, code or git state was changed.

## 1. Verdict

The arc is complete for one route only: a round-1 railway or a round-1 sanitation project. Those two routes have every beat from appraisal to selection, site, contractor, award, incident, opening, access follow-up, campaign claim and epilogue. Everything else is thin:

- **The round-1 mine is broken.** `term-award-1-1` opens only if the player chose the middle option at the Tauá site (`taua_parallel_review`). The consultation stance and the forceful stance both lose the award with no scene and no "held" record.
- **The round-two projects are one-line options.** The hub, the water system and the river network each have a selection option and a three-option award page, and nothing else: no appraisal, site, contractor, incident or epilogue line of their own.
- **The engine has two project slots.** One project per round, so the author's "up to four with sacrifice" cannot happen.
- **None of the four approved combinations exists**, either in code or in scenes. The generic export path that would carry 1+4 and the river network has no writer in content.

Ignoring the arc works: leaving the capital uncommitted twice gives a playable term, with a Planning line in the epilogue and a heavier Ibicuí strike meter. But choosing nothing in round 2 skips the handover scene entirely.

## 2. The arc today

Calendar slots are taken from `content/chapters.json`. "Engine" means `src/game/term.ts` unless noted.

| Slot | Scene | What happens | Flags and effects written | Read by |
|---|---|---|---|---|
| 1.3 | `p1-planning-briefing` | Marne's model hall presents 1, 4 and 6 (Tauá deposit, brass railway, Luz's dusty sanitation model three streets above Celia's house). No choice. | `planning_seen`, `seen_planning_briefing` (dead), marne loyalty | `planning_seen` is read by the hub inside the scene |
| 1.3 | `p1-tamarin` | Celia's savings, Marco and the strike. | `promised_mother_street`, `mother_street_guaranteed`, `celia_savings` | `p2-site-tamarin` family beat; `term-late-family` |
| 1.3 | `p1-great-project` | First selection: 1, 4, 6 or none. | `great_project` = 1/4/6/0 | Almost everything below; news `c1t3-*-gp*`; `bills.json` (cp −0.2 if 4); strike meter (`!(great_project==6)` +2) |
| 2.3 | `term-mandate-planning` | "Staff the Great Project office". | `mandate.great_project_works`, which becomes `initiative.great_project_works` and writes `project_progress`/`project_started` every turn | **Nothing reads them.** The choice has no consequence. |
| 3.1 | `p2-contractor` | National firm, foreign partner or tender. For 6 it is Corvel: renegotiate, pay or cancel. | `contractor` 1/2/3 (sets pace: 1 = one turn faster, 3 = one turn slower); `corruption`; relations; `clean_extraction` (dead), `zharan_in_ibira` (election submission +2), `corvel_lawsuit` (dead) | `recordTermDecision` pace; `institution-accountant` (contractor 1 + corruption ≥ 2); `p2-site-tamarin` |
| 3.1 | `p2-site-taua` / `p2-site-rail` / `p2-site-tamarin` | Site and consent. Tauá: consult / parallel / force. Rail: engineers / governor / hearings. Tamarin: audit / accelerate / oversight visits, plus the upper-lane estimate. | `taua_parallel_review`; `taua_forced` (dead); consult writes nothing (`taua_consulted` is named in the ⚙️ note, no writer). `rail_route` 1/2/3. `site_audit` (dead), `site_acceleration_requested` (dead), `site_visits` (strike −1), `tamarin_first_phase_estimate` | award scenes 1-1 / 1-4 / 1-6 |
| 3.2 (pool) | `diplomacy-financing-request` / `-return` | Pryce or Sadrah terms for the round-1 project. | `pryce_financing_project`, `zharan_financing_project`, `project_financing_followup` | `term-award-1-4` loan option; `term-project-second`; `term-award-2-4` |
| 3.3 | `term-award-1-1/4/6` | Signature page: sign (61 / 65 / 34 FC, or 44 with the Zharani rail loan), return or reserve. | `project1_awarded`, `project1_held`, `taua_award_scope`, `rail_award_alignment`, `sanitation_first_service`, `rail_equipment_loan_signed` (+12 debt, submission +2); engine sets `project1_due` = award + 3 ± contractor | engine opening; campaign, family and access scenes |
| 4.1 | `p3-project-incident` | Mine: Red Tree burns machines. Rail: crane kills two. Sewer: trench collapses near Celia. | `project_delayed` (+2 turns, round 1 only), `road_protected` (readable i8), `cartel_toll` / `trench_hushed` / `seen_project_incident` (dead), `corruption`, cartel effects | engine; readables |
| 4.3 | `institution-accountant` | Bribery evidence when contractor = 1 and corruption ≥ 2. | `accountant_review` | corruption arc |
| any (free action) | `project_oversight` | 1 PT inspection. | `project<round>_inspection` | yellow folder label only |
| ≥4.3 | engine opening | `project1_operating` = id: infrastructure +3 and approval +2 in the host state, `PROJECT_PAYOFFS`, growth, upkeep. Planning "cut" pauses the works; "high" opens one turn early. | `legacy.project<id>` (**dead**), `luz_works_resumed` (**dead**), `project_paused` | growth, exports, campaign |
| 4.3 | `p3-year-end`, `term-delivery` | Amanda's year-end line; Marne's opening notice. | `project1_public`, `project1_access_review` | `term-project-access-reply` (≥5), epilogue line 335 |
| 5.1 | `term-midterm-allocation` | Spend the balance or keep it for the second award. | `midterm_budget_reserved` (**dead**) | none |
| 5.1 | `term-regional-water` | Temporary water convoy in Mognagna (relief, not the project). | `regional_water` | Mognagna arc |
| 5.3 | `term-project-second` | Second selection: any project not awarded in round 1. The hub needs `initiative.higher_ed` and `strawberry_research`. | `great_project2` | award 2-x, `region-taua-second-scope`, `region-ibira-landing` |
| 5.3–6.1 (pool) | `region-taua-second-scope` | Round-2 mine: the yard only, or hold for the third landing. | `taua_second_scope`; engine sets `unreviewed` + held after 6.1 | `term-award-2-1`, `term-delivery-late` |
| 6.1 | `region-ibira-landing` | Omitted landing on the concession map (mine or river). | `ibira_landing` | `term-award-2-5` (hides "sign" if suspended or revision); `region-ibira-visitors` |
| 6.1 | `term-award-2-1..6` | Round-2 signature (65 / 50 / 43 / 68 (47 with loan) / 40 / 36 FC). Engine `project2_due` = award + 1 ± contractor (uses the **round-1** contractor). | `project2_awarded`, `project2_held` | engine; campaign; `term-delivery-late` |
| 6.2–7.1 | engine opening | round 2 opens | `project2_operating` | as above |
| (pool) | `term-export-order` / `term-export-dispatch` / `term-export-port-clearance` | Railway freight: Zharani reserved slots or the Arenzan shared schedule; cooperatives; port strike. | `rail_export_*` | `exports.ts`, `election.ts` submission, epilogue lines 55–61 |
| 7.1 | `region-mognagna-route-notice` | Mentions water operating hours, if 3 is open. | `mognagna_route_notice` | Mognagna arc |
| 7.2 | `region-ibira-visitors` | Tourism route, only if the river is open and the landing was excluded. | `ibira_tourism` | none found |
| 7.3 | `region-tapira-monitoring` | Downstream water readings when the mine is open. | `tapira_water_notice` | none found |
| 7.3 | `term-delivery-late` | Handover of the round-2 project: payments, operations or appraisal. **Only if `great_project2` is non-zero.** | `project_handover` → `legacy.handover` | epilogue lines 37–41 |
| 8.2 | `term-campaign-<state>` | "Talk about the work people can already use", one per host state (Ibira covers 1 and 5). Sanitation and rail have extra resident lines. | `campaign.<state>` +5 | election |
| 8.2–8.3 | `term-final-address`, `term-last-interview`, `term-epilogue` | Generic "what has opened" option; two generic Planning lines; handover lines; rail export lines. | `address_projects`, `interview_record` | none |
| UI | `src/ui/project-files.ts` | Yellow folder: name plus one status per round (Priority selected / Estimate held / Work order issued / First phase in service), plus "Site inspection filed". | — | — |

## 3. Canon and author constraints that apply

- `docs/DECISIONS.md` › *Great projects (topic 3 — closed)*:
  - Projects never fail. Follow-ups add or save cost in any resource and can involve corruption.
  - Combos kept: 1+2, 1+4, 3+4, 6+security.
  - Side effects come through the index system. Mining output needs Ibira stability. Avoid multiplying event chains.
  - Chapter 1 offers 1, 4 and 6; the hub is gated; project 6 is Luz's overpriced work.
- `docs/DECISIONS.md` › *Cabinet (topic 5)* last bullets: the final list of six; the hydro dam and Katanaí port go to term 2; the 5-vs-3 anti-combo is dropped.
- `docs/gdd/03-world/3.1-kunasai-regions-and-history/national-arcs.md`: one project per round comfortably, up to four with sacrifice.
- `docs/story/NARRATIVE-CANON.md` › *53 — … Great Project rounds*:
  - Two rounds.
  - "Two normally affordable projects, potentially more with sacrifices."
  - Indices affect actual benefits; synergies stay, bespoke chains stay minimal.
- `docs/story/NARRATIVE-CANON.md` › *Great Project oversight*: the yellow folder shows phase, approved scope, contractor, financing, remaining instalments and next verified milestone. The same records serve oversight, funding and handover. Authorization and delivery are kept distinct.
- `docs/gdd/05-mechanics-reference/ministries-and-cabinet/planning-and-development.md`:
  - The Fluvial Network is "highest-cost, highest cross-regional integration".
  - Water is "self-contained, purely costly"; it raises the Mognagna living-conditions (CoL) ceiling.
  - Rail benefits are "diffuse, slow-credit". Unbuilt term-1 projects carry over to term 2.
- `docs/gdd/03-world/3.1-kunasai-regions-and-history/ibira.md` › Infrastructure: the river links Ibira, Tapira, Ibicuí and Tekoku and is "the most expensive project". Rare minerals depend on education or foreign concessions; the low-impact method needs the education path.
- `.../mognagna.md`: desalination and cisterns lift the CoL ceiling; the coronéis are the local power.
- `.../tekoku.md`: tech plus higher education plus rare earths is a combo; Strawberry competes with foreign tech.
- `docs/story/STYLE-GUIDE.md` (line 38): no minister recommends a project in the first cabinet meeting. Marne's "engineers like railways" line is a light preference, which is allowed.
- Author rules in the brief: no numbers in player-facing text (money costs are allowed); locked options are hidden; refusal, failure and deferral each need a way forward; quiet governments must still feel full; prefer reusing scenes.

## 4. Gaps and defects, ranked

1. **The round-1 mine cannot be awarded under two of three site stances.** `term-award-1-1` requires `flag.taua_parallel_review`.
   - Consultation (option 1) writes no flag at all; `taua_consulted` has no writer.
   - Force writes `taua_forced`, which nothing reads.
   - Result: no signature page, no `project1_held`, the folder stays at "Priority selected" until 5.3, there is no incident, and the "held" line in `term-project-second` never fires.
   - The respectful and the hard-line stance are both silently punished the same way.
2. **There are at most two projects.** The engine (`term.ts`, `growth.ts`, `exports.ts`, `project-files.ts`, upkeep) loops over `[1, 2]`, and each selection scene writes one value. Three and four projects are impossible, against `national-arcs.md` and canon §53.
3. **No approved combination exists.**
   - 1+2: no code and no scene.
   - 1+4: `exports.ts` gives Ibira capacity from 1 and 5, but only when `flags.export_agreement` is set, and no content writes `export_agreement`, `export_order` or `export_terms`. The mine and the river never export in play; only the railway does, through `rail_export_order`.
   - 3+4 (Zharan trade): nothing.
   - 6+security: only the strike meter, and there is no security initiative in `ministries.json` to pair with.
   - "Mining output needs Ibira stability" is not modelled: mine growth is a flat `local: 0.9`.
4. **The round-two projects are thin** (cell detail in the matrix below).
   - Hub: no appraisal; no site or consent (Kaval, Strawberry and the universities never appear); no contractor; no incident; no regional scene; its "Pryce terms" option in `diplomacy-financing-request` is unreachable because round 1 cannot be 2.
   - Water: no appraisal beyond the drought relief; no site, coronéis or consent; no contractor; no incident. It is only named in the route notice and the campaign.
   - River: no appraisal at all (never presented before the 5.3 list); no contractor or incident; its only regional scene (`region-ibira-visitors`) needs the landing excluded.
   - Carried-over 4 and 6 in round 2 get no contractor and no incident. 6 keeps the Corvel problem unresolved and `contractor` undefined.
   - Every round-2 award page is one line.
5. **Round-2 pace and contractor bugs.**
   - Round 2 opens one turn after the award (6.1 → 6.2), so there is no "work in progress" phase for a follow-up event.
   - Its pace uses the **round-1** `contractor` flag, so a round-1 Corvel choice speeds up a Mognagna water plant.
   - For the mine, contractor 3 (Zharani) reads "They'll build the road fast" but the engine makes it one turn **slower**. Contractor 2 (Halvard) reads "slower to negotiate" but is neutral.
6. **The river network's price contradicts canon.** The river is canon's most expensive project (`ibira.md`, `planning-and-development.md`) but costs 40 FC, the second cheapest after sanitation. With growth `local 0.6`, plus CoL and infrastructure payoffs, plus one optional consent scene, it is the obvious round-2 pick for anyone not chasing a Celia or Tekoku payoff.
7. **A choice of priority alone moves a crisis meter.** The strike meter term `!(flag.great_project == 6)` (weight 2) rewards choosing sanitation in round 1 even if it is held, and never credits sanitation chosen or opened in round 2. Only `project1_awarded == 6` (−1) checks the award. A round-1 sanitation priority is the near-dominant round-1 pick: cheapest (34), strike relief, Celia payoff.
8. **Choices with no consequence (dead flags).**
   - `mandate.great_project_works` / `initiative.great_project_works` / `project_progress` / `project_started`: the "Staff the Great Project office" choice at 2.3 and 6.2 does nothing.
   - `midterm_budget_reserved`, `site_audit`, `site_acceleration_requested`, `clean_extraction`, `corvel_lawsuit`, `cartel_toll`, `trench_hushed`, `taua_forced`, `luz_works_resumed`, `legacy.project<id>`, `seen_contractor`, `seen_project_incident`, `seen_planning_briefing`, `project<n>_accelerated`.
   - `ibira_tourism` and `tapira_water_notice` have no reader found.
   - A read with no writer: `taua_consulted` (named in the ⚙️ note only).
9. **The handover and epilogue are generic.**
   - `term-delivery-late` only fires when `great_project2` is non-zero. A round-1 project that is still unopened, or a player who chose nothing in round 2, gets no handover beat.
   - The epilogue and final address do not say *which* project opened or what it changed for people; only the railway export has its own lines.
   - `legacy.project<id>` is written for term 2 but never read.
10. **The yellow folder lacks canon fields.** It has no contractor, financing, instalments or next milestone, and it shows `great_project` for round 1 even after a hold.
11. **Minor.**
    - The `none` branches in `p2-contractor` and `p3-project-incident` are unreachable.
    - `p3-project-incident` at 4.1 can fire in the same turn the round-1 project opens (contractor 1 plus Planning high: due 4.1), so an "accident on the works" lands on an opened phase.

### Beat matrix (round-1 route for 1, 4 and 6; round-2 route for all)

P = present, T = thin, M = missing, D = defective.

| # | Appraisal | Selection | Site and consent | Contractor and financing | Award | Incident or progress | First usable phase | Regional consequence | Combination | Campaign claim | Epilogue or handover |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 Mine | P (`p1-planning-briefing`) | P (1.3, 5.3) | P r1 (`p2-site-taua`), P r2 (`region-taua-second-scope`, `region-ibira-landing`) | P r1 (pace text contradicts engine); M r2 | **D** r1 (only one stance reaches it); T r2 (one line) | P r1 (Red Tree arson); M r2 | P (engine) | P (Ibira stability; Tapira downstream water) | M (1+2, 1+4; stability gate absent) | P (Ibira, yard/landing line) | T (generic) |
| 2 Hub | M | P (gated) | M | M | T | M | P (engine) | T (education index only) | M (1+2) | P (Tekoku) | T (generic) |
| 3 Water | T (drought relief only, not the project) | P | M (coronéis absent) | M | T | M | P (engine) | T (one line in the route notice) | M (3+4) | P (Mognagna) | T (generic) |
| 4 Rail | P | P | P r1 (`p2-site-rail`); r2 reuses `rail_route` if set | P r1 (contractor and Zharani loan) | P | P r1 (crane); M r2 | P + access reply | P (Tapira; export chain; cooperatives; port strike) | M (1+4, 3+4) | P (alignment variants) | P (export lines) |
| 5 River | M | P | T (`region-ibira-landing` shared with the mine) | M | T | M | P (engine) | T (tourism, only on the excluded branch) | M (1+4 via river exports dead) | P (Ibira, shared) | T (generic) |
| 6 Sanitation | P (Luz model, Celia's street) | P | P r1 (`p2-site-tamarin`) | P r1 (Corvel); M r2 | P | P r1 (trench); M r2 | P + access reply | P (Ibicuí CoL, strike meter, Celia) | M (6+security) | P (lower blocks / upper lane) | P (`term-late-family`) |

**Count playability.**

| Number of projects | Playable today? | How |
|---|---|---|
| 0 | Yes | "Leave uncommitted" twice; strike +2; no round-2 handover beat |
| 1 | Yes | Either round |
| 2 | Yes | One per round; money binds in round 1 only (`WRITING-EXCHANGE` money-binds table) |
| 3 | No | Two engine slots |
| 4 | No | Two engine slots |

**Feel and dominance.**

- Projects 1, 4 and 6 feel different: the forest and consent; landowners and freight; the family and the tainted contract.
- Projects 2, 3 and 5 differ only in numbers the player never sees.
- Round 1: sanitation is near-dominant (cheapest, strike relief, mother's street) and the mine is self-sabotaging (defect 1).
- Round 2: the river is dominant (cheapest per growth, and it is canon's priciest project).

## 5. Proposed skeleton

Seven entries: four CHANGE, three NEW scenes, and one engine change. All new scenes are shared scenes with per-project branches, so there are no new chains.

### A. CHANGE `term-award-1-1` (3.3), with the writer in `p2-site-taua`

- **Fix.** `when: "flag.great_project == 1 && !flag.project1_held"`, with three `[if]` openings by stance.
- **Upstream.** `p2-site-taua` option 1 writes `taua_consulted = true`.
- **Opening by stance.**
  - Parallel: as today.
  - Consulted: Tuyú's councils have met; two communities signed for the survey and road only. A smaller first scope (survey road and landing).
  - Forced: the title office cleared the yard over two councils' objections.
- **Choices.**
  - Consulted: "Sign the survey road and landing" (cost ≈ 40 FC; `taua_award_scope = road`; slower: due + 1). The full yard follows only through the round-2 scope scene, so the consent work carries forward.
  - Forced: "Sign the full yard" (61 FC; `taua_award_scope = full`; `taua_forced` read here). Later effects: Ibira approval down (medium); the indigenous-conflict pressure flag `ibira_consent_breach = true` (religion, nationalism or the indigenous chain reads it); a higher chance of the Red Tree variant in the incident.
  - Return / reserve: as today.
- **Tone.** Paperwork that carries what was promised under the shelter.
- **If skipped.** As today: held, and it reappears at 5.3.

### B. CHANGE `term-project-second` (5.3) into a model-room hub, with an optional second priority

- **Cast.** Marne and Fontes; Kaval enters for the hub.
- **Structure.** Mirror `p1-planning-briefing`: one short beat per eligible project, so the river, water and hub are finally pitched.
  - River: Ibira to Tekoku boats; slow; touches four states; the cartels' river.
  - Water: cisterns and a coastal desalination plant; who holds the keys (coronéis); relief trucks continue.
  - Hub: Strawberry placements; Veldra and Moreya poaching graduates; the university senate.
- **Choices.** Pick a priority (`great_project2`). Then "Add a second priority for the autumn" (Fontes names the cost: the second award comes out of the same balance, and the next allocation cannot use it) → `great_project4` (any remaining eligible id), or "One is enough".
- **Mirror at 1.3.** `p1-great-project` gets the same optional "Prepare a second order" → `great_project3`, offering the remaining two of 1, 4 and 6.
- **Who can afford it.** Affordable at 3.3 only with the Zharani rail loan plus sanitation (78 FC) and a low-spend budget; this is the sacrifice route. A frugal player reaches three in round 2.
- **Tone.** The same hall a year later; fewer bare models.
- **If skipped.** Required scene, so it cannot be skipped. "Leave uncommitted" → `great_project2 = 0`.

### C. NEW `term-project-site-second` (6.1, `order` before the awards)

- **When.** `flag.great_project2 || flag.great_project4`. One branch per selected id that had no round-1 site visit:
  - Mine: route to `region-taua-second-scope` (keep that scene; this scene only points to it).
  - River: route to `region-ibira-landing` (widen its `when` to include `great_project4 == 5`).
- **Location and cast.** Varies by branch.
  - **2 Hub** (Tekoku, Atiaiaba campus; Kaval, a Strawberry director, the rector). Who runs it: Strawberry-led labs (`hub_partner = strawberry`: faster, Strawberry tied to the state) / public university with placements (`= university`) / Veldmoor science partnership (`= veldmoor`: foreign credibility, Federation/Strawberry friction).
  - **3 Water** (Mognagna coast and sertão; a district engineer, a coronel's agent, a well-keepers' association). Who holds the cistern keys: municipal (`water_keys = municipal`: slower, clean) / state utility (`= state`) / the coronéis' estates (`= estates`: fast, Mognagna approval up short-term, corruption +1, the coronéis are entrenched for the Mognagna arc).
  - **4 Rail / 6 Sanitation** first chosen in round 2: a short version of the round-1 choice (alignment or Corvel), writing `rail_route` or `contractor_r2`.
- **Writes.** `contractor_r2` per branch (fast / neutral / slow), read by the engine pace (see G).
- **Tone.** Local power in the room; consent is negotiated, not decreed.
- **If skipped.** Unscheduled-safe: the award page shows the default scope, and `contractor_r2` is unset (neutral pace).

### D. NEW `term-project-works-second` (6.3, when a round-2 award is signed and not yet operating)

- **Requires.** The round-2 base pace raised from 1 to 2 turns (see G).
- **Format.** One incident per id, three choices each in the `p3-project-incident` pattern: pay to fix (FC), stop and investigate (delay, union/oversight goodwill), quiet deal (corruption +1, `voice`).
- **Variants.**
  - **2:** Federation export controls hold lab equipment at Katanaí customs. Pay a Federation-approved supplier (submission +1) / wait (delay) / buy through Tarev (corruption, cartel exposure).
  - **3:** A coronel's crew diverts the pipeline route past his land. Reroute at cost / accept (estates) / prosecute (Salgado; delay; Mognagna approval down short-term).
  - **5:** Dredging blocks a Blue Piranhas landing and they demand a toll. Police (cost, cartel suspicion up) / pause / the contractor pays (corruption, `cartel_toll`).
  - **1, 4, 6:** Reuse the round-1 incident beats as short variants.
- **Later consumers.** `project_delayed_r2`, `corruption`, cartel opinion and capacity, `submission()`.
- **Tone.** Works are messy; nothing collapses.
- **If skipped** (not shown or award held): the works run on schedule.

### E. NEW `term-project-combo` (unscheduled pool, chapter ≥ 6, once per pair)

- **When.** Two operating projects form an approved pair, or 6 is operating with a security flag from the cartel arc.
- **1+2 (Kaval and the Strawberry director).** Ore from Tauá to a Strawberry chip line.
  - "National line, state buyer first" (`combo_12 = national`): Tekoku and Ibira output up (small); Federation relation down.
  - "Open the ore to Federation buyers too" (`= open`): more money now; Strawberry weaker later (feeds the Strawberry subplot).
- **1+4 (Marne and Aroun).** An ore wagon on the rail yard: "Add an ore departure" writes `export_agreement = standard` (activates the dormant `exports.ts` path for Ibira) or `= concession` via Zharan; or decline.
- **3+4 (Sadrah).** Water-secured Mognagna produce on the rail for a Zharani buyer: `zharan_trade = mognagna` (Mognagna output up medium, submission +1) / decline.
- **6+security (Salgado and Marco).** Lit streets and a police post where the pipe now runs; Red Tree recruiters leave the hill.
  - "Keep the post with the neighbourhood association" (`periphery_security = community`: strike meter down, cartel recruitment pressure in Ibicuí down).
  - "Hand it to the federal police" (faster, `path_harden`).
- **Tone.** The first time two separate decisions talk to each other.
- **If skipped.** The engine still applies a small passive combo bonus (see section 6), so the scene adds a choice, not the existence of the payoff.

### F. CHANGE `term-delivery-late` (7.3), `term-epilogue` and `term-final-address`

- **`term-delivery-late`.** New `when`: any slot selected (`great_project || great_project2 || great_project3 || great_project4`). One line per slot that is awarded but not operating, or held, and the existing three handover choices per file. A round-1 project that is still unopened gets its handover; a player with no round-2 priority hears Marne file "no second appraisal".
- **`term-epilogue`.** Add one line per operating id, saying what people use (yard loading days / connection cards / collection hours / boat timetable / first intake / ore departures). Add one line per combo flag. Read `legacy.project<id>` there, or drop the flag.
- **`term-final-address`.** "Tell them what has opened" gets per-id variant lines.
- **If skipped.** Not applicable; these are required or scheduled already.

### G. Engine changes (no new scene)

- Generalise the slot loops `[1, 2]` → `[1, 2, 3, 4]`:
  - Slots 3 and 4 are the extra picks; they are awarded in the 3.3 and 6.1 windows.
  - Award scenes write `award_signed = <id>`, and `recordTermDecision` maps it to the slot holding that id.
  - Files: `term.ts` (`recordTermDecision`, `advanceTermRecords`, `PROJECT_UPKEEP` loop), `growth.ts:90,116`, `exports.ts:31`, `project-files.ts`.
- Round-2 `base` 1 → 2.
- Pace reads `contractor_r2` for round 2.
- Mine contractor pace: Zharani = −1 (fast), Halvard = +1 (slow), national = −1. Fixes defect 5.
- `initiative.great_project_works`: make it meaningful. Without it, an awarded project's due date slips one turn ("nobody to prepare the orders"); with it, one oversight free action per chapter is free. Otherwise drop the option.
- Yellow folder: add contractor, financing (loan or none), next milestone (inspection or opening due as a season, never a number) and the combo line.

## 6. Balance notes

**Prices (`[cost:]` tokens).** Reorder to canon: River 72, Rail 68, Mine 65, Hub 50, Water 48, Sanitation 36 (round 2). The river becomes the "sacrifice" project, no longer a bargain. Round 1 is unchanged.

**Upkeep (`PROJECT_UPKEEP`).** Water 1 → 2 ("purely costly"); River 1 → 2. Others as now.

**Growth (`growth.ts GROWTH_TUNING.projects`).**
- Keep the vision split.
- Mine local becomes `0.9 × clamp((stability@ibira − 40) / 30, 0.2, 1)`. This implements "mining output needs Ibira stability" and hands the cartel arc a real lever.
- River spillover 0.2 → 0.25 across Tapira, Ibicuí and Tekoku (canon: benefits all regions); local 0.6 → 0.4.

**Combos (passive, while both operate).**

| Pair | Bonus |
|---|---|
| 1+2 | Tekoku local +0.2, Ibira local +0.1 |
| 1+4 | Ibira enters `exportProducers` through the rail order even without `export_agreement` |
| 3+4 | Mognagna local +0.2 |
| 6+security | Strike meter −2; cartel recruitment pressure in Ibicuí down |

**Strike meter (`content/crises.json` › strikes).**
- Replace `!(flag.great_project == 6)` (w 2) with `!(flag.project1_awarded == 6 || flag.project2_awarded == 6 || …slots)` (w 2).
- Keep an operating 6 at −1.
- This removes the priority-only bonus.

**`PROJECT_PAYOFFS`.**
- Water: add `approval@mognagna +1` when `water_keys == municipal`; −1 Mognagna stability when `estates` at opening.
- Hub: add Tekoku stability +1 (brain-drain relief).

**Election.**
- `campaign.<state> +5` is fine.
- A combo should give one extra campaign line in each of its states. No new formula is needed.
- `submission()` should read `zharan_trade == 'mognagna'` (+1). It should not read `hub_partner == 'veldmoor'`, because Veldmoor is not a great power.

**Corruption.** `water_keys == estates`, the river contractor toll and the round-2 quiet deals each add `corruption += 1`. They feed the existing avros/impeachment meter.

**Money binds.** After the river price change, check `tests/routes/binding.test.ts` with an extra test: a frugal player can fund three projects across the two rounds, and a balanced player can fund two.

## 7. Cross-arc dependencies

| Arc | Needs from or hands to the Great Projects |
|---|---|
| Cartels and security | Needs a security flag for 6+security (none exists in `ministries.json`; e.g. a Justice "periphery policing" initiative, or the cartel arc's own stance flag). Hands over: `road_protected`, `cartel_toll`, the new river toll, and the Ibira stability gate on mine output. |
| Religion / indigenous | `taua_forced` → `ibira_consent_breach`; the third-landing hearing; `ibira_landing`. The indigenous-rights chain should read these as its seed. |
| Nationalism and identity | Hub `hub_partner = veldmoor` touches the Veldran identity in Tekoku. Foreign ownership of the mine (`zharan_in_ibira`) is an NF talking point. |
| Corruption | Corvel (`corvel_lawsuit` is dead: the corruption arc should read it), `trench_hushed`, `institution-accountant`, the coronéis' keys, the round-2 quiet deals. |
| Education and technology | Hub gate (`initiative.higher_ed`, `strawberry_research`); the 1+2 combo; Kaval's site role; the low-impact mining method from `ibira.md` (could reuse `clean_extraction`, now dead). |
| Regional foreign politics | Arenza shared rail schedule (`arenza_terms`); Tarev route for hub equipment; the Northern Partnership as a 1+4 buyer alternative. |
| Great powers and debt | Pryce and Sadrah financing for round 2 (extend `diplomacy-financing-request` to `great_project2`); the Zharani loan; 3+4 trade; Federation export controls on hub equipment; `submission()` inputs. |
| Market economy path | The concession / open-tender / foreign-buyer branches (`rail_export_order = reserved`, `combo_12 = open`). |
| State-led economy path | State company with partners, municipal keys, `combo_12 = national`, domestic tender. |
| Mognagna regional arc (inside state-led and regional) | `water_keys`, `regional_water`, `mognagna_route`: the water project should read the relief convoy history and the coronéis arc. |

## 8. Open questions for the author

1. **How should the third and fourth projects be selected: as extra picks inside the two existing windows, or in a third window?** Recommended default: extra picks inside the 1.3 and 5.3 windows, as proposed in B. This needs no new calendar slot, and money is the sacrifice.
2. **Should consultation at Tauá give a smaller first scope (road and landing) rather than the yard?** Recommended default: yes. Consent buys a slower but cleaner mine that reaches the full yard in round 2.
3. **Should the river keep canon's "most expensive" status now that the dam has moved to term 2?** Recommended default: yes, about 72 FC in round 2.

## Review of merged proposal, draft 1

Read against `_MERGED-PROPOSAL.md` (draft 1) and the Great Projects rows of `_PROPOSAL-INDEX.md` (6.1-e, 5.1-c, E4-8, F1-14).

**Verdict: whole, if three placements are repaired.** Every stance still has a line (no project, a held project, one project per round, the consult/parallel/force Tauá stances through the fixed `term-award-1-1`), provided the silent acceptances below hold. The damage is to the combinations, which the merge scattered into hosts whose slots or gates cannot reach them.

### 1. Whole?

- Ignoring the arc: playable. `term-delivery-late` required "when a project exists" plus my widened `when` gives a handover to anyone who selected anything.
- One or two projects: whole (A, C, D, F accepted; `term-hub-intake` adds the hub's follow-up at 7.1).
- Three or four projects: whole **only if** the silent acceptance covers the extra picks (`great_project3` at 1.3, `great_project4` at 5.3) and engine G (slot loops `[1..4]`, `award_signed` mapped to the slot). Section 2 never names them. Please list them explicitly in section 3 so implementation does not drop them.
- Breaks: the combination stances (below).

### 2. Damage and smallest repairs

1. **`term-export-order` fixed at 5.1 (5.1-c) breaks combo 1+4 and any combination involving a round-2 project.** At 5.1 only the round-1 project can be open, so "mine and rail both open" is impossible unless the player made the rare double pick at 1.3. Repair: keep `term-export-order` a **pool** scene (no fixed slot), gated per section. The ore offtake section opens on a mine in any slot that is operating. The rail order opens on rail. A 1+4 line opens when both are open, and that line is the place where Ibira ore rides the rail at the better rate. 5.1 can stay its earliest appearance.
2. **Combo 3+4 lives only in the creditor face of `term-treasury-late` (7.1).** A solvent government gets the surplus face and never sees it. Repair: move 3+4 into the same pool `term-export-order` as a Sadrah section (Mognagna produce on the rail for a Zharani buyer, `zharan_trade = mognagna`), gated on water and rail both open. Drop it from the creditor face.
3. **Combo 6+security is unreachable when sanitation is a round-2 project.** `periphery_security` / `periphery_post` has one writer, the sewer branch of `p3-project-incident` at 4.1, which only a round-1 sanitation reaches. Repair: the sanitation variant of `term-project-works-second` (6.3) offers the same post, writing the same two flags. In addition, the 6+security beat in `personal-marco-kitchen` (6.3) should gate on sanitation **awarded** in any slot plus `periphery_security`, not on it being operating, since a round-2 sanitation opens at 6.3 or 7.1.
4. **Combo 1+2 in the hub branch of `term-project-site-second` (6.1).** This is fine as a decision. Its gate must read "mine selected or awarded in any slot", not "mine operating", so a mine picked as the second priority at 5.3 still qualifies. The payoff stays passive in the engine.
5. **Ibira at 5.2 and 6.1.** "Term-dry-river when no mine or river project exists, otherwise region-ibira-landing (6.1)" is evaluated at 5.2, before the 5.3 selection. A round-2 mine or river player therefore gets both Ibira visits. Repair: keep `region-ibira-landing` at 6.1 as the round-2 consent beat. Gate `term-dry-river` on "no mine awarded in round 1". Make the settler-camp and river-border sections `once` across the two scenes.
6. **Gates with OR chains over four slots.** These include `project1_awarded == 2 || …`, as in `term-hub-intake`. In the spirit of section 4, the engine should write one per-project state, `project.<id>` = `selected` / `held` / `awarded` / `operating`, and every new gate should read it. The round flags stay for existing scenes.

### 3. Wrong

- Section 2 at 4.1, "`p3-project-incident` with the toll and the periphery-post options": the post appears only in the sewer branch, so a round-1 sanitation is required (see 2.3).
- Section 2 at 5.3: my model-room pitch hub and the financing hub are both in `term-project-second`. Order them as pitches, then priority (or priorities), then financing per selected project. With two round-2 picks, financing must name which project it backs.
- Nothing stated about the repo is wrong otherwise.

### 4. Measurements to rerun after implementation (Great Projects share)

- `tests/routes/binding.test.ts`: a frugal player reaches three projects and a balanced player two, with the river at 72.
- GDP anchors (`gdp.test.ts`): the river growth change and the mine stability gate.
- Strike-meter rates with the award-based term.
- Election rates with VF's operating-project term.

## Review of the skeleton pass, round 2

**Verdict: satisfied with the listed fixes.** The most important point: three choices have nobody who comes back for them. Ore on the railway changes nothing in the engine. The forced Tauá consent is never seen again. The hub's ore share is never read.

**(1) Is the chain complete?**
Every project now runs from selection to the epilogue: pitch, site, operator, award, works incident, opening, buyer desk, record review, address and an epilogue line for each project.
- **Mine combined with the railway:** `term-export-order` offers "ore by rail", which sets `ore_on_rail`. Only the buyer desk's reopen check reads that flag. `security.ts:43` still cuts Ibira's yield for the cartel toll, so the scene's promise "takes it off the cartels' river" is false.
- **Mine combined with the hub:** `hub_ore_share` is never read, and no combination bonus exists.
- **Water combined with the railway:** `zharan_trade` only pays out its one-time effects in the scene. `submission()` does not count it as submission to Zharan.
- **River:** it has no buyer section. It only exports if an ore deal exists.

**(2) Does each decision matter?**
Mostly yes. Tuyú is in the room at the signature, Brandt answers at 7.2, Marco's post comes back, Works and Kaval return at the hub intake, and the cooperatives return at dispatch. The compass moves the intended way: a state company +2 ECON, a concession −2, a foreign partner −IDEN, the estates' keys feed Lara's corrupt course. Four gaps:
- `ibira_consent_breach` has no reader. The 4.1 incident does not use it, although the `⚙️` note in `term-award-1-1` says it does.
- The cisterns' keys (`water_keys`) never come back at the Mognagna campaign stop or in the epilogue.
- `project_delayed_r2` and `hub_supplier` are written and never read.
- `legacy.project<id>` is still never read.

**(3) What is wrong or contradicts canon**
- Rare-earth output still does not depend on Ibira's stability (canon in `DECISIONS.md`). Only the generic stability growth term applies.
- A concession pays the state at signature, so a project is free for a market player. Money cannot be what limits a market player's extra picks.
- Round-two prices still have the river as the second cheapest, although canon calls it the most expensive. That was deferred knowingly.

**(4) First three changes**
1. **`src/game/security.ts:43`:** skip the toll yield cut when `ore_on_rail == 'rail'`, and add a small Ibira export bonus. This ties the cartels, the railway and the mine together and makes mine+rail the combination players feel first.
2. **`p3-project-incident`, mine branch at 4.1:** if `ibira_consent_breach` is set, Tuyú's councils stop the road and the Red Tree variant becomes more likely. Also have `term-campaign-ibira` read the flag.
3. **`term-campaign-mognagna` and the epilogue's Mognagna line:** read `water_keys`. The well-keeper or the estate's agent speaks there; no new scene.

**Extra picks: the simplest way.** `course.ts` already derives `project.<id>` from the round slots. Add one extra slot, `project3`, by extending the `[1, 2]` loops in `term.ts`, `growth.ts`, `exports.ts`, `control.ts` and `project-files.ts`. Then:
- **Selection.** `p1-great-project` and `term-project-second` each get an optional "also prepare" that writes `great_project3`, offered only while slot 3 is free.
- **Award.** One new shared scene, `term-award-extra`, plays in the same window and offers the operator choice. The existing award scenes stay as they are.
- **What limits it.** Gate the extra pick on the Planning works office (`initiative.great_project_works`) and allow only a state company or a partnership. This makes ministry money the sacrifice, as the author asked, since a free concession cannot be the limit.

That gives three projects. A fourth slot is the same mechanical step later.

**Which combination first:** the mine with the railway, the two output projects, through fix 1.

## How it feels now (after the simulation pass, 3 December)

Lara still picks a project in Marne's model hall, walks its site, names who will run it and hears from Marne when the works go wrong. What a project gives on opening is now what it builds. Every project adds infrastructure to its state, and output and living conditions follow from that. The water gives Mognagna health; the sanitation works give Ibicuí health and cheaper housing; the river network gives Ibira landings and cheaper freight; the mine, the railway and the water give jobs, which is order that lasts; the hub gives Tekoku schooling and the whole country a point of technology. The applause on opening day is two points of approval that fade within a few turns. Under a concession the works are the same but users pay, so what reaches households is halved. The water is worth about 3.4 points of living conditions in Mognagna, as before, and now also lifts what Mognagna produces. Still weak: growth while a project operates is still a rate per project, and the hub, water and river still feel lighter in scenes than the first three.
