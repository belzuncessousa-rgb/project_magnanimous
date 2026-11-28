---
id: term-debt
title: "The Schedule Fontes Can Sign"
kind: briefing
location: capital
required: true
scheduled: true
order: 1
background: president-office
portraits: [fontes]
chapter: 2
turn: 3
---

## opening

> `[if: flag.budget_outcome == 'reduced']` **Alexander Fontes:** "We have less room than the inherited schedule. The payments already due go on the first page."

> `[if: flag.budget_outcome == 'flat']` **Alexander Fontes:** "There’s no additional room. Anything new needs an amount we can move from another line."

> `[if: flag.budget_outcome == 'growth']` **Alexander Fontes:** "There’s room for some of the requests. The ministries need to know which ones can wait."

> `[if: flag.budget_outcome == 'large']` **Alexander Fontes:** "They gave us more room than the first estimate. I still need to put the obligations in date order."

> **Alexander Fontes:** "I'll leave the allocations in the green case on your desk for you to sign. The ministers will come for their instructions afterward."

1. **"Keep the existing schedule."** `[flag: debt_policy = 3]`
   ↳ > **Alexander Fontes:** "I’ll leave the dates as they are."
2. **"Direct some of the balance to principal."** `[flag: debt_policy = 1]` `[open: debt]`
3. **"Draw on the Fund offer."** `[show if: done.p2-fund-mission && !flag.no_more_fund]` `[flag: debt_policy = 2]` `[open: debt]`
