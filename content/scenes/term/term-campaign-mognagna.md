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

> `[if: flag.mognagna_repair_result == 'operating']` **Resident:** "Both repaired taps are open. My sister's village is past the second one. She still needs the truck."

> `[if: flag.fiscal_relief_seed_planted]` **Grower:** "The baskets got us through to planting. The cooperative used the seed on the plots it had water for. Ask us about the harvest when it's in."

> `[if: flag.fiscal_relief_delivered == 'food_and_seed' && !flag.fiscal_relief_seed_planted]` **Grower:** "The depot has our receipt for the baskets and the seed. The cooperative still has to report where it could plant."

> `[if: flag.fiscal_relief_delivered == 'food']` **Grower:** "The depot had the baskets. The cooperative sent me back with the same receipt for the seed application."

> `[if: flag.regional_water == 'delivered']` **Resident:** "We signed for the temporary trucks. We need to know who owns the regular route once the next dry season starts."

> `[if: flag.regional_water == 'review_failed']` **Resident:** "Our stop was in the order that went to the Senate. We're still on the list of places the ordinary trucks miss."

> `[if: flag.mognagna_route == 'state']` **Resident:** "The municipality took our form. The state office is on the delivery sheet now. Which number do I call if the truck misses us?"

> `[if: flag.mognagna_booking_record == 'access_restored']` **Market stallholder:** "The boat queue moved to the new gate. We could use the public path all market day."

> `[if: flag.mognagna_title_water == 'served']` **Resident:** "The dispatcher put our registered address on the list. We collected water on Thursday."

> `[if: flag.mognagna_title_water == 'waiting']` **Resident:** "The district took the papers for our plot. We still need a date on the delivery list."

1. **"Talk about the work people can already use."** `[show if: flag.project1_operating == 3 || flag.project2_operating == 3]` `[flag: campaign_count += 1]` `[flag: campaign.mognagna += 5]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[flag: campaign.mognagna += 2]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[flag: campaign.mognagna += 1]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
4. **"Give them the state dispatch contact."** `[show if: flag.mognagna_route == 'state']` `[flag: campaign_count += 1]` `[flag: campaign.mognagna += 2]`
   ↳ > **Lara:** "Use the municipal counter to file. Use the state number on this sheet to check a missed delivery. I can leave a copy at the cooperative."
5. **"Leave a copy of the registrar's public review procedure."** `[show if: flag.mognagna_title_report == 'published']` `[flag: campaign_count += 1]` `[flag: campaign.mognagna += 2]`
   ↳ > **Lara:** "You can take this to the district office. It has the filing address and explains how the office answers a request for review."
6. **"Give the districts the next relief contact."** `[show if: flag.fiscal_relief_delivered]` `[flag: campaign_count += 1]` `[flag: campaign.mognagna += 2]` `[flag: fiscal_relief_contact = true]`
   ↳ > **Lara:** "The depot signed for what it received. The district office on this sheet takes the outstanding requests and can answer against those receipts."
