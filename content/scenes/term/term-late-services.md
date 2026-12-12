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

The Health minister opens the district returns to the pages the clerks have sent back with corrections. A folded appointment slip marks one of them.

> `[if: flag.initiative.transfers]` **Owin Dara:** "The approved payment is on the left. The district enters the date it paid in the next column. Where there's a blank, I want a number a household can call to find out where the request is."

> `[if: flag.initiative.public_health]` **Owin Dara:** "Here are the longer clinic hours the districts actually staffed. The other column is for hours they wanted to offer. The desk can tell you what happened in each of those districts."

> `[if: !flag.initiative.transfers && !flag.initiative.public_health]` **Owin Dara:** "These are the services already in place. On the left are the days the clinics took patients. On the right are the people who turned up when the desk was closed. A receptionist kept a tally on the back of the notice."

> `[if: flag.control.health == 'private' || flag.control.health == 'mixed']` **Owin Dara:** "Since the charge came in, the desks have been quieter in the last week of the month. One of the receptionists says the first thing people ask her now is whether she can hold a place until payday."

`[if: flag.sugar_bay_bus]` Among the returns from Sugar Bay General is a page from the children's appointment book. You recognise the town the woman with the little boy came from. The receptionist has marked its patients with a small pencilled three.

> `[if: flag.sugar_bay_bus]` **Owin Dara:** "That's when their bus leaves. When a morning appointment opens up, she checks those names first. She told me she'd known the time for years. The mothers had been telling her at the desk."

⚙️ The lean state at the counter (Claude, review round 2 T20): after the lower-and-simpler tax law Lara cut procurement and payroll (`lean_state`, `institution-tax-notice` at 4.3). Dara, or the acting minister, names where the hours went: the district offices of Mognagna and Ibira. One line; it is the price of that choice said by the person who runs the counters.

> `[if: flag.lean_state == true]` **Owin Dara:** "The district offices in Mognagna and Ibira open three days a week since the payroll cut. One clerk says he spends the first morning answering the envelopes people pushed under the door while he was out."

`[if: flag.tobacco_reports]` At the back are the quarterly returns you asked for at Sugar Bay. The two hospitals in Ibicuí have begun marking repeat admissions. A patient who goes home and comes back three times appears on the old graph as three separate cases. On the new sheet you can follow the same person through the year.


`[if: flag.sugar_bay_hours_response == 'notice']` Inês Vidal encloses the notice you asked the district to send out. The printer had left off the Saturday hours to make the addresses fit. Vidal has put them back by hand on the copy pinned at the bus station.

`[if: flag.sugar_bay_hours_response == 'cost']` Vidal's estimate from Sugar Bay gives the wages for an extra Saturday alongside the number of patients who could catch the bus that day. The line for an authorising signature is empty. You asked her what it would cost.

`[if: flag.sugar_bay_hours_response == 'report']` In the Sugar Bay return, Inês Vidal has crossed out “patients seen” and written “appointments offered”. Underneath she has entered the smaller number who actually made it to the desk.

`[if: flag.sugar_bay_hours_response == 'cost']` `→ saturday`

→ schools

## saturday | A Saturday at Sugar Bay

Vidal has put a second sheet under the estimate. Down the left are the names of people who lost a day's pay the last time they came. A dozen have the same employer.

> **Owin Dara:** "The packing house closes at noon on Saturday. It's a ten-minute walk. We could get through that whole sheet in one afternoon."

> `[if: flag.initiative.public_health && flag.budget.health != 'cut']` **Owin Dara:** "I can move a team from Thursday. The people who come in on the Thursday bus would have to wait another week. Keeping both days would cost another 2.0 billion."

> `[if: !flag.initiative.public_health || flag.budget.health == 'cut']` **Owin Dara:** "Every team on that rota is already covering two desks. I’d need another 2.0 billion to cover the extra shift."

> `[if: flag.control.health == 'mixed' || flag.control.health == 'private']` **Owin Dara:** "That includes the patients' fees. Otherwise half the names on that page will wait for payday."

1. **"Keep the weekday list. Give them the first cancellations."** `[flag: sugar_bay_saturday = waiting]`
   ↳ Vidal has left a space for a telephone number beside each name. Three people have given the number of the packing house.
2. **"Pay for Saturday. Leave the weekday appointments alone."** `[cost: 2 FC]` `[flag: sugar_bay_saturday = extra]` `[health +1 @ mognagna]`
   ↳ > **Owin Dara:** "I'll ask the forewoman to put the times up by the clock. Give the first place to whoever has to open up again on Monday."
