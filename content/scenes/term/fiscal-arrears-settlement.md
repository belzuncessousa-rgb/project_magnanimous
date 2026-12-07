---
id: fiscal-arrears-settlement
title: "The Unpaid Balance"
kind: briefing
location: capital
required: true
when: "flag.arrears > 0 && turnIndex > flag.arrears_last_turn"
background: president-office
portraits: [fontes]
---

⚙️ Timing (budget dossier R8): this plays the turn after the first shortfall, whenever that is, and is required, so the player hears about overdue payments when they start and not at 6.1. The prose below was written for chapter 6 and still holds earlier.

## opening

Fontes opens the arrears ledger beside the current payment schedule. Each overdue amount has the date it should have cleared.

> **Alexander Fontes:** "The dates on the schedule are the bills coming due. The ledger carries the amounts Treasury already missed, with the late charges entered beside them."

> **Alexander Fontes:** "I can put cleared cash toward the overdue balance after the current payments fall due. If you carry the balance into the handover, the next Treasury will still owe it. The final allocation leaves room for it either way."

1. **"Use cleared cash to settle the overdue balance."** `[flag: arrears_settlement = pay]`
   ↳ Fontes enters the continuing instruction. The ledger will show each payment when it clears.
2. **"Carry the balance forward and give the incoming office the ledger."** `[flag: arrears_settlement = carry]`
   ↳ Fontes adds the overdue balances to the handover schedule, with the date Treasury last checked them.
