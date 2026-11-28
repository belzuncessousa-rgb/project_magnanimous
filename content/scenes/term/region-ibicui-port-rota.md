---
id: region-ibicui-port-rota
title: "The New Rota"
kind: briefing
location: ibicui
required: false
when: "done.region-ibicui-port-gate"
background: president-office
portraits: []
chapter: 5
turn: 1
---

## opening

The director meets you near the staff entrance. Someone has taped a copy of the rota to the glass beside the door. A worker standing outside reads it without taking off his gloves.

> `[if: flag.ibicui_port_rota == 'temporary']` **Delegate:** "Through this Sunday. We're back with the mediator on Wednesday."
> `[if: flag.ibicui_port_rota == 'pending']` **Delegate:** "The members accepted it. They asked when the new rates would show up on their pay slips."
> `[if: flag.ibicui_port_rota == 'existing']` **Director:** "The delegate has asked for the next meeting before the following schedule goes up."

1. **"Give the workers the same dates payroll is using."** `[show if: flag.ibicui_port_rota == 'pending']` `[flag: ibicui_port_notice = payroll]` `[unions opinion +1]`
   ? The director gives her the first payroll date under the signed agreement. The delegate takes the rota down long enough to attach the notice.
2. **"Keep Wednesday's meeting."** `[show if: flag.ibicui_port_rota == 'temporary']` `[flag: ibicui_port_notice = mediation]`
   ? > **Delegate:** "I will tell the members when they come in this evening."
3. **"Post the schedule the port can confirm."** `[flag: ibicui_port_notice = schedule]`
   ? The director sends the confirmed departures and the office responsible for the next update.
