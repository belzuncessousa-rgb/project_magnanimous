---
id: region-ibira-visitor-ledger
title: "The Visitor Ledger"
kind: briefing
location: ibira
required: false
when: "flag.ibira_tourism == 'cultural'"
background: president-office
portraits: []
chapter: 8
turn: 1
---

## opening

The municipal clerk brings the ledger from the first dates at the cultural centre. She has counted the admissions separately from the guides' receipts. One group chose to give its second booking back.

> **Clerk:** "This is what took place. The second page has the dates we had to cancel."

1. **"Publish the events, cancellations and payments."** `[flag: ibira_tourism_record = published]` `[approval +1 @ ibira]`
   ? The clerk sends the figures to the groups before posting the ledger.
2. **"Bring back the current costs before another season."** `[flag: ibira_tourism_record = review]`
   ? The clerk asks each group whether it wants to take part again.
3. **"Do not renew the programme."** `[flag: ibira_tourism_record = closed]`
   ? The clerk records the end date and settles outstanding payments under the agreement.
