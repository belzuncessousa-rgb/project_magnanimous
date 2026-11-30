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

1. **"Open the allocation."** `[open: budget-final]`
2. **"Keep the balance for the second project."** `[flag: midterm_budget_reserved = true]`
   ↳ > **Alexander Fontes:** "I'll leave it uncommitted."
