---
id: p3-celia-ill
title: Katanaí General
kind: personal
location: katanai
token: personal
portraits: [celia, amanda, dara]
openingCast: []
background: hospital-ward
chapter: 4
turn: 2
scheduled: true
required: false
---

⚙️ Celia in hospital (personal arc; merged plan 4.2). The private beat of the chapter: nothing here is a rule, and two people still ask Lara which rules apply to her. Celia wants to go home and not be a president's mother in a ward. Her father wants someone to decide. Owin Dara says what jumping the queue costs someone else. Earlier decisions answered for: July's visit (`mother_asked_to_move`: Celia repeats her answer), the first budget in the ward itself (`budget.health`, `initiative.public_health`: the doctor's one line on staff), the promise to the pastor (`promised_tabernacle_visit`).
⚙️ Two visitors come into the scene (draft 2 D, D3). Lucas Belzens telephones: his family's physician, offered without conditions. Accept, thank and decline, or refuse curtly: `lucas_favour` = accepted / declined / refused, `bond.lucas` +1 on either warm answer. An accepted kindness is remembered by both; the corruption arc may read it as a favour received (the Ledger's question at 7.1), and his letter at the farewell mentions the physician. Personal detail of his family: author and ChatGPT. Pastor Ezequiel of the Tabernacle comes to the bedside and speaks the invitation: the visit itself is `party-tabernacle-visit` at 4.3 (`promised_tabernacle_visit`). Compass: accepting the pastor's invitation for the first time +1 RELIG; refusing it on principle -1 RELIG; "let me see how she is first" moves nothing. Lucas's call moves no axis and has no ballot effect.
⚙️ Who answers later: the specialist's reply (`personal-specialist-appointment`), Celia's health roll (6.2: private care, the public ward, visits), the family Sunday (5.3), the farewell or the late family scene. If the scene is not played, Celia recovers without her daughter and the late scenes read the absence.

## opening

Amanda calls on a September morning, just before your first appointment. She asks whether you have a pen for the ward number.

> `[flag: celia_ill = true]` **Amanda Troes:** "Your father called the residence. Your mother is at Katanaí General. She's conscious, and he's with her. He asked me to let you know."

> "Did you speak to him yourself?"

> **Amanda Troes:** "Yes. He rang from the desk by the lift. He'd been trying to get through to your office since eight."

> "Has he got someone there with him?"

> **Amanda Troes:** "Ivone went in with them. He's just sent her home for your mother's slippers. I've got the ward number here when you're ready."

1. **"Make time for me to go."** `→ ward`
2. **"Put me through to the ward."** `→ telephone`
3. **"Ask my father to call when there's news."** `→ message`

## telephone

Your father answers on the ward. He asks you to wait while Celia takes off her glasses. You hear the receiver knock against something hard as he passes it to her.

> **Celia Vento:** "I can hear you. Your father keeps holding the phone too far away. They want me to stay until they've read the results."

1. **"Would you like me to come?"** `→ ward`
   ↳ She tells you when visiting hours begin. "Bring him something to read if you do. He finished the paper before breakfast."
2. **"I'll call again tomorrow."** `[flag: celia_ward_call_status = 1]` `→ next-day`
   ↳ > **Celia Vento:** "After lunch? Your father goes downstairs for his coffee then. I'll keep the phone here."
   ↳ You agree to call after lunch.
3. **"Ask Dad to tell me when the doctors have read them."** `→ END`
   ↳ She passes him the telephone so he can hear the request himself.
   ↳ > **Your father:** "I'll call when I've spoken to the doctor. Your mother says I have to let her finish asking her questions first."

## message

Amanda writes down the ward number. `[room: amanda]`

> **Amanda Troes:** "I'll give him my direct number. If he gets an answer while you're in a meeting, he can leave word with me."

→ END

## ward

`[flag: seen_celia_ill = true]` At the hospital, you find your father sitting beside Celia's bed with the newspaper folded to the sports page. He stands when you enter and gives up his chair. `[room: reset celia]`

Celia is watching the television mounted on the opposite wall.

> **Celia Vento:** "I told him there was no need to call you. He doesn't listen."

> `[if: flag.mother_asked_to_move]` **Celia Vento:** "And before you start, you asked me in July to move in with you. The answer is still no. You can ask your father if you like. He'll tell you the same thing."

1. **"How are you feeling?"** `→ conversation`
   ↳ She reaches for the remote and turns down the television.
2. **Take her hand.** `→ conversation`
   ↳ She clears a place on the blanket for your hand and keeps hers there.
3. **Ask your father what the doctors have said.** `→ conversation`
   ↳ > **Your father:** "The nurse said to wait for the doctor. Your mother asked me to write down what they tell us this time."

## conversation

