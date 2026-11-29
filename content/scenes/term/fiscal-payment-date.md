---
id: fiscal-payment-date
title: "The Payment Date"
kind: briefing
location: capital
required: false
background: president-office
portraits: [fontes]
chapter: 6
turn: 1
when: "done.term-debt"
---

## opening

Fontes brings the next interest notice to your office. Behind it is the last confirmation from the Fund.

> **Alexander Fontes:** "The Treasury ledger shows the balance and the interest coming due. We can also see what an instruction to reduce principal would leave for the next turn."

> `[if: flag.debt_borrowed_amount > 0]` **Alexander Fontes:** "The balance on this notice includes what we drew. I've kept the project estimates in a separate file."

1. **"Keep the current payment instructions in place."** `[flag: fiscal_payment_instruction = current]`
   ↳ > **Alexander Fontes:** "I'll keep the existing dates in the Treasury instructions and bring the next confirmed balance."
2. **"Set a principal payment for each remaining turn."** `[show if: FC > 0]` `[flag: fiscal_payment_instruction = principal_review]` `[flag: debt_policy = 1]` `[open: debt]`
3. **"Ask the Fund which revised dates it could consider."** `[flag: fiscal_payment_instruction = revised_terms_requested]`
   ↳ > **Alexander Fontes:** "I'll ask what schedule they'd consider in writing. The notice on this table still sets the due date."
4. **"Prepare a funding correction for the Senate."** `[show if: done.p2-dry-season]` `[flag: fiscal_payment_instruction = senate_estimate]`
   ↳ > **Alexander Fontes:** "I'll cost the correction and show which orders would have to move if the Senate approves it."
