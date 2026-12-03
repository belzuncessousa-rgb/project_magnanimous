---
id: institution-tax-notice
title: After the Reform
kind: briefing
location: capital
required: false
when: "flag.tax_reformed || opinion.business <= -3"
background: treasury-office
portraits: [fontes, brandt, livia]
chapter: 4
turn: 3
---

⚙️ After the reform (economy-market `fiscal-tax-gap`, economy-state `econ-investment-pause`; merged plan 4.3). One Treasury visit with two faces, by what the reform did. The gap: after lower and simpler taxes the Treasury collects less for some turns; Fontes offers a smaller state and a list of what the state could sell. The order book: after higher taxes, or whenever business opinion has fallen well below its rest (also with no reform), Lucia Brandt of the Katanaí Industrial Federation brings her members' postponed orders and asks what the government will do about investment. Fontes guards the Treasury and reads figures first; Brandt wants a rule she can plan on; Livia counts what each answer costs with the benches. Chapter question: which rules will you change, and for whom? The tax law was the rule; here are the people it was for and against.
⚙️ Earlier decisions answered for: the reform chosen at 4.2 (`tax_reformed` 1 progressive / 2 lower and simpler / 3 loopholes; `vote.tax_reform` passed whole or amended), the port's wage form (`port_settlement == 'sectoral'`: Brandt names the scale her members now pay), the operators' floor (`port_concession_extension`). Decisions and who answers: the smaller state (`lean_state`: the unions, Mognagna and Ibira), a sale (`port_authority_sold` at the port table and Zharan's berth, `utility_sold`, `bank_sold`), and at the order book `business_pact` (a five-year rule: no new taxes on investment) / `public_credit` (the state development bank lends where private banks will not; it cannot be offered once the bank is sold) / `confidence_ignored`. Read by the growth engine's confidence term through business opinion, the Katanaí terms (7.2), the final address. Note for the tuning pass: `public_credit` has no growth effect of its own yet (economy-state proposed +0.1% a turn for six turns). Compass: the smaller state -1 ECON, -1 STRUCT; each sale -2 ECON; the five-year rule -1 ECON; public credit +1 ECON; "they'll invest when the customers are there" moves nothing.

## opening

A clerk at the revenue office has put two sample forms on the counter. She helps a man work out which filing period his papers cover before she comes over to greet you.

> `[if: flag.tax_reformed == 1]` **Revenue Clerk:** "People keep asking whether the new schedule applies to income they've already declared. That's the first question I'd put on the notice."

> `[if: flag.tax_reformed == 2]` **Revenue Clerk:** "The company form has changed. Some businesses still have to finish a return for the old period. They need both copies."

> `[if: flag.tax_reformed == 3]` **Revenue Clerk:** "The people who received a notice want to know where to bring the supporting records."

> `[if: !flag.tax_reformed]` **Revenue Clerk:** "Nothing has changed on the forms this year. The Minister is upstairs with Mrs. Brandt. They asked me to send you up."

⚙️ The balance in money (Claude, skeleton; budget dossier 7b-6). One Fontes line per reform and per result (passed whole, or passed with amendments at half the rates). Must convey: what the law changes in the Treasury's income each turn, that new revenue does nothing until it is allocated, that a shortfall goes on the overdue list from this month, and how much room the mid-term green case gains or loses (the engine's tax credit: 8.0 / 3.0 / -4.0 a turn, halved when amended). The revenue figures were measured on the quiet line at 4.3 with the D4 rates (+2 points; -2 points and -1 on trade; +1 point): income after interest 39.5 before the reform, 8.8 after the whole tax cut, 25.7 after the amended one; recompute them whenever the rates or the growth engine move. Tone: Fontes, figures first.

> `[if: flag.tax_reformed == 1 && flag.vote.tax_reform == 'passed']` **Alexander Fontes:** "The new schedule brings in about 25.0 more each turn. It does nothing until it is allocated. The mid-term case will show 8.0 a turn of new room."

> `[if: flag.tax_reformed == 1 && flag.vote.tax_reform != 'passed']` **Alexander Fontes:** "The amended schedule brings in about 12.0 more each turn. It does nothing until it is allocated. The mid-term case will show 4.0 a turn of new room."

> `[if: flag.tax_reformed == 2 && flag.vote.tax_reform == 'passed']` **Alexander Fontes:** "From this month revenue falls by about 28.0 a turn. After interest that leaves about 9.0 a turn for departments that cost 23.0 today. What we cannot pay goes on the overdue list, and the mid-term case loses 4.0 a turn of room."

