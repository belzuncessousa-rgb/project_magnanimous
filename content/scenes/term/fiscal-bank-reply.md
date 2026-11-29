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

Fontes lays the Fund's written answer beside the Treasury ledger. The payment notice is still clipped to the date the Treasury has been using.

> `[if: flag.fund_deferral_offer > 0]` **Alexander Fontes:** "The Fund has signed an offer to move the next principal instalment to the first payment after the handover. The interest still falls due this turn. The fee is 1.0 billion and goes on the outstanding balance when we sign. The following instalments keep their dates."

> `[if: !(flag.fund_deferral_offer > 0)]` **Alexander Fontes:** "The Fund declined to revise the dates. The letter confirms the account for the scheduled payment."

1. **"Keep the current schedule and bring me the next balance."** `[flag: fiscal_bank_instruction = current]`
   ↳ Fontes puts the reply in the Treasury file with the payment notice.
2. **"Ask counsel to go over the written terms and the next deadline."** `[flag: fiscal_bank_instruction = counsel]`
   ↳ Fontes gives counsel the agreement and keeps the payment instruction in the Treasury file.
3. **"Sign the one-instalment deferral."** `[show if: flag.fund_deferral_offer > 0]` `[flag: fiscal_bank_instruction = signed_deferral]`
   ↳ Fontes registers both signatures. Treasury will send the interest payment on the original date and put the deferred principal in the handover schedule.
