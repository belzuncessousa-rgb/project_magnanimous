---
id: term-award-2-3
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2 == 3"
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 1
---

## opening

> **Tobias Marne:** "The first works would reach only part of the area. The current relief deliveries have to continue."

1. **"Sign the work order."** `[cost: 24 FC]` `[flag: project2_awarded = 3]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"Return the estimate for revision."** `[flag: project2_held = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
3. **"Reserve the capital."** `[flag: project2_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
