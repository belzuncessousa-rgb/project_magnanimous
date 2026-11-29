---
id: institution-justice-referrals
title: Where the Referrals Go
kind: briefing
location: capital
required: false
when: "flag.first_budget_signed && done.p1-justice-briefing"
background: president-office
portraits: [salgado]
chapter: 3
turn: 3
---

## opening

Salgado brings the form a district office uses when it sends Justice a complaint.

> `[if: flag.initiative.anticorruption]` **Renata Salgado:** "The new staff can examine material under the current rules. I want the clerk to give the same answer whether the complaint names a minister or someone in a district office."

> `[if: !flag.initiative.anticorruption]` **Renata Salgado:** "Complaints still come through these offices. A clerk here can confirm which office received a file and which office can decide what follows."

1. **"Ask the registry to give every complainant a receipt with a contact office."** `[flag: justice_referral_action = receipt]`
   ↳ Salgado marks the existing form where the contact information goes.
2. **"Show me which files the current offices can review this month."** `[flag: justice_referral_action = capacity]`
   ↳ > **Renata Salgado:** "I'll ask for the numbers and any deadlines the receiving offices have already set."
3. **"Keep the current instructions."** `[flag: justice_referral_action = current]`
   ↳ Salgado takes the form back to the registry.
