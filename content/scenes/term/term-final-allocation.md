---
id: term-final-allocation
title: "Green Case: Final Allocation"
kind: briefing
location: capital
required: true
scheduled: true
order: 1
background: president-office
portraits: [fontes]
chapter: 6
turn: 2
---

## opening

> **Alexander Fontes:** "You can add to a department within the balance. The instructions you already signed stay in force."

⚙️ Final case, three skeleton lines (Claude). (1) The mid-term reserve is read here: the balance kept at 5.1 is in this case. (2) The Senate ceiling still applies, 5.0 a turn above the first budget, as at the mid-term review. (3) Before the reserve option: keeping everything in reserve starts nothing new, and ministers keep the instructions and the room they already have. Tone: Fontes closing the books, exact.

> `[if: flag.midterm_budget_reserved]` **Alexander Fontes:** "You kept the mid-term balance. It is all here."

> **Alexander Fontes:** "The Senate's ceiling still stands. This case may go 5.0 a turn above it, no more."

> **Alexander Fontes:** "If you keep it all in reserve, the ministers keep their current instructions and nothing new starts."

⚙️ The benches' list on the first page (budget dossier review 1; draft 2 D, 6.2). `party-coalition-calendar` plays before this case; what Lara answered there is read back by Fontes in money terms. Honoured: paid, and the case opens on a smaller balance. Renegotiated: part is owed to the next budget. Broken: nothing was paid and Fontes says who will remember. Also one line when principal payments are set aside (the debit from `fiscal-payment-date`).

> `[if: flag.bench_debts == 'honoured']` **Alexander Fontes:** "The benches' list is on the first page. It is paid. What you see below it is what is left."

> `[if: flag.bench_debts == 'renegotiated']` **Alexander Fontes:** "The benches' list is on the first page, with half of it struck through and a date in the next term beside the rest."

> `[if: flag.bench_debts == 'broken']` **Alexander Fontes:** "There is no benches' list in this case. The Treasury is richer by that much. Caio Mertens will tell you what it costs elsewhere."

> `[if: flag.fiscal_payment_instruction == 'principal_review']` **Alexander Fontes:** "The principal payments you ordered are set aside before anything else. The room for the departments is smaller by that amount."

> `[if: flag.fund_deferral_turn]` **Alexander Fontes:** "This allocation keeps the interest on the payment sheet. The instalment we moved is in the next administration's schedule."

1. **"Open the final allocation."** `[open: budget-final]`
2. **"Keep the balance in reserve."** `[flag: second_budget_reserved = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the balance uncommitted."
