---
id: term-late-services
title: "The Last Run"
kind: briefing
location: mognagna
required: false
scheduled: true
when: "flag.first_budget_signed || (!flag.curriculum_answer && !flag.kaval_resigned && (flag.faith_concession == 'curriculum' || flag.nf_pact == 'curriculum')) || (!flag.kaval_resigned && flag.nf_pact == 'curriculum' && flag.curriculum_answer && flag.curriculum_answer != 'kept' && !flag.syllabus_answer)"
background: president-office
portraits: [dara, kaval]
chapter: 7
turn: 2
---

⚙️ The last service run of the term, widened to every government (pacing and education dossiers; draft 2 D "6.2" for the curriculum section). Owin Dara reports what Health and the transfers actually reached; then Education reports. A government that funded nothing hears what the inherited services managed and who waited. Dara wants the record published with its gaps; Helena Kaval wants her posts filled and her classroom kept free of pulpits and parties. Three threads, as sections of one meeting: the service record (always), Kaval's letter (when she brought one at 5.2 and the promise to restore her budget was not kept: she leaves, `kaval_resigned`), and the curriculum question (when a church or a party was given a line in the timetable and nobody has answered Kaval yet). Tone: a minister reading a list; the feeling is in what is missing from it.
⚙️ Earlier decisions answered for: the programmes funded at the three green cases (`initiative.transfers`, `initiative.public_health`, `initiative.basic_education`, `initiative.higher_ed`), who pays for the services (`control.health`, `control.education`), Kaval's unsent letter at 5.2 (`kaval_letter == 'held'`, `education_restore_promise`), Pastor Baal's family hour at 6.2 (`faith_concession == 'curriculum'`) and the National Front's history syllabus (`nf_pact == 'curriculum'`). The curriculum section is one section written in two hosts, `term-mandate-education-late` (6.2) and this scene: it plays in whichever comes first after the ask and never twice (the first answer writes `curriculum_answer` and hides the second; `kaval_resigned` hides both). The scene's gate also opens for the pending question alone. Keep the two copies in step: same options, same flags (`curriculum_answer` = voluntary / withdrawn / kept; withdrawn writes `faith_concession = withdrawn` or `nf_pact = false` with `nf_channel = declined`; kept is `kaval_resigned`). The voluntary hour is offered only for the family hour. Later: `late_service_public` / `late_service_followup` are one claim at the campaign (8.2) and one epilogue line; `kaval_resigned` puts an acting minister in every later Education line; `curriculum_answer` is read by the epilogue and by Pastor Muul at 8.2.

## opening

> `[if: flag.initiative.transfers]` **Owin Dara:** "The first approved payment appears here. When someone says they’re still waiting, I want to know which office has their request."

> `[if: flag.initiative.public_health]` **Owin Dara:** "The longer clinic hours ran to the end of the year in every district that got them. This is the list of districts that did not, and why."

> `[if: !flag.initiative.transfers && !flag.initiative.public_health]` **Owin Dara:** "We ran what we inherited. The clinics opened on the days they always opened. This is the count of people who came on the other days."

> `[if: flag.control.health == 'private' || flag.control.health == 'mixed']` **Owin Dara:** "Since the charge came in, fewer people come in the last week of the month."

`[if: flag.sugar_bay_bus]` Among the returns from Sugar Bay General is a page from the children's appointment book. You recognise the town the woman with the little boy came from. The receptionist has marked its patients with a small pencilled three.

> `[if: flag.sugar_bay_bus]` **Owin Dara:** "That's when their bus leaves. She puts those names up for morning appointments when a place comes free. I asked her how she found out the times. She said the mothers had been telling her for years."

⚙️ The lean state at the counter (Claude, review round 2 T20): after the lower-and-simpler tax law Lara cut procurement and payroll (`lean_state`, `institution-tax-notice` at 4.3). Dara, or the acting minister, names where the hours went: the district offices of Mognagna and Ibira. One line; it is the price of that choice said by the person who runs the counters.

