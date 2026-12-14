---
id: term-campaign-tekoku
title: "Tekoku — Regional Meeting"
kind: briefing
location: tekoku
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3 && !flag.tekoku_external_jurisdiction"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

`[if: flag.delta_restricted]` The port association has brought a petition. The first entry is a mill that paid for a full boat and had to wait for a second sailing.

`[if: flag.delta_response == 'lighter' && flag.delta_load && !flag.delta_restricted]` The first question from the merchants is about the extra handling charge on the upriver run. The second is who will pay it once the campaign is over.

`[if: flag.water_recovered]` The chamber has put the old loading limits beside this week's figures. The boats are carrying full loads again.

`[if: flag.water_register == 'public' && !flag.water_warning && !flag.river_load]` The university has brought the old newspaper cutting about the Arvane. The researchers want to keep publishing the figures after the election, whoever wins.

The chair at the chamber of commerce hands the agenda to the university delegation. A municipal official starts to speak before the chair has come back to her seat. He has brought two sets of instructions from the office.

> **Lara Vento:** "Are both of those for me?"

He looks down. "The clean one's yours. My wife's shopping is on the back of mine." He checks before he hands it over. The chair has found her seat by then.

> `[if: !flag.tekoku_federal_settlement_effective && flag.tekoku_assembly_return != 'contested']` **Resident:** "We've had calls all week from people checking which form to bring. Whose signature do I tell them to look for?"

> `[if: flag.tekoku_federal_settlement_effective]` **Resident:** "The new registry took my application. My father still wants to know which office can replace his old pension card."

> `[if: flag.tekoku_assembly_return == 'contested']` **Resident:** "Both desks were open yesterday. They sent my daughter home twice for a different form each time."

> `[if: flag.tekoku_heritage_report == 'schools']` **Teacher:** "We have the loan dates. One of the children asked if her grandmother could see the books at the library. Can they arrange that through the same contact?"

> `[if: flag.tekoku_heritage_report == 'next_edition']` **Organizer:** "We sent the cost of another festival. One of the groups has been offered a paying date in another town. I've told them to take it if we still can't give them ours."

