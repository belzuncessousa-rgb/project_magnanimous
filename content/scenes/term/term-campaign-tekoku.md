---
id: term-campaign-tekoku
title: "Tekoku — Regional Meeting"
kind: briefing
location: tekoku
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

The chair at the chamber of commerce lets the people from the university put their own question on the agenda. A municipal official asks to speak before they do.

> **Resident:** "When an order reaches our office, whose signature should we look for?"

1. **"Talk about the work people can already use."** `[show if: flag.project1_operating == 2 || flag.project2_operating == 2]` `[flag: campaign_count += 1]` `[flag: campaign.tekoku += 5]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[flag: campaign.tekoku += 2]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[flag: campaign.tekoku += 1]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
