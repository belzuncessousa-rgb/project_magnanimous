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

> `[if: resource.FC <= 0]` **Alexander Fontes:** "There isn't any cash left today. I can put a standing order on the account. Next time there's money left after current bills, it goes straight to the people on this list. Until then the late charges keep running."

> `[if: resource.FC > 0]` **Alexander Fontes:** "I can put whatever cash is left after current payments towards this list. If we carry the balance forward, the next Treasury will owe it, late charges and all."

1. **"Use cleared cash to settle the overdue balance."** `[flag: arrears_settlement = pay]`
   ↳ Fontes enters the continuing instruction. The ledger will show each payment when it clears.
2. **"Carry the balance forward and give the incoming office the ledger."** `[flag: arrears_settlement = carry]`
   ↳ Fontes adds the overdue balances to the handover schedule, with the date Treasury last checked them.
