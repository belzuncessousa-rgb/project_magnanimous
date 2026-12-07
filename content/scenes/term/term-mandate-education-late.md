---
id: term-mandate-education-late
title: "Helena Kaval — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && ((flag.mandate_open.education && (flag.midterm_budget_signed || done.term-final-allocation)) || (chapter == 6 && !flag.curriculum_answer && !flag.kaval_resigned && (flag.faith_concession == 'curriculum' || flag.nf_pact == 'curriculum')))"
background: president-office
portraits: [kaval]
follows: [term-midterm-allocation, term-final-allocation]   # merged by meeting (revision, December 2026): the ministers whose totals were raised come in after the green case, one after another
---

⚙️ Kaval's curriculum section (religion dossier N5 and review 1; nationalism review; merged plan 6.2, draft 2 D). One section, written in two hosts: `term-mandate-education-late` and `term-late-services`. It plays in whichever of the two comes first after somebody was promised the curriculum (Pastor Baal's family hour, `faith_concession == 'curriculum'`, or the National Front's history syllabus, `nf_pact == 'curriculum'`), and never twice: the first trigger writes `curriculum_answer` and hides the second. Helena Kaval's red line is a church or a party writing what children are taught. She asks Lara to withdraw it or accept her resignation. Tone: a minister who has prepared this sentence and says it without heat. Decision: `curriculum_answer` = voluntary / withdrawn / kept. Kept is the only road to `kaval_resigned`; from then on every scene has an acting Education minister (src/game/acting.ts), and this sitting ends without instructions. Withdrawing costs the one who was promised: Baal goes cold (`faith_concession = withdrawn`), or the Front's pact is void (`nf_pact = false`, `nf_channel = declined`). The voluntary hour outside class time is offered only for the family hour. Who answers later: Daur at 6.3 (`party-nf-terms` reads `curriculum_answer`), the Front's endorsement at 8.1, the schools line of the epilogue. Compass: keeping a church's hour +1 RELIG; withdrawing it -1 RELIG (the Front's syllabus moved IDEN when it was promised, in `party-nf-terms`). Keep the two copies of this section in step.
⚙️ In this host the gate is widened: the sitting also opens, in chapter 6 only (from chapter 7 the question waits for `term-late-services` at 7.2, unless an ordinary sitting comes first), when the curriculum was promised and the signed total leaves Kaval no room for a programme (the basic-schooling face: the section alone, then the sitting ends).

## opening

`[if: chapter >= 6 && !flag.curriculum_answer && !flag.kaval_resigned && (flag.faith_concession == 'curriculum' || flag.nf_pact == 'curriculum')]` `→ curriculum`

> **Helena Kaval:** "The schools have sent their vacancies. The research offices have sent their own requests."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Helena Kaval:** "Either one takes a one-time 5.0 to start. After that it runs inside the total you signed."

`[if: !flag.who_pays_asked_late.education]` `→ who-pays`

→ instructions

## who-pays | Who Pays

⚙️ Who pays, second and last time (Claude, skeleton). The same choice as at the first sitting, offered once in the late mandate; the form in force is the first option. Must convey: this is the last chance to change it this term, and changing back returns what was lost at once (engine: applyServiceForms). Compass as at the first sitting, by the step taken from the form in force. Tone: brief; the minister has seen a year of the current arrangement.

> **Helena Kaval:** "Before the instructions. This is the last time this term we can change who pays."

1. **"Leave it as it is."** `[flag: who_pays_asked_late.education = true]` `→ instructions`
   ↳ > **Helena Kaval:** "Then the arrangement stays."