> `[if: flag.tax_reformed == 2 && flag.vote.tax_reform != 'passed']` **Alexander Fontes:** "The smaller cut costs about 12.0 a turn. After interest that leaves about 26.0 a turn for the departments. Anything they are owed above that goes on the overdue list, and the mid-term case loses 2.0 a turn of room."

> `[if: flag.tax_reformed == 3 && flag.vote.tax_reform == 'passed']` **Alexander Fontes:** "Closing the loopholes brings in about 14.0 more each turn. It does nothing until it is allocated. The mid-term case will show 3.0 a turn of new room."

> `[if: flag.tax_reformed == 3 && flag.vote.tax_reform != 'passed']` **Alexander Fontes:** "The amended text brings in about 7.0 more each turn. It does nothing until it is allocated. The mid-term case will show 1.5 a turn of new room."

1. **"Give district offices the same instructions."** `[show if: flag.tax_reformed]` `[flag: tax_notice_action = 1]` `→ gap`
   ↳ The clerk puts the dates and the office addresses on one sheet for the district counters.
2. **"Cost some help for people having trouble filing."** `[show if: flag.tax_reformed]` `[flag: tax_notice_action = 2]` `→ gap`
   ↳ Fontes asks which offices have the longest waits and what it would cost to give them more hours.
3. **"Bring the first cleared receipts to the budget review."** `[show if: flag.tax_reformed]` `[flag: tax_notice_action = 3]` `→ gap`
   ↳ > **Alexander Fontes:** "I'll put the baseline beside the receipts. Anything still due goes in the forecast."
4. **Go up to the Minister's office** `[show if: !flag.tax_reformed]` `→ order-book`

## gap

`[if: flag.tax_reformed != 2]` `→ order-book`

