---
id: term-delivery-late
title: "The Copy for the Next Team"
kind: briefing
location: capital
required: true
scheduled: true
background: president-office
portraits: [marne, livia, celebrity_communications]
openingCast: [marne]
chapter: 7
turn: 3
---

⚙️ Tobias Marne's handover of the works, now on every route (great-projects and pacing dossiers; draft 2 D "7.2–7.3": always required, with a face for a government that built nothing). Marne wanted to build; this is the page where he says what stands, what is half done and what never left the appraisal. One line per project by its state, then one choice about what the next office is handed. Tone: a careful man closing a ledger; in the "nothing was built" face, regret without accusation. The chapter's question, what can you stand on: here it is literal.
⚙️ Earlier decisions answered for: both selections (`great_project` at 1.3, `great_project2` at 5.3), the awards and their holds (`project1_awarded`, `project1_held`, `project2_awarded`, `project2_held`), what opened (`project1_operating`, `project2_operating`), the Zharani equipment loan, and the reserve left or not at 7.1 (`legacy.reserve`, `term-treasury-late`). Later: `project_handover` = finance / operations / appraisal / unbuilt becomes `legacy.handover` (engine) and is one epilogue line; the last address and the campaign stops read what is operating.

## opening

`[if: !flag.delta_load || flag.tekoku_external_jurisdiction]` `→ works`

Marne takes a call from Atiaiaba. The pilot on the line has just brought in the morning boat.

> `[if: flag.delta_restricted]` **Pilot:** "We left a third of the cargo at the upriver wharf. Your office wants a date for the balance. Can I book a second crew?"

> `[if: !flag.delta_restricted]` **Pilot:** "We're still making the run in one trip. I've got a spare crew until Friday if you want to take a little less on each boat."

> **Tobias Marne:** "The water board wants the same money for temporary filters. We can help the port or we can help the towns."

> `[if: flag.water_register == 'public']` **Lara Vento:** "I saw the stations' readings. This started upriver."

> `[if: flag.bank_repair == 'mine' || flag.bank_repair == 'restore' || flag.bank_repair == 'city']` **Tobias Marne:** "We've sent the orders upriver. It'll take time for the channel to clear."

1. **"Keep the normal schedule. Give the board the next readings."** `[flag: delta_response = watch]` `→ works`
2. **"Hire the second crew. Carry smaller loads until the channel clears."** `[cost: 5 FC]` `[flag: delta_response = lighter]` `→ works`
   ↳ > **Pilot:** "I'll post the extra sailings. The merchants will have to pay for handling twice."
3. **"Pay for the filters at the town intakes."** `[cost: 6 FC]` `[flag: delta_response = filters]` `→ works`
   ↳ > **Tobias Marne:** "That'll save families buying water by the can. The pilots will keep their own loading limits."

## works

Marne clears a space on your desk for two thick folders. In the one marked for handover, each work order has a notice tucked behind it where the local office has confirmed that work is complete.

> `[if: flag.project1_awarded == 1 && flag.project1_operating && flag.taua_award_scope == 'road']` **Tobias Marne:** "At Tauá you can take the survey road right down to the landing now. The local office has signed for both. The yard's still at the proposal stage."

> `[if: flag.project1_awarded == 1 && flag.project1_operating && flag.taua_award_scope != 'road']` **Tobias Marne:** "You can drive into the Tauá yard now. See this line on the drawing? If a contractor wants to work on the far side of it, he'll need a fresh clearance."

> `[if: flag.project1_awarded == 4 && flag.project1_operating]` **Tobias Marne:** "The first railway junction is taking freight. I've attached the operator's loading terms and the schedule for the parts of the line still awaiting service."

> `[if: flag.project1_awarded == 6 && flag.project1_operating && flag.sanitation_first_service == 'upper_lane']` **Tobias Marne:** "The upper lane's first sewer connections are in use. The utility has signed for those addresses. The other streets will need a separate order."

> `[if: flag.project1_awarded == 6 && flag.project1_operating && flag.sanitation_first_service != 'upper_lane']` **Tobias Marne:** "The utility is serving the addresses in the first lower-blocks order. The remaining connection requests are listed on the next page."

> `[if: flag.project1_operating && !(flag.project1_awarded == 1 || flag.project1_awarded == 4 || flag.project1_awarded == 6)]` **Tobias Marne:** "The local office has opened the first section. Here's the notice they signed."

> `[if: flag.project1_awarded && !flag.project1_operating]` **Tobias Marne:** "The first project has a signed order and a work schedule. The handover lists the work still due before the local office can issue an opening notice."

> `[if: flag.project1_awarded && flag.project1_schedule_revised]` **Tobias Marne:** "I've kept the revised first-project schedule with the original order, so the next office can see which dates were changed."