2. **"Keep it free. The Treasury pays."** `[show if: flag.control.education == 'mixed']` `[flag: control.education = state]` `[flag: who_pays_asked_late.education = true]` `[+1 ECON]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll withdraw the charge."
3. **"Keep it free. The Treasury pays."** `[show if: flag.control.education == 'private']` `[flag: control.education = state]` `[flag: who_pays_asked_late.education = true]` `[+2 ECON]` `[+1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll take the service back. It will cost what it cost before."
4. **"Fees for the later years, and contracted schools."** `[show if: !flag.control.education || flag.control.education == 'state']` `[flag: control.education = mixed]` `[flag: who_pays_asked_late.education = true]` `[-1 ECON]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll write the fee and the exemptions. The contracts go out this term."
5. **"Fees for the later years, and contracted schools."** `[show if: flag.control.education == 'private']` `[flag: control.education = mixed]` `[flag: who_pays_asked_late.education = true]` `[+1 ECON]` `[+1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll write the fee and the exemptions. The contracts go out this term."
6. **"Families pay. Private schools take the places."** `[show if: !flag.control.education || flag.control.education == 'state']` `[flag: control.education = private]` `[flag: who_pays_asked_late.education = true]` `[-2 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll tell the districts. They will ask what happens to the children who cannot pay."
7. **"Families pay. Private schools take the places."** `[show if: flag.control.education == 'mixed']` `[flag: control.education = private]` `[flag: who_pays_asked_late.education = true]` `[-1 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll tell the districts. They will ask what happens to the children who cannot pay."

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.education`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Expand basic education"** `[show if: !flag.initiative.basic_education && !flag.mandate.basic_education]` `[flag: mandate.basic_education = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I’ll start with the schools that can fill the posts."
2. **"Fund research and higher education"** `[show if: !flag.initiative.higher_ed && !flag.mandate.higher_ed]` `[flag: mandate.higher_ed = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I'll ring the department heads before they go home. There are graduates waiting to hear whether they can afford to take a place."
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

## curriculum | The Curriculum

Helena Kaval does not open the folder of vacancies. She has a single page in front of her.

> `[if: flag.faith_concession == 'curriculum']` **Helena Kaval:** "I learned from the newspapers that Pastor Baal's church is to write an hour of the basic curriculum. I run the ministry that would have to teach it."

> `[if: flag.nf_pact == 'curriculum']` **Helena Kaval:** "I learned from Senator Daur's office that the National Front is to choose the history syllabus. I run the ministry that would have to print it."

> **Helena Kaval:** "I have served three governments. None of them asked me to let a pulpit or a party into the classroom. Withdraw it, Madam President, or accept my resignation. I would rather you chose the first."

1. **"A voluntary hour, outside class time. The schools lend the room and nothing else."** `[show if: flag.faith_concession == 'curriculum']` `[flag: curriculum_answer = voluntary]` `[kaval loyalty -1]` `[fff opinion -1]` `→ curriculum-after`
   ↳ > **Helena Kaval:** "A room after four o'clock, and no teacher of mine in it. I can sign that. The Pastor will say it is less than he was promised. It is."
2. **"You're right. I withdraw it."** `[flag: curriculum_answer = withdrawn]` `[kaval loyalty +2]` `[if: flag.nf_pact == 'curriculum']` `[nf opinion_rv -2]` `[flag: history_list_withdrawn = true]` `[flag: nf_channel = declined]` `[flag: nf_pact = false]` `[if: flag.faith_concession == 'curriculum']` `[fff opinion_rv -2]` `[-1 RELIG]` `[flag: faith_concession = withdrawn]` `→ curriculum-after`
   ↳ > **Helena Kaval:** "Thank you. I'll write the letter myself, so that it is the ministry that refuses and not you."
3. **"The promise stands. I'm sorry, Helena."** `[flag: curriculum_answer = kept]` `[flag: kaval_resigned = true]` `[media opinion -1]` `[ca opinion -1]` `[if: flag.faith_concession == 'curriculum']` `[+1 RELIG]` `[fff opinion +1]` `[if: flag.nf_pact == 'curriculum']` `[nf opinion +1]` `→ curriculum-gone`
   ↳ > **Helena Kaval:** "Then my deputy will bring you the timetable. She is capable. She will not like it either."

## curriculum-gone

She leaves the single page on the table. It is her letter, dated this morning.

→ END

## curriculum-after

`[if: flag.mandate_open.education && (flag.midterm_budget_signed || done.term-final-allocation)]` `→ opening`

→ END
