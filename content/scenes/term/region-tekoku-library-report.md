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

The library director puts a visitor sheet on the table.

> `[if: flag.tekoku_heritage_delivered == 'museum']` **Curator:** "The room opened with its librarian. Two schools signed for the pieces they borrowed. I have the return dates for them both."
> `[if: flag.tekoku_heritage_delivered == 'festival']` **Festival organizer:** "The last group finished before the hall closed. The bookings and the paid hall invoice are in the festival file."

1. **"Give the schools the loan dates and the library contact."** `[show if: flag.tekoku_heritage_delivered == 'museum']` `[flag: tekoku_heritage_report = schools]` `[approval +1 @ tekoku]`
   ↳ The librarian circulates the confirmed dates under the existing programme.
2. **"Ask the organizers to cost a second edition."** `[show if: flag.tekoku_heritage_delivered == 'festival']` `[flag: tekoku_heritage_report = next_edition]` `[approval +1 @ tekoku]`
   ↳ The organizer keeps the attendance report with the estimate for the next allocation.
3. **"Close the funded period."** `[flag: tekoku_heritage_report = closed]`
   ↳ The office pays confirmed obligations and records the end date.