> `[if: flag.project1_held && !flag.project1_awarded]` **Tobias Marne:** "The first order stayed unsigned. The appraisal is here, with the work still to do before it can come back for a decision."

> `[if: flag.project2_operating]` **Tobias Marne:** "The first part of the second project is open now. Here's the notice from the people running it."

> `[if: flag.project2_awarded && !flag.project2_operating]` **Tobias Marne:** "The second project has a signed order and an operator on the paperwork. The opening date stays blank until the first phase clears inspection."

⚙️ Two lines added in the revision pass (Claude, review round 2 B46 and the extra order of each round): the weeks lost when the second works were stopped at 6.3 (`project_delayed_r2`), and a work order signed beside a round's own (`project3_awarded`, `project4_awarded`).

> `[if: flag.project_delayed_r2 && flag.project2_awarded]` **Tobias Marne:** "The crew lost weeks to the stop you ordered. The foreman put both dates here so the next office can see where the time went."

> `[if: flag.works_second_response == 'mine_hold']` **Tobias Marne:** "The foreman kept the weight slips from the days the lorries stood in the yard. There's a buyer's letter here for each day they missed."

> `[if: flag.works_second_response == 'mine_escort']` **Tobias Marne:** "The drivers signed for the escort on every run. The last sheet has a question in the margin. Who pays for the next month?"

> `[if: flag.works_second_response == 'mine_toll']` **Tobias Marne:** "The operator has added a local handling charge to every load out of the yard. I asked for a receipt. All I got was the weight of the ore."

> `[if: flag.works_second_response == 'hub_wait']` **Tobias Marne:** "The laboratory still has the timetable for the weeks they shared the old equipment. The first class had the benches from six in the morning."

> `[if: flag.works_second_response == 'hub_approved']` **Tobias Marne:** "The serial numbers on the machines match the approved supplier's list. Customs sent us the release with the extra charge on it."

> `[if: flag.works_second_response == 'hub_broker']` **Tobias Marne:** "The equipment came through Tarev. The university can give you the number on each machine. It still can't give you a customs receipt."

> `[if: flag.works_second_response == 'water_hearing']` **Tobias Marne:** "The engineer took both sets of photographs to court. The dates on the backs are the days the crew had to put the stakes back."

> `[if: flag.works_second_response == 'water_detour']` **Tobias Marne:** "Four extra kilometres of trench. The town engineer walked the whole detour with the contractor before she'd sign for the distance."

> `[if: flag.works_second_response == 'water_estate']` **Tobias Marne:** "The estate's tanks come first on the drawing now. The town wants a meter on the pipe before it turns towards the cattle."

> `[if: flag.works_second_response == 'rail_close']` **Tobias Marne:** "The growers sent us their haulage bills for the month they had to use the road. The freight office has put them in with the crossing report."

> `[if: flag.works_second_response == 'rail_guards']` **Tobias Marne:** "The family signed for the payment. The stationmaster has attached the guard rota. One of the new men is the driver's brother."

> `[if: flag.works_second_response == 'rail_operator']` **Tobias Marne:** "The operator's lawyers sent back the page where we gave them responsibility for the crossing. They've underlined a different sentence."

> `[if: flag.works_second_response == 'river_wait']` **Tobias Marne:** "Santa Fé is still in pencil on the route map. The school there wants its stop back on the printed timetable."

> `[if: flag.works_second_response == 'river_escort']` **Tobias Marne:** "The dredger's log has the patrol hours in the margin. The contractor wants to know whether the next crew can count on them."

> `[if: flag.works_second_response == 'river_toll']` **Tobias Marne:** "The contractor says the landing charge came out of his margin. His estimate for next year has a line for it now."

> `[if: flag.works_second_response == 'pipes_lock']` **Tobias Marne:** "The crew moved down the hill when the yard was locked. The women from the upper lanes have brought the first list back. They kept their numbers."

> `[if: flag.works_second_response == 'pipes_police']` **Tobias Marne:** "The post has a book for every lorry that takes pipe up the hill. The residents have asked why the officers also write down who walks home past it."

> `[if: flag.works_second_response == 'pipes_residents']` **Tobias Marne:** "The committee sent in its night rota with the pay sheet. Two of the signatures are thumbprints. The foreman has countersigned them both."

> `[if: (flag.project3_awarded && flag.project3_operating) || (flag.project4_awarded && flag.project4_operating)]` **Tobias Marne:** "I've clipped the opening notice for the extra work to its own order. The Treasury covered the whole price."

> `[if: (flag.project3_awarded && !flag.project3_operating) || (flag.project4_awarded && !flag.project4_operating)]` **Tobias Marne:** "The extra order is paid for and half built. The site office still owes us an opening date."

