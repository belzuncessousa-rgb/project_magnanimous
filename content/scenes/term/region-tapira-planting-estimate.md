---
id: region-tapira-planting-estimate
title: "The Next Planting Estimate"
kind: briefing
location: tapira
required: false
when: "flag.planting_report == 'followup'"
background: president-office
portraits: []
chapter: 7
turn: 2
---

## opening

A producer unfolds a bank letter on the table. The rural workers' representative waits until he finishes reading the date by which the payment is due.

⚙️ The crews of the drought come back (Claude, review round 2 B49): the representative opens on what Lara answered the growers' association at 5.2 (`term-tapira`, `tapira_bailout`). Paid first, carried behind the growers, sent to the banks, or never answered. One line; unset says nothing.

> `[if: flag.tapira_bailout == 'crews_first']` **Representative:** “Two seasons ago the crews were paid on the Friday, before the growers saw a coin. They remember who wrote that order.”

> `[if: flag.tapira_bailout == 'plain']` **Representative:** “Two seasons ago the Treasury carried the growers. The crews are still waiting for that season's back pay.”

> `[if: flag.tapira_bailout == 'refused' || flag.tapira_bailout == 'unanswered']` **Representative:** “Two seasons ago nobody carried anybody. Farms changed hands, and their crews went with the land or went to the city.”

> **Representative:** “That's the date for the loan. When are the people who worked the harvest going to be paid?”

The producer looks at the letter again.

> **Producer:** “If I can renew this, on Friday. I can put that in the application.”

The irrigation engineer places the estimate beside the bank letter. It covers repairs to the public cooperative intake and the connections already on the district's register. Nine credits would cover the listed repairs under the current planting authority. The engineer is waiting for the inspection before she can give a date for the water.

1. **"Approve the listed scope from available authority."** `[cost: 9 FC]` `[flag: tapira_intake_repairs = authorized]`
   ↳ The officer sends the work instruction for the listed connections.
2. **"Defer the measure until after this harvest."** `[flag: tapira_intake_repairs = deferred]`
   ↳ The officer writes the next confirmed review date.
3. **"Decline the proposal."** `[flag: tapira_intake_repairs = declined]`
   ↳ The officer removes the estimate from the pending budget.
