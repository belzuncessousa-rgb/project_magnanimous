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

Leonor Paes, the registrar, waits for Salgado to check her copy against the accountant's receipt before she sits down. There's a faint line through the last digit. Paes brought the carbon underneath so they can read it together. One reference matches the invoice Justice already holds. The other is on the list of outstanding requests.

> `[if: flag.accountant_review == 'referral']` **Renata Salgado:** "The receiving office acknowledged the referral. It's still waiting on the accounts office for the second payment record."

> `[if: flag.accountant_review == 'audit']` **Renata Salgado:** "The auditors confirmed the first entry. Their request for the original supporting the second one is still open."

1. **"Request a certified copy and give the accountant the status."** `[flag: registrar_followup = copies]` `→ END`
   ↳ Salgado marks the address where the accounts office can answer and gives the clerk the receipt number for the accountant's reply.
2. **"File the registrar's reply and keep the record open."** `[flag: registrar_followup = file]` `→ END`
   ↳ The clerk attaches the list of outstanding records so the next person can see what the office is waiting for.
3. **"Read counsel's ruling on the proposed notice to Senator Avros."** `[show if: (flag.constitution.immunity == 'senate' || flag.constitution.immunity == 'both') && flag.accountant_review == 'referral' && flag.crisis_avros && !flag.avros_charged]` `→ protection`

## protection

> **Leonor Paes:** "The referral office linked the payment reference to an entry in the Avros file. It wants a compulsory notice for his own contract correspondence. Counsel says the new protection applies because he still holds his seat."

> **Leonor Paes:** "The Senate can authorize that notice. I can still seek the second invoice from the accounts office on the existing authority."

1. **"Ask the Senate to authorize that notice."** `[vote: avros_records_permission]` `→ permission-return`
2. **"Keep the documents under seal and continue the ordinary records request."** `[flag: avros_notice_status = stayed]` `→ END`
   ↳ The registrar sends the request for the certified invoice. The compulsory notice stays in the file.
3. **"Give the press the procedural status. Keep the documents under seal."** `[flag: avros_notice_status = stayed]` `[flag: avros_notice_public = true]` `→ END`
   ↳ The registrar clears a statement that the notice is waiting for authorization. The statement carries neither the payment reference nor the accountant's name.

## permission-return

`[if: flag.vote.avros_records_permission == 'passed']` `→ authorized`

> **Leonor Paes:** "The Senate declined permission for this notice. The accounts office can still certify its invoice."

1. **"File the ruling with the referral."** `[flag: avros_notice_status = refused]` `→ END`

## authorized

> **Leonor Paes:** "The Senate authorized the notice for the correspondence listed in the petition. The receiving office can serve it within that scope."

1. **"Give the receiving office the Senate's order."** `[flag: avros_notice_status = authorized]` `→ END`
   ↳ The registrar sends the order under seal and asks for a receipt when the notice is served.
