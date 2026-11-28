---
id: term-campaign-ibicui
title: "Vila Tamarin — Regional Meeting"
kind: briefing
location: ibicui
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

Someone has set folding chairs along the school corridor at Vila Tamarin. The people by the door pass a copy of the works notice from hand to hand.

> **Resident:** "Does the sewer connection reach our block yet, or do we still have to call the old number?"

1. **"Talk about the work people can already use."** `[show if: flag.project1_operating == 6 || flag.project2_operating == 6]` `[flag: campaign_count += 1]` `[flag: campaign.ibicui += 5]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[flag: campaign.ibicui += 2]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[flag: campaign.ibicui += 1]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
