---
id: institution-tax-notice
title: The First Notice
kind: briefing
location: capital
required: false
when: "flag.tax_reformed"
background: treasury-office
portraits: [fontes]
chapter: 4
turn: 3
---

## opening

A clerk at the revenue office has put two sample forms on the counter. She helps a man work out which filing period his papers cover before she comes over to greet you.

> `[if: flag.tax_reformed == 1]` **Revenue Clerk:** "People keep asking whether the new schedule applies to income they've already declared. That's the first question I'd put on the notice."

> `[if: flag.tax_reformed == 2]` **Revenue Clerk:** "The company form has changed. Some businesses still have to finish a return for the old period. They need both copies."

> `[if: flag.tax_reformed == 3]` **Revenue Clerk:** "The people who received a notice want to know where to bring the supporting records."

1. **"Give district offices the same instructions."** `[flag: tax_notice_action = 1]`
   ↳ The clerk puts the dates and the office addresses on one sheet for the district counters.
2. **"Cost some help for people having trouble filing."** `[flag: tax_notice_action = 2]`
   ↳ Fontes asks which offices have the longest waits and what it would cost to give them more hours.
3. **"Bring the first cleared receipts to the budget review."** `[flag: tax_notice_action = 3]`
   ↳ > **Alexander Fontes:** "I'll put the baseline beside the receipts. Anything still due goes in the forecast."