> `[if: flag.lean_state == true]` **Owin Dara:** "The payroll cut of two years ago is in this table too. The district offices in Mognagna and Ibira open three days a week now. The requests did not fall by two days."

`[if: flag.tobacco_reports]` At the back are the quarterly returns you asked for at Sugar Bay. The two hospitals in Ibicuí have begun marking repeat admissions. A patient who goes home and comes back three times appears on the old graph as three separate cases. On the new sheet you can follow the same person through the year.


`[if: flag.sugar_bay_hours_response == 'notice']` Inês Vidal encloses the notice you asked the district to send out. The printer had left off the Saturday hours to make the addresses fit. Vidal has put them back by hand on the copy pinned at the bus station.

`[if: flag.sugar_bay_hours_response == 'cost']` Vidal's estimate from Sugar Bay gives the wages for an extra Saturday alongside the number of patients who could catch the bus that day. The line for an authorising signature is empty. You asked her what it would cost.

`[if: flag.sugar_bay_hours_response == 'report']` In the Sugar Bay return, Inês Vidal has crossed out “patients seen” and written “appointments offered”. Underneath she has entered the smaller number who actually made it to the desk.

→ schools

## schools

⚙️ Education's report: one line by what was funded. Then, in order of precedence, Kaval's letter or the curriculum question. If Kaval has already resigned the acting minister reports and neither section plays.

> `[if: !flag.kaval_resigned && flag.initiative.basic_education]` **Helena Kaval:** "The first-year teachers in the Ibira districts have finished a full year. Most of them asked to stay. That has not happened before."

> `[if: !flag.kaval_resigned && flag.initiative.higher_ed]` **Helena Kaval:** "The university placements are filled. Tekoku has a waiting list for the first time in ten years."

> `[if: !flag.kaval_resigned && !flag.initiative.basic_education && !flag.initiative.higher_ed]` **Helena Kaval:** "I have nothing new to report, because nothing new was funded. The posts that were empty when you took office are empty."

> `[if: flag.kaval_resigned]` **Acting Education Minister:** "The ministry's return is in the folder, Madam President. The vacancies are listed by district."

> `[if: !flag.kaval_resigned && flag.school_term_followup == 'staffing']` **Helena Kaval:** "You asked the districts to cost the empty posts. Here, beside each salary, is the date somebody signed on. Where that space is blank, the school is still looking."

> `[if: !flag.kaval_resigned && flag.school_term_followup == 'supervisors' && flag.initiative.higher_ed]` **Helena Kaval:** "I brought the names you asked for. Each student has the name of the supervisor who'll meet them on their first day."

> `[if: !flag.kaval_resigned && flag.school_term_followup == 'supervisors' && !flag.initiative.higher_ed]` **Helena Kaval:** "I have the supervisors' names. I've asked them to hold off writing to students until there's money for the places."

`[if: flag.school_term_followup == 'registers']` A child's exercise book comes round the table with the district return. A strip of blue paper marks a page of long division. In the margin, the teacher has put a tick against every sum.

> `[if: flag.school_term_followup == 'registers']` **Lara Vento:** "What was wrong with this one?"

> `[if: flag.school_term_followup == 'registers' && !flag.kaval_resigned]` **Helena Kaval:** "The school had her down as absent for a fortnight. Her father took the book to Marta Leal at the market. She found the girl on the next line down."

`[if: flag.school_term_followup == 'registers']` Marta has clipped a note to the cover. *They corrected the whole column. Please send the book back on Thursday's bus. She has a test on Friday.*

> `[if: !flag.kaval_resigned && flag.school_term_followup == 'dates']` **Helena Kaval:** "The schools sent the dates home, as you asked. One head wrote back to say she still had a vacancy. She'd left her own number for the parents to ring."

