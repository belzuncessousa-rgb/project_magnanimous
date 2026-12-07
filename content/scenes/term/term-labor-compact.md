---
id: term-labor-compact
title: "The Pay Register"
kind: briefing
location: capital
required: false
when: "flag.initiative.labor_compact && !flag.labor_compact"
background: president-office
portraits: [salgado]
chapter: 6
turn: 2
---

## opening

The Justice minister lays out the union copy and the employers' copy. Each carries the same list of public contractors in Ibicuí. An employer delegate has brought a pay slip with the worker's hours pencilled in by hand.

> **Renata Salgado:** "Once you register it, the listed contractors have to give notice of roster changes and keep the same record of hours and pay. From the next payroll an inspector can ask for the copy a worker actually saw. We have staff assigned to those checks."

> `[if: flag.ibicui_port_notice == 'payroll']` **Renata Salgado:** "The port form already gives the date workers will see a new rate. We can use that form for the firms on this list."

> **Employer delegate:** "We signed the wording. The smaller firms asked for one more payroll to change their books. Some still write these out at the end of each shift."

1. **"Register the compact for the next payroll."** `[flag: labor_compact = true]` `[+1 WELF]` `[cv opinion_rv +1]` `[cp opinion_rv -1]` `[business opinion_rv -1]`
   ↳ The minister sends the date and the list to the inspectorate. Each delegate gets a copy with the same registration number.
2. **"Keep the existing rules while employers prepare."** `[flag: labor_compact_status = deferred]`
   ↳ The delegates take the agreed text back to their members. The registration line stays blank, and the next payroll runs under the existing rules.
