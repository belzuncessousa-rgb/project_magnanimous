---
id: term-campaign-ibira
title: "Ibira — Regional Meeting"
kind: briefing
location: ibira
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3"
background: president-office
portraits: [tuyu]
openingCast: []
chapter: 8
turn: 2
---

## opening

The chair waits for the boat from the far bank. Its passengers leave their bags by the door. A woman comes up to the table with a map folded to the bend where she lives.

1. **Help her unfold the map.**
   ↳ You hold down what you take to be the top. She turns it round between your hands. "It's easier if the water's going the same way it does when you're standing on the bank."
2. **Pull up a chair beside hers.**
   ↳ She slips her bag under the table and puts one foot through the strap. "I've gone home without that twice. Once I had to buy another boat ticket."

## landing

`[if: flag.ibira_consent_breach && flag.taua_treated]` She taps the line around the yard. "They showed us the new pumps. I'd still like to know who agreed to this boundary."

`[if: flag.taua_discharge]` A district nurse asks when the intake below the wash house can open for a full day.

`[if: flag.forest_visits]` The pilots have sent along a copy of their fare schedule. The chair asks that the return boat stay affordable for residents.

`[if: flag.frontier_order == 'leases' && flag.bank_repair != 'restore']` The grower at the back has a receipt for his lease. He wants to know whether the surveyors will move the fence again.

> **Resident:** "This is the path we take to the landing. Who did your office ask before it drew that line across it?"

> `[if: flag.overnight_oil]` **Press owner:** "We load the shed in the evening. A day's storage costs us less than losing the morning market. We take turns keeping the key."

> `[if: flag.river_bus == 'missed']` **Market trader:** "The bus pulls out while we're still coming round the bend. I can see my sister on it. I give her the eggs the night before now."

> `[if: flag.river_bus == 'connected']` **Market trader:** "The driver puts a board in the window for us. When the water's low he comes down to the steps to see how far off we are."

> `[if: flag.river_freight_agreement == 'declined']` **Press owner:** "We sold the oil here. I got half the price the soap works offered. My daughter says to tell you she still gets to the market on time."

> `[if: flag.river_freight_shipping]` **Press owner:** "The first payment came through in six names. Took the bank all morning to work out how to cash it."

> `[if: flag.river_freight_shared && !flag.river_freight_shipping]` **Press owner:** "There's a queue of drums by the scales. Every time we get to the front somebody wheels another load of ore across."

> `[if: flag.taua_award_scope == 'yard' && (flag.project.1 == 'operating')]` **Resident:** "We can use the cleared yard. People at the third landing still need their own hearing. Where do they go to check that it's on the list?"

⚙️ Tuyú's consent at the stop (Claude, review round 2 B44, T24): the full yard signed over two councils (`ibira_consent_breach`, `term-award-1-1`) is said to her face by Iracema Tuyú.

> `[if: flag.ibira_consent_breach]` **Iracema Tuyú:** "You asked me what we'd agreed to. Two of our councils objected and you signed off on the yard anyway. I'd like whoever's taking the minutes to include that, please." `[room: tuyu]`

