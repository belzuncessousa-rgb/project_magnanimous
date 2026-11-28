---
id: region-tapira-monitoring
title: "The Water Below the Works"
kind: briefing
location: tapira
required: false
when: "(flag.project1_operating == 1 || flag.project2_operating == 1) && done.term-tapira-results"
background: president-office
portraits: []
chapter: 7
turn: 3
---

## opening

At the irrigation office, an engineer is checking a delivery against a book that still has last season's figures in it. A grower waits by the counter while she finds the address on his application.

> **Engineer:** “He's asking when he can draw water again. I can give him the hours for the upper intake. This report is about the one farther down.”

Lara reads the heading. The measurements come from two districts. The engineer asks whether both offices received the same version.

> **Engineer:** "Both stations show a change. We have not established where it came from. The growers still need to know what they can use this week."

1. **"Give the users the confirmed restrictions and hours."** `[flag: tapira_water_notice = posted]`
   ? > **Engineer:** "I will tell them when we expect to check again. The upstream office can give us its own dates."
2. **"Share the two districts' reports and keep monitoring."** `[flag: tapira_water_notice = monitoring]`
   ? The engineer records where each report has gone.
