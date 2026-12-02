---
id: fiscal-relief-order
title: "The Districts Still Waiting"
kind: briefing
location: mognagna
required: false
when: "done.p2-dry-season && (flag.famine_relief == 1 || flag.famine_relief == 2 || flag.famine_relief == 3)"
background: president-office
portraits: [dara]
chapter: 4
turn: 3
follows: fiscal-accounts   # merged by meeting (revision, December 2026): the districts still waiting are the last page of the accounts sitting
---

## opening

⚙️ The districts' second request after the dry season (revision, December 2026: it was two stops, a review at 4.2 that only asked for a recommendation and this order at 4.3; the review is gone and its three lines open this scene). Earlier decision answered for: how the drought was met at 3.2 (`famine_relief`). One decision: `fiscal_relief_order` = food / food_and_seed / held.

Porper's office has sent the districts' second estimates. Dara has laid the water deliveries, food support and seed requests in three piles.

> `[if: flag.famine_relief == 1]` **Owin Dara:** "The first federal programme is already authorized. The additional districts are in this estimate."

> `[if: flag.famine_relief == 2]` **Owin Dara:** "We funded military transport on the first routes. The districts ask whether the next routes need those vehicles too. They will keep signing for the deliveries themselves."

> `[if: flag.famine_relief == 3]` **Owin Dara:** "Porper has listed the deliveries the state is paying for. The next request is for federal money."

> **Owin Dara:** "Two districts have checked their household lists against the existing deliveries. The depots have room for another food run. The planting cooperatives can also take seed if we order it before the next loading date."

> **Owin Dara:** "The estimate separates the food baskets and the seed. Both can use the civilian depot trucks. The water schedule stays under its own authority."

1. **"Fund the additional food run."** `[cost: 6 FC]` `[flag: fiscal_relief_order = food]`
   ↳ Dara signs for the baskets. The cooperatives keep their seed applications on file.
2. **"Fund the food run and the seed order."** `[cost: 10 FC]` `[flag: fiscal_relief_order = food_and_seed]`
   ↳ Dara signs both orders. The depots send collection dates to the districts and the cooperatives.
3. **"Keep the existing deliveries and return these requests to the budget list."** `[flag: fiscal_relief_order = held]`
   ↳ The districts receive their existing dates and the reference numbers for the two additional requests.
