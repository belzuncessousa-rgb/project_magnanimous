---
id: gov-hours
title: "Evening appointments"
kind: briefing
location: ibicui
required: false
chapter: 7
turn: 1
when: "turn == 1 && (flag.initiative.public_health || health@ibicui < 48 || flag.pharmacy)"
background: president-office
portraits: [dara]
---

## opening

> **Owin Dara:** "The port clinics have a gap between the end of the day shift and the first evening appointments."

> `[if: flag.pharmacy == 'follow']` **Owin Dara:** "We've already bought the second visits. The problem is finding hours people can use."

> `[if: flag.arrears > 0]` **Owin Dara:** "The Treasury still owes several providers. I can offer extra hours only where the invoice clears."

> **Owin Dara:** "The city would run one late session a week if we paid for the staff."

1. **"Keep the existing rota."** `[flag: clinic_hours = day]`
   ↳ > **Owin Dara:** "The city will keep the morning list open."
2. **"Fund the evening session."** `[cost: 5 FC]` `[flag: clinic_hours = evening]`
   ↳ > **Owin Dara:** "I'll check how many clinics actually run it in the first month."
3. **"Move appointments to the port dispensary."** `[show if: flag.labor_compact && !flag.compact_paused]` `[flag: clinic_hours = work]` `[household +0.8 @ ibicui]`
   ↳ > **Owin Dara:** "The union can take bookings at the gate. That saves a second trip."

→ END
