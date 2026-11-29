---
id: term-mandate-defense-late
title: "Defense — Final instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.second_budget_signed && flag.mandate_open.defense"
background: president-office
portraits: []
defense_office: true
chapter: 6
turn: 2
---

## opening

> **Aldric Voss:** "The border posts and the Institute need different people. I can give you a schedule for either."

1. **"Fund the Ballistics Institute"** `[show if: !flag.initiative.ballistics_institute]` `[flag: mandate.ballistics_institute = true]`
   ↳ > **Aldric Voss:** "I’ll bring you the host and the first cohort."
2. **"Modernise the border staff"** `[show if: !flag.initiative.border_staff]` `[flag: mandate.border_staff = true]`
   ↳ > **Aldric Voss:** "I’ll ask the posts to confirm who can use the equipment."
3. **"Keep the current instructions."**
   ↳ > **Aldric Voss:** "I’ll leave the existing work on its schedule."
