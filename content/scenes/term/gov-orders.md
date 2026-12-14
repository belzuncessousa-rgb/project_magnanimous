---
id: gov-orders
title: "Surplus at the yard"
kind: briefing
location: tapira
required: false
chapter: 7
turn: 2
when: "turn == 2 && (flag.farm_result == 'orders')"
background: president-office
portraits: [fontes]
---

## opening

> **Alexander Fontes:** "The association filled its orders early. The members can buy a second dryer or distribute the balance."

> `[if: flag.farm_loan == 'bank']` **Alexander Fontes:** "The development bank has already received its first payment."

> **Alexander Fontes:** "They've asked whether the Treasury would match the equipment purchase."

1. **"Let the members decide."** `[flag: harvest_use = members]`
   ↳ > **Alexander Fontes:** "I'll leave the decision with the association."
2. **"Match the purchase."** `[cost: 4 FC]` `[flag: harvest_use = dryer]` `[infrastructure +1 @ tapira]`
   ↳ > **Alexander Fontes:** "The dryer will take grain from neighbouring farms as well."
3. **"Offer a rebate on the workers' share."** `[cost: 3 FC]` `[flag: harvest_use = share]` `[household +1.5 @ tapira]` `[unions opinion +1]`
   ↳ > **Alexander Fontes:** "The accountant can include it on the final wage sheet."

→ END
