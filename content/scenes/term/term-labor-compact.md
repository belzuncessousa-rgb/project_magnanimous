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

> **Renata Salgado:** "Once you register the agreement, these firms will have to tell people in advance when their shifts change. They’ll also have to keep a copy of the pay slip they give each worker. I can have inspectors checking those against the payroll as early as next payday."

> `[if: flag.ibicui_port_notice == 'payroll']` **Renata Salgado:** "The port form already gives the date workers will see a new rate. We can use that form for the firms on this list."

> `[if: flag.compact_partner == 'delegates']` **Port delegate:** "Can I have two copies with the date on? The day shift voted to send us here. The night shift thinks we went ahead without asking. I'll take theirs in myself."

> `[if: flag.compact_partner == 'confederation']` **Union delegate:** "The port crews didn't sign separately. I signed for them. Give me the date before they hear it from the contractor."

> `[if: flag.compact_paused]` **Renata Salgado:** "The gate meeting ended with both drafts in my office. You'll find the old dates crossed out on the union copy. They need a new one if this is to start."

> **Employer delegate:** "We’ve all signed. Could you give the smaller firms one more payday to get ready? Some of us still write these out by hand after every shift."

1. **"Register the compact for the next payroll."** `[flag: labor_compact = true]` `[+1 WELF]` `[cv opinion_rv +1]` `[cp opinion_rv -1]` `[business opinion_rv -1]`
   ↳ The minister sends the date and the list to the inspectorate. Each delegate gets a copy with the same registration number.
2. **"Keep the existing rules while employers prepare."** `[flag: labor_compact_status = deferred]`
   ↳ One of the delegates puts the agreed text in his coat. "I'll read it to the night shift myself. The first thing they'll ask is whether Friday's pay changes." Salgado shows him the empty registration line. Friday's payroll goes through under the old rules.
