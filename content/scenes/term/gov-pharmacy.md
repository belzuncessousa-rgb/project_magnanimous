---
id: gov-pharmacy
title: "The clinic contracts"
kind: briefing
location: ibicui
required: false
chapter: 5
turn: 1
when: "turn == 1 && (flag.initiative.public_health && (flag.control.health == 'mixed' || flag.control.health == 'private'))"
background: president-office
portraits: [dara]
---

## opening

> **Owin Dara:** "The private dispensaries took our rate for prescriptions. They charge separately for the second visit."

> `[if: household@ibicui < 50]` **Owin Dara:** "A few districts have started issuing vouchers of their own. The amounts differ."

> `[if: household@ibicui >= 50]` **Owin Dara:** "The city thinks it can cover repeat visits out of this year's receipts. The smaller towns want a federal rate."

1. **"Keep the present contracts."** `[flag: pharmacy = local]`
   ↳ > **Owin Dara:** "I'll publish the fees by district."
2. **"Buy the follow-up visits for the public clinics."** `[cost: 6 FC]` `[flag: pharmacy = follow]` `[health +2 @ ibicui, ibira]` `[household +1 @ ibira]`
   ↳ > **Owin Dara:** "I'll have the dispensaries send us a single invoice."
3. **"Set a ceiling at renewal."** `[flag: pharmacy = ceiling]` `[business opinion -1]` `[household +1 @ ibicui]`
   ↳ > **Owin Dara:** "Some contractors may decline. I'll ask the municipal service for a reserve list."

→ END
