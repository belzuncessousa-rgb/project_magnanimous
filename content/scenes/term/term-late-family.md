---
id: term-late-family
title: "Saturday Lunch"
kind: personal
location: vila-tamarin
required: false
scheduled: true
when: "done.p1-tamarin || done.p2-celia || flag.celia_ill || flag.celia_call_status || flag.mother_visits_promised || done.personal-family-call || flag.celia_died"
background: tamarin-kitchen
portraits: [celia]
chapter: 7
turn: 2
---

## opening

⚙️ Saturday lunch at Vila Tamarin, the last family table of the term (personal-arc dossier; draft 2 D "7.2–7.3"). Added in the skeleton pass: the version without Celia (`celia_died`, written by the engine from her health roll: the father hosts, see `without-her`), the absence line (a president who never came between the inauguration and today hears it from her sister, once, without a scene being made of it), one parish line (the Communion's kitchens or Celia's gift), and one line each for the day off and the brother's permit. The approved prose below is unchanged. Earlier decisions answered for: `celia_visits` (the visits kept or not), `mother_visits_promised` (2.2), `communion_kitchens` (3.1), `celia_gift` and `family_helped` (5.3), `day_off` (5.3), `brother_permit` (2.2). Later: `late_family_visit`, `sister_application` and `celia_clinic_commitment` are read in the epilogue.

`[if: flag.celia_died]` `→ without-her`

Your father is standing in the doorway asking the driver whether he'd like a plate. Your brother leans past him to set down a basket of bread. Celia sends him back to the counter for a knife.

Your sister takes the extra plate off the pile and sets it beside her own.

> **Sister:** "Before everyone asks you about the government, can you pass me the bread?"

1. **"How has everyone been?"** `[flag: late_family_visit = true]` `→ plates`
   ↳ “I had that interview,” your sister says. “They stood there watching me add up a column of figures. Two of them. Then they told me I’d got it wrong.” She leans across the table. “I made them do it again.”
2. **"I can stay a little longer today."** `[cost: 1 PT]` `[flag: late_family_visit = true]` `[celia loyalty +1]` `→ plates`
   ↳ Your father goes to put more water on. "Good. I made enough for somebody to come back for a second plate."
3. **"I have to be back at the palace after lunch."** `[flag: late_family_visit = true]` `→ plates`
   ↳ Your sister looks at the clock and sits down. "Then we'd better start."

## plates

> `[if: !flag.celia_visits && !done.personal-celia-sunday && !done.p3-celia-ill]` **Sister:** "Is this the first time you have sat at this table without somebody waiting to take you back? Dad's offering the driver lunch. He wants to keep you ten minutes longer."

> `[if: flag.mother_visits_promised && !flag.celia_visits && !done.personal-celia-sunday]` **Celia Vento:** "Do you remember telling me you’d ring one Sunday a month? I used to write it on the calendar. I gave up about the end of that first summer."

> `[if: flag.celia_call_status == 2]` **Celia Vento:** "After you rang, your father wrote ‘Lara’ on the calendar for the following Sunday. I told him to rub it out. He'd have sat by that phone all afternoon, love."

> `[if: !flag.celia_call_status && flag.celia_ward_call_status == 2]` **Celia Vento:** "I was glad you rang the ward that day. Your father had gone home for a shirt. He came back with two clean shirts and nothing for me to read."

> `[if: flag.celia_call_status == 1 || flag.celia_call_status == 3 || (!flag.celia_call_status && flag.celia_ward_call_status == 3)]` **Celia Vento:** "I kept the afternoon free after you said you'd ring. I wanted to hear your voice."

`[if: !flag.celia_call_status && !flag.celia_ward_call_status]` Celia asks whether anyone has brought back her baking dish. Your brother says he washed it and forgot to put it in the car. She tells him to leave it by his keys when he gets home.

1. **"I'm sorry I missed you. Tell me what you wanted to say."** `[show if: flag.celia_call_status == 1 || flag.celia_call_status == 3 || (!flag.celia_call_status && flag.celia_ward_call_status == 3)]` `[celia loyalty +1]` `→ follow-up`
   ↳ > **Celia Vento:** "I wanted to ask when you last took a day off. Your father said I could wait till I saw you. Well, here you are."
2. **"Can we leave the call for another day?"** `[show if: flag.celia_call_status == 1 || flag.celia_call_status == 3 || (!flag.celia_call_status && flag.celia_ward_call_status == 3)]` `→ follow-up`
   ↳ Celia nods and carries the empty bread basket to the counter.
3. **"Help me with the plates, Mum."** `[show if: flag.celia_call_status != 1 && flag.celia_call_status != 3 && (flag.celia_call_status || flag.celia_ward_call_status != 3)]` `→ follow-up`
   ↳ Celia hands you the stack and takes the bread through to the kitchen.

## follow-up

