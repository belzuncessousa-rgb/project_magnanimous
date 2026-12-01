---
id: region-tapira-trial-record
title: The Trial Register
kind: briefing
location: tapira
required: false
when: "done.region-tapira-trial && chapter >= 5"
background: president-office
---

⚙️ The record of the Tapira trial (education-technology dossier: the trial moves to 4.3, its record to 5.1). Unslotted: it opens from 5.1 once the trial scene has been played, so it also works for a trial held later. A water engineer of the Tapira cooperative shows the register of the first trial plots (drought-resistant seed, voted by the Senate as `tapira_trial_plot`). Earlier decision answered for: the trial itself and its vote. Who answers later: the growers' association at 5.2 (`term-tapira`: with the measurements on the register, `tapira_trial_recorded`, the planting measure costs less and the grower says why). No compass: this is a record, not a decision.

## opening

> `[if: flag.vote.tapira_trial_plot == 'passed']` **Engineer:** "The first plots are on the register. I have one reading from the inlet and a copy of the protocol for every participant."

> `[if: flag.vote.tapira_trial_plot != 'passed']` **Engineer:** "The cooperative is still using the existing water schedule. The trial has no instruction to begin."

1. **"Keep the first measurements with the register."** `[show if: flag.vote.tapira_trial_plot == 'passed']` `[flag: tapira_trial_recorded = true]` `[education RV +1 @ tapira]`
2. **"Leave a dated copy with the cooperative."**

→ END
