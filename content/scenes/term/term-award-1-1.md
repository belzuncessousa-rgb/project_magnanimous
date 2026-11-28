---
id: term-award-1-1
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project == 1 && done.p2-site-taua && flag.taua_parallel_review && !flag.project1_held"
background: president-office
portraits: [marne, fontes]
chapter: 3
turn: 3
---

## opening

> **Tobias Marne:** "The survey can tell us where the work could begin. It can’t tell us what the communities will agree to."

1. **"Sign the work order."** `[cost: 36 FC]` `[flag: project1_awarded = 1]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"Return the estimate for revision."** `[flag: project1_held = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
3. **"Reserve the capital."** `[flag: project1_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
