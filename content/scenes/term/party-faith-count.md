---
id: party-faith-count
title: "The Year's Count"
kind: briefing
location: sugar-bay
token: congress
required: false
when: "turn == 2 && flag.first_budget_signed"
background: community-kitchen
portraits: [therecio, baal, muul, dara]
chapter: 7
turn: 2
---

⚙️ The old church and the Tabernacle in the same room, once in the term (author, 2 December 2026, night: "if there's no interaction between the old church and the tabernacle, it feels like a lost scene ... very different depending on how the player chose to approach religion"). Functional skeleton: the prose is plain working text for ChatGPT and the author to rewrite; the rooms, the asks, the options and the flags are the design.
⚙️ Occasion. Sugar Bay, the municipal meal hall beside the cathedral, in the week of the last service run (7.2). It is an optional stop of its own on the map at Sugar Bay (pacing specialist and orchestrator, 3 December: hosted inside `term-late-services` it turned a ministry's report into a sitting of about 6,000 words; the service run keeps one line of invitation from the Health minister). The Health minister conducts. If Owin Dara left at 6.2 the acting minister speaks his lines (src/game/acting.ts), so the narration never names him: it says "the Health minister". Once a year the municipality closes its count of the dry season. Every kitchen that fed people brings its book, the totals are read aloud and everyone signs. It is the one day the parish kitchens and the Tabernacle's halls sit at one table, and this year the President is in town. Art: `community-kitchen` is a placeholder for the hall. Elom Durres speaks in one room and has no portrait yet, so he is not in `portraits:`.
⚙️ People. Archbishop Therecio: patient, worldly, losing the poor to the Tabernacle and too proud to say it first. Pastor Suren Baal: warm, glossy, counts in viewers. Pastor Kerner Muul: the leader of the Faith and Family Front's bench in the Senate (never "the Front" alone, which is the National Front; he does not sit at Henrick Daur's table), a humanist who would rather count plates than cameras and is open to the old church (GDD, Faith and Family, internal divisions). Owin Dara conducts and says what a signature would mean. The municipal secretary reads the totals.
⚙️ ONE SCENE, FOUR ROOMS. The opening is shared; then the scene goes to the first room whose condition holds. Each room has its own people at ease, its own asks and its own options.
⚙️ (b) `room-pulpit`, the president who courted the pulpit: `pulpit_tour` (6.2), or the donations clause withdrawn for Faith and Family's votes (`fff_deal == 'donations'`, 5.3), or a day of prayer or a family hour still standing (`faith_concession` = holiday / curriculum), and Baal not broken with (`!fff_baal_hostile`). Baal is the host in the Archbishop's own city and has brought cameras and Elom Durres. The Archbishop sits at the far end and nobody has brought him coffee. Baal asks for the municipal meal money to pass through his halls alone and for her signature on camera; the Archbishop asks only to stay in the book; Muul says aloud that his bench asked for less. The prose should bring out a man being politely erased in his own town, and that Lara did this without ever deciding to.
⚙️ (c) `room-parish`, the president who favoured the old church: the Holy Father received by the Republic (`holy_visit == 'state'`), the parish kitchens sent to the municipal offices (`communion_kitchens == 'offered'`) or working under the agreement of 4.2 (`communion_service_operating`). The Archbishop is the host and at ease. Baal has refused to come; Muul came alone with the halls' books in a cardboard box and was given the bottom of the table. Muul asks for the same line in the same book; the Archbishop asks her to wait a year. The prose should bring out that the weaker church is the one being ungenerous, and why.
⚙️ (a) `room-law`, the secular president: church gifts are in a public register (`church_donations_position == 'register'`, or the clause `passed` / `watered` on the floor), or she backed the clause and lost, or she told each church no (`communion_kitchens == 'state'`, `holy_visit == 'declined'`, `fff_baal_hostile`). For the first time the Archbishop and Baal sit on the same side of the table, at ease with each other and not with her. They bring one paper with two signatures. With the register law in force they ask that food and fuel given to a kitchen stay out of it; without it they ask that any kitchen in the book be paid for each meal. The prose should bring out two rivals enjoying, a little, having an opponent in common.
⚙️ (d) `room-quiet`, everyone else: the president who ignored it all, and the one who was correct with both and gave neither anything. The two churches have settled the districts between themselves and began the count before she arrived. Nobody asks her for anything. A president who answered no letter and took no visit (`!holy_visit && !communion_kitchens && !fff_negotiating_relationship && tabernacle_visit_status != 2`: the vigil's own test) hears that they stopped laying a place for the Republic, and that another campaign telephones Baal every week; the correct one hears that neither of them needed her. The vigil, if it happened earlier in the term and was left to run or cleared (`vigil_response`: a president who also cut Education meets it by chapter 6), is in Muul's count of plates. If it has not happened, nobody from her government has ever met Faith and Family (the meter's own `neglect` test) and the meter is within one neglected turn of its threshold (`crisis.faith_unrest` at 6.3 or more of 7, the value of the last turn end; content/crises.json), the room does not pretend calm (religion specialist, 3 December: a president who answered nothing can meet the vigil at the end of this same turn): there are buses along the cathedral wall, and Muul says where the Wednesday prayer is going. From the meter's second warning note (4.2) he says only that the prayer has moved outside the municipal offices. Measured on 3 December: the default government that answers no church meets the vigil at the end of 5.3 and hears of it here as a thing that happened; the middle line that answers no church stands at 5.6 here and meets it at the end of 8.1; the state line stands at 4.7 and never meets it. The prose should bring out a room that works without the state, and let the player decide whether that is a relief or a rebuke; on the eve of the vigil it should also be plain that the room knows something she does not.
⚙️ Mixed records. A president who received the Holy Father and also toured the pulpits is in (b): the Archbishop says he had thought the aircraft steps settled it. A president who taxed the gifts and also received the Holy Father is in (c): she chose a church, and Muul says the books are open by law. Order of the rooms: pulpit, parish, law, quiet.
⚙️ THE HIDDEN DOOR (`common`, "one hall"). Offered in `room-law` and `room-parish` only to a president who did three middle things in three different meetings: received the Holy Father as a pastor and not as a guest of the Republic (`holy_visit == 'pastoral'`, 3.1), asked for registers and no tax (`church_donations_position == 'register'`, 5.3), and kept a door open to Muul without taking Baal's pulpit (`muul_bridge_possible`, 6.2) or received him alone on the night of the vigil (`muul_bridge`). Then both churches' books are open, neither church was chosen, and Muul trusts her: he and the Archbishop put both names over the door of one hall, Wednesdays and Thursdays under one roof. Baal walks out (`fff_baal_hostile`), Faith and Family's bench splits behind Muul (`muul_bridge = true`: the existing act of alliance, src/game/record.ts `faithAllied`, so the pastors do not read Solano's name at 8.3 and Muul brings the endorsement at 8.2), the Communion has its answer (`communion_stood`, the epilogue's line). It is the only outcome in which the rivalry itself changes. No other route shows the option.
⚙️ The decision writes `faith_table`: `tabernacle` (the halls carry the municipal meals; signed on camera), `parish` (the parishes keep first place another year), `open` (one book for any kitchen that admits whoever comes), `law` (the rule stands for everyone), `exempt` (food and fuel left out of the register), `witness` (signed under their names, nothing given), `trucks` (the state's trucks next dry season), `common` (the hidden door). Leaving without signing writes nothing. Readers: `party-fff-endorsement` (8.2: what Muul or Durres says first), `term-campaign-mognagna` (8.2: one line from the hall), `term-epilogue` (one line each; the default line "the churches are where they were" is silent after any of them that gave something). Effects the existing readers already understand: Faith and Family's and the Communion's opinion (the Mognagna vicar at 8.2, the epilogue), `campaign.mognagna` (the count), `muul_bridge` and `fff_baal_hostile`, `communion_stood`. Compass, by what Lara tries to do: signing on Baal's camera +1 RELIG; refusing both churches the exemption -1 RELIG; granting it, or paying both churches' kitchens, +1 RELIG; the state's trucks +1 WELF; the open book, the parish's year, the witness and the common hall move nothing (they arrange the churches and give no church the state).
⚙️ Earlier decisions answered for, each by the person it touched: the cathedral lunch (3.1: `holy_visit`, `communion_kitchens`), the centre (4.2: `fff_negotiating_relationship`, `communion_service_operating`), the donations clause (5.3: `church_donations_position`, `vote.church_donations`, `fff_deal`), the vigil (`vigil_response`), Baal's studio (6.2: `pulpit_tour`, `faith_concession`, `muul_bridge_possible`, `fff_baal_hostile`), Kaval's answer on the family hour (a withdrawn hour is no longer `faith_concession == 'curriculum'`).

## opening

The municipal meal hall of Sugar Bay stands beside the cathedral. The Health minister is waiting for you at the door.

> **Owin Dara:** "Once a year the municipality closes its count of the dry season. Every kitchen that fed people brings its book. The secretary reads the totals and everyone signs."

> **Owin Dara:** "It is a dull ceremony. It is also the one day the parish kitchens and the Tabernacle's halls sit at the same table. If you sign with them, it will mean something. What it means depends on what they think you are."

The long tables have been pushed against the walls. One table stands in the middle with the municipal book open on it.

`[if: (flag.pulpit_tour || flag.fff_deal == 'donations' || flag.faith_concession == 'curriculum' || flag.faith_concession == 'holiday') && !flag.fff_baal_hostile]` `→ room-pulpit`

`[if: flag.holy_visit == 'state' || flag.communion_kitchens == 'offered' || flag.communion_service_operating]` `→ room-parish`

`[if: flag.church_donations_position == 'register' || flag.church_donations_position == 'backed' || flag.vote.church_donations == 'passed' || flag.vote.church_donations == 'watered' || flag.communion_kitchens == 'state' || flag.holy_visit == 'declined' || flag.fff_baal_hostile]` `→ room-law`

→ room-quiet

## room-pulpit | The Cameras

⚙️ Room (b). Baal hosts; the Archbishop is at the far end. Callbacks, one line each: the tour, the day of prayer, the family hour, the Holy Father received as well, the clause withdrawn.

Two cameras stand on tripods beside a lamp on a stand. Pastor Suren Baal is where the mayor would normally stand. He comes across the hall with both hands out.

> **Suren Baal:** "Madam President. I told them you would come. Elom, the President's chair."

Elom Durres carries a chair to the middle of the table and turns it toward the cameras. He has a pen ready.

Archbishop Therecio is seated at the far end with his vicar and his own book. There is coffee on the table. None of it has reached his end.

> `[if: flag.pulpit_tour]` **Elom Durres:** "The congregations you visited sent their books with me, Madam President. All eleven. They asked me to tell you so."

> `[if: flag.faith_concession == 'holiday']` **Archbishop Therecio:** "We kept the day of prayer too, Madam President. My churches were open for it. I am told the halls were fuller."

> `[if: flag.faith_concession == 'curriculum']` **Archbishop Therecio:** "My catechists ask me what the family hour will teach. I tell them to ask Pastor Baal. It is his text."

> `[if: flag.holy_visit == 'state']` **Archbishop Therecio:** "You received the Holy Father at the aircraft steps. I thought then that I knew where the Republic stood. I was hasty."

> `[if: flag.fff_deal == 'donations']` **Kerner Muul:** "The clause was withdrawn, as you promised. Our bench owes you its votes for it and has not forgotten. I have told the conference that your half was kept."

> **Municipal secretary:** "The parish kitchens served fewer plates than last year. The Tabernacle's halls served more, at more sites. The columns are on the left-hand page."

> **Suren Baal:** "Here is what I ask. From next year the municipality pays for meals in the south through one door, and the door is ours. We have more halls, they open more days, and we film every plate. The Archbishop's kitchens may draw from us."

> **Suren Baal:** "And sign the count here, beside me, with the lamp on."

> **Archbishop Therecio:** "I ask for less. My parishes were in that book before it was a municipal book. Leave them in it."

> **Kerner Muul:** "The bench asked for an open list: any kitchen that admits whoever comes. The Pastor is asking for more than the bench did. I would rather say so in front of him."

→ pulpit-decide

## pulpit-decide

1. **Walk to the far end and sit beside the Archbishop first** `[once]` `[therecio loyalty +1]` `→ pulpit-decide`
   ↳ You take the chair beside the Archbishop. One camera turns to follow. Baal goes on smiling.
   ↳ > **Archbishop Therecio:** "You need not, Madam President. But thank you. The vicar will find you a cup."
2. **"Pastor, I'll sign beside you. Your halls carry the meals."** `[flag: faith_table = tabernacle]` `[fff opinion_rv +2]` `[baal loyalty +2]` `[communion opinion_rv -2]` `[therecio loyalty -2]` `[+1 RELIG]` `[approval_rv +1 @ mognagna]` `→ close`
   ↳ The Archbishop closes his book before the secretary reaches his page. His vicar carries it out.
   ↳ > **Suren Baal:** "On Wednesday night two million people will see that signature. Elom, keep the lamp on her."
3. **"One book, open to any kitchen that feeds whoever comes. That is what I'll sign."** `[flag: faith_table = open]` `[communion opinion_rv +1]` `[muul loyalty +1]` `[baal loyalty -1]` `→ close`
   ↳ > **Suren Baal:** "An open list. That is Kerner's phrase. Very well. In two years most of the list will be ours, and the Archbishop knows it."
   ↳ > **Archbishop Therecio:** "I do know it. I would still rather be on a list than under a door."
4. **"I came to hear the count. I'll sign nothing today."** `[fff opinion -1]` `→ close`
   ↳ > **Suren Baal:** "Then the cameras have a president who watched. I can use that as well."

## room-parish | The Archbishop's Table

⚙️ Room (c). The Archbishop hosts. Baal stayed away; Muul came alone. Callbacks: the Holy Father's visit, the municipal stamp on the parish kitchens, the register law (the halls' books are open and Muul asks the same of the parishes), a cleared Esplanade.

Archbishop Therecio is pouring the coffee himself. A place has been laid for the Tabernacle at the bottom of the table. Pastor Suren Baal has not come. Pastor Kerner Muul has, alone, with the halls' books in a cardboard box.

> **Archbishop Therecio:** "Madam President. Sit by me. You know how I keep a table."

> `[if: flag.holy_visit == 'state']` **Archbishop Therecio:** "The Holy Father asks after you in his letters. He remembers the guard of honour, and the heat."

> `[if: flag.communion_kitchens == 'offered' && !flag.communion_service_operating]` **Archbishop Therecio:** "My vicar took the kitchen figures to the municipal office, as you suggested. He still takes them in every month. The collection at Mass pays for the food."

> `[if: flag.communion_service_operating]` **Archbishop Therecio:** "The stamp on my kitchens' doors is the municipality's. I did not expect to be glad of a stamp."

> **Kerner Muul:** "Pastor Baal sends his regrets. He says he will not sit at the bottom of a table in a city where his halls feed more people than the cathedral does. I came because the books have to come."

> `[if: flag.church_donations_position == 'register' || flag.vote.church_donations == 'passed' || flag.vote.church_donations == 'watered']` **Kerner Muul:** "Our gift books are open by law now. The Archbishop's vicar has read ours. I have asked to read his and am still waiting."

> `[if: flag.vigil_response == 'cleared']` **Kerner Muul:** "Some of the people in these columns were on the Esplanade the night it was cleared. They still came to eat. I mention it so you know who they are."

> **Municipal secretary:** "The parish kitchens served fewer plates than last year. The Tabernacle's halls served more, at more sites. The columns are on the left-hand page."

> **Kerner Muul:** "The municipality deals with the parishes first: the stamp, the inspection, the money when there is money. My halls feed more people and are dealt with last. I ask for the same line in the same book. I am not asking for the Archbishop's chair."

> **Archbishop Therecio:** "And I ask you to wait a year. My churches are emptier every winter. The kitchens are the one place where people still come to us first. Give the halls the same line, and that will end too."

→ parish-decide

## parish-decide

1. **"The parishes keep their place this year. Ask me again at the next count, Pastor."** `[flag: faith_table = parish]` `[flag: communion_stood = true]` `[communion opinion +2]` `[therecio loyalty +1]` `[fff opinion -2]` `[muul loyalty -1]` `→ close`
   ↳ > **Kerner Muul:** "There will be a next count. I can't promise the conference will send me to it."
2. **"The same line in the same book, Pastor. From this year."** `[flag: faith_table = open]` `[fff opinion +1]` `[muul loyalty +2]` `[communion opinion -1]` `→ close`
   ↳ > **Archbishop Therecio:** "Then the vicar will lay your place higher up, Pastor. I had hoped for the year."
3. **"Then one count. Archbishop, Pastor Muul: one hall, with both your names over the door."** `[show if: (flag.muul_bridge || flag.muul_bridge_possible) && flag.holy_visit == 'pastoral' && flag.church_donations_position == 'register']` `[flag: faith_table = common]` `[flag: muul_bridge = true]` `[flag: fff_baal_hostile = true]` `[flag: communion_stood = true]` `[communion opinion +2]` `[therecio loyalty +1]` `[muul loyalty +2]` `[baal loyalty -3]` `[approval +1 @ mognagna, tapira]` `→ common`
4. **"I'll sign the count as it stands. The rest is for another day."** `→ close`
   ↳ > **Owin Dara:** "Then they will each ask me next week which of them you meant."

## room-law | The Same Side of the Table

⚙️ Room (a). The Archbishop and Baal sit side by side for the first time. One paper, two signatures. With the register law in force they ask that food and fuel stay out of it; without it they ask that any kitchen in the book be paid for each meal. Callbacks: the clause backed and lost, "feeding people is the state's work", the visit declined, a break with Baal, a cleared Esplanade.

Archbishop Therecio and Pastor Suren Baal are seated side by side at the middle table, each with his own book. Pastor Kerner Muul stands behind them with a single sheet of paper. The Health minister looks at you once and says nothing.

> **Archbishop Therecio:** "Pastor Baal and I have shared a bench for an hour, Madam President. It has not happened before. You gave us a subject."

> **Suren Baal:** "The Archbishop and I disagree about heaven. We find that we agree about your Treasury."

> `[if: flag.church_donations_position == 'backed' && flag.vote.church_donations == 'failed']` **Suren Baal:** "You stood behind the Alliance's clause and the floor refused it. We remember who stood where."

> `[if: flag.communion_kitchens == 'state']` **Archbishop Therecio:** "You told me that feeding people was the state's work, and that I might help. I have helped. The state's kitchens are not in this book yet."

> `[if: flag.holy_visit == 'declined']` **Archbishop Therecio:** "The Holy Father did not come. I told him the Republic was busy. He has stopped asking me when."

> `[if: flag.fff_baal_hostile]` **Suren Baal:** "You and I have not been friends. I have said so on Wednesday nights. Today I am asking for something small."

> `[if: flag.vigil_response == 'cleared']` **Archbishop Therecio:** "My priest stayed with the water van until the last of them left the Esplanade. He tells me he would do it again, for the same people."

> **Municipal secretary:** "The parish kitchens served fewer plates than last year. The Tabernacle's halls served more, at more sites. The columns are on the left-hand page."

> `[if: flag.church_donations_position == 'register' || flag.vote.church_donations == 'passed' || flag.vote.church_donations == 'watered']` **Suren Baal:** "The register counts a sack of beans from a rancher the way it counts a cheque. We ask one thing, together. Food and fuel given to a kitchen stay out of it."

⚙️ Who was told no (religion specialist, 3 December). "You have told each of us no" is said only to a president who refused both: the Archbishop (the kitchens kept for the state, the visit declined, the tax on gifts backed). A president whose one act was to receive Pastor Muul alone on the night of the vigil (`muul_bridge`) made a bargain with Faith and Family's bench, and Baal says that instead. One who only broke with Baal hears a third line.

> `[if: !(flag.church_donations_position == 'register' || flag.vote.church_donations == 'passed' || flag.vote.church_donations == 'watered') && !flag.muul_bridge && (flag.communion_kitchens == 'state' || flag.holy_visit == 'declined' || flag.church_donations_position == 'backed')]` **Suren Baal:** "You have told each of us no, separately. So we ask together. Any kitchen in this book, his or mine, is paid by the municipality for each meal it serves."

> `[if: !(flag.church_donations_position == 'register' || flag.vote.church_donations == 'passed' || flag.vote.church_donations == 'watered') && flag.muul_bridge]` **Suren Baal:** "On the night of the vigil you received Pastor Muul and gave his bench your word. The Archbishop had nothing from you, and I had less. So the two of us ask together. Any kitchen in this book, his or mine, is paid by the municipality for each meal it serves."

> `[if: !(flag.church_donations_position == 'register' || flag.vote.church_donations == 'passed' || flag.vote.church_donations == 'watered') && !flag.muul_bridge && !(flag.communion_kitchens == 'state' || flag.holy_visit == 'declined' || flag.church_donations_position == 'backed')]` **Suren Baal:** "You and I have quarrelled, and the Archbishop has had nothing from you either. So we ask together. Any kitchen in this book, his or mine, is paid by the municipality for each meal it serves."

> **Kerner Muul:** "It is the first paper both churches have signed. I carried it between them myself. I will keep my copy whatever you answer."

→ law-decide

## law-decide

1. **"No. The rule is the same for a hall, a parish and a bakery."** `[flag: faith_table = law]` `[fff opinion -1]` `[communion opinion -1]` `[ca opinion +1]` `[-1 RELIG]` `→ close`
   ↳ > **Suren Baal:** "Then at least we have each other, Archbishop. I did not expect to say that."
   ↳ > **Archbishop Therecio:** "Nor I to hear it."
2. **"Food and fuel given to a kitchen stay out of the register. The Treasury will write it down."** `[show if: flag.church_donations_position == 'register' || flag.vote.church_donations == 'passed' || flag.vote.church_donations == 'watered']` `[flag: faith_table = exempt]` `[fff opinion +1]` `[communion opinion +1]` `[ca opinion -1]` `[+1 RELIG]` `→ close`
   ↳ > **Owin Dara:** "Minister Fontes will ask me what a sack of beans is worth. I'll invite him to come and carry one."
3. **"Any kitchen in this book is paid for each meal. Both churches, the same rate."** `[show if: !(flag.church_donations_position == 'register' || flag.vote.church_donations == 'passed' || flag.vote.church_donations == 'watered')]` `[cost: 4 FC]` `[flag: faith_table = open]` `[fff opinion +1]` `[communion opinion +1]` `[approval +1 @ mognagna]` `[+1 RELIG]` `→ close`
   ↳ > **Archbishop Therecio:** "Paid, and at the same rate as the Pastor. I will explain that to my vicar slowly."
4. **"Then one count. Archbishop, Pastor Muul: one hall, with both your names over the door."** `[show if: (flag.muul_bridge || flag.muul_bridge_possible) && flag.holy_visit == 'pastoral' && flag.church_donations_position == 'register']` `[flag: faith_table = common]` `[flag: muul_bridge = true]` `[flag: fff_baal_hostile = true]` `[flag: communion_stood = true]` `[communion opinion +2]` `[therecio loyalty +1]` `[muul loyalty +2]` `[baal loyalty -3]` `[approval +1 @ mognagna, tapira]` `→ common`

## room-quiet | The Count Without You

⚙️ Room (d). They began without her and ask for nothing. Two openings: the president who answered no letter and took no visit, and the one who was correct with both. The vigil, if it was left to run or cleared, is in Muul's columns; if it is about to happen, the buses are outside and Muul says so (see the note at the top). Baal's telephone is the other campaign; no name is put to what it wants.

Archbishop Therecio and Pastor Kerner Muul are already at the middle table with both books open between them. Each is checking the other's columns. Pastor Suren Baal is by the window with a telephone. They stand when you come in.

> `[if: !flag.holy_visit && !flag.communion_kitchens && !flag.fff_negotiating_relationship && flag.tabernacle_visit_status != 2]` **Archbishop Therecio:** "Madam President. Forgive us, we began. The Republic has not come to this count in four years, and we stopped laying a place for it."

> `[if: flag.holy_visit || flag.communion_kitchens || flag.fff_negotiating_relationship || flag.tabernacle_visit_status == 2]` **Archbishop Therecio:** "Madam President. Forgive us, we began. You have been correct with each of us, so neither of us thought you would need to be here."

> **Kerner Muul:** "We settled the districts between us in March. The halls take the periphery, and Wednesdays. The parishes take the old town, and Thursdays. No ministry was needed for it."

> `[if: flag.vigil_response == 'run']` **Kerner Muul:** "The Wednesday vigil is still on the Esplanade. Some of these plates were served there. The secretary let me enter them."

> `[if: flag.vigil_response == 'cleared']` **Kerner Muul:** "Some of the people in these columns were on the Esplanade the night it was cleared. They still came to eat. I mention it so you know who they are."

> `[if: !flag.crisis_faith_unrest && crisis.faith_unrest >= 4.2 && crisis.faith_unrest < 6.3 && !done.party-fff-centre && !done.party-tabernacle-visit && !done.party-fff-donations && !done.party-fff-baal && !flag.faith_concession && !flag.muul_bridge]` **Kerner Muul:** "The Wednesday prayer meets outside the municipal offices now. The halls are too small for it. Those plates are in my columns as well."

`[if: !flag.crisis_faith_unrest && crisis.faith_unrest >= 6.3 && !done.party-fff-centre && !done.party-tabernacle-visit && !done.party-fff-donations && !done.party-fff-baal && !flag.faith_concession && !flag.muul_bridge]` Through the window you can see buses drawn up along the cathedral wall. There are rolled banners tied to their roofs.

> `[if: !flag.crisis_faith_unrest && crisis.faith_unrest >= 6.3 && !done.party-fff-centre && !done.party-tabernacle-visit && !done.party-fff-donations && !done.party-fff-baal && !flag.faith_concession && !flag.muul_bridge]` **Kerner Muul:** "One thing the book does not show. The Wednesday prayer has outgrown the halls. It has met outside the municipal offices for a month, and it is larger each week. Pastor Baal has hired those buses to take it to the Federal Esplanade, under your windows. I asked the bench for patience. I have very little of it left to give them."

> `[if: !flag.holy_visit && !flag.communion_kitchens && !flag.fff_negotiating_relationship && flag.tabernacle_visit_status != 2]` **Suren Baal:** "Forgive me, Madam President. Mr Solano's office. They telephone every week now. Yours has not, and I say that without complaint."

> **Municipal secretary:** "The parish kitchens served fewer plates than last year. The Tabernacle's halls served more, at more sites. The columns are on the left-hand page."

> **Owin Dara:** "There is no request on the paper, Madam President. I asked both of them twice."

→ quiet-decide

## quiet-decide

1. **"What would you have asked for, if you had thought I'd come?"** `[once]` `→ quiet-decide`
   ↳ > **Archbishop Therecio:** "A truck, in August. We borrowed one from the Pastor."
   ↳ > **Kerner Muul:** "A clerk who answers. I wrote to three ministries about the halls' water bills and had one reply. It was a printed form."
   ↳ > **Suren Baal:** "Nothing. I would rather owe the Archbishop a truck than owe a government."
2. **Sign the count as a witness, under their names** `[flag: faith_table = witness]` `[therecio loyalty +1]` `[muul loyalty +1]` `→ close`
   ↳ The secretary rules a line under the two signatures and writes "witness" beside yours.
3. **"Next dry season the state's trucks carry for both of you. Dara will put it in writing."** `[cost: 4 FC]` `[flag: faith_table = trucks]` `[communion opinion_rv +1]` `[fff opinion_rv +1]` `[approval_rv +1 @ mognagna]` `[+1 WELF]` `→ close`
   ↳ > **Kerner Muul:** "I'll believe the truck when I can read its plate. I hope to."
4. **Leave them to finish the count** `→ close`
   ↳ They sit down again before you reach the door.

## common | One Hall

⚙️ The hidden door (see the note at the top). Muul says why he can sign: the door she kept open to him, a Holy Father who came as a pastor, and the books on both doors. The Archbishop names the hall. Baal is in the room only on the secular road (`room-law`); on the Archbishop's road he hears of it by telephone. The prose should let this be small: two tired men and a hall by a bus station.

> **Kerner Muul:** "You kept a door open to me when it would have been easier to take the Pastor's pulpit or to send a policeman. The Holy Father came as a pastor and you sat in a row like anyone. And the gift books hang on the doors now, his and mine. I can read his. He can read mine."

> **Archbishop Therecio:** "There is a hall by the bus station that my parish cannot fill on Thursdays and the Pastor's people cannot fit into on Wednesdays. I have thought about it for a year. I did not think anyone would ask."

> `[if: flag.communion_kitchens != 'offered' && !flag.communion_service_operating]` **Suren Baal:** "Kerner. You do not sign for the Tabernacle."

> `[if: flag.communion_kitchens != 'offered' && !flag.communion_service_operating]` **Kerner Muul:** "No. I sign for the halls that feed people. The conference can decide which of us that leaves out."

`[if: flag.communion_kitchens != 'offered' && !flag.communion_service_operating]` Baal picks up his book and goes out to his car. He nods to the secretary on the way.

> `[if: flag.communion_kitchens == 'offered' || flag.communion_service_operating]` **Kerner Muul:** "Pastor Baal will have heard of this before I reach my car. I'll answer for it at the conference."

The secretary writes both names on one line of the municipal book and turns it round for the two of them to sign.

→ close

## close

The secretary reads the last column, blots the page and closes the book.

> `[if: flag.faith_table == 'tabernacle']` **Owin Dara:** "The parishes will go on feeding people whether they are in the book or not. I'll keep my own count of them."

> `[if: flag.faith_table == 'open']` **Municipal secretary:** "One list, then. Any kitchen that admits whoever comes and files its month."

> `[if: flag.faith_table == 'common']` **Owin Dara:** "I have been to this count six times. I have never seen them sign the same line."

> `[if: !flag.faith_table]` **Owin Dara:** "Each of them will tell it differently tonight. Neither will say that you signed."

Outside, the queue for the evening meal has started along the cathedral wall.

→ END
