---
id: term-midterm-allocation
title: "Green Case: Mid-Term Allocation"
kind: briefing
location: capital
required: false
scheduled: true
order: 1
background: president-office
portraits: [fontes]
chapter: 5
turn: 1
---

⚙️ Mid-term allocation (Claude 2026-11-30, author: money should bind). Same rule as the final allocation: a department can be raised only if every remaining turn can pay for it; nothing signed can be lowered. Placeholder prose for ChatGPT.

## opening

> **Alexander Fontes:** "The balance has grown since the first allocation. You can add to a department now if every remaining turn can pay for it. The second project award comes in the autumn and will need its share."

⚙️ R5 skeleton line (Claude, for the writer). Must convey: the Senate ceiling of the first budget still applies at this review, with 5.0 a turn more than it allowed then; what was borrowed and what the tax law changed are counted in it. Tone: Fontes, exact, no drama.

> **Alexander Fontes:** "The Senate's ceiling still stands. This review may go 5.0 a turn above it. The case counts what we borrowed and what the tax law changed."

⚙️ Bench debts (Claude, skeleton). Shown when any whip deal or appeal bought the first ceiling (`bench_debt.any`; one flag per bench, `bench_debt.<party>` = appeal / deal / money / ministry). Must convey: the benches will ask for what they were promised before the final allocation, so keep room for it. Collection itself is a later scene (6.2). Tone: a warning given once, without numbers.

> `[if: flag.bench_debt.any]` **Alexander Fontes:** "The benches that gave us the ceiling will ask for what they were promised before the final allocation. Leave room for it."

1. **"Open the allocation."** `[open: budget-final]` `→ END`
2. **"Keep the balance for the second project."** `[flag: midterm_budget_reserved = true]` `→ END`
   ↳ > **Alexander Fontes:** "I'll leave it uncommitted."
3. **"What could the state sell?"** `[show if: (compass.ECON <= -2 || flag.arrears > 0) && !flag.midterm_sale_heard]` `[flag: midterm_sale_heard = true]` `→ sale`

## sale | What the State Could Sell

⚙️ The sale of one inherited asset (Claude, skeleton; author's direction D4, second budget follow-up; content/assets.json). At most one sale in this sitting; the three assets are the Katanaí port authority, the national power utility and the state development bank. Must convey, in money: the one-time payment, and the income the Treasury gives up every turn from now on; the payment is always less than that income over a full term. Selling moves the economy toward private hands (engine: control.<asset> = private, the private share rises) and -2 ECON. Each sale writes a flag for a consequence scene still to be written: port_authority_sold (the port table and the Zharan berth), utility_sold (household bills in a regional scene, the poorer states first), bank_sold (credit for farmers and small firms). Nationalising something private is out of scope; a later stage may add it here as the reverse choice. Tone: Fontes reading a short list; he neither urges nor warns. Here: the Treasury sitting at 5.1, offered when payments are overdue or the president's economic line is on the market side; the allocation is still open afterwards.

> **Alexander Fontes:** "There is a list of what the state owns and could sell. Three items. Each pays us once and stops paying us after."

> **Alexander Fontes:** "The Katanaí port authority: 40.0 now, against the 3.0 a turn it brings in. The power utility: 65.0 now, against 5.0 a turn. The development bank: 50.0 now, against 4.0 a turn."

> **Alexander Fontes:** "Over a whole term each one earns more than its price. The price arrives today."

1. **"Sell the Katanaí port authority."** `[show if: !flag.port_authority_sold]` `[gain: 40 FC]` `[flag: control.port_authority = private]` `[flag: port_authority_sold = true]` `[-2 ECON]` `→ opening`
   ↳ > **Alexander Fontes:** "40.0 at signature. The 3.0 a turn it paid us stops this month."
2. **"Sell the national power utility."** `[show if: !flag.utility_sold]` `[gain: 65 FC]` `[flag: control.power_utility = private]` `[flag: utility_sold = true]` `[-2 ECON]` `→ opening`
   ↳ > **Alexander Fontes:** "65.0 at signature. The 5.0 a turn it paid us stops this month. The tariff will be theirs to set."
3. **"Sell the state development bank."** `[show if: !flag.bank_sold]` `[gain: 50 FC]` `[flag: control.development_bank = private]` `[flag: bank_sold = true]` `[-2 ECON]` `→ opening`
   ↳ > **Alexander Fontes:** "50.0 at signature. The 4.0 a turn it paid us stops this month. Its loan book goes with it."
4. **"Sell nothing. The state keeps what it owns."** `→ opening`
   ↳ > **Alexander Fontes:** "Then the list goes back in the drawer."
