---
id: region-mognagna-bookings
title: "The Booking Sheet"
kind: briefing
location: mognagna
required: false
when: "flag.mognagna_coast == 'local' || flag.mognagna_coast == 'lease_operating'"
background: president-office
portraits: []
chapter: 7
turn: 2
---

## opening

The bus office clerk has brought a booking sheet from the coast. One column records the trips that actually ran. Another lists cancellations.

> **Clerk:** "These trips reached the landing. These others were canceled when the road flooded."

> `[if: flag.mognagna_coast == 'local' || flag.mognagna_coast_joint]` **Organizer:** "The market was open on the two dates we chose. We have not agreed to add a third."

> `[if: flag.mognagna_coast == 'lease_operating']` **Inspector:** "I signed the opening clearance before the first sailings. The payroll covers the first crew. The ticket queue blocked the public path on Sunday. The operator can move its queue to its own gate before the next boats."

1. **"Renew the current public season under the reported terms."** `[show if: flag.mognagna_coast == 'local']` `[cost: 10 FC]` `[flag: mognagna_booking_record = renewed]`
   ? The officer records the appropriation. The organizer checks the proposed dates with the stallholders.
2. **"End the programme at the agreed date."** `[show if: flag.mognagna_coast == 'local']` `[flag: mognagna_booking_record = closed]`
   ? The clerk records the last confirmed trip and sends the closing notice.
3. **"Wait for another season of records."** `[flag: mognagna_booking_record = review]`
   ? The finance officer lists the figures still missing.
4. **"Give the operator written notice to clear the path."** `[show if: flag.mognagna_coast == 'lease_operating']` `[flag: mognagna_booking_record = access_notice]`
   ? The land office serves the notice with a reinspection date. The operator sends a revised queue plan. The inspector keeps the review open until she sees it in use.
