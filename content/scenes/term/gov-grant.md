---
id: gov-grant
title: "The centre accounts"
kind: briefing
location: mognagna
required: false
chapter: 5
turn: 2
when: "turn == 2 && (flag.centre_audit_substantiated && (flag.centre_audit_referral == 'referred' || flag.centre_audit_referral == 'evidence_requested' || flag.communion_service_decision == 1))"
background: president-office
portraits: [salgado]
---

## opening

> **Renata Salgado:** "The auditors have finished checking the grants. They found enough to open a case against the purchasing office."

> `[if: flag.anticorruption_formed]` **Renata Salgado:** "The department can publish a finding on procurement separately from the accounts for the meals."

> **Renata Salgado:** "We can move the next payment to the municipal kitchen while the case is heard."

1. **"Keep the grant under review."** `[flag: centre_review = hold]`
   ↳ > **Renata Salgado:** "I'll ask the auditor for a date."
2. **"Move the meal payment to the town."** `[flag: centre_review = town]` `[household +1 @ mognagna]` `[fff opinion -1]`
   ↳ > **Renata Salgado:** "The centre can send the list of families to the kitchen."
3. **"Publish the contracts and the findings."** `[flag: centre_review = release]` `[media opinion +1]` `[ca opinion +1]`
   ↳ > **Renata Salgado:** "The accountants will separate the disputed purchases from the regular deliveries."

→ END
