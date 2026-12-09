---
id: institution-tax-notice
title: After the Reform
kind: briefing
location: capital
required: false
when: "flag.tax_reformed || opinion.business <= -3"
background: treasury-office
portraits: [fontes, brandt, livia]
openingCast: []
chapter: 4
turn: 3
---

⚙️ After the reform (economy-market `fiscal-tax-gap`, economy-state `econ-investment-pause`; merged plan 4.3). One Treasury visit with two faces, by what the reform did. The gap: after lower and simpler taxes the Treasury collects less for some turns; Fontes offers a smaller state and a list of what the state could sell. The order book: after higher taxes, or whenever business opinion has fallen well below its rest (also with no reform), Lucia Brandt of the Katanaí Industrial Federation brings her members' postponed orders and asks what the government will do about investment. Fontes guards the Treasury and reads figures first; Brandt wants a rule she can plan on; Livia counts what each answer costs with the benches. Chapter question: which rules will you change, and for whom? The tax law was the rule; here are the people it was for and against.
⚙️ Earlier decisions answered for: the reform chosen at 4.2 (`tax_reformed` 1 progressive / 2 lower and simpler / 3 loopholes; `vote.tax_reform` passed whole or amended), the port's wage form (`port_settlement == 'sectoral'`: Brandt names the scale her members now pay), the operators' floor (`port_concession_extension`). Decisions and who answers: the smaller state (`lean_state`: the unions, Mognagna and Ibira), a sale (`port_authority_sold` at the port table and Zharan's berth, `utility_sold`, `bank_sold`), and at the order book `business_pact` (a five-year rule: no new taxes on investment) / `public_credit` (the state development bank lends where private banks will not; it cannot be offered once the bank is sold) / `confidence_ignored`. Read by the growth engine's confidence term through business opinion, the Katanaí terms (7.2), the final address. Note for the tuning pass: `public_credit` has no growth effect of its own yet (economy-state proposed +0.1% a turn for six turns). Compass: the smaller state -1 ECON, -1 STRUCT; each sale -2 ECON; the five-year rule -1 ECON; public credit +1 ECON; "they'll invest when the customers are there" moves nothing.

## opening

A clerk at the revenue office is helping a man check the date at the top of his return. She finds the form he needs and shows him which box to fill in. On the counter beside you are two sheets from Fontes, his forecast and a list of payments already due.

> `[if: flag.tax_reformed == 1]` **Revenue Clerk:** "People keep asking whether the new schedule applies to income they've already declared. That's the first question I'd put on the notice."

> `[if: flag.tax_reformed == 2]` **Revenue Clerk:** "The company form has changed. Some businesses still have to finish a return for the old period. They need both copies."

> `[if: flag.tax_reformed == 3]` **Revenue Clerk:** "People have brought receipts for deductions they took last year. They need to know which papers the new return asks for and which district office will take them."

> `[if: !flag.tax_reformed]` **Revenue Clerk:** "Nothing has changed on the forms this year. The Minister is upstairs with Mrs. Brandt. They asked me to send you up."

⚙️ The balance in money (Claude, skeleton; budget dossier 7b-6). One Fontes line per reform and per result (passed whole, or passed with amendments at half the rates). Must convey: what the law changes in the Treasury's income each turn, that new revenue does nothing until it is allocated, that a shortfall goes on the overdue list from this month, and how much room the mid-term green case gains or loses (the engine's tax credit: 8.0 / 3.0 / -4.0 a turn, halved when amended). The revenue figures were measured on the quiet line at 4.3 with the D4 rates (+2 points; -2 points and -1 on trade; +1 point): income after interest 39.5 before the reform, 8.8 after the whole tax cut, 25.7 after the amended one; recompute them whenever the rates or the growth engine move. Tone: Fontes, figures first.

> `[if: flag.tax_reformed == 1 && flag.vote.tax_reform == 'passed']` **Alexander Fontes:** "I estimate 25.0 more each turn. The mid-term case shows 8.0 a turn of new room."

