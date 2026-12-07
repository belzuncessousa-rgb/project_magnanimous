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

`[if: flag.palace_incident_outcome == 'fatal']` `[flag: term_ending = fatal]` In the press room an aide puts the statement beside the microphone and takes the family contact sheet back to the desk. There is a second envelope for the notice about who takes office.

> `[if: flag.palace_incident_outcome != 'fatal']` **Official:** "The diary office has reached the people whose meetings were cancelled. The date we can give them is on this sheet. Questions about the incident still go to the review."

→ END
