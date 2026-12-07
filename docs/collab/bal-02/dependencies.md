# BAL-02 dependency inventory (interim, before any tuning)

Source revision `4835610` (narrative/final-scene-pass) with the BAL-02 accounting tooling only. Every row is traced to code
or data; "no reader" means the static index (`node tools/bal02/flag-index.mjs <flag>`) finds no condition, formula or
scene that reads what the item writes. Measured consequences are in [matched.md](matched.md) (playable 2x2s) and
[formula.md](formula.md) (isolated formula probes).

## Shared rules (apply to every item below)

| Rule | Where | What it means for a plan |
|---|---|---|
| Output target = base x potential x efficiency x technology + reinvestment | `src/core/turn.ts` `regionRV`, `outputMultiplier` | potential = (1 + education/100)(1 + ln pop/10) x workforce (health); efficiency = (infrastructure + order)/200. Infrastructure and order are **perfect substitutes** (the same +0.025 per 5 points at any level); education multiplies them, but the cross term is about 3% of the education gain (formula.md). There is no true bottleneck in the formula. |
| Output closes 25% of its gap a turn | `TUNING.drift.outputFraction` | a gain lands over 4-8 turns; late investments deliver little before the vote |
| Growth engine adds a % per turn to output and base | `src/game/growth.ts` | trend, taxes, debt meter, federalism, business confidence, education and order gains, operating projects (local x form + spillover), construction, arrears; positive growth x private-share amplifier. A fixed % on a smaller economy yields less in bn. |
| Programmes per department: regular pays 1, high pays all, low pays 0 (Intelligence 1) | `src/game/term.ts` `mandateRoom` | Justice and Chief of Staff have no high tier: **one programme at a time**. Programmes never lapse; a start costs 5 (`TUNING.budget.programmeStartCost`). |
| A signed department total cannot be lowered at a window | `allocationRefusal` `lowered` | after 2.3 spending only goes up; the 5.1 and 6.2 windows refuse a cut, and refuse the whole plan when cash or ceiling is short |
| Unpaid bills | `src/core/arrears.ts` | late fees compound; repaid only from cash and only when `arrears_settlement = pay`; programmes deliver only the paid share (`politics.ts delivered`) |
| Crisis meters | `content/crises.json`, `src/core/crisis.ts` | many items act mostly through a crisis they avoid or cause (strikes, impasse, debt crisis); a crisis shock is a turn-level output and approval loss |

## Great Projects (six projects, four slots)

