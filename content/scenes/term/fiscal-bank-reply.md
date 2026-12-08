---
id: fiscal-bank-reply
title: "The Bank’s Answer"
kind: briefing
location: capital
required: false
order: -2
background: president-office
portraits: [fontes]
chapter: 6
turn: 2
when: "!flag.debt_default && (flag.fiscal_payment_instruction == 'revised_terms_requested' || flag.clean_ledger_rate || flag.arrears > 0 || fiscal.debt_stress >= 0.75)"
---

⚙️ Economy pass, December 2026: the review is now true in the engine. The debt meter (src/core/fiscal.ts) raises the rate, lowers business confidence and investment and every state's order and approval while interest takes more of the receipts than on inauguration day, and overdue bills count double on it; a fourth face opens the scene for a government whose meter stands above the inherited share with nothing overdue (`fiscal.debt_stress`).
⚙️ The ratings review and the Fund's answer share a sitting before the final case (6.2). The clean ledger discount (`clean_ledger_rate`) saves 0.4 per hundred of the balance each turn after four turns with a principal payment and nothing overdue. Other reports cover arrears or debt stress. The Fund reply follows a request for revised dates at 6.1. A positive offer can defer one principal payment while interest and subsequent payments retain their dates.
⚙️ Earlier decisions answered for: how the debt was handled at 2.3 and 5.1 (paid down, left, borrowed on), and the request of 6.1 (`fiscal_payment_instruction`). Later readers: the final allocation of this turn (a signed deferral moves an instalment to the next administration), the creditor's visit at 7.1, the epilogue's Treasury line. No compass movement: this is a result.

## opening

Fontes opens the rating agencies' review at the page marked with a paper clip. The payment calendar is still in his file.

> `[if: flag.clean_ledger_rate]` **Alexander Fontes:** "We've paid down the principal four times and we're up to date on every bill. They've cut our rate. That saves us four tenths on every hundred we owe each time we pay interest."

> `[if: flag.clean_ledger_rate]` **Alexander Fontes:** "If a bill falls overdue, we lose that reduction. I've carried the due dates into the final case."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "The agencies have marked us down for the bills we've left overdue. I have a letter from a hospital supplier here. They'll send the next delivery against cleared funds."

> `[if: !flag.clean_ledger_rate && !(flag.arrears > 0) && fiscal.debt_stress < 0.75]` **Alexander Fontes:** "The rating holds. The review has the ledger up to date."

> `[if: !flag.clean_ledger_rate && !(flag.arrears > 0) && fiscal.debt_stress >= 0.75]` **Alexander Fontes:** "The agencies are looking at how much interest takes out of every hundred we collect. It's more than when you came in. Lenders charge us for that even with the bills paid on time."

> `[if: flag.fiscal_payment_instruction == 'revised_terms_requested' && flag.fund_deferral_offer > 0]` **Alexander Fontes:** "The Fund has signed. If you sign too, we'll pay just the interest this time. They'll add the principal we were due to pay to the first bill after the handover. All the other dates stay the same. The moment you sign, we owe another billion in fees."

> `[if: flag.fiscal_payment_instruction == 'revised_terms_requested' && !(flag.fund_deferral_offer > 0)]` **Alexander Fontes:** "The Fund has written back to keep the dates as they are. The account for the next payment is in the letter."

1. **"Keep the current schedule and bring me the next balance."** `[flag: fiscal_bank_instruction = current]`
   ↳ Fontes clips the payment calendar back into the file.
2. **"Ask counsel to go over the written terms and the next deadline."** `[show if: flag.fiscal_payment_instruction == 'revised_terms_requested']` `[flag: fiscal_bank_instruction = counsel]`
   ↳ Fontes sends counsel a copy of the Fund's letter. The signed payment schedule stays in force.
3. **"Sign the one-instalment deferral."** `[show if: flag.fund_deferral_offer > 0]` `[flag: fiscal_bank_instruction = signed_deferral]`
   ↳ Fontes registers both signatures. Treasury will send the interest payment on the original date and put the deferred principal in the handover schedule.
