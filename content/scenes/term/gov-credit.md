---
id: gov-credit
title: "Credit for the planting season"
kind: briefing
location: tapira
required: false
chapter: 6
turn: 1
when: "turn == 1 && (flag.farm_title == 'transfer' || flag.farm_title == 'purchase' || flag.tapira_trial_recorded || flag.planting_order || flag.tapira_bailout == 'crews_first')"
background: president-office
portraits: [fontes]
---

## opening

Fontes unfolds a rate sheet from the agricultural fair.

> `[if: flag.farm_title == 'transfer' && !flag.farm_registered]` **Alexander Fontes:** "The bank sent back the applications without deeds. The cooperative will guarantee them if we take the first loss."

> `[if: flag.farm_registered || flag.farm_title != 'transfer']` **Alexander Fontes:** "The documents are in order. The lenders want to know which share of the risk we intend to take."

> `[if: flag.bank_sold]` **Alexander Fontes:** "The development bank's new directors have withdrawn the public rate. The cooperative's offer still stands."

> `[if: flag.tapira_trial_recorded]` **Alexander Fontes:** "The trial register saved us a round of inspections. We have the yields for the individual plots."

1. **"Leave the terms to the local lenders."** `[flag: farm_loan = private]`
   ↳ > **Alexander Fontes:** "I'll let the branches know they can close the books."
2. **"Use the development bank's seasonal rate."** `[show if: !flag.bank_sold && (flag.farm_title != 'transfer' || flag.farm_registered)]` `[cost: 6 FC]` `[flag: farm_loan = bank]`
   ↳ > **Alexander Fontes:** "The bank will lend against this season's deliveries."
3. **"Guarantee the cooperative's pool and clear the deeds."** `[cost: 9 FC]` `[flag: farm_loan = pool]` `[landless opinion +1]`
   ↳ > **Alexander Fontes:** "One guarantee covers the members until the registry issues the last papers."

→ END
