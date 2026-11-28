---
id: fiscal-accounts
title: "What We Can Give a Date For"
kind: briefing
location: capital
required: true
background: president-office
portraits: [livia, marne]
chapter: 4
turn: 3
---

## opening

Livia has placed cabinet papers at each seat. Yours includes a letter from a regional office. Someone has drawn a line under the words *awaiting further instructions*.

> **Livia Harvan:** "That's the answer they gave last month. This week they're being asked for a date."

> `[if: flag.project1_awarded]` **Tobias Marne:** "One work order has been signed. The regional office can tell people what it covers. I'll ask the contractor which inspection dates they can put in writing."

> `[if: !flag.project1_awarded]` **Tobias Marne:** "The regional office can give people the scope under review. Before they give out a construction date, they need a funded order."

1. **"Prepare a public reply with dates we can substantiate."** `[flag: fiscal_accounts_instruction = public_reply]`
   ? > **Livia Harvan:** "I'll clear the draft against the departments' records before the office issues it."
2. **"Give me a timetable for the orders already authorized."** `[flag: fiscal_accounts_instruction = timetable]`
   ? > **Livia Harvan:** "I'll ask each office for dates it's willing to confirm. The remaining proposals can come to the budget review."
3. **"Keep the present agenda."** `[flag: fiscal_accounts_instruction = current]`
