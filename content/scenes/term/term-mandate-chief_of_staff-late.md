---
id: term-mandate-chief_of_staff-late
title: "Livia Harvan — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.chief_of_staff && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: []
follows: [term-midterm-allocation, term-final-allocation]   # merged by meeting (revision, December 2026): the ministers whose totals were raised come in after the green case, one after another
---

## opening

> **Livia Harvan:** "I have two things the office could take on. We can leave both pending if you prefer."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Livia Harvan:** "Either one takes a one-time 5.0 to set up. After that it runs inside the total you signed."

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
