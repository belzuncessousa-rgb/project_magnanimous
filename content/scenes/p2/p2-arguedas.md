---
id: p2-arguedas
title: The President of Arenza
kind: conditional
location: st-veldra
token: foreign
portraits: [arguedas, aroun, belzens]
background: residence-garden
chapter: 3
turn: 2
scheduled: true
---

⚙️ First foreign contact with Arenza (DECISIONS: courtesy visit that tests Lara; seed of the Northern Partnership, which requires Arenza). Arenza is a proud mid-size democracy and Kunasai's historical rival. Partnership of equals only. Tomás Arguedas wants a regional table before either great power has signed Kunasai; Celeste Aroun, who was ambassador there, wants Lara not to lead it too loudly. Two parts: the state dinner in the capital, where protocol seats Lucas Belzens beside the President (author addition D3), then the lunch in St. Veldra with the offer.
⚙️ Earlier decision answered for: how Lara has spoken of the country so far (`compass.IDEN`: Arguedas says his advisers noticed). Decision, `np_seed` = 1 commission as equals / 2 a bloc announced now (also `arenza_lead_claimed`: Arguedas trusts a neighbour that leads a little less) / 3 trade only (also `arenza_scope = trade`: only the customs article is offered later) / 0 bilateral with everyone (the offer stays open and comes back colder). Who answers for it: Arguedas's letter at 3.3; his campaign at 5.2 (`diplomacy-arenza-reply`); the commission's terms at 6.3 (`term-arenza`, with a cold face after 0); the Arenzan delegation and the charter in chapter 7. Compass: the commission -1 IDEN, bilateral +1 IDEN. Skip route (src/game/course.ts `chapterThreeSkips`): Aroun hosts the visit alone, which writes `np_seed = 0` and `arenza_visit_missed`, and Arguedas's note at 3.3 says so.

## dinner | The State Dinner

⚙️ D3, slot 3.2 (Lucas Belzens). The first evening, the state dinner at the palace. Protocol seats the leader of the largest opposition party at the President's left. He leads the Capital Party and wants to be the next president; tonight he wants nothing in particular, which is the point of the beat: the first time the two of them talk about anything that is not a vote. They are from the same city, opposite ends of it. The conversation is optional (she can give the evening to the guest on her right); she can be curious, formal or sharp. Tone: courteous, slightly dry, two people measuring each other without an audience. Personal detail: author and ChatGPT (where he grew up, his family, what he reads; nothing here is canon beyond "the same city, opposite ends of it"). Writes `lucas_dinner` = curious / formal / sharp / unset (not spoken to) and `bond.lucas` +1 on curiosity. Who answers for it: Lucas at the bench round of 4.1 (`p2-reform-push`), his call at 4.2 (`p3-celia-ill`), the green room and the election-night call of chapter 8. No compass and no ballot effect.

Tomás Arguedas, President of Arenza, makes a two-day visit in July. The first evening is the state dinner in the capital.

The protocol office seats the leader of the largest opposition party at your left. That is Lucas Belzens, who leads the Capital Party. He sits in the Senate for Ibicuí and chooses his sentences with care. You have faced him across a chamber. You have never sat beside him for two hours.

> **Lucas Belzens:** "Madam President. The protocol office has a sense of humour. I'm told we are from the same city."

> "Opposite ends of it."

> **Lucas Belzens:** "So I'm told as well."

1. **Give the evening to President Arguedas, on your right** `→ opening`
   ↳ You speak with Arguedas about his journey and his capital. Belzens talks to the ambassador's wife. He is good at it.
2. **"Which end? I'd like to know what it looked like from there."** `[flag: lucas_dinner = curious]` `[flag: bond.lucas += 1]` `→ opening`
   ↳ > **Lucas Belzens:** "Quieter than yours, I expect. I'll tell you, if you'll tell me about yours afterwards."
   ↳ He describes his end of the city through the main course. Then he asks about Vila Tamarin, and listens to the answer.
