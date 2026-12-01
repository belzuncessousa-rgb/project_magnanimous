---
id: institution-school-term
title: The New Term at the School
kind: briefing
location: capital
required: false
background: president-office
portraits: [kaval]
chapter: 5
turn: 2
---

⚙️ The new school term (education dossier `institution-school-term`; review round 2 B21, B22, T9). It now plays on every route. Funded face: the approved text, with one line about the physics student of 1.3 (`grad_student`), whom the 1.3 note promised here. Cut face (the Education total was cut, or no programme was ever funded): Helena Kaval brings the list of posts nobody will fill and a resignation letter she has written and not sent (`kaval_letter = held`). She wants her teachers, not a scene; she shows the letter so that it is known to exist. Lara can promise to restore a minimum at the next allocation (`education_restore_promise`) or keep the budget as it is. Who answers later: `term-late-services` (7.2), where Kaval sends the letter unless the promise was made and the Education total stands at regular or above.

## opening

`[if: flag.budget.education == 'cut' || (!flag.initiative.basic_education && !flag.initiative.higher_ed)]` `→ cut`

Kaval lays an attendance sheet and a list of vacancies side by side. The attendance sheet has a blank beside the day the regular teacher was away.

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
