---
id: term-mandate-chief_of_staff-late
title: "Chief of Staff — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.chief_of_staff && (flag.midterm_budget_signed || done.term-final-allocation)"
chief_of_staff: true
background: president-office
portraits: []
follows: [term-midterm-allocation, term-final-allocation]   # merged by meeting (revision, December 2026): the ministers whose totals were raised come in after the green case, one after another
---

## opening

The chief of staff puts a blank coalition reply form beside a stack of letters from municipal arts offices. Both have names on them. Neither has a staff rota attached.

> **Livia Harvan:** "The coalition office would give each bench someone to call about its written commitments. The culture fund needs staff to read applications and send decisions back to the towns. People are already asking which desk will answer."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Livia Harvan:** "Each new programme takes a one-time 5.0 to set up. The staff after that are paid out of the total you signed."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.chief_of_staff`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Staff the coalition office"** `[show if: !flag.initiative.coalition_office && !flag.mandate.coalition_office]` `[flag: mandate.coalition_office = true]` `[flag: mandate_left.chief_of_staff -= 1]` `→ more`
   ↳ > **Livia Harvan:** "I'll give the benches a number and send them the page where we'll keep dates and signatures. Whoever takes the call has to be able to find their copy."
2. **"Staff the cultural fund"** `[show if: !flag.initiative.culture_fund && !flag.mandate.culture_fund]` `[flag: mandate.culture_fund = true]` `[flag: mandate_left.chief_of_staff -= 1]` `→ more`
   ↳ > **Livia Harvan:** "I'll have the staff tell the towns where to apply. They'll keep a separate list for grants that have been approved."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.coalition_office || flag.mandate.culture_fund)]` `→ END`
   ↳ > **Livia Harvan:** "The existing desks can answer through their usual numbers. I'll tell them the new requests are still with us."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.coalition_office || flag.mandate.culture_fund]` `→ END`
   ↳ > **Livia Harvan:** "That rota goes to staffing today. I'll put the other request back with the letters still waiting."

## more

`[if: flag.mandate_left.chief_of_staff > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Livia Harvan:** "The total you signed can pay the second roster too. There's another set-up charge if you open it now."

→ instructions
