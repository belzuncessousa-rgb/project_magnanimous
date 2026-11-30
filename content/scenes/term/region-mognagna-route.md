---
id: region-mognagna-route
title: "Who Signs the Delivery Sheet"
kind: briefing
location: mognagna
required: false
when: "flag.regional_water || flag.famine_relief"
background: president-office
portraits: []
chapter: 5
turn: 2
---

## opening

The municipal engineer waits by the window while a clerk hands out copies of the delivery list. Across the table, an estate representative has brought a sheet of his own. There are two additions in the margin.

> **Engineer:** “The first copy is ours. The drivers have been using the second one.”

> `[if: flag.regional_water == 'delivered']` **Engineer:** "The temporary trucks have finished their round. Both settlements signed their receipts. These sheets are for the regular route that still has to run."

> `[if: flag.regional_water == 'review_failed']` **Engineer:** "The temporary order stayed at the Senate. The trucks on today's sheet are the ones we already had authority to send."

> **Lara:** “Who added the two stops?”

> **Representative:** “They asked the estate office. The people there know which houses have been waiting.”

The clerk looks through the applications. She takes out a request with a receipt marked Tuesday.

> **Clerk:** “This one came here first. It's still waiting. They were told to take it to the estate office as well.”

The same applicant has filed a boundary correction with the district registrar. The estate's survey puts her plot on its holding. Her household has an older registration for the plot. The registrar has issued a receipt to both sides.

> `[if: flag.constitution.authority == 'state']` **Engineer:** "Porper has signed for drivers and depot staff from the state budget. Under the new clause his office can schedule across municipal boundaries. We can keep the counter here for requests. The handover estimate is 8.0 billion."

⚙️ Shared authority in force (`constitution.authority == 'shared'`): the state and the federal office run the route together at half the handover cost. One engineer line, one option.

> `[if: flag.constitution.authority == 'shared']` **Engineer:** "Under the new clause Porper's office can share this route with ours. The state pays its drivers and we keep the depot. The estimate for a shared route is 4.0 billion."

1. **"Transfer the route to the public offices."** `[cost: 8 FC]` `[flag: mognagna_route = municipal]`
   ↳ > **Lara:** "Give the municipality the funded route and the list of requests. People should be able to submit them here."
2. **"Leave the current arrangement in place."** `[flag: mognagna_route = current]`
   ↳ > **Lara:** "Keep the current deliveries running. Give the municipality a copy of each list."
3. **"Keep a municipal review and right of appeal."** `[flag: mognagna_route = review]`
   ↳ The representative waits while the engineer adds the proposed clause. The clerk keeps taking requests while the estate considers it.
4. **"Fund the handover and put the regular route under the state water office."** `[show if: flag.constitution.authority == 'state']` `[cost: 8 FC]` `[flag: mognagna_route = state]`
   ↳ The state logs the handover and takes responsibility for the schedule. The municipality keeps its applications and sends the delivery list to the state dispatch office.
5. **"Fund a route shared between the state water office and the federal depot."** `[show if: flag.constitution.authority == 'shared']` `[cost: 4 FC]` `[flag: mognagna_route = shared]`
   ↳ The state signs for its drivers. The federal depot keeps the trucks and the request counter stays open here.
