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

⚙️ The payment date (great-powers-debt dossier; merged plan 6.1, draft 2 C and D). What was borrowed comes due, in Fontes's hands. The scene reads the second debt decision of 5.1 and offers none of it again: the domestic bonds (`debt_bonds`) are a line Fontes reads, never an option here; a new main creditor (`debt_creditor` = zharan / federation) sends the notice in place of the Fund; after a repudiation the Fund's column is empty (`debt_repudiated`); after a default this scene does not play. A principal payment set here comes out of what the final green case can add: the engine debits the allocation room from 6.2 (`allocationRoom`, the paydown debit), and Fontes says so before the option. Tone: Fontes guarding the Treasury, exact, a little pleased when the ledger is clean. Who answers later: the Fund's reply or the ratings review at 6.2 (`fiscal-bank-reply`), the final allocation, the creditor's visit at 7.1.

## opening

Fontes brings the next interest notice to your office. Behind it is the last confirmation from the Fund.

> `[if: flag.debt_creditor == 'zharan']` **Alexander Fontes:** "This notice no longer comes from the Fund. Envoy Sadrah's bank holds most of what we owe. It writes shorter letters."

> `[if: flag.debt_creditor == 'federation']` **Alexander Fontes:** "This notice comes from the Federation's Treasury. They bought the Fund's paper when we refinanced. The dates are theirs now."

> `[if: flag.debt_repudiated]` **Alexander Fontes:** "The Fund's column is empty since we declared the old loans void. Nobody has sent a notice for them. Nobody lends us anything either."

> `[if: flag.debt_bonds]` **Alexander Fontes:** "The bonds we sold at home fall due to our own savers. Their coupon is on a separate page, and it is paid before anything else."

> **Alexander Fontes:** "The Treasury ledger shows the balance and the interest coming due. We can also see what an instruction to reduce principal would leave for the next turn."

> `[if: flag.debt_borrowed_amount > 0]` **Alexander Fontes:** "The balance on this notice includes what we drew. I've kept the project estimates in a separate file."

> **Alexander Fontes:** "One warning before you choose. Whatever you send to principal from now on comes out of what the final case can add to the departments next month."

1. **"Keep the current payment instructions in place."** `[flag: fiscal_payment_instruction = current]`
   ↳ > **Alexander Fontes:** "I'll keep the existing dates in the Treasury instructions and bring the next confirmed balance."
2. **"Set a principal payment for each remaining turn."** `[show if: FC > 0]` `[flag: fiscal_payment_instruction = principal_review]` `[flag: debt_policy = 1]` `[open: debt]`
3. **"Ask the Fund which revised dates it could consider."** `[show if: !flag.debt_repudiated && flag.debt_creditor != 'zharan' && flag.debt_creditor != 'federation']` `[flag: fiscal_payment_instruction = revised_terms_requested]`
   ↳ > **Alexander Fontes:** "I'll ask what schedule they'd consider in writing. The notice on this table still sets the due date."
4. **"Prepare a funding correction for the Senate."** `[show if: done.p2-dry-season]` `[flag: fiscal_payment_instruction = senate_estimate]`
   ↳ > **Alexander Fontes:** "I'll cost the correction and show which orders would have to move if the Senate approves it."
