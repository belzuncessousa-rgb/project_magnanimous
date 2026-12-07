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

Fontes lifts the last sheet out of the green case. Livia shifts the allocation papers aside to make room for it.

> **Alexander Fontes:** "The dates on the left are when we expect the receipts. The dates on the right are when the bills fall due. The contracts we've signed are entered first. The works still awaiting a decision are underneath."

> `[if: flag.constitution.finance == 'retention']` **Alexander Fontes:** "I've used the new federal share. The states keep the rest at collection, so less reaches this account."

> `[if: flag.constitution.finance == 'equalization']` **Alexander Fontes:** "The protected payments to the states have their own dates in the right column. I've counted them before the proposed starts."

> `[if: flag.budget_outcome == 'reduced']` **Alexander Fontes:** "The lower ceiling the Senate passed still applies. Some of those proposed starts may have to wait even after the receipts come in."

> `[if: flag.budget_outcome == 'growth' || flag.budget_outcome == 'large']` **Alexander Fontes:** "The Senate gave us room for some new work. We can give departments dates once we know which receipts will cover each start."

> **Livia Harvan:** "Mark anything that needs another signature or a Senate vote. Today we're giving Treasury an instruction for the forecast. The money stays where it is."

1. **"Protect the schedule of existing obligations."** `[flag: fiscal_estimate_instruction = protect]`
   ↳ > **Alexander Fontes:** "I'll confirm the dates on the signed work first and ask departments which proposed starts can wait."
2. **"Find a lawful transfer for the pending capital priority."** `[show if: flag.great_project >= 1 && !flag.project1_awarded && FC > 0]` `[flag: fiscal_estimate_instruction = transfer_review]`
   ↳ > **Livia Harvan:** "Check which lines are free, how much they could yield, and whose authority a transfer would need. Bring the figures back before anyone issues an order."
3. **"Keep the available balance in reserve."** `[show if: FC > 0]` `[flag: fiscal_estimate_instruction = reserve]`
   ↳ > **Alexander Fontes:** "I'll carry it forward in the forecast and leave it off the list of proposed starts."
