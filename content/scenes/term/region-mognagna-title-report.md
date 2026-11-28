---
id: region-mognagna-title-report
title: "The First Registered Transfer"
kind: briefing
location: mognagna
required: false
when: "flag.mognagna_title == 'voluntary'"
background: president-office
portraits: []
chapter: 7
turn: 3
---

## opening

The registrar brings the signed order and the old map. A second clerk has marked the boundary in ink. She puts a receipt beside it so the office can record who took the notice home.

The registrar confirms the signatures and the date the new title took effect. "The other two parcels were not part of this agreement."

1. **"Publish the decision and its appeal route."** `[flag: mognagna_title_report = published]`
   ? The registrar issues the notice to the affected parties.
2. **"Bring me the next costed set of claims."** `[flag: mognagna_title_report = review]`
   ? The justice officer names the staff and funds required.
3. **"Leave the current decision in force."** `[flag: mognagna_title_report = filed]`
   ? The registrar keeps the same effective record.
