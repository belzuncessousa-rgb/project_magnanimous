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

The cooperative's engineer sets a map beside the proposed trial. A grower follows the canal with her finger to the plot at the far end. She has brought her irrigation bill and puts it on the corner of the map to hold it flat.

> **Grower:** "Who measures what we actually get at this end?"

> **Engineer:** "The university would take the readings at both ends. The people who work the plots can file their own account with the cooperative. The draft covers only the plots marked here."

> `[if: flag.tech_partner == 'federation' || flag.tech_partner == 'zharan']` **Engineer:** "The seed is licensed from the partner's laboratory for the trial. Its licence gives that laboratory a copy of the readings. The agreement on who measures and reports them is here in the protocol."

> `[if: flag.veldmoor_exchange == 'accepted']` **Engineer:** "Two of the researchers who went to Veldmoor wrote this protocol with us. Their note asks that we publish every reading, including the bad ones."

> `[if: flag.tech_partner == 'veldmoor' && flag.veldmoor_exchange != 'accepted']` **Engineer:** "The university worked through the Academy programme on the protocol. The draft calls for publication of all the readings."

> `[if: flag.initiative.higher_ed && flag.tech_partner != 'federation' && flag.tech_partner != 'zharan']` **Engineer:** "The seed line comes from our university. Its first-year research budget paid for the work so far."

> **Grower:** "Then the new rules would start here, if the Senate approves it. I'll leave the rest of our water schedule where it is."

1. **"Submit the limited trial to the Senate."** `[vote: tapira_trial_plot]`
   ↳ The map and the reporting terms go in the record with the text put to the Senate.
2. **"Keep the proposal at the cooperative for now."** `[flag: tapira_trial_held = true]`
   ↳ The grower takes her bill off the map. The engineer files the proposal with the cooperative's current schedule.

→ END
