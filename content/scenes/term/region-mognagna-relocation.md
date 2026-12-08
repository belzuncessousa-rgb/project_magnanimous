---
id: region-mognagna-relocation
title: "A Place to Go, a Reason to Stay"
kind: briefing
location: mognagna
required: false
when: "done.p2-dry-season"
background: president-office
portraits: []
chapter: 5
turn: 2
follows: region-mognagna-route   # merged by meeting (revision, December 2026): one water visit to Mognagna: the delivery route, then the families who ask to move
---

## opening

In the school hall, the clerk shows you a map with three towns circled. On a table beneath it are some of the questions families brought to the last relief meeting. Several ask whether the children would be able to finish the school year if they moved.

> **Clerk:** "These towns asked us how many families might be interested. We're still waiting for them to tell us how many rooms and school places they could make available."

> **Resident:** "My sister went to Moreya last year. She found work. Her boy had to change schools twice before they found a room they could afford. I'd want an address and the name of a school before I said yes."

The municipal engineer puts a second map on the table.

> **Engineer:** "We can price the first repairs at these water points. I'd have to check the rest of the network section by section. People will still need the trucks while we do the survey or make repairs."

> **Resident:** "My father wants to stay. He asked me to make sure the truck still comes if we put our names down to ask about a room."

> **Lara:** "Yes, the truck will still come. Your father can ask about a room and keep his place on the relief list."

The clerk sets out a form for questions and a separate form for households interested in an offer.

> **Clerk:** "The travel and settling money is on this estimate. Housing and school places are for the receiving town to confirm. Once we have a written offer, the family can decide whether it wants to take it."

1. **"Fund a voluntary relocation programme. Ask each town how many families it can take."** `[cost: 10 FC]` `[flag: mognagna_relocation = offered]`
   ↳ > **Clerk:** "I'll register interest and ask each town for its limit. Before I book anyone's travel, I'll need the town's written offer and the family's consent."
2. **"Keep people in place and bring me a costed water network."** `[flag: mognagna_relocation = water_review]`
   ↳ > **Engineer:** "I'll survey the network and bring back prices and a schedule for the repairs. The depot will still use the present delivery list while we do that."
3. **"Keep the present relief and delivery arrangements."** `[flag: mognagna_relocation = existing]`
   ↳ > **Clerk:** "I'll keep the delivery list at the counter and tell the families when to come back if a stop gets missed."