> `[if: flag.tax_reformed == 1 && flag.vote.tax_reform != 'passed']` **Alexander Fontes:** "I estimate 12.0 more each turn under the amendment. The case shows 4.0 a turn of new room."

> `[if: flag.tax_reformed == 2 && flag.fiscal_net_turn < 0 && flag.fiscal_shortfall_in <= 1 && !(flag.arrears > 0)]` **Alexander Fontes:** "I marked the first payment we could miss in pencil. At this morning's figures we've got at most one full round of bills covered. A sale buys us time. Cutting the payroll changes what comes due every month."

> `[if: flag.tax_reformed == 2 && flag.vote.tax_reform == 'passed']` **Alexander Fontes:** "We estimate 28.0 a turn less. Unpaid bills go on the overdue list. The case loses 4.0 a turn of room."

> `[if: flag.tax_reformed == 2 && flag.vote.tax_reform != 'passed']` **Alexander Fontes:** "We estimate 12.0 a turn less. Unpaid bills go on the overdue list. The case loses 2.0 a turn of room."

> `[if: flag.tax_reformed == 3 && flag.vote.tax_reform == 'passed']` **Alexander Fontes:** "I estimate 14.0 more each turn. The mid-term case shows 3.0 a turn of new room."

> `[if: flag.tax_reformed == 3 && flag.vote.tax_reform != 'passed']` **Alexander Fontes:** "I estimate 7.0 more each turn under the amendment. The case shows 1.5 a turn of new room."

> `[if: flag.tax_reformed == 1 || flag.tax_reformed == 3]` **Alexander Fontes:** "We'll need a signed allocation to put additional receipts into a department's budget."

> `[if: flag.tax_reformed == 2]` **Alexander Fontes:** "How much we can actually pay depends on today's balance, interest and the ministry bills already due. I've kept those figures separate from the estimate for the cut."

1. **"Give district offices the same instructions."** `[show if: flag.tax_reformed]` `[flag: tax_notice_action = 1]` `→ gap`
   ↳ The clerk writes the filing dates and the counter addresses on a single sheet. She asks for a copy at each district office so people taking the same form there get the same instructions.
2. **"Cost some help for people having trouble filing."** `[show if: flag.tax_reformed]` `[flag: tax_notice_action = 2]` `→ gap`
   ↳ The clerk takes down the offices where people are being sent away at closing. Fontes asks for the cost of keeping those counters open later.
3. **"Bring the first cleared receipts to the budget review."** `[show if: flag.tax_reformed]` `[flag: tax_notice_action = 3]` `→ gap`
   ↳ > **Alexander Fontes:** "I'll put the baseline beside the receipts. Anything still due goes in the forecast."
4. **Go up to the Minister's office** `[show if: !flag.tax_reformed]` `→ order-book`

## gap

`[if: flag.tax_reformed != 2]` `→ order-book`

