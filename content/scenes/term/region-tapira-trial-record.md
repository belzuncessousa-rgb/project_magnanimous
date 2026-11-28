---
id: region-tapira-trial-record
title: The Trial Register
kind: briefing
location: tapira
chapter: 7
turn: 2
required: false
when: "done.region-tapira-trial"
background: president-office
---

## opening

> `[if: flag.vote.tapira_trial_plot == 'passed']` **Engineer:** "The first plots are on the register. I have one reading from the inlet and a copy of the protocol for every participant."

> `[if: flag.vote.tapira_trial_plot != 'passed']` **Engineer:** "The cooperative is still using the existing water schedule. The trial has no instruction to begin."

1. **"Keep the first measurements with the register."** `[show if: flag.vote.tapira_trial_plot == 'passed']` `[flag: tapira_trial_recorded = true]` `[education RV +1 @ tapira]`
2. **"Leave a dated copy with the cooperative."**

→ END
