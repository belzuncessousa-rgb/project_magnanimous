---
id: institution-justice-referrals
title: Where the Referrals Go
kind: briefing
location: capital
required: false
when: "false"
background: president-office
portraits: [salgado]
chapter: 3
turn: 3
---

⚙️ Retired as a separate scene: Salgado's complaint receipts are the second item of the security cabinet (`p2-files`, 3.3, section `referrals`), which writes the same flag, `justice_referral_action`. The gate is closed so this file is never offered; it is kept for the revision session to delete.

## opening

Salgado brings the form a district office uses when it sends Justice a complaint.

> `[if: flag.initiative.anticorruption]` **Renata Salgado:** "The new staff can examine material under the current rules. I want the clerk to give the same answer whether the complaint names a minister or someone in a district office."

> `[if: !flag.initiative.anticorruption]` **Renata Salgado:** "People still bring their complaints here. The clerk can tell them where the file went and who's responsible for deciding what happens next."

1. **"Ask the registry to give every complainant a receipt with a contact office."** `[flag: justice_referral_action = receipt]`
   ↳ Salgado marks the existing form where the contact information goes.
2. **"Show me which files the current offices can review this month."** `[flag: justice_referral_action = capacity]`
   ↳ > **Renata Salgado:** "I'll ring the people opening the post. They can tell me how many complaints are waiting and which ones will miss a hearing date if they sit another week."
3. **"Keep the current instructions."** `[flag: justice_referral_action = current]`
   ↳ Salgado takes the form back to the registry.
