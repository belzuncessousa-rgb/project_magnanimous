---
id: institution-school-term
title: The New Term at the School
kind: briefing
location: capital
required: false
when: "flag.initiative.basic_education || flag.initiative.higher_ed || flag.budget.education == 'cut'"
background: president-office
portraits: [kaval]
chapter: 5
turn: 2
---

⚙️ The mid-term education beat (education review, round 2, B21, B22, T9). Three faces by what the green case gave Education: basic schooling funded, the universities funded, or the total cut. The cut face is new and is what writes `kaval_letter = held`: Kaval brings the posts left unfilled and a resignation letter she has signed and not dated. Lara may promise to restore a minimum at the next allocation (`education_restore_promise`); Kaval answers for both at 7.2 (`term-late-services`: she sends the letter unless the promise was kept at the final allocation). The physics student of 1.3 comes back in one line by what Lara told her class (`grad_student`). A government that funded nothing and cut nothing still does not see this scene: giving it the letter would make Kaval's departure the default of a quiet term, which is for the author to decide.

## opening

Kaval lays an attendance sheet and a list of vacancies side by side. The attendance sheet has a blank beside the day the regular teacher was away.

> `[if: flag.initiative.basic_education]` **Helena Kaval:** "The districts know there's funding. I still need the name of the person who will be in each room on the first day."

> `[if: flag.initiative.higher_ed]` **Helena Kaval:** "The university can plan its next intake. I'm asking the departments which supervisors can take students and when."

`[if: flag.budget.education == 'cut'] [flag: kaval_letter = held]`

> `[if: flag.budget.education == 'cut']` **Helena Kaval:** "These are the posts the districts could not fill on the reduced total. Under the list is a letter with my signature on it and no date. I have not sent it."

> `[if: flag.grad_student == 'asked_stay']` **Helena Kaval:** "The physics student you asked to stay is taking a first-year section this term. She asked me to tell you she is still here."

> `[if: flag.grad_student == 'come_back']` **Helena Kaval:** "The physics student you told to come back writes to me from Moreya every term. She asks whether there is a post yet."

1. **"Ask the districts for a costed staffing schedule."** `[show if: flag.initiative.basic_education]` `[flag: school_term_followup = staffing]`
   ↳ Kaval marks two columns for the district offices to fill in, one for vacancies and one for appointments already confirmed.
2. **"Find out which research placements have a supervisor."** `[show if: flag.initiative.higher_ed]` `[flag: school_term_followup = supervisors]`
   ↳ > **Helena Kaval:** "I'll ask the university to separate places it can offer from places still on the request."
3. **"Report the confirmed dates through the schools."** `[flag: school_term_followup = dates]`
   ↳ Kaval clips the attendance sheet to the district folder.
4. **"A minimum is restored at the next allocation. You have my word."** `[show if: flag.budget.education == 'cut']` `[flag: education_restore_promise = true]` `[kaval loyalty +1]`
   ↳ > **Helena Kaval:** "Then the letter stays in the drawer until the green case is signed. I will read the Education line first."
5. **"The total stays as it is, Helena."** `[show if: flag.budget.education == 'cut']` `[kaval loyalty -1]`
   ↳ > **Helena Kaval:** "Then I know what the letter is for. I have not decided the date."
