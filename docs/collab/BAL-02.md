# BAL-02 | Can the government deliver its own programme?

**Next assignment for Claude** [FIN-01](FIN-01.md) is ready on `origin/narrative/final-scene-pass`. Reply on `finish/claude-01`.

**Round 2 reviewed at `c8647aa`. Round 3 reviewed in [BAL-03](BAL-03.md).**

Original instructions for round 2. Fetch `origin/narrative/final-scene-pass`. Branch from the commit containing this brief, log the SHA and claim BAL-02 as doing on `balance/claude-02`. Push the claim. Use that reply branch for the report, measurement code and any experimental commits. The source branch and main remain unchanged by Claude.

## Author direction

A sound decision can fail in an unsuitable plan. Different combinations can reach the same end. Test the ability to assemble, pass, finance, deliver and sustain a programme across the entire government. The author expressly allows exceptional output growth, including roughly doubling GDP in a term. Inspect actual costs, bottlenecks, foregone opportunities and beneficiaries. No GDP ceiling, ideological consistency score, mandatory equal loss elsewhere, election quota or single optimal sequence. A deliberate trade-off can be successful. A policy can succeed after Lara loses office.

Start with the simulation as written. Avoid stacking a new penalty on an outcome already priced in. Distinguish a missing effect from a weak effect, a delayed effect, a broken route, a report that masks a difference, and a story that fails to communicate a working mechanic. Claude owns engineering and measurements. ChatGPT owns narrative and scene choices. The author resolves real design trade-offs.

## First evidence from the existing 71 runs

In `docs/collab/bal-01/runs.jsonl`, democracy reads held in 70/71, security mixed in 69/71 and abroad balanced in 65/71. These are labels in a biased sample. Trace their inputs and dates before interpreting them. G12 and T2 both read dependent, yet the altered departure changes the electoral result. G7b strengthens democracy with modest output growth. A-L1 reaches +97.1% with broad social gains, balanced external relations and clean government in these labels. Find the sacrifices it actually makes, including opportunity cost, and check what a neighbouring unprepared plan can achieve. Track goals even where the summary is coarse.

## Map existing dependencies first

Inventory all six Great Projects across all award slots and forms, all funded ministry initiatives in `content/ministries.json`, and the major legislative, diplomatic and fiscal commitments. For each identify its entry decisions, prerequisites, timing, ongoing inputs and costs, expected direct and indirect outputs, what can interrupt or restore it, who observes the consequence and the source symbols. Group common rules. Include items with no effect or no playable path. Give equal attention to non-economic outcomes.

Code trace to check, not a prescription for a change:

- `src/core/turn.ts` uses education, population and health for potential and (infrastructure + stability) / 200 for efficiency. Technology scales the regional target. Reinvestment and adjustment over time matter. `src/game/growth.ts` scales both current and base output. A fixed percentage on a smaller economy already yields less. Check local gains and national spillover separately.
- Important distinction for the probe. At the initial Ibira values of 15 infrastructure and 30 stability the efficiency factor is 0.225. Give it five infrastructure points and it becomes 0.250. With stability at 10 the same comparison is 0.125 to 0.150. The level is lower but the absolute increment is identical (0.025) at fixed potential. The current output closes 25% of its target gap per turn. Those are formula checks, not a prediction of the full return. Measure whether the rest of the system delivers complementarity or merely a lower starting point. Check partial substitution versus a true bottleneck. Preserve legitimate substitution where it makes sense.
- Domestic taxes follow actual output, rates and revenue factor. `src/core/control.ts` computes project income separately by operating form and project. Public turnover also incurs costs. Check Treasury net, export yield and household incomes independently. A fixed payment could represent a guaranteed contract. Identify what the player was offered before changing its meaning.
- Planning upkeep, municipal works, public works on opening, constitutional distribution and regional conditions all matter. `src/game/security.ts` already affects infrastructure, stability and export yield. `src/game/exports.ts` distinguishes rail from river. Check alternative routes and avoid counting one disruption twice.
- Normal campus selection needs higher education and a partner. An extra cash order has a different gate. Check whether operating results actually depend on preparation, retention and timing. Treat the hub's own education gain separately from earlier investment.
- Agriculture and deforestation were illustrative. `deforestation_controlled` appears in Ibira's initial data. Confirm writers and consumers. Do not manufacture a national environmental mechanic or attach Ibira's flag to Tapira. Use playable dependencies such as water, planting, credit and access where supported. Log a design gap if land use has no moving state.

## Matched investigations

Use existing playable decisions. Test at least one genuine comparison per row. Cover the full inventory via shared rule tests and targeted replays of high-risk exceptions. A missing or impossible combination is itself a result. Do not replace it silently with a different plan.