⚙️ Added in the skeleton pass (draft 1, 8.2: the stops read the state's record; cartels, labour, files, education and personal dossiers): one line each from someone who lives with an earlier decision, and at most one option that claim earns. Unset flags say nothing.

> `[if: flag.hub_intake == 'full']` **University lecturer:** "You got the first class started on time. Two of those students are in my lectures. Will there be another class next year?"

> `[if: flag.hub_intake == 'reduced']` **University lecturer:** "We lent the hub a couple of rooms so they could start with a smaller class. I've still got students on the waiting list. When will they hear?"

> `[if: flag.hub_intake == 'returnees']` **University lecturer:** "I went to Veldmoor on one of the twenty places. Now I teach in the afternoons at the hub. When one of my students asks about going abroad, I take them down the corridor to talk to somebody who stayed. They ought to hear both of us."

> `[if: flag.strawberry_status == 'leaving' || flag.strawberry_status == 'relocated']` **University lecturer:** "Strawberry is moving its engineers abroad. Our graduates are asking us where they should send their applications now."

> `[if: flag.strawberry_status == 'retained']` **University lecturer:** "Strawberry kept the design office here. I've got three students asking when it will take applications for next year. I've sent them to the same address twice."

⚙️ The registry queue of 5.2 (`term-tekoku`, rewritten as a lived scene on 2 December 2026): when Lara asked the Front's volunteers inside (`tekoku_intake == 'front'`) a resident says who was thanked for it.

⚙️ The border road promised to the Front for its votes on the constitutional text (`side.nf.road`, `party-benches-rooms`, 4.1), kept or broken at 6.2.

> `[if: flag.side_kept.nf.road]` **Resident:** "There are crews on the border road. The Front says it got us the road. The sign at the works says the federal government."

> `[if: flag.side_broken.nf.road]` **Resident:** "The Front says you promised a border road for its votes. I drove here on the old one."

> `[if: flag.tekoku_intake == 'existing']` **Resident:** "My father's pension notice finally gave the right address. He still took a chair with him on Tuesday. The queue goes round the corner."

> `[if: flag.tekoku_intake == true]` **Resident:** "My father took his birth certificate to the new counter. The woman there read the Veldran straight off. He'd been carrying it up and down that street for a month."

> `[if: flag.tekoku_intake == 'front']` **Resident:** "The Front's people helped my father with the form at the table you let them bring inside. The clerk sent him his pension card. He's asked me to tell you he can fill one in himself next time."

⚙️ `solano_restraint` is promised in the green room of the forum in this same turn (`term-forum`), so the line shows only when the forum came first and must not report the promise as already kept last week (nationalism specialist, 3 December): the bill for a rally still to come has changed.

> `[if: flag.solano_restraint]` **Municipal official:** "The Front has changed the bill for its rally here on Saturday. The speakers are local now. The ones who usually come from the capital have been taken off it."

> `[if: flag.constitution.finance == 'retention']` **Municipal official:** "The state keeps more of what it raises now. The towns are drawing up next year's estimates. Can they use the same share in their figures?"

⚙️ The stop reads the state's record (election rule R8; `record.col.tekoku` = rose / flat / fell is written by the engine at 8.1 and 8.2 from the change in living conditions here over the term). Where conditions fell, a resident says so before Lara speaks. Tone: tired, not hostile.

> `[if: flag.record.col.tekoku == 'fell']` **Resident:** "My daughter came back after her course. She's living with us again and taking the bus across town to look for work. What should I tell her to look for here?"

⚙️ Three ways to speak, one rule. "Work people can use" needs an operating project here, as before. "What is still pending" is the honest answer: it counts a little everywhere and, where conditions fell, it limits the damage (`campaign.honest.tekoku`). "Promise what is coming next" is one option on screen with two outcomes: it lands only where conditions rose; anywhere else it is an unsupported boast and costs her (`campaign.boast.tekoku`, for the epilogue). The player learns which from the room's reply. No figures.

1. **"Talk about the work people can already use."** `[show if: flag.project.2 == 'operating']` `[flag: campaign_count += 1]` `[approval +7.5 @ tekoku]`
   ↳ > **Lara:** "The first class has started at the hub. If you're still waiting to hear from them, please check with the placement office before you give up another course. I'll leave the address with the chair."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[approval +3 @ tekoku]` `[flag: campaign.honest.tekoku = true]` `[if: flag.record.col.tekoku == 'fell']` `[approval +3 @ tekoku]`
   ↳ > **Lara:** "We can put the current office instructions where people can see them. A clerk should tell you which papers their counter accepts before you join the queue. The university needs to give its own answer on the next places."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[approval +1.5 @ tekoku]`
   ↳ > **Resident:** "Will you take this one about the birth certificate first? My father has brought it again in case there's somebody here who can read it."
4. **"Give people the instructions now in force."** `[show if: flag.tekoku_federal_settlement_effective && flag.tekoku_transition_circulated]` `[flag: campaign_count += 1]` `[approval +3 @ tekoku]`
   ↳ > **Lara:** "Bring a new registry application to the state counter. The federal pension office is still responsible for your father's card. The two addresses are on this notice."
5. **"Promise what is coming next."** `[show if: flag.record.col.tekoku == 'rose']` `[flag: campaign_count += 1]` `[approval +3 @ tekoku]`
   ↳ > **Lara:** "If I'm returned, I'll put more registry hours and the next training places into the first estimates. I'll ask the offices to publish what they can staff."
   ↳ > **Resident:** "Put the hours on the door where the queue starts. My father gets there before it opens."
6. **"Promise what is coming next."** `[show if: flag.record.col.tekoku != 'rose']` `[flag: campaign_count += 1]` `[approval -3 @ tekoku]` `[flag: campaign.boast.tekoku = true]`
   ↳ > **Lara:** "If I'm returned, I'll put more registry hours and the next training places into the first estimates. I'll ask the offices to publish what they can staff."
   ↳ > **Resident:** "Can you tell me which desk to visit tomorrow? I've already taken the morning off."
