---
id: region-tapira-trial
title: The Trial Plot
kind: briefing
location: tapira
chapter: 7
turn: 1
required: false
when: "done.term-tapira && (flag.initiative.higher_ed || flag.strawberry_research || flag.planting_order)"
background: president-office
---

## opening

The engineer puts a marked map beside the cooperative's proposed trial. A grower draws a line with her finger from the intake to the last plot.

> **Grower:** "Who measures what we actually get at this end?"

> **Engineer:** "The university will measure the water, and farm workers can file their own report. These are the only plots covered by the draft."

1. **"Submit the limited trial to the Senate."** `[vote: tapira_trial_plot]`
2. **"Keep the proposal at the cooperative for now."** `[flag: tapira_trial_held = true]`

→ END
