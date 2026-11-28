---
id: institution-registrar
title: The Registrar’s Copy
kind: briefing
location: capital
required: false
when: "flag.accountant_review == 'referral' || flag.accountant_review == 'audit'"
background: president-office
portraits: [salgado]
chapter: 6
turn: 1
---

## opening

Salgado checks the registrar's copy against the accountant's original receipt. One reference matches the invoice Justice already holds. The other is on the list of outstanding requests.

> `[if: flag.accountant_review == 'referral']` **Renata Salgado:** "The receiving office acknowledged the referral. It's still waiting on the accounts office for the second payment record."

> `[if: flag.accountant_review == 'audit']` **Renata Salgado:** "The auditors confirmed the first entry. Their request for the original supporting the second one is still open."

1. **"Request a certified copy and give the accountant the status."** `[flag: registrar_followup = copies]`
   ? Salgado marks the address where the accounts office can answer and gives the clerk the receipt number for the accountant's reply.
2. **"File the registrar's reply and keep the record open."** `[flag: registrar_followup = file]`
   ? The clerk attaches the list of outstanding records so the next person can see what the office is waiting for.
