---
id: term-mandate-justice-late
title: "Justice — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.justice && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: [salgado]
follows: [term-midterm-allocation, term-final-allocation]   # merged by meeting (revision, December 2026): the ministers whose totals were raised come in after the green case, one after another
---

## opening

> **Renata Salgado:** "Where do you want the new staff? I can use them on the backlog of cases, put them to work reviewing public contracts or send them to negotiate with the employers and unions."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Renata Salgado:** "Each team costs 5.0 billion to set up. Their salaries come out of my budget."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.justice`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Strengthen judicial capacity"** `[show if: !flag.initiative.judicial && !flag.mandate.judicial]` `[flag: mandate.judicial = true]` `[flag: mandate_left.justice -= 1]` `→ more`
   ↳ > **Renata Salgado:** "I’ll give the regional offices people who can examine the referrals."
2. **"Staff the anti-corruption department"** `[show if: !flag.initiative.anticorruption && !flag.mandate.anticorruption]` `[flag: mandate.anticorruption = true]` `[flag: mandate_left.justice -= 1]` `→ more`
   ↳ > **Renata Salgado:** "I'll set out who receives the referrals and where the department files its findings."
3. **"Open compact negotiations"** `[show if: !flag.initiative.labor_compact && !flag.mandate.labor_compact]` `[flag: mandate.labor_compact = true]` `[flag: mandate_left.justice -= 1]` `→ more`
   ↳ > **Renata Salgado:** "I'll send the employers and the workers the same invitation. An agreement will need both signatures before it comes back here."
4. **"Keep the current instructions."** `[show if: !(flag.mandate.judicial || flag.mandate.anticorruption || flag.mandate.labor_compact)]` `→ END`
   ↳ > **Renata Salgado:** "The regional offices will keep working through the referrals already registered."
5. **"Leave the other instructions as they are."** `[show if: flag.mandate.judicial || flag.mandate.anticorruption || flag.mandate.labor_compact]` `→ END`
   ↳ > **Renata Salgado:** "I’ll begin with the instruction I have."

## more

`[if: flag.mandate_left.justice > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Renata Salgado:** "I can still afford another team. Do you want me to take on anything else?"

→ instructions