> `[if: !flag.kaval_resigned && flag.kaval_letter == 'held' && flag.education_restore_promise && (flag.budget.education == 'regular' || flag.budget.education == 'high')]` **Helena Kaval:** "I rang the caretaker after the allocation was signed. He wanted to know if he could tell the families when the room would open. I told him to wait until we had a teacher's name. The district can offer the post now."

> `[if: !flag.kaval_resigned && flag.kaval_letter == 'held' && flag.education_restore_promise && (flag.budget.education == 'regular' || flag.budget.education == 'high')]` **Lara Vento:** "And your letter?"

> `[if: !flag.kaval_resigned && flag.kaval_letter == 'held' && flag.education_restore_promise && (flag.budget.education == 'regular' || flag.budget.education == 'high')]` **Helena Kaval:** "I took it home. You kept your word about the allocation."

`[if: !flag.kaval_resigned && flag.kaval_letter == 'held' && !(flag.education_restore_promise && (flag.budget.education == 'regular' || flag.budget.education == 'high'))]` `→ letter`

`[if: !flag.curriculum_answer && !flag.kaval_resigned && (flag.faith_concession == 'curriculum' || flag.nf_pact == 'curriculum')]` `→ curriculum`

`[if: !flag.kaval_resigned && flag.nf_pact == 'curriculum' && flag.curriculum_answer && flag.curriculum_answer != 'kept' && !flag.syllabus_answer]` `→ syllabus`

→ record

## letter | Kaval's Letter

⚙️ The letter she did not send at 5.2. The budget was not restored at the final allocation, so she sends it now. No choice changes it; Lara chooses only how she takes it. Helena Kaval is the one further authored departure of the term.

> `[if: flag.education_restore_promise]` **Helena Kaval:** "Last year I showed you a letter and put it back in my bag. You said the next allocation would restore a minimum. I have read the final allocation. I am sending the letter today."

> `[if: !flag.education_restore_promise]` **Helena Kaval:** "When I showed you this at the school, you told me to keep the budget as it was. I stayed for the final allocation. I've read it now. My letter is signed."

1. **"I'm sorry it came to this. Thank you for the four years."** `[flag: kaval_resigned = true]` `[flag: kaval_exit = thanked]` `→ record`
   ↳ > **Helena Kaval:** "I would rather have had the teachers."
2. **Take the letter without a word** `[flag: kaval_resigned = true]` `[flag: kaval_exit = silent]` `→ record`
   ↳ She puts it on the desk, squares it, and goes.

## curriculum | The Timetable

⚙️ Kaval's red line: churches or parties writing the curriculum. Somebody was promised an hour of it. She asks Lara to withdraw it or accept her resignation. A real decision about church and state, so it carries its compass mark; it is the last one of the term on that axis and closes a bargain made at 6.2 or 6.3, it does not open a new one.

> `[if: flag.faith_concession == 'curriculum']` **Helena Kaval:** "The family hour. Pastor Baal's people have sent me a syllabus for it, on Tabernacle paper. I will not sign a timetable a church has written."

> `[if: flag.faith_concession != 'curriculum' && flag.nf_pact == 'curriculum']` **Helena Kaval:** "The history syllabus. Senator Daur's office has sent me the chapters it wants removed. I will not sign a timetable a party has written."

> `[if: flag.faith_concession != 'curriculum' && flag.nf_pact == 'curriculum' && flag.nominee.nf_commission == 'accepted']` **Helena Kaval:** "The commission's chairman signed the list of chapters before it reached my ministry. I am told you were asked about him by name."

> **Helena Kaval:** "Withdraw it, or accept my resignation. I would prefer the first."

1. **"A voluntary hour, outside class time. The schools lend the room and nothing else."** `[show if: flag.faith_concession == 'curriculum']` `[flag: curriculum_answer = voluntary]` `[kaval loyalty -1]` `[fff opinion -1]`
   ↳ > **Helena Kaval:** "I can accept that. I will stay."
