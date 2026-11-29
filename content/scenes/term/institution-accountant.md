---
id: institution-accountant
title: What the Accountant Kept
kind: briefing
location: capital
required: false
when: "flag.project1_awarded && flag.contractor == 1 && flag.corruption >= 2"
background: president-office
portraits: [salgado]
chapter: 4
turn: 3
---

## opening

Salgado lays an invoice beside a note with two payment references on it. An accountant on the project has marked the date she requested the second invoice.

> **Renata Salgado:** "She brought us these references. We have one invoice. The accounts office hasn't confirmed the second entry."

> **Lara Vento:** "What did she ask for?"

> **Renata Salgado:** "A receipt. And someone to call before she goes in to work on Monday."

1. **"Ask the protection office to contact her and refer the records."** `[flag: accountant_review = referral]`
   ↳ > **Renata Salgado:** "I'll ask the clerk for a receipt in her name. I'll check separately what the protection office can offer."
2. **"Ask the ministry auditors to check the two references."** `[flag: accountant_review = audit]`
   ↳ > **Renata Salgado:** "I'll ask them to list the records they can inspect and tell us which ones they're still waiting for."
3. **"Acknowledge receipt and take no further executive action."** `[flag: accountant_review = receipt]`
   ↳ Salgado writes the return number on the accountant's copy so she can ask for it herself.
