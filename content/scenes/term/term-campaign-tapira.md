---
id: term-campaign-tapira
title: "Tapira — Regional Meeting"
kind: briefing
location: tapira
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

An evening shift comes in together and stands by the back wall. One woman has brought the timetable she uses to get home from the port.

> **Resident:** "Everyone who spoke last time talked about the route. I want to know which connection we can actually use."

1. **"Talk about the work people can already use."** `[show if: flag.project1_operating == 4 || flag.project2_operating == 4]` `[flag: campaign_count += 1]` `[flag: campaign.tapira += 5]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[flag: campaign.tapira += 2]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[flag: campaign.tapira += 1]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
