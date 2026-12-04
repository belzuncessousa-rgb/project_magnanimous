---
id: term-mandate-health-late
title: "Owin Dara — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.health && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: []
follows: [term-midterm-allocation, term-final-allocation]   # merged by meeting (revision, December 2026): the ministers whose totals were raised come in after the green case, one after another
---

## opening

There are two slips clipped to the district returns. One is a clinic rota with the names of the nurses pencilled into the margins. The other is a receipt with a thumbprint in the space for a signature.

> `[if: flag.initiative.public_health]` **Owin Dara:** "The clinic sent the names of the people who've taken the extra sessions. I can tell you who's on duty on Thursday. The payment office still has families on its waiting list."

> `[if: flag.initiative.transfers && !flag.initiative.public_health]` **Owin Dara:** "The receipt is from a woman who collected her first payment last Friday. She can get to the clinic now. If she goes on Thursday she'll still find the door shut."

> `[if: !flag.initiative.transfers && !flag.initiative.public_health]` **Owin Dara:** "The district wants to know whether it can offer the extra sessions or put another group of families on the payment roll. Both requests are still open."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Owin Dara:** "Either one takes a one-time 5.0 to start. After that it runs inside the total you signed."

`[if: !flag.who_pays_asked_late.health]` `→ who-pays`

→ instructions

## who-pays | Who Pays

⚙️ Who pays, second and last time (Claude, skeleton). The same choice as at the first sitting, offered once in the late mandate; the form in force is the first option. Must convey: this is the last chance to change it this term, and changing back returns what was lost at once (engine: applyServiceForms). Compass as at the first sitting, by the step taken from the form in force. Tone: brief; the minister has seen a year of the current arrangement.

> **Owin Dara:** "Before I send these back, the clinics need the notice that goes on the door. This is our last chance this term to change who pays."

> `[if: flag.control.health == 'mixed']` **Owin Dara:** "The charge is small enough that most patients find it. The nurse at Sugar Bay tells me she can tell when the payments are due by how many people come in the next morning."

> `[if: flag.control.health == 'private']` **Owin Dara:** "A woman sent me a receipt because she thought the ministry would pay her back. Her insurer covered the appointment. The receipt was for a second visit her policy didn't cover. I had to send it back to her."

1. **"Leave it as it is."** `[flag: who_pays_asked_late.health = true]` `→ instructions`
   ↳ > **Owin Dara:** "Then the arrangement stays."
2. **"Keep it free. The Treasury pays."** `[show if: flag.control.health == 'mixed']` `[flag: control.health = state]` `[flag: who_pays_asked_late.health = true]` `[+1 ECON]` `→ instructions`
   ↳ > **Owin Dara:** "I’ll withdraw the charge."
3. **"Keep it free. The Treasury pays."** `[show if: flag.control.health == 'private']` `[flag: control.health = state]` `[flag: who_pays_asked_late.health = true]` `[+2 ECON]` `[+1 WELF]` `→ instructions`
   ↳ > **Owin Dara:** "I’ll take the service back. It will cost what it cost before."
4. **"A charge at the door, and contracted clinics."** `[show if: !flag.control.health || flag.control.health == 'state']` `[flag: control.health = mixed]` `[flag: who_pays_asked_late.health = true]` `[-1 ECON]` `→ instructions`
   ↳ > **Owin Dara:** "I’ll write the charge and the exemptions. The contracts go out this month."
5. **"A charge at the door, and contracted clinics."** `[show if: flag.control.health == 'private']` `[flag: control.health = mixed]` `[flag: who_pays_asked_late.health = true]` `[+1 ECON]` `[+1 WELF]` `→ instructions`
   ↳ > **Owin Dara:** "I’ll write the charge and the exemptions. The contracts go out this month."
6. **"Patients and insurers pay. Private providers run the clinics."** `[show if: !flag.control.health || flag.control.health == 'state']` `[flag: control.health = private]` `[flag: who_pays_asked_late.health = true]` `[-2 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Owin Dara:** "I’ll tell the districts. They will ask who pays for those who cannot."
7. **"Patients and insurers pay. Private providers run the clinics."** `[show if: flag.control.health == 'mixed']` `[flag: control.health = private]` `[flag: who_pays_asked_late.health = true]` `[-1 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Owin Dara:** "I’ll tell the districts. They will ask who pays for those who cannot."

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
