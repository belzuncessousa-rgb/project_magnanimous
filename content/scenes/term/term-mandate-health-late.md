---
id: term-mandate-health-late
title: "Health — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.health && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: []
follows: [term-midterm-allocation, term-final-allocation]   # merged by meeting (revision, December 2026): the ministers whose totals were raised come in after the green case, one after another
---

## opening

There are two slips clipped to the district returns. The clinic has marked which shifts it can staff. The payment office has marked which households it can add to the next list if there is funding.

> `[if: flag.initiative.public_health]` **Owin Dara:** "I have the nurses' names for Thursday. The clinic can give patients those hours now. The payment office has a separate list of the families it hasn't reached yet."

> `[if: flag.initiative.transfers && !flag.initiative.public_health]` **Owin Dara:** "A woman on the new payment roll used part of her first payment for the bus to the clinic. She asked for Thursday because it's when her son can come with her. The clerk still has no nurse to give her that day."

> `[if: !flag.initiative.transfers && !flag.initiative.public_health]` **Owin Dara:** "The district wants to know whether it can offer the extra sessions or put another group of families on the payment roll. Both requests are still open."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Owin Dara:** "Each new programme costs 5.0 to start. The Treasury pays that once. The sessions or payments it runs after that come out of the Health total you signed."

`[if: !flag.who_pays_asked_late.health]` `→ who-pays`

→ instructions

## who-pays | Who Pays

⚙️ Who pays, second and last time (Claude, skeleton). The same choice as at the first sitting, offered once in the late mandate; the form in force is the first option. Must convey: this is the last chance to change it this term, and changing back returns what was lost at once (engine: applyServiceForms). Compass as at the first sitting, by the step taken from the form in force. Tone: brief; the minister has seen a year of the current arrangement.

> **Owin Dara:** "Before I send these back, the clinics need the notice that goes on the door. This is our last chance this term to change who pays."

> `[if: flag.control.health == 'mixed']` **Owin Dara:** "The charge is small enough that most patients find it. The nurse at Sugar Bay tells me she can tell when the payments are due by how many people come in the next morning."

> `[if: flag.control.health == 'private']` **Owin Dara:** "A woman sent me a receipt because she thought the ministry would pay her back. Her insurer covered the appointment. The receipt was for a second visit her policy didn't cover. I had to send it back to her."

1. **"Leave it as it is."** `[flag: who_pays_asked_late.health = true]` `→ instructions`
   ↳ > **Owin Dara:** "I'll have the clinics keep the same notice by the appointments desk."
2. **"Keep it free. The Treasury pays."** `[show if: flag.control.health == 'mixed']` `[flag: control.health = state]` `[flag: who_pays_asked_late.health = true]` `[+1 ECON]` `→ instructions`
   ↳ > **Owin Dara:** "I'll send the notice pulling the charge. The receptionist can tell the next person who asks that the appointment is free."
3. **"Keep it free. The Treasury pays."** `[show if: flag.control.health == 'private']` `[flag: control.health = state]` `[flag: who_pays_asked_late.health = true]` `[+2 ECON]` `[+1 WELF]` `→ instructions`
   ↳ > **Owin Dara:** "The Treasury will pay for the service again. I'll tell the desks which insurers they can stop asking patients to ring."
4. **"A charge at the door, and contracted clinics."** `[show if: !flag.control.health || flag.control.health == 'state']` `[flag: control.health = mixed]` `[flag: who_pays_asked_late.health = true]` `[-1 ECON]` `→ instructions`
   ↳ > **Owin Dara:** "I'll put the door charge and the exemptions on the same notice, and send the contracts out."
5. **"A charge at the door, and contracted clinics."** `[show if: flag.control.health == 'private']` `[flag: control.health = mixed]` `[flag: who_pays_asked_late.health = true]` `[+1 ECON]` `[+1 WELF]` `→ instructions`
   ↳ > **Owin Dara:** "I'll send the new terms for the contracts. The desks need the charge and exemptions in front of them before they tell another patient to check a policy."
6. **"Patients and insurers pay. Private providers run the clinics."** `[show if: !flag.control.health || flag.control.health == 'state']` `[flag: control.health = private]` `[flag: who_pays_asked_late.health = true]` `[-2 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Owin Dara:** "I'll tell the districts to give patients the providers' terms. They'll ask what to say to somebody who hasn't got insurance or money for the full charge."
7. **"Patients and insurers pay. Private providers run the clinics."** `[show if: flag.control.health == 'mixed']` `[flag: control.health = private]` `[flag: who_pays_asked_late.health = true]` `[-1 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Owin Dara:** "I'll have the districts tell people before they travel which appointments their insurer covers and what the provider charges in full."

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.health`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Staff additional clinics"** `[show if: !flag.initiative.public_health && !flag.mandate.public_health]` `[flag: mandate.public_health = true]` `[flag: mandate_left.health -= 1]` `→ more`
   ↳ > **Owin Dara:** "I'll ask the districts to put a nurse's name against every session they can cover. Then the clinics can tell patients which mornings to come."
2. **"Expand household transfers"** `[show if: !flag.initiative.transfers && !flag.mandate.transfers]` `[flag: mandate.transfers = true]` `[flag: mandate_left.health -= 1]` `→ more`
   ↳ > **Owin Dara:** "I'll ask the districts to give the new households their first payment date and keep a separate count of the payments that go out."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.public_health || flag.mandate.transfers)]` `→ END`
   ↳ > **Owin Dara:** "I'll send the current rota back. The notices can give those hours while the rest of the requests wait."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.public_health || flag.mandate.transfers]` `→ END`
   ↳ > **Owin Dara:** "I'll send that instruction today. I'll tell the other office it still has no new date to put on its notices."

## more

`[if: flag.mandate_left.health > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Owin Dara:** "The Health total can also carry the other programme. If you start it today, the Treasury has a second set-up charge to pay."

→ instructions
