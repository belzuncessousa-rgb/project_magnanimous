---
id: diplomacy-strawberry-terms
title: "Strawberry on the Market Schedule"
kind: briefing
location: capital
required: false
background: president-office
portraits: [aroun, works, kaval]
when: "((chapter == 6 && turn >= 2) || chapter == 7) && (flag.crisis_brain_drain || (chapter == 6 && done.p3-strawberry && flag.initiative.higher_ed && (flag.strawberry_research || flag.tech_partner == 'federation')))"
---

## opening

`[if: flag.crisis_brain_drain && !flag.strawberry_status]` `→ move`

→ agenda

## move | The Offer from Abroad

Martin Works has brought a staffing sheet from Atiaiaba. He turns it sideways so you and Kaval can read it. The two columns list the people on the factory floor and the people in design. Aroun has the foreign offer open beside it.

> `[if: flag.strawberry_trade_review]` **Martin Works:** "In the spring we got the findings of the inquiry you ordered into the dumping claim. Customs confirmed that some of the handsets it examined were sold here below their production cost. I've shown the report to my board. The duties stayed the same."

> `[if: !flag.strawberry_open]` **Martin Works:** "A Moreyan firm has offered us a building, a tax holiday and two hundred visas if we move the design office to Moreya."

> `[if: flag.strawberry_open]` **Martin Works:** "Remember the Arennian firm selling phones here for less than it costs me to make them? They'd like us to move. A building in the Federation, a tax holiday and two hundred visas if we move our design office."

He puts a finger on the first column.

> **Martin Works:** "These people would still assemble phones here. The next models would be designed and tested abroad. When the factory has a problem with a board, it would send the readings to that office."

> `[if: flag.budget.education == 'cut']` **Helena Kaval:** "The university labs are sharing equipment between classes. If we want graduates to fill design posts here, I need more students to have regular time at a bench. I can't get that with the current allocation."

> `[if: flag.budget.education != 'cut' && !flag.initiative.higher_ed]` **Helena Kaval:** "The university is teaching as before. The research programme still has no money for posts. Some of the people I'd send him are the people who keep the labs running now."

> `[if: flag.strawberry_open]` **Martin Works:** "The board looked at three quarters of falling sales before it asked me to bring them an offer. They'll want to know what would change if we stayed."

> `[if: flag.grad_student == 'asked_stay' && flag.initiative.higher_ed]` **Helena Kaval:** "The physics student you asked to stay is working with a supervisor here. She keeps asking when the design office will advertise again. I told her I'd ask you, Martin."

> `[if: flag.grad_student == 'asked_stay' && !flag.initiative.higher_ed]` **Helena Kaval:** "That physics student you spoke to about staying came to see me. She's looking for paid work in a lab. If this office goes, there'll be one fewer place on the list."

> `[if: flag.grad_student == 'come_back']` **Helena Kaval:** "You asked that class to come back with what they learned. Some have written to me about jobs here. I've been waiting until I can send them dates and addresses."

Works folds the staff sheet at the line between the columns.

> **Martin Works:** "The board meets Friday. I still have the offer open. If you see a way for us to keep the design office here, I'd like to take it to them."

1. **"I won't bid against a foreign treasury, Martin. Go with my good wishes."** `[flag: strawberry_status = relocated]` `[works loyalty -1]` `[approval_rv -3 @ tekoku]` `[nf opinion +1]` `→ after-move`
   ↳ > **Martin Works:** "I'll tell the board. We'll need time to speak to the design staff before we set a date. I'll give the factory its own schedule."
2. **"A smaller package: research posts at the university, paid for by the Treasury, if the office stays."** `[cost: 4 FC]` `[flag: strawberry_status = shrunk]` `[kaval loyalty +1]` `[approval_rv -1 @ tekoku]` `→ after-move`
   ↳ > **Martin Works:** "I can keep a smaller design team here if they can use those research posts. I'd like the university to tell me which tests it can take before I show the board the new staffing list."
3. **"Match it. A building, the tax holiday, and the places at the university."** `[cost: 10 FC]` `[flag: strawberry_status = retained]` `[+1 ECON]` `[works loyalty +2]` `[kaval loyalty +1]` `[approval_rv +2 @ tekoku]` `[fontes loyalty -1]` `→ after-move`
   ↳ > **Martin Works:** "I'll recommend that we keep the design office here. If I can take the lease and the tax terms to the board with the university places, I can turn down the other offer on Friday."

## after-move

`[if: flag.strawberry_status != 'relocated' && flag.strawberry_research && flag.initiative.higher_ed]` `→ agenda`

→ END

## agenda

Aroun opens the Federation's proposal at the list of models it would cover. Works checks it against the dates when his factory changes over to its next handsets.

> **Celeste Aroun:** "For a year they'd like to sell their phones here duty-free. We'd still pay duty on every phone we sell there. Their embassy can take changes back to its trade ministry."

> **Martin Works:** "Our suppliers price parts for a whole model run. If imports come in cheaper halfway through, I've already committed to the orders. Could they give us the same access to their shops?"

> `[if: flag.strawberry_research]` **Helena Kaval:** "We can keep the teaching programme under the university agreement with Strawberry. It has its own budget. If the Federation wants to offer training, we can look at those terms separately."

> `[if: !flag.strawberry_research]` **Helena Kaval:** "The university can tell us which training places it can offer. I'd need a separate offer to discuss that with them. This schedule is for imported phones."

1. **"Submit the twelve-month pilot for review as offered."** `[flag: market_access_instruction = offered]`
   ↳ > **Celeste Aroun:** "I'll send the original text back and ask which approvals their ministry needs."
2. **"Ask for a six-month phase-in, reciprocal access and a review at month nine."** `[flag: market_access_instruction = counter]`
   ↳ Aroun notes the dates on the schedule and puts a question beside the provision on Kunasaian exports. She asks Works to check the dates against his next run.
3. **"Ask for a separate university and training agreement."** `[flag: market_access_instruction = sever]`
   ↳ Aroun returns the handset schedule unsigned and asks which training provisions the Federation can carry separately.
4. **"Decline the pilot."** `[flag: market_access_instruction = decline]`
   ↳ Works turns back to the dates his suppliers already use.

→ END
