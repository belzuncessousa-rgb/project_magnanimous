---
id: institution-health-hours
title: The Hours at Sugar Bay
kind: briefing
location: sugar-bay
required: false
when: "flag.first_budget_signed && done.p1-health-briefing"
background: hospital-corridor
portraits: [dara, independent_health]
openingCast: [dara]
chapter: 3
turn: 2
---

## opening

Dara waits at the reception desk while a clerk writes a clinic address on the back of a man's bus ticket.

> `[if: flag.initiative.public_health]` **Owin Dara:** "The ministry can ask for additional sessions now. This is the rota patients can use today. I'll put any new session on it once the district confirms the staff."

> `[if: !flag.initiative.public_health]` **Owin Dara:** "This is the current rota. Some villages only have one bus that gets here in time for an appointment."

`[flag: met.independent_health = true]` A woman at the second desk has a bus timetable tucked under the glass. Dara introduces her as Inês Vidal, the district health officer. She checks the timetable after the clerk tells her the patient's village. `[room: independent_health]`

> **Inês Vidal:** "You can have the one at eleven. The nine o'clock bus doesn't run on market days. I found that out the same way you did."

Vidal marks the eleven o'clock slot. The man turns his ticket over again. This time he writes the hour down himself.

> `[if: flag.budget.health == 'cut']` **Inês Vidal:** "We lost two sessions here when the budget was cut, Madam President. I've been through those appointments to see where else we can fit people in."

> `[if: flag.budget.health != 'cut']` **Inês Vidal:** "The list is in order of how long each patient has waited, Madam President, with the bus that reaches each clinic beside the name."

`[if: flag.sugar_bay_bus]` The woman you met with the feverish little boy is here again. He has the timetable spread over his knees while she runs her finger down the return journeys. "Three," he tells you solemnly. His mother turns the page the right way up for him. "Still three," she says.

The clerk leaves the early slot open. She can offer it to somebody who comes on foot.

1. **"Give patients the confirmed hours and addresses."** `[flag: sugar_bay_hours_response = notice]`
   ↳ The clerk makes a copy for the district offices and leaves the staffing requests in Dara's folder.
2. **"Bring me a costed option for another clinic session."** `[flag: sugar_bay_hours_response = cost]`
   ↳ > **Owin Dara:** "I'll ask the district which patients another session would reach and who it would take to staff it."
3. **"Report the next confirmed change."** `[flag: sugar_bay_hours_response = report]`
   ↳ Dara asks the clerk to count appointments offered separately from completed visits.
