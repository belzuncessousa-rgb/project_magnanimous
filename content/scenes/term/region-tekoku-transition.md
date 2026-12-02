---
id: region-tekoku-transition
title: "The Notice at the Counter"
kind: briefing
location: capital
required: false
when: "flag.tekoku_federal_settlement_effective || flag.tekoku_external_jurisdiction"
background: president-office
portraits: []
chapter: 7
turn: 1
---

## opening

The port clerk calls from the counter. The original notice is in front of her. She reads the authority at the top of the new one.

> `[if: flag.tekoku_federal_settlement_effective]` **Clerk:** "The Tekoku registry has accepted its first application under the settlement. The same federal papers still work at the port. The pension office is paying as before."

> `[if: flag.tekoku_external_jurisdiction == 'independent']` **Clerk:** "The transfer took effect when we opened. The Tekokuan registry started issuing its own passenger papers. The woman who bought her ticket last week was able to use it."

> `[if: flag.tekoku_external_jurisdiction == 'union']` **Clerk:** "The Mondrath desk is open and taking new passenger applications. We've put the old tickets through under the transition schedule."

> `[if: flag.tekoku_external_jurisdiction && flag.tekoku_heritage]` **Clerk:** "The library will send any invoices that fell due under its old grant. The new authority will decide on the next edition."

1. **"Send the confirmed instructions to federal pensions and passenger desks."** `[flag: tekoku_transition_circulated = true]`
   ↳ The clerk gives Amanda a contact for questions on existing pensions and travel papers. The same contact goes on the federal notice.
2. **"File the clerk's account with the agreement."**
   ↳ Amanda files the two copies so the next office can see when the counter changed its instructions.
