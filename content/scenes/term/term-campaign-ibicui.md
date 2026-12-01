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

> `[if: !flag.sanitation_first_service || (flag.project1_operating != 6 && flag.project2_operating != 6)]` **Resident:** "Does the sewer connection reach our block yet, or do we still have to call the old number?"

> `[if: flag.sanitation_first_service == 'lower_blocks' && (flag.project1_operating == 6 || flag.project2_operating == 6)]` **Resident:** "My sister in the lower blocks got her connection card. We're still on the tanks up here. Who can put the upper lane on the next order?"

> `[if: flag.sanitation_first_service == 'upper_lane' && (flag.project1_operating == 6 || flag.project2_operating == 6)]` **Resident:** "We got our connection cards on the upper lane. My neighbour looks after her father down in the lower blocks. He still needs a date."

> `[if: flag.marco_route_result == 'later_bus']` **Port worker:** "I can catch the last bus after clocking out now. The notice says it runs through the end of your term. Who decides what happens next?"

> `[if: flag.marco_route_result == 'current_bus']` **Port worker:** "The notice saves me a walk to the stop. I still have to ask someone to drive me home."

> `[if: flag.ibicui_port_rota == 'settled' && flag.ibicui_port_notice == 'payroll']` **Port worker:** "The Sunday rate was on the payslip when they said it would be. I brought the copy because they used to tell us a different date at the gate."

⚙️ The stop reads the state's record (election rule R8; `record.col.ibicui` = rose / flat / fell is written by the engine at 8.1 and 8.2 from the change in living conditions here over the term). Where conditions fell, a resident says so before Lara speaks. Tone: tired, not hostile.

> `[if: flag.record.col.ibicui == 'fell']` **Resident:** "Things got harder here in these four years. People kept count."

⚙️ Three ways to speak, one rule. "Work people can use" needs an operating project here, as before. "What is still pending" is the honest answer: it counts a little everywhere and, where conditions fell, it limits the damage (`campaign.honest.ibicui`). "Promise what is coming next" is one option on screen with two outcomes: it lands only where conditions rose; anywhere else it is an unsupported boast and costs her (`campaign.boast.ibicui`, for the epilogue). The player learns which from the room's reply. No figures.

1. **"Talk about the work people can already use."** `[show if: flag.project1_operating == 6 || flag.project2_operating == 6]` `[flag: campaign_count += 1]` `[flag: campaign.ibicui += 5]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[flag: campaign.ibicui += 2]` `[flag: campaign.honest.ibicui = true]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[flag: campaign.ibicui += 1]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."

4. **"Tell them who can renew the later bus."** `[show if: flag.marco_route_result == 'later_bus']` `[flag: campaign_count += 1]` `[flag: campaign.ibicui += 2]`
   ↳ > **Lara:** "The district can renew the agreement. I'll give the kitchen the contact who has the signed timetable and the date it expires."
5. **"Put the streets still waiting on the public handover list."** `[show if: flag.sanitation_first_service && (flag.project1_operating == 6 || flag.project2_operating == 6)]` `[flag: campaign_count += 1]` `[flag: campaign.ibicui += 2]` `[flag: sanitation_remaining_published = true]`
   ↳ > **Lara:** "Planning will publish which streets still need an order and who has their estimates."
6. **"Promise what is coming next."** `[show if: flag.record.col.ibicui == 'rose']` `[flag: campaign_count += 1]` `[flag: campaign.ibicui += 2]`
   ↳ > **Resident:** "Some of what you promised last time arrived. We will hold you to the rest."
7. **"Promise what is coming next."** `[show if: flag.record.col.ibicui != 'rose']` `[flag: campaign_count += 1]` `[flag: campaign.ibicui -= 2]` `[flag: campaign.boast.ibicui = true]`
   ↳ > **Resident:** "We heard a promise four years ago. Nothing here got better. Why would this one be different?"
