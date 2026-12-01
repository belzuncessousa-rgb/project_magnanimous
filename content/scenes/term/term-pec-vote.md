---
id: term-pec-vote
title: "The Constitutional Vote"
kind: briefing
location: capital
required: true
scheduled: true
order: 13
background: president-office
portraits: [livia, lessa]
chapter: 4
turn: 1
---

⚙️ The sitting: one vote, one "Back to the draft" (on the vote screen, once in the term) and "hold for the next sitting". Livia counts; Lessa keeps her motion ready. The rules are measured (content/bills.json `term_pec`, src/game/politics.ts) and are not changed here. Earlier decisions answered for: every clause filed at the drafting table (the vote screen lists them and the benches answer), the bench round (`reform_position`), and the favours of the budget votes (`bench_debt.<party>`: a bench already owed asks more for its next favour, which Livia says). Who answers later: the clerk and a governor at commencement (5.1), Lessa and the Capital Party pair at the second reading (5.2, when the package was held, withdrawn or failed), Mertens at the coalition calendar (6.2) for every favour bought on this vote. Compass: calling the vote moves nothing by itself (the clauses carry the marks); letting the current rules stand, and holding the text, move nothing.

## opening

> `[if: flag.pec_ready]` **Livia Harvan:** "The clerk has the government's text. The Senate votes on that package as a whole."

> `[if: !flag.pec_ready]` **Livia Harvan:** "The government has no text on the order paper."

> `[if: flag.pec_ready && flag.bench_debt.any]` **Livia Harvan:** "Some benches are already owed from the budget. They will ask more for a second favour, and the Senate allows favours on two benches only for a constitutional text."

> `[if: flag.pec_representation == 'independent']` **Augusta Lessa:** "The sponsors kept the change to the Senate seat count. The transfers and presidential clauses stayed with the government papers."

1. **"Call the vote."** `[show if: flag.pec_ready]` `[vote: term_pec]` `→ END`
2. **"Hold the package for the next sitting."** `[show if: flag.pec_ready && !flag.pec_deferred]` `[flag: pec_deferred = true]` `→ held`
3. **"Hear Lessa's motion if the government sets its draft aside."** `[show if: flag.pec_representation == 'independent' || flag.lessa_met || done.p1-lessa-visit]` `[flag: pec_withdrawn = true]` `→ lessa`
4. **"Let the current rules stand."** `[flag: pec_withdrawn = true]` `[approval_rv -2 @ ibicui]` `→ END`

## held

⚙️ Deferral: the text stays on the clerk's table and returns at the second reading (`term-lessa-return`, 5.2). Lessa is not satisfied but has a date. Short, cool. `pec_deferred` is read by the impasse meter and by the second reading's gate.

> **Livia Harvan:** "The clerk will keep the text on the table. It comes back at the next constitutional sitting, and the benches will have had a season to count."

> **Augusta Lessa:** "A date is not a vote. I will tell the sponsors it is a date."

→ END

## lessa

⚙️ Lessa states her motion in one breath: seats by each state's share of national output, nothing else. Dry, exact.

> **Augusta Lessa:** "The clerk accepted our sponsors' signatures. This motion would distribute Senate seats by each state's share of national output. The presidential count stays as it is."

1. **"Ask our bench to support the sponsors' motion."** `[flag: lessa_floor_position = support]` `[vote: term_lessa]`
2. **"Leave our bench free to vote on her text."** `[flag: lessa_floor_position = free]` `[vote: term_lessa]`
3. **"Tell the clerk we oppose the motion."** `[flag: lessa_floor_position = oppose]` `[vote: term_lessa]`
