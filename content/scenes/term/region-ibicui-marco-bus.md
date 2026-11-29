---
id: region-ibicui-marco-bus
title: "The Last Bus"
kind: briefing
location: vila-tamarin
required: false
scheduled: false
when: "flag.marco_route_enquiry && chapter == 7"
background: community-kitchen
portraits: [marco]
---

## opening

The district bus planner puts the operator's closing sheet next to the port's current rota. Marco marks the stop the kitchen volunteer uses.

> **Bus planner:** "The last bus leaves twelve minutes before the late shift clocks out. We can move it twenty minutes later on working nights through the end of the term. People who use the current run would have a longer wait."

> `[if: flag.ibicui_port_rota == 'settled']` **Marco Prestes:** "The new Sunday rota tells us who will need that connection. The operator can put the same days in the notice at the gate."

> `[if: flag.ibicui_port_rota != 'settled']` **Marco Prestes:** "If the port changes the hours again, tell the district to check the new sheet before it prints another timetable."

1. **"Pay for the later departure through the end of the term."** `[cost: 2 FC]` `[flag: marco_route_result = later_bus]`
   ↳ The planner and the operator sign the change. Marco takes two copies of the effective date, one for the kitchen and one for the gate.
2. **"Keep the current bus and post the actual departure at the gate."** `[flag: marco_route_result = current_bus]`
   ↳ The planner updates the notice. The kitchen volunteer tells Marco which evenings she will still need a lift.
