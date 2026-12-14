---
id: p2-festival
title: The Folk Festival
kind: conditional
location: mognagna-sertao
token: palace
portraits: [livia, porper, celebrity_communications]
openingCast: [livia]
background: festival-square
chapter: 3
turn: 3
scheduled: true
---

⚙️ Chief of Staff — Culture & Festivals (GDD): the Mognagna Folk Festival. Attend or skip (skip = nothing). Attending opens a steer (populist patronage / civic state presence) and an optional investment that scales effects (needs the culture fund for the larger one). Gains are meant to be partly transient.

## opening

Livia brings you an invitation from Governor Porper. A programme is folded inside. The first evening has music in the market square, with dances after the stalls close.

> **Livia Harvan:** "He's asked you to open the Folk Festival this month. It's three days, and he only needs you for the first evening. The organizers have asked whether the government can help with costs. I told them we could discuss a visit first."

1. **"I'll go."** `→ attend`
2. **"Thank the Governor and send a message."** `→ skip`

## skip

Livia leaves the programme on your desk and takes the invitation with her.

> **Livia Harvan:** "I'll send your greetings for the opening. The organizers can keep the evening to their own schedule."

1. **Continue** `[flag: festival = 0]` `[flag: seen_festival = true]`

→ END

## attend | The Festival

It is still hot when you arrive in the market town. Near the square, people are carrying folding chairs out of shops and setting them down where they can see the stage. Governor Porper meets you beside a stall and walks with you behind the barrier. A woman holds a plate over her head to get it past the crowd and sets it on the steps for the musicians. `[room: porper]`

> **Julio Porper:** "They ran the first songs while people were coming in. Once Nara's finished, I'll take you up."

`[flag: met.celebrity_communications = true]` Nara Luzia, the singer from the sertão who is headlining the festival, comes off the stage with one shoe in her hand. The heel has come loose. Porper begins to introduce you, but a little girl at the barrier wants to know what happened to the last verse. `[room: celebrity_communications]`

> **Nara Luzia:** "I forgot it. I was rather hoping you'd do it for me."

The girl sings the first line. A whole row of people waiting for fried cakes joins in. By the time they finish, the man at the stall has found a tack for the shoe.

> **Nara Luzia:** "There, Governor. You've had an encore and you haven't had to pay us twice."

She puts the shoe back on and shakes your hand.

> "Is it going to hold?"

> **Nara Luzia:** "For the photographs, I hope. Have you seen the floor up there?"

She lifts her foot and shows you a thin curl of wood caught under the strap. The little girl is still at the barrier.

> **Nara Luzia:** "What's your name, love?"

The answer gets lost as the musicians strike up again. Nara bends down to ask her a second time.

Porper looks at the microphone. Somebody has already switched it on. He introduces you from the stage while Nara waits to let you past on the steps.

1. **Speak about the transfers, the water and what the government will give the region.** `[approval +5 @ mognagna]` `[+1 WELF]` `[cv opinion +1]` `[fff opinion +1]` `[approval -1 @ tekoku, ibicui]` `[flag: festival = 1]`
   ↳ > **Lara Vento:** "The towns here have had a hard year. Farming families need to be able to buy food and still have seed to plant."
   ↳ `[if: done.p2-dry-season]` > **Lara Vento:** "A woman brought a jar of beans to the town hall when I came to Mognagna in the dry season. She wanted to know whether she and her husband could keep those beans for planting."
   ↳ `[if: flag.initiative.transfers]` > **Lara Vento:** "The budget provides household payments for families who qualify in Mognagna. That money can help buy food while there's little coming in from the fields."
   ↳ `[if: !flag.initiative.transfers]` > **Lara Vento:** "I want household payments for families here back in the budget discussion. People in the villages need to know when there will be money for groceries."
   ↳ `[if: flag.famine_relief == 1]` > **Lara Vento:** "We funded emergency water, food and seed this year. I want to get to the point where the towns can count on a regular water supply through the dry months."
   ↳ `[if: flag.famine_relief == 2]` > **Lara Vento:** "We paid for the army to bring water and food on the emergency routes. I want a reliable supply that the towns can use after those trucks go home."
   ↳ `[if: flag.famine_relief != 1 && flag.famine_relief != 2]` > **Lara Vento:** "I want the state and the federal government to work out how to keep water coming through the dry months. The villages at the end of the route need deliveries they can count on too."
   ↳ People near the barrier cheer as you step back from the microphone. Porper comes up beside you and applauds with them.
