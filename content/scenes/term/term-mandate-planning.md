---
id: term-mandate-planning
title: "Tobias Marne — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.planning"
background: president-office
portraits: []
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

## opening

Marne sets two folders on the desk beside the signed totals. A culvert drawing sticks out of the thinner one. He slides it back inside before he opens the other.

> **Tobias Marne:** "The towns have sent prices and drawings for repairs they could manage locally. The other folder is staff for the Great Project. I'd put engineers on the surveys and inspections early, so those are ready when the contract office needs them."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Tobias Marne:** "It costs 5.0 from the Treasury to set up each team. The running costs are in the department total you signed."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.planning`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

⚙️ Pace lever (Claude, skeleton; budget dossier 7b-8). This programme replaces the inert "Staff the Great Project office": an awarded Great Project opens one turn sooner while it runs. It no longer comes with an expanded Planning total. Must convey: faster works, and that the award itself is still a separate decision. Tone: Marne, practical.

1. **"Put the Great Project works on a faster schedule"** `[show if: !flag.initiative.great_project_works && !flag.mandate.great_project_works]` `[flag: mandate.great_project_works = true]` `[flag: mandate_left.planning -= 1]` `→ more`
   ↳ > **Tobias Marne:** "I'll have the works office get the surveys and inspections ready sooner. Once there's a signed work order, that preparation can bring the opening date forward."
2. **"Back the municipal works programme"** `[show if: !flag.initiative.municipal_works && !flag.mandate.municipal_works]` `[flag: mandate.municipal_works = true]` `[flag: mandate_left.planning -= 1]` `→ more`
   ↳ Marne pulls the culvert drawing back out of the folder.
   ↳ > **Tobias Marne:** "I'll start with the towns that sent figures. We'll check what their crews can take on before we approve the requests."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.great_project_works || flag.mandate.municipal_works)]` `→ END`
   ↳ > **Tobias Marne:** "I'll tell the towns their requests are still with Planning. The engineers can keep the survey dates they already have."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.great_project_works || flag.mandate.municipal_works]` `→ END`
   ↳ `[if: flag.mandate.great_project_works]` > **Tobias Marne:** "I'll call the engineers in first and keep the towns' requests here for the next review."
   ↳ `[if: flag.mandate.municipal_works]` > **Tobias Marne:** "I'll write to the towns first. The federal survey team can stay on its present schedule."

## more

`[if: flag.mandate_left.planning > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Tobias Marne:** "The department can run the other team as well on the total you signed. We can settle that while I've got both folders here."

→ instructions
