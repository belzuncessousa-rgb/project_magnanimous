---
id: term-election
title: "The First Count"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
order: 1
background: president-office
portraits: []
chapter: 8
turn: 3
when: "flag.candidate && !flag.withdrawn"
---

## opening

> **Livia Harvan:** "The commission has closed the poll. It will put the official return on the desk when the count is confirmed."

⚙️ One vote per state in force (`pec_electoral_effective`): one line so the player knows what the return will count. Flat.

> `[if: flag.pec_electoral_effective]` **Livia Harvan:** "Tonight the commission counts states, not votes. Each state is one vote, and the candidate with most states is elected."

> `[if: flag.tekoku_external_jurisdiction]` **Livia Harvan:** "The certification covers the states still in Kunasai. Tekoku's federal register closed on the transfer date."

1. **"Wait for the return."**