⚙️ The gap face: the lean-state choice (Claude, skeleton; author's direction D4, economy-market T3 and its review D-b). Only after the lower-and-simpler reform. Must convey: the cut costs revenue now and the economy pays it back over several turns, not at once; until then something has to give. Fontes offers a smaller state: fewer contracts and unfilled posts, for the rest of the term (engine: `flag.lean_state` takes TUNING.resources.leanStateSaving, 6%, off the cost of the state every turn, about 22.0 a turn at this date; recompute the figure at the balance pass). Its price is said plainly and falls on the states that live on federal payrolls (Mognagna, Ibira) and on the unions. The alternative is to keep the state as it is and carry the gap with the balance, a cut department or the overdue list. Compass: lean state is ECON toward the market and STRUCT toward a smaller centre. Tone: Fontes, figures first; no one argues.

> **Alexander Fontes:** "The cut costs us revenue now. The economy pays it back over several turns, if it pays it back. Until then the gap is ours."

> **Alexander Fontes:** "There is one more line I can move. Procurement and payroll. Fewer contracts, and posts left unfilled as people retire. It saves about 22.0 a turn for the rest of the term."

> **Alexander Fontes:** "Mognagna and Ibira live on those payrolls more than the other states. The unions will say so before I finish this sentence."

1. **"Cut procurement and payroll. A smaller state for the rest of the term."** `[flag: lean_state = true]` `[-1 ECON]` `[-1 STRUCT]` `[unions opinion_rv -2]` `[business opinion_rv +1]` `[health -4 @ mognagna, ibira]` `[approval_rv -2 @ mognagna, ibira]` `→ sale`
   ↳ > **Alexander Fontes:** "I'll send the instruction to every department today. It applies from this turn."
2. **"Leave the state as it is. We carry the gap."** `[flag: lean_state = false]` `→ sale`
   ↳ > **Alexander Fontes:** "Then the gap comes out of the balance. When the balance is gone it goes on the overdue list."

## sale | What the State Could Sell

⚙️ The sale of one inherited asset (Claude, skeleton; author's direction D4, second budget follow-up; content/assets.json). At most one sale in this sitting; the three assets are the Katanaí port authority, the national power utility and the state development bank. Must convey, in money: the one-time payment, and the income the Treasury gives up every turn from now on; the payment is always less than that income over a full term. Selling moves the economy toward private hands (engine: control.<asset> = private, the private share rises) and -2 ECON. Each sale writes a flag for a consequence scene still to be written: port_authority_sold (the port table and the Zharan berth), utility_sold (household bills in a regional scene, the poorer states first), bank_sold (credit for farmers and small firms). Nationalising something private is out of scope; a later stage may add it here as the reverse choice. Tone: Fontes reading a short list; he neither urges nor warns. Here: the gap face, after the lower-and-simpler reform, whatever was decided about the smaller state.

> **Alexander Fontes:** "There is a list of what the state owns and could sell. Three items. Each pays us once and stops paying us after."

> **Alexander Fontes:** "The Katanaí port authority: 40.0 now, against the 3.0 a turn it brings in. The power utility: 65.0 now, against 5.0 a turn. The development bank: 50.0 now, against 4.0 a turn."

> **Alexander Fontes:** "Over a whole term each one earns more than its price. The price arrives today."

1. **"Sell the Katanaí port authority."** `[show if: !flag.port_authority_sold]` `[gain: 40 FC]` `[flag: control.port_authority = private]` `[flag: port_authority_sold = true]` `[-2 ECON]` `→ END`
   ↳ > **Alexander Fontes:** "40.0 at signature. The 3.0 a turn it paid us stops this month."
2. **"Sell the national power utility."** `[show if: !flag.utility_sold]` `[gain: 65 FC]` `[flag: control.power_utility = private]` `[flag: utility_sold = true]` `[-2 ECON]` `→ END`
   ↳ > **Alexander Fontes:** "65.0 at signature. The 5.0 a turn it paid us stops this month. The tariff will be theirs to set."
3. **"Sell the state development bank."** `[show if: !flag.bank_sold]` `[gain: 50 FC]` `[flag: control.development_bank = private]` `[flag: bank_sold = true]` `[-2 ECON]` `→ END`
   ↳ > **Alexander Fontes:** "50.0 at signature. The 4.0 a turn it paid us stops this month. Its loan book goes with it."
4. **"Sell nothing. The state keeps what it owns."** `→ END`
   ↳ > **Alexander Fontes:** "Then the list goes back in the drawer."

## order-book | The Order Book

`[if: !(flag.tax_reformed == 1 || opinion.business <= -3)]` `→ END`

⚙️ The order book face (economy-state, `econ-investment-pause`). Only after the higher taxes, or when business opinion has fallen well below its rest. Lucia Brandt does not threaten; she reads a list of orders her members have postponed and asks for a rule. Fontes says what each answer costs the Treasury. Livia says who in the Senate will hear of it. The first answer changes nothing and is a position.

Lucia Brandt is in the Minister's office with a ledger of her own. Livia has come down from the palace for the same meeting.

> **Lucia Brandt:** "Madam President. This is my members' order book. Eleven of them have put off a machine, a warehouse or a ship this year. None of them has said so in public. I am saying it here instead."

> `[if: flag.tax_reformed == 1]` **Lucia Brandt:** "The new schedule takes more from what a firm keeps to build with. They can pay it. What they cannot do is guess the next one."

> `[if: flag.port_settlement == 'sectoral']` **Lucia Brandt:** "And at the port my members now pay a scale the Treasury signed. They would like to know what else is being signed."

> `[if: flag.port_concession_extension]` **Lucia Brandt:** "My members kept their word at the port. They paid the floor. I say that so you know they are not the kind who walk away."

> **Alexander Fontes:** "A promise not to tax costs nothing this year and binds the next three budgets. Lending through the development bank costs about 15.0 now and comes back slowly, if it comes back."

> **Livia Harvan:** "The Capital Party will read a five-year rule as theirs. The Vanguard will read it as a surrender. Both will say so."

1. **"They'll invest when the customers are there. The schedule stands and so do I."** `[flag: confidence_ignored = true]`
   ↳ > **Lucia Brandt:** "Then I'll tell them the President is confident. They will ask me what I am."
2. **"A five-year rule: no new taxes on investment. In writing."** `[flag: business_pact = true]` `[business opinion_rv +3]` `[cp opinion_rv +1]` `[cv opinion_rv -1]` `[-1 ECON]`
   ↳ > **Lucia Brandt:** "In writing. Then some of these orders go back in the book this month."
   ↳ > **Alexander Fontes:** "I'll draft it. I'd like it noted that I was asked."
3. **"Where they won't invest, the development bank will lend."** `[show if: !flag.bank_sold]` `[cost: 15 FC]` `[flag: public_credit = true]` `[business opinion -1]` `[cv opinion +1]` `[unions opinion +1]` `[+1 ECON]`
   ↳ > **Alexander Fontes:** "15.0 to the bank's capital this month. It will lend to the firms the others turned down, and to some they did not."
   ↳ > **Lucia Brandt:** "So the state becomes my members' competitor for their own customers. I'll report that as you said it."

→ END
