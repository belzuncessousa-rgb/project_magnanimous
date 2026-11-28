---
id: term-case
title: "The Committee’s Request"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.crisis_avros && flag.corruption >= 3"
background: president-office
portraits: [salgado]
chapter: 7
turn: 3
---

## opening

> **Renata Salgado:** "The committee has sent a request for particular records. It has to decide from the record it receives."

1. **"Submit the authorized records."** `[flag: hearing_requested = true]`
   ↳ > **Renata Salgado:** "The clerk will receipt what we send. The rest still has its own protection."
2. **"Answer through counsel."** `[flag: hearing_requested = true]` `[flag: hearing_counsel = true]`
   ↳ > **Renata Salgado:** "I’ll give counsel the scope of the request and the current rules."
