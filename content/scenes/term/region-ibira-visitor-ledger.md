---
id: region-ibira-visitor-ledger
title: "The Visitor Ledger"
kind: briefing
location: ibira
required: false
when: "flag.ibira_tourism == 'cultural' || flag.ibira_visitor_trips_confirmed"
background: president-office
portraits: []
chapter: 8
turn: 1
---

## opening

The municipal clerk brings the visitor ledger and keeps the cancelled bookings on a separate page.

> `[if: flag.ibira_tourism == 'cultural' || flag.ibira_tourism == 'combined']` **Clerk:** "These are the admissions from the hall. One group gave its second booking back."

> `[if: flag.ibira_visitor_trips_confirmed]` **Guide:** "The first boat ran and the crew was paid. We cancelled the second trip when the landing closed. Both bookings stayed on the approved map."

> `[if: flag.ibira_visitor_trips_confirmed]` **Conservation officer:** "Part of the public trail has widened. The site report records it. We're still checking the visitor logs and the maintenance records for that stretch."

1. **"Publish the events, cancellations and payments."** `[flag: ibira_tourism_record = published]` `[approval +1 @ ibira]`
   ↳ The clerk sends the figures to the groups before posting the ledger.
2. **"Bring back the current costs before another season."** `[flag: ibira_tourism_record = review]`
   ↳ The clerk asks each group whether it wants to take part again.
3. **"Do not renew the programme."** `[flag: ibira_tourism_record = closed]`
   ↳ The clerk records the end date and settles outstanding payments under the agreement.
4. **"Pause the widened section while the officer checks the cause."** `[show if: flag.ibira_visitor_trips_confirmed]` `[flag: ibira_tourism_record = route_paused]`
   ↳ The guide takes that section off the public bookings. The conservation office posts a review date. Any hall bookings already agreed stay with the groups.
