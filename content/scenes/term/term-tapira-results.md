---
id: term-tapira-results
chapter: 7
turn: 1
title: The Next Planting List
location: tapira
kind: briefing
scheduled: true
required: false
when: "done.term-tapira"
---

## opening

The grower has brought the same sheet back. This time some of the rows carry signatures.

> `[if: flag.planting_order]` **Grower:** "The office can confirm the first farms. The rest are waiting for the water schedule before they call their crews."
> `[if: !flag.planting_order]` **Grower:** "The water office still hasn't given me a date. I've left the next start blank."

1. **"Send the district only what it can confirm."** `[flag: planting_report = cleared]`
   ↳ The grower rolls up the list and leaves you the copy with the signatures.
2. **"Ask the water office for the outstanding decision."** `[flag: planting_report = followup]`
   ↳ > **Grower:** "I'll give them the same list again. They should see which farms are still waiting."