3. **"Move the Thursday team for one week."** `[show if: flag.initiative.public_health && flag.budget.health != 'cut']` `[flag: sugar_bay_saturday = moved]` `[unions opinion +1]` `[approval -1 @ mognagna]`
   ↳ > **Owin Dara:** "I'll have the desk ring the Thursday patients before they buy their tickets."

→ schools

## schools

⚙️ Education's report: one line by what was funded. Then, in order of precedence, Kaval's letter or the curriculum question. If Kaval has already resigned the acting minister reports and neither section plays.

> `[if: !flag.kaval_resigned && flag.initiative.basic_education]` **Helena Kaval:** "The new teachers in the Ibira districts finished their first year. Most of them asked to stay. One head gave me her list for next term with the same names on it. She's left their desks as they were."

> `[if: !flag.kaval_resigned && flag.initiative.higher_ed]` **Helena Kaval:** "Tekoku filled its university placements and has a waiting list. The department has put the names of the supervisors beside the students they've taken. I asked it to keep the other students on the page so we can see whom it still owes an answer."

> `[if: !flag.kaval_resigned && !flag.initiative.basic_education && !flag.initiative.higher_ed]` **Helena Kaval:** "These are the posts the districts could fill on the ordinary budget. The head at one school sent back the same vacancy notice as last term. She changed the date at the top."

> `[if: flag.kaval_resigned]` **Acting Education Minister:** "The ministry's return is in the folder, Madam President. The vacancies are listed by district."

> `[if: !flag.kaval_resigned && flag.school_term_followup == 'staffing']` **Helena Kaval:** "You asked the districts to cost the empty posts. Here's what each post would cost. Where somebody has signed on, their name and start date are beside it. This school has costed both posts down to the bus fare. Both lines are blank."

> `[if: !flag.kaval_resigned && flag.school_term_followup == 'supervisors' && flag.initiative.higher_ed]` **Helena Kaval:** "I brought the names you asked for. Each student has the name of the supervisor who'll meet them on their first day."

> `[if: !flag.kaval_resigned && flag.school_term_followup == 'supervisors' && !flag.initiative.higher_ed]` **Helena Kaval:** "I have the supervisors' names. I've asked them to hold off writing to students until there's money for the places."

`[if: flag.school_term_followup == 'registers']` A child's exercise book comes round the table with the district return. A strip of blue paper marks a page of long division. In the margin, the teacher has put a tick against every sum.

> `[if: flag.school_term_followup == 'registers']` **Lara Vento:** "What was wrong with this one?"

> `[if: flag.school_term_followup == 'registers' && !flag.kaval_resigned]` **Helena Kaval:** "The school had her down as absent for a fortnight. Her father took the book to Marta Leal at the market. She found the girl on the next line down."

`[if: flag.school_term_followup == 'registers']` Marta has clipped a note to the cover. *They corrected the whole column. Please send the book back on Thursday's bus. She has a test on Friday.*

> `[if: !flag.kaval_resigned && flag.school_term_followup == 'dates']` **Helena Kaval:** "The schools sent the dates home, as you asked. One head wrote back to say she still had a vacancy. She'd left her own number for the parents to ring."

> `[if: !flag.kaval_resigned && flag.kaval_letter == 'held' && flag.education_restore_promise && (flag.budget.education == 'regular' || flag.budget.education == 'high')]` **Helena Kaval:** "As soon as the allocation was signed, the district put the post out. I rang the caretaker. He's kept the desks in the locked room. I told him we'd give him the teacher's name before he put anything up for the parents."

> `[if: !flag.kaval_resigned && flag.kaval_letter == 'held' && flag.education_restore_promise && (flag.budget.education == 'regular' || flag.budget.education == 'high')]` **Lara Vento:** "And your letter?"

> `[if: !flag.kaval_resigned && flag.kaval_letter == 'held' && flag.education_restore_promise && (flag.budget.education == 'regular' || flag.budget.education == 'high')]` **Helena Kaval:** "It stayed in my bag. The allocation gives us what you promised. Now I have to find someone for that room."

`[if: !flag.kaval_resigned && flag.kaval_letter == 'held' && !(flag.education_restore_promise && (flag.budget.education == 'regular' || flag.budget.education == 'high'))]` `→ letter`

`[if: !flag.curriculum_answer && !flag.kaval_resigned && (flag.faith_concession == 'curriculum' || flag.nf_pact == 'curriculum')]` `→ curriculum`

`[if: !flag.kaval_resigned && flag.nf_pact == 'curriculum' && flag.curriculum_answer && flag.curriculum_answer != 'kept' && !flag.syllabus_answer]` `→ syllabus`

