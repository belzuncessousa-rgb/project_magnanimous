---
id: term-mandate-health
title: "Owin Dara — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.health"
background: president-office
portraits: [dara]
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

## opening

Dara sets a clinic rota beside a list from the district payments office. The nurse in charge has pencilled in the names of two people who could cover mornings. The payments office has addresses for households it has already interviewed.

> `[if: flag.sugar_bay_bus]` **Owin Dara:** "The mother you met at Sugar Bay needed a morning appointment to catch her bus home. An extra nurse would give the desk more mornings to offer. These are the hours she could work."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Owin Dara:** "We’ll need 5.0 billion from Treasury to start each programme. I’ve already allowed for the shifts and the payments in my budget."

`[if: !flag.who_pays_asked.health]` `→ who-pays`

→ instructions

## who-pays | Who Pays

⚙️ Who pays (Claude, skeleton; author's direction D4, second budget follow-up). One choice for this service, separate from how much is funded and from which programmes run: free at the point of use and paid by taxes (as inherited); a charge and contracted providers; or users, insurers and private providers. Offered once, at the first sitting, and once more in the late mandate. Must convey: under user payment the same department total costs the Treasury less (engine: TUNING.control.service.costShare, 0.8 and 0.6 of the total), people lose something at once and the poorer states lose most (service.col), the programmes reach fewer people there (service.effect), and more of the economy is private. No figures: the saving shows on the green case. Compass: a charge -1 ECON; user payment -2 ECON and -1 WELF; keeping it free moves nothing. Tone: the minister lays out three ways and what each costs whom; no recommendation.

Dara pulls out the appointment slip the clinic uses. It gives the time of the visit and the desk where patients should check in.

> **Owin Dara:** "Who pays when a patient comes in? As it stands, the clerk gives her a number. The Treasury pays for the visit out of taxes."

> **Owin Dara:** "We could ask the clerk to take a small charge and buy some appointments from private clinics under contract. That would bring our costs down. In Mognagna and Ibira, plenty of patients already have to put the bus fare aside. Some will wait longer to come in if they need money at the desk as well."

> **Lara Vento:** "Suppose she brings her boy back the day after we hand the clinic over. Who asks her for the money?"

> **Owin Dara:** "With private providers running the clinics, patients or their insurers pay. The Treasury saves more. I can staff a session on paper and still see fewer patients if they can't afford to use it. That will show up first in the poorer districts."

1. **"Keep it free. The Treasury pays."** `[flag: control.health = state]` `[flag: who_pays_asked.health = true]` `→ instructions`
   ↳ > **Owin Dara:** "Good. That leaves us with the question the nurses keep asking me. How many mornings can we offer?"
2. **"A charge at the door, and contracted clinics."** `[flag: control.health = mixed]` `[flag: who_pays_asked.health = true]` `[-1 ECON]` `→ instructions`
   ↳ > **Owin Dara:** "I'll put the charge and any exemptions on the notice where people can see them before they set out. The contracts go out this month. I'll have the district desks confirm which clinics they can book."
3. **"Patients and insurers pay. Private providers run the clinics."** `[flag: control.health = private]` `[flag: who_pays_asked.health = true]` `[-2 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Owin Dara:** "I'll ask for each clinic's fee and the insurance it accepts. A referral slip needs both before we start sending people across town with it."

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.health`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Staff additional clinics"** `[show if: !flag.initiative.public_health && !flag.mandate.public_health]` `[flag: mandate.public_health = true]` `[flag: mandate_left.health -= 1]` `→ more`
   ↳ Dara draws the rota towards him.
   ↳ > **Lara Vento:** "What happens if you get the money for the extra mornings and one of those nurses turns you down?"
   ↳ > **Owin Dara:** "Then I’m back on the telephone. Last time I put the hours up too early, a woman spent half the morning with us waiting for a nurse who’d taken a job across town."
   ↳ He taps the two names on the rota.
   ↳ > **Owin Dara:** "I’d like to speak to these two myself."
   ↳ > **Owin Dara:** "Once they’ve signed, we can start booking appointments."
2. **"Expand household transfers"** `[show if: !flag.initiative.transfers && !flag.mandate.transfers]` `[flag: mandate.transfers = true]` `[flag: mandate_left.health -= 1]` `→ more`
   ↳ > **Owin Dara:** "I'll have the district offices check the names against the existing list. As each payment goes out, the office can tell people how much was sent and where to ask if it hasn't come."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.public_health || flag.mandate.transfers)]` `→ END`
   ↳ Dara leaves the pencilled mornings on his copy of the rota.
   ↳ > **Owin Dara:** "I'll tell the clinic to keep the hours it can staff now. The payment desks can keep their existing lists. They'll need to tell the families they've interviewed that there is no new payment date to give them."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.public_health || flag.mandate.transfers]` `→ END`
   ↳ `[if: flag.mandate.public_health]` > **Owin Dara:** "I'll confirm the extra mornings. The payment office can give families their existing dates and keep the new applications on file."
   ↳ `[if: flag.mandate.transfers]` > **Owin Dara:** "I'll send the instruction to the payment office. I'll tell the clinic desk to keep booking the sessions it already has on the rota."

## more

`[if: flag.mandate_left.health > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Owin Dara:** "There is room in Health to keep the other programme running as well. It still takes a separate 5.0 to start. I have both lists here if you want to decide now."

→ instructions
