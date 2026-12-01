---
id: region-tapira-trial
title: The Trial Plot
kind: briefing
location: tapira
chapter: 4
turn: 3
required: false
when: "flag.initiative.higher_ed || flag.strawberry_research || flag.planting_order || flag.tech_partner == 'federation' || flag.tech_partner == 'zharan' || flag.tech_partner == 'veldmoor' || flag.veldmoor_exchange == 'accepted'"
background: president-office
---

⚙️ The transgenic trial in Tapira (education dossier; draft 2 D: the trial at 4.3, its record at 5.1, so that it comes before the drought response of 5.2 and the planting can be cheaper for it). A world scene with one decision: whether the limited trial goes to the Senate. The grower wants to know who measures the water at her end of the canal; the engineer wants a protocol nobody can accuse. Earlier decisions answered for: where the knowledge came from. Research funded at home (`initiative.higher_ed`, `strawberry_research`): the university measures. A technology partner (`tech_partner`): the seed is licensed and the licence says who owns the readings. The twenty in Veldmoor (`veldmoor_exchange == 'accepted'`) or the Academy (`tech_partner == 'veldmoor'`): two of them wrote the protocol. Who answers later: the engineer at the register (`region-tapira-trial-record`), the cooperative in the drought (`term-tapira`, 5.2, through `tapira_trial_recorded`). No compass mark: the vote is on a protocol, not on a direction.

## opening

The engineer puts a marked map beside the cooperative's proposed trial. A grower draws a line with her finger from the intake to the last plot.

> **Grower:** "Who measures what we actually get at this end?"

> **Engineer:** "The university will measure the water, and farm workers can file their own report. These are the only plots covered by the draft."

> `[if: flag.tech_partner == 'federation' || flag.tech_partner == 'zharan']` **Engineer:** "The seed is licensed from the partner's laboratory. The licence says the readings are shared with them. The cooperative should hear that from us."

> `[if: flag.tech_partner == 'veldmoor' || flag.veldmoor_exchange == 'accepted']` **Engineer:** "Two of the researchers who went to Veldmoor wrote this protocol. They sent it with a note: publish every reading, including the bad ones."

> `[if: flag.initiative.higher_ed && !flag.tech_partner]` **Engineer:** "The seed line is the university's own. It took the research budget of the first year to get it this far."

1. **"Submit the limited trial to the Senate."** `[vote: tapira_trial_plot]`
2. **"Keep the proposal at the cooperative for now."** `[flag: tapira_trial_held = true]`

→ END