→ appointments

## letter | Kaval's Letter

⚙️ The letter she did not send at 5.2. The budget was not restored at the final allocation, so she sends it now. No choice changes it; Lara chooses only how she takes it. Helena Kaval is the one further authored departure of the term.

> `[if: flag.education_restore_promise]` **Helena Kaval:** "Last year I put my letter back in my bag. You said the next allocation would restore a minimum. I checked the signed figures this morning. The district still can't offer the post. I'm handing you the letter today."

> `[if: !flag.education_restore_promise]` **Helena Kaval:** "At the school you told me to keep the budget where it was. I stayed until the final allocation came through. I've put a note beside each vacancy for whoever comes after me. My letter is signed."

1. **"I'm sorry it came to this. Thank you for the four years."** `[flag: kaval_resigned = true]` `[flag: kaval_exit = thanked]` `→ appointments`
   ↳ > **Helena Kaval:** "I would rather have had the teachers."
2. **Take the letter without a word** `[flag: kaval_resigned = true]` `[flag: kaval_exit = silent]` `→ appointments`
   ↳ She puts it on the desk, squares it, and goes.

## curriculum | The Timetable

⚙️ Kaval's red line: churches or parties writing the curriculum. Somebody was promised an hour of it. She asks Lara to withdraw it or accept her resignation. A real decision about church and state, so it carries its compass mark; it is the last one of the term on that axis and closes a bargain made at 6.2 or 6.3, it does not open a new one.

> `[if: flag.faith_concession == 'curriculum']` **Helena Kaval:** "Pastor Baal's people have sent the material for the family hour. They've put it on the timetable between two ordinary classes. The head wants to know if she has to mark the children absent if their parents ask to take them home."

> `[if: flag.faith_concession != 'curriculum' && flag.nf_pact == 'curriculum']` **Helena Kaval:** "Senator Daur's office has sent a list of chapters to remove from the history syllabus. The teachers are asking what to do with the exams they've set from the whole book."

> `[if: flag.faith_concession != 'curriculum' && flag.nf_pact == 'curriculum' && flag.nominee.nf_commission == 'accepted']` **Helena Kaval:** "The commission's chairman signed the list of chapters before it reached my ministry. I am told you were asked about him by name."

> **Helena Kaval:** "I owe the teachers an answer before they go back into class. I'll sign the instruction myself if you withdraw this. If it goes ahead, the signature will have to be somebody else's."

1. **"A voluntary hour, outside class time. The schools lend the room and nothing else."** `[show if: flag.faith_concession == 'curriculum']` `[flag: curriculum_answer = voluntary]` `[kaval loyalty -1]` `[fff opinion -1]`
   ↳ > **Helena Kaval:** "After classes end. No teacher has to take attendance. I'll send the head that instruction, and I'll stay."
2. **"You're right. I withdraw it. I'll tell them myself."** `[flag: curriculum_answer = withdrawn]` `[kaval loyalty +2]` `[if: flag.faith_concession != 'curriculum' && flag.nf_pact == 'curriculum']` `[-1 IDEN]` `[if: flag.nf_pact == 'curriculum']` `[nf opinion_rv -2]` `[flag: history_list_withdrawn = true]` `[flag: nf_channel = declined]` `[flag: nf_pact = false]` `[if: flag.faith_concession == 'curriculum']` `[fff opinion_rv -2]` `[-1 RELIG]` `[flag: faith_concession = withdrawn]`
   ↳ > **Helena Kaval:** "I'll tell the schools they can keep the timetable they issued. You'll want to make your calls before they hear it from a head."
3. **"It stays as agreed."** `[flag: curriculum_answer = kept]` `[flag: kaval_resigned = true]` `[flag: kaval_exit = curriculum]` `[media opinion -1]` `[ca opinion -1]` `[if: flag.nf_pact == 'curriculum']` `[nf opinion +1]` `[if: flag.faith_concession != 'curriculum']` `[+1 IDEN]` `[if: flag.faith_concession == 'curriculum']` `[+1 RELIG]` `[fff opinion +1]`
   ↳ > **Helena Kaval:** "I'll give the clerk my letter before I leave. The heads have the ministry's number. Make sure somebody is there to answer it in the morning."

→ syllabus-gate

## syllabus-gate

`[if: !flag.kaval_resigned && flag.nf_pact == 'curriculum' && flag.curriculum_answer && flag.curriculum_answer != 'kept' && !flag.syllabus_answer]` `→ syllabus`

→ appointments

## syllabus | The History Syllabus

