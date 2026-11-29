---
id: fiscal-relief-review
title: "The Joint Relief Proposal"
kind: briefing
location: capital
required: false
background: president-office
portraits: [dara]
chapter: 4
turn: 2
when: "done.p2-dry-season && (flag.famine_relief == 1 || flag.famine_relief == 2 || flag.famine_relief == 3)"
---

## opening

Porper's office has sent the districts' second estimates. Dara lays the water deliveries, food support and seed requests in three piles. Transport is listed against each district.

> `[if: flag.famine_relief == 1]` **Owin Dara:** "The first federal programme is already authorized. The additional districts are in this estimate. Check the first receipts with me before we add a district to the schedule."

> `[if: flag.famine_relief == 2]` **Owin Dara:** "We've funded military transport on the first routes. The districts want us to check whether the next routes also need those vehicles. They'll keep signing for the deliveries themselves."

> `[if: flag.famine_relief == 3]` **Owin Dara:** "Porper has listed the deliveries the state is paying for. The next request is for federal money. I'll separate what the districts have already covered."

1. **"Bring me a funded recommendation for the unmet districts."** `[flag: fiscal_relief_instruction = costed_scope]`
   ↳ Dara asks the district officers for quantities, dates and the portion each government could fund.
2. **"Bring the additional routes to the next budget review."** `[flag: fiscal_relief_instruction = budget_review]`
   ↳ Dara keeps the dates for existing deliveries and puts proposed routes onto the budget list.
3. **"Keep the current authority and review after the next assessment."** `[flag: fiscal_relief_instruction = existing]`
   ↳ Dara asks each office to report the households and deliveries covered by the current schedule.
