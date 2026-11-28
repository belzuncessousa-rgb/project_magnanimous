---
id: term-hearing
title: "The Hearing"
kind: briefing
location: capital
required: true
scheduled: true
when: "flag.hearing_requested"
order: 0
background: president-office
portraits: [salgado]
chapter: 8
turn: 1
---

## opening

> **Renata Salgado:** "The proceeding doesn’t transfer the office on its own. You can answer the exhibits or file a resignation on the stated terms."

1. **"Answer the evidence at the hearing."** `[flag: hearing_answered = true]`
   ↳ > **Renata Salgado:** "I’ll send you the same exhibits the committee has."
2. **"Sign the notice of resignation."** `[flag: term_ending = resigned]`
   ↳ > **Renata Salgado:** "I’ll give the clerk the effective time and the name of the office entitled to receive it."
