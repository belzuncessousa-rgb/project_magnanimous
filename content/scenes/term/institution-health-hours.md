---
id: institution-health-hours
title: The Hours at Sugar Bay
kind: briefing
location: sugar-bay
required: false
when: "flag.first_budget_signed && done.p1-health-briefing"
background: hospital-corridor
portraits: [dara]
chapter: 3
turn: 2
---

## opening

Dara waits at the reception desk while a clerk writes a clinic address on the back of a man's bus ticket.

> `[if: flag.initiative.public_health]` **Owin Dara:** "The ministry can ask for additional sessions now. This is the rota patients can use today. I'll put any new session on it once the district confirms the staff."

> `[if: !flag.initiative.public_health]` **Owin Dara:** "This is the current rota. Anyone who misses the morning bus has to wait for another day."

⚙️ Competent and unaffiliated (author, 2 December 2026): the person Lara might want for Health and Social Programmes whatever the parties ask. Slot `independent_health` (content/characters.json, PLACEHOLDER — identity to be written by the author and ChatGPT). The moment writes `met.independent_health`; the list for the run at 8.1 (`term-nomination`, beat `list`) offers the slot only when it is set. The lines carry the function only: this person had already dealt with the problem in front of her, and nobody praises them. A president who skipped this scene never met the person.
⚙️ IDEAS for `independent_health` (suggestions for the author and ChatGPT, not decisions). (a) A district health officer or clinic coordinator at Sugar Bay, who answers for the Health total Lara signed (`budget.health`, `initiative.public_health`). (b) Dr. Lúcia Ramos of Katanaí General (`ramos`; named in the story bible), if she is not used as the OPP's doctor. (c) The community health agent of the Ibira landing (`region-ibira-landing`). Hesitation: no experience of a ministry or of a Senate; Owin Dara (`dara`) is the Movement's man in Mognagna and his transfers are popular.

`[flag: met.independent_health = true]` A district health officer is at the second desk, moving names from the waiting list onto the confirmed rota.

> `[if: flag.budget.health == 'cut']` **A district health officer:** "The reduced total cost this district two sessions, Madam President. I have listed who was on them, and where each of them can be seen instead."

> `[if: flag.budget.health != 'cut']` **A district health officer:** "The list is in order of how long each patient has waited, Madam President, with the bus that reaches each clinic beside the name."

Dara reads the page and changes nothing on it.

1. **"Give patients the confirmed hours and addresses."** `[flag: sugar_bay_hours_response = notice]`
   ↳ The clerk makes a copy for the district offices and leaves the staffing requests in Dara's folder.
2. **"Bring me a costed option for the people who are still waiting."** `[flag: sugar_bay_hours_response = cost]`
   ↳ > **Owin Dara:** "I'll ask the district which patients another session would reach and who it would take to staff it."
3. **"Report the next confirmed change."** `[flag: sugar_bay_hours_response = report]`
   ↳ Dara asks the clerk to count appointments offered separately from completed visits.
