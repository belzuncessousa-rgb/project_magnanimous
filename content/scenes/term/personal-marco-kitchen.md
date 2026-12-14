---
id: personal-marco-kitchen
title: "Before the Kitchen Closes"
kind: personal
location: vila-tamarin
required: false
scheduled: false
when: "(done.p3-marco || done.p2-celia || flag.celia_neighbours) && ((chapter == 6 && turn == 3 && !flag.celia_died) || (chapter == 7 && turn == 1 && flag.celia_died)) && !(flag.crisis_strikes && !flag.seen_crisis_strikes)"
background: community-kitchen
portraits: [marco]
---

⚙️ Marco speaks for the street she came from (labour dossier, CHANGE `personal-marco-kitchen` and `personal-marco-platform` folded in; merged plan 6.3; draft 2 D). The community kitchen in Vila Tamarin at closing time. The approved text is kept: the ledger, the coffee, the bus timetable. Three things are added. (1) The opening knows what happened between them: if Marco was arrested in the strike and never amnestied, he stays behind the counter and one question about it has to be answered (`marco_bond`); if he refused her at the six o'clock kitchen or the port deal lapsed, he is polite and short. (2) When the sanitation works are awarded and the periphery post exists, one line about the post at the bottom of the hill (combination 6+security). (3) His closing ask: the Vanguard's sheet, the workers' and landless clauses, which he has told the slopes he would put in front of her. When Celia has died this scene moves to 7.1 (the farewell takes its place at 6.3) and carries the same bus question and the same ask.
⚙️ Earlier decisions answered for: the six o'clock kitchen of 3.1 (`marco_stance`, the levers taken or refused), the strike and how it was ended (`marco_arrested`, `strike_amnesty`, `port_settlement`), the sanitation works and the post (`project.6`, `periphery_security`, `periphery_post`), Celia's Friday bread (`celia_neighbours`).
⚙️ A strike in the same turn (labour specialist, 3 December). Since the state's provision slows the strike meter, a state-led government that skipped the port table meets the port strike at the end of 6.2, and its crisis scene plays in this same turn. Marco joins the strikers, so while the strike has fired and Lara has not yet met it (`crisis_strikes` without `seen_crisis_strikes`) the kitchen is not on the map: he is at the gate. Once she has met it, the same week (`strike_followup_due > turnIndex`: the engine writes the following turn when the strike scene ends), he says where he has been, and after an arrest the lock-up is days old, not "nine days" of memory.
⚙️ Decisions: `marco_bond` = held / strained / broken (asked only after an arrest; otherwise held when he still trusts her), and `cv_price` = signed / declined / warned, the one flag for Marco's platform and for Keln's wage floor at the record review (7.1), where an unset value means nobody has answered the Vanguard yet. Signing is +1 WELF and costs her with her own party and the Capital Party. Who answers later: Ziara Keln at 7.1, the nomination (the Vanguard's invitation), the Ibicuí stop of the campaign, Marco's coat in the epilogue. The first option of the ask leaves the sheet on the counter and commits to nothing.

## opening

At the kitchen a volunteer draws a line under the last delivery in the ledger. Marco wipes his hands on his apron.

`[if: flag.marco_arrested && !flag.strike_amnesty]` `→ arrested`

Marco comes round to your side of the counter.

⚙️ The cool opening also answers a president who left the port to its operators (Claude, review round 2 T17): the operators' wage floor of 3.1 that the men never signed (`port_settlement == 'wage_floor'`) or the port authority sold (`control.port_authority == 'private'`). He is polite and short, as after a refusal.

> `[if: flag.port_settlement == 'lapsed' || flag.marco_stance == 'refused' || flag.port_settlement == 'wage_floor' || flag.control.port_authority == 'private']` **Marco Prestes:** "Madam President. We're closing in ten minutes. If you want to talk, you'll have to do it while I finish up."

> `[if: done.p3-marco && !(flag.port_settlement == 'lapsed' || flag.marco_stance == 'refused' || flag.port_settlement == 'wage_floor' || flag.control.port_authority == 'private')]` **Marco Prestes:** "You came when the queue was out in the street last time. If you want to sit down, now's your chance."

> `[if: !done.p3-marco && !(flag.port_settlement == 'lapsed' || flag.marco_stance == 'refused' || flag.port_settlement == 'wage_floor' || flag.control.port_authority == 'private')]` **Marco Prestes:** "There's still coffee in the pot. Let me find you a cup."

> `[if: flag.strike_followup_due > turnIndex]` **Marco Prestes:** "I was at gate four until this week. The volunteers kept the kitchen open. Today I told the woman who locks up she could go home before it got dark."

> `[if: flag.celia_neighbours && !flag.celia_died]` **Marco Prestes:** "I left Friday's bread with Ivone. Your mother said next time I should put my head round the door. She has a bread knife she wants me to sharpen."

> `[if: flag.celia_died]` **Marco Prestes:** "I asked your father if he wanted a loaf on Fridays. He said half would do. He asks me in for a slice when I bring it."

→ menu

## arrested | Behind the Counter

⚙️ Only after an arrest with no amnesty. Marco does not come round the counter; a volunteer pours the coffee. One question, his, and three answers. Tone: no scene is made; he has been in a cell on her signature and is still serving soup in her mother's street.

Marco stays behind the counter and checks the weight beside the last delivery. The volunteer pours you a coffee. She takes the ledger with her when she goes to check the shelves.

> `[if: !(flag.strike_followup_due > turnIndex)]` **Marco Prestes:** "I spent nine days in the Katanaí lock-up. I saw your name at the bottom of the order. I've wanted to ask you since then. Would you sign it again?"

> `[if: flag.strike_followup_due > turnIndex]` **Marco Prestes:** "I came out of the Katanaí lock-up this week. I read your name on the order while I was waiting to go. Would you sign it again?"

1. **Say nothing. Drink the coffee.** `[flag: marco_bond = strained]` `→ menu`
   ↳ He waits while you drink, then asks the volunteer how many loaves are left.
2. **"I was wrong about the charge, Marco."** `[flag: marco_bond = strained]` `[marco loyalty +1]` `[flag: path_hold += 1]` `→ menu`
   ↳ > **Marco Prestes:** "I wanted to hear you say it. If the men ask what we talked about, I'll tell them that much."
3. **"Yes. The port was shut and people were going hungry. I'd sign it again."** `[flag: marco_bond = broken]` `[marco loyalty -2]` `[flag: path_harden += 1]` `→ menu`
   ↳ > **Marco Prestes:** "I heard you."
   ↳ He takes the basket off the counter and sets it on the empty shelf behind him.

## menu

> `[if: flag.project.6 == 'awarded' && flag.periphery_security && flag.periphery_post == 'community']` **Marco Prestes:** "The night watch keeps the key to the works yard. The woman who has it on Tuesdays eats here. People ask her when they can cancel the tank emptying. She sends them to the utility with their address."

> `[if: flag.project.6 == 'operating' && flag.periphery_security && flag.periphery_post == 'community']` **Marco Prestes:** "The post at the bottom of the hill has our own people on the night shift. The first streets have their connections now. The woman on Tuesdays keeps the utility's number by her chair for the streets that are still waiting."

> `[if: flag.project.6 == 'awarded' && flag.periphery_security && flag.periphery_post != 'community']` **Marco Prestes:** "The police post has the works yard on its rounds now. My volunteers walk past with the empty pots at closing time. They carry their papers even for that."

> `[if: flag.project.6 == 'operating' && flag.periphery_security && flag.periphery_post != 'community']` **Marco Prestes:** "The crews have finished on the first streets. The police post is still there. The officer knows my volunteers by name now. They still take their papers with them when they carry the pots home."

1. **"What are people asking for now?"** `→ requests`
2. **"Is there anything I can do before you close?"** `[cost: 1 PT]` `[marco loyalty +1]` `[flag: marco_kitchen_help = true]` `→ platform`
   ↳ `[if: flag.marco_bond != 'broken']` Marco gives you a clean towel. He washes and you dry. The volunteer asks whether the two of you can hear her reading the numbers from the ledger.
   ↳ `[if: flag.marco_bond == 'broken']` Marco asks the volunteer to show you where the clean pans go. While you dry them, he finishes the count at the other end of the kitchen.
3. **"I'll let you get on with closing."** `→ platform`
   ↳ Marco takes your cup before you can look for somewhere to put it.

## requests

Marco takes a folded bus timetable from beside the ledger. On the back the volunteer has copied the time her shift ends at the port.

> **Marco Prestes:** "She missed the last bus again. The timetable's an old one. She's trying to find out when it actually leaves the stop by the gate."

1. **"Send me the route number so the district office can check it."** `[flag: marco_route_enquiry = true]` `→ platform`
   ↳ Marco copies the route number and the stop onto a clean sheet. The volunteer adds her shift hours and the kitchen telephone in case the district needs to check them.
2. **"Leave it with the kitchen for now."** `→ platform`
   ↳ He folds the timetable along the old crease and slides it back under the ledger.

## platform | The Sheet

> `[if: flag.quay_voice == 'commission' && flag.quay_rate]` **Marco Prestes:** "I got the extra pay. So did the three men you barred. We all took the money, Lara. We still want the vote."

> `[if: flag.quay_voice == 'commission' && !flag.quay_rate]` **Marco Prestes:** "Somebody asked me why we didn't bargain harder over Saturdays. I had to tell her who'd been in the room."

> `[if: flag.quay_voice == 'ballot' && flag.quay_ratified]` **Marco Prestes:** "I'm doing Saturdays now. I voted against it, as it happens. We lost at my gate by eight."

⚙️ The platform ask (labour dossier, `personal-marco-platform`, hosted here). Marco asks as a friend for something he knows is political. Shown once, and not after the bond broke. The first option leaves it open for Keln at 7.1.

`[if: !flag.marco_bond && loyalty.marco >= 2]` `[flag: marco_bond = held]` Marco walks you to the door, and stops with his hand on it.

`[if: flag.marco_bond != 'held']` Marco walks you as far as the end of the counter.

`[if: flag.cv_price || flag.marco_bond == 'broken']` `→ END`

> **Marco Prestes:** "One thing before you go. Ziara Keln's people gave me a sheet. The Vanguard wants a wage floor at the port and on the farms, and titles for the families on the occupied land. I told the people who come in here I'd put it in front of you."

1. **"Leave the sheet with me. I'll read it properly."**
   ↳ > **Marco Prestes:** "That's all I promised them. Keln will ask you herself before the conventions."
2. **"Give me your pen. I'll sign it here."** `[flag: cv_price = signed]` `[flag: marco_platform_signed = true]` `[+1 WELF]` `[cv opinion_rv +3]` `[marco loyalty +2]` `[pm opinion_rv -1]` `[cp opinion_rv -1]` `[business opinion_rv -1]`
   ↳ > **Marco Prestes:** "On the counter, then. I'll take a copy to Keln so she can put what you signed in front of the convention."
3. **"I'll keep my own programme, Marco. I won't put my name under theirs."** `[flag: cv_price = declined]`
   ↳ > **Marco Prestes:** "I'll take it back to Keln. When people ask at breakfast, I'll tell them you read it and left it unsigned."
4. **"Don't campaign against me on that sheet, Marco."** `[show if: flag.marco_bond != 'held']` `[flag: cv_price = warned]` `[marco loyalty -2]` `[flag: path_harden += 1]` `[cv opinion -1]`
   ↳ > **Marco Prestes:** "I gave them my word I'd take it round, Lara. There are still a few people I need to speak to."

→ END
