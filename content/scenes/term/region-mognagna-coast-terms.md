---
id: region-mognagna-coast-terms
title: "The Boundary on the Lease"
kind: briefing
location: mognagna
required: false
scheduled: false
when: "flag.mognagna_coast == 'lease_review' || flag.mognagna_coast == 'estimate'"
background: president-office
chapter: 6
turn: 3
---

## opening

The land office has published the boundary it can lease. The public path, market and landing remain outside it. The association has approved a separate gate for the operator's buildings.

> **Finance officer:** "The operator has signed for two seasons, with local recruitment and a review after the first one. Its own accounts cover the boats and buildings. The municipality can end the lease at that review if public access is blocked and stays blocked after notice."

> `[if: flag.mognagna_coast == 'estimate']` **Association organizer:** "For 6.0 billion we can run two market dates with a return bus and a shelter. We keep the market bookings. The lease would still carry its own costs and review."

1. **"Authorize the lease on the published boundary."** `[flag: mognagna_coast = lease_signed]`
   ? The registrar countersigns the lease and gives the operator its inspection date. The booking office waits for the opening clearance.
2. **"Authorize the lease and fund the two public market dates."** `[show if: flag.mognagna_coast == 'estimate']` `[cost: 6 FC]` `[flag: mognagna_coast = lease_signed]` `[flag: mognagna_coast_joint = true]`
   ? The registrar countersigns the lease. The association sends the two market dates to the bus office under its own booking.
3. **"Leave the lease unsigned."** `[flag: mognagna_coast = lease_declined]`
   ? The land office closes the application. The published public boundary stays in the register.
