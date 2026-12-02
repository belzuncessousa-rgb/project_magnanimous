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
⚙️ The ratings review and the Fund's answer, one sitting with Fontes before the final case (merged plan 6.2: HOST for `term-ratings-review`; draft 2 D: faces for a clean ledger and for arrears; great-powers-debt dossier for the gates). Three faces, any of which opens the scene. The clean ledger: principal was paid on four turns with nothing overdue, so the engine has already lowered the Fund's rate (`clean_ledger_rate`, from 4.0% to 3.6% of the balance each turn; TUNING.debt); here it is spoken, as the reward for restraint, with the warning that one missed payment ends it. Arrears: the review lists the overdue payments and says what they cost, which is the opposite line. The Fund's reply: only for a president who asked for revised dates at 6.1, and only while the Fund is still the creditor. Tone: Fontes reading a letter he is pleased with and will not say so, or one he saw coming.
⚙️ Earlier decisions answered for: how the debt was handled at 2.3 and 5.1 (paid down, left, borrowed on), and the request of 6.1 (`fiscal_payment_instruction`). Later readers: the final allocation of this turn (a signed deferral moves an instalment to the next administration), the creditor's visit at 7.1, the epilogue's Treasury line. No compass movement: this is a result.

## opening

Fontes lays two letters beside the Treasury ledger: the rating agencies' yearly review, and the post from the Fund.

> `[if: flag.clean_ledger_rate]` **Alexander Fontes:** "The review first. We have paid principal four times running and owe nobody a day. The Fund has lowered our rate. On every hundred we owe, that is 0.4 less to find each turn."

> `[if: flag.clean_ledger_rate]` **Alexander Fontes:** "One missed payment and the old rate comes back the same month. I would ask you to remember that when the final case is open."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "The review first. It lists what we owe our own suppliers and have not paid. The agencies have marked us down for it. Anything we borrow now costs more, and the hospitals' contractors have started asking for cash on delivery."

> `[if: !flag.clean_ledger_rate && !(flag.arrears > 0) && fiscal.debt_stress < 0.75]` **Alexander Fontes:** "The review first. No change. They note that we pay what falls due and nothing more."

> `[if: !flag.clean_ledger_rate && !(flag.arrears > 0) && fiscal.debt_stress >= 0.75]` **Alexander Fontes:** "The review first. They note that interest takes more of our receipts than it did when you took office. Our rate has gone up with it. Two banks have told their clients to wait before building anything here."

> `[if: flag.fiscal_payment_instruction == 'revised_terms_requested' && flag.fund_deferral_offer > 0]` **Alexander Fontes:** "The Fund has signed an offer to move the next principal instalment to the first payment after the handover. The interest still falls due this turn. The fee is 1.0 billion and goes on the outstanding balance when we sign. The following instalments keep their dates."

> `[if: flag.fiscal_payment_instruction == 'revised_terms_requested' && !(flag.fund_deferral_offer > 0)]` **Alexander Fontes:** "The Fund declined to revise the dates. The letter confirms the account for the scheduled payment."

1. **"Keep the current schedule and bring me the next balance."** `[flag: fiscal_bank_instruction = current]`
   ↳ Fontes puts both letters in the Treasury file with the payment notice.
2. **"Ask counsel to go over the written terms and the next deadline."** `[show if: flag.fiscal_payment_instruction == 'revised_terms_requested']` `[flag: fiscal_bank_instruction = counsel]`
   ↳ Fontes gives counsel the agreement and keeps the payment instruction in the Treasury file.
3. **"Sign the one-instalment deferral."** `[show if: flag.fund_deferral_offer > 0]` `[flag: fiscal_bank_instruction = signed_deferral]`
   ↳ Fontes registers both signatures. Treasury will send the interest payment on the original date and put the deferred principal in the handover schedule.
