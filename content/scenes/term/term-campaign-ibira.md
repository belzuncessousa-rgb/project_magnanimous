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

1. **"Talk about the work people can already use."** `[show if: flag.project1_operating == 1 || flag.project2_operating == 1 || flag.project2_operating == 5]` `[flag: campaign_count += 1]` `[flag: campaign.ibira += 5]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[flag: campaign.ibira += 2]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[flag: campaign.ibira += 1]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
