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

The financial officer has left the government forms in one folder and put your name on the other.

> **Financial officer:** "This is your own declaration. The rules say which pages go in the public register and which the registrar keeps. The statement shows six thousand in your personal account, including your first salary payment."

1. **"File the declaration and authorize the public copy."** `[flag: personal_declaration = filed]` `→ holdings`
   ↳ The officer clips the receipt to your copy.
2. **"Ask the registrar to review the private page first."** `[flag: personal_declaration = review]` `→ END`
   ↳ The officer takes that page out of the public folder.

## holdings

⚙️ The one private asset (D1 of review round 2: Lara never had a firm, so the partnership buyback is gone). Her flat in Ibicuí, empty since she moved into the Residence; a neighbour has offered for it. The amount and the flags (`personal_sale_authorized`, then `personal_sale_received` from the engine) are unchanged: this is the clean money of the exile ending. The flat itself is a minimal invention for the author to confirm.

> **Financial officer:** "There is an offer of eight thousand for your flat in Ibicuí, which has stood empty since you moved into the Residence. The registrar cleared the sale and will record the proceeds only when they arrive. You can keep the flat instead."

1. **"Accept the sale and report the proceeds when paid."** `[flag: personal_sale_authorized = true]` `→ END`
   ↳ The officer sends the signed acceptance. The buyer has confirmed the payment for the next statement.
2. **"Keep the flat."** `→ END`
   ↳ The officer files the existing holding with the declaration.
