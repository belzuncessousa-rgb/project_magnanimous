---
id: gov-port
title: "The Saturday rate"
kind: briefing
location: ibicui
required: false
chapter: 7
turn: 2
when: "turn == 2 && (output@ibicui > flag.baseline.output.ibicui * 1.15 && (flag.export_turns || flag.labor_compact || flag.rail_shipping))"
background: president-office
portraits: [mertens]
---

## opening

> **Caio Mertens:** "Port receipts are up. The operators want Saturday included in the regular week."

> `[if: household@ibicui < flag.baseline.household.ibicui]` **Caio Mertens:** "Pay packets are buying less than they did in January of our first year. The union has asked for the figures by shift."

> `[if: household@ibicui >= flag.baseline.household.ibicui]` **Caio Mertens:** "The labour office says households are holding up. It hasn't separated regular workers from casuals."

> **Caio Mertens:** "I can ask both sides to the same table before the new rota starts."

1. **"Leave the schedule to the port."** `[flag: port_review = local]`
   ↳ > **Caio Mertens:** "I'll tell the operators they can post the hours."
2. **"Extend the compact rate to Saturday."** `[show if: flag.labor_compact && !flag.compact_paused]` `[flag: port_review = pay]` `[unions opinion +1]` `[business opinion -1]`
   ↳ > **Caio Mertens:** "The rate will apply on the next pay date."
3. **"Publish separate earnings figures."** `[flag: port_review = publish]` `[media opinion +1]`
   ↳ > **Caio Mertens:** "The district office will release both series on Friday."

→ END
