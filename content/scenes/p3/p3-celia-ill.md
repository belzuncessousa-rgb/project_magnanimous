---
id: p3-celia-ill
title: Katanaí General
kind: personal
location: katanai
token: personal
portraits: [celia, amanda, dara]
background: hospital-ward
chapter: 4
turn: 2
scheduled: true
required: false
---

## opening

Amanda calls shortly before the morning appointments begin.

> `[flag: celia_ill = true]` **Amanda Troes:** "Your father called the residence. Your mother is at Katanaí General. She's conscious, and he's with her. He asked me to let you know."

1. **"Make time for me to go."** `→ ward`
2. **"Put me through to the ward."** `→ telephone`
3. **"Ask my father to call when there's news."** `→ message`

## telephone

Your father answers from a chair beside the bed. He asks you to wait while Celia puts her glasses down and takes the telephone.

> **Celia Vento:** "I can hear you. Your father keeps holding the phone too far away. They want me to stay until they've read the results."

1. **"Would you like me to come?"** `→ ward`
   ↳ She tells you when visiting hours begin. "Bring him something to read if you do. He finished the paper before breakfast."
2. **"I'll call again tomorrow."** `[flag: celia_ward_call_status = 1]` `→ next-day`
   ↳ She asks whether you will call before or after lunch. You agree on after lunch.
3. **"Ask Dad to tell me when the doctors have read them."** `→ END`
   ↳ She passes him the telephone so he can hear the request himself.

## message

Amanda writes down the ward number.

> **Amanda Troes:** "I'll ask him to ring me directly. I'll give him the number for your office too."

→ END

## ward

`[flag: seen_celia_ill = true]` At the hospital, you find your father sitting beside Celia's bed. He stands when you enter and gives up his chair.

Celia is watching the television mounted on the opposite wall.

> **Celia Vento:** "I told him there was no need to call you. He doesn't listen."

1. **"How are you feeling?"** `→ conversation`
2. **Take her hand.** `→ conversation`
3. **Ask your father what the doctors have said.** `→ conversation`

## conversation

> **Celia Vento:** "Better than yesterday. They keep telling me I need to rest, and then somebody comes in to ask me another question."

A doctor comes to the bed and introduces herself. She explains that Celia is stable, and the medical team wants to complete several assessments before she goes home.

1. **"What will she need when she leaves?"** `→ care`
2. **"Could she receive treatment closer to our residence?"** `→ transfer`
3. **"Let's ask her what she would prefer."** `→ preference`

## care

> **Doctor:** "We expect her to need follow-up appointments. I'll explain the options to your parents once we have the results."

→ preference

## transfer

> **Doctor:** "I can discuss the options with your mother. Before we arrange anything, we would need to know which service could take over her care."

→ preference

## preference

> **Celia Vento:** "I would like to go home when they let me. Your father has already brought half the house here."

Your father looks down at a bag containing several books, a cardigan and a flask.

1. **"If there's additional care you want, I can offer to pay for it."** `[flag: celia_private_care_intent = true]` `→ time`
   ↳ > **Celia Vento:** "Let me hear what the doctor says first."
2. **"Please ask the team to arrange follow-up through this hospital."** `[flag: celia_public_ward = true]` `→ time`
   ↳ The doctor makes a note for the team. She says she will speak to Celia once the assessments are complete.
3. **"Would you both consider a temporary stay at the residence?"** `[flag: celia_move_offer_status = 2]` `→ residence`
4. **"I want to ask Dara about getting her seen sooner."** `→ dara`
5. **"I'll leave the arrangements with you, Mum."** `[celia loyalty +1]` `→ time`
6. **"Would you like me to ask Marco to bring something to the house?"** `[flag: celia_neighbour_request = true]` `→ time`
   ↳ > **Celia Vento:** "Ask him to bring bread for your father on Friday. He can leave it with Ivone if we're still here."

## residence

Celia looks at your father.

> **Celia Vento:** "We will talk about it. I don't want him travelling all the way back here every time he needs something from the house."

→ time

## dara

Dara speaks with you in the corridor.

> **Owin Dara:** "I can ask whether a specialist is available. If you want me to change the order in which people are seen, someone else could have to wait."

1. **"Ask through the usual clinical process."** `[flag: celia_specialist_requested = true]` `→ time`
   ↳ Dara says he will ask the ward to identify the appropriate specialty.
2. **"Find out if she can be seen sooner, even if someone has to wait."** `[flag: celia_preference_requested = true]` `→ time`
   ↳ > **Owin Dara:** "I'll take the request to the clinical lead. I don't have an appointment to offer you."
3. **"Leave her care with her team."** `→ time`

## time

Amanda waits until the doctor and your father have stepped away.

> **Amanda Troes:** "We can rearrange some of your appointments. Let me know how much time you want to set aside."

1. **Stay for the remainder of the day.** `[cost: 1 PT]` `[flag: stayed_with_celia = true]` `[celia loyalty +2]` `→ stay`
2. **Spend a little longer with your parents, then return to work.** `→ goodbye`

## stay

Later, your father goes home to collect some clothes. Celia asks you to change the television channel. A repeat of an old comedy is playing.

For a while, the two of you watch it together.

→ goodbye

## goodbye

Celia raises a hand as you prepare to leave.

> **Celia Vento:** "Tell your brother he still has my baking dish. He said he would bring it back two weeks ago."

1. **"I'll remind him."** `→ END`
2. **"I'll call you tomorrow, after lunch."** `[flag: celia_ward_call_status = 1]` `→ next-day`
   ↳ > **Celia Vento:** "All right. Your father should be here by then."

## next-day

The next day, Amanda sets the ward number on your desk before she goes to lunch.

1. **Make the call after lunch.** `[cost: 1 PT]` `[flag: celia_ward_call_status = 2]` `[celia loyalty +1]` `→ END`
   ↳ Amanda checks whether the ward can take the call before transferring it. Celia answers after a moment.
   ↳ > **Celia Vento:** "You called. They haven't finished the tests yet. Your father has gone home to get a clean shirt."
2. **Go to your next meeting.** `[flag: celia_ward_call_status = 3]` `→ END`
   ↳ The afternoon meetings run through the agreed time. When you return, the card with the ward number is still beside the telephone.
