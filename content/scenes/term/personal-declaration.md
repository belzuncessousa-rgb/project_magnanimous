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

> **Financial officer:** "This is your own declaration. The rules say which pages go in the public register and which the registrar keeps. Your salary goes to your personal account."

1. **"File the declaration and authorize the public copy."** `[flag: personal_declaration = filed]`
   ↳ The officer clips the receipt to your copy.
2. **"Ask the registrar to review the private page first."** `[flag: personal_declaration = review]`
   ↳ The officer takes that page out of the public folder.

→ END
