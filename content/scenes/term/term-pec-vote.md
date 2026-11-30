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

## opening

> `[if: flag.pec_ready]` **Livia Harvan:** "The clerk has the government's text. The Senate votes on that package as a whole."

> `[if: !flag.pec_ready]` **Livia Harvan:** "The government has no text on the order paper."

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