> `[if: flag.project4_awarded == 1 && flag.taua_extra_scope == 'cleared_yard']` **Tobias Marne:** "The extra order at Tauá ends at the cleared yard. I put the survey map on top so the next team knows exactly where to stop."

> `[if: flag.great_project2 && !flag.project2_awarded]` **Tobias Marne:** "The appraisal is here. It still needs an award decision before the site can order any work."

> `[if: flag.taua_second_scope == 'hearing']` **Tobias Marne:** "The order stayed unsigned. The title office has the third landing's request for a hearing."

> `[if: flag.taua_second_scope == 'unreviewed']` **Tobias Marne:** "The yard had clearance. By the time we reached the deadline we still hadn't heard from the palace how much of it to include, so I couldn't tell the crew to start."

> `[if: flag.rail_equipment_loan_drawn]` **Tobias Marne:** "The bank has paid for the loading equipment. Treasury's debt schedule carries the loan."

⚙️ The "nothing was built" face: no project was ever awarded in either round. Marne does not blame her. He lists what the appraisals said the country needed, and leaves the list.

> `[if: !flag.project1_awarded && !flag.project2_awarded]` **Tobias Marne:** "I have no works to hand over, Madam President. I have six appraisals and four years of reasons for not acting on them."

> `[if: !flag.project1_awarded && !flag.project2_awarded]` **Tobias Marne:** "The next minister will open the same folder I opened. I would like to leave a note in it saying which reason I would not accept again."

> `[if: flag.legacy.reserve && (flag.project1_awarded || flag.project2_awarded)]` **Tobias Marne:** "Fontes left a reserve on the first page. If it covers the payments due before handover, the next Treasury does not inherit the bill. I've put the amount owed beside the balance."

1. **"Attach the outstanding payments."** `[show if: flag.project2_awarded || (flag.project1_awarded && !flag.project1_operating)]` `[flag: project_handover = finance]`
   ↳ Marne clips in the unpaid invoices and the schedule of instalments still due.
2. **"Attach the next service decision."** `[show if: flag.project2_awarded || flag.project1_operating]` `[flag: project_handover = operations]`
   ↳ Marne puts the operator's outstanding instructions at the front of the file, together with the name of the office that can issue them.
3. **"Send the appraisal for the next investment review."** `[show if: !flag.project2_awarded && (flag.great_project2 || flag.great_project)]` `[flag: project_handover = appraisal]`
   ↳ Marne puts the appraisal in the next review's folder with the papers still needed for a decision.
4. **"Write the note. File the list of what was not built, and why."** `[show if: !flag.project1_awarded && !flag.project2_awarded]` `[flag: project_handover = unbuilt]`
   ↳ > **Tobias Marne:** "Thank you. I will keep it to one page."

`[if: flag.grain_buyer && flag.grain_buyer != 'home']` `→ grain`

`[if: flag.grain_buyer == 'home']` Marne has a sample invoice from a bakery in Katanaí. Next to the price for flour through December, the owner has pencilled in the number of loaves he can quote the schools.

> `[if: flag.grain_plan && flag.farm_result == 'local']` **Tobias Marne:** "Tapira filled the local trucks. We had inquiries from abroad but nobody could guarantee a full consignment."

> `[if: flag.grain_plan && flag.delegated.gov-orders]` **Tobias Marne:** "The exchange closed without a federal order. The association put the extra wheat on sale at home. The foreign buyers have booked elsewhere."

→ corridor

## grain | The Second Contract

Marne puts a thin blue slip on top of the folders. The customs clerk has stamped it twice.

> **Tobias Marne:** "I asked for two copies. Apparently I ought to have been more specific."

> `[if: flag.grain_shipped >= 3000000]` **Tobias Marne:** "Three million tonnes out of Katanaí. The buyer has paid in full."

> `[if: flag.grain_shipped > 0 && flag.grain_shipped < 3000000]` **Tobias Marne:** "They paid for what we loaded. We owe them the balance of the first three million tonnes before another buyer gets a bag."

> `[if: flag.grain_shipped == 0]` **Tobias Marne:** "We haven't sold a tonne abroad yet. The first buyer still has a call on three million tonnes."

> `[if: flag.grain_hold == 'port']` **Tobias Marne:** "The harbourmaster put us on the waiting list. The other copy is probably somewhere in that office."

> `[if: flag.grain_hold == 'road']` **Tobias Marne:** "The lorries are doing two trips a day. The yard can take more if we can get a train."

> `[if: flag.grain_hold == 'arrears']` **Tobias Marne:** "The public depots are working a short week. Treasury hasn't covered the whole payroll."

> `[if: flag.grain_hold == 'channel']` **Tobias Marne:** "The pilots had the last wagons sent back. If the loading limit stays, I'll need more sailings."

> `[if: flag.grain_hold == 'buyer']` **Tobias Marne:** "The first offer's been suspended. We'll have to find another customer."

