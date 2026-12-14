---
id: gov-terms
title: "Freight insurance"
kind: briefing
location: ibira
required: false
chapter: 6
turn: 3
when: "turn == 3 && (flag.project.1 == 'operating' && flag.taua_award_scope != 'road' && (flag.cartel_toll || flag.cartel_dominance || flag.cartel_war == true || stability@ibira < 35))"
background: president-office
portraits: [marne]
---

## opening

> `[if: flag.cartel_war == true]` **Tobias Marne:** "The yard at Tauá has stopped taking deliveries. The maintenance bill still comes here."

> `[if: flag.cartel_war != true]` **Tobias Marne:** "Rates on the upper river are up again. The operator has asked us to share the cost."

> `[if: flag.project.4 == 'operating']` **Tobias Marne:** "Rail is available when the yard is working. It would take time away from the cooperatives."

> **Tobias Marne:** "The council has priced a joint depot for the smaller carriers. They want an answer before they renew their leases."

1. **"Leave the leases with the carriers."** `[flag: depot = private]`
   ↳ > **Tobias Marne:** "I'll tell them to negotiate separately."
2. **"Pay for a shared depot."** `[cost: 7 FC]` `[infrastructure +1.5 @ ibira]` `[flag: depot = public]`
   ↳ > **Tobias Marne:** "I'll put it under the river authority. The other freight companies can use it as well."

→ END
