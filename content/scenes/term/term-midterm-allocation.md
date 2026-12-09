---
id: term-midterm-allocation
title: "Green Case: Mid-Term Allocation"
kind: briefing
location: capital
required: true
scheduled: true
order: 1
background: president-office
portraits: [fontes]
chapter: 5
turn: 1
follows: term-debt-second   # merged by meeting (revision, December 2026): the Treasury sitting of the mid-term is one meeting: what we owe, then what we fund
---

⚙️ The Treasury sitting of the mid-term, part two: what we fund (merged plan 5.1; part one is `term-debt-second`, played just before with the same minister, so Fontes opens on what was decided there). Required: keeping the balance is the refusal route (`midterm_budget_reserved`, read at 6.2 and by the forecast). Earlier decisions answered for: the Senate's ceiling of 2.2, the benches that sold it (`bench_debt.*`, collected at 6.2 in `party-coalition-calendar`), the Fund's conditions (`fund_conditions`: no department is raised to an expanded total while they run; engine src/game/fund.ts, the same rule at the final allocation), the way to owe chosen a moment ago (`debt_second`).
⚙️ Mid-term allocation (Claude 2026-11-30, author: money should bind). Same rule as the final allocation: a department can be raised only if every remaining turn can pay for it; nothing signed can be lowered. Placeholder prose for ChatGPT.

## district-return

`[if: flag.results_review != 'followup' || !flag.results_health_witness]` `→ opening`

Livia brings in last year's visitor and lays two sheets side by side on the desk.

> **Livia Harvan:** "Here's the original request. The reply came through the district office last week. I asked you back so the President could hear how you read it."

> `[if: flag.results_health_witness == 'nurse']` **Nurse from a Sugar Bay clinic:** "I asked for cover after noon. We can still staff two places in the morning. The ministry has priced one more nursing post for afternoons. Until it can pay for the post, we're still giving out numbers for tomorrow when the morning fills up."

> `[if: flag.results_health_witness == 'administrator']` **District administrator:** "The ministry checked our staffing return and sent back the hours we can cover. We can give the villages the same timetable now. The extra clinic session we asked for is on a separate line. It needs another paid shift."

> `[if: flag.results_health_witness == 'mother']` **Mother from the dry interior:** "I asked about those two streets beyond mine. The payment office says it'll check the addresses at the school on Friday. I took copies of the appointment notice back to the shop for people who haven't had a letter."

Livia sees the visitor out and leaves both sheets beside the green case. Fontes opens his copy of the allocation.

→ opening

## opening

`[if: flag.tax_notice_action == 1]` The first sheet in the green case is the notice from the revenue office. Three districts have stamped their copies. The filing dates match, right down to the last afternoon for corrections.

`[if: flag.tax_notice_action == 2]` Fontes has included the estimate for extra help at the filing counters. The clerk has priced two late afternoons a week at the busiest offices. The space for an approval is empty.

> `[if: flag.tax_notice_action == 3]` **Alexander Fontes:** "You asked for the first receipts under the new law. The left column is what the same offices collected last year. The right is what cleared this time. I've kept the unpaid assessments out of both."

> **Alexander Fontes:** "Before we increase a department's allocation, we need to be able to pay it for the rest of the term. If you want another major project this year, we'll also need cash for the award."

⚙️ R5 skeleton line (Claude, for the writer). Must convey: the Senate ceiling of the first budget still applies at this review, with 5.0 a turn more than it allowed then; what was borrowed and what the tax law changed are counted in it. Tone: Fontes, exact, no drama.

> **Alexander Fontes:** "The Senate let us go up to 5.0 a turn above the ceiling at this review. I’ve already allowed for the loans and the change in tax receipts."

⚙️ The Fund's ceiling (Claude, skeleton; great-powers-debt and economy-state dossiers). Shown while `fund_conditions` holds, also right after a rollover with new credit. Must convey: no department can be raised to an expanded total at this review or the next while the Fund's loan runs; what is already expanded stays; the conditions end when the Fund's share is replaced or repudiated. Tone: Fontes naming a rule he did not write.

> `[if: flag.fund_conditions]` **Alexander Fontes:** "The Fund still has a say in this. You can take a ministry up to the increased rate, but while the loan conditions apply, you can’t give it the full expansion."

⚙️ What was decided a moment ago, in one line by branch (`debt_second`). No line for holding the schedule.

