---
id: term-award-2-5
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2 == 5"
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 1
---

## opening

> **Tobias Marne:** "The landings and a regular boat service need separate agreements."

1. **"Sign the work order for agreed landings."** `[show if: flag.ibira_landing != 'suspended' && flag.ibira_landing != 'revision']` `[cost: 22 FC]` `[flag: project2_awarded = 5]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"Return the estimate for revision."** `[flag: project2_held = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
3. **"Reserve the capital."** `[flag: project2_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
