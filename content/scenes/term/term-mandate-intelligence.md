---
id: term-mandate-intelligence
title: "Darian Kesht — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.intelligence"
background: president-office
portraits: []
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

## opening

> **Darian Kesht:** "If a ministry brings me a report about a foreign service, I need someone who can check the source. The domestic desk handles a different question. Before it takes a case, the staff need to know what they have authority to examine."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Darian Kesht:** "Each desk costs 5.0 to open. Its staff are in the total you've already signed."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.intelligence`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Staff the foreign shielding unit"** `[show if: !flag.initiative.foreign_shielding && !flag.mandate.foreign_shielding]` `[flag: mandate.foreign_shielding = true]` `[flag: mandate_left.intelligence -= 1]` `→ more`
   ↳ > **Darian Kesht:** "I’ll begin with what our own offices can corroborate."
2. **"Staff the domestic monitoring unit"** `[show if: !flag.initiative.domestic_monitoring && !flag.mandate.domestic_monitoring]` `[flag: mandate.domestic_monitoring = true]` `[flag: mandate_left.intelligence -= 1]` `→ more`
   ↳ > **Darian Kesht:** "I’ll give the team the limits of what it can ask for."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.foreign_shielding || flag.mandate.domestic_monitoring)]` `→ END`
   ↳ > **Darian Kesht:** "I’ll leave the existing work on its schedule."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.foreign_shielding || flag.mandate.domestic_monitoring]` `→ END`
   ↳ > **Darian Kesht:** "I’ll open the file you named."

## more

`[if: flag.mandate_left.intelligence > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Darian Kesht:** "The total you signed leaves room for the other file."

→ instructions
