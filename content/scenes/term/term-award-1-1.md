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

> **Tobias Marne:** "The title office cleared the old loading yard. Tuyú brought the two communities' signed access terms for that parcel. The third landing still has a hearing to come, so its road stays off this order."

1. **"Sign the work order for the cleared yard."** `[cost: 61 FC]` `[flag: project1_awarded = 1]` `[flag: taua_award_scope = yard]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"Return the estimate for revision."** `[flag: project1_held = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
3. **"Reserve the capital."** `[flag: project1_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
