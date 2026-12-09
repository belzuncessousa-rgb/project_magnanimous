---
id: term-results
title: "First Results in the Districts"
kind: briefing
location: capital
required: true
scheduled: true
background: president-office
portraits: [livia, dara, kaval, marne, salgado, kesht, fontes]
openingCast: [livia]
chapter: 3
turn: 1
---

⚙️ The first results of the first budget, and the plainest statement of the chapter's question: what does the money do, and who notices? Livia keeps the machine running; this time she has asked each ministry for one person from where the money went, instead of a report. Each result is said by someone who lives with it (section F, rule 1): a nurse, a mother who collects the payment, a mayor, a teacher, a prosecutor. The ministers sit beside them and do not speak for them. One line each, shown only when that programme or total was signed at 2.3. A first, small, concrete result, never a success story; each person also names what the money has not reached.
⚙️ Earlier decisions answered for: every instruction given to a minister at 2.3 (`initiative.*`), every reduced total (`budget.* == 'cut'`), who pays for a clinic visit or a school place (`control.health`, `control.education`: the nurse and the head teacher say who stopped coming), the courts' one front (`judicial_target`), what Lara told the physics class at 1.3 (`grad_student`: the student from Mognagna took the grant, if there was one to take). These people should return: the same nurse, teacher and student are the natural voices of `term-late-services` (7.2) and `institution-school-term` (5.2). Kesht brings nobody, and says why. No decision here except how the office follows up; the deferred ceiling vote returns at the end when it is owed.

## opening

Livia has asked the ministries to bring along people who could tell you what changed where they live after the first budget passed. They wait in the anteroom and come in one at a time, each with the minister who invited them.

> **Livia Harvan:** "You’ve had the ministers’ reports. I thought you might like to ask the people who’ve been doing the work. A couple of them rang me to ask what to say. I told them that was up to them."

> `[if: flag.initiative.public_health]` **Nurse from a Sugar Bay clinic:** "There are two of us on the morning rota now. Before April I was alone. We still send people home at noon with a number for the next day."

> `[if: flag.initiative.public_health && (flag.control.health == 'mixed' || flag.control.health == 'private')]` **Nurse from a Sugar Bay clinic:** "Since the charge at the door, a mother brings the child who is worst and leaves the others at home."

> `[if: flag.initiative.transfers]` **Mother from the dry interior:** "The payment came on the fifth. I paid the shop what I owed since February. Two streets beyond mine, nobody is on the list yet."

> `[if: flag.budget.health == 'cut']` **District administrator:** "The amended rota is on the door. People are still arriving with the old copy."

> `[if: flag.budget.health != 'cut' && !flag.initiative.public_health && !flag.initiative.transfers]` **District administrator:** "We are working the same hours as before the budget. The requests we couldn’t answer are still here."

> `[if: flag.initiative.municipal_works]` **Mayor of a river town:** "The first municipal order reached us in May. A bridge deck and two culverts, and the crew started on Monday. Three towns upriver are still waiting for the form."

> `[if: flag.initiative.great_project_works]` **Site engineer:** "I’ve been with the works office since April. We’re getting the surveys ready now. That ought to save us a few weeks once somebody gets the contract."

> `[if: flag.initiative.basic_education]` **Teacher posted to Ibira:** "I was given a post in May. Forty-one children in my class. The room beside mine has a class and no teacher."

> `[if: flag.initiative.higher_ed && flag.grad_student == 'asked_stay']` **The student from Mognagna:** "You asked our class to stay. I took the grant and turned down the laboratory in Moreya. It pays less. The laboratories ask when the second call opens."

> `[if: flag.initiative.higher_ed && flag.grad_student == 'floor_first']` **The student from Mognagna:** "I got one of the grants. I sent the first money to my sister. Remember I told you she paid for my trip to sit the exam? She rang to ask whether I'd kept enough for the rent."

> `[if: flag.initiative.higher_ed && flag.grad_student == 'come_back']` **Graduate from Tekoku:** "I took one of the research grants. My old lab partner in Moreya sends me her results and I send her mine. Our supervisor used to have to do both halves of the work."

> `[if: flag.initiative.higher_ed && !flag.grad_student]` **Graduate from Tekoku:** "My grant pays enough to give up my shifts at the port. I can use the laboratory in the morning now, when there's somebody there to show me the equipment."

> `[if: flag.budget.education == 'cut']` **Head teacher:** "We merged classes to cover the term. The vacancies stay on the list, and so do the children waiting for them."

> `[if: flag.budget.education != 'cut' && (flag.control.education == 'mixed' || flag.control.education == 'private')]` **Head teacher:** "Since the fee for the later years, eleven of my pupils have not come back. I have written to each family."

> `[if: flag.initiative.judicial && flag.judicial_target != 2]` **Prosecutor from the upper Ibira:** "I have eleven files open on the river and a boat two days a week. A year ago there was no prosecutor in the town."

> `[if: flag.initiative.judicial && flag.judicial_target == 2]` **Registry clerk from Mognagna:** "The prosecutors asked my office for forty title books. We have found six. The estates' lawyers ask every morning which six."

> `[if: flag.initiative.anticorruption]` **Renata Salgado:** "The department has its first staff. Its first written request was for my own ministry's contracts. I signed the release."

