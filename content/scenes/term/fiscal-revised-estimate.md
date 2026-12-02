---
id: fiscal-revised-estimate
title: "The Revised Estimate"
kind: briefing
location: capital
required: true
background: president-office
portraits: [fontes, livia]
chapter: 5
turn: 1
follows: term-midterm-allocation   # merged by meeting (revision, December 2026): Fontes's revised estimate is the last page of the same Treasury sitting (it was a required stop of its own at 5.2)
---

## opening

Fontes holds the expenditure summary upright while an assistant takes the other copies around the table. He sets it flat when she reaches your chair.

> **Alexander Fontes:** "The left column is what we expected. The right is what has cleared. I've put the existing commitments ahead of any work that's still under consideration."

> `[if: flag.constitution.finance == 'retention']` **Alexander Fontes:** "The states now keep their larger share at collection. The federal estimate uses the receipts that will reach our account. The signed payments are still due on their dates."

> `[if: flag.constitution.finance == 'equalization']` **Alexander Fontes:** "The protected state payments are on their own schedule. We can review the remaining receipts for new starts when those commitments are covered."

> `[if: flag.budget_outcome == 'reduced']` **Alexander Fontes:** "The Senate gave us less room in the first ceiling. I want to see what remains after the signed payments before we give departments any more start dates."

> `[if: flag.budget_outcome == 'growth' || flag.budget_outcome == 'large']` **Alexander Fontes:** "The Senate approved room for some of the new requests. I still want the dates of the actual receipts against each start."

> **Livia Harvan:** "Put any item that needs a vote on the last page. The responsible office can see which decision is still ahead of them."

1. **"Protect the schedule of existing obligations."** `[flag: fiscal_estimate_instruction = protect]`
   ↳ > **Alexander Fontes:** "I'll ask the departments which proposed starts can wait and bring you any gap I can't cover."
2. **"Find a lawful transfer for the pending capital priority."** `[show if: flag.great_project >= 1 && !flag.project1_awarded && FC > 0]` `[flag: fiscal_estimate_instruction = transfer_review]`
   ↳ > **Livia Harvan:** "Bring me the source, the amount, and the authorization each office would need."
3. **"Keep the available balance in reserve."** `[show if: FC > 0]` `[flag: fiscal_estimate_instruction = reserve]`
   ↳ > **Alexander Fontes:** "I'll carry that balance into the final forecast before we agree another start date."
