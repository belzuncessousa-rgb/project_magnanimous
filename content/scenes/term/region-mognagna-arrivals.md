---
id: region-mognagna-arrivals
title: "The Arrivals List"
kind: briefing
location: mognagna
required: false
when: "flag.mognagna_relocation == 'offered' || flag.mognagna_relocation == 'water_review'"
background: president-office
portraits: []
chapter: 6
turn: 3
follows: region-mognagna-land-register   # merged by meeting (revision, December 2026): the arrivals list is read at the land register sitting, with Porper (it was a stop of its own at 6.2)
---

## opening

`[if: flag.mognagna_relocation == 'offered']` The clerk places the applications next to the receiving town's list of rooms and school places. A town administrator from Tekoku is on the telephone.

> `[if: flag.mognagna_relocation == 'offered']` **Clerk:** "One family signed for a room and a school place. Another withdrew this morning. The rest are still on the information list. We've kept each household on the relief rolls until any move is confirmed."

> `[if: flag.mognagna_relocation == 'offered']` **Administrator:** "I can confirm one room and one school place for this departure. The written offer expires after it."

> **Municipal engineer:** "Nine billion would restore the two public water points where the crews already have access. The delivery route will still be needed while they work."

1. **"Approve the confirmed moves, with the school and housing conditions attached."** `[show if: flag.mognagna_relocation == 'offered']` `[flag: mognagna_arrivals = approved]`
   ↳ The clerk authorizes travel for the consenting household against the receiving office's written offer.
2. **"Wait for the outstanding families and bring me the revised capacity."** `[show if: flag.mognagna_relocation == 'offered']` `[flag: mognagna_arrivals = waiting]`
   ↳ The clerk contacts the families and the receiving offices. She keeps the travel payments on hold.
3. **"Fund the first water repairs."** `[cost: 9 FC]` `[flag: mognagna_arrivals = repairs]`
   ↳ The engineer gives the work order to the water office. The clerk keeps relief and delivery requests on their existing lists.
4. **"Keep the current delivery schedule."** `[flag: mognagna_arrivals = held]`
   ↳ The clerk leaves the new requests on file and sends the office the current list.