2. **Speak about schools, clinics and the state being present here every day, not only at festivals.** `[approval +2 @ mognagna]` `[stability +3 @ mognagna]` `[+1 STRUCT]` `[flag: festival = 2]`
   ↳ > **Lara Vento:** "Thank you for having me here tonight. On Monday, people will be asking when the nurse is in and whether there's a teacher for their children. They should be able to get an answer close to home."
   ↳ `[if: flag.initiative.basic_education]` > **Lara Vento:** "We've funded an expansion of the schools in this region. Families need to know which districts get teaching posts and when someone can take up the work."
   ↳ `[if: flag.initiative.public_health]` > **Lara Vento:** "There is money in the budget to extend public health services here. A new clinic can serve people only once it has staff and medicines. The opening notices should give the hours people can actually come."
   ↳ `[if: flag.initiative.basic_education && !flag.initiative.public_health]` > **Lara Vento:** "We still have to work out how to bring more health workers to the towns where an appointment means half a day on the road."
   ↳ `[if: !flag.initiative.basic_education && flag.initiative.public_health]` > **Lara Vento:** "I want more villages to have a teacher close enough that children can get to school each day. We have work to do on how to pay for those posts."
   ↳ `[if: !flag.initiative.basic_education && !flag.initiative.public_health]` > **Lara Vento:** "I want more of our teachers and health workers in the towns where people now spend half a day travelling for an appointment or a lesson. We have work to do on how to pay for that."
   ↳ A few people begin clapping as you leave the microphone. A man beside the steps holds his folded chair out of the way while you pass, then puts it down to join in.

## invest

At the foot of the steps, Livia has the organizers' request folded open at the prices. A stagehand is carrying a cable past her to the next group.

> **Livia Harvan:** "The organizers can use 4.0 for this edition. It would cover things like hiring the sound equipment and getting the groups here. That's a grant for the festival itself."

> `[if: flag.culture_fund]` **Livia Harvan:** "With the Culture Fund in place, there's also a 10.0 proposal for the permanent stage and regional music school. It would pay for the project. They'd still have to settle who runs the space and when it can open."

1. **"Fund the stage and the school."** `[show if: flag.culture_fund]` `[cost: 10 FC]` `[approval +3 @ mognagna]` `[porper loyalty +2]` `[flag: mognagna_festival_grant = school]`
   ↳ Porper calls the coordinator over from the steps.
   ↳ > **Julio Porper:** "The grant is for the stage and the school. Bring the site papers when you come in on Monday. The groups have been asking about rehearsal space between festivals. We can sit down with them now."
2. **"Fund a smaller grant for the festival itself."** `[cost: 4 FC]` `[flag: mognagna_festival_grant = event]` `[approval +1 @ mognagna]` `[porper loyalty +1]`
   ↳ > **Julio Porper:** "I'll tell the coordinator. She still has to pay the sound crew and the drivers who brought the musicians in."
3. **"No money this year. Being here is enough."**
   ↳ Porper takes his copy of the request back from Livia.
   ↳ > **Julio Porper:** "I'll let the organizers know. We can still open the dance at the time they told people."

## close

The first group after the speech is tuning up as you cross the edge of the square. A man near the steps lifts a chair so a musician can carry her case through.

Nara has the girl from the barrier beside her. They're listening to a recording of the encore on a little red telephone.

> **Nara Luzia:** "Go on, tell her. She can afford it."

> **Lara Vento:** "I'm afraid the Governor got here first."

> **Nara Luzia:** "She wants a copy of the words. For her dad. He can read a song he knows. Give him the newspaper and he says he's left his glasses in the truck."

She scrolls back through a string of photographs. Each one is a sheet of lyrics, handwritten in large capitals, with a time and a frequency at the bottom.

> **Nara Luzia:** "My aunt used to teach the night class here. On Thursdays I do a verse on the radio and she takes the rest of the hour. She'd like to do it in the next valley."

1. **"Give me the frequency. I'll listen on the flight."** `[flag: nara_meeting = listener]` `→ goodbye`
   ↳ > **Nara Luzia:** "Thursday. If you're still on that plane on Thursday, call me and I'll come and get you."
2. **"Who'd teach the second class? I'll ask Kaval to call you."** `[flag: nara_meeting = schools]` `→ goodbye`
   ↳ > **Nara Luzia:** "My aunt has a list. Please warn your minister that she'll have to hang up first."
3. **"Can we get the two of you in the photograph?"** `[flag: nara_meeting = photo]` `→ goodbye`
   ↳ Nara gives the girl the telephone. The picture that runs in the morning is of two women looking slightly downwards, waiting for instructions.

## goodbye

1. **Fly back to the capital** `[flag: seen_festival = true]`

→ END
