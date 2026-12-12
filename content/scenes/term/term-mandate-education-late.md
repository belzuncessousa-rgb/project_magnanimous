---
id: term-mandate-education-late
title: "Education — Final instructions"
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

> **Helena Kaval:** "The districts sent their vacancies with the names of the schools that can take another teacher. The university sent the same thing for research places. Where there isn't a supervisor yet, it has left a space."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Helena Kaval:** "I’ve allowed for salaries and research places in my budget. We’d still need 5.0 billion from Treasury to start each programme."

`[if: !flag.who_pays_asked_late.education]` `→ who-pays`

→ instructions

## who-pays | Who Pays

⚙️ Who pays, second and last time (Claude, skeleton). The same choice as at the first sitting, offered once in the late mandate; the form in force is the first option. Must convey: this is the last chance to change it this term, and changing back returns what was lost at once (engine: applyServiceForms). Compass as at the first sitting, by the step taken from the form in force. Tone: brief; the minister has seen a year of the current arrangement.

> **Helena Kaval:** "The schools are about to send the enrolment forms home. This is our last chance this term to decide whether the families get a bill with them."

1. **"Leave it as it is."** `[flag: who_pays_asked_late.education = true]` `→ instructions`
   ↳ > **Helena Kaval:** "I'll have the districts send the forms on the terms they're using now."
2. **"Keep it free. The Treasury pays."** `[show if: flag.control.education == 'mixed']` `[flag: control.education = state]` `[flag: who_pays_asked_late.education = true]` `[+1 ECON]` `→ instructions`
   ↳ > **Helena Kaval:** "I'll tell the districts to take the later-years fee off the forms."
3. **"Keep it free. The Treasury pays."** `[show if: flag.control.education == 'private']` `[flag: control.education = state]` `[flag: who_pays_asked_late.education = true]` `[+2 ECON]` `[+1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I'll send the schools the Treasury instructions. They can stop giving families a price for the place."
4. **"Fees for the later years, and contracted schools."** `[show if: !flag.control.education || flag.control.education == 'state']` `[flag: control.education = mixed]` `[flag: who_pays_asked_late.education = true]` `[-1 ECON]` `→ instructions`
   ↳ > **Helena Kaval:** "I'll put the later-years fee and the exemptions on the forms before the schools send them."
5. **"Fees for the later years, and contracted schools."** `[show if: flag.control.education == 'private']` `[flag: control.education = mixed]` `[flag: who_pays_asked_late.education = true]` `[+1 ECON]` `[+1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I'll have the districts tell the schools which years will carry a fee and where families apply for an exemption."
6. **"Families pay. Private schools take the places."** `[show if: !flag.control.education || flag.control.education == 'state']` `[flag: control.education = private]` `[flag: who_pays_asked_late.education = true]` `[-2 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I'll tell the districts who will enrol the children. They'll need a number to give the parents who can't meet the price."
7. **"Families pay. Private schools take the places."** `[show if: flag.control.education == 'mixed']` `[flag: control.education = private]` `[flag: who_pays_asked_late.education = true]` `[-1 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I'll tell the districts the schools will bill families directly. Parents who already filled in the exemption form will ask who can answer them."

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.education`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Expand basic education"** `[show if: !flag.initiative.basic_education && !flag.mandate.basic_education]` `[flag: mandate.basic_education = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I'll ask for the names beside those vacancies first. The head can send a start date home once a teacher has accepted."
2. **"Fund research and higher education"** `[show if: !flag.initiative.higher_ed && !flag.mandate.higher_ed]` `[flag: mandate.higher_ed = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I'll ring the department heads before they go home. There are graduates waiting to hear whether they can afford to take a place."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.basic_education || flag.mandate.higher_ed)]` `→ END`
   ↳ > **Helena Kaval:** "Then the schools can keep the appointments they've made. I'll ask the districts to leave the empty posts on the return."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.basic_education || flag.mandate.higher_ed]` `→ END`
   ↳ > **Helena Kaval:** "I’ll ring the others and tell them we can’t give them a date yet."

## more

`[if: flag.mandate_left.education > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Helena Kaval:** "There's room in the signed total for the other request too. You can give me that instruction now if you want it started."

→ instructions

## curriculum | The Curriculum

Kaval leaves the vacancy folder to one side. She sets the disputed papers in front of you and keeps a folded sheet by her hand.

> `[if: flag.faith_concession == 'curriculum']` **Helena Kaval:** "Pastor Baal has a family hour on the draft timetable. A head wrote to ask what she should put in the attendance book if a parent takes a child home for that hour. I need to be able to answer her."

> `[if: flag.nf_pact == 'curriculum']` **Helena Kaval:** "Senator Daur's office has sent a list of chapters to remove from the history syllabus. My staff are the ones the teachers will ask what they can put on the exam."

> **Helena Kaval:** "Three governments have asked me to change what a school teaches. I've always been willing to go into a staff room and explain why I signed. I wouldn't sign this. If you want it to go ahead, you'll need another minister."

1. **"A voluntary hour, outside class time. The schools lend the room and nothing else."** `[show if: flag.faith_concession == 'curriculum']` `[flag: curriculum_answer = voluntary]` `[kaval loyalty -1]` `[fff opinion -1]` `→ curriculum-after`
   ↳ > **Helena Kaval:** "A room after four o'clock. Families decide whether to come, and the school takes no attendance. I'll tell the head she can lend the key."
   ↳ > `[if: flag.nf_pact == 'curriculum']` **Helena Kaval:** "That takes care of the timetable. What do I tell the history teachers?"
2. **"You're right. I withdraw it."** `[flag: curriculum_answer = withdrawn]` `[kaval loyalty +2]` `[if: flag.nf_pact == 'curriculum']` `[nf opinion_rv -2]` `[flag: history_list_withdrawn = true]` `[flag: nf_channel = declined]` `[flag: nf_pact = false]` `[if: flag.faith_concession == 'curriculum']` `[fff opinion_rv -2]` `[-1 RELIG]` `[flag: faith_concession = withdrawn]` `→ curriculum-after`
   ↳ > **Helena Kaval:** "I'll tell the heads to use the timetable and books they already have. If anyone asks who sent the notice, give them my number."
3. **"The promise stands. I'm sorry, Helena."** `[flag: curriculum_answer = kept]` `[flag: kaval_resigned = true]` `[media opinion -1]` `[ca opinion -1]` `[if: flag.faith_concession == 'curriculum']` `[+1 RELIG]` `[fff opinion +1]` `[if: flag.nf_pact == 'curriculum']` `[nf opinion +1]` `→ curriculum-gone`
   ↳ > **Helena Kaval:** "My deputy has the schools' questions. She can bring you the file in the morning. I leave the letter with you."

## curriculum-gone

She unfolds the sheet beside her hand. It is her letter, dated this morning.

→ END

## curriculum-after

`[if: flag.mandate_open.education && (flag.midterm_budget_signed || done.term-final-allocation)]` `→ opening`

→ END
