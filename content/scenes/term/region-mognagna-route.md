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

The municipal engineer has asked the clerk to bring the driver's delivery sheets and the counter's list of requests. The estate's representative brings a list with two stops written in the margin. The engineer lines up the two copies by date.

> **Engineer:** "This is the list we give people at the counter. The drivers have been using the estate's copy."

> `[if: flag.regional_water == 'delivered']` **Engineer:** "The temporary trucks have finished their round. Both settlements signed their receipts. These sheets are for the regular route that still has to run."

> `[if: flag.regional_water == 'review_failed']` **Engineer:** "The temporary order stayed at the Senate. The trucks on today's sheet are the ones we already had authority to send."

> `[if: flag.regional_water == 'funded']` **Engineer:** "The temporary round has its own dispatch sheet. I haven't got the signed receipts back. This copy here is for the regular route."

> `[if: flag.regional_water == 'held']` **Engineer:** "The temporary order was held. The depot is still running the regular route where it has drivers."

> **Lara:** "Who added these two stops?"

> **Representative:** "The families asked at our office. The driver knows the lane, so I put it on the sheet he takes out."

The clerk finds an application with a receipt marked Tuesday. The address is written again on the back, in a different hand.

> **Clerk:** "This woman came to our counter first. She's had to come back twice to ask whether the driver saw the request. The last time we sent her to the estate office as well. She asked which list she should take with her when she goes to wait."

The clerk sets a copy of a boundary filing beside the application. The estate survey puts the woman's home inside its holding. The older registration puts it on a separate plot. The registrar has acknowledged both filings.

> **Engineer:** "We can give her a place to ask about the delivery while the registrar looks at the boundary. Who signs the delivery sheet is what I need settled today."

> `[if: flag.constitution.authority == 'state']` **Engineer:** "Porper has signed for drivers and depot staff from the state budget. Under the new clause his office can schedule across municipal boundaries. We can keep the counter here for requests. The handover estimate is 8.0 billion."

⚙️ Shared authority in force (`constitution.authority == 'shared'`): the state and the federal office run the route together at half the handover cost. One engineer line, one option.

> `[if: flag.constitution.authority == 'shared']` **Engineer:** "Under the new clause Porper's office can share this route with ours. The state pays its drivers and we keep the depot. The estimate for a shared route is 4.0 billion."

1. **"Transfer the route to the public offices."** `[cost: 8 FC]` `[flag: mognagna_route = municipal]`
   ↳ > **Lara:** "Give the municipality the funded route and the outstanding requests. People should be able to file here and check what reached the dispatch office."
   ↳ The engineer asks the depot for a handover sheet with the driver and dates it can confirm.
2. **"Leave the current arrangement in place."** `[flag: mognagna_route = current]`
   ↳ > **Lara:** "Keep the current deliveries running. Give the municipality a copy of each list so the clerk can see what the drivers received."
3. **"Keep a municipal review and right of appeal."** `[flag: mognagna_route = review]`
   ↳ The engineer adds a clause giving the counter a place to send disputes over the dispatch list. The representative asks for a copy to take back. Until he answers, the drivers use the current list and the clerk keeps taking requests.
4. **"Fund the handover and put the regular route under the state water office."** `[show if: flag.constitution.authority == 'state']` `[cost: 8 FC]` `[flag: mognagna_route = state]`
   ↳ The engineer enters the state water office as responsible for the schedule. The clerk keeps the applications and prepares a copy of the delivery list for state dispatch. She asks for the number households should use when a truck is late.
5. **"Fund a route shared between the state water office and the federal depot."** `[show if: flag.constitution.authority == 'shared']` `[cost: 4 FC]` `[flag: mognagna_route = shared]`
   ↳ The state signs for its drivers and the federal depot keeps the trucks. The clerk prepares one list for both offices and keeps the municipal counter open for new requests.
