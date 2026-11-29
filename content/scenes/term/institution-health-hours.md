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

1. **"Give patients the confirmed hours and addresses."** `[flag: sugar_bay_hours_response = notice]`
   ↳ The clerk makes a copy for the district offices and leaves the staffing requests in Dara's folder.
2. **"Bring me a costed option for the people who are still waiting."** `[flag: sugar_bay_hours_response = cost]`
   ↳ > **Owin Dara:** "I'll ask the district which patients another session would reach and who it would take to staff it."
3. **"Report the next confirmed change."** `[flag: sugar_bay_hours_response = report]`
   ↳ Dara asks the clerk to count appointments offered separately from completed visits.
