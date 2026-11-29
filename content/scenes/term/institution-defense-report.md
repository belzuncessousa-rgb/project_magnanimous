---
id: institution-defense-report
title: The Equipment Register
kind: briefing
location: capital
required: false
when: "flag.first_budget_signed && done.p1-defense-jaguars"
background: president-office
portraits: [voss]
defense_office: true
chapter: 4
turn: 1
---

## opening

Voss brings the equipment register he mentioned in the courtyard. A pencilled note beside one of the boats gives the workshop that has it.

> `[if: flag.initiative.border_staff]` **Aldric Voss:** "The posts have been asked which crews can use the new equipment. I'll ask the quartermaster to confirm what's arrived before we issue another patrol schedule."

> `[if: !flag.initiative.border_staff]` **Aldric Voss:** "The posts are using what they have. Each workshop has sent a list of the repairs it can finish this month."

> `[if: flag.initiative.ballistics_institute]` **Aldric Voss:** "The Institute has a separate list. Its first students need a host and instructors before it can send an opening date."

1. **"Give me the confirmed deliveries and the repairs still outstanding."** `[flag: defense_report_action = equipment]`
   ? Voss marks the depot receipts the quartermaster can reconcile against the register.
2. **"Ask the Institute to confirm a host and instructors."** `[show if: flag.initiative.ballistics_institute]` `[flag: defense_report_action = institute]`
   ? Voss sends that page back to the Institute's office for a written answer.
3. **"Keep the current orders and report any confirmed change."** `[flag: defense_report_action = current]`
   ? Voss closes the register at the workshop list.
