---
id: region-ibicui-port-gate
title: "The Gate at Katanaí"
kind: briefing
location: ibicui
required: false
when: "done.p3-marco || flag.crisis_strikes"
background: president-office
portraits: []
chapter: 4
turn: 2
---

## opening

The port office has brought the loading schedule. The workers' delegate has a copy of the proposed shift agreement. They move their papers aside to make room for your chair.

> **Delegate:** “The Sunday shift is still on the schedule. Half the names on it worked last Sunday.”

> **Director:** “We have two ships waiting. If we postpone the shift, I'd like us to agree who calls their agents.”

> `[if: flag.port_appointed == 'acting' || !flag.port_appointed]` **Acting director:** "My delegation covers the rota for this week. The board will have to sign anything permanent."

1. **"Agree a temporary schedule while Labour mediates."** `[flag: ibicui_port_rota = temporary]`
   ? The delegate checks the hours and pay. Both sides sign the Sunday schedule and give Labour a copy.
2. **"Keep the port operating under the existing agreement."** `[flag: ibicui_port_rota = existing]`
   ? The director asks the operators to report departures and any changes before the next shift.
3. **"Offer a permanent settlement within the port's budget."** `[show if: flag.port_appointed == 'merit' || flag.port_appointed == 'opp']` `[flag: ibicui_port_rota = pending]`
   ? The delegate takes the terms to the members before the port makes its announcement.
