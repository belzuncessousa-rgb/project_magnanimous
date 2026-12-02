---
id: institution-school-term
title: The New Term at the School
kind: briefing
location: capital
required: true
background: president-office
portraits: [kaval]
chapter: 5
turn: 2
---

⚙️ The new school term (education dossier `institution-school-term`; review round 2 B21, B22, T9). It plays on every route and is the required matter of 5.2 (revision, December 2026: the turn's former required stop, Fontes's revised estimate, moved into the Treasury sitting of 5.1). Funded face: the approved text, with one line about the physics student of 1.3 (`grad_student`), whom the 1.3 note promised here. Cut face (the Education total was cut; revision, December 2026: no longer for a government that merely funded no programme, which made her departure likely on any quiet term; she resigns over an act, not over an inherited total): Helena Kaval brings the list of posts nobody will fill and a resignation letter she has written and not sent (`kaval_letter = held`). She wants her teachers, not a scene; she shows the letter so that it is known to exist. Lara can promise to restore a minimum at the next allocation (`education_restore_promise`) or keep the budget as it is. Who answers later: `term-late-services` (7.2), where Kaval sends the letter unless the promise was made and the Education total stands at regular or above.

## opening

`[if: flag.budget.education == 'cut']` `→ cut`

Kaval lays an attendance sheet and a list of vacancies side by side. The attendance sheet has a blank beside the day the regular teacher was away.

⚙️ Competent and unaffiliated (author, 2 December 2026): the person Lara might want for Education whatever the parties ask. Slot `independent_education` (content/characters.json, PLACEHOLDER — identity to be written by the author and ChatGPT). The moment writes `met.independent_education`; the list for the run at 8.1 (`term-nomination`, beat `list`) offers the slot only when it is set. The lines carry the function only: this person had already dealt with the problem in front of her, and nobody praises them. A president who skipped this scene never met the person.
⚙️ IDEAS for `independent_education` (suggestions for the author and ChatGPT, not decisions). (a) A district schools officer or head teacher, who answers for the Education total (`budget.education`, `initiative.basic_education`). (b) The physics student of 1.3 grown into a post (`grad_student`), if the timeline allows. (c) The rector of the university of Tekoku or someone from the Veldmoor academy (`term-project-site-second`, `diplomacy-veldmoor-academy`). Hesitation: Helena Kaval (`kaval`) holds the line against churches and parties in the curriculum (`curriculum_answer`); a successor without her standing may not.

`[flag: met.independent_education = true]` A district schools officer has brought the sheets and waits beside the table.

> **A district schools officer:** "The blank is the day the teacher was away, Madam President. Beside each vacancy I have put the date a replacement can really start, which is not the date on the request."

Kaval takes the dates as they are given.

> `[if: flag.grad_student == 'asked_stay' && flag.initiative.higher_ed]` **Helena Kaval:** "The physics student you asked to stay has a supervisor now. She takes the first-year section on Thursdays."

> `[if: flag.grad_student == 'asked_stay' && !flag.initiative.higher_ed]` **Helena Kaval:** "The physics student you asked to stay is still here, on a grant that ends in June. She has stopped asking me what comes after it."

> `[if: flag.grad_student == 'come_back']` **Helena Kaval:** "The physics student you told to go and come back writes to me from Moreya. She asks whether there is anything yet to come back to."

> `[if: flag.initiative.basic_education]` **Helena Kaval:** "The districts know there's funding. I still need the name of the person who will be in each room on the first day."

> `[if: flag.initiative.higher_ed]` **Helena Kaval:** "The university can plan its next intake. I'm asking the departments which supervisors can take students and when."

1. **"Ask the districts for a costed staffing schedule."** `[show if: flag.initiative.basic_education]` `[flag: school_term_followup = staffing]`
   ↳ Kaval marks two columns for the district offices to fill in, one for vacancies and one for appointments already confirmed.
2. **"Find out which research placements have a supervisor."** `[show if: flag.initiative.higher_ed]` `[flag: school_term_followup = supervisors]`
   ↳ > **Helena Kaval:** "I'll ask the university to separate places it can offer from places still on the request."
3. **"Report the confirmed dates through the schools."** `[flag: school_term_followup = dates]`
   ↳ Kaval clips the attendance sheet to the district folder.

→ END

## cut | The Unsent Letter

`[flag: kaval_letter = held]` Kaval lays down one sheet: the posts that will stand empty this term, by district. Beside it she puts an envelope. It is addressed to you and it is not sealed.

> **Helena Kaval:** "These are the rooms with no teacher in them when the term opens. And this is a letter I wrote in March and have not sent. I am showing it to you so that you know it exists."

> `[if: flag.grad_student == 'asked_stay']` **Helena Kaval:** "The physics student you asked to stay took a post in Moreya in the autumn. She wrote to thank you for asking."

> `[if: flag.grad_student == 'come_back']` **Helena Kaval:** "The physics student you told to go and come back is in Moreya. She has not asked me about coming back."

> **Helena Kaval:** "I am not asking for a programme. I am asking for a minimum I can tell the districts about."

1. **"Restore a minimum at the next allocation. You have my word."** `[flag: education_restore_promise = true]` `[flag: school_term_followup = none]` `[kaval loyalty +1]`
   ↳ > **Helena Kaval:** "Then the letter goes back in my bag. I will read the next allocation myself."
2. **"Keep the budget as it is."** `[flag: school_term_followup = none]` `[kaval loyalty -1]`
   ↳ She squares the sheet against the edge of the desk and puts the envelope back in her bag, unsealed.

→ END
