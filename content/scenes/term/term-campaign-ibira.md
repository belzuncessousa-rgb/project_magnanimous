---
id: term-campaign-ibira
title: "Ibira — Regional Meeting"
kind: briefing
location: ibira
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

The meeting has waited for the boat from the far bank. The last passengers put their bags against the wall and come straight up to the table.

> **Resident:** "What did you agree with the people whose land the work crosses?"

> `[if: flag.taua_award_scope == 'yard' && (flag.project1_operating == 1 || flag.project2_operating == 1)]` **Resident:** "The yard is working. The third landing still has its own hearing. We want the next office to keep it on the list."

> `[if: flag.ibira_visitor_trips_confirmed]` **Guide:** "The tourist boat stopped at the town landing. The fishing landing and the protected crossing stayed off the route."

> `[if: flag.ibira_tourism_record == 'route_paused']` **Guide:** "We've sent people the review date for the widened section. The families who booked for that walk can ask the guide office for the updated map."

1. **"Talk about the work people can already use."** `[show if: flag.project1_operating == 1 || flag.project2_operating == 1 || flag.project2_operating == 5]` `[flag: campaign_count += 1]` `[flag: campaign.ibira += 5]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[flag: campaign.ibira += 2]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[flag: campaign.ibira += 1]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
