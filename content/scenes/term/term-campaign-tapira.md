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

The woman running the meeting waits while a few people in work clothes come in from the car park. She offers to find them chairs. They tell her they're fine standing.

1. **Go and stand with the people at the back for a moment.**
   ↳ From here you can hear the speakers perfectly well and see almost nothing. A man in overalls nods towards the car park. "I'm staying here so I can leave when my lift comes. Last time they sat me right up front and I had to climb over the mayor."
2. **Help pass the microphone down.**
   ↳ The lead catches under a chair leg. Three people have to stand up before it will reach the end of the row.

## first-row

The chair takes the microphone to the end of the first row, where a woman has been waiting with a page of notes folded in her lap.

> **Resident:** "We send people to these meetings every election. Then we all ring different offices to find out what's happening. Can we leave here with somebody to call?"

> `[if: (flag.project.4 == 'operating') && flag.rail_award_alignment == 'tapira']` **Cooperative secretary:** "The new yard has the same charges posted at both gates. Who do I call if the bill comes back different? Our truck gets back for a second load some days now. I'd like to be able to tell the farms what it will cost them."

> `[if: (flag.project.4 == 'operating') && flag.rail_award_alignment == 'engineers']` **Cooperative secretary:** "Our driver took a load of grain to the old yard this morning. He says it's easy enough to get it onto the new line once he's there. It's getting it all that way from the farms that costs us."

> `[if: flag.great_project == 4 && flag.project1_held && flag.project2_awarded != 4]` **Cooperative secretary:** "We got two maps from Planning. Our truck still runs to the old yard on the same schedule. If there was ever a date to start work, nobody sent it to us."

> `[if: flag.constitution.seats_applied == 'population' && (flag.transfer_safeguard || flag.constitution.finance == 'equalization')]` **Producer:** "We have nine fewer senators. The road money still came through. Governor Trembolo explained that when he spoke to the mayors. Will they know what they're getting next year?"

> `[if: flag.constitution.seats_applied == 'population' && !flag.transfer_safeguard && flag.constitution.finance != 'equalization']` **Producer:** "We have nine fewer senators, and the road money went down. Two of our mayors went to the capital to ask where it had gone. They came back with a number to ring."

> `[if: flag.side_kept.cp.farms]` **Producer:** "They've graded the road out to our turning. Senator Trembolo told us his bench asked for it. The truck can get up to our gate in the rain now."

> `[if: flag.side_broken.cp.farms]` **Producer:** "Senator Trembolo told us his bench secured a road to the farm districts. When it rains, our milk truck still has to come around by the other village."

> `[if: flag.fff_endorses == 'solano']` **Resident:** "Our pastor asked us to vote for Solano on Wednesday. My sister and I said we'd hear you first."

> `[if: flag.fff_endorsement_announced && !flag.cabinet_betrayed.fff && flag.fff_endorses != 'solano']` **Resident:** "Our pastor asked us to vote for you on Wednesday. He read the part about meal centres twice. Where would the first one be?"

> `[if: flag.arenza_freeze == 'bargained']` **Producer:** "I took three head to market on Monday and brought two home. The buyers can get cattle from Arenza now. What did our farms get out of the agreement?"

> `[if: flag.tapira_bailout == 'crews_first']` **Cane cutter:** "In the drought you paid the crews before the growers. I kept the slip. I brought it to the shop and paid off what I owed for groceries."

> `[if: flag.tapira_bailout == 'plain']` **Cane cutter:** "The farm got money to start up again after the drought. Our back pay was not in it. We've started work again and I'm still asking about those weeks."

> `[if: flag.tapira_bailout == 'refused']` **Cane cutter:** "The bank took the farm I cut for in the drought. I've found two days' work this week. The other people on my crew have been coming into town to look."

> `[if: flag.record.col.tapira == 'fell']` **Resident:** "My son moved in with us when his rent went up. There are four of us living on two wages now. I'd like you to tell us what you think has changed here."

> `[if: flag.grain_plan == 'estates' && flag.grain_shipped > 0]` **Grower:** "My father used to wait here all day to sell half a truck. We sold a field over the telephone on Friday."

