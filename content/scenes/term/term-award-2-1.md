---
id: term-award-2-1
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2 == 1 && flag.taua_second_scope == 'yard' && !flag.project2_held"
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 1
---

## opening

> **Tobias Marne:** "The contract has the same boundary as the council's signed map. The third landing stays outside the work order."

1. **"Sign the work order for the cleared yard."** `[cost: 65 FC]` `[flag: project2_awarded = 1]` `[flag: taua_award_scope = yard]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"Return the estimate for revision."** `[flag: project2_held = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
3. **"Reserve the capital."** `[flag: project2_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
