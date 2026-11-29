---
id: fiscal-senate-correction
title: "The Overdue Receipts"
kind: briefing
location: capital
required: false
when: "flag.fiscal_payment_instruction == 'senate_estimate'"
background: president-office
portraits: [fontes]
chapter: 6
turn: 2
---

## opening

> **Alexander Fontes:** "The districts advanced the money for the temporary water depots. The reimbursement date has passed. Treasury verified the receipts. Seven billion clears this batch. The correction would let us pay it out of the reserve."

> **Alexander Fontes:** "If you keep the reserve for another start, the districts carry the balance. The existing ministry orders and the principal schedule stay where they are."

1. **"Submit the reimbursement correction to the Senate."** `[vote: fiscal_reimbursement]` `→ vote-return`
2. **"Keep the reserve and acknowledge the overdue balance."** `[flag: fiscal_reimbursement = outstanding]` `→ END`
   ↳ Treasury sends the districts the verified amount and the contact for their next statement.

## vote-return

`[if: flag.vote.fiscal_reimbursement == 'passed']` `→ appropriation`

> **Alexander Fontes:** "The Senate did not authorize payment of the full batch. The districts still have their claim. I'll send the return with the verified amounts."

1. **"File the vote and keep the balance outstanding."** `[flag: fiscal_reimbursement = outstanding]` `→ END`

## appropriation

> **Alexander Fontes:** "The authorization is on the register. I still need your payment instruction and the cash to cover it."

1. **"Pay the verified district reimbursements."** `[cost: 7 FC]` `[flag: fiscal_reimbursement = ordered]` `→ END`
   ↳ Treasury releases the batch to the districts' accounts.
2. **"Leave the authorization open until Treasury can pay."** `[flag: fiscal_reimbursement = authorized]` `→ END`
   ↳ Fontes stamps the batch with the authority number. The districts still carry the overdue balance.