> **Lara Vento:** "What would you do with the rest?"

> **Tobias Marne:** "If a second mill wants in, it has to beat the price on that slip. How much by depends on how well we're getting on with them. The first buyer's offer includes a guaranteed payment to the farms."

> `[if: flag.grain_plan == 'estates']` **Tobias Marne:** "The estates would renew on the same terms. The crews want a reserve. The mills pay by the week, even when there's no ship in."

> `[if: flag.grain_plan == 'cooperative']` **Tobias Marne:** "I'd try a second buyer. The members borrowed against the crop. I wouldn't like to have one customer setting their price next season."

> `[if: flag.grain_plan == 'public']` **Tobias Marne:** "The depots quoted the same rate to every district. A repeat order would let us keep to it. A second customer would give us somewhere to go if the first one walks away."

1. **"Leave the rest with the first buyer at the guaranteed price."** `[show if: flag.grain_hold != 'buyer']` `[flag: grain_renewed = true]` `→ corridor`
   ↳ > **Tobias Marne:** "I'll get the price on the books before the exchange closes."
2. **"Offer the next lot to Arenza."** `[show if: flag.grain_bid.arenza && flag.grain_buyer != 'arenza']` `[flag: grain_followup = arenza]` `→ corridor`
   ↳ > **Tobias Marne:** "Their inspectors are still here. I can get them to the yard today."
3. **"Send the next lot to the Federation."** `[show if: flag.grain_bid.federation && flag.grain_buyer != 'federation']` `[flag: grain_followup = federation]` `→ corridor`
   ↳ > **Tobias Marne:** "I'll have the exchange send over the other half of that sample."
4. **"Give the Zharani mills the next lot."** `[show if: flag.grain_bid.zharan && flag.grain_buyer != 'zharan']` `[flag: grain_followup = zharan]` `→ corridor`
   ↳ > **Tobias Marne:** "They've asked for a bag from each district. I'll tell the yard."
5. **"Honour the first lot. Keep the balance for the bakeries."** `[flag: grain_followup = home]` `→ corridor`
   ↳ > **Tobias Marne:** "I'll keep the remaining bins off the exchange until the millers have seen them."

## corridor

`[if: !flag.met.celebrity_communications]` `→ END`

→ record

## record | The Last Eight Seconds

Marne has barely got the door shut when you hear Nara Luzia singing in the corridor. The door opens again. It's Livia, with the volume turned all the way up on her telephone. `[room: livia]`

> **Livia Harvan:** "The party wants to use this for the campaign. Listen to what happens at the end."

The record fades out. An announcer thanks Nara Luzia for her support.

> **Lara Vento:** "Have we got her support?"

> **Livia Harvan:** "We have a very nice letter from her agent saying we can play the record."

> `[if: flag.nara_meeting == 'duet']` **Livia Harvan:** "And if you think this one's bad, the other version has you singing."

> `[if: flag.nara_meeting == 'photo']` **Livia Harvan:** "They've found the photograph from the festival. I got a copy for you."

> **Lara Vento:** "Does the agent know there's an announcer on it?"

> **Livia Harvan:** "He does now. The breakfast show has a copy. They want to know which version we're sending them."

1. **"Take her name off the announcement. Play the record."** `[flag: nara_spot = music]` `→ END`
   ↳ > **Livia Harvan:** "I'll send the last eight seconds back to the party. They can thank each other."
2. **"Let me ask her. Would she actually come out for me?"** `→ request`
3. **"Drop the whole thing. They can have their brass band back."** `[flag: nara_spot = dropped]` `→ END`
   ↳ > **Livia Harvan:** "I'll ring the bandmaster before he books another wedding."

## request

Nara answers from a dressing room. Somebody is rattling a handful of coat hangers against the receiver.

> **Nara Luzia:** "Sorry. I'm trying to get out of a dress. Was it you who wanted to thank me for voting for you?"

> **Lara Vento:** "For supporting me. They got a little ahead of themselves."

> **Nara Luzia:** "So did my mother. She's been stopping people in the supermarket."

> **Lara Vento:** "Would you do one appearance? Whatever you like, you pick the song."

> **Nara Luzia:** "Dora and I are on the breakfast show on Thursday. She's bringing the first cake out of that new mixer. Come and have a slice. If they ask me who I'm voting for, I'll tell them."

1. **"I'll come. I can live with a little suspense."** `[flag: nara_spot = breakfast]` `[approval +1 @ mognagna]` `→ END`
   ↳ On Thursday you get as far as the second forkful before the presenter asks. Nara says your name. For the rest of the morning every station in the country has a clip of you trying to swallow.
2. **"I'd rather leave you out of the campaign for now."** `[flag: nara_spot = dropped]` `→ END`
   ↳ > **Nara Luzia:** "Good. I get your slice."
