---
id: term-mandate-chief_of_staff-late
title: "Livia Harvan — Final instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.second_budget_signed && flag.mandate_open.chief_of_staff"
background: president-office
portraits: []
chapter: 6
turn: 2
---

## opening

> **Livia Harvan:** "I have two things the office could take on. We can leave both pending if you prefer."

1. **"Staff the coalition office"** `[show if: !flag.initiative.coalition_office]` `[flag: mandate.coalition_office = true]`
   ↳ > **Livia Harvan:** "I’ll make sure the benches know where to send their terms."
2. **"Staff the cultural fund"** `[show if: !flag.initiative.culture_fund]` `[flag: mandate.culture_fund = true]`
   ↳ > **Livia Harvan:** "I’ll ask the office to report on projects actually funded."
3. **"Keep the current instructions."**
   ↳ > **Livia Harvan:** "I’ll leave the existing work on its schedule."