> **Celia Vento:** "I'm feeling better than I did yesterday. They keep telling me I need to rest, and then somebody comes in to ask me another question."

A doctor comes to the bed and introduces herself. She asks Celia whether she can speak in front of you and your father. Celia nods and asks her to move closer so she can hear.

> **Doctor:** "You're stable. The team wants to finish the assessments before we decide when you can go home. I'll come round myself when we have the results."

> `[if: flag.budget.health == 'cut']` **Doctor:** "It will take longer than it used to. This ward lost two nurses when the totals were reduced."

> `[if: flag.budget.health != 'cut' && flag.initiative.public_health]` **Doctor:** "We can do the assessments here. There are enough staff on the new rota to keep the second team on the ward."

1. **"What will she need when she leaves?"** `→ care`
2. **"Could she receive treatment closer to our residence?"** `→ transfer`
3. **"Let's ask her what she would prefer."** `→ preference`

## care

> **Doctor:** "I expect you'll need follow-up appointments. When we have the results, we can sit down and see what the ward can arrange and what can be done closer to home."

> **Celia Vento:** "Give me the days as soon as you have them. Your father will tell you he's free every morning. He isn't."

→ preference

## transfer

> **Doctor:** "We can discuss that with your mother. If she wants a transfer, the team would first need to find a service that can take over her care."

> **Celia Vento:** "I'd like to hear what this team says first. I know how to get back here from home."

→ preference

## preference

> **Celia Vento:** "I would like to go home when they let me. Your father has already brought half the house here."

Your father looks down at a bag containing several books, a cardigan and a flask.

1. **"If there's additional care you want, I can offer to pay for it."** `[flag: celia_private_care_intent = true]` `→ time`
   ↳ > **Celia Vento:** "Let me hear what the doctor says first."
   ↳ > **Lara Vento:** "Of course. If you decide you want help, it can come out of my own account."
2. **"Please ask the team to arrange follow-up through this hospital."** `[flag: celia_public_ward = true]` `→ time`
   ↳ The doctor makes a note to bring Celia the hospital's follow-up options after the assessments. Celia asks her to write down the times as well as the dates.
3. **"Would you both consider a temporary stay at the residence?"** `[flag: celia_move_offer_status = 2]` `→ residence`
4. **"I want to ask Dara about getting her seen sooner."** `→ dara`
5. **"I'll leave the arrangements with you, Mum."** `[celia loyalty +1]` `→ time`
   ↳ > **Celia Vento:** "Let us hear what they say. If I need a lift or somebody at the house, I'll ask."
6. **"Would you like me to ask Marco to bring something to the house?"** `[flag: celia_neighbour_request = true]` `→ time`
   ↳ > **Celia Vento:** "Ask him to bring bread for your father on Friday. He can leave it with Ivone if we're still here."

## residence

Celia looks at your father.

> **Celia Vento:** "We will talk about it. I don't want him travelling all the way back here every time he needs something from the house."

> **Your father:** "We'll have a look at the appointment dates when they give them to us. Then we can tell you."

→ time

## dara

Dara meets you in the corridor away from the beds. A nurse is taking the appointment book back to the desk. He lets her pass before he speaks. `[room: reset dara]`

> **Owin Dara:** "I can ask if the right specialist has a place. If you ask for her to be moved up the list, the clinic will have to check whether another patient would have to wait. I want you to have that answer before a date changes."

1. **"Ask through the usual clinical process."** `[flag: celia_specialist_requested = true]` `→ time`
   ↳ > **Owin Dara:** "I'll ask the ward to make the referral. The clinic can write to your mother with whatever date the ordinary list gives her."
2. **"Find out if she can be seen sooner, even if someone has to wait."** `[flag: celia_preference_requested = true]` `→ time`
   ↳ > **Owin Dara:** "I'll take the request to the clinical lead. I don't have an appointment to offer you."
3. **"Leave her care with her team."** `→ time`
   ↳ > **Owin Dara:** "I'll leave it with the ward. They can tell her if they need a specialist after the assessments."

## time

⚙️ Lucas Belzens's call (D3). He is the leader of the party that votes against most of what she signs, and he sat across the table at the bench round in February. He offers one thing and asks for nothing. Neutral and short; the warmth or the coldness is Lara's. Personal detail (why his family has a physician worth offering, what illness he knows): author and ChatGPT.

Amanda comes in from the corridor with her telephone held against her coat. `[room: reset celia amanda]`

> **Amanda Troes:** "Senator Belzens is on the line. He says it is not about the Senate. He asked me to say that first."

> **Lucas Belzens:** "Madam President. I heard this morning. My family has a physician who has looked after us for many years. She's free to come to the hospital today, if your mother would like to see her. The offer is between us."

