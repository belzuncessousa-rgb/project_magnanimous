---
id: region-mognagna-bookings
title: "The Booking Sheet"
kind: briefing
location: mognagna
required: false
when: "flag.mognagna_coast == 'local'"
background: president-office
portraits: []
chapter: 7
turn: 2
---

## opening

The bus office clerk has brought a booking sheet from the coast. One column records the trips that actually ran; another lists cancellations. The association organizer is waiting for the finance officer to finish checking the cost of the market shelter.

> **Clerk:** "These trips reached the landing. These others were canceled when the road flooded."

> **Organizer:** "The market was open on the two dates we chose. We have not agreed to add a third."

1. **"Renew the current season under the reported terms."** `[cost: 10 FC]` `[flag: mognagna_booking_record = renewed]`
   ? The officer records the appropriation. The organizer checks the proposed dates with the stallholders.
2. **"End the programme at the agreed date."** `[flag: mognagna_booking_record = closed]`
   ? The clerk records the last confirmed trip and sends the closing notice.
3. **"Wait for another season of records."** `[flag: mognagna_booking_record = review]`
   ? The finance officer lists the figures still missing.
