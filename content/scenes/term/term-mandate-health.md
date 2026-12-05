---
id: term-mandate-health
title: "Owin Dara — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.health"
background: president-office
portraits: []
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

## opening

> **Owin Dara:** "The clinic sent me the names of two nurses who can take mornings. The payment office sent addresses for families it has already interviewed. I can put either list to work."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Owin Dara:** "Opening either programme takes 5.0 from Treasury now. The rota or the payments after that come out of Health."

`[if: !flag.who_pays_asked.health]` `→ who-pays`

→ instructions

## who-pays | Who Pays

⚙️ Who pays (Claude, skeleton; author's direction D4, second budget follow-up). One choice for this service, separate from how much is funded and from which programmes run: free at the point of use and paid by taxes (as inherited); a charge and contracted providers; or users, insurers and private providers. Offered once, at the first sitting, and once more in the late mandate. Must convey: under user payment the same department total costs the Treasury less (engine: TUNING.control.service.costShare, 0.8 and 0.6 of the total), people lose something at once and the poorer states lose most (service.col), the programmes reach fewer people there (service.effect), and more of the economy is private. No figures: the saving shows on the green case. Compass: a charge -1 ECON; user payment -2 ECON and -1 WELF; keeping it free moves nothing. Tone: the minister lays out three ways and what each costs whom; no recommendation.

> **Owin Dara:** "One more thing before the instructions. Who pays at the clinic door?"

> **Owin Dara:** "Today nobody pays at the door. The Treasury pays for all of it."

> **Owin Dara:** "A small charge at the door, and private clinics under contract where they cost us less. The Treasury pays less for the same total. Mognagna and Ibira will feel the charge first."

> **Owin Dara:** "Or patients and their insurers pay, and private providers run the clinics. The Treasury pays much less for the same total. The capital will manage. The poorer states will go without."

1. **"Keep it free. The Treasury pays."** `[flag: control.health = state]` `[flag: who_pays_asked.health = true]` `→ instructions`
   ↳ > **Owin Dara:** "Then nothing changes at the door."
2. **"A charge at the door, and contracted clinics."** `[flag: control.health = mixed]` `[flag: who_pays_asked.health = true]` `[-1 ECON]` `→ instructions`
   ↳ > **Owin Dara:** "I’ll write the charge and the exemptions. The contracts go out this month."
3. **"Patients and insurers pay. Private providers run the clinics."** `[flag: control.health = private]` `[flag: who_pays_asked.health = true]` `[-2 ECON]` `[-1 WELF]` `→ instructions`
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
