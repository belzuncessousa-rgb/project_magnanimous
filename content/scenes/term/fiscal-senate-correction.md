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

Fontes puts a batch of district receipts on the desk. The oldest still has the depot clerk's tally of water deliveries on the back.

> **Alexander Fontes:** "The districts paid for the temporary water depots. We verified the receipts, and the reimbursement is past due. Seven billion clears this batch. The Senate can authorize payment out of the reserve."

> **Alexander Fontes:** "If you save that money for another start, the districts have to carry this expense a while longer. Any payment we order here comes out of the reserve on top of the bills Treasury has already entered."

1. **"Submit the reimbursement correction to the Senate."** `[vote: fiscal_reimbursement]` `→ vote-return`
2. **"Keep the reserve and acknowledge the overdue balance."** `[flag: fiscal_reimbursement = outstanding]` `→ END`
   ↳ Treasury confirms the amount owed in writing and gives the districts a number to call for the next statement.

## vote-return

`[if: flag.vote.fiscal_reimbursement == 'passed']` `→ appropriation`

> **Alexander Fontes:** "We came back without authority for the batch. The receipts are still verified. I'll send each district the vote and the amount outstanding."

1. **"File the vote and keep the balance outstanding."** `[flag: fiscal_reimbursement = outstanding]` `→ END`

## appropriation

> **Alexander Fontes:** "The clerk has entered the authority. If you order payment, Treasury will set aside the seven billion and put this batch into the next run."

1. **"Pay the verified district reimbursements."** `[cost: 7 FC]` `[flag: fiscal_reimbursement = ordered]` `→ END`
   ↳ Fontes marks the batch for the next run and deducts the amount from the available balance.
2. **"Leave the authorization open until Treasury can pay."** `[flag: fiscal_reimbursement = authorized]` `→ END`
   ↳ Fontes stamps the batch with the authority number. The districts still carry the overdue balance.
