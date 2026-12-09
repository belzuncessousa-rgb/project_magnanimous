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

Senator Ana Sollis lays the draft beside a letter from a shopkeeper. The woman has written the date of her next delivery in the margin.

> **Ana Sollis:** "She wants to know when she'd have to take her sign down. She's already paid for the cartons in that delivery, and she's asking which tax notice to use."

> **Owin Dara:** "She can use the same notice she used last time. If the bill passes, the levy goes up and the advertising restrictions come in. We'll have to tell her when the sign comes down and what she owes on the cartons she's already bought."

Sollis turns to the commencement clauses near the end of the draft.

> **Ana Sollis:** "I can ask the benches about the draft as it stands. If you want to give the shops longer, I'd ask Treasury to work out what moving the start would mean for receipts."

1. **"Ask the benches what support this draft has."** `[flag: tobacco_draft_action = seek_support]` `[flag: cp_agriculture_dispute = true]`
   ↳ > **Ana Sollis:** "I'll circulate this version and bring you their answers before anything goes to the clerk."
2. **"Cost a longer transition before we seek support."** `[flag: tobacco_draft_action = cost_transition]`
   ↳ Dara circles both dates for Treasury. Sollis watches him put the cap back on his pen. "Would you mind making those circles on my copy too? I'm the one who has to go back to the shop."
3. **"Leave the bill here."** `[flag: tobacco_draft_action = hold]`
   ↳ Sollis folds the letter.
   ↳ > **Ana Sollis:** "I'll write back to say the current rules still apply."
