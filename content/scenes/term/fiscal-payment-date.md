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
when: "done.term-debt && !flag.debt_default"
follows: term-final-forecast   # merged by meeting (revision, December 2026): Fontes brings the creditor's date with the final forecast
---

⚙️ The 6.1 payment date reads the way the debt was carried at 5.1. The debt register records the foreign share refinanced, the bonds sold, or the share of the sanitation loan repudiated. Default skips this meeting. A principal payment scheduled here can reduce the final allocation room (`allocationRoom`). The Fund's reply or ratings review follows at 6.2. The creditor's visit is at 7.1.

## opening

Fontes lifts the payment calendar and sets the ledger beside it, open to the next due date.

> `[if: flag.debt_creditor == 'zharan']` **Alexander Fontes:** "Here's the charge from Sadrah's bank on the four tenths they took over. The Fund's remaining share is on the line below it."

> `[if: flag.debt_creditor == 'federation']` **Alexander Fontes:** "The Federation's Treasury sent its notice for the three tenths it took over. The lower rate applies to that line. The Fund's remaining share is below it."

> `[if: flag.debt_repudiated]` **Alexander Fontes:** "I've crossed out the share of the sanitation loan we disowned. The rest is still due. The Fund has closed its books to us for new credit."

> `[if: flag.debt_bonds]` **Alexander Fontes:** "The bonds we sold at home have their own interest line. The coupon is due to the savers who bought them."

> **Alexander Fontes:** "I've marked the interest due now. If you want to set a regular payment toward principal, I can show you what that leaves us."

> `[if: flag.debt_borrowed_amount > 0]` **Alexander Fontes:** "The money we drew is already in the balance. Project estimates are on the capital page until we sign the work."

> **Alexander Fontes:** "If you pay down the principal, we'll have less room to increase the departments' budgets. You can leave the principal alone if you like."

1. **"Keep the current payment instructions in place."** `[flag: fiscal_payment_instruction = current]`
   ↳ > **Alexander Fontes:** "I'll keep the existing dates in the Treasury instructions and bring the next confirmed balance."
2. **"Set a regular payment towards the principal for the rest of the term."** `[show if: FC > 0]` `[flag: fiscal_payment_instruction = principal_review]` `[flag: debt_policy = 1]` `[open: debt]`
3. **"Ask the Fund which revised dates it could consider."** `[show if: !flag.debt_repudiated && flag.debt_creditor != 'zharan' && flag.debt_creditor != 'federation']` `[flag: fiscal_payment_instruction = revised_terms_requested]`
   ↳ > **Alexander Fontes:** "I'll ask what schedule they'd consider in writing. The notice on this table still sets the due date."
4. **"Prepare a funding correction for the Senate."** `[show if: done.p2-dry-season]` `[flag: fiscal_payment_instruction = senate_estimate]`
   ↳ > **Alexander Fontes:** "I'll verify the water depot receipts and show what it would take to reimburse the districts. The Senate can consider that separately from the debt schedule."
