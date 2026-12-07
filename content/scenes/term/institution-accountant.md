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

The Justice minister lays one invoice and a handwritten note on your desk. The project accountant copied two payment references from the accounts and marked the date she asked to see the invoice for the second one. She works in the office that checks the contractor's bills before they go to the ministry.

> `[if: flag.justice_referral_action == 'receipt']` **Renata Salgado:** "She went to the district counter. Under your instruction the clerk gave her a receipt with the name of the office holding the papers. She called that office the next morning and gave them the number. That's how the material reached Justice."

> `[if: flag.justice_referral_action == 'capacity']` **Renata Salgado:** "When you asked what the offices could review, we checked which ones could read the payment records. The district clerk used that list to send her to the right office. They have enough staff to check the references if we ask."

> `[if: flag.justice_referral_action == 'current']` **Renata Salgado:** "The district clerk used the existing form to forward her papers to us. She called the counter again to find out which office had received them."

> `[if: !flag.justice_referral_action]` **Renata Salgado:** "She came to the Justice counter after she couldn't get the second invoice at work. The clerk took a copy of what she had."

> **Renata Salgado:** "We can match the first reference to the invoice here. The accounts office hasn't confirmed the second entry. We would need the original record to say whether money went out on it."

> **Lara Vento:** "What did she ask for?"

> **Renata Salgado:** "She wants to know who has the references now. She goes back to work on Monday and would like someone she can call before then."

1. **"Ask the protection office to contact her and refer the records."** `[flag: accountant_review = referral]`
   ↳ > **Renata Salgado:** "I'll send the records on and have the registry confirm where they went. The protection office can speak to her directly and tell her what it can offer."
2. **"Ask the ministry auditors to check the two references."** `[flag: accountant_review = audit]`
   ↳ > **Renata Salgado:** "I'll give them both references and ask for the original payment records. I want their reply to say what they could verify and which documents they're still waiting for."
3. **"Acknowledge receipt and take no further executive action."** `[flag: accountant_review = receipt]`
   ↳ The Justice minister writes the office number on the acknowledgment and leaves the two references clipped behind it. There is no signature on the line for a referral.
