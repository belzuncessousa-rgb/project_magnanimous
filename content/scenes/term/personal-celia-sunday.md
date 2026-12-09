---
id: personal-celia-sunday
title: "Second Sunday"
kind: personal
location: vila-tamarin
token: personal
required: false
when: "!flag.strike_unresolved"
background: president-office
portraits: [celia, amanda, marco, ivone]
openingCast: []
chapter: 5
turn: 3
---

⚙️ The private beat of the mid-term, with two faces (personal-arc dossier `personal-celia-sunday`; pacing dossier `personal-day-off`, folded in as the face without the family). Face one, Sunday lunch at her mother's house in Vila Tamarin: for every president whose mother is alive and who has kept any thread with the family (the visit of 3.2, the hospital at 4.2, or the promise on the telephone at 2.2). Face two, a Saturday without the folder: Amanda takes her to the Sugar Bay market for a few hours. No briefing in either. Chapter question: what will you build or sell for the long run? At home the question is smaller and the same: what she still has time for. Tone: domestic, funny, one honest line; the presidency intrudes once and she chooses.
⚙️ People. Celia, her mother: sharp, proud, tired of being managed. Her father, who says little. Her sister, who notices what the surname does. Ivone, the neighbour, in the doorway. Marco Prestes, if he has been in the kitchen before (`done.p3-marco`): he speaks for the street she came from. Amanda Troes, who writes everything down and today puts the telephone face down. Earlier decisions answered for, in their own voices: the brother's permit (`brother_permit`: asked / ordinary), the promise of a visit a month and whether it was kept (`mother_visits_promised`, `celia_visits`), the course Amanda sees (`lara_course`: hold / harden / corrupt), the Tabernacle visit (`tabernacle_visit_status`), what the strike cost Marco (`strike_force_used`).
⚙️ Flags. `celia_gift` = church / kitchen / none (her mother's own savings, and whose kitchen they go to); `family_helped` = true with `family_helped_who` = sister / brother (Lara's own money, `personal_balance`); `celia_visits` += 1 and `day_off` = taken when she stays the evening; `day_off` = cut_short when she leaves on Mertens's call; on the market face also `day_off` = public (the photograph). Not playing the scene leaves `day_off` unset: she never took one. Who answers later: Celia's health (the visits count), `term-late-family` (7.2), the last interview, the epilogue. No compass: nothing here is a decision of government.

## opening

`[if: !flag.celia_died && (done.p2-celia || done.p3-celia-ill || flag.mother_visits_promised)]` `→ lunch`

→ market

## lunch

It is the second Sunday of the month. In Vila Tamarin your father pulls the kitchen table away from the wall and brings in a chair from the yard. Your security detail has a plate of sliced bread out there. Ivone knocks on the kitchen window and holds up an empty water jug. Your father takes it from her at the door. `[room: celia ivone]`

> **Celia Vento:** "Sit there. Not at the head. You're not at the head of anything in this house."

> `[if: flag.celia_ill]` **Celia Vento:** "And nobody asks me how I feel until after the rice. I feel like a woman with guests."

> `[if: flag.celia_ride_arrangement == 'booked']` **Celia Vento:** "I kept the driver's number on the calendar. When I needed to change a time, I rang him myself. He keeps it in pencil now."

> `[if: flag.celia_ride_arrangement == 'family']` **Celia Vento:** "Your sister and your father took turns at the clinic. Your father writes the time we have to leave ten minutes early. I let him think I haven't noticed."

> `[if: flag.mother_visits_promised && !(flag.celia_visits >= 2)]` **Celia Vento:** "I used to leave a Sunday free for you. Ask me first next time. Ivone and I have started walking down to her daughter's after lunch."

> `[if: flag.mother_visits_promised && flag.celia_visits >= 2]` **Celia Vento:** "I still put your visits on the pharmacy calendar. Your father checks it before he buys the chicken."

> `[if: flag.brother_permit == 'asked']` **Sister:** "His permit came through in nine days. Mine took four months, before you were anything. Everyone on the street knows both numbers."

