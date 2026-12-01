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

⚙️ Tuyú's consent at the stop (Claude, review round 2 B44, T24): the full yard signed over two councils (`ibira_consent_breach`, `term-award-1-1`) is said to her face by Iracema Tuyú.

> `[if: flag.ibira_consent_breach]` **Iracema Tuyú:** "You asked what we agreed. Two councils agreed to nothing, and the yard was signed over them. I have come to say that in a room where it is written down."

> `[if: flag.ibira_visitor_trips_confirmed]` **Guide:** "The tourist boat stopped at the town landing. The fishing landing and the protected crossing stayed off the route."

> `[if: flag.ibira_tourism_record == 'route_paused']` **Guide:** "We've sent people the review date for the widened section. The families who booked for that walk can ask the guide office for the updated map."

⚙️ Added in the skeleton pass (draft 1, 8.2: the stops read the state's record; cartels, labour, files, education and personal dossiers): one line each from someone who lives with an earlier decision, and at most one option that claim earns. Unset flags say nothing.

> `[if: flag.rt_status == 'dismantled']` **Resident:** "The district office on the river opened again in the spring. There is a clerk in it. She is from here."

> `[if: flag.record.cartels == 'war']` **Resident:** "Half the benches are empty because people will not cross the river after dark."

> `[if: flag.record.cartels == 'dominance' || flag.rt_status == 'stronger']` **Fixer:** "A full hall is easy to arrange, Madam President. The people who keep the river quiet can also fill it. You need only not ask who they are."

⚙️ The seat schedule comes back (mechanics-pec review, round 2, B53): one line that answers the governor's question from the sitting that passed the text (`constitution.seats_applied`, `transfer_safeguard`; equalization protects the payments as well).

> `[if: (flag.constitution.seats_applied == 'output' || flag.constitution.seats_applied == 'population') && (flag.transfer_safeguard || flag.constitution.finance == 'equalization')]` **Resident:** "Ibira has fewer senators and the same transfers. Governor Gaciarez read the regulation out on the radio."

> `[if: (flag.constitution.seats_applied == 'output' || flag.constitution.seats_applied == 'population') && !flag.transfer_safeguard && flag.constitution.finance != 'equalization']` **Resident:** "Governor Gaciarez asked what happens to the transfers when nobody from Ibira is in the room. They got smaller."

> `[if: flag.ibira_camp == 'titled']` **Settler:** "We have the paper for the plot. My wife keeps it in the tin with the birth certificates."

> `[if: flag.ibira_camp == 'cleared']` **Settler:** "They cleared the camp in a morning. Some of us are back on the same bank, further down. Nobody has cleared us yet."

> `[if: flag.treasury_kept == 'push']` **Resident:** "The winter team reached the upper landings."

⚙️ The stop reads the state's record (election rule R8; `record.col.ibira` = rose / flat / fell is written by the engine at 8.1 and 8.2 from the change in living conditions here over the term). Where conditions fell, a resident says so before Lara speaks. Tone: tired, not hostile.

> `[if: flag.record.col.ibira == 'fell']` **Resident:** "Things got harder here in these four years. People kept count."

⚙️ Three ways to speak, one rule. "Work people can use" needs an operating project here, as before. "What is still pending" is the honest answer: it counts a little everywhere and, where conditions fell, it limits the damage (`campaign.honest.ibira`). "Promise what is coming next" is one option on screen with two outcomes: it lands only where conditions rose; anywhere else it is an unsupported boast and costs her (`campaign.boast.ibira`, for the epilogue). The player learns which from the room's reply. No figures.

1. **"Talk about the work people can already use."** `[show if: flag.project1_operating == 1 || flag.project2_operating == 1 || flag.project2_operating == 5]` `[flag: campaign_count += 1]` `[flag: campaign.ibira += 5]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[flag: campaign.ibira += 2]` `[flag: campaign.honest.ibira = true]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[flag: campaign.ibira += 1]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
4. **"Accept the help to fill the hall."** `[show if: flag.record.cartels == 'dominance' || flag.rt_status == 'stronger']` `[flag: campaign_count += 1]` `[flag: campaign.ibira += 2]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: cartel_hall = true]`
   ↳ By evening there is no room to stand. Nobody in the hall asks a question.
5. **"Promise what is coming next."** `[show if: flag.record.col.ibira == 'rose']` `[flag: campaign_count += 1]` `[flag: campaign.ibira += 2]`
   ↳ > **Resident:** "Some of what you promised last time arrived. We will hold you to the rest."
6. **"Promise what is coming next."** `[show if: flag.record.col.ibira != 'rose']` `[flag: campaign_count += 1]` `[flag: campaign.ibira -= 2]` `[flag: campaign.boast.ibira = true]`
   ↳ > **Resident:** "We heard a promise four years ago. Nothing here got better. Why would this one be different?"
