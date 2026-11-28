---
id: term-final-allocation
title: "Green Case: Final Allocation"
kind: briefing
location: capital
required: true
scheduled: true
order: 1
background: president-office
portraits: [fontes]
chapter: 6
turn: 2
---

## opening

> **Alexander Fontes:** "You can add to a department within the balance. The instructions you already signed stay in force."

> `[if: flag.fund_deferral_turn]` **Alexander Fontes:** "This allocation keeps the interest on the payment sheet. The instalment we moved is in the next administration's schedule."

1. **"Open the final allocation."** `[open: budget-final]`
2. **"Keep the balance in reserve."** `[flag: second_budget_reserved = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the balance uncommitted."