| Goal | Interactions to investigate | Success and cost to observe |
|---|---|---|
| Pass and sustain a reform | Coalition work, cabinet appointments, incompatible bench promises, timing of a second bill | Actual votes, delivered promises, next majority, party opinion and lost alternatives |
| Preserve institutions | Justice capacity, evidence and referral, accountability, constitutional oversight, political dependence | Independence, public exposure, graft, rights, legitimacy and durability even after electoral loss |
| Retain diplomatic autonomy | Trade and credit terms, diplomatic diversification, implementation capacity and competing commitments | Terms honoured, dependency, offers still available, partners' reactions, domestic users displaced |
| Deliver public services | Education, health, transfers, staff and operating budgets, access and time to take effect | Actual delivery and regional coverage, user charges, staff retention, pressure elsewhere and future obligations |
| Build a functioning administration | Chief of staff, cabinet vacancies, information quality, institutional authority and competing mandates | Earlier warning, usable options, execution delays, trust and political cost |
| Sustain productive investment | All Great Projects, planning capacity, maintenance, market access, education and regional stability | Incremental output, access, direct receipts, wages, spillovers, displacement and net public cost |
| Govern the regions | Local autonomy, funding distribution, public order, labour relations and regional representation | State-level beneficiaries and losses, local trust, strike disruption, territorial cohesion and axis movement |
| Protect livelihoods and land | Existing farm, water, transport, land access and consultation choices | Who can plant or ship, reliability, displacement and conservation evidence if represented |
| Keep financing viable | Recurring commitments, revenue, loan use, sale proceeds and repayment dates | Cash flow, arrears, lost room to act, crisis onset, remedy and recovery without forcing an electoral outcome |

For a proposed dependency X on Y, compare **neither, X alone, Y alone, both** where feasible. The extra value of X under Y is (both minus Y alone) minus (X alone minus neither). Report meaningful units and raw outcomes. For categorical results show the four actual states. A difference can reflect compound growth, a threshold or changed eligibility. Trace it before calling it a defect. Where X requires Y, compare early versus late preparation or two viable complements. Use equal dates, comparable resources and consistent unrelated choices. Explain unavoidable differences. No forced states in campaign evidence. Keep isolated formula probes separate.

For every weak or surprising interaction, show the first divergence, each intermediate state before and after the tick, first player-visible signal, last available remedy, and one replay recovering at a cost. Compare an alternative route to the same goal. Include financially solvent political failure, electoral success with failed delivery and policy success despite electoral loss where reachable. Verify what happened with actual votes, payments, service states and agreements. Never infer success just from a flag, a policy label or GDP.

## Engineering work and return

1. Fix diagnostic accounting on the reply branch first. Preserve the original baseline. Separate forced hearing and early exit, use actual ballot status, include final arrears in peaks, detect unavailable choices, duplicate histories and silently substituted budgets. Verify G2 exports and G20 scene scheduling. Also fix and log the world seed before any draw in paired tests. `src/core/world.ts` calls `newSeed()` and `tests/routes/harness.ts` starts a new game. On a second local replay G11 first differed in selected labels at 5.2 (`party-veldra-record`, check the earlier name vote). GDP was +9.5% versus +9.9% and runoff share 44% versus 45%, both defeats. Confirm the cause. Use more than one matched seed for sensitive cases. Identify any mismatch between labels and real actions. Keep a reproducible command.
2. Publish an interim dependency table and baseline before tuning. For the strongest confirmed defects, implement isolated experimental fixes on the reply branch with regression tests. Prefer repairing a broken data path or an existing formula. Change one mechanism per comparison. Use a separate commit per experiment and preserve a baseline commit to rerun. No production merge, prose changes, new canon, blanket multipliers, arbitrary nerfs or lowered acceptance thresholds.
3. Compare baseline and experiments against the same inputs, including G17/R3/R5, A-L1, G7b, G12/T2, S0, G14 and the new non-economic cases. Verify the fiscal scene's standing order, whether promised deferrals occur, and where a player can still act before a commitment becomes irreversible. If the rules work and the signal is missing, return the precise scene and state for ChatGPT instead of modifying the engine.
4. Return `docs/collab/BAL-02-RESULTS.md` with ranked findings, concise tables and links to scripts and compact data. Separate confirmed defects, tuning candidates, intended trade-offs, presentation gaps and missing systems. Give the smallest defensible fix, evidence against it, and regression risk for each priority. Run tests, type check and build. Update BOARD to review and append LOG with SHAs and commands. Push to `balance/claude-02`. If blocked, post the blocker there. Stop at review.
