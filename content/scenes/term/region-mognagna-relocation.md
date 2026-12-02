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

The meeting is in a school hall. A clerk has pinned a map to the wall, and someone has drawn a line from the dry interior to three towns in other regions. The line ends at the edge of each town; there are no marks for houses or arrival dates.

> **Clerk:** “These are places that asked for an estimate. None of them has offered a house.”

> **Resident:** “My sister went to Moreya last year. She found work. Her boy had to change schools twice before they found a room they could afford.”

The municipal engineer sets down a second map, this one showing water points that can be repaired. The cost estimate covers only the first stage. An organizer who has been quiet until now asks whether people who stay will still be on the delivery list.

> **Lara:** “Yes. A family choosing to stay does not lose its place in the relief plan.”

The ministry's estimate separates travel and settling support from housing, school places, and local services in each receiving town. Those costs would fall on different budgets. The receiving municipalities have agreed to review applications, not to accept an unlimited number of arrivals. The clerk has brought two forms: one to request more information, and one to register interest without committing to move.

1. **"Fund a voluntary relocation offer and ask each receiving town for a capacity limit."** `[cost: 10 FC]` `[flag: mognagna_relocation = offered]`
   ↳ > **Clerk:** "We will record interest first. The receiving towns will tell us how many households they can actually take."
2. **"Keep people in place and bring me a costed water network."** `[flag: mognagna_relocation = water_review]`
   ↳ > **Engineer:** "I will separate the construction schedule from the deliveries people need now."
3. **"Keep the present relief and delivery arrangements."** `[flag: mognagna_relocation = existing]`
   ↳ > **Clerk:** "I will ask the towns to keep the lists current."
