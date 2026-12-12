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

The cooperative engineer has brought the same canal map. The grower from the far end lays her water bill across a corner of it while the engineer opens the register.

> `[if: flag.vote.tapira_trial_plot == 'passed']` **Engineer:** "The Senate approved the marked plots. Here's the first reading, at the inlet, and the number of the plot it belongs to. I've left a space beside it for the reading from your end. Each grower has a copy of what we agreed to record."

> `[if: flag.vote.tapira_trial_plot == 'passed']` **Grower:** "Could you put the date beside each one? Then I can check it against the day they charged me for."

> `[if: flag.tapira_trial_held]` **Grower:** "We kept the map here, like you asked. Somebody's drawn five more plots on it in pencil. I've left them on. If they ever get a hearing I'd like the owners in the room."

> `[if: flag.vote.tapira_trial_plot != 'passed' && !flag.tapira_trial_held]` **Engineer:** "The cooperative is using the existing water schedule. There's no authority to start the trial. The growers have their usual times for the plots on the map."

1. **"Keep the first measurements with the register."** `[show if: flag.vote.tapira_trial_plot == 'passed']` `[flag: tapira_trial_recorded = true]` `[education RV +1 @ tapira]`
   ↳ The engineer dates the inlet reading and files it with the plan. The grower takes a copy to pin beside the water schedule.
2. **"Leave a dated copy with the cooperative."**
   ↳ The engineer puts a dated copy of the current return in the cooperative's file.

→ END
