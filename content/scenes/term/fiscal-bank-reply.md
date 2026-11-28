---
id: fiscal-bank-reply
title: "The Bank’s Answer"
kind: briefing
location: capital
required: false
background: president-office
portraits: [fontes]
chapter: 6
turn: 2
when: "flag.fiscal_payment_instruction == 'revised_terms_requested'"
---

## opening

Fontes lays the Fund's written answer beside the Treasury ledger. The payment notice is still clipped to the date the Treasury has been using.

> **Alexander Fontes:** "The Fund has declined to revise the dates. The next amount is due under the current schedule. Their letter confirms the account where it should go."

1. **"Keep the current schedule and bring me the next balance."** `[flag: fiscal_bank_instruction = current]`
   ? Fontes puts the reply in the Treasury file with the payment notice.
2. **"Ask counsel to go over the written terms and the next deadline."** `[flag: fiscal_bank_instruction = counsel]`
   ? Fontes gives counsel the agreement and keeps the payment instruction in the Treasury file.
