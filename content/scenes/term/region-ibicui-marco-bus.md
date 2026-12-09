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

The district bus planner has brought back the sheet with the route number. The operator's departure sheet and the port rota are clipped behind it. The kitchen volunteer points to the stop by the gate, then moves her finger down to the time her shift ends.

> **Lara Vento:** "Is it far from the gate?"

> **Kitchen volunteer:** "Depends whether you've got to change your shoes. I once ran out in my work clogs. You could hear me coming long before you saw me."

> **Bus planner:** "On the working nights they've listed, the last bus goes twelve minutes before she clocks out. For two million the operator can move the departure twenty minutes later through the end of the term. That gives her eight minutes to get to the stop."

> **Kitchen volunteer:** "Eight minutes? Yes, I can make that. Could you let us know which day it'll change? My neighbour catches that bus when the shops shut. She'll have an extra twenty minutes to wait."

> `[if: flag.ibicui_port_rota == 'settled']` **Marco Prestes:** "The signed rota gives us the Sunday hours too. Put the days you've checked beside the departure time so people can see which nights it covers."

> `[if: flag.ibicui_port_rota != 'settled']` **Marco Prestes:** "This is the rota they've posted. Give me a number for the planner on the notice. If the shifts change again, we can call before people start counting on a new time."

1. **"Pay for the later departure through the end of the term."** `[cost: 2 FC]` `[flag: marco_route_result = later_bus]`
   ↳ The planner and the operator sign the change. The operator writes the first and last evenings of the later run on two copies. Marco takes one for the gate. The volunteer takes the other to put up at the kitchen.
2. **"Keep the current bus and post the actual departure at the gate."** `[flag: marco_route_result = current_bus]`
   ↳ The planner writes the operator's actual departure time on a notice for the gate. The volunteer circles her late shifts on her own copy and asks Marco whether anyone on those nights can give her a lift.
