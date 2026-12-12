---
id: term-budget-bargain
title: "The Revised Budget"
kind: briefing
location: capital
required: true
scheduled: true
order: 1
background: president-office
portraits: [avros, mertens]
chapter: 2
turn: 2
---

## opening

Avros is still on the telephone when you arrive. Fontes has left a copy of the budget open to district investment. Mertens is reading it with his coat still on.

> **Pelan Avros:** "No, I see the school on the list. Is the work listed under Education or under the municipality?"

He writes the municipality's name beside the school. You can hear the senator thanking him as he puts down the receiver.

> **Pelan Avros:** "He's got two classrooms sitting empty. Even if we can't pay for the work, could somebody at least tell the town when they'll get an answer?"

> **Lara Vento:** "Did he ask you for the money or for a date?"

Avros taps the school’s name with the end of his pen.

> **Pelan Avros:** "Both, of course. I told him I'd ask about the date first."

> **Alexander Fontes:** "Education can give him a date for a reply. I'd like him to understand that's all they'd be offering at this point."

> **Pelan Avros:** "Give me a day I can put in the letter. I'll take the call if the answer comes back no."

> `[if: flag.port_appointed == 'opp']` **Caio Mertens:** "Odel has the director's appointment. He's prepared to discuss the ceiling. He still wants to see the district terms."

> `[if: flag.port_appointed != 'opp' && flag.port_staff_decision == 'confirmed']` **Caio Mertens:** "Odel knows which of his people qualified and that the board chose the director. He'll talk to his bench when he sees the ceiling."

> `[if: flag.opp_price_1 == 1 && flag.port_appointed != 'opp' && flag.port_staff_decision != 'confirmed']` **Caio Mertens:** "Odel sent the names. He's still waiting for an appointment he can take back to the bench."

→ terms

## terms

1. **"Restore district funds and publish every allocation."** `[flag: term_districts = public]` `[pm opinion +1]`
   ↳ > **Pelan Avros:** "I’ll tell them what they can ask for and where the decision will be posted."
   ↳ > **Caio Mertens:** "The transport delegates will want to see the list before their council votes. I'll give Livia the request they filed."
2. **"Leave the requests with the benches."** `[flag: term_districts = private]` `[opp opinion +1]`
   ↳ > **Caio Mertens:** "They will want to see that in the text before they put their names down."
3. **"Keep the money in the national programme."** `[flag: term_districts = national]`
   ↳ > **Pelan Avros:** "Then have Education answer him through the ordinary office."
4. **"What has the bench already heard from me?"** `[once]` `→ terms`
   ↳ `[if: flag.amendments == 1]` > **Pelan Avros:** "I told them you would restore district funds and publish the allocations. Some have already asked their mayors for estimates."
   ↳ `[if: flag.amendments == 2]` > **Pelan Avros:** "I told them the funds would return and that we'd discuss allocations privately. Some have spoken with the ministries."
   ↳ `[if: flag.amendments == 3]` > **Pelan Avros:** "I told them you wanted the money to stay in the national programme. This senator asked about the school year."
   ↳ `[if: flag.amendments == 4]` > **Pelan Avros:** "You asked me to come back when we had a budget. I told the mayors to hold on to their estimates. This afternoon they'll want an answer."
   ↳ `[if: !flag.amendments]` > **Pelan Avros:** "They've seen the first estimate. They're still waiting for instructions from us."
5. **"What would the opposition need in writing?"** `[once]` `→ terms`
   ↳ > **Caio Mertens:** "'Can our senators put in a request?' That's the first thing they'll ask. Then they'll want to know who signs the letter turning them down."
   ↳ > **Alexander Fontes:** "The Senate can vote a ceiling. A district still needs a line and a signature. I'll keep a space for both in the text."

## freight | The Berth Contract

Mertens keeps one sheet when Avros passes the district papers to the clerk. It is the renewal instruction for the tugs at Katanaí. The board can issue it under the port's existing appropriation.

> **Caio Mertens:** "Odel's pilots want a night boat on the east quay. Fair request. There's a second page. He wants East Quay Towage to get first call on the night work. His brother owns half of it."

> **Alexander Fontes:** "Two firms can do the job. Either can put a boat there by ten. If you want the board to compare their prices, ask for the watch books too. Otherwise you'll only see what each firm charged."

> **Caio Mertens:** "Get the pilots' delegates in today and I can sell them on an open call. It'll take a favour to get them back from the docks before the vote. With his brother on the order Odel says he'll bring more of his bench across today."

1. **"Keep the current rota. I'll count the votes without it."** `[flag: port_service_terms = rota]`
   ↳ Mertens crosses the tugs off his list for the meeting. The board can keep buying night cover from either operator.
2. **"Open the night work to both operators. Collect the watch books."** `[cost: 1 IPI]` `[flag: port_service_terms = open]`
   ↳ Fontes asks the port to invite both bids and retain the signed watch sheets with each invoice. Mertens rings the pilots' delegate himself.
3. **"Give East Quay first call. Tell Odel he can count on my signature."** `[flag: port_service_terms = preference]` `[flag: corruption += 1]`
   ↳ Mertens takes the signed instruction across the corridor. Fontes enters the preference in the board's contract file. The other operator will cover nights East Quay turns down.

## close

⚙️ What the vote will cost or buy, in words (Claude, skeleton; author's direction D4). Mertens says it before the vote screen opens. Must convey: a president who makes the usual small agreements with two or three benches gets more room; one who agrees with nobody gets no more than she has, and then every new thing is paid by cutting another department; one who has also refused the benches what they asked earlier (the port, the districts) will see the ceiling cut; buying most of the benches gets the most room and leaves the most owed. No vote counts and no thresholds. Tone: Mertens counting aloud, practical, not a warning.

> **Caio Mertens:** "We've got a minute before the clerk calls the vote. If we can make two or three ordinary agreements with the benches, we can afford to give several departments a little more money."

⚙️ The graded ceiling, in one line (Claude, skeleton; budget follow-up to D4). Must convey that the room grows bench by bench, not in jumps: each bench brought over is worth roughly one more department raised. No vote counts. Tone: Mertens, a rule of thumb.

> **Caio Mertens:** "As a rule of thumb, each bench you bring over is roughly one more department you can give a raise to."

> **Lara Vento:** "Suppose they all walk out. What do I tell the teachers then?"

> **Caio Mertens:** "If we agree with no one, we're left with the budget we inherited. You want more teachers, say, you'd have to find the money in another department."

> **Caio Mertens:** "Refuse them here after refusing them at the port, and they will cut the ceiling. Even cuts in two departments might only just cover the difference."

A clerk opens the door a crack to see if you are finished. Mertens holds up one finger. She gives him a look that suggests he has done that several times already.

> **Caio Mertens:** "Of course, you could buy most of the benches. That would give you the biggest budget. I'd hate to be the one answering the telephone the following morning."

Avros folds the page with the name of the municipality showing. Mertens buttons his coat. He holds the door while Avros gets up.

→ END
