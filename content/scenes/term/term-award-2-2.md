---
id: term-award-2-2
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2 == 2"
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 1
---

## opening

> **Tobias Marne:** "The host can take the first intake if the industry placements are confirmed."

1. **"Sign the work order."** `[cost: 50 FC]` `[flag: project2_awarded = 2]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"Return the estimate for revision."** `[flag: project2_held = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
3. **"Reserve the capital."** `[flag: project2_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
