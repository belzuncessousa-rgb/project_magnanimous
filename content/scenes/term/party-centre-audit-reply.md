---
id: party-centre-audit-reply
title: "The Second Voucher"
kind: briefing
location: capital
required: false
when: "flag.centre_audit_reply_ready"
background: president-office
portraits: [salgado]
---

## opening

The municipal auditor sets the first voucher beside a copy of the second. Both carry the same invoice number. She keeps her finger on the line for the payment reference while you read the latest reply.

> `[if: flag.centre_audit_referral == 'referred']` **Municipal auditor:** "The treasury found the dispatch sheet. The municipal review office issued a recovery notice for the duplicate payment. Here is the date the supplier has to answer. The repayments column is still blank."

> `[if: flag.centre_audit_referral == 'evidence_requested']` **Municipal auditor:** "There's no recovery notice. They sent a copy of the dispatch sheet. We need the signed original to check who released the second voucher."

1. **"Publish the procedural update without naming the supplier."** `[flag: centre_audit_reply = published]`
   ↳ The clerk checks the notice against the file. The copy for the public gives the stage of the review and the audit office's number. She leaves the vouchers in the folder.
2. **"Send the update only to the offices responsible."** `[flag: centre_audit_reply = internal]`
   ↳ The clerk sends the offices a copy of the update under the existing file number. The auditor marks the date for the next entry.