> `[if: flag.brother_permit == 'ordinary']` **Sister:** "He took the lease back to the municipal office himself. The clerk had him wait at the same window as everybody else. He tells that part like he expected me to be shocked."

> `[if: flag.lara_course == 'hold']` **Father:** "A man at the depot asked me if it was true you turned something down that was offered to you. I said I didn't know. I said it sounded like you."

> `[if: flag.lara_course == 'harden']` **Celia Vento:** "The other day I asked if you'd be home for lunch and you said, 'I'll look into it.' You used to just ask what we were having."

> `[if: flag.lara_course == 'corrupt']` **Celia Vento:** "People bring me things for you. Envelopes, a ham. I send them back. I'd like to know why they think I wouldn't."

`[if: done.p3-marco && (!flag.marco_arrested || flag.marco_released)]` Marco comes in from the yard with the empty bread plate. Celia gives him the knife and points him towards the loaf. `[room: marco]`

> `[if: done.p3-marco && flag.strike_force_used && flag.marco_released]` **Marco Prestes:** "One of the men they took from the gate came in for breakfast yesterday. He asked if he could pay for the woman behind him. I told him he could help me with the bread."

> `[if: done.p3-marco && flag.marco_arrested && !flag.marco_released]` **Ivone:** "I took some bread down to the kitchen. The woman who opens with Marco said she'd stay to close too. I took the last shift washing up."

> `[if: done.p3-marco && !flag.strike_force_used]` **Marco Prestes:** "Your mother asked whether the kitchen needs another pair of hands. I said she could come count the bread with me. She said six was too early to count anything."

> `[if: flag.tabernacle_visit_status == 2]` **Ivone:** "Pastor Ezequiel still talks about the Sunday you came. He has the photograph by the door."

→ table

## table

⚙️ Hub: two small things asked of her, each once, and the way out. Staying the evening costs her time and counts as a visit. Leaving on the telephone call is the default of a president.

1. **"Mother, what is the envelope on the dresser?"** `[once]` `→ gift`
2. **"How are the two of you managing?"** `[once]` `→ help`
3. **"Leave when Mertens calls."** `[flag: day_off = cut_short]` `→ END`
   ↳ Amanda brings the telephone in from the car with her hand over it. While you take the call, Celia wraps a piece of cake and sets it beside your coat.
4. **"Tell Mertens it can wait until morning."** `[cost: 1 PT]` `[flag: celia_visits += 1]` `[flag: day_off = taken]` `[celia loyalty +1]` `→ END`
   ↳ Amanda puts the telephone face down on the dresser. Your father fetches the cards. Celia makes him wait while she clears her end of the table so she can spread out her hand.

## gift | The Envelope

⚙️ Celia's own savings, a small sum she has decided to give away, and she asks her daughter where. The Tabernacle's kitchen, where she eats on Wednesdays; the neighbourhood kitchen Marco's people run; or it is her money and Lara stays out of it. `celia_gift` = church / kitchen / none. Small warmth with the Front or with the unions; nothing more.

Your mother takes the envelope down. The flap is still open and there are banknotes inside.

> **Celia Vento:** "That's what I put aside from the sewing. I kept enough for myself. I want the rest to buy something for a kitchen. Either the Tabernacle, where I eat on Wednesdays, or the one on Marco's street. What do you think?"

1. **"It's your money. I'm not choosing."** `[flag: celia_gift = none]` `→ table`
   ↳ > **Celia Vento:** "Then I'll decide on the bus, like I decide everything."
   ↳ She returns the envelope to the dresser, still open.
2. **"The Tabernacle's kitchen. It's where you eat."** `[flag: celia_gift = church]` `[fff opinion +1]` `→ table`
   ↳ > **Celia Vento:** "I'll give it to the woman who cooks on Wednesdays. She knows what needs replacing. I'll ask her to keep my name out of the newsletter."
3. **"The kitchen on Marco's street."** `[flag: celia_gift = kitchen]` `[unions opinion +1]` `[marco loyalty +1]` `→ table`
   ↳ > **Celia Vento:** "I'll take it down myself. I want to see which pot they keep mending."

