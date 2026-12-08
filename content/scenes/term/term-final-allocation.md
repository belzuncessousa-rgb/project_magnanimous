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

Fontes sets the green case between you with the ministry totals open to the signature page. Each department's current budget is printed beside the space where an increase would go.

> **Alexander Fontes:** "Here are the budgets you signed. We can still raise them if we can cover the extra cost right through to the end of the term. Anything you leave as it is will carry on under the instructions you've already given."

⚙️ The final case reads the cash still available and applies both 5.0-per-turn allowances above the Senate ceiling (`senateAuthority`). Keeping the balance leaves all signed departmental instructions in force.

> `[if: flag.midterm_budget_reserved]` **Alexander Fontes:** "You kept the mid-term balance in reserve. The first page shows what's still free after the orders we've signed since."

> **Alexander Fontes:** "Each review allows 5.0 a turn above the ceiling the Senate approved. This page counts both and shows what the Treasury can actually cover."

> `[if: flag.fund_conditions]` **Alexander Fontes:** "The Fund's terms still bar any rise to an expanded total. The departments already there can keep their budgets."

⚙️ The benches' list on the first page (budget dossier review 1; draft 2 D, 6.2). `party-coalition-calendar` plays before this case; what Lara answered there is read back by Fontes in money terms. Honoured: paid, and the case opens on a smaller balance. Renegotiated: part is owed to the next budget. Broken: nothing was paid and Fontes says who will remember. Also one line when principal payments are set aside (the debit from `fiscal-payment-date`).

> `[if: flag.bench_debts == 'honoured' && flag.bench_debts_quiet]` **Alexander Fontes:** "We've already paid the district transfers. They're included in this total. If you turn to the page for the coalition, you'll see we haven't paid a settlement."

> `[if: flag.bench_debts == 'honoured' && !flag.bench_debts_quiet]` **Alexander Fontes:** "The benches' list is on the first page. It is paid as agreed. The balance already reflects what Treasury spent."

> `[if: flag.bench_debts == 'renegotiated']` **Alexander Fontes:** "Mertens has carried the benches' list over to the first budget of the next term. Nothing on it comes out of this balance."

> `[if: flag.bench_debts == 'broken']` **Alexander Fontes:** "The money the benches asked for is still in the balance. Mertens has kept their demands on his list."

> `[if: flag.fiscal_payment_instruction == 'principal_review']` **Alexander Fontes:** "I've allowed for the payments you told us to make against the principal. This is how much that leaves us for the ministries."

> `[if: flag.fund_deferral_turn]` **Alexander Fontes:** "The interest is still on this payment sheet. The one principal instalment we deferred is on the next administration's schedule."

> **Alexander Fontes:** "If you keep the balance in reserve, nothing new starts. Each department carries on at its signed total."

> `[if: flag.education_restore_promise && !flag.kaval_resigned && flag.budget.education != 'regular' && flag.budget.education != 'high']` **Alexander Fontes:** "You promised Minister Kaval a minimum for Education at this review. The district is waiting for that figure before it offers the teacher's post. If you keep the reserve, I'll have to send her the same total she has now."

1. **"Open the final allocation."** `[open: budget-final]`
2. **"Keep the balance in reserve."** `[flag: second_budget_reserved = true]`
   ↳ > **Alexander Fontes:** "I'll send the departments the totals they can work to and keep the balance available."
