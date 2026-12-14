---
id: gov-returns
title: "Two measures of pay"
kind: briefing
location: ibicui
required: false
chapter: 7
turn: 2
when: "turn == 2 && (output@ibicui > flag.baseline.output.ibicui && household@ibicui < flag.baseline.household.ibicui && !flag.labor_compact)"
background: president-office
portraits: [fontes]
---

## opening

The port has sent an average wage. The household survey gives a monthly figure for everyone at the same address.

> **Alexander Fontes:** "The port is moving more goods than it did when we came in. The average household in the state has less to spend."

> `[if: flag.control.health == 'mixed']` **Alexander Fontes:** "The household figure includes what people pay for appointments. The port's figure is before expenses."

> **Alexander Fontes:** "The municipal office wants a comparison for the districts where most of the casual workers live. It can do the work if we extend the survey."

1. **"Release the two figures together."** `[flag: wage_return = release]` `[media opinion +1]`
   ↳ > **Alexander Fontes:** "I'll send the definitions along with the tables."
2. **"Extend the survey and let the municipalities see the detail."** `[cost: 3 FC]` `[flag: wage_return = survey]` `[unions opinion +1]` `[approval +1 @ ibicui]`
   ↳ > **Alexander Fontes:** "I'll ask for the number of paid days as well. That's missing from the port return."

→ END