⚙️ Added in the skeleton pass (draft 1, 8.2: the stops read the state's record; cartels, labour, files, education and personal dossiers): one line each from someone who lives with an earlier decision, and at most one option that claim earns. Unset flags say nothing.

> `[if: flag.rt_status == 'dismantled']` **Resident:** "They opened the district office down by the river again this spring. I know the woman they've got behind the counter. She's from here."

> `[if: flag.record.cartels == 'war']` **Resident:** "Half the benches are empty because people will not cross the river after dark."

> `[if: flag.record.cartels == 'dominance' || flag.rt_status == 'stronger']` **Fixer:** "I could have this hall full for you, Madam President. I know a few people who keep things quiet along the river. Best if we leave their names out of it."

⚙️ The seat schedule comes back (mechanics-pec review, round 2, B53): one line that answers the governor's question from the sitting that passed the text (`constitution.seats_applied`, `transfer_safeguard`; equalization protects the payments as well).

> `[if: (flag.constitution.seats_applied == 'output' || flag.constitution.seats_applied == 'population') && (flag.transfer_safeguard || flag.constitution.finance == 'equalization')]` **Resident:** "Governor Gaciarez read the regulation out on the radio. We have fewer senators. The town still got the same transfer. The council asked me to bring that up tonight."

> `[if: (flag.constitution.seats_applied == 'output' || flag.constitution.seats_applied == 'population') && !flag.transfer_safeguard && flag.constitution.finance != 'equalization']` **Resident:** "Governor Gaciarez asked what happens to the transfers when we have fewer senators in the room. The town got less this year. The council wants to know where to take its figures."

> `[if: flag.ibira_camp == 'titled']` **Settler:** "We have the paper for the plot. My wife keeps it in the tin with the birth certificates."

> `[if: flag.ibira_camp == 'cleared']` **Settler:** "They cleared the camp in a morning. Some of us are back on the same bank, further down. Nobody has cleared us yet."

> `[if: flag.treasury_kept == 'push']` **Resident:** "The winter team reached the upper landings. The people over there asked me who they should call next time."

⚙️ The stop reads the state's record (election rule R8; `record.col.ibira` = rose / flat / fell is written by the engine at 8.1 and 8.2 from the change in living conditions here over the term). Where conditions fell, a resident says so before Lara speaks. Tone: tired, not hostile.

> `[if: flag.record.col.ibira == 'fell']` **Resident:** "I used to get the market boat twice a week. Now I wait until I've got enough to sell to cover the fare. When's that going to come down?"

⚙️ Three ways to speak, one rule. "Work people can use" needs an operating project here, as before. "What is still pending" is the honest answer: it counts a little everywhere and, where conditions fell, it limits the damage (`campaign.honest.ibira`). "Promise what is coming next" is one option on screen with two outcomes: it lands only where conditions rose; anywhere else it is an unsupported boast and costs her (`campaign.boast.ibira`, for the epilogue). The player learns which from the room's reply. No figures.

1. **"Talk about the work people can already use."** `[show if: flag.project.1 == 'operating' || flag.project.5 == 'operating']` `[flag: campaign_count += 1]` `[approval +7.5 @ ibira]`
   ↳ `[if: flag.project.1 == 'operating' && flag.taua_award_scope == 'road']` > **Lara:** "At Tauá the survey road and landing are in use. The notice gives their limits. The yard would need its own order."
   ↳ `[if: flag.project.1 == 'operating' && flag.taua_award_scope != 'road']` > **Lara:** "I've brought the notice for the part of Tauá that's in use. We can put it beside your map and check where the boundary runs."
   ↳ `[if: flag.project.5 == 'operating']` > **Lara:** "The river office has a list of the landings in service. I'll leave it at the pier so you can check the stops before you go down to the boat."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[approval +3 @ ibira]` `[flag: campaign.honest.ibira = true]` `[if: flag.record.col.ibira == 'fell']` `[approval +3 @ ibira]`
   ↳ > **Lara:** "Can you show me where the path comes down to the river? We can take the land question to the district office with the map. The river office can answer separately for the boats. I'll give you the two names before you leave."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[approval +1.5 @ ibira]`
   ↳ > **Resident:** "I have the names from our bank. The woman by the door brought the list from the other side. Can she go first?"
4. **"Accept the help to fill the hall."** `[show if: flag.record.cartels == 'dominance' || flag.rt_status == 'stronger']` `[flag: campaign_count += 1]` `[approval +3 @ ibira]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: cartel_hall = true]`
   ↳ The fixer goes outside. When the chairs fill, the woman with the map folds it along its old crease. She lets the microphone pass.
5. **"Promise what is coming next."** `[show if: flag.record.col.ibira == 'rose']` `[flag: campaign_count += 1]` `[approval +3 @ ibira]`
   ↳ > **Lara:** "If I'm returned, I'll put the landings still waiting on the first programme. The district will publish which ones it can take up and where the access hearings have to happen first."
   ↳ > **Resident:** "Send that list to both banks. Last time I heard about the meeting from somebody on a boat."
6. **"Promise what is coming next."** `[show if: flag.record.col.ibira != 'rose']` `[flag: campaign_count += 1]` `[approval -3 @ ibira]` `[flag: campaign.boast.ibira = true]`
   ↳ > **Lara:** "If I'm returned, I'll put the landings still waiting on the first programme. The district will publish which ones it can take up and where the access hearings have to happen first."
   ↳ > **Resident:** "Can you give us one hearing date we can take home tonight?"
