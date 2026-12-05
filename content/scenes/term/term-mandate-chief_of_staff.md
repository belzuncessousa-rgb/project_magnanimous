---
id: term-mandate-chief_of_staff
title: "Livia Harvan — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.chief_of_staff"
background: president-office
portraits: []
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

## opening

> **Livia Harvan:** "This morning a theatre company rang the Senate switchboard to ask about a grant. Then one of our own benches sent its terms to the theatre office. I'd like to be able to give each of them a name to ring."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Livia Harvan:** "Treasury wants 5.0 to open either office. I can cover the running costs on my allocation."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.chief_of_staff`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Staff the coalition office"** `[show if: !flag.initiative.coalition_office && !flag.mandate.coalition_office]` `[flag: mandate.coalition_office = true]` `[flag: mandate_left.chief_of_staff -= 1]` `→ more`
   ↳ > **Livia Harvan:** "I’ll make sure the benches know where to send their terms."
2. **"Staff the cultural fund"** `[show if: !flag.initiative.culture_fund && !flag.mandate.culture_fund]` `[flag: mandate.culture_fund = true]` `[flag: mandate_left.chief_of_staff -= 1]` `→ more`
   ↳ > **Livia Harvan:** "I’ll ask the office to report on projects actually funded."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.coalition_office || flag.mandate.culture_fund)]` `→ END`
   ↳ > **Livia Harvan:** "I’ll leave the existing work on its schedule."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.coalition_office || flag.mandate.culture_fund]` `→ END`
   ↳ > **Livia Harvan:** "I’ll start with that."

## more

`[if: flag.mandate_left.chief_of_staff > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Livia Harvan:** "The total you signed covers the second one too."

→ instructions
