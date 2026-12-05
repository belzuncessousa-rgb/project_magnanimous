---
id: term-mandate-defense
title: "Aldric Voss — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.defense"
background: president-office
portraits: []
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

## opening

> **Aldric Voss:** "The Institute is asking who can teach its first intake. The border districts want people who can keep their existing boats in service. Both need an answer before they offer anyone a post."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Aldric Voss:** "Allow 5.0 to start each programme. I can meet the continuing cost from Defense."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.defense`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Fund the Ballistics Institute"** `[show if: !flag.initiative.ballistics_institute && !flag.mandate.ballistics_institute]` `[flag: mandate.ballistics_institute = true]` `[flag: mandate_left.defense -= 1]` `→ more`
   ↳ > **Aldric Voss:** "I’ll bring you the host and the first cohort."
2. **"Modernise the border staff"** `[show if: !flag.initiative.border_staff && !flag.mandate.border_staff]` `[flag: mandate.border_staff = true]` `[flag: mandate_left.defense -= 1]` `→ more`
   ↳ > **Aldric Voss:** "I’ll ask the posts to confirm who can use the equipment."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.ballistics_institute || flag.mandate.border_staff)]` `→ END`
   ↳ > **Aldric Voss:** "I’ll leave the existing work on its schedule."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.ballistics_institute || flag.mandate.border_staff]` `→ END`
   ↳ > **Aldric Voss:** "I’ll start with what you have given me."

## more

`[if: flag.mandate_left.defense > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Aldric Voss:** "The total you signed covers both. I can take the second instruction now."

→ instructions
