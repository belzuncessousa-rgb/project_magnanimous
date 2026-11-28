---
id: region-ibira-visitor-plan
title: "The Surveyed Route"
kind: briefing
location: ibira
required: false
scheduled: false
when: "flag.ibira_tourism == 'estimate' || flag.ibira_tourism == 'route_estimate'"
background: president-office
chapter: 7
turn: 3
---

## opening

The tourism officer unrolls the survey. The boat uses the working town landing. The trail turns back before the protected crossing.

> **Representative:** "We checked this line with the guide. Keep to these stops. Our fishing landing and the crossing stay out of the bookings."

> **Tourism officer:** "The port office confirmed two sailings. The guide can close a trip when the landing is unsafe. Transport, wages and monitoring cost 12.0 billion. The hall's two dates cost 8.0 billion on their own."

1. **"Fund the surveyed route and its monitoring."** `[cost: 12 FC]` `[flag: ibira_tourism = managed]`
   ? The officer gives the guide the two sailing dates and the approved map. The conservation office opens a separate monitoring record.
2. **"Fund the cultural dates only."** `[cost: 8 FC]` `[flag: ibira_tourism = cultural]`
   ? The hall sends its booking dates to the groups. The trail plan stays with the survey office.
3. **"Fund both programmes on their separate terms."** `[show if: flag.ibira_tourism == 'estimate']` `[cost: 20 FC]` `[flag: ibira_tourism = combined]`
   ? The clerk files separate notices for the hall and the trail. The approved map limits the boat bookings.
4. **"Keep the public route as it is."** `[flag: ibira_tourism = declined]`
   ? The officer files both estimates. The guide cancels the provisional bookings.
