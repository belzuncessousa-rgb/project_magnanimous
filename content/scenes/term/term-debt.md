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

⚙️ Fontes after the vote: the debt schedule, then the green case. Earlier decisions answered for: the Senate's vote (the room, in his first line) and the tone taken with Royce at 2.1. A government that asked for easier terms hears that the board agreed to the longer schedule and halved the amount (engine: TUNING.debt.easedBorrowShare); any other government that draws on the Fund accepts its conditions (`fund_conditions`: a ceiling on new spending and a list of state companies for sale). Who answers for a loan with conditions: Fontes at the mid-term window and the final allocation (the Fund's ceiling on expanded totals, src/game/fund.ts, at 5.1 and 6.2), the second debt decision (`term-debt-second`, 5.1, where the sale list comes due), the Ledger and the Clarion at the end of this turn. No compass: how the debt is carried is economy.

## opening

> `[if: flag.budget_outcome == 'reduced']` **Alexander Fontes:** "We have less room than the inherited schedule. The payments already due go on the first page."

> `[if: flag.budget_outcome == 'flat']` **Alexander Fontes:** "There’s no additional room. Anything new needs an amount we can move from another line."

> `[if: flag.budget_outcome == 'growth']` **Alexander Fontes:** "There’s room for some of the requests. The ministries need to know which ones can wait."

> `[if: flag.budget_outcome == 'large']` **Alexander Fontes:** "They gave us more room than the first estimate. I still need to put the obligations in date order."

Fontes sets the green case aside. On the debt schedule he has marked the next payment in red. There is a separate space for anything you decide to pay off early.

> `[if: flag.no_more_fund]` **Alexander Fontes:** "You asked me in January to leave further borrowing out. The dates here assume we do."

> `[if: done.p2-fund-mission && !flag.no_more_fund && !fiscal.lenders_closed && flag.fund_terms_eased]` **Alexander Fontes:** "The board agreed to the longer schedule Royce recommended. Half the original offer and no new conditions. You can still leave the money with them."

> `[if: done.p2-fund-mission && !flag.no_more_fund && !fiscal.lenders_closed && !flag.fund_terms_eased]` **Alexander Fontes:** "Before you choose a sum, read what comes with it. The Fund wants a ceiling on new spending and a list of state companies for sale at the mid-term review."

> **Alexander Fontes:** "I'll leave the allocations in the green case on your desk for you to sign. The ministers will come for their instructions afterward."

1. **"Keep the existing schedule."** `[flag: debt_policy = 3]`
   ↳ > **Alexander Fontes:** "I’ll leave the dates as they are."
2. **"Direct some of the balance to principal."** `[flag: debt_policy = 1]` `[open: debt]`
3. **"Draw on the Fund offer."** `[show if: done.p2-fund-mission && !flag.no_more_fund && !fiscal.lenders_closed]` `[flag: debt_policy = 2]` `[open: debt]` `[if: !flag.fund_terms_eased]` `[flag: fund_conditions = true]`
   ↳ `[if: flag.fund_terms_eased]` > **Alexander Fontes:** "I'll attach the longer schedule to your copy and send the signed amount to Royce."
   ↳ `[if: !flag.fund_terms_eased]` > **Alexander Fontes:** "I'll enter the draw under the standard conditions. I'll need the sale list when we meet for the mid-term review."
