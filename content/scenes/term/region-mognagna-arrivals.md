---
id: region-mognagna-arrivals
title: "The Arrivals List"
kind: briefing
location: mognagna
required: false
when: "flag.mognagna_relocation == 'offered'"
background: president-office
portraits: []
chapter: 6
turn: 2
---

## opening

The clerk places two lists on the meeting table. One holds the households that asked for travel and school information. The other records the places each receiving municipality can consider. A town administrator from Tekoku has joined by telephone and is waiting while the clerk checks a child's school year against the available places.

> **Clerk:** “These families asked for an estimate. Three have completed the application. Two have asked for another week.”

> **Administrator:** “I can confirm the rooms and school places on this sheet. If more families arrive, I have to come back to you.”

A resident who applied is holding the information packet. She points to the departure date printed on the last page.

> **Resident:** “My husband has work there. We can go if the school confirms the place. If it doesn't, we'd rather wait.”

1. **"Approve the confirmed moves, with the school and housing conditions attached."** `[flag: mognagna_arrivals = approved]` `[col -1 @ tekoku]`
   ↳ The clerk checks each family's written consent before issuing travel support. At the next check, the receiving office confirms one arrival with the school place and the room it listed. The clerk leaves the other applications open.
2. **"Wait for the outstanding families and bring me the revised capacity."** `[flag: mognagna_arrivals = waiting]`
   ↳ The clerk contacts the families and the receiving offices. She keeps the travel payments on hold.
3. **"Pause relocation and fund the first water repairs."** `[cost: 9 FC]` `[flag: mognagna_arrivals = repairs]`
   ↳ The clerk tells applicants that no move has been arranged. The engineer gives the first repair schedule to the water office.
