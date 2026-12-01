---
id: term-late-services
title: "The Last Transfer Run"
kind: briefing
location: mognagna
required: false
scheduled: true
when: "flag.initiative.transfers || (!flag.curriculum_answer && !flag.kaval_resigned && (flag.faith_concession == 'curriculum' || flag.nf_pact == 'curriculum'))"
background: president-office
portraits: [dara, kaval]
chapter: 7
turn: 2
---

⚙️ Kaval's curriculum section (religion dossier N5 and review 1; nationalism review; merged plan 6.2, draft 2 D). One section, written in two hosts: `term-mandate-education-late` and `term-late-services`. It plays in whichever of the two comes first after somebody was promised the curriculum (Pastor Baal's family hour, `faith_concession == 'curriculum'`, or the National Front's history syllabus, `nf_pact == 'curriculum'`), and never twice: the first trigger writes `curriculum_answer` and hides the second. Helena Kaval's red line is a church or a party writing what children are taught. She asks Lara to withdraw it or accept her resignation. Tone: a minister who has prepared this sentence and says it without heat. Decision: `curriculum_answer` = voluntary / withdrawn / kept. Kept is the only road to `kaval_resigned`; from then on every scene has an acting Education minister (src/game/acting.ts), and this sitting ends without instructions. Withdrawing costs the one who was promised: Baal goes cold (`faith_concession = withdrawn`), or the Front's pact is void (`nf_pact = false`, `nf_channel = declined`). The voluntary hour outside class time is offered only for the family hour. Who answers later: Daur at 6.3 (`party-nf-terms` reads `curriculum_answer`), the Front's endorsement at 8.1, the schools line of the epilogue. Compass: keeping a church's hour +1 RELIG; withdrawing it -1 RELIG (the Front's syllabus moved IDEN when it was promised, in `party-nf-terms`). Keep the two copies of this section in step.
⚙️ In this host (7.2) the section is the fallback: it plays here only when Kaval's own sitting did not come after the promise. It runs before Dara's report; without the transfers programme it is the whole scene.

## arrival

`[if: !flag.curriculum_answer && !flag.kaval_resigned && (flag.faith_concession == 'curriculum' || flag.nf_pact == 'curriculum')]` `→ curriculum`

→ services

## services

`[if: !flag.initiative.transfers]` `→ END`

→ opening

## opening

> **Owin Dara:** "The first approved payment appears here. When someone says they’re still waiting, I want to know which office has their request."

1. **"Publish the cleared payment record."** `[flag: transfers_public = true]`
2. **"Check an unresolved application."** `[flag: transfers_followup = true]`

→ END

## curriculum | The Curriculum

Helena Kaval has asked to see you before the meeting. She is standing when you come in.

> `[if: flag.faith_concession == 'curriculum']` **Helena Kaval:** "I learned from the newspapers that Pastor Baal's church is to write an hour of the basic curriculum. I run the ministry that would have to teach it."

> `[if: flag.nf_pact == 'curriculum']` **Helena Kaval:** "I learned from Senator Daur's office that the National Front is to choose the history syllabus. I run the ministry that would have to print it."

> **Helena Kaval:** "I have served three governments. None of them asked me to let a pulpit or a party into the classroom. Withdraw it, Madam President, or accept my resignation. I would rather you chose the first."

1. **"A voluntary hour, outside class time. The schools lend the room and nothing else."** `[show if: flag.faith_concession == 'curriculum']` `[flag: curriculum_answer = voluntary]` `[kaval loyalty -1]` `[fff opinion -1]` `→ services`
   ↳ > **Helena Kaval:** "A room after four o'clock, and no teacher of mine in it. I can sign that. The Pastor will say it is less than he was promised. It is."
2. **"You're right. I withdraw it."** `[flag: curriculum_answer = withdrawn]` `[kaval loyalty +2]` `[if: flag.nf_pact == 'curriculum']` `[nf opinion -2]` `[flag: nf_channel = declined]` `[flag: nf_pact = false]` `[if: flag.faith_concession == 'curriculum']` `[fff opinion -2]` `[-1 RELIG]` `[flag: faith_concession = withdrawn]` `→ services`
   ↳ > **Helena Kaval:** "Thank you. I'll write the letter myself, so that it is the ministry that refuses and not you."
3. **"The promise stands. I'm sorry, Helena."** `[flag: curriculum_answer = kept]` `[flag: kaval_resigned = true]` `[media opinion -1]` `[ca opinion -1]` `[if: flag.faith_concession == 'curriculum']` `[+1 RELIG]` `[fff opinion +1]` `[if: flag.nf_pact == 'curriculum']` `[nf opinion +1]` `→ curriculum-gone`
   ↳ > **Helena Kaval:** "Then my deputy will bring you the timetable. She is capable. She will not like it either."

## curriculum-gone

She leaves the single page on the table. It is her letter, dated this morning.

→ END