`[if: flag.celia_move_offer_status == 2]` `→ residence`

→ after-lunch

## residence

Celia asks your father to check the dates on the back of her clinic card.

> **Celia Vento:** "We talked about staying at the residence. We could come for a couple of weeks if there was a room for both of us and the clinic could keep my appointments."

> **Father:** "We should know the dates before we pack anything."

1. **"Let’s check those dates now."** `→ residence-dates`
2. **"Keep the offer open while you check with the clinic."** `→ after-lunch`
   ↳ Celia takes back the card. "We'll decide when we know the dates."
3. **"Maybe it’s easier if you stay here, then."** `[flag: celia_move_offer_status = 4]` `→ after-lunch`
   ↳ Your father gives the card back to Celia. "That's all right. We can do those mornings from here."

## residence-dates

Celia shows you the dates the clinic wrote on the card. The appointments are still at her usual clinic. The residence steward confirms a guest room for two weeks from Monday. Your father says he can drive them to the clinic and cover the trips himself.

> **Celia Vento:** "These dates work for me if you'll be there the afternoon we arrive."

> **Father:** "I'll come too. I'll bring the things we need for both weeks."

1. **"Book the room for both of you. I'll be there on Monday."** `[cost: 1 PT]` `[flag: celia_move_offer_status = 3]` `→ after-lunch`
   ↳ You ring the steward from the kitchen and book the room. Celia asks your father to write Monday on the calendar. She'll bring the card when they come.
2. **"Keep the invitation open. Leave the room free for now."** `→ after-lunch`
   ↳ The steward releases the room while Celia and your father keep their clinic arrangements from home.

## after-lunch

> `[if: flag.communion_kitchens == 'offered']` **Celia Vento:** "The parish took its papers in to the municipal office. The priest keeps the receipt with the municipal stamp by the kitchen door. I've seen it every time I've been in."

> `[if: flag.celia_gift == 'church']` **Celia Vento:** "I gave my sewing money to the woman who cooks on Wednesdays. She made the pastor wash up while she counted it with me."

> `[if: flag.celia_gift == 'kitchen']` **Celia Vento:** "Marco's kitchen bought the big pot with what I gave them. I went down to see it. The old one is the size of the lid on this one."

> `[if: flag.day_off == 'public']` **Celia Vento:** "I cut that picture out of the Voice. Your father recognised the fish stall before he recognised you."

> `[if: flag.brother_permit == 'asked']` **Brother:** "The permit came through, the one you asked about. The clerk said my name twice before he stamped it."

> `[if: flag.family_helped_who == 'brother']` **Brother:** "I've got the dealer's receipt for the van. I'll give it to you before you go. Dad says I ought to keep the copy."

> `[if: flag.family_helped_who == 'sister']` **Sister:** "I've got the receipt for the course in my bag. Next term they let me do the books for one of the stalls as practice."

> `[if: flag.celia_public_ward || flag.celia_private_care_intent]` **Celia Vento:** "I still have the number from the ward. If there's anything I want to ask them, I can ring myself."

> `[if: flag.celia_priority_decision == 1]` **Celia Vento:** "They told me someone else had to wait a week. Next time I'd like you to call me before you call the appointments office."

> `[if: flag.celia_priority_decision == 2 || flag.celia_priority_decision == 3]` **Celia Vento:** "I went on the day they first gave me. I checked they had my number when I handed the card in. If it changes again, I'll take the call."

> `[if: flag.celia_preference_requested && !flag.celia_specialist_priority_status]` **Celia Vento:** "The clinic kept my original date. They sent me the confirmation at home."

> `[if: flag.celia_neighbours]` **Celia Vento:** "Ivone had the loaf waiting when your father got back. Marco offered to keep bringing one on Fridays. I told him I'd call him when we need it."

> `[if: flag.celia_ride_arrangement == 'booked']` **Celia Vento:** "The driver took me on the dates we booked. The clinic rang me about changing one. I rang him before your father had time to move anything on the calendar."

> `[if: flag.celia_ride_arrangement == 'family']` **Celia Vento:** "Your sister took me on her days off. Your father put the other trips on his calendar. On the last one I asked him to leave a little later, and we got there just as they called my name."

> `[if: flag.mother_street_guaranteed && flag.sanitation_first_service == 'upper_lane' && (flag.project1_operating == 6 || flag.project2_operating == 6 || flag.project3_operating == 6 || flag.project4_operating == 6)]` **Celia Vento:** "The utility took the tank away on Tuesday. Ivone kept the connection card so we have the number if anything goes wrong."

> `[if: flag.mother_street_guaranteed && flag.sanitation_first_service == 'lower_blocks']` **Celia Vento:** "They're digging on the lower blocks. Up here we still split the tank bill three ways. Your father keeps forgetting there's a third house and tries to pay half."

