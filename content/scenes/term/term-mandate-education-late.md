---
id: term-mandate-education-late
title: "Nadia Daes — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.education && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: []
---

## opening

> **Helena Kaval:** "The schools have sent their vacancies. The research offices have sent their own requests."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Helena Kaval:** "Either one takes a one-time 5.0 to start. After that it runs inside the total you signed."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.education`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Expand basic education"** `[show if: !flag.initiative.basic_education && !flag.mandate.basic_education]` `[flag: mandate.basic_education = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I’ll start with the schools that can fill the posts."
2. **"Fund research and higher education"** `[show if: !flag.initiative.higher_ed && !flag.mandate.higher_ed]` `[flag: mandate.higher_ed = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I’ll ask the host to confirm what it can staff."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.basic_education || flag.mandate.higher_ed)]` `→ END`
   ↳ > **Helena Kaval:** "I’ll leave the existing work on its schedule."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.basic_education || flag.mandate.higher_ed]` `→ END`
   ↳ > **Helena Kaval:** "I’ll start with that one."

## more

`[if: flag.mandate_left.education > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Helena Kaval:** "The total you signed covers the other request as well."

→ instructions
