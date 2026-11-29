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

> **Financial officer:** "Your old firm has offered eight thousand to buy back your partnership share. The registrar cleared the sale and will record the proceeds only when they arrive. You can keep the share instead."

1. **"Accept the buyback and report the proceeds when paid."** `[flag: personal_sale_authorized = true]` `→ END`
   ↳ The officer sends the signed acceptance. The buyer has confirmed the payment for the next statement.
2. **"Keep the share."** `→ END`
   ↳ The officer files the existing holding with the declaration.
