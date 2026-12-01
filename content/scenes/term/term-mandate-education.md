---
id: term-mandate-education
title: "Nadia Daes — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.education"
background: president-office
portraits: []
chapter: 2
turn: 3
---

## opening

> **Helena Kaval:** "The schools have sent their vacancies. The research offices have sent their own requests."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Helena Kaval:** "Either one takes a one-time 5.0 to start. After that it runs inside the total you signed."

`[if: !flag.who_pays_asked.education]` `→ who-pays`

→ instructions

## who-pays | Who Pays

⚙️ Who pays (Claude, skeleton; author's direction D4, second budget follow-up). One choice for this service, separate from how much is funded and from which programmes run: free at the point of use and paid by taxes (as inherited); a charge and contracted providers; or users, insurers and private providers. Offered once, at the first sitting, and once more in the late mandate. Must convey: under user payment the same department total costs the Treasury less (engine: TUNING.control.service.costShare, 0.8 and 0.6 of the total), people lose something at once and the poorer states lose most (service.col), the programmes reach fewer people there (service.effect), and more of the economy is private. No figures: the saving shows on the green case. Compass: a charge -1 ECON; user payment -2 ECON and -1 WELF; keeping it free moves nothing. Tone: the minister lays out three ways and what each costs whom; no recommendation.

> **Helena Kaval:** "One more thing before the instructions. Who pays for a place in a school?"

> **Helena Kaval:** "Today a place costs a family nothing. The Treasury pays for all of it."

> **Helena Kaval:** "A fee for the later years, and private schools under contract where they cost us less. The Treasury pays less for the same total. The poorer states will lose pupils first."

> **Helena Kaval:** "Or families pay fees and private schools take the places. The Treasury pays much less for the same total. The capital will manage. In Mognagna and Ibira many will not enrol."

1. **"Keep it free. The Treasury pays."** `[flag: control.education = state]` `[flag: who_pays_asked.education = true]` `→ instructions`
   ↳ > **Helena Kaval:** "Then nothing changes for the families."
2. **"Fees for the later years, and contracted schools."** `[flag: control.education = mixed]` `[flag: who_pays_asked.education = true]` `[-1 ECON]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll write the fee and the exemptions. The contracts go out this term."
3. **"Families pay. Private schools take the places."** `[flag: control.education = private]` `[flag: who_pays_asked.education = true]` `[-2 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll tell the districts. They will ask what happens to the children who cannot pay."

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.education`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Expand basic education"** `[show if: !flag.initiative.basic_education && !flag.mandate.basic_education]` `[flag: mandate.basic_education = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I’ll start with the schools that can fill the posts."
2. **"Fund research and higher education"** `[show if: !flag.initiative.higher_ed && !flag.mandate.higher_ed]` `[flag: mandate.higher_ed = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I’ll ask the host to confirm what it can staff."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.basic_education || flag.mandate.higher_ed)]` `→ END`
   ↳ > **Helena Kaval:** "I’ll leave the existing work on its schedule."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.basic_education || flag.mandate.higher_ed]` `→ END`
   ↳ > **Helena Kaval:** "I’ll start with that one."

## more

`[if: flag.mandate_left.education > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Helena Kaval:** "The total you signed covers the other request as well."

→ instructions