> `[if: flag.mother_street_guaranteed && flag.sanitation_first_service == 'upper_lane' && flag.project1_operating != 6 && flag.project2_operating != 6 && flag.project3_operating != 6 && flag.project4_operating != 6]` **Celia Vento:** "The site office put our street on the order. We still use the tank. I'll tell Ivone when the utility says we can switch over."

> `[if: flag.mother_street_guaranteed && !flag.sanitation_first_service && flag.project1_awarded != 6 && flag.project2_awarded != 6]` **Celia Vento:** "The tank truck comes Thursday. If you stay over, leave the driveway clear."

Your sister waits until your father has taken the plates to the sink. She takes a folded notice out of her bag.

> **Sister:** "I sent it in last week. There’s a woman there who knows we’re sisters. I can’t tell if that helps or makes it worse. Can you tell from this if they got it?"

1. **"I'll help you find the receipt."** `[flag: sister_application = receipt]` `→ clinic`
   ↳ She opens the confirmation on her phone. You show her where the application number is next to the received stamp. She writes it on the notice.
2. **"I'd leave the application with them."** `[flag: sister_application = independent]` `→ clinic`
   ↳ She folds the notice and puts it away. "All right. I'll call the office when it opens. I've got the application number here."

## clinic

> **Celia Vento:** "Your father can come with me until the end of the term. After that he needs the mornings for himself. Would you come to the first appointment with me? I can ask them to send you the date when they set it."

1. **"Send me the date. I'll come with you."** `[flag: celia_clinic_commitment = promised]` `→ END`
   ↳ Celia turns the card over and writes your number on the back. “I’ll have them ring you as soon as I know.”
2. **"Ask someone who can keep the morning free."** `[flag: celia_clinic_commitment = declined]` `→ END`
   ↳ Your sister offers to check her shifts. Celia takes back the card and says she'll ask for a morning that works for them both.

## without-her | The Table Without Her

⚙️ Celia died earlier in the term (`celia_died`). Her husband hosts. Nobody explains her absence; her chair is where it was. The sister's question and the absence line are kept; every line that needed Celia is gone, and the clinic promise is not asked. Short. Tone: a family doing the ordinary thing on purpose.

When you arrive, three places are set at the kitchen table. Your father made lunch from a recipe in Celia's handwriting. He keeps the page on the shelf with the salt so he can look at it while he cooks.

> **Father:** "Sit where you like, except her chair."

> `[if: flag.funeral_shared]` **Sister:** "Dad divided the undertaker’s bill by three. It left one cent over. He’s written it in the margin by his own name. Look at the handwriting. You’d swear it was Mum’s."

> `[if: !flag.celia_visits && !done.personal-celia-sunday && !done.personal-celia-farewell]` **Sister:** "When I came for lunch she'd ask if I'd heard from you. Usually she'd ask while I was cutting the bread."

> `[if: flag.communion_kitchens == 'offered']` **Father:** "The parish said the mass for her. The priest mentioned the kitchen."

> `[if: flag.celia_gift == 'church']` **Father:** "The woman who cooks at the Tabernacle brought her account book round. She wanted me to see what they'd spent your mother's sewing money on."


> `[if: flag.mother_street_guaranteed && flag.sanitation_first_service == 'upper_lane' && (flag.project1_operating == 6 || flag.project2_operating == 6 || flag.project3_operating == 6 || flag.project4_operating == 6)]` **Father:** "Ivone brought our connection card up herself. She wanted it kept in this kitchen. Here, the utility number is on the back."

> `[if: flag.mother_street_guaranteed && !(flag.sanitation_first_service == 'upper_lane' && (flag.project1_operating == 6 || flag.project2_operating == 6 || flag.project3_operating == 6 || flag.project4_operating == 6))]` **Father:** "Ivone still brings me the tank bill. She does the sums on the back. Your mother used to check them. I take her word for it."

1. **"I can stay the afternoon."** `[cost: 1 PT]` `[flag: late_family_visit = true]` `→ without-her-sister`
   ↳ Your father puts more water on. "Good. I cooked for four."
2. **"I have to be back at the palace after lunch."** `[flag: late_family_visit = true]` `→ without-her-sister`
   ↳ Your sister looks at the clock and sits down. "Then we'd better start."

## without-her-sister

Your sister waits until your father has taken the plates to the sink. She takes a folded notice out of her bag.

> **Sister:** "I sent it in last week. There’s a woman there who knows we’re sisters. I can’t tell if that helps or makes it worse. Can you tell from this if they got it?"

1. **"I'll help you find the receipt."** `[flag: sister_application = receipt]` `→ END`
   ↳ She opens the confirmation on her phone. You show her where the application number is next to the received stamp. She writes it on the notice.
2. **"I'd leave the application with them."** `[flag: sister_application = independent]` `→ END`
   ↳ She folds the notice and puts it away. "All right. I'll call the office when it opens. I've got the application number here."
