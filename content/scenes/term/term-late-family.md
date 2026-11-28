---
id: term-late-family
title: "Saturday Lunch"
kind: briefing
location: ibicui
required: false
scheduled: true
when: "done.p2-celia"
background: president-office
portraits: [celia]
chapter: 7
turn: 2
---

## opening

The door to the kitchen is held open with one of the chairs. Celia calls from the back room.

> **Celia Vento:** "If you’ve come to see whether we have enough chairs, we don’t. You can take mine until your father remembers where he put the other one."

1. **"Stay and help set the table."** `[flag: late_family_visit = true]` `[celia loyalty +1]`
   ↳ > **Celia Vento:** "The plates are in the cupboard. Leave room for whoever comes in last."
2. **"Ask to come back another day."** `[flag: late_family_visit = deferred]`
   ↳ > **Celia Vento:** "Call me before you leave the office. I’ll tell you whether we’re here."
