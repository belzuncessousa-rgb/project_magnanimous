---
id: term-palace-return
title: The Second Report
kind: crisis
location: capital
required: true
order: -20
background: president-office
---

## opening

`[if: flag.palace_incident_outcome == 'fatal']` `[flag: term_ending = fatal]` The afternoon schedule is still pinned to the board in the press room. A member of staff comes in through the side door and hands the spokesperson a sheet of paper.

`[if: flag.palace_incident_outcome != 'fatal']` The official brings a new report. The first one is still in your desk.

> `[if: flag.palace_incident_outcome == 'guard']` **Official:** "The review puts the Guard's intervention on the record. The rest of the inquiry is still open."

> `[if: flag.palace_incident_outcome == 'safeguard']` **Official:** "The offices have confirmed the warning they acted on. The review can publish that much."

1. **"Release the report's confirmed findings."** `[show if: !flag.term_ending]` `[flag: palace_account = public]`
2. **"Keep the report with the first one."** `[show if: !flag.term_ending]` `[flag: palace_account = private]`

→ END
