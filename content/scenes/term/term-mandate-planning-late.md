---
id: term-mandate-planning-late
title: "Tobias Marne — Final instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.second_budget_signed && flag.mandate_open.planning"
background: president-office
portraits: []
chapter: 6
turn: 2
---

## opening

> **Tobias Marne:** "The capital project needs its own work order. This instruction can give the planning offices staff for defined work."

1. **"Staff the Great Project office"** `[show if: !flag.initiative.great_project_works]` `[flag: mandate.great_project_works = true]`
   ↳ > **Tobias Marne:** "The office can prepare the orders. The award still needs its own authority."
2. **"Back the municipal works programme"** `[show if: !flag.initiative.municipal_works]` `[flag: mandate.municipal_works = true]`
   ↳ > **Tobias Marne:** "I’ll begin with the municipalities that have supplied a costed request."
3. **"Keep the current instructions."**
   ↳ > **Tobias Marne:** "I’ll leave the existing work on its schedule."
