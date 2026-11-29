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

He writes down the name of the municipality and puts down the telephone.

> **Pelan Avros:** "I have a senator asking about two closed classrooms. Your people can give the municipality a date even if the answer is no."

> `[if: flag.port_appointed == 'opp']` **Caio Mertens:** "Odel has the director's appointment. He's prepared to discuss the ceiling. He still wants to see the district terms."

> `[if: flag.port_appointed != 'opp' && flag.port_staff_decision == 'confirmed']` **Caio Mertens:** "Odel saw which department candidates cleared. He knows the director was the board's choice. He'll talk to his bench when he sees the ceiling."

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
   ↳ `[if: !flag.amendments]` > **Pelan Avros:** "They've seen the first estimate. They're still waiting for instructions from us."
5. **"What would the opposition need in writing?"** `[once]` `→ terms`
   ↳ > **Caio Mertens:** "Can our senators submit requests? That's the first question. If they can, they'll ask who signs the refusal."
   ↳ > **Alexander Fontes:** "The Senate can vote a ceiling. A district still needs a line and a signature. I'll keep a space for both in the text."

## close

Avros folds the page with the name of the municipality showing. Mertens takes his coat from the back of the chair.

→ END