> `[if: flag.debt_second == 'zharan' || flag.debt_second == 'federation']` **Alexander Fontes:** "Our new creditor is taking over the Fund’s share. That means we can drop the Fund’s spending limit."

> `[if: flag.debt_second == 'repudiate' || flag.debt_second == 'suspend']` **Alexander Fontes:** "After this morning's decision there is no Fund ceiling. There is also less to put in the case. The first figures on the economy come next quarter."

> `[if: flag.debt_second == 'bonds']` **Alexander Fontes:** "The bond proceeds go against the Fund's share first. There's no Fund ceiling on this case. We'll see the new interest charge next quarter."

⚙️ Bench debts (Claude, skeleton). Shown when any whip deal or appeal bought the first ceiling (`bench_debt.any`; one flag per bench, `bench_debt.<party>` = appeal / deal / money / ministry). Must convey: the benches will ask for what they were promised before the final allocation, so keep room for it. Collection itself is a later scene (6.2). Tone: a warning given once, without numbers.

> `[if: flag.bench_debt.any]` **Alexander Fontes:** "The benches that gave us the ceiling will ask for what they were promised before the final allocation. Leave room for it."

1. **"Open the allocation."** `[open: budget-final]` `→ END`
2. **"Keep the balance for the second project."** `[flag: midterm_budget_reserved = true]` `→ END`
   ↳ > **Alexander Fontes:** "I'll leave it uncommitted."
3. **"What could the state sell?"** `[show if: (compass.ECON <= -2 || flag.arrears > 0) && !flag.midterm_sale_heard]` `[flag: midterm_sale_heard = true]` `→ sale`

## sale | What the State Could Sell

⚙️ The sale of one inherited asset (Claude, skeleton; author's direction D4, second budget follow-up; content/assets.json). At most one sale in this sitting; the three assets are the Katanaí port authority, the national power utility and the state development bank. Must convey, in money: the one-time payment, and the income the Treasury gives up every turn from now on; the payment is always less than that income over a full term. Selling moves the economy toward private hands (engine: control.<asset> = private, the private share rises) and -2 ECON. Each sale writes a flag for a consequence scene still to be written: port_authority_sold (the port table and the Zharan berth), utility_sold (household bills in a regional scene, the poorer states first), bank_sold (credit for farmers and small firms). Nationalising something private is out of scope; a later stage may add it here as the reverse choice. Tone: Fontes reading a short list; he neither urges nor warns. Here: the Treasury sitting at 5.1, offered when payments are overdue or the president's economic line is on the market side; the allocation is still open afterwards.

> **Alexander Fontes:** "I’ve had offers priced for three of our biggest earners. Before you look at the prices, let me show you what we’d lose in revenue."

> **Alexander Fontes:** "The Katanaí port authority: 40.0 now, against the 3.0 a turn it brings in. The power utility: 65.0 now, against 5.0 a turn. The development bank: 50.0 now, against 4.0 a turn."

> **Lara Vento:** "How many times would those accounts have paid us by the time my successor takes this chair?"

> **Alexander Fontes:** "Keep any one of them for a full term and you’ll earn more than you’d get by selling it. The question is how badly you need the money today."

1. **"Sell the Katanaí port authority."** `[show if: !flag.port_authority_sold]` `[gain: 40 FC]` `[flag: control.port_authority = private]` `[flag: port_authority_sold = true]` `[-2 ECON]` `→ opening`
   ↳ > **Alexander Fontes:** "40.0 at signature. The 3.0 a turn it paid us stops this month."
2. **"Sell the national power utility."** `[show if: !flag.utility_sold]` `[gain: 65 FC]` `[flag: control.power_utility = private]` `[flag: utility_sold = true]` `[-2 ECON]` `→ opening`
   ↳ > **Alexander Fontes:** "65.0 at signature. The 5.0 a turn it paid us stops this month. The tariff will be theirs to set."
3. **"Sell the state development bank."** `[show if: !flag.bank_sold]` `[gain: 50 FC]` `[flag: control.development_bank = private]` `[flag: bank_sold = true]` `[-2 ECON]` `→ opening`
   ↳ > **Alexander Fontes:** "50.0 at signature. The 4.0 a turn it paid us stops this month. Its loan book goes with it."
4. **"Sell nothing. The state keeps what it owns."** `→ opening`
   ↳ > **Alexander Fontes:** "Then the list goes back in the drawer."
