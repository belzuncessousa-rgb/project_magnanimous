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

It is the second Sunday of the month. The table in Vila Tamarin has been pulled away from the wall so that seven people can sit at it. Your security detail is eating in the yard. Someone knocks on the kitchen window and holds up an empty water jug. Your father gets up to fill it before the man can come round to the door.

> **Celia Vento:** "Sit there. Not at the head. You're not at the head of anything in this house."

> `[if: flag.celia_ill]` **Celia Vento:** "And nobody asks me how I feel until after the rice. I feel like a woman with guests."

> `[if: flag.mother_visits_promised && !(flag.celia_visits >= 2)]` **Celia Vento:** "You said once a month. I kept the afternoons free until Easter. Then I started going to Ivone's."

> `[if: flag.mother_visits_promised && flag.celia_visits >= 2]` **Celia Vento:** "You said once a month and you nearly managed it. I tell the neighbours you managed it."

> `[if: flag.brother_permit == 'asked']` **Sister:** "His permit came through in nine days. Mine took four months, before you were anything. Everyone on the street knows both numbers."

> `[if: flag.brother_permit == 'ordinary']` **Sister:** "He is still waiting for that permit, like everybody. He complains about you at the counter. I think the clerk enjoys it."

> `[if: flag.lara_course == 'hold']` **Father:** "A man at the depot asked me if it was true you turned something down that was offered to you. I said I didn't know. I said it sounded like you."

> `[if: flag.lara_course == 'harden']` **Celia Vento:** "You talk to us like a briefing now. 'I'll look into it.' I am your mother. Look into the salad."

> `[if: flag.lara_course == 'corrupt']` **Celia Vento:** "People bring me things for you. Envelopes, a ham. I send them back. I'd like to know why they think I wouldn't."

> `[if: done.p3-marco && flag.strike_force_used]` **Marco Prestes:** "I came for your mother's cooking. Two of mine are still at home with their arms in plaster from the port. I'm not going to talk about it at her table."

> `[if: done.p3-marco && !flag.strike_force_used]` **Marco Prestes:** "I came for your mother's cooking. The kitchen on our street does two hundred plates on a weekday now. I'm not asking for anything. I'm telling you the number."

> `[if: flag.tabernacle_visit_status == 2]` **Ivone:** "Pastor Ezequiel still talks about the Sunday you came. He has the photograph by the door."

→ table

## table

⚙️ Hub: two small things asked of her, each once, and the way out. Staying the evening costs her time and counts as a visit. Leaving on the telephone call is the default of a president.

1. **"Mother, what is the envelope on the dresser?"** `[once]` `→ gift`
2. **"How are the two of you managing?"** `[once]` `→ help`
3. **"Leave when Mertens calls."** `[flag: day_off = cut_short]` `→ END`
   ↳ Amanda brings the telephone in from the car with her hand over it. Celia wraps what is left of the cake without asking whether you want it.
4. **"Tell Mertens it can wait until morning."** `[cost: 1 PT]` `[flag: celia_visits += 1]` `[flag: day_off = taken]` `[celia loyalty +1]` `→ END`
   ↳ Amanda puts the telephone face down on the dresser. Your father fetches the cards.

## gift | The Envelope

⚙️ Celia's own savings, a small sum she has decided to give away, and she asks her daughter where. The Tabernacle's kitchen, where she eats on Wednesdays; the neighbourhood kitchen Marco's people run; or it is her money and Lara stays out of it. `celia_gift` = church / kitchen / none. Small warmth with the Front or with the unions; nothing more.

> **Celia Vento:** "My savings from the sewing. I don't need them and I won't leave them to the bank. It's the Tabernacle's kitchen or the one on Marco's street. Tell me which, and don't be a president about it."

1. **"It's your money. I'm not choosing."** `[flag: celia_gift = none]` `→ table`
   ↳ > **Celia Vento:** "Then I'll decide on the bus, like I decide everything."