Slots: round 1 at 1.3 (`p1-great-project`, award `term-award-1-<id>` 3.3), round 2 at 5.3 (`term-project-second`,
award `term-award-2-<id>` 6.1), extra order of round 1 at 4.1 (`p3-project-incident`, slot 3), extra order of round 2
at 6.3 (`term-project-works-second`, slot 4). Round 1 offers 1, 4, 6; round 2 offers any project not already taken;
extras are paid in full from cash (2x the round's price) with no new borrowing (`debt_borrowed`). Operating form
(`control.project<slot>`): state / partnership / concession sets price share (1 / 0.6 / 0), income share (1 / 0.5 / 0),
upkeep share, growth multiplier (0.7 / 1 / 1.5), export yield (0.8 / 1 / 1.15) and the charged payoffs (1 / 1 / 0.5).
Works: 3 turns in round 1, 1 in round 2, +/-1 by contractor; Planning `cut` pauses them; the works office programme
opens one turn early. Opening: +3 infrastructure and +2 approval in the host state, plus the project's payoffs.

| Project | Entry and prerequisites | Price r1 / r2 / extra | Income (state) / upkeep a turn | Growth local / spillover | Opening payoffs | Exports | Interrupted / restored by | Observed by |
|---|---|---|---|---|---|---|---|---|
| 1 Rare earths (Ibira) | r1, r2, extras; r2 scope via `region-taua-second-scope`; `region-ibira-landing` (6.1) can suspend | 61 / 65 / 130 | 8 / 2 | 0.9 / 0.3 | Ibira order +4 (rest value) | yes, only after a buyer is signed at `term-export-order` (standard or concession; Pryce's first refusal at 4.2 presets the concession) | cartels' toll x0.8 yield; cartel war disrupts Ibira's export; survey-road scope ships no ore | export scenes, `household-last-winter`, record (`record.economy`), news n73 |
| 2 Technology hub (Tekoku) | r2 only with `initiative.higher_ed` and a lab partner (Veldmoor accepted, Strawberry research or `tech_partner`); extra order at 6.3 needs only cash | — / 50 / 100 | 3 / 1 | 0.4 / 0.15 | Tekoku education +3, Ibicui +1, technology +1 | no | Planning cut | `term-award-2-2`, record |
| 3 Mognagna water | r2, extras | — / 43 / 86 | 2 / 1 | 0.2 / 0.1 | Mognagna health +10 (charged), order +3 | no; with the railway and Sadrah met, a Zharani harvest contract (`zharan_trade`, household +4) | Planning cut | `term-export-order` water-rail, campaign Mognagna |
| 4 Railway (Tapira) | r1 (rail site 3.1, award 3.3; the Zharani equipment loan is offered at the award), r2, extras | 65 / 68 / 136 | 6 / 2 | 0.4 / 0.2 | Tapira order +2 | yes from Tapira, after an Arenzan (shared) or Zharani (reserved) order; reserved slots are the concession terms | dispatch suspension (term-story), port clearance | export dispatch scenes, epilogue |
| 5 River network (Ibira) | r2, extras; `region-ibira-landing` must not suspend it | — / 40 / 80 | 4 / 1 | 0.6 / 0.2 | Ibira infrastructure +4, household +3 (charged) | **capacity declared (exports.ts), no buyer path**: `export_agreement` is written only by the ore contract or Pryce's first refusal, `export_order` only by the ore desk. Without the mine the river network never ships (matched: `export_*` flags empty) | Planning cut, landing suspended | `region-ibira-landing` |
| 6 Housing and sanitation (Ibicuí) | r1, r2, extras; `p2-contractor` sewer prices | 34 / 36 / 72 | 2 / 1 | 0.1 / 0.05 | Ibicuí health +5, household +3 (both charged) | no | Planning cut | strikes meter (project.6 selected), Luz scenes |

Measured at the same date and form on the middle line (matched.md `second-project`): the mine +16.2 GDP points over no
second project, water +2.2, river network +3.5 (landing "where the government has authority"; the "revised concession"
answer leaves the award unsigned), sanitation +2.8, the hub replaces the mine at a cost of about 10 points. The hub's own
increment is the same prepared or unprepared (`hub-preparation`): preparation changes eligibility, not delivery.

## Funded ministry programmes (content/ministries.json)

Entry: `term-mandate-<ministry>` after the first signature (2.3) and `-late` after a later one (5.x); room by tier as above.

| Programme | Per turn | Once | Engine readers beyond its own effects | No reader / no effect |
|---|---|---|---|---|
| Defense: Ballistics Institute | Tekoku education +0.5, military +0.3, technology +0.05 | FORCE +1 | crisis 939 (one term), scenes | — |
| Defense: border staff | cartels capacity -0.7 (rest), Ibira infrastructure +0.5 | FORCE, IDEN | crises 477, 522 | — |
| Defense tier high | — | — | — | `domestic_security` written, never read |
| Justice: judicial (cartels or estates) | cartels -0.7 and Ibira order +0.1, or Mognagna household +1.2 | target | `security.ts` safeguard; crises 526, 599 | — |
| Justice: anti-corruption | avros, vando +3 suspicion, cartels +2 | `anticorruption_formed`, Salgado capacity | `integrity.ts` exposure x department; security safeguard | — |
| Justice: labour compact | (registered only) Ibicuí household +2, unions +0.3 | — | strikes meter (initiative -1.5 vs none; registered: port settlement -4), `stateProvision`, record social | opening it **without** a port settlement changes the port table's face (`region-ibicui-port-gate` compact): the default answer leaves the port unsettled and the strike fires at 4.3 (matched `justice-room`, `regions`) |
| Intelligence: foreign shielding | — | `alien_intelligence` | scenes only (Sadrah port, palace, results) | `alien_intelligence` never read; no mechanical effect |
| Intelligence: domestic monitoring | media suspicion +1 | STRUCT +2, `domestic_monitoring` | security safeguard | — |
| Planning: works office | `project_progress` +1, `project_irregularities` +0.2 | `project_started` | `term.ts` opens a project one turn early | `project_progress`, `project_irregularities`, `project_started` never read (the data note says so for the second) |
| Planning: municipal works | infrastructure +0.5 in Mognagna, Ibira, Ibicuí; pm, opp +0.2 | — | — | — |
| Health: public health (clinics) | health +1.6 in Mognagna, Ibira, Ibicuí (share by who pays) | STRUCT, `public_health` | Celia's risk, strikes -1 | `public_health` flag never read (the `initiative.` flag is) |
| Health: transfers | household +2.4 in Mognagna, Ibira (share by who pays) | WELF, approval rest +2 | many scenes | `transfers_funded` never read |
| Education: basic | education +0.5 in Mognagna, Ibira | WELF | chapter-five growth of the curriculum | — |
| Education: higher | education +0.5 Tekoku, Ibicuí; technology +0.1 | — | hub gate (r2), Strawberry | — |
| Chief of Staff: coalition office | pm, opp +0.2 | IPI +1 | OPP leadership roll +0.2 (Livia's departure) | — |
| Chief of Staff: culture fund | culture +0.5 | `culture_fund` | festival scene | — |

## Legislative, diplomatic and fiscal commitments

| Commitment | Entry and timing | Engine effect | Interrupt / restore | Notes |
|---|---|---|---|---|
| Spending ceiling (`term_budget`) | 2.2 vote, deals | sets the green case's room (`budget_outcome`) | — | the deals are the price of room |
| Tax reform (`tax_reform`) | 3.x proposal, vote 4.2 | rates, private share, business confidence hold, budget credit, market measure on the party | watered: half of each | matched `reform`: deals change the margin (3 vs 13) and nothing else on the middle line |
| Constitutional package (`term_pec`) | 4.1 draft, vote | `constitution.*`: finance (retention / equalization) moves federal growth and money; authority (state 0.5, shared 0.25) moves federal growth **and lowers the impasse meter by 3** | fails: impasse pressure | matched `regions`: "states administer" +13 GDP points, mostly the impasse crisis avoided |
| Strike package | 5.1 crisis scene | ends the strike | — | — |
| Tobacco, civic submissions, Lessa amendments | votes | read by record and election | — | story and record |
| Arenza trade (`term-arenza`) | **6.3 only** | `arenza_terms` signed/narrow opens the Arenzan (shared) rail order | — | the Zharani reserved order is offered at 5.1 with the equipment loan, before Arenza can sign: with both, the shared order is never available (matched `abroad`) |
| Ore offtake (`term-export-order`) | after the mine opens | standard or concession export | `export_terms = 'revised'` is read and never written | BAL-01 story gap, unchanged |
| Fund draw / bonds / default (`term-debt`, `term-debt-second`, `term-crisis-debt`) | 2.3, 5.1, crisis | debt, conditions, rate | rescue adds the overdue balance + cushion | austerity answer writes `arrears_settlement = pay` only |
| Fund deferral (`fiscal-payment-date` 6.1, `fiscal-bank-reply` 6.2) | ask, then sign | `fund_deferral_turn`: the principal of that turn is not charged | — | implemented (`turn.ts` 369, `debt.ts` 55) |
| Asset sales (`institution-tax-notice` 4.3, windows) | 4.3, 5.1 | sale price once, income lost, private share | — | early fix in G17 (matched `financing`) |

## Items with no effect or no playable path

1. River network export capacity: declared, never reachable without the mine (no buyer scene for river freight).
2. `deforestation_controlled`: set true for Ibira at start (world.json region flags), never written or read. Land use has no moving state; no national environmental mechanic exists. Logged as a design gap, not built.
3. Unread once-flags: `alien_intelligence`, `domestic_security`, `public_health`, `transfers_funded`, `project_started`, `project_progress`, `project_irregularities`, `envelope_sealed_after_budget`.
4. Technology hub: what it delivers does not depend on the higher education it requires for the round-2 gate; the extra order needs none.
5. `pec_services` never written (the services choice writes `pec_authority`).
