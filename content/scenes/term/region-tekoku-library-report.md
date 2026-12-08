---
id: region-tekoku-library-report
title: "The Room in Use"
kind: briefing
location: tekoku
required: false
when: "!flag.tekoku_external_jurisdiction && flag.tekoku_heritage_delivered"
background: president-office
portraits: []
chapter: 7
turn: 2
---

## opening

`[if: flag.tekoku_heritage_delivered == 'museum']` The library director has brought the visitor book upstairs. A schoolteacher has left a note between the pages, asking who to call if the class needs to keep a loan for another week.

`[if: flag.tekoku_heritage_delivered == 'festival']` The library director brings up the festival's programme and attendance sheet. The organiser has added the names of the groups that came in on the last bus.

> `[if: flag.tekoku_heritage_delivered == 'museum']` **Curator:** "We had a librarian in the room from the day we opened. Two schools have already taken things out on loan. One teacher wants to keep the readers until her other class has had a chance to see them. I have the agreed return dates for both schools here."

> `[if: flag.tekoku_heritage_delivered == 'festival']` **Festival organizer:** "We got the last choir on before closing time. Their bus was still outside when they finished, so the older singers got a lift home. The bookings and the paid hall invoice are in the festival file."

1. **"Give the schools the loan dates and the library contact."** `[show if: flag.tekoku_heritage_delivered == 'museum']` `[flag: tekoku_heritage_report = schools]` `[approval +1 @ tekoku]`
   ↳ The librarian sends both schools their confirmed return dates and the name of the person who can answer questions about their loans.
2. **"Ask the organizers to cost a second edition."** `[show if: flag.tekoku_heritage_delivered == 'festival']` `[flag: tekoku_heritage_report = next_edition]` `[approval +1 @ tekoku]`
   ↳ The organiser files the attendance report with a request for prices. A new festival will need its own allocation.
3. **"Close the funded period."** `[flag: tekoku_heritage_report = closed]`
   ↳ The director records the end of the funded period and sends the remaining invoices to the office. The librarian keeps the agreed return dates for any objects still on loan.