⚙️ The National Front's history syllabus is put to Kaval even when the timetable question was already answered (Claude, review round 2 B26): the deal with Daur at 6.3 (`nf_pact == 'curriculum'`, `party-nf-terms`) can come after her answer on the family hour, and a voluntary hour does not cover it. Her red line is the classroom: a room after four o'clock is one thing, the chapters of a history book are another. Two answers, the same prices as in the curriculum section; `syllabus_answer` = withdrawn / kept. Daur and the Front answer for a withdrawal through `nf_channel`.

> **Helena Kaval:** "There's also Senator Daur's list. It gives the chapters his office wants out of the history syllabus. That changes what the teachers cover in class and what the pupils can be asked on the exam. I want the whole book to stay. If you sign his list, I'll leave."

1. **"Withdraw the syllabus. I'll tell Senator Daur myself."** `[flag: syllabus_answer = withdrawn]` `[kaval loyalty +2]` `[-1 IDEN]` `[nf opinion_rv -2]` `[flag: nf_channel = declined]` `[flag: nf_pact = false]`
   ↳ > **Helena Kaval:** "I'll write to the heads before they order the new books. They can use the ones they've already got and teach every chapter."
2. **"The syllabus stays as agreed with the Front."** `[flag: syllabus_answer = kept]` `[flag: kaval_resigned = true]` `[flag: kaval_exit = curriculum]` `[media opinion -1]` `[ca opinion -1]` `[nf opinion +1]` `[+1 IDEN]`
   ↳ > **Helena Kaval:** "I'll leave the draft with my letter. The secretary has the heads' questions about the chapters. Whoever signs this will have to answer them."

→ appointments

## appointments

`[if: flag.school_term_followup == 'staffing']` `→ hills`

→ record

## hills | The Hill Schools

A photograph slips out of the staffing return. Two schoolhouses, taken from the ridge between them. On the back Marta Leal has drawn the footpath. Twenty minutes each way.

> **Marta Leal, by telephone:** "The woman we sent up last winter came down on the third Sunday. She'd spent two Sundays waiting for somebody to go past so she'd have someone to talk to."

> `[if: education@mognagna >= 40]` **Marta Leal, by telephone:** "Two women from here passed the exam this year. They’ve applied together. I can offer them both posts if you'll let the district appoint ahead of the national list."

> `[if: education@mognagna < 40]` **Marta Leal, by telephone:** "Only one of the sisters passed this year. She won’t go up there on her own, and her sister can’t take the arithmetic paper again until June."

> **Marta Leal, by telephone:** "Two relief teachers will go for a term if we pay for lodgings. Or I can keep the morning bus going down to the valley. It leaves the ridge at five."

1. **"Keep the bus until the regular appointments come through."** `[flag: hill_schools = bus]`
   ↳ > **Marta Leal, by telephone:** "I'll ask the driver to sound his horn at the bend. In the dark he can go right past a child."
2. **"Pay for the rooms. Send the relief teachers together."** `[cost: 2 FC]` `[flag: hill_schools = relief]` `[education +1 @ mognagna]`
   ↳ > **Marta Leal, by telephone:** "Through the end of term. I'll put that in the letter home. Last time we had parents giving up places in the valley."
3. **"Give the two local applicants the posts. I'll answer for the exception."** `[show if: education@mognagna >= 40]` `[flag: hill_schools = local]` `[education +1 @ mognagna]` `[approval_rv +1 @ mognagna]` `[ca opinion -1]`
   ↳ > **Marta Leal, by telephone:** "The first woman on the national list has been waiting eighteen months. I'll give her the decision in writing so she can appeal."

→ record

## record

⚙️ What is done with the record itself. Either is an answer; neither moves an index. Read at the campaign and in the epilogue.

⚙️ One line of invitation (3 December): the year's count at Sugar Bay (`party-faith-count`) is an optional stop of its own in this turn, and the Health minister says it exists. Spoken by the acting minister if Dara has left.

> `[if: flag.first_budget_signed && !done.party-faith-count]` **Owin Dara:** "One more thing for your diary. Both churches are bringing their accounts to Sugar Bay this week to go over what they spent during the dry season. You’d be welcome if you had time to come."

1. **"Publish the record, with the gaps in it."** `[flag: late_service_public = true]`
   ↳ > **Owin Dara:** "I'll keep the district names on every page and put the office number beside the items still open."
2. **"Check the unresolved cases first."** `[flag: late_service_followup = true]`
   ↳ > **Owin Dara:** "I'll send each office its open cases. I want the contact who can answer for each one and the date they'll write back."

→ END