> `[if: flag.initiative.labor_compact]` **Port delegate:** "We got the employers to sit down with us once. We haven’t signed anything yet. They said they’d come back for another meeting."

> `[if: flag.initiative.border_staff]` **River patrol sergeant:** "The new boat arrived in May. The other four are the old ones. On the nights we have the new boat, they use another channel."

⚙️ Intelligence has no one it can bring into this room. Kesht says so in one clause and reports for his people himself.

> `[if: flag.initiative.foreign_shielding]` **Darian Kesht:** "I cannot bring you anyone. The foreign file has its first analysts, and they have two names our offices can corroborate."

> `[if: flag.initiative.domestic_monitoring]` **Darian Kesht:** "The monitoring unit is staffed. It works inside the limits you signed, and its people do not come to meetings."

> `[if: flag.budget.intelligence == 'cut']` **Darian Kesht:** "I’ve had to move two of my analysts onto other work. Nobody’s reading the reports they used to handle."

> `[if: flag.initiative.ballistics_institute]` **Institute applicant:** "Defense took my application and gave me a number. I teach on Mondays. When I asked which Mondays to keep free, they said they were still looking for a place to hold the classes."

> `[if: flag.initiative.coalition_office]` **Senate clerk:** "I used to copy every letter three times in case somebody at the palace lost it. Your office gave me a name and an extension. I rang on Friday. The woman who answered had my letter in her hand."

> `[if: flag.initiative.culture_fund]` **Theatre treasurer:** "We used to borrow the ticket money to hire the hall. The grant covered the deposit this time. I could tell the woman who cleans up after us exactly when she'd be paid."

> `[if: flag.term_districts == 'public']` **Visiting head teacher:** "Ours are the two classrooms the senator telephoned about. The municipality's estimate is on the district list now. I showed the parents the space where the approval date would go. It's still empty."

> `[if: flag.term_districts == 'private']` **Visiting head teacher:** "The senator has our estimate for the two classrooms. A father asked me to show him where we stood on the list. I had to give him the senator's number."

> `[if: flag.term_districts == 'national']` **Visiting head teacher:** "Education took our application for the two classrooms. They asked for the register as well as the estimate. Now somebody in the ministry can see how many children are sharing the other room."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "One thing from my side. We are already behind on payments. The overdue amounts are on their own page, and the suppliers on it have started to telephone." `[room: fontes]`

→ review

## review

⚙️ How the office follows up: informational, no compass. `results_review` = followup / keep.

`[if: flag.initiative.public_health]` `[flag: results_health_witness = nurse]`
`[if: !flag.initiative.public_health && (flag.budget.health == 'cut' || !flag.initiative.transfers)]` `[flag: results_health_witness = administrator]`
`[if: !flag.initiative.public_health && flag.budget.health != 'cut' && flag.initiative.transfers]` `[flag: results_health_witness = mother]`

1. **"Bring the office’s answer back with the original request."** `[flag: results_review = followup]` `→ after`
   ↳ > **Livia Harvan:** "I’ll keep both together so we can see what was actually agreed. And I’ll ask the same people back next year."
2. **"Keep the existing instructions."** `[flag: results_review = keep]` `→ after`

## after

`[if: flag.budget_deferred && !flag.budget_vote_returned]` `→ ceiling-vote`

→ END

## ceiling-vote

⚙️ The deferred ceiling vote returns here (Claude, skeleton; budget dossier 7b-3 and review item 2). Only on a route that chose "Let the existing authority stand" at 2.2. The vote is not optional this time. Its result sets the ceiling, lifts the block on new programmes, and puts the green case back on the desk this same turn (engine: returnBudgetVote). Must convey: the vote is today, and what follows from it. Tone: Livia and Fontes, procedural.

> **Livia Harvan:** "The ceiling you left standing is back on the Senate's list today. The clerk has the same copy as the benches."

1. **"Call the Senate vote."** `[vote: term_budget]` `→ ceiling-result`

## ceiling-result

> **Alexander Fontes:** "The Senate has voted. The green case is back on your desk with the new ceiling. The ministers can take new instructions once you sign it." `[room: fontes]`

`[if: flag.avros_envelope == 2 && !flag.envelope_asked]` `→ sealed-file`

→ END

## sealed-file

Salgado lets the last visitor out and shuts the door. The date across the flap of the envelope is still January's. `[room: salgado]`

> **Renata Salgado:** "You told me to wait for the budget vote. We have the clerk's return now. Shall I open it?"

1. **"Open it now."** `[flag: avros_envelope = 1]` `[flag: envelope_asked = true]` `[salgado loyalty +1]` `[avros suspicion +10]` `[flag: path_hold += 1]`
   ↳ She reads the pages to herself first. "Three public contracts in Mognagna. They name Pelan Avros and an OPP senator. I'll ask the registry for the originals."
2. **"Keep it sealed for now."** `[flag: envelope_sealed_after_budget = true]` `[flag: envelope_asked = true]` `[salgado loyalty -1]` `[flag: voice += 1]` `[flag: path_corrupt += 1]`
   ↳ Salgado enters the time of the vote in her register and writes your new instruction underneath.

→ END
