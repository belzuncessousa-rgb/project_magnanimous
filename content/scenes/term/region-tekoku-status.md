---
id: region-tekoku-status
title: "A Line on the Map"
kind: briefing
location: tekoku
required: false
when: "flag.crisis_impasse && approval@tekoku <= 30"
background: president-office
portraits: []
chapter: 6
turn: 1
---

## opening

The governor brings a photograph of the port taken from the road above it. A row of trucks is waiting outside the gate.

> **Governor:** “We were going to talk about the expansion. The assembly voted last night to ask you for something else first.”

He places the resolution beside the photograph.

> **Governor:** “I'd like to be able to go home and say which part of it we're actually negotiating.”

1. **"Negotiate powers and funding inside the federation."** `[flag: tekoku_status_talks = powers]`
   ? The governor marks the relevant provisions and asks the assembly for a negotiating mandate.
2. **"Address the port and services with the existing powers."** `[flag: tekoku_status_talks = services]`
   ? The governor agrees to consult on the projects. The assembly keeps its resolution on the order paper.
3. **"Reject the demand."** `[flag: tekoku_status_talks = rejected]`
   ? The delegation leaves with the written response.
