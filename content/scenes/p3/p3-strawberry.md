---
id: p3-strawberry
title: Strawberry
kind: conditional
location: atiaiaba
token: education
portraits: [works, kaval]
background: factory-floor
chapter: 3
turn: 3
scheduled: true
---

## opening

Martin Works meets you and Helena Kaval at Strawberry's main factory in Atiaiaba. Works is in his fifties. He worked as an engineer before running Kunasai's largest electronics company and has donated to the Capital Party. He puts on a blue coat over his suit and fetches two more for you and Kaval.

At the end of the line a young engineer has taken a handset out of its tray and connected it to a test bench. Works waits while she checks a reading.

> **Graduate engineer:** "We keep a few back from every run. If we get the same fault twice, I send the readings to the design office. They've got a bench like this upstairs. They can tell us whether to change the board or look at the line."

Works leads you over to a table. He takes a second phone out of its box and sets it beside a Strawberry handset.

> **Martin Works:** "The shop across the road sells this one for less than it costs me to make ours. I think some Arennian and Zharani suppliers are selling below their own costs to get the market. I have our figures and the prices at the shops. Customs would need to look at their figures."

Kaval picks up the two phones and hands them to the engineer.

> **Helena Kaval:** "Which one would you buy?"

> **Graduate engineer:** "I bought that one in March."

She points to the imported handset. Works laughs.

> **Martin Works:** "Did you at least ask about the staff discount?"

> **Graduate engineer:** "I did. It was still a week's pay cheaper across the road. And if they drop the evening run here, that's the week I lose every month."

> "Has anyone told you they're dropping it?"

> **Graduate engineer:** "No. We usually get next month's shifts on the fifteenth. We're four days late already."

> **Martin Works:** "I'm asking for a higher import tax on finished phones for five years. I'd also like more engineering graduates to be able to work here. We can train them on the line once they're here."

> `[if: flag.grad_student == 'asked_stay' && flag.initiative.higher_ed]` **Helena Kaval:** "You asked a class of mine to stay. The student from Mognagna took the grant and turned down the lab in Moreya. She asked me if Strawberry takes applications from researchers on her programme."

> `[if: flag.grad_student == 'asked_stay' && !flag.initiative.higher_ed]` **Helena Kaval:** "You asked a class of mine to stay. The student from Mognagna wanted to know which labs here pay enough to live on. I had very few names to give her."

> `[if: flag.grad_student == 'come_back']` **Helena Kaval:** "You told that class to learn what they could abroad and come back. They ask what work they can apply for here. This is one of the places I can give them."

> `[if: flag.veldmoor_exchange == 'accepted']` **Helena Kaval:** "Veldmoor's Academy has chosen its twenty researchers. Mr Works had offered work to four of them. I'd like them to have somewhere to bring what they learn."

> `[if: flag.zharan_financing]` **Martin Works:** "I read about the memorandum with the Zharani bank. Some of the handsets on my list come from their country. Will that affect whether your officials can look at the invoices?"

→ questions

## questions

1. **"How many jobs depend on Strawberry?"** `[once]` `→ questions`
   ↳ > **Martin Works:** "Eleven thousand here. Our suppliers in Tekoku and Ibicuí employ about thirty thousand between them. Some, like the company that moulds our cases, rely on us for most of their orders."
2. **"Helena, what do you think?"** `[once]` `→ questions`
   ↳ > **Helena Kaval:** "A tariff can give the factory time, and shops may pass the higher price on to customers. A university agreement could give his engineers access to a lab and give our graduates paid work. The partners would have to agree on who supplies the equipment and who can use the results."
   ↳ > **Martin Works:** "I can give them time on the test benches. We'd have to work out what hours we can spare during a production run."
3. **"What would the Federation and Zharan say?"** `[once]` `→ questions`
   ↳ > **Martin Works:** "Both would ask why we're putting up their prices. Last time an importer lost a contract here, its embassy rang in the morning. I'd expect both embassies to ring this time."
4. **"Here's my answer."** `→ decide`

## decide

1. **"A five-year import tax on foreign phones."** `[tax trade +1%]` `[approval_rv +3 @ tekoku]` `[federation relation -1]` `[zharan relation -1]` `[works loyalty +3]` `[+1 IDEN]` `[+1 ECON]` `[flag: strawberry_protected = true]`
   ↳ > **Martin Works:** "Thank you. I can plan the next run with those five years in mind."
   ↳ > **Helena Kaval:** "When you know which posts you're opening, send me the list. We can discuss training separately with the university."
2. **"No tariff. A research partnership with the universities instead."** `[show if: flag.initiative.higher_ed || flag.initiative.ballistics_institute]` `[works loyalty +1]` `[kaval loyalty +2]` `[approval_rv +1 @ tekoku]` `[flag: strawberry_research = true]`
   ↳ Works sets the imported handset back in its box.
   ↳ > **Martin Works:** "I'll send my design people to Minister Kaval. We can bring a list of the tests we'd like to run and the time we'd need from the laboratory."
3. **"The market stays open. Strawberry will have to compete."** `[-1 ECON]` `[federation relation +1]` `[zharan relation +1]` `[works loyalty -3]` `[approval -2 @ tekoku]` `[flag: strawberry_open = true]`
   ↳ Works turns the Strawberry handset over and looks at the model number.
   ↳ > **Martin Works:** "I'll take this back to the board. We'll have to go through the next run and decide which models we can still make at those prices."
4. **"I want the dumping claim investigated. Bring me the findings."** `[flag: strawberry_trade_review = true]`
   ↳ > **Martin Works:** "I'll send Customs our invoices. I still have to set next year's production in the meantime."
   ↳ > **Helena Kaval:** "I'll ask them to compare the import prices and the suppliers' costs on the shipments they can verify."

## close

The graduate engineer takes the tested handset out of the bench clamp. Works steps aside to let her take the tray back to the line.

1. **Leave the factory**

→ END
