---
id: term-mandate-justice-late
title: "Renata Salgado — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.justice && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: []
follows: [term-midterm-allocation, term-final-allocation]   # merged by meeting (revision, December 2026): the ministers whose totals were raised come in after the green case, one after another
---

## opening

> **Renata Salgado:** "Tell me what work you want the additional capacity to do. The terms will have to leave room for an independent decision."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Renata Salgado:** "Each of them takes a one-time 5.0 to set up. After that it runs inside the total you signed."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.justice`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Strengthen judicial capacity"** `[show if: !flag.initiative.judicial && !flag.mandate.judicial]` `[flag: mandate.judicial = true]` `[flag: mandate_left.justice -= 1]` `→ more`
   ↳ > **Renata Salgado:** "I’ll give the regional offices people who can examine the referrals."
2. **"Staff the anti-corruption department"** `[show if: !flag.initiative.anticorruption && !flag.mandate.anticorruption]` `[flag: mandate.anticorruption = true]` `[flag: mandate_left.justice -= 1]` `→ more`
   ↳ > **Renata Salgado:** "I’ll set out the department’s reporting terms."
3. **"Open compact negotiations"** `[show if: !flag.initiative.labor_compact && !flag.mandate.labor_compact]` `[flag: mandate.labor_compact = true]` `[flag: mandate_left.justice -= 1]` `→ more`
   ↳ > **Renata Salgado:** "I’ll ask the workers and employers whether they will come."
4. **"Keep the current instructions."** `[show if: !(flag.mandate.judicial || flag.mandate.anticorruption || flag.mandate.labor_compact)]` `→ END`
   ↳ > **Renata Salgado:** "I’ll leave the existing work on its schedule."
5. **"Leave the other instructions as they are."** `[show if: flag.mandate.judicial || flag.mandate.anticorruption || flag.mandate.labor_compact]` `→ END`
   ↳ > **Renata Salgado:** "I’ll begin with the instruction I have."

## more

`[if: flag.mandate_left.justice > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Renata Salgado:** "The total you signed leaves room for another instruction."

→ instructions
