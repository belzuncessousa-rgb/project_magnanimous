---
id: institution-school-term
title: The New Term at the School
kind: briefing
location: capital
required: false
when: "flag.initiative.basic_education || flag.initiative.higher_ed"
background: president-office
portraits: [kaval]
chapter: 5
turn: 2
---

## opening

Kaval lays an attendance sheet and a list of vacancies side by side. The attendance sheet has a blank beside the day the regular teacher was away.

> `[if: flag.initiative.basic_education]` **Helena Kaval:** "The districts know there's funding. I still need the name of the person who will be in each room on the first day."

> `[if: flag.initiative.higher_ed]` **Helena Kaval:** "The university can plan its next intake. I'm asking the departments which supervisors can take students and when."

1. **"Ask the districts for a costed staffing schedule."** `[show if: flag.initiative.basic_education]` `[flag: school_term_followup = staffing]`
   ? Kaval marks two columns for the district offices to fill in, one for vacancies and one for appointments already confirmed.
2. **"Find out which research placements have a supervisor."** `[show if: flag.initiative.higher_ed]` `[flag: school_term_followup = supervisors]`
   ? > **Helena Kaval:** "I'll ask the university to separate places it can offer from places still on the request."
3. **"Report the confirmed dates through the schools."** `[flag: school_term_followup = dates]`
   ? Kaval clips the attendance sheet to the district folder.
