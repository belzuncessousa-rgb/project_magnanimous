---
id: p3-tax-reform
title: Tax Reform
kind: fixed
location: capital
token: treasury
order: 1
portraits: [fontes, mertens, livia]
background: treasury-office
chapter: 4
turn: 2
scheduled: true
---

⚙️ September of Year 2. Fontes explains the tax proposals, Mertens counts the benches and Livia tracks the schedule. `tax_direction` 1 progressive / 2 lower and simpler / 3 modest / 0 none. The tax change applies through the result after the vote. Rates (author's direction D4; budget dossier R9, economy-market T2): progressive +2 points, lower and simpler -2 points domestically and -1 on trade, loopholes +1 point. Amended bills apply half the domestic amount; the amended tax cut leaves trade rates as they were. The mid-term spending changes are +8.0 / -4.0 / +3.0, halved on amendment.

⚙️ Chapter question: which rules will you change, and for whom? The tax law is the one rule of the chapter that every household and every firm meets. Fontes guards the Treasury and wants revenue he can count; Mertens counts benches and is tired; Livia keeps the calendar. Required: it is the turn's one fixed decision. Earlier decisions answered for: the budget votes she bought (`bench_debt.any`: Mertens says the benches that are owed will ask more), the Fund's conditions (`fund_conditions`: Fontes says which direction the Fund will read as compliance). Who answers later: the revenue clerk and Fontes after the reform (`institution-tax-notice`, 4.3: the gap, or the order book with Lucia Brandt), the mid-term green case (5.1), Lucas at the forum when she refused retention and raised taxes, the states at the ballot through their own output. Compass: higher taxes on high incomes and estates +2 ECON, +1 WELF; lower and simpler -2 ECON, -1 WELF; the loopholes and no reform move nothing.

## opening

It is September of your second year. Fontes has asked you to come to the Treasury. Livia sets out three drafts and keeps the Senate calendar in front of her. Mertens takes the chair next to Fontes and looks through the first page of the whip count.

> **Livia Harvan:** "We have time to bring one draft to the Senate. I'd like to go through what it changes before Caio speaks to the benches."

> `[if: flag.port_accounts == 'bargain']` **Livia Harvan:** "Odel just sent his voting list. He’s keeping his end of the port agreement."

> `[if: flag.port_accounts == 'joint' && flag.opp_price_1 == 3 && flag.port_service_terms == 'open']` **Livia Harvan:** "Odel brought up the port appointments again. Now he wants to know why we asked for both orders. He won’t whip this vote for us."

> **Alexander Fontes:** "I have the rate changes on the left and the room each bill would give us in the mid-term budget on the right. That's the spending limit. The cash available to pay the bills depends on what we collect and what we already owe."

> `[if: flag.fiscal_net_turn < 0 && flag.fiscal_shortfall_in <= 7 && !(flag.arrears > 0)]` **Alexander Fontes:** "Look at the payment dates on the back. Even at today's rates we're spending the reserve. If we cut receipts, I need to know which payments we can do without before you send the bill upstairs."

> **Alexander Fontes:** "The higher-income proposal raises taxes on high incomes, large estates and inheritances. Treasury puts the effective domestic increase at two percentage points. The bill would add 8.0 per period to the mid-term spending ceiling."

> **Alexander Fontes:** "The simpler code cuts the domestic rate by two points and the trade rate by one. It would take 4.0 per period off the ceiling. The estimate assumes lower receipts at the outset."

> `[if: flag.fiscal_forecast_turn && flag.fiscal_shortfall_if_reform.d2 <= 2 && flag.fiscal_shortfall_in > 2 && !(flag.arrears > 0)]` **Alexander Fontes:** "I ran the lower rates against the orders we've already signed. If the whole cut passes, we can cover two more rounds of payments at most. That's before any new work."

> **Alexander Fontes:** "Closing the loopholes puts one point on the effective domestic rate. That adds 3.0 per period to the ceiling."

Livia turns the cover sheet over to show what the narrower vote would allow.

> **Livia Harvan:** "If the benches put through an amended text, the domestic changes are half as large. One point up, one down, or half a point up. The trade cut drops out. The changes in spending room would be 4.0 more, 2.0 less, or 1.5 more."

> `[if: flag.coalition.watch.tax_reform.d1 == 'short']` **Livia Harvan:** "The coalition office rang the benches this morning. On the higher rates we've got enough hands for the shorter bill. If you want the full increase, give Caio time to go back round."

> `[if: flag.coalition.watch.tax_reform.d1 == 'fail']` **Livia Harvan:** "The coalition office has the higher rates going down on the first count. Caio will need fresh commitments even to get the amendment through."

> **Caio Mertens:** "Or no reform this year. Congress is tired, and so are we."

Mertens draws the tax calendar towards him.

> **Caio Mertens:** "When do the first payments come in if we pass the bill this month?"

> **Alexander Fontes:** "It depends on the return. A business could be paying at the new rate before we see a thing from the larger estates."

> "So if a minister sees a higher ceiling and places an order straight away, can you pay the supplier?"

> **Alexander Fontes:** "I'd ask to see the delivery date first. We could have authority to buy a year's supplies and still be short when the first invoice comes in."

> **Caio Mertens:** "Would you put that in the note to the benches? Preferably up at the top. They'll have spent it by the time they get to the back."

> `[if: flag.bench_debt.any]` **Caio Mertens:** "And some benches are still owed for the budget. Whatever you choose, they will ask more this time."

> `[if: flag.fund_conditions]` **Alexander Fontes:** "We're still bound by the conditions on last year's loan. The Fund would accept the simpler code. If we raise rates instead, they'll want an explanation."

→ questions

## questions

1. **"How much would each one bring in?"** `[once]` `→ questions`
   ↳ Fontes opens the forecast to the page with the filing periods.
   ↳ > **Alexander Fontes:** "The higher rates raise the most on this estimate. The loophole bill collects some of what current returns leave out. With the cut, the first loss is easier to estimate than the later investment. I'll compare the forecasts with actual receipts once we have a law to collect under."
2. **"Who votes for what, Caio?"** `[once]` `→ questions`
   ↳ > **Caio Mertens:** "The Movement and the Vanguard give me a start on higher taxes. The Capital Party and the Faith and Family Front are more likely to take the cut. On the loopholes I could talk to the Civic Alliance. My bench will ask what else is in the agreement."
   ↳ `[if: compass.ECON <= -3]` > **Caio Mertens:** "I should add: some in the Capital Party now call you 'the best president we never voted for'. Your own bench has heard it. They don't find it funny."
3. **"What does the Fund think?"** `[once]` `→ questions`
   ↳ > **Alexander Fontes:** "They've asked for a simpler code and a clear debt schedule. If we raise rates, they'll want to see what we intend to do with the receipts. I'll give them the text after the Senate settles it."
4. **"Here's what we'll propose."** `→ decide`

## decide

1. **"Higher taxes on high incomes, estates and inheritances."** `[flag: tax_direction = 1]` `[+2 ECON]` `[+1 WELF]` `[cp opinion -2]` `[business opinion -2]` `[cv opinion +1]` `→ vote`
2. **"Lower and simpler taxes, especially for companies."** `[flag: tax_direction = 2]` `[-2 ECON]` `[-1 WELF]` `[cp opinion +2]` `[business opinion +2]` `[pm opinion -1]` `[cv opinion -2]` `→ vote`
3. **"A modest reform: close the loopholes."** `[flag: tax_direction = 3]` `[fontes loyalty +1]` `→ vote`
4. **"No reform this year."** `[flag: tax_direction = 0]` `[fontes loyalty -1]` `→ close`

## vote

Mertens takes the chosen draft and leaves Fontes the other two.

> **Caio Mertens:** "I'll put this text to the benches. We'll know when the votes come back whether we have it whole or with amendments."

1. **Go through the count** `[vote: tax_reform]` `→ result`

## result | The Result

1. **The reform passes** `[show if: flag.vote.tax_reform == 'passed']` `→ applied`
2. **It passes with amendments** `[show if: flag.vote.tax_reform == 'watered']` `→ applied-half`
3. **It fails** `[show if: flag.vote.tax_reform != 'passed' && flag.vote.tax_reform != 'watered']` `[fontes loyalty -1]` `[flag: tax_failed = true]` `→ close`
   ↳ > **Caio Mertens:** "It failed. The clerk will file the count. Treasury can keep using the current rates."

## applied

1. **Read Fontes's note on what changes** `[show if: flag.tax_direction == 1]` `[tax domestic +2%]` `[approval_rv -2 @ tekoku, ibicui]` `[approval_rv +2 @ mognagna, ibira]` `[flag: tax_reformed = 1]` `→ close`
   ↳ > **Alexander Fontes:** "The two-point domestic increase goes into the filing schedule. I'll put the extra 8.0 of spending room into the mid-term case. We'll check receipts as the returns come in."
2. **Read Fontes's note on what changes** `[show if: flag.tax_direction == 2]` `[tax domestic -2%]` `[tax trade -1%]` `[federation relation +1]` `[flag: tax_reformed = 2]` `→ close`
   ↳ > **Alexander Fontes:** "The full domestic and trade cuts go into the schedule. The ceiling comes down by 4.0. I'll bring you the payments due against the revised cash forecast."
3. **Read Fontes's note on what changes** `[show if: flag.tax_direction == 3]` `[tax domestic +1%]` `[flag: tax_reformed = 3]` `→ close`
   ↳ > **Alexander Fontes:** "The domestic change is one point. I'll have revenue offices put the new rules for the deductions on the form. The ceiling goes up by 3.0."

## applied-half

1. **Read Fontes's note on what changes** `[show if: flag.tax_direction == 1]` `[tax domestic +1%]` `[flag: tax_reformed = 1]` `→ close`
   ↳ > **Alexander Fontes:** "One point on the domestic rate. Treasury can put 4.0 of additional room in the mid-term case."
2. **Read Fontes's note on what changes** `[show if: flag.tax_direction == 2]` `[tax domestic -1%]` `[flag: tax_reformed = 2]` `→ close`
   ↳ > **Alexander Fontes:** "The domestic cut is one point. Customs keeps the current trade rate. The mid-term case loses 2.0 of room."
3. **Read Fontes's note on what changes** `[show if: flag.tax_direction == 3]` `[tax domestic +0.5%]` `[flag: tax_reformed = 3]` `→ close`
   ↳ > **Alexander Fontes:** "Half a point on the domestic rate. The narrower list of deductions goes on the form, and the ceiling gains 1.5."

## close

`[if: flag.tax_direction == 0]` Fontes puts the proposals back in their covers. Livia leaves the tax bill off the Senate calendar.

1. **End the meeting** `[flag: seen_tax_reform = true]`

→ END