## help | Her Own Money

⚙️ Lara's own account (`personal_balance`), never the Treasury's. Her sister wants to finish a bookkeeping course; her brother owes money on the van. She can pay one of them, or neither. `family_helped` = true, `family_helped_who`. The sister says the honest line about the surname either way.

> **Sister:** "Well, he's still paying off the van. I've had to stop paying for my bookkeeping course, and I only had three terms left. So yes, we're managing, if that's what you mean."

> **Sister:** "If I get a job with that certificate, half the street will say it was the surname. I've decided I don't care."

1. **"I can't, this year. I'm sorry."** `→ table`
   ↳ > **Sister:** "I was talking about how we're managing. Did you want to see what they make us do on the first exam? I'll get my book."
2. **"I'll pay for the course. From my own account."** `[show if: flag.personal_balance >= 2]` `[flag: personal_balance -= 2]` `[flag: family_helped = true]` `[flag: family_helped_who = sister]` `→ table`
   ↳ > **Sister:** "From yours? Then yes. I'll bring you the invoice. I want the receipt in my name."
3. **"I'll clear the van. From my own account."** `[show if: flag.personal_balance >= 2]` `[flag: personal_balance -= 2]` `[flag: family_helped = true]` `[flag: family_helped_who = brother]` `→ table`
   ↳ > **Father:** "Get the figure from him before you send it. He'll say he was about to pay it. Let him say it."

## market

⚙️ The face without the family (Celia has died, or there was never a thread to pick up): a Saturday at the Sugar Bay market with Amanda. A fish stall, a woman who recognises her, the detail trying to look like shoppers. The stall owner says one thing about what the government did or did not do, read from the record: the transfers (`initiative.transfers`), a project that opened (`project1_operating`), the strike (`crisis_strikes`). Then the presidency intrudes once: a photograph, or the telephone. `day_off` = taken / public / cut_short.

Amanda puts the folder on the seat and shuts the car door. At the Sugar Bay market she stops beside a stall where the owner is shovelling ice around a row of red fish. Two of your detail are examining the same mango. `[room: reset amanda]`

> **Amanda Troes:** "Give me the telephone. If Mertens rings, I'll tell you."

> **Stall owner:** "I know you. Don't tell me, I know you. You're thinner than on the television."

> `[if: flag.initiative.transfers]` **Stall owner:** "My sister got a place when they widened the transfers. She comes on the Saturday after the payment and buys a whole fish. She asks me for a receipt even if it's just her and me."

> `[if: !flag.initiative.transfers]` **Stall owner:** "My sister asked at the office whether they'd opened the transfer list to any more families. She's still waiting to get on. I keep a fish back for her on Saturdays."

> `[if: flag.project1_operating == 3 || flag.project2_operating == 3]` **Stall owner:** "My ice man has family out in the interior. He went up when they opened the new water service. His aunt showed him the tap where she can fill up now."

> `[if: flag.seen_crisis_strikes]` **Stall owner:** "My ice man has a brother on the docks in Katanaí. When the crews stayed outside the gate, he came down here and helped him on the morning round. I never saw ice arrive so early."

> **Stall owner:** "Can my daughter take a picture? She won't believe me otherwise."

1. **"Leave when Mertens calls."** `[flag: day_off = cut_short]` `→ END`
   ↳ Amanda turns the telephone over and shows you Mertens's name. The stall owner lifts the fish off the scales while you step away to answer.
2. **"Of course she can."** `[flag: day_off = public]` `[approval +1 @ mognagna]` `→ END`
   ↳ The girl wipes her hand on her apron before she takes out the phone. Amanda steps aside to give her room. Before you leave the stall, the girl has sent the picture to her aunts. One of them calls and asks to speak to her mother.
3. **"No picture today. Sell me that one, the red one."** `[cost: 1 PT]` `[flag: day_off = taken]` `[amanda loyalty +1]` `→ END`
   ↳ The girl puts her phone away and leans over the scales to see what the fish weighs. Amanda waits for you to get your change, then takes the parcel so you can carry the ice.
