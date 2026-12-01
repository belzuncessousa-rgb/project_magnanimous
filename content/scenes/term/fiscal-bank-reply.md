---
id: fiscal-bank-reply
title: "The Bank’s Answer"
kind: briefing
location: capital
required: false
order: 0
background: president-office
portraits: [fontes]
chapter: 6
turn: 2
when: "flag.fiscal_payment_instruction == 'revised_terms_requested'"
---

## opening

⚙️ Clean-ledger face, to be written at the scene stage (Claude, note only; merged proposal D, 6.2, and economy-market S5). The engine already pays the reward: when principal has been paid on four turns with nothing overdue, `flag.clean_ledger_rate` is set and the Fund's rate per turn falls from 4.0% to 3.6% of the balance (TUNING.debt.cleanLedgerTurns, cleanLedgerDiscount); any overdue payment loses it. This scene is where it will be spoken: widen the `when` to include `flag.clean_ledger_rate` and give Fontes one line saying, in money, what the lower rate saves each turn and that one missed payment ends it. The arrears face is the opposite line. Tone: Fontes reading a letter he is pleased with and will not say so.

Fontes lays the Fund's written answer beside the Treasury ledger. The payment notice is still clipped to the date the Treasury has been using.

> `[if: flag.fund_deferral_offer > 0]` **Alexander Fontes:** "The Fund has signed an offer to move the next principal instalment to the first payment after the handover. The interest still falls due this turn. The fee is 1.0 billion and goes on the outstanding balance when we sign. The following instalments keep their dates."

> `[if: !(flag.fund_deferral_offer > 0)]` **Alexander Fontes:** "The Fund declined to revise the dates. The letter confirms the account for the scheduled payment."

1. **"Keep the current schedule and bring me the next balance."** `[flag: fiscal_bank_instruction = current]`
   ↳ Fontes puts the reply in the Treasury file with the payment notice.
2. **"Ask counsel to go over the written terms and the next deadline."** `[flag: fiscal_bank_instruction = counsel]`
   ↳ Fontes gives counsel the agreement and keeps the payment instruction in the Treasury file.
3. **"Sign the one-instalment deferral."** `[show if: flag.fund_deferral_offer > 0]` `[flag: fiscal_bank_instruction = signed_deferral]`
   ↳ Fontes registers both signatures. Treasury will send the interest payment on the original date and put the deferred principal in the handover schedule.
