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

Renata puts the signed union and employer copies on the table. The compact covers roster notice and a common pay record for the listed public contractors in Ibicuí. The parties have agreed to the same text.

> **Renata Salgado:** "If you register it, the contractors have to keep the new records from the next payroll. The inspectorate can check them with the staff already assigned to this work."

> `[if: flag.ibicui_port_notice == 'payroll']` **Renata Salgado:** "The port already posts the date workers will see the new rate. We can use the same form for the contractors."

> **Employer delegate:** "Our members signed. Smaller contractors still want another period to change their payroll. We can keep meeting while they do that."

1. **"Register the compact for the next payroll."** `[flag: labor_compact = true]` `[+1 WELF]` `[cv opinion_rv +1]` `[cp opinion_rv -1]` `[business opinion_rv -1]`
   ↳ Renata sends the effective date and the contractors' list to the inspectorate. Both sides get the registered copy.
2. **"Keep the existing rules while employers prepare."** `[flag: labor_compact_status = deferred]`
   ↳ Both sides take a copy of the unsigned registration sheet. The inspectorate keeps its current instructions.