1. **"That is kind. Her doctors here have her. But thank you for calling."** `[flag: lucas_favour = declined]` `[flag: bond.lucas += 1]`
   ↳ > **Lucas Belzens:** "Of course. The offer stays open. Good day, Madam President."
2. **"Thank you, Lucas. I'd be glad if she came."** `[flag: lucas_favour = accepted]` `[flag: bond.lucas += 1]` `[celia loyalty +1]`
   ↳ > **Lucas Belzens:** "I'll give her the ward number so she can speak to the team first. I hope your mother is home soon."
   ↳ When you tell Celia about the offer, she asks what the physician will need from the ward and says she'll speak to her when she comes.
3. **"My mother is not a matter between our parties, Senator."** `[flag: lucas_favour = refused]`
   ↳ > **Lucas Belzens:** "Of course. I'm sorry I caught you at a bad time."

→ hours

## hours

Amanda checks when the next appointment in your diary begins. She waits until your father goes to get a cup of tea before asking how you want to use the afternoon.

> **Amanda Troes:** "We can rearrange some of your appointments. Let me know how much time you want to set aside."

1. **Stay for the remainder of the day.** `[cost: 1 PT]` `[flag: stayed_with_celia = true]` `[celia loyalty +2]` `→ stay`
2. **Spend a little longer with your parents, then return to work.** `→ pastor`

## stay

Later, your father goes home to collect some clothes. Celia asks you to change the television channel. A repeat of an old comedy is playing.

She asks you to leave it there. She remembers the episode and tells you which door the man is about to knock on. For a while, the two of you watch it together.

→ pastor

## pastor | A Visitor

⚙️ The Tabernacle's invitation, spoken at the bedside (religion dossier review). Pastor Ezequiel leads the hall in Vila Tamarin where Celia goes on Wednesdays; he is gentle and he is also building a congregation. If Lara promised a visit in July he asks whether she will still come; otherwise he invites her for the first time. Celia watches the answer. The visit plays at 4.3.

A man in a grey jacket waits at the door of the ward until Celia waves him in. He is holding a little plant in a paper pot. He looks at the table beside the bed, where your father's flask takes up most of the space.

> **Celia Vento:** "This is Pastor Ezequiel. He brought me the names of the people who asked after me. Put it on the windowsill, Pastor."

> `[if: flag.promised_tabernacle_visit]` **Pastor Ezequiel:** "Madam President. In July you told your mother you would come to our hall one day. We have a service on the third Sunday of December. I wanted to ask whether you will still come."

> `[if: !flag.promised_tabernacle_visit]` **Pastor Ezequiel:** "Madam President. The congregation has prayed for your mother all week. We have a service on the third Sunday of December. It would mean a great deal to them if you sat with her."

1. **"Let me see how she is first, Pastor."**
   ↳ > **Pastor Ezequiel:** "Of course. The door is open either way."
2. **"I'll come. Put me at the back, beside her."** `[if: !flag.promised_tabernacle_visit]` `[+1 RELIG]` `[fff opinion +1]` `[if: true]` `[flag: promised_tabernacle_visit = true]` `[flag: tabernacle_invited = true]` `[celia loyalty +1]`
   ↳ > **Celia Vento:** "At the back. She will last ten minutes at the back before someone brings her forward."
3. **"A president does not attend one church's services, Pastor. I hope you understand."** `[flag: promised_tabernacle_visit = false]` `[flag: tabernacle_visit_status = 3]` `[celia loyalty -1]` `[fff opinion_rv -1]` `[-1 RELIG]`
   ↳ > **Pastor Ezequiel:** "Of course, Madam President. I'll tell them I passed on the invitation."
   ↳ Celia looks at the television.

→ goodbye

## goodbye

Celia raises a hand as you prepare to leave.

> **Celia Vento:** "Tell your brother he still has my baking dish. He said he would bring it back two weeks ago."

1. **"I'll remind him."** `→ END`
2. **"I'll call you tomorrow, after lunch."** `[flag: celia_ward_call_status = 1]` `→ next-day`
   ↳ > **Celia Vento:** "All right. Your father should be here by then."

## next-day

The next day, Amanda sets the ward number beside your telephone. She has written *after lunch* on the card. `[room: reset amanda]`

1. **Make the call after lunch.** `[cost: 1 PT]` `[flag: celia_ward_call_status = 2]` `[celia loyalty +1]` `→ END`
   ↳ Amanda checks whether the ward can take the call before transferring it. Celia answers after a moment.
   ↳ > **Celia Vento:** "You called. They haven't finished the tests yet. Your father has gone home to get a clean shirt."
2. **Go to your next meeting.** `[flag: celia_ward_call_status = 3]` `→ END`
   ↳ You go to the meeting. The time you agreed on has passed when you return. The card is still beside the telephone.
