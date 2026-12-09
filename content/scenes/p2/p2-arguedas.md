---
id: p2-arguedas
title: The President of Arenza
kind: conditional
location: st-veldra
token: foreign
portraits: [arguedas, aroun, belzens]
openingCast: [arguedas, belzens]
background: residence-garden
chapter: 3
turn: 2
scheduled: true
---

## dinner | The State Dinner

Tomás Arguedas, the President of Arenza, is in Kunasai for two days in July. At the state dinner on the first evening, he takes the seat to your right. He moves his glass aside when a member of staff leans in to serve you.

The protocol office has seated the leader of the largest opposition party to your left. Lucas Belzens leads the Capital Party and sits in the Senate for Ibicuí. You have faced him across the chamber. When he sits, he checks the place card beside yours and looks up at you.

> **Lucas Belzens:** "Madam President. The protocol office has a sense of humour. I'm told we are from the same city."

> **Lara Vento:** "Opposite ends of it."

> **Lucas Belzens:** "So I'm told as well."

1. **Give the evening to President Arguedas, on your right** `→ opening`
   ↳ You ask Arguedas about his journey. He tells you he took the train to the airport at home because traffic had stopped on the motorway. Belzens turns to the ambassador's wife and asks whether she's made the trip to St. Veldra yet.
2. **"Which end? I'd like to know what it looked like from there."** `[flag: lucas_dinner = curious]` `[flag: bond.lucas += 1]` `→ opening`
   ↳ > **Lucas Belzens:** "Quieter than yours, I expect. I'll tell you, if you'll tell me about yours afterwards."
   ↳ He tells you about the street where he grew up, a few blocks up from the old fish market in Katanaí. On Sundays he went down with his father to buy lunch.
   ↳ > **Lucas Belzens:** "There was a clock over the doors. It stopped at twenty past eleven and my father insisted on checking it every week. Do you remember it?"
   ↳ > **Lara Vento:** "My mother used to tell my brother and me to wait under that clock if we lost her. One morning we waited there while she stood under the other clock, over by the bus stop. We could see her from where we were."
   ↳ Lucas puts his fork down for a moment.
   ↳ > **Lucas Belzens:** "I forgot there were two. Did she see you?"
   ↳ > **Lara Vento:** "Eventually. We stayed exactly where she'd told us to. We thought we'd be in trouble if we moved."
3. **"Senator. I hope the fish is better than the last budget debate."** `[flag: lucas_dinner = formal]` `→ opening`
   ↳ > **Lucas Belzens:** "The fish has the advantage of being finished by ten."
   ↳ He asks which part of Arenza the wine is from. You both turn the bottle a little before he finds the name on the back.
4. **"Your party has never asked for much on behalf of my end."** `[flag: lucas_dinner = sharp]` `→ opening`
   ↳ > **Lucas Belzens:** "We ask how things are paid for. I know how that sounds from your side of the table. I'd rather hear it here than read it."
   ↳ He sets his glass down and waits while the waiter refills it. When the waiter moves on, he is still turned towards you.

## opening

Arguedas spends the next morning meeting business leaders in St. Veldra. At lunch he puts a page from their meeting beside his plate. Several entries list shipments that waited at customs while the two countries asked for different certificates. `[room: reset arguedas aroun]`

Arguedas is in his early sixties. He taught history before he ran for office and was elected president four years ago. Celeste Aroun, who served as your country's ambassador in Arenza, has brought her own copy of the list.

> **Celeste Aroun:** "The truck at the top has already cleared both inspections. It's still waiting for the second office to accept the first office's stamp."

> "What is it carrying?"

> **Tomás Arguedas:** "Empty bottles. The bottler has a second load booked for Thursday and the driver's still out there with the first one."

> **Celeste Aroun:** "Our inspector needs the certificate in our language. The driver has a translation, but nobody at the crossing will certify it."

> **Tomás Arguedas:** "I'd like to agree on a form we could print in both languages. If it takes a call from me every time somebody needs a signature, we'll be here again next month."

> **Tomás Arguedas:** "I would like our trade and customs officials to meet regularly. They can sort out problems like this and bring us changes we can both approve. We'd each appoint our own people. If we wanted something larger, we'd have to negotiate a separate agreement."

→ questions

## questions

1. **"What would 'something larger' look like?"** `[once]` `→ questions`
   ↳ > **Tomás Arguedas:** "In time we might have a table that Vassel and the other neighbours could join. If enough of us agreed on trade, we could take common positions to the Fund. We'd each need to take a charter home and get it approved."
   ↳ > **Celeste Aroun:** "And for today, we can agree to have the officials sit down."
2. **"Why now?"** `[once]` `→ questions`
   ↳ > **Tomás Arguedas:** "I asked our two customs offices to start work on the list when I took office. We got replies on individual shipments and more complaints the following month. Your election gave me a chance to ask the question again."
   ↳ He turns the sheet over to show you the date on the back.
   ↳ > **Tomás Arguedas:** "If either of us signs away the right to set those terms in a larger agreement, our officials will have less to work with. I'd like them to meet while both of us can still decide what goes in."
3. **"Arenza has always seen us as a threat."** `[once]` `→ questions`
   ↳ > **Tomás Arguedas:** "People still argue about the border war where I come from. They'd ask me who gets to set the rules now. I want to be able to tell them that both governments have to agree before a rule changes."
   ↳ `[if: compass.IDEN <= -4]` > **Tomás Arguedas:** "My advisers have been listening to how you talk about the neighbours. They thought I might get a hearing on that point here."
4. **"Here's my answer."** `→ answer`

## answer

1. **"Yes to the commission, as equals. Let's see where it leads."** `[arenza relation +2]` `[aroun loyalty +1]` `[flag: np_seed = 1]` `[-1 IDEN]`
   ↳ > **Tomás Arguedas:** "Good. I'll have our trade minister set aside a day next month. We can host the first meeting in Arenza and hold the next one here."
2. **"Why stop at a commission? Let's announce a regional bloc now."** `[arenza relation +1]` `[flag: np_seed = 2]` `[flag: arenza_lead_claimed = true]` `[federation relation -1]` `[zharan relation -1]`
   ↳ Arguedas takes his hand off the page.
   ↳ > **Tomás Arguedas:** "I'd have to defend an announcement in my Congress on Monday. They'd ask who wrote the terms and when they were invited to read them. I can agree to a commission today."
   ↳ > **Celeste Aroun:** "Then the release can say both governments have asked their officials to begin work."
3. **"Trade, yes. Anything political, not yet."** `[arenza relation +1]` `[flag: np_seed = 3]` `[flag: arenza_scope = trade]`
   ↳ > **Tomás Arguedas:** "Very well. I'll ask our officials to start with customs. We can keep the draft to the procedures at the border."
4. **"We prefer to keep our relations bilateral, with everyone."** `[arenza relation -1]` `[+1 IDEN]` `[flag: np_seed = 0]`
   ↳ > **Tomás Arguedas:** "We'll keep using the embassies for these cases. I have similar talks with Vassel next month. I'll let your minister know how they go."

## close

Aroun gathers the papers before the staff clear the table. Arguedas asks her for a copy of the note her office sends out.

1. **See him to his car**

→ END
