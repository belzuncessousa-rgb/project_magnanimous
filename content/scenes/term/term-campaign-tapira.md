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

> `[if: (flag.project1_operating == 4 || flag.project2_operating == 4) && flag.rail_award_alignment == 'tapira']` **Producer:** "The new yard has the same charges posted by both gates. Is it your office or the state that takes a complaint if the operator ignores them?"

> `[if: (flag.project1_operating == 4 || flag.project2_operating == 4) && flag.rail_award_alignment == 'engineers']` **Producer:** "We can use the old yard again. The trucks from our village still have to take the long road to get there."

> `[if: flag.great_project == 4 && flag.project1_held && flag.project2_awarded != 4]` **Producer:** "Planning gave us two maps. The lorries are still leaving from the same place."

⚙️ The stop reads the state's record (election rule R8; `record.col.tapira` = rose / flat / fell is written by the engine at 8.1 and 8.2 from the change in living conditions here over the term). Where conditions fell, a resident says so before Lara speaks. Tone: tired, not hostile.

> `[if: flag.record.col.tapira == 'fell']` **Producer:** "Things got harder here in these four years. People kept count."

⚙️ Three ways to speak, one rule. "Work people can use" needs an operating project here, as before. "What is still pending" is the honest answer: it counts a little everywhere and, where conditions fell, it limits the damage (`campaign.honest.tapira`). "Promise what is coming next" is one option on screen with two outcomes: it lands only where conditions rose; anywhere else it is an unsupported boast and costs her (`campaign.boast.tapira`, for the epilogue). The player learns which from the room's reply. No figures.

1. **"Talk about the work people can already use."** `[show if: flag.project1_operating == 4 || flag.project2_operating == 4]` `[flag: campaign_count += 1]` `[flag: campaign.tapira += 5]`
   ↳ > **Lara:** "The opening notice lists the stops in service and the office that handles access complaints. I'll leave a copy with the hall."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[flag: campaign.tapira += 2]` `[flag: campaign.honest.tapira = true]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[flag: campaign.tapira += 1]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
4. **"Promise what is coming next."** `[show if: flag.record.col.tapira == 'rose']` `[flag: campaign_count += 1]` `[flag: campaign.tapira += 2]`
   ↳ > **Producer:** "Some of what you promised last time arrived. We will hold you to the rest."
5. **"Promise what is coming next."** `[show if: flag.record.col.tapira != 'rose']` `[flag: campaign_count += 1]` `[flag: campaign.tapira -= 2]` `[flag: campaign.boast.tapira = true]`
   ↳ > **Producer:** "We heard a promise four years ago. Nothing here got better. Why would this one be different?"
