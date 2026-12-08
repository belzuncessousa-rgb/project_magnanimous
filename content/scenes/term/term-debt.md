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

Fontes brings a green case to your office. He sets it at the edge of the desk and opens a separate folder. The first page is the debt schedule, with the next instalment marked in red.

> `[if: flag.budget_deferred && !flag.budget_vote_returned]` **Alexander Fontes:** "We're still waiting for the Senate to set a ceiling. In the meantime we owe this instalment. I've worked out what each ministry can spend under the present rules. That's in the green case."

> `[if: flag.budget_outcome == 'reduced' && (!flag.budget_deferred || flag.budget_vote_returned)]` **Alexander Fontes:** "The Senate left us less room than the inherited budget. I've set aside the payments already due before pricing the ministry requests."

> `[if: flag.budget_outcome == 'flat' && (!flag.budget_deferred || flag.budget_vote_returned)]` **Alexander Fontes:** "The ceiling is unchanged. The payments are still due, so anything new needs a saving on another line."

> `[if: flag.budget_outcome == 'growth' && (!flag.budget_deferred || flag.budget_vote_returned)]` **Alexander Fontes:** "The new ceiling leaves room for some of the requests after we set aside the payments. The ministries will need to know which ones can go ahead."

> `[if: flag.budget_outcome == 'large' && (!flag.budget_deferred || flag.budget_vote_returned)]` **Alexander Fontes:** "The Senate gave us more room than the first estimate. We have a choice about how much of it to spend and how much to use to reduce the balance."

Fontes turns to a clean schedule with a blank column for payments against principal.

> `[if: flag.no_more_fund]` **Alexander Fontes:** "You asked me in January to leave further borrowing out. The dates here assume we do."

> `[if: !flag.no_more_fund && fiscal.lenders_closed]` **Alexander Fontes:** "Lenders have closed their books to us for now. The interest already takes too much of our receipts for them to add to the balance."

> `[if: done.p2-fund-mission && !flag.no_more_fund && !fiscal.lenders_closed && flag.fund_terms_eased]` **Alexander Fontes:** "The board agreed to the longer schedule Royce recommended, with no new conditions. It cut the offer's ceiling to half the usual amount."

> `[if: done.p2-fund-mission && !flag.no_more_fund && !fiscal.lenders_closed && !flag.fund_terms_eased]` **Alexander Fontes:** "The board has made its usual offer. If we draw, the standard conditions are a ceiling on new spending and a list of state companies for possible sale at the mid-term review."

> `[if: done.p2-fund-mission && !flag.no_more_fund && !fiscal.lenders_closed]` **Alexander Fontes:** "There's a separate limit on what lenders will advance against our receipts. The amount you can draw is the lower of that limit and the Fund's offer. A draw adds cash now and interest to later budgets."

> **Alexander Fontes:** "If you'd like to pay down the principal, we can put a regular amount in this column. Otherwise we'll keep to the old dates. Either way, I'll need a separate signature for the departments when we open the green case."

1. **"Keep the existing schedule."** `[flag: debt_policy = 3]` `→ END`
   ↳ > **Alexander Fontes:** "I'll keep the dates and leave the extra principal column blank."
2. **"Direct some of the balance to principal."** `[flag: debt_policy = 1]` `[open: debt]` `→ END`
3. **"Draw on the Fund offer."** `[show if: done.p2-fund-mission && !flag.no_more_fund && !fiscal.lenders_closed]` `[flag: debt_policy = 2]` `[open: debt]` `→ draw`

## draw

`[if: !(flag.debt_borrowed_amount > 0)]` `[flag: debt_borrowed = false]` `[flag: debt_policy = 3]` `→ no-draw`

> `[if: flag.fund_terms_eased]` **Alexander Fontes:** "I'll send Royce a copy of the amount we drew. The longer schedule is attached to your copy."

> `[if: !flag.fund_terms_eased]` `[flag: fund_conditions = true]` **Alexander Fontes:** "I'll enter the draw under the standard conditions. I'll bring you the list of possible sales at the mid-term review."

→ END

## no-draw

> **Alexander Fontes:** "I'll let Royce know we're leaving the offer undrawn. Our payment dates stay as they are."

→ END
