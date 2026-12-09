# Magnanimous first-term handoff

Read the [mechanics for scene design](MECHANICS-FOR-SCENE-DESIGN.md) for the agreed rules governing new scenes and revisions.

This checkpoint carries Lara Vento’s first term from inauguration through an election or an effective early ending and the eligible epilogues. Use the [eight-chapter rewrite calendar](REWRITE-CALENDAR.md), the [manuscript index](TERM-MANUSCRIPT.md), the [scene inventory](SCENE-INVENTORY.md), and the [state handoff](SCENE-STATE-HANDOFF.md). The earlier six-chapter calendar is a source index. The runtime uses `content/chapters.json`, the original opening scene directories, and `content/scenes/term`. Some conditional encounters use their own chapter, turn, and eligibility metadata.

## Design decisions from the discussion

### Player knowledge and the budget

- Let Lara learn from people, meetings, and events. Scenes should set clear expectations about the decision and its practical stakes. Keep documents short and clear, and use few tooltips. The player interprets results from what characters say and what changes in the world. Keep formulas, thresholds, stat changes, and rest-value shifts out of player-facing text. Financial costs can be explicit.
- Fontes introduces the budget working papers. Lara can simulate allocations using ministry pages immediately afterward. When signing becomes available, Fontes leaves a formal green case on her desk. Clicking it opens the paper directly as an encounter. The final allocation uses the same document language. Budget and desk presentation are also being worked on in the UI and UX sessions.
- Sign the department totals in the budget. Show the available projects for reference. Lara chooses projects and their terms later, in separate ministry encounters. These can vary in length and depth when a project has several decisions. Costs can show the one-time amount and ongoing cost. Use one decimal and aim for comparable project costs where practical, with differing effects. Block signing when the proposal exceeds available funds. Leave final cost calibration to the balance pass.
- The ordinary Senate budget vote has four funding outcomes based on support. It can reduce the ceiling, leave it unchanged, increase it, or increase it substantially. Debt decisions belong in Treasury discussions alongside the allocation. The final allocation takes place under existing authority, accounts for prior obligations, preserves earlier funded commitments, and allows Lara to reserve the remaining funds.
- Great Projects have a separate yellow dossier on the desk with concise progress, pending work, and completed phases. Keep completed projects available. Treat a priority, an award, work in progress, and a usable phase as distinct facts.
- Free actions are usually mechanical. Show their cost and an intuitive acknowledgment. Keep effects implicit. A sequence of actions may occasionally lead to a scene, such as an interview after several regional visits.

### Senate and constitutional package

- Kunasai has one chamber, the Senate. Keep ordinary votes straightforward. The constitutional package is one vote on a negotiated bundle. The Portuguese shorthand was PAC in the discussion. The manuscript and runtime also use PEC. The final English label is open.
- The target package has roughly six to eight related issues with a small number of alternatives per issue. Include state representation and finances, federal and state authority, presidential powers such as veto and emergency powers, and investigation or immunity rules. Give party blocs different priorities. A concession may win support for a clause they dislike. Preserve genuine deal breakers, particularly the National Front’s objection to diminishing Tekoku’s weight in the presidential count.
- Lessa’s motion offers the existing Senate seat distribution or a change to distribution by state population or GDP. In an exceptional political crisis, Lara may instead seek to keep the Senate’s distribution and give each state one equal vote for president. Keep that presidential reform separate from changes to the Senate itself. The default presidential count is population-weighted, with state-level results still meaningful. The equal-state route uses a runoff when there is no first-round majority.

### Campaign and endings

- Allow Lara to try to run for the Popular Movement and, on earned routes, the Communist Vanguard and a plausible market-aligned party. The Capital Party is the current implementation choice. Invitation, actual party decision, commission registration and any accepted withdrawal are distinct. Keep any eligible party alternative available after a failed nomination.
- Use a dedicated campaign chapter. The player chooses a limited number of actions from a wider set. Three regional stops is the current prototype. Larger states may eventually offer more choices. Let governing decisions determine what a stop can honestly claim and how well it lands. Track Lara’s ideological position and the states’ positions. Regional changes in living conditions and GDP are central to how speeches land. A late visit should have modest weight and a speech after neglect should mainly manage the damage.
- Keep retirement, withdrawal, defeat, reelection, resignation, and exceptional endings distinct. A proceeding or pending report does not by itself end the term. Use one effective ending, followed by the national and personal material that the route actually supports. Treat a survived interruption as part of the ongoing term.

## Next writing and design pass

Review the game for the history Lara actually makes. Compare quiet government, ambitious success, failed plans, and compromises from inauguration to epilogue. Examine how many meaningful decisions each route has, how far consequences travel, and whether a choice that looks minor turns out to dominate the story. Change structure where the routes need it. Use an editorial pass for pacing, voice, thin exchanges, or consequences the current structure already supports.

Give family, friendships, work outside the palace, regional life, and ordinary government the same attention as budgets and elections. Trace Celia’s admission, visits, promised calls, and Saturday lunch. Trace Amanda’s work and her separate friendship with Lara, Marco’s kitchen and the port workers, Mertens’s quiet evening, and Livia’s office or party role. Check that a personal choice can matter on a politically uneventful term. Preserve approved prose where it plays well.

When assigning parallel writers, use focused packets and lower-cost models. Give each writer scene ownership, the established facts and valid entry conditions, the available choices, what each choice writes, and where those consequences return. Integrate and edit the responses centrally. Trace representative routes through the real engine and repair continuity before declaring a scene complete. Use qualitative conditions where exact values are open. Assign final costs, thresholds, and one-time or persistent effects on regional, national, and character stats in the balance pass.

## State at this checkpoint

The first integration is in `cd06604` and `3ba8fe9`. This checkpoint adds playable personal and local encounters, a broader set of party, institutional, fiscal, and diplomatic scenes, and campaign and early-ending routes. `tests/term.test.ts` provides the live-calendar and route checks. Scenes added here include Celia’s phone and hospital follow-ups, Amanda’s office and afternoon, Marco’s kitchen, and personal epilogue choices independent of an election win. The engine also records Livia’s effective departure, the Guard and civilian-authority crises, and the difference between a Strait announcement and a verified outbreak.

The playable integration still adapts or omits some manuscript variants. The next session should check every guard has a producer, every required choice remains available, and every downstream notice reflects the authority and facts actually established. Known incomplete areas include:

- Personal finances and overseas departure or companions, confirmed residence and care arrangements, and some variations of family and friendship follow-ups.
- Binding or overlapping external financing, formal accession and treaty ratification, Arenza’s certified election, and fuller bank, debt, and relief outcomes. Audit the early Sadrah offer against the rule that agreeing in principle does not release funds.
- Some independently determined archival, municipal, party, and inquiry results. Some regional options still need formal authority or a confirmed disposition, including separation, protected tourism routes, coastal leases, and land hearings.
- Simulation effects for several constitutional clauses, full delivery records for some initiatives, numerical calibration, and browser playtesting. Separate checks of the active engine and the prose coverage are still needed.
