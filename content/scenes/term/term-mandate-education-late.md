---
id: term-mandate-education-late
title: "Nadia Daes — Final instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.second_budget_signed && flag.mandate_open.education"
background: president-office
portraits: []
chapter: 6
turn: 2
---

## opening

> **Helena Kaval:** "The schools have sent their vacancies. The research offices have sent their own requests."

1. **"Expand basic education"** `[show if: !flag.initiative.basic_education]` `[flag: mandate.basic_education = true]`
   ↳ > **Helena Kaval:** "I’ll start with the schools that can fill the posts."
2. **"Fund research and higher education"** `[show if: !flag.initiative.higher_ed]` `[flag: mandate.higher_ed = true]`
   ↳ > **Helena Kaval:** "I’ll ask the host to confirm what it can staff."
3. **"Keep the current instructions."**
   ↳ > **Helena Kaval:** "I’ll leave the existing work on its schedule."
