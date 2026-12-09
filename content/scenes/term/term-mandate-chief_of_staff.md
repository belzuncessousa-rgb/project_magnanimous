---
id: term-mandate-chief_of_staff
title: "Livia Harvan — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.chief_of_staff"
background: president-office
portraits: [livia]
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

## opening

Livia has two telephone slips tucked inside the folder she brings to your desk.

> **Livia Harvan:** "This morning a theatre company rang the Senate switchboard to ask about a grant. Then one of our own benches sent its terms to the theatre office. I'd like to be able to give each of them a name to ring."

She puts one slip on either side of the signed allocation.

> **Livia Harvan:** "The coalition office would keep each bench's terms and tell the ministers which ones still need an answer. The cultural fund needs staff to take applications and tell a company when it can expect a decision."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Livia Harvan:** "I can cover salaries out of my budget. Treasury would have to find another 5.0 billion up front for each office we open."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.chief_of_staff`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Staff the coalition office"** `[show if: !flag.initiative.coalition_office && !flag.mandate.coalition_office]` `[flag: mandate.coalition_office = true]` `[flag: mandate_left.chief_of_staff -= 1]` `→ more`
   ↳ Livia turns the bench's slip over and writes a name on the back.
   ↳ > **Livia Harvan:** "I'll give the benches a contact and have the office keep a copy of every offer we formally accept. That should save some calls to ministers who never saw the terms."
2. **"Staff the cultural fund"** `[show if: !flag.initiative.culture_fund && !flag.mandate.culture_fund]` `[flag: mandate.culture_fund = true]` `[flag: mandate_left.chief_of_staff -= 1]` `→ more`
   ↳ > **Livia Harvan:** "I'll put someone on applications and have them publish the rules. When the awards are made, I want a list of who actually received money."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.coalition_office || flag.mandate.culture_fund)]` `→ END`
   ↳ > **Livia Harvan:** "I'll return both calls from my office. The benches can still send their terms through me, and I'll find out who can answer the theatre's question."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.coalition_office || flag.mandate.culture_fund]` `→ END`
   ↳ `[if: flag.mandate.coalition_office]` > **Livia Harvan:** "I'll give the benches their number. I'll call the theatre myself so they know where the request stands."
   ↳ `[if: flag.mandate.culture_fund]` > **Livia Harvan:** "I'll tell the theatre where to send its application. The benches can carry on sending their terms to me."

## more

`[if: flag.mandate_left.chief_of_staff > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Livia Harvan:** "There's room in my budget to run the other office too. I can give both sets of instructions this afternoon if you want me to."

→ instructions