2. **"The Tabernacle's kitchen. It's where you eat."** `[flag: celia_gift = church]` `[fff opinion +1]` `→ table`
   ↳ > **Celia Vento:** "Pastor Ezequiel will put it in the newsletter. I'll tell him not to print your name. He'll print it."
3. **"The kitchen on Marco's street."** `[flag: celia_gift = kitchen]` `[unions opinion +1]` `[marco loyalty +1]` `→ table`
   ↳ > **Celia Vento:** "The pastor will ask me why. I'll say my daughter has opinions."

## help | Her Own Money

⚙️ Lara's own account (`personal_balance`), never the Treasury's. Her sister wants to finish a bookkeeping course; her brother owes money on the van. She can pay one of them, or neither. `family_helped` = true, `family_helped_who`. The sister says the honest line about the surname either way.

> **Sister:** "I'm three terms from a bookkeeping certificate and I've stopped paying for it. He owes the dealer for the van. We're managing. That's the answer you wanted."

> **Sister:** "If I get a job with that certificate, half the street will say it was the surname. I've decided I don't care."

1. **"I can't, this year. I'm sorry."** `→ table`
   ↳ > **Sister:** "I didn't ask. But thank you for saying it at the table and not in a letter."
2. **"I'll pay for the course. From my own account."** `[show if: flag.personal_balance >= 2]` `[flag: personal_balance -= 2]` `[flag: family_helped = true]` `[flag: family_helped_who = sister]` `→ table`
   ↳ > **Sister:** "From yours. Not from anybody's office. Then yes."
3. **"I'll clear the van. From my own account."** `[show if: flag.personal_balance >= 2]` `[flag: personal_balance -= 2]` `[flag: family_helped = true]` `[flag: family_helped_who = brother]` `→ table`
   ↳ > **Father:** "He'll say he was about to pay it. Let him say it."

## market

⚙️ The face without the family (Celia has died, or there was never a thread to pick up): a Saturday at the Sugar Bay market with Amanda. A fish stall, a woman who recognises her, the detail trying to look like shoppers. The stall owner says one thing about what the government did or did not do, read from the record: the transfers (`initiative.transfers`), a project that opened (`project1_operating`), the strike (`crisis_strikes`). Then the presidency intrudes once: a photograph, or the telephone. `day_off` = taken / public / cut_short.

Amanda has left the folder in the car on purpose. The Sugar Bay market smells of fish and frying dough. Two of your detail are pretending to choose mangoes.

> **Amanda Troes:** "Telephone. Give it to me. I'll hold it face down and tell you if a war starts."

> **Stall owner:** "I know you. Don't tell me, I know you. You're thinner than on the television."

> `[if: flag.initiative.transfers]` **Stall owner:** "My sister gets the transfer again since last year. She buys fish from me with it, so in a way you pay me. I'm not complaining."

> `[if: !flag.initiative.transfers]` **Stall owner:** "My sister comes late on Saturdays. Anything I've got left she takes home for the week. Usually I keep a couple of these back for her."

> `[if: flag.project1_operating]` **Stall owner:** "They opened that big works of yours. My nephew got a job on it. He says the canteen is terrible."

> `[if: flag.crisis_strikes]` **Stall owner:** "When the port stopped, nothing came in for nine days. I sold dried fish for nine days. I haven't decided who I blame."

> **Stall owner:** "Can my daughter take a picture? She won't believe me otherwise."

1. **"Leave when Mertens calls."** `[flag: day_off = cut_short]` `→ END`
   ↳ Amanda turns the telephone over and reads the name. She hands it to you without a word, and pays for the fish you did not choose.
2. **"Of course she can."** `[flag: day_off = public]` `[approval +1 @ mognagna]` `→ END`
   ↳ The girl wipes her hand on her apron before she takes out the phone. Amanda steps aside to give her room. By evening two papers have printed the picture. The girl's mother has a copy propped against the scales.
3. **"No picture today. Sell me that one, the red one."** `[cost: 1 PT]` `[flag: day_off = taken]` `[amanda loyalty +1]` `→ END`
   ↳ You stay until the stalls close. Amanda carries the fish. Nobody telephones, or if they do, she does not say.
