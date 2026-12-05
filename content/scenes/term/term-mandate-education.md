---
id: term-mandate-education
title: "Helena Kaval — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.education"
background: president-office
portraits: [kaval]
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

⚙️ Kaval takes her instructions after the first signature. Three things in one sitting, in this order: who pays for a school place (once), Veldmoor's twenty places (once, a side question), then the programmes the signed total pays for. Earlier decision answered for: what Lara told the physics class at 1.3. After "my first duty is to the children who never got as far as this room" (`education_floor_first`) Kaval opens with the schools' list and says why. Who answers for the decisions here: the teacher or the researcher in the first results at 3.1 (`term-results`); Martin Works at 3.3 (`p3-strawberry`, where the research partnership needs a programme running); the Academy's envoy at 4.2 (`diplomacy-veldmoor-academy`, planned, which opens warmer or cooler on `veldmoor_exchange`); the student from Mognagna at the school term (`institution-school-term`, 5.2).

## opening

> **Helena Kaval:** "The schools have sent their vacancies. The research offices have sent their own requests."

> `[if: flag.education_floor_first]` **Helena Kaval:** "In January you told the physics class your first duty was to the children who never got as far as that room. I have put the schools' list on top."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Helena Kaval:** "Starting either list costs 5.0 today. The teachers' salaries and research grants then come out of Education."

`[if: !flag.who_pays_asked.education]` `→ who-pays`

`[if: !flag.veldmoor_exchange]` `→ veldmoor`

→ instructions

## who-pays | Who Pays

⚙️ Who pays (Claude, skeleton; author's direction D4, second budget follow-up). One choice for this service, separate from how much is funded and from which programmes run: free at the point of use and paid by taxes (as inherited); a charge and contracted providers; or users, insurers and private providers. Offered once, at the first sitting, and once more in the late mandate. Must convey: under user payment the same department total costs the Treasury less (engine: TUNING.control.service.costShare, 0.8 and 0.6 of the total), people lose something at once and the poorer states lose most (service.col), the programmes reach fewer people there (service.effect), and more of the economy is private. No figures: the saving shows on the green case. Compass: a charge -1 ECON; user payment -2 ECON and -1 WELF; keeping it free moves nothing. Tone: the minister lays out three ways and what each costs whom; no recommendation. Who answers for it: the teacher at the first results (`term-results`, 3.1), who says who stopped coming.

> **Helena Kaval:** "One more thing before the instructions. Who pays for a place in a school?"

> **Helena Kaval:** "Today a place costs a family nothing. The Treasury pays for all of it."

> **Helena Kaval:** "A fee for the later years, and private schools under contract where they cost us less. The Treasury pays less for the same total. The poorer states will lose pupils first."

> **Helena Kaval:** "Or families pay fees and private schools take the places. The Treasury pays much less for the same total. The capital will manage. In Mognagna and Ibira many will not enrol."

1. **"Keep it free. The Treasury pays."** `[flag: control.education = state]` `[flag: who_pays_asked.education = true]`
   ↳ > **Helena Kaval:** "Then nothing changes for the families."
2. **"Fees for the later years, and contracted schools."** `[flag: control.education = mixed]` `[flag: who_pays_asked.education = true]` `[-1 ECON]`
   ↳ > **Helena Kaval:** "I’ll write the fee and the exemptions. The contracts go out this term."
3. **"Families pay. Private schools take the places."** `[flag: control.education = private]` `[flag: who_pays_asked.education = true]` `[-2 ECON]` `[-1 WELF]`
   ↳ > **Helena Kaval:** "I’ll tell the districts. They will ask what happens to the children who cannot pay."

`[if: !flag.veldmoor_exchange]` `→ veldmoor`

→ instructions

## veldmoor | Twenty Places

⚙️ Veldmoor's twenty places (education dossier; merged plan 2.3). A side question asked once, the first time Kaval sits down with instructions; it costs no money. The Royal Academy of Veldmoor offered to host twenty young researchers for a year (map note of 2.1). Kaval wants them to go and is afraid they will not come back: her own son left. Writes `veldmoor_exchange` = accepted / declined. Compass: accepting -1 IDEN, a plain refusal +1 IDEN; "not this year" declines without a direction. If this sitting never happens (no room at Education), the flag stays unset and counts as declined. Who answers for it: Prime Minister Varn's note at 3.3 (map), the Academy's envoy at 4.2 (`diplomacy-veldmoor-academy`, planned), and the hub's readiness at 5.3 (`knowledge_base` counts an accepted exchange with the Ballistics Institute).

> **Helena Kaval:** "A smaller matter. The Royal Academy of Veldmoor has offered twenty places for our young researchers, for one year. Veldmoor pays. I have the names ready if you say yes."

> **Helena Kaval:** "I would send them. I should also tell you that not all twenty will come home. My son went for one year."

1. **"Not this year. Thank the Prime Minister for the offer."** `[flag: veldmoor_exchange = declined]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll write the letter. They may not offer twice."
2. **"Accept. Send the twenty."** `[flag: veldmoor_exchange = accepted]` `[veldmoor relation +1]` `[kaval loyalty +1]` `[-1 IDEN]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll tell them tonight. Some of them have already packed."
3. **"No. Our researchers do their work in Kunasai."** `[flag: veldmoor_exchange = declined]` `[veldmoor relation -1]` `[kaval loyalty -1]` `[+1 IDEN]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll tell them that as well. They will ask me in which laboratory."

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.education`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical. Compass: the programmes carry their own (content/ministries.json, on starting: basic schooling +1 WELF; research none).

1. **"Expand basic education"** `[show if: !flag.initiative.basic_education && !flag.mandate.basic_education]` `[flag: mandate.basic_education = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I’ll start with the schools that can fill the posts."
2. **"Fund research and higher education"** `[show if: !flag.initiative.higher_ed && !flag.mandate.higher_ed]` `[flag: mandate.higher_ed = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I’ll ask the university what it can staff this year."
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
