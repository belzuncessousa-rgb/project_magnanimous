---
id: region-mognagna-route-notice
title: "The Public Schedule"
kind: briefing
location: mognagna
required: false
when: "done.region-mognagna-route"
background: president-office
portraits: []
chapter: 7
turn: 1
---

## opening

The clerk looks through the applications. She takes out a request with a receipt marked Tuesday.

> `[if: flag.mognagna_route == 'municipal']` **Clerk:** "The first applicant collected her delivery at the municipal depot. The request from the next village is still with our office."
> `[if: flag.mognagna_route == 'current']` **Clerk:** "The estate sends its copy on Fridays. This application came in on Tuesday."
> `[if: flag.mognagna_route == 'review']` **Clerk:** "We have a copy of the proposed appeal clause. The estate hasn't signed it."
> `[if: flag.mognagna_route == 'state']` **Clerk:** "The state office ran the first route across both municipalities. People can file here. The state dispatch office has the new dates and answers missed deliveries."
> `[if: flag.mognagna_route == 'shared']` **Clerk:** "The state's drivers ran the first shared route from the federal depot. People can still file here."
> `[if: flag.project1_operating == 3 || flag.project2_operating == 3]` **Engineer:** "The collection hours are on this one. The drivers are still using the separate schedule for villages beyond the network."

1. **"Publish where people can collect water and file requests."** `[flag: mognagna_route_notice = published]` `[approval +1 @ mognagna]`
   ↳ The clerk checks which offices can answer each request before sending the notice.
2. **"Keep the uncovered villages on the next delivery list."** `[flag: mognagna_route_notice = outstanding]`
   ↳ The engineer marks the villages still waiting for a truck.
