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

`[if: flag.palace_incident_outcome == 'fatal']` `[flag: term_ending = fatal]` The staff have cleared the press room. On the table at the front is a statement in a sealed envelope.

> `[if: flag.palace_incident_outcome != 'fatal']` **Official:** "The people whose meetings were cancelled have been told when they can come back. The incident is still under review."

→ END
