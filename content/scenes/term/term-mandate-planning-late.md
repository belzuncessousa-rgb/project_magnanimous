---
id: term-mandate-planning-late
title: "Tobias Marne — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.planning && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: []
---

## opening

> **Tobias Marne:** "The capital project needs its own work order. This instruction can give the planning offices staff for defined work."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.planning`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

⚙️ Pace lever (Claude, skeleton; budget dossier 7b-8). This programme replaces the inert "Staff the Great Project office": an awarded Great Project opens one turn sooner while it runs. It no longer comes with an expanded Planning total. Must convey: faster works, and that the award itself is still a separate decision. Tone: Marne, practical.

1. **"Put the Great Project works on a faster schedule"** `[show if: !flag.initiative.great_project_works && !flag.mandate.great_project_works]` `[flag: mandate.great_project_works = true]` `[flag: mandate_left.planning -= 1]` `→ more`
   ↳ > **Tobias Marne:** "The works office will keep the site a turn ahead. The award still needs its own authority."
2. **"Back the municipal works programme"** `[show if: !flag.initiative.municipal_works && !flag.mandate.municipal_works]` `[flag: mandate.municipal_works = true]` `[flag: mandate_left.planning -= 1]` `→ more`
   ↳ > **Tobias Marne:** "I’ll begin with the municipalities that have supplied a costed request."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.great_project_works || flag.mandate.municipal_works)]` `→ END`
   ↳ > **Tobias Marne:** "I’ll leave the existing work on its schedule."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.great_project_works || flag.mandate.municipal_works]` `→ END`
   ↳ > **Tobias Marne:** "I’ll start with that order."

## more

`[if: flag.mandate_left.planning > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Tobias Marne:** "The total you signed covers a second instruction."

→ instructions
