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

⚙️ The balance in money (Claude, skeleton; budget dossier 7b-6). One Fontes line per reform and per result (passed whole, or passed with amendments at half the rates). Must convey: what the law changes in the Treasury's income each turn, that new revenue does nothing until it is allocated, that a shortfall goes on the overdue list from this month, and how much room the mid-term green case gains or loses (the engine's tax credit: 6.0 / 3.0 / -4.0 a turn, halved when amended). The revenue figures were measured on the quiet line at 4.3 (income after interest 39.5 before the reform); recompute them at the balance pass. Tone: Fontes, figures first.

> `[if: flag.tax_reformed == 1 && flag.vote.tax_reform == 'passed']` **Alexander Fontes:** "The new schedule brings in about 42.0 more each turn. It does nothing until it is allocated. The mid-term case will show 6.0 a turn of new room."

> `[if: flag.tax_reformed == 1 && flag.vote.tax_reform != 'passed']` **Alexander Fontes:** "The amended schedule brings in about 21.0 more each turn. It does nothing until it is allocated. The mid-term case will show 3.0 a turn of new room."

> `[if: flag.tax_reformed == 2 && flag.vote.tax_reform == 'passed']` **Alexander Fontes:** "From this month revenue falls by about 48.0 a turn. After interest we are about 8.0 short before any department is paid. What we cannot pay goes on the overdue list, and the mid-term case loses 4.0 a turn of room."

> `[if: flag.tax_reformed == 2 && flag.vote.tax_reform != 'passed']` **Alexander Fontes:** "The smaller cut costs about 21.0 a turn. After interest that leaves about 19.0 a turn for the departments. Anything they are owed above that goes on the overdue list, and the mid-term case loses 2.0 a turn of room."

> `[if: flag.tax_reformed == 3 && flag.vote.tax_reform == 'passed']` **Alexander Fontes:** "Closing the loopholes brings in about 14.0 more each turn. It does nothing until it is allocated. The mid-term case will show 3.0 a turn of new room."

> `[if: flag.tax_reformed == 3 && flag.vote.tax_reform != 'passed']` **Alexander Fontes:** "The amended text brings in about 7.0 more each turn. It does nothing until it is allocated. The mid-term case will show 1.5 a turn of new room."

1. **"Give district offices the same instructions."** `[flag: tax_notice_action = 1]`
   ↳ The clerk puts the dates and the office addresses on one sheet for the district counters.
2. **"Cost some help for people having trouble filing."** `[flag: tax_notice_action = 2]`
   ↳ Fontes asks which offices have the longest waits and what it would cost to give them more hours.
3. **"Bring the first cleared receipts to the budget review."** `[flag: tax_notice_action = 3]`
   ↳ > **Alexander Fontes:** "I'll put the baseline beside the receipts. Anything still due goes in the forecast."
