---
id: term-mandate-intelligence-late
title: "Darian Kesht — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.intelligence && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: [kesht]
follows: [term-midterm-allocation, term-final-allocation]   # merged by meeting (revision, December 2026): the ministers whose totals were raised come in after the green case, one after another
---

## opening

> **Darian Kesht:** "I've brought two requests for staff, one for the foreign brief and one for the domestic files. Each needs its own written remit."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Darian Kesht:** "I’ll need 5.0 billion to set up each unit. My budget covers the staff."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.intelligence`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Staff the foreign shielding unit"** `[show if: !flag.initiative.foreign_shielding && !flag.mandate.foreign_shielding]` `[flag: mandate.foreign_shielding = true]` `[flag: mandate_left.intelligence -= 1]` `→ more`
   ↳ > **Darian Kesht:** "I'll put the assignment in the register and send the first written brief to your office."
2. **"Staff the domestic monitoring unit"** `[show if: !flag.initiative.domestic_monitoring && !flag.mandate.domestic_monitoring]` `[flag: mandate.domestic_monitoring = true]` `[flag: mandate_left.intelligence -= 1]` `→ more`
   ↳ > **Darian Kesht:** "Renata gets the first copy. I want the analyst who opens a file on Monday to know whose authority she's acting under."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.foreign_shielding || flag.mandate.domestic_monitoring)]` `→ END`
   ↳ > **Darian Kesht:** "The current briefs stay with the people already responsible for them."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.foreign_shielding || flag.mandate.domestic_monitoring]` `→ END`
   ↳ > **Darian Kesht:** "I’ll open the file you named."

## more

`[if: flag.mandate_left.intelligence > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Darian Kesht:** "I can afford to staff the other team as well. Do you want them to start now?"

→ instructions
