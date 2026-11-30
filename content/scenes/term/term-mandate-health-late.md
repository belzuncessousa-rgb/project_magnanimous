---
id: term-mandate-health-late
title: "Owin Dara — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.health && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: []
---

## opening

> **Owin Dara:** "The clinics need people on the rota. A payment can reach a household sooner. Which should my office start with?"

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Owin Dara:** "Either one takes a one-time 5.0 to start. After that it runs inside the total you signed."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.health`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Staff additional clinics"** `[show if: !flag.initiative.public_health && !flag.mandate.public_health]` `[flag: mandate.public_health = true]` `[flag: mandate_left.health -= 1]` `→ more`
   ↳ > **Owin Dara:** "I’ll ask the offices which sessions they can actually cover."
2. **"Expand household transfers"** `[show if: !flag.initiative.transfers && !flag.mandate.transfers]` `[flag: mandate.transfers = true]` `[flag: mandate_left.health -= 1]` `→ more`
   ↳ > **Owin Dara:** "The district offices can confirm who receives the payments as they go out."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.public_health || flag.mandate.transfers)]` `→ END`
   ↳ > **Owin Dara:** "I’ll leave the existing work on its schedule."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.public_health || flag.mandate.transfers]` `→ END`
   ↳ > **Owin Dara:** "I’ll start there."

## more

`[if: flag.mandate_left.health > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Owin Dara:** "The total you signed covers the other one as well."

→ instructions