⚙️ The gap face: the lean-state choice (Claude, skeleton; author's direction D4, economy-market T3 and its review D-b). Only after the lower-and-simpler reform. Must convey: the cut costs revenue now and the economy pays it back over several turns, not at once; until then something has to give. Fontes offers a smaller state: fewer contracts and unfilled posts, for the rest of the term (engine: `flag.lean_state` takes TUNING.resources.leanStateSaving, 6%, off the cost of the state every turn, about 22.0 a turn at this date; recompute the figure at the balance pass). Its price is said plainly and falls on the states that live on federal payrolls (Mognagna, Ibira) and on the unions. The alternative is to keep the state as it is and carry the gap with the balance, a cut department or the overdue list. Compass: lean state is ECON toward the market and STRUCT toward a smaller centre. Tone: Fontes, figures first; no one argues.

Fontes takes you upstairs. The orders coming due are clipped to a page he can remove from the forecast. `[room: fontes]`

> **Alexander Fontes:** "We could cut procurement and payroll to cover part of the shortfall. Leave some positions vacant as people retire and place fewer orders. I put the saving at about 22.0 a turn for the rest of the term."

> **Alexander Fontes:** "Mognagna and Ibira depend more on the federal payroll. A district that has waited for a clerk or a nurse could wait longer. The unions will want to know which posts the ministries are leaving empty."

1. **"Cut procurement and payroll. A smaller state for the rest of the term."** `[flag: lean_state = true]` `[-1 ECON]` `[-1 STRUCT]` `[unions opinion_rv -2]` `[business opinion_rv +1]` `[health -4 @ mognagna, ibira]` `[approval_rv -2 @ mognagna, ibira]` `→ sale`
   ↳ > **Alexander Fontes:** "I'll send the instruction today. The departments can review the posts and orders that haven't been filled. Their existing bills are still due."
2. **"Leave the state as it is. We carry the gap."** `[flag: lean_state = false]` `→ sale`
   ↳ > **Alexander Fontes:** "We'll keep the spending instructions and use the available balance to pay the bills. If cash runs short, I'll bring you the overdue payments."

## sale | What the State Could Sell

⚙️ The sale of one inherited asset (Claude, skeleton; author's direction D4, second budget follow-up; content/assets.json). At most one sale in this sitting; the three assets are the Katanaí port authority, the national power utility and the state development bank. Must convey, in money: the one-time payment, and the income the Treasury gives up every turn from now on; the payment is always less than that income over a full term. Selling moves the economy toward private hands (engine: control.<asset> = private, the private share rises) and -2 ECON. Each sale writes a flag for a consequence scene still to be written: port_authority_sold (the port table and the Zharan berth), utility_sold (household bills in a regional scene, the poorer states first), bank_sold (credit for farmers and small firms). Nationalising something private is out of scope; a later stage may add it here as the reverse choice. Tone: Fontes reading a short list; he neither urges nor warns. Here: the gap face, after the lower-and-simpler reform, whatever was decided about the smaller state.

Fontes sets the list of public holdings beside the payments. Each offer has a price for signature and a line for the income the Treasury would give up.

> `[if: !flag.port_authority_sold && !flag.utility_sold && !flag.bank_sold]` **Alexander Fontes:** "The Katanaí port authority: 40.0 now, against the 3.0 a turn it brings in. The power utility: 65.0 now, against 5.0 a turn. The development bank: 50.0 now, against 4.0 a turn."

> `[if: !flag.port_authority_sold && (flag.utility_sold || flag.bank_sold)]` **Alexander Fontes:** "The Katanaí port authority would pay 40.0 at signature. Keeping it brings the Treasury 3.0 a turn."

> `[if: !flag.utility_sold && (flag.port_authority_sold || flag.bank_sold)]` **Alexander Fontes:** "The power utility would pay 65.0 at signature. Keeping it brings the Treasury 5.0 a turn."

> `[if: !flag.bank_sold && (flag.port_authority_sold || flag.utility_sold)]` **Alexander Fontes:** "The development bank would pay 50.0 at signature. Keeping it brings the Treasury 4.0 a turn."

> `[if: !flag.port_authority_sold || !flag.utility_sold || !flag.bank_sold]` **Alexander Fontes:** "The cash from a sale is available at signature. Over a full term the holding would pay more to the Treasury."

> `[if: flag.port_authority_sold && flag.utility_sold && flag.bank_sold]` **Alexander Fontes:** "The three holdings on this list have already been sold. These are the receipts from those sales."

1. **"Sell the Katanaí port authority."** `[show if: !flag.port_authority_sold]` `[gain: 40 FC]` `[flag: control.port_authority = private]` `[flag: port_authority_sold = true]` `[-2 ECON]` `→ END`
   ↳ > **Alexander Fontes:** "40.0 at signature. The 3.0 a turn it paid us stops this month."
2. **"Sell the national power utility."** `[show if: !flag.utility_sold]` `[gain: 65 FC]` `[flag: control.power_utility = private]` `[flag: utility_sold = true]` `[-2 ECON]` `→ END`
   ↳ > **Alexander Fontes:** "65.0 at signature. The 5.0 a turn it paid us stops this month. The tariff will be theirs to set."
3. **"Sell the state development bank."** `[show if: !flag.bank_sold]` `[gain: 50 FC]` `[flag: control.development_bank = private]` `[flag: bank_sold = true]` `[-2 ECON]` `→ END`
   ↳ > **Alexander Fontes:** "50.0 at signature. The 4.0 a turn it paid us stops this month. Its loan book goes with it."
4. **"Sell nothing. The state keeps what it owns."** `→ END`
   ↳ Fontes puts the list back with the forecast. The balance will include only the income from holdings the state still owns.

## order-book | The Order Book

`[if: !(flag.tax_reformed == 1 || opinion.business <= -3)]` `→ END`

⚙️ The order book face (economy-state, `econ-investment-pause`). Only after the higher taxes, or when business opinion has fallen well below its rest. Lucia Brandt does not threaten; she reads a list of orders her members have postponed and asks for a rule. Fontes says what each answer costs the Treasury. Livia says who in the Senate will hear of it. The first answer changes nothing and is a position.

Lucia Brandt is in the Minister's office with a ledger of her own. Livia has come down from the palace for the same meeting. `[room: brandt livia]`

> **Lucia Brandt:** "Madam President. This is my members' order book. One firm was going to fit out a second warehouse this year. It's told the builder to keep the drawings and wait. I'd like to be able to tell them which tax rules they'll be working under when they pick the phone back up."

> `[if: flag.tax_reformed == 1]` **Lucia Brandt:** "My members can read the new schedule. Some of them are asking whether they should expect another change by the time a warehouse opens."

> `[if: flag.port_settlement == 'sectoral']` **Lucia Brandt:** "And at the port my members now pay a scale the Treasury signed. They would like to know what else is being signed."

> `[if: flag.port_concession_extension]` **Lucia Brandt:** "We agreed to a minimum rate at the port. If you're wondering whether my members would honour another agreement, ask the men what they took home last week."

> **Alexander Fontes:** "A five-year commitment on investment taxes takes no cash from today's balance. It limits what we can ask for in the next budgets."

> `[if: !flag.bank_sold]` **Alexander Fontes:** "If you want the development bank to lend directly, it needs 15.0 in additional capital now. The bank would still have to assess the applications, and repayments would come in over time."

> **Livia Harvan:** "Give them five years and the Capital Party will want the credit. I can already hear the Vanguard asking what we got in return."

1. **"They'll invest when they have customers. Leave the taxes as they are."** `[flag: confidence_ignored = true]`
   ↳ > **Lucia Brandt:** "I'll tell them the schedule stands. The warehouse builder will want to know whether he should keep the crew free. That's between him and the firm."
2. **"A five-year rule: no new taxes on investment. In writing."** `[flag: business_pact = true]` `[business opinion_rv +3]` `[cp opinion_rv +1]` `[cv opinion_rv -1]` `[-1 ECON]`
   ↳ > **Alexander Fontes:** "I'll draft it and bring you the wording. The revenue office will need to be able to say which taxes the commitment covers."
   ↳ > **Lucia Brandt:** "Send me a copy when it's signed. I can take that to the members whose orders are still on hold."
3. **"Where they won't invest, the development bank will lend."** `[show if: !flag.bank_sold]` `[cost: 15 FC]` `[flag: public_credit = true]` `[business opinion -1]` `[cv opinion +1]` `[unions opinion +1]` `[+1 ECON]`
   ↳ > **Alexander Fontes:** "I'll put the 15.0 into the bank's capital. Its loan officers can tell firms which applications they can take."
   ↳ > **Lucia Brandt:** "Ask about the women making uniforms in Mognagna. They can make them as cheaply as anybody in the capital. It's getting a lorry there and back on time that worries the bank."
   ↳ > **Lucia Brandt:** "Some of my members lend to the same firms. I'll tell them to expect the development bank to take applications."

→ END
