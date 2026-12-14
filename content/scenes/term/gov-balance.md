---
id: gov-balance
title: "The revised cash estimate"
kind: briefing
location: capital
required: false
chapter: 7
turn: 1
when: "turn == 1 && (done.term-record-review && flag.extra_short && !flag.debt_default && resource.FC < 120)"
background: president-office
portraits: [fontes]
---

## opening

Fontes has crossed a discretionary payment off the quarterly list.

> **Alexander Fontes:** "After the extra order there's too little in reserve for the usual repayment meeting. We're still carrying that principal."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "Separately, we owe money to suppliers. Those invoices are overdue."

> `[if: !flag.arrears]` **Alexander Fontes:** "The ordinary invoices are current. We can wait for the next receipts."

1. **"Leave the principal on schedule."** `[flag: cash_answer = schedule]`
   ↳ > **Alexander Fontes:** "I'll send the current dates to the Fund."
2. **"Put a smaller amount against principal now."** `[show if: resource.FC >= 35 && !flag.arrears]` `[cost: 20 FC]` `[flag: cash_answer = small]`
   ↳ > **Alexander Fontes:** "I'll get a revised balance from the Treasury."

→ END
