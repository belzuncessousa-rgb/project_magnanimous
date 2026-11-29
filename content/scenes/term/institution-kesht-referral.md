---
id: institution-kesht-referral
title: What Can Go in the Referral
kind: briefing
location: capital
required: false
when: "done.p2-kesht && flag.informants && flag.informants != 4"
background: intelligence-office
portraits: [kesht, salgado]
chapter: 4
turn: 1
---

## opening

Kesht places an envelope beside Salgado's folder. She leaves it where he put it and turns the cover sheet toward you.

> **Darian Kesht:** "That envelope is still being held under the custodian's rules. Justice can keep the cover sheet and ask for the copies the office can lawfully send."

> `[if: flag.informants == 1]` **Renata Salgado:** "Justice can record what followed the arrests. Any further action goes through the receiving office."

> `[if: flag.informants == 2]` **Darian Kesht:** "The assignment is still running. I can send Justice an account of the records we've been allowed to examine."

> `[if: flag.informants == 3]` **Renata Salgado:** "The transfer changed who can touch the files now. It didn't establish what happened before then."

1. **"Ask Justice to review the material it can receive."** `[flag: kesht_review_action = review]`
   ↳ > **Renata Salgado:** "I'll obtain a registry number. The receiving office will decide if the papers warrant a case."
2. **"Record what's missing and keep the request open."** `[flag: kesht_review_action = outstanding]`
   ↳ Kesht marks the outstanding request on the cover sheet.
3. **"Close the executive review."** `[flag: kesht_review_action = close]`
   ↳ > **Renata Salgado:** "I'll record your decision. Any office that already holds evidence will still have its own file."