> `[if: flag.grain_plan == 'estates' && flag.grain_shipped > 0 && flag.harvest_use != 'share']` **Crew foreman:** "I drove the combine on that field. Good money. I used to send a bus out for the men. Now the two of us go in my car."

> `[if: flag.grain_plan == 'estates' && flag.harvest_use == 'share']` **Crew foreman:** "You've got to be on the wage sheet to get the rebate. Could we have the meeting about the rest of the men before you go?"

> `[if: flag.grain_plan == 'cooperative' && flag.grain_shipped > 0]` **Cooperative secretary:** "The bank paid the dividend into my husband's account. He was delighted, right up until the other eighty-three members arrived."

> `[if: flag.grain_plan == 'cooperative' && flag.grain_shipped > 0]` **Lara Vento:** "Did he get it sorted out?"

> `[if: flag.grain_plan == 'cooperative' && flag.grain_shipped > 0]` **Cooperative secretary:** "Yes. He'd like to know when we're allowed to have another election."

> `[if: flag.grain_plan == 'public' && flag.grain_hold == 'arrears']` **Depot driver:** "I can give you the dates we took each farm's wheat. Can I have a date for the rest of my pay?"

> `[if: flag.grain_plan == 'public' && flag.grain_shipped > 0 && flag.grain_hold != 'arrears']` **Depot driver:** "The senator's farm came up on the list for Tuesday. We did it on Thursday. Would you mind telling him it was your idea to let the agronomist decide?"

> `[if: flag.grain_buyer == 'home' || flag.grain_reserve]` **Baker:** "The mill gave us a price until December. The school wants a quote until March. How many months would you put down if you were me?"

> `[if: flag.grain_hold == 'port' && !flag.grain_reserve]` **Grower:** "There's a storage charge on every bag we leave in the yard. Who's paying it while the port stays closed?"

The woman running the meeting brings the microphone back to your table. Someone in the front row asks her to turn up the volume.

1. **"Talk about the work people can already use."** `[show if: flag.project.4 == 'operating']` `[flag: campaign_count += 1]` `[approval +7.5 @ tapira]`
   ↳ > **Lara:** "Freight is running on the first section. The opening notice says where you can take a load and which office handles a complaint about access. I'll leave a copy here so you have the number."
   ↳ A woman near the door asks if she can take a picture of the notice for her brother. The chair offers to put it up by the entrance.
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[approval +3 @ tapira]` `[flag: campaign.honest.tapira = true]` `[if: flag.record.col.tapira == 'fell']` `[approval +3 @ tapira]`
   ↳ > **Lara:** "Let's go down your list together. I'll tell you which department to call about each job. And if someone's already given you a date, let's see whether the department has confirmed it."
   ↳ The woman who spoke first opens her notes again. She has written two telephone numbers beside the same question.
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[approval +1.5 @ tapira]`
   ↳ > **Lara:** "Let's take the questions in order. Who would like to go first?"
   ↳ The woman at the end of the row hands her neighbour the microphone. He stands up and waits as people by the door finish coming in.
4. **"Promise what is coming next."** `[show if: flag.record.col.tapira == 'rose']` `[flag: campaign_count += 1]` `[approval +3 @ tapira]`
   ↳ > **Lara:** "If I'm returned, I'll put Tapira's freight connections in the first budget. The towns will be able to see which works we're proposing and when each one can start."
   ↳ > **Producer:** "We've seen some of the work reach us. When you draw up that list, ask the towns what they'd put first."
5. **"Promise what is coming next."** `[show if: flag.record.col.tapira != 'rose']` `[flag: campaign_count += 1]` `[approval -3 @ tapira]` `[flag: campaign.boast.tapira = true]`
   ↳ > **Lara:** "If I'm returned, I'll put Tapira's freight connections in the first budget. The towns will be able to see which works we're proposing and when each one can start."
   ↳ > **Producer:** "You have a budget now. Is there a single job on it that we can tell our drivers to expect?"