3. **"Senator. I hope the fish is better than the last budget debate."** `[flag: lucas_dinner = formal]` `→ opening`
   ↳ > **Lucas Belzens:** "The fish has the advantage of being finished by ten."
   ↳ You talk about the weather in St. Veldra and the Arenzan wine. Neither of you says anything the other could quote.
4. **"Your party has never asked for much on behalf of my end."** `[flag: lucas_dinner = sharp]` `→ opening`
   ↳ > **Lucas Belzens:** "We ask how things are paid for. I know how that sounds from your side of the table. I'd rather hear it here than read it."
   ↳ He does not raise his voice, and he does not change the subject for you.

## opening

The second day Arguedas asks to spend in St. Veldra, to meet business leaders, and he invites you to lunch there.

He is in his early sixties, a former history teacher, elected four years ago. Arenza lies beyond Kunasai's eastern neighbours. A century ago the two countries fought a border war; since then they have competed for trade and, mainly, at football. Celeste Aroun, who was ambassador in Arenza, sits with you.

> **Tomás Arguedas:** "Thank you for lunch, Madam President. I'll tell you why I came. Our two countries spend a great deal of energy watching each other, and the Federation and Zharan spend very little energy watching either of us. They don't need to."

> **Tomás Arguedas:** "I'd like to propose something modest. A joint commission on trade and customs between Kunasai and Arenza. If it works, we can talk about something larger. If it doesn't, we've lost nothing but some meetings."

→ questions

## questions

1. **"What would 'something larger' look like?"** `[once]` `→ questions`
   ↳ > **Tomás Arguedas:** "A regional bloc. Common tariffs, common positions at the Fund, perhaps one day free movement. Vassel would join quickly. The others would need persuading."
2. **"Why now?"** `[once]` `→ questions`
   ↳ > **Tomás Arguedas:** "Because you're new and so am I, more or less. And because if Kunasai signs a large agreement with the Federation or with Zharan first, there will be nothing left to discuss."
3. **"Arenza has always seen us as a threat."** `[once]` `→ questions`
   ↳ > **Tomás Arguedas:** "You're three times our size. Of course we have. That's why I'm proposing equals. We would never accept anything else."
   ↳ `[if: compass.IDEN <= -4]` > **Tomás Arguedas:** "Although I'll admit you make it easier. You are the first Kunasaian president I've met who didn't mention the war, or your size, in the first five minutes. My advisers noticed. They're not sure what to make of it."
4. **"Here's my answer."** `→ answer`

## answer

1. **"Yes to the commission, as equals. Let's see where it leads."** `[arenza relation +2]` `[aroun loyalty +1]` `[flag: np_seed = 1]` `[-1 IDEN]`
   ↳ > **Tomás Arguedas:** "Good. I'll send our trade minister next month."
2. **"Why stop at a commission? Let's announce a regional bloc now."** `[arenza relation +1]` `[flag: np_seed = 2]` `[flag: arenza_lead_claimed = true]` `[federation relation -1]` `[zharan relation -1]`
   ↳ > **Tomás Arguedas:** "That's generous, and too fast. If Kunasai announces it, my people will think Kunasai is in charge. Let's start with the commission and let it grow."
   ↳ > **Celeste Aroun:** "He's right, Madam President. If we lead, Arenza can't follow."
3. **"Trade, yes. Anything political, not yet."** `[arenza relation +1]` `[flag: np_seed = 3]` `[flag: arenza_scope = trade]`
   ↳ > **Tomás Arguedas:** "Trade first. It's how these things usually start."
4. **"We prefer to keep our relations bilateral, with everyone."** `[arenza relation -1]` `[+1 IDEN]` `[flag: np_seed = 0]`
   ↳ > **Tomás Arguedas:** "I understand. The offer won't expire, but it may become less interesting."

## close

1. **See him to his car**

→ END