2. **"You're right. I withdraw it. I'll tell them myself."** `[flag: curriculum_answer = withdrawn]` `[kaval loyalty +2]` `[if: flag.faith_concession != 'curriculum' && flag.nf_pact == 'curriculum']` `[-1 IDEN]` `[if: flag.nf_pact == 'curriculum']` `[nf opinion_rv -2]` `[flag: nf_channel = declined]` `[flag: nf_pact = false]` `[if: flag.faith_concession == 'curriculum']` `[fff opinion_rv -2]` `[-1 RELIG]` `[flag: faith_concession = withdrawn]`
   ↳ > **Helena Kaval:** "Thank you. They will say you broke your word."
3. **"It stays as agreed."** `[flag: curriculum_answer = kept]` `[flag: kaval_resigned = true]` `[flag: kaval_exit = curriculum]` `[media opinion -1]` `[ca opinion -1]` `[if: flag.nf_pact == 'curriculum']` `[nf opinion +1]` `[if: flag.faith_concession != 'curriculum']` `[+1 IDEN]` `[if: flag.faith_concession == 'curriculum']` `[+1 RELIG]` `[fff opinion +1]`
   ↳ > **Helena Kaval:** "Then you will have my letter in the morning. I hope the hour is worth a ministry."

→ syllabus-gate

## syllabus-gate

`[if: !flag.kaval_resigned && flag.nf_pact == 'curriculum' && flag.curriculum_answer && flag.curriculum_answer != 'kept' && !flag.syllabus_answer]` `→ syllabus`

→ record

## syllabus | The History Syllabus

⚙️ The National Front's history syllabus is put to Kaval even when the timetable question was already answered (Claude, review round 2 B26): the deal with Daur at 6.3 (`nf_pact == 'curriculum'`, `party-nf-terms`) can come after her answer on the family hour, and a voluntary hour does not cover it. Her red line is the classroom: a room after four o'clock is one thing, the chapters of a history book are another. Two answers, the same prices as in the curriculum section; `syllabus_answer` = withdrawn / kept. Daur and the Front answer for a withdrawal through `nf_channel`.

> **Helena Kaval:** "There is a second paper. Senator Daur's office has sent me the chapters of the history syllabus it wants removed. A room after four o'clock is one thing. This is the classroom. Withdraw it, or accept my resignation."

1. **"Withdraw the syllabus. I'll tell Senator Daur myself."** `[flag: syllabus_answer = withdrawn]` `[kaval loyalty +2]` `[-1 IDEN]` `[nf opinion_rv -2]` `[flag: nf_channel = declined]` `[flag: nf_pact = false]`
   ↳ > **Helena Kaval:** "Thank you. He will say you broke your word. The children will read the whole book."
2. **"The syllabus stays as agreed with the Front."** `[flag: syllabus_answer = kept]` `[flag: kaval_resigned = true]` `[flag: kaval_exit = curriculum]` `[media opinion -1]` `[ca opinion -1]` `[nf opinion +1]` `[+1 IDEN]`
   ↳ > **Helena Kaval:** "Then you will have my letter in the morning. I hope the chapters are worth a ministry."

→ record

## record

⚙️ What is done with the record itself. Either is an answer; neither moves an index. Read at the campaign and in the epilogue.

⚙️ One line of invitation (3 December): the year's count at Sugar Bay (`party-faith-count`) is an optional stop of its own in this turn, and the Health minister says it exists. Spoken by the acting minister if Dara has left.

> `[if: flag.first_budget_signed && !done.party-faith-count]` **Owin Dara:** "One more thing for your diary. Sugar Bay closes its count of the dry season this week, and both churches bring their books. Nobody expects you there. If you came, they would notice."

1. **"Publish the record, with the gaps in it."** `[flag: late_service_public = true]`
   ↳ > **Owin Dara:** "Then people can find their own district on it."
2. **"Check the unresolved cases first."** `[flag: late_service_followup = true]`
   ↳ > **Owin Dara:** "I'll ask each office what it still owes, and to whom."

→ END
