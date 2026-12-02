---
id: fiscal-relief-order
title: "The Districts Still Waiting"
kind: briefing
location: mognagna
required: false
when: "flag.fiscal_relief_instruction == 'costed_scope'"
background: president-office
portraits: [dara]
chapter: 4
turn: 3
follows: fiscal-accounts   # merged by meeting (revision, December 2026): the districts still waiting are the last page of the accounts sitting
---

## opening

> **Owin Dara:** "Two districts have checked their household lists against the existing deliveries. The depots have room for another food run. The planting cooperatives can also take seed if we order it before the next loading date."

> **Owin Dara:** "The estimate separates the food baskets and the seed. Both can use the civilian depot trucks. The water schedule stays under its own authority."

1. **"Fund the additional food run."** `[cost: 6 FC]` `[flag: fiscal_relief_order = food]`
   ↳ Dara signs for the baskets. The cooperatives keep their seed applications on file.
2. **"Fund the food run and the seed order."** `[cost: 10 FC]` `[flag: fiscal_relief_order = food_and_seed]`
   ↳ Dara signs both orders. The depots send collection dates to the districts and the cooperatives.
3. **"Keep the existing deliveries and return these requests to the budget list."** `[flag: fiscal_relief_order = held]`
   ↳ The districts receive their existing dates and the reference numbers for the two additional requests.
