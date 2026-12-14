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

→ END
