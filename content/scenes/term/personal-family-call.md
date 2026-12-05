---
id: personal-family-call
title: Sunday Call
kind: personal
location: capital
token: personal
when: "done.term-budget-vote"
portraits: [celia]
background: residence-study
chapter: 2
turn: 2
scheduled: true
required: false
---

⚙️ The only private beat of chapter 2 (personal-arc dossier, "Sunday Call"): an ordinary family call on the Sunday after the budget vote. Optional and short. Celia is her mother; the father and the brother are voices on the same telephone (unnamed in canon so far: speakers "Your father", "Your brother"). Ordinary family, not allegory: warm, a little noisy, everyone talking at once. Earlier decision answered for: the budget vote of this turn, as Celia heard it on the radio and as the neighbours asked her about it (`budget_outcome`, `budget_deferred`). The chapter's question is what Lara will pay to govern; here the price is small and personal: a promise of time, and whether the President's name moves a permit.
⚙️ Decisions and who answers for them. `mother_visits_promised`: the map action "Visit Vila Tamarin" (content/free-actions.json, 1 PT, chapters 3 to 7, counts `celia_visits`); Celia at 3.2 (`p2-celia`: "once a month, you said") and at 5.3 (`personal-celia-sunday`, planned); the family at 7.2 (`term-late-family`). `brother_permit` = asked / ordinary / unset: the brother at 7.2 (`term-late-family`: it came through "faster than anyone's"), the Ledger's call at 7.1 (`term-record-review`, planned) when Salgado's department exists, and a Voice or Clarion item from chapter 4. Course: asking someone to look at the permit is a favour taken (the voice follows it); sending him through the office is a line held. No compass: nothing here is policy.

## opening

On Sunday evening you hear the telephone in the study. Your mother rings at this hour because your father has finished washing up and can come to the phone too.

> **Celia Vento:** "It's me. Your father is here, and your brother came for lunch and hasn't left. I'm putting you where everyone can hear."

> `[if: flag.budget_deferred]` **Celia Vento:** "The radio said the Senate didn't vote in the end. Your father says that means you won. I said it means nobody did."

> `[if: flag.budget_outcome == 'reduced']` **Celia Vento:** "The radio said they gave you less than last year. Ivone asked me whether the clinic will close. I told her to ask you."

> `[if: flag.budget_outcome == 'flat' && !flag.budget_deferred]` **Celia Vento:** "The radio said the Senate left the money where it was. Your father says that's how they tell a president to wait."

> `[if: flag.budget_outcome == 'growth' || flag.budget_outcome == 'large']` **Celia Vento:** "The radio said the Senate gave you more room. Ivone wants to know whether any of it climbs our hill."

> **Your father:** "Tell her she looked tired on television."

> **Celia Vento:** "She can hear you. She knows how she looked."

1. **"I was tired. It was a long week."**
   ↳ > **Celia Vento:** "Then go to bed after this. We won't keep you."
2. **"What did you have for lunch?"**
   ↳ > **Celia Vento:** "Rice, beans, the chicken your sister left on Friday. Your brother ate most of it."
3. **Let them talk for a while**
   ↳ Your father describes the television picture in detail. Your mother corrects him twice.

## visits

⚙️ Celia asks for time, not for anything else. A monthly promise is free to make and costs an afternoon each time it is kept. No pressure in her voice; she will remember the answer either way.

> **Celia Vento:** "When are you coming again? I'm not complaining. I want to know what to tell people."

1. **"I'll come when I can, Mum."**
   ↳ > **Celia Vento:** "That's what I tell them already."
2. **"I'll come once a month."** `[celia loyalty +1]` `[flag: mother_visits_promised = true]`
   ↳ > **Celia Vento:** "Once a month. I'll write it on the pharmacy calendar, so you can see it when you come."

## permit

⚙️ The brother's shop is stuck on a municipal permit. He grumbles about the office, he does not ask for help; whether the President's name enters the file is Lara's choice alone. Listening is a complete answer. Tone: a man complaining to his family, not petitioning his sister.

Your brother takes the telephone. You can hear him moving away from the television.

> **Your brother:** "Since I have you. The permit for the shop. Eleven months now. I've been to the municipal office four times. Each time there's a new paper they forgot to mention."

> **Your brother:** "I'm not asking for anything. I'm telling you what it's like, because somebody should."

1. **Listen until he has finished**
   ↳ He tells you about the fourth visit, the queue and the man at the second window. You listen. By the end he is laughing at it.
2. **"I'll ask someone to look at it."** `[flag: brother_permit = asked]` `[flag: path_corrupt += 1]` `[flag: voice += 1]`
   ↳ > **Your brother:** "I didn't ask. But I won't say no."
   ↳ `[if: flag.voice_tone == 'tentative']` *It is one permit. Somebody only has to find the file.*
   ↳ `[if: flag.voice_tone == 'fluent']` *An office that takes a year over a shop permit should be asked why, whoever asks.*
   ↳ `[if: flag.voice_tone == 'bored']` *One call.*
   ↳ `[if: flag.voice_tone == 'hold']` *Like everyone else, except for the call.*
   ↳ `[if: flag.voice_tone == 'harden']` *The office will find the file because you asked it to.*
3. **"Go through the office like everyone else. It has to work for everyone."** `[flag: brother_permit = ordinary]` `[flag: path_hold += 1]`
   ↳ > **Your brother:** "I knew you'd say that. Mum said you'd say that."
   ↳ > **Celia Vento:** "I did."

## close

> **Celia Vento:** "Go and sleep. Your father wants the telephone back for the football."

1. **"Good night, all of you."**

→ END
