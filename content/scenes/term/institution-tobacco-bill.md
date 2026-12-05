---
id: institution-tobacco-bill
title: The Bill Sollis Brings
kind: briefing
location: capital
required: false
when: "flag.tobacco_bill_interest"
background: president-office
portraits: [dara]
chapter: 3
turn: 1
---

## opening

Senator Ana Sollis has put her bill on the table beside a letter from a shopkeeper. She leaves the letter open at a paragraph about stock already ordered.

> **Ana Sollis:** "She wants to know when she'd have to take the signs down. She's asking about the cartons she's already paid for, too."

> **Owin Dara:** "This draft restricts tobacco advertising and raises the tobacco tax. The health offices can explain why we want the changes. The shops will need the dates from the final text."

1. **"Ask the benches what support this draft has."** `[flag: tobacco_draft_action = seek_support]` `[flag: cp_agriculture_dispute = true]`
   ↳ > **Ana Sollis:** "I'll give them this version. If anyone asks for a change, I'll bring it back before a text goes to the clerk."
2. **"Cost a longer transition before we seek support."** `[flag: tobacco_draft_action = cost_transition]`
   ↳ Dara marks the two commencement clauses. He asks the Treasury to give him the estimated receipts for each date.
3. **"Leave the bill here."** `[flag: tobacco_draft_action = hold]`
   ↳ > **Ana Sollis:** "I'll tell her the current rules still apply."
