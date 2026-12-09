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

Kaval brings the head teachers' vacancy list and a note from the university. One head teacher has drawn a line between two classes to show which children will share a room until another teacher arrives. The university's note asks when it can open applications for research grants.

> `[if: flag.education_floor_first]` **Helena Kaval:** "In January you told the physics class your first duty was to the children who never got as far as that room. I have put the schools' list on top."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Helena Kaval:** "We’ll need 5.0 billion from Treasury to start each programme. After that, I can pay the teachers and the research grants out of my budget."

`[if: !flag.who_pays_asked.education]` `→ who-pays`

`[if: !flag.veldmoor_exchange]` `→ veldmoor`

→ instructions

## who-pays | Who Pays

⚙️ Who pays (Claude, skeleton; author's direction D4, second budget follow-up). One choice for this service, separate from how much is funded and from which programmes run: free at the point of use and paid by taxes (as inherited); a charge and contracted providers; or users, insurers and private providers. Offered once, at the first sitting, and once more in the late mandate. Must convey: under user payment the same department total costs the Treasury less (engine: TUNING.control.service.costShare, 0.8 and 0.6 of the total), people lose something at once and the poorer states lose most (service.col), the programmes reach fewer people there (service.effect), and more of the economy is private. No figures: the saving shows on the green case. Compass: a charge -1 ECON; user payment -2 ECON and -1 WELF; keeping it free moves nothing. Tone: the minister lays out three ways and what each costs whom; no recommendation. Who answers for it: the teacher at the first results (`term-results`, 3.1), who says who stopped coming.

Kaval turns over the vacancy list. On the back is a draft of the enrolment notice a head teacher would send home.

> **Helena Kaval:** "Before we decide which posts to fill, the districts need to know what to put on that notice. At present, families can enrol a child without a fee. The Treasury pays for the places out of taxes."

> **Lara Vento:** "Would a family with two children in different years get the same letter for both?"

> **Helena Kaval:** "If we charge in the later years and buy places from private schools, we save some money. Some families can keep their youngest in class and still have to take an older child out when the fee comes due. I'd expect that first in the poorer districts."

> **Helena Kaval:** "With private schools running the places and families paying the fees, the Treasury pays less again. There are towns in Mognagna and Ibira where families already struggle to cover the bus fare. Fewer of those children will enrol even if we fund additional places."

1. **"Keep it free. The Treasury pays."** `[flag: control.education = state]` `[flag: who_pays_asked.education = true]`
   ↳ > **Helena Kaval:** "I'll tell the head teachers to send the usual enrolment form. The question for each school is still how many places it can offer."
2. **"Fees for the later years, and contracted schools."** `[flag: control.education = mixed]` `[flag: who_pays_asked.education = true]` `[-1 ECON]`
   ↳ > **Helena Kaval:** "I'll put the fee and any exemptions in the notice. Before the contracts go out this term, I want the districts to tell me which private schools can actually take pupils."
3. **"Families pay. Private schools take the places."** `[flag: control.education = private]` `[flag: who_pays_asked.education = true]` `[-2 ECON]` `[-1 WELF]`
   ↳ Kaval sets the existing enrolment form aside.
   ↳ > **Helena Kaval:** "I'll ask the districts to get the schools' fee lists before families try to enrol. I want head teachers to tell us how many children apply and how many take up a place."

`[if: !flag.veldmoor_exchange]` `→ veldmoor`

→ instructions

## veldmoor | Twenty Places

⚙️ Veldmoor's twenty places (education dossier; merged plan 2.3). A side question asked once, the first time Kaval sits down with instructions; it costs no money. The Royal Academy of Veldmoor offered to host twenty young researchers for a year (map note of 2.1). Kaval wants them to go and is afraid they will not come back: her own son left. Writes `veldmoor_exchange` = accepted / declined. Compass: accepting -1 IDEN, a plain refusal +1 IDEN; "not this year" declines without a direction. If this sitting never happens (no room at Education), the flag stays unset and counts as declined. Who answers for it: Prime Minister Varn's note at 3.3 (map), the Academy's envoy at 4.2 (`diplomacy-veldmoor-academy`, planned), and the hub's readiness at 5.3 (`knowledge_base` counts an accepted exchange with the Ballistics Institute).

Kaval takes a letter from the Royal Academy of Veldmoor out of her folder. The list of applicants is clipped to her copy.

> **Helena Kaval:** "Twenty places for a year. The Academy covers the cost. I have the names ready if you want to send them."

> **Helena Kaval:** "I would send them. Some will get a good offer while they're away. My son packed for a year. He still writes to me from Veldra on Sundays."

1. **"Not this year. Thank the Prime Minister for the offer."** `[flag: veldmoor_exchange = declined]` `→ instructions`
   ↳ > **Helena Kaval:** "I'll thank the Prime Minister and write to the applicants. I'd rather they heard from the ministry before the Academy gives the places away."
2. **"Accept. Send the twenty."** `[flag: veldmoor_exchange = accepted]` `[veldmoor relation +1]` `[kaval loyalty +1]` `[-1 IDEN]` `→ instructions`
   ↳ > **Helena Kaval:** "I'll tell them tonight. One of them asked last week whether she should renew the lease on her room here. She can give her landlord an answer now."
3. **"No. Our researchers do their work in Kunasai."** `[flag: veldmoor_exchange = declined]` `[veldmoor relation -1]` `[kaval loyalty -1]` `[+1 IDEN]` `→ instructions`
   ↳ Kaval clips the applicants' names back to the letter.
   ↳ > **Helena Kaval:** "I'll give them your answer. They will ask me in which laboratory they can do the work. I'll have to check who has the equipment and can give them time on it."

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.education`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical. Compass: the programmes carry their own (content/ministries.json, on starting: basic schooling +1 WELF; research none).

1. **"Expand basic education"** `[show if: !flag.initiative.basic_education && !flag.mandate.basic_education]` `[flag: mandate.basic_education = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I'll send the posts to the districts that have teachers ready to take them. The head teachers can tell parents when they'll have someone in the classroom."
2. **"Fund research and higher education"** `[show if: !flag.initiative.higher_ed && !flag.mandate.higher_ed]` `[flag: mandate.higher_ed = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I'll ask the university to prepare the first grant call. I want it to say which labs can give graduates bench time and who'll be there to supervise them."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.basic_education || flag.mandate.higher_ed)]` `→ END`
   ↳ Kaval puts the university request under the vacancy list.
   ↳ > **Helena Kaval:** "I'll tell the schools which posts already have funding. The head teacher who sent this timetable will need to plan around the shared room. The universities can keep the grants they already have."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.basic_education || flag.mandate.higher_ed]` `→ END`
   ↳ `[if: flag.mandate.basic_education]` > **Helena Kaval:** "I'll send the schools their instructions. The university can keep its existing grants, and I'll tell it to hold the new call."
   ↳ `[if: flag.mandate.higher_ed]` > **Helena Kaval:** "The university can prepare its grant call. I'll keep the classroom vacancies on the list and tell the districts which existing posts they can fill."

## more

`[if: flag.mandate_left.education > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Helena Kaval:** "There's room in the signed total for the other programme's running costs. We can give them an answer today if you want to put up the additional 5.0 to start it."

→ instructions
