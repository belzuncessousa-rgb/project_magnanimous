---
id: term-award-1-6
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project == 6 && !flag.project1_held"
background: president-office
portraits: [marne, fontes]
chapter: 3
turn: 3
---

## opening

> **Tobias Marne:** "The survey lists the streets that can be connected first. The contract still has to cover that work."

1. **"Sign the work order."** `[cost: 20 FC]` `[flag: project1_awarded = 6]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"Return the estimate for revision."** `[flag: project1_held = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
3. **"Reserve the capital."** `[flag: project1_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
