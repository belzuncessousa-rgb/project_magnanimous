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

`[if: flag.mognagna_relocation == 'offered']` The clerk brings the relocation file to the end of the registrar's table. One signed acceptance is clipped to a letter from the receiving town. The town administrator is on the telephone from Tekoku.

> `[if: flag.mognagna_relocation == 'offered']` **Clerk:** "One family accepted the room and the school place in the letter. Another withdrew this morning. They couldn't make the date work. The other families have asked for information. All of them stay on the relief rolls until there's a confirmed move."

> `[if: flag.mognagna_relocation == 'offered']` **Administrator:** "I can confirm one room and one school place for this departure. The school has asked for the child's transfer papers. If the trip is put back, call me before you buy another ticket. I'll have to check the room and the place again."

`[if: flag.mognagna_relocation == 'water_review']` The municipal engineer unfolds the water map you asked for. Two public water points are circled. The cost sheet lists the repairs the water office can make there first.

> **Municipal engineer:** "Nine billion would restore the two public water points where the crews already have access. One serves the school. Its caretaker still keeps a drum in the yard and waits for the truck to fill it. We'll need to keep those deliveries going while the crews work."

1. **"Approve the confirmed moves, with the school and housing conditions attached."** `[show if: flag.mognagna_relocation == 'offered']` `[flag: mognagna_arrivals = approved]`
   ↳ The clerk authorizes travel for the household that signed, against the room and school place in the written offer. She keeps the acceptance with the travel papers and leaves the other households on the information list.
2. **"Wait for the outstanding families and bring me the revised capacity."** `[show if: flag.mognagna_relocation == 'offered']` `[flag: mognagna_arrivals = waiting]`
   ↳ The clerk notes which families are still waiting for details. She will ask the town which places it can hold and keep the travel payments on hold until she has its answer.
3. **"Fund the first water repairs."** `[cost: 9 FC]` `[flag: mognagna_arrivals = repairs]`
   ↳ The engineer sends the order for the two public points to the water office. The clerk keeps both stops on the delivery list until the engineer can confirm that people can draw water there again.
4. **"Keep the current delivery schedule."** `[flag: mognagna_arrivals = held]`
   ↳ The clerk leaves the new requests on file and sends the office the current list.
