---
id: term-mandate-planning-late
title: "Tobias Marne — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.planning && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: [marne]
follows: [term-midterm-allocation, term-final-allocation]   # merged by meeting (revision, December 2026): the ministers whose totals were raised come in after the green case, one after another
---

## opening

> **Tobias Marne:** "I can assign planners to the national works schedule or to the municipal estimates. Each construction contract still needs a signed work order."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Tobias Marne:** "I’ve got room for the planners on my payroll. It’ll cost 5.0 billion to set up each team."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.planning`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

⚙️ Pace lever (Claude, skeleton; budget dossier 7b-8). This programme replaces the inert "Staff the Great Project office": an awarded Great Project opens one turn sooner while it runs. It no longer comes with an expanded Planning total. Must convey: faster works, and that the award itself is still a separate decision. Tone: Marne, practical.

1. **"Put the Great Project works on a faster schedule"** `[show if: !flag.initiative.great_project_works && !flag.mandate.great_project_works]` `[flag: mandate.great_project_works = true]` `[flag: mandate_left.planning -= 1]` `→ more`
   ↳ > **Tobias Marne:** "I'll give the works office staff to bring the schedule forward. You’ll still have to approve the contract separately."
2. **"Back the municipal works programme"** `[show if: !flag.initiative.municipal_works && !flag.mandate.municipal_works]` `[flag: mandate.municipal_works = true]` `[flag: mandate_left.planning -= 1]` `→ more`
   ↳ > **Tobias Marne:** "A few town engineers have already spent their evenings pricing the repairs. I'd like those to be the first people who get a call back from us."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.great_project_works || flag.mandate.municipal_works)]` `→ END`
   ↳ > **Tobias Marne:** "I'll send the districts the dates we already have."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.great_project_works || flag.mandate.municipal_works]` `→ END`
   ↳ > **Tobias Marne:** "I’ll start with that order."

## more

`[if: flag.mandate_left.planning > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Tobias Marne:** "I could put a second team to work too. Shall I include them?"

→ instructions
