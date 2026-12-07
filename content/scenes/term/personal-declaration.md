---
id: personal-declaration
title: The Declaration
kind: personal
location: capital
chapter: 2
turn: 1
required: false
when: "done.p1-tutorial"
background: president-office
---

## opening

The government forms are stacked at the end of the desk. The financial officer who prepares declarations for the registrar sets a separate folder in front of you. Your name is on the cover. Inside are the public summary and a page from your bank.

> **Financial officer:** "There are six thousand in your personal account, including your first salary payment. The public register gets the summary of your holdings. The registrar keeps the bank statement and account details on the private page."

1. **"File the declaration and authorize the public copy."** `[flag: personal_declaration = filed]` `→ holdings`
   ↳ You sign the authorization for the summary. The officer files it for the public register and clips the receipt to your copy. The bank statement goes in the registrar's envelope.
2. **"Ask the registrar to review the private page first."** `[flag: personal_declaration = review]` `→ END`
   ↳ The officer puts the bank page in an envelope for the registrar to review. She leaves the summary with you for signature after it comes back.

## holdings

⚙️ The one private asset (D1 of review round 2: Lara never had a firm, so the partnership buyback is gone). Her flat in Ibicuí, empty since she moved into the Residence; a neighbour has offered for it. The amount and the flags (`personal_sale_authorized`, then `personal_sale_received` from the engine) are unchanged: this is the clean money of the exile ending. The flat itself is a minimal invention for the author to confirm.

The officer unfolds a letter from a neighbour who has offered to buy your flat in Ibicuí. A photograph from the valuation shows the view from the kitchen. You recognise the corner where the buses turn towards the port. The flat has been empty since you moved into the Residence.

> **Financial officer:** "The neighbour has offered eight thousand. The registrar has cleared the sale. If you accept, the buyer has arranged the transfer for the next statement. Until the payment arrives, the balance stays at six thousand. If you keep the flat, it remains on the declaration as it is."

1. **"Accept the sale and report the proceeds when paid."** `[flag: personal_sale_authorized = true]` `→ END`
   ↳ You sign the acceptance. The officer puts the buyer's letter with the declaration and marks the payment as pending. The registrar will record the eight thousand when the transfer clears.
2. **"Keep the flat."** `→ END`
   ↳ The officer returns the offer to its envelope. She leaves the flat on the declaration and hands you the photograph.
