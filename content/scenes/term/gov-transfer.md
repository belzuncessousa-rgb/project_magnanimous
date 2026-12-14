---
id: gov-transfer
title: "The school transfer window"
kind: briefing
location: ibicui
required: false
chapter: 5
turn: 2
when: "turn == 2 && (flag.initiative.basic_education && flag.initiative.public_health)"
background: president-office
portraits: [kaval]
---

## opening

Two offices have sent out forms for the same children. Both require an address and a parent's signature.

> **Helena Kaval:** "Dara's nurses already go to every primary school on our list. They can collect the transfer forms on the same visit."

> `[if: flag.control.education == 'mixed']` **Helena Kaval:** "The contract schools want a fee for handling the forms. The head teachers in the public schools can do it on their own time."

> **Helena Kaval:** "If we combine the visits, I'd pay the secretaries for the extra afternoon. Otherwise we'll keep the Saturday desk."

1. **"Keep the Saturday desk."** `[flag: school_visits = desk]`
   ↳ > **Helena Kaval:** "I'll confirm the opening hours with each school."
2. **"Pay for the afternoon and combine the visits."** `[cost: 4 FC]` `[flag: school_visits = joint]` `[education_rv +0.6 @ ibicui]` `[household +0.5 @ ibicui]`
   ↳ > **Helena Kaval:** "A parent can sign both papers at the school. That saves a trip to the district office."

→ END
