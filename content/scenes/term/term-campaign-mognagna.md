---
id: term-campaign-mognagna
title: "Mognagna — Regional Meeting"
kind: briefing
location: mognagna
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

At the cooperative, the chair asks people to put the water delivery notices on the table so they can see which villages received them.

> **Resident:** "The office sent us a notice. Will it answer the families who are still waiting?"

> `[if: flag.regional_water == 'delivered']` **Resident:** "We signed for the temporary trucks. We need to know who owns the regular route once the next dry season starts."

> `[if: flag.regional_water == 'review_failed']` **Resident:** "Our stop was in the order that went to the Senate. We're still on the list of places the ordinary trucks miss."

1. **"Talk about the work people can already use."** `[show if: flag.project1_operating == 3 || flag.project2_operating == 3]` `[flag: campaign_count += 1]` `[flag: campaign.mognagna += 5]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[flag: campaign.mognagna += 2]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[flag: campaign.mognagna += 1]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
