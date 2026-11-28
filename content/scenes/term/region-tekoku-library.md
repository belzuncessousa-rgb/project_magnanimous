---
id: region-tekoku-library
title: "The Room Above the Library"
kind: briefing
location: tekoku
required: false
when: "done.term-tekoku"
background: president-office
portraits: []
chapter: 6
turn: 2
---

## opening

The library director has cleared the long table for two proposals. An organizer has brought a calendar for a Veldran heritage festival. Beside it, a curator has placed a list of objects that a regional museum could preserve and lend to schools. A university student, home between terms, reads the names in the list while the curator checks the spellings with her.

> **Festival organizer:** “We can do the event with the groups who already meet here. The grant would pay for the hall, travel and the stage. People can bring their own material.”

> **Curator:** “The collection is a different expense. If we open a room, someone has to keep it staffed after the announcement.”

The director shows the festival programme with its confirmed bookings. The curator sets a separate staffing ledger under the collection list, with the loan terms and the schools that have asked to visit.

1. **"Fund the festival grant."** `[cost: 7 FC]` `[flag: tekoku_heritage = festival]`
   ? The organizer returns with a schedule and the groups that agree to take part.
2. **"Fund the museum and school programme."** `[cost: 12 FC]` `[flag: tekoku_heritage = museum]`
   ? The curator returns with the operating cost, named staff and the schools that have confirmed visits.
3. **"Leave the proposals with the library."** `[flag: tekoku_heritage = held]`
   ? The director gives each organizer a receipt and records that no allocation was made.
