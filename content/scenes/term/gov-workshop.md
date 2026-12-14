---
id: gov-workshop
title: "The next uniform order"
kind: briefing
location: mognagna
required: false
chapter: 7
turn: 3
when: "turn == 3 && (flag.credit_workshop == 'freight' || flag.credit_workshop == 'insurance')"
background: president-office
portraits: [fontes]
---

## opening

> `[if: flag.credit_workshop == 'freight']` **Alexander Fontes:** "The workshop's proposal uses a collection point on the main road. Several businesses could share it."

> `[if: flag.credit_workshop == 'insurance']` **Alexander Fontes:** "The workshop has a quotation for daytime collection. They'd have to pay the first month in advance."

> **Alexander Fontes:** "The schools are ordering uniforms again. We can leave the workshop to bid on its own or change the terms for every small supplier."

1. **"Keep the terms of the tender."** `[flag: second_tender = same]`
   ↳ > **Alexander Fontes:** "I'll send the quotation back to the bank."
2. **"Pay a mobilization advance to small suppliers."** `[cost: 5 FC]` `[flag: second_tender = advance]` `[household +1 @ mognagna]`
   ↳ > **Alexander Fontes:** "It will count against the final invoice."
3. **"Build the shared collection point."** `[show if: flag.credit_workshop == 'freight']` `[cost: 6 FC]` `[flag: second_tender = depot]` `[infrastructure +1 @ mognagna]`
   ↳ > **Alexander Fontes:** "The depot can put the contract out this month."

→ END
