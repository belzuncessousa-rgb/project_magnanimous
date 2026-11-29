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

> `[if: flag.centre_audit_referral == 'referred']` **Municipal auditor:** "The treasury found the dispatch sheet. The municipal review office issued a recovery notice for the duplicate payment. It has given the supplier a date to answer. We haven't received the money."

> `[if: flag.centre_audit_referral == 'evidence_requested']` **Municipal auditor:** "We have a copy. We're still waiting for the original dispatch sheet. There is no recovery notice."

1. **"Publish the procedural update without naming the supplier."** `[flag: centre_audit_reply = published]`
   ↳ The clerk posts the status and the municipal audit office's contact.
2. **"Send the update only to the offices responsible."** `[flag: centre_audit_reply = internal]`
   ↳ The clerk sends the receiving offices the current status and the original file reference.
