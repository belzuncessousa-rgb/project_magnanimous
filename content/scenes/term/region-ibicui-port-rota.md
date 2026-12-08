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
follows: region-ibicui-port-gate   # merged by meeting (revision, December 2026): the new rota is read at the port table when both fall in the same turn
---

## opening

The director meets you by the staff entrance. A worker in heavy gloves braces the corner of the rota against the glass while the crew delegate reads out his Sunday hours. She checks the heading on the sheet before she answers his question about pay.

> `[if: flag.ibicui_port_rota == 'temporary']` **Delegate:** "This rota takes us through Sunday. I've booked someone to watch my boy that morning. For the next Sunday I'll have to wait for Wednesday's meeting with the mediator."

> `[if: flag.ibicui_port_rota == 'pending']` **Delegate:** "We've drawn up the rota we agreed on at the port. People keep asking me two things. When does my first shift start, and when will I get paid for it?"

> `[if: flag.ibicui_port_rota == 'settled']` **Delegate:** "The new Sunday hours are on the signed rota. People want the payroll date beside them. The men who work two Sundays in a row want to know which slip to check."

> `[if: flag.ibicui_port_rota == 'existing']` **Director:** "This is the rota on the existing terms. The delegate has asked to meet again before we put up the next one."

> `[if: !(flag.ibicui_port_rota == 'temporary' || flag.ibicui_port_rota == 'pending' || flag.ibicui_port_rota == 'settled' || flag.ibicui_port_rota == 'existing')]` **Director:** "These are the hours the port can confirm. We'll post a fresh copy when the next schedule is ready."

1. **"Give the workers the same dates payroll is using."** `[show if: flag.ibicui_port_rota == 'settled' || flag.ibicui_port_rota == 'pending']` `[flag: ibicui_port_rota = settled]` `[flag: ibicui_port_notice = payroll]` `[unions opinion +1]`
   ↳ The director gets payroll's date for the first slip that will carry the new rates. The delegate pins it beside the rota so the next shift can read both without going to the office.
2. **"Keep Wednesday's meeting."** `[show if: flag.ibicui_port_rota == 'temporary']` `[flag: ibicui_port_notice = mediation]`
   ↳ > **Delegate:** "I'll tell the evening shift we're still meeting Wednesday. They can bring me any hours that don't match this copy."
3. **"Post the schedule the port can confirm."** `[show if: flag.ibicui_port_rota != 'settled' && flag.ibicui_port_rota != 'pending']` `[flag: ibicui_port_notice = schedule]`
   ↳ The director sends the confirmed shift times and writes the office number for the next update along the bottom of the notice.
4. **"Post the signed rota with the usual notices."** `[show if: flag.ibicui_port_rota == 'settled' || flag.ibicui_port_rota == 'pending']` `[flag: ibicui_port_rota = settled]` `[flag: ibicui_port_notice = schedule]`
   ↳ The director sends the signed rota to the gate. The delegate leaves a space beneath it for the payroll notice, once the office has confirmed the dates.
