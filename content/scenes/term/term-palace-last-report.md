---
id: term-palace-last-report
title: The Palace Statement
kind: crisis
location: capital
required: true
order: -20
background: president-office
---

## opening

`[if: flag.palace_incident_outcome == 'fatal']` `[flag: term_ending = fatal]` An aide carries two envelopes to the microphone in the press room. She opens the first and smooths the statement out on the lectern. The announcement of the succession will follow.

> `[if: flag.palace_incident_outcome != 'fatal']` **Official:** "The diary office has reached the people whose meetings were cancelled. The date we can give them is on this sheet. Questions about the incident still go to the review."

→ END
