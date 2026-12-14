---
id: gov-arrears
title: "Which invoices clear first?"
kind: briefing
location: capital
required: false
chapter: 5
turn: 2
when: "turn == 2 && (flag.arrears > 0 && !flag.term_ending)"
background: president-office
portraits: [fontes]
---

## opening

The list covers goods already supplied.

> **Alexander Fontes:** "The clinics and the public works offices have both asked to go first. I can move one group up the list."

> `[if: flag.budget.health == 'cut']` **Alexander Fontes:** "The clinics have already lost part of their allocation. A late payment makes that harder."

1. **"Pay in the order they arrived."** `[flag: invoice_order = date]`
   ↳ > **Alexander Fontes:** "I'll send the dates to both offices."
2. **"Put clinic deliveries first."** `[flag: invoice_order = health]` `[health +1 @ mognagna, ibira]` `[infrastructure -0.5 @ mognagna]`
   ↳ > **Alexander Fontes:** "The road contractor will have to wait for the next payment."
3. **"Protect the works contracts."** `[flag: invoice_order = works]` `[infrastructure +0.5 @ mognagna]` `[health -1 @ mognagna, ibira]`
   ↳ > **Alexander Fontes:** "The depots can keep the equipment they hired."
4. **"You have both sets of accounts, Alexander. You decide. And you make the calls."** `[flag: alexander_ordered = true]` `→ calls`

→ END

## calls

`[if: flag.budget.health == 'cut']` `[flag: invoice_order = health]` `[health +1 @ mognagna, ibira]` `[infrastructure -0.5 @ mognagna]`

> `[if: flag.invoice_order == 'health']` **Alexander Fontes:** "The clinics took a cut in the budget. I'll pay them first. Give me a minute to get the contractor on the phone."

`[if: flag.budget.health != 'cut']` `[flag: invoice_order = works]` `[infrastructure +0.5 @ mognagna]` `[health -1 @ mognagna, ibira]`

> `[if: flag.invoice_order == 'works']` **Alexander Fontes:** "We're paying rent on those graders every day they sit there. I'll clear the works invoices and call the clinics."

→ END
