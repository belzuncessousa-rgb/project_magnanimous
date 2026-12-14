---
id: gov-districts
title: "A change in the transfer list"
kind: briefing
location: mognagna
required: false
chapter: 6
turn: 2
when: "turn == 2 && (flag.constitution.finance == 'equalization' || flag.constitution.finance == 'retention' || flag.constitution.seats_applied == 'output')"
background: president-office
portraits: [fontes]
---

## opening

> **Alexander Fontes:** "The districts have sent back their maintenance estimates. The mayors are asking for a different payment date."

> `[if: flag.constitution.finance == 'equalization']` **Alexander Fontes:** "Equalization covers part of the difference. The first payment still comes after the school term starts."

> `[if: flag.constitution.finance != 'equalization' && flag.transfer_safeguard]` **Alexander Fontes:** "The safeguard covers the old transfer. New classrooms come out of the district budget."

> `[if: flag.constitution.finance != 'equalization' && !flag.transfer_safeguard]` **Alexander Fontes:** "The new distribution is already in the estimates. The smaller districts want a bridge payment."

1. **"Keep the payment calendar."** `[flag: district_bridge = no]`
   ↳ > **Alexander Fontes:** "The mayors can plan around those dates."
2. **"Advance the school repairs."** `[cost: 5 FC]` `[flag: district_bridge = school]` `[infrastructure +1 @ mognagna]` `[education_rv +0.5 @ mognagna]`
   ↳ > **Alexander Fontes:** "The contractors can use the holiday to finish the work."
3. **"Prioritize clinic maintenance."** `[cost: 5 FC]` `[flag: district_bridge = clinic]` `[health +1.5 @ mognagna, ibira]`
   ↳ > **Alexander Fontes:** "I'll reserve the first payment for the clinic contracts."

→ END
