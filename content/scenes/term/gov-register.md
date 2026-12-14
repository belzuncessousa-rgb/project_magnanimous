---
id: gov-register
title: "The second application"
kind: briefing
location: mognagna
required: false
chapter: 6
turn: 3
when: "turn == 3 && ((flag.mognagna_title && (flag.regional_water == 'delivered' || flag.initiative.municipal_works || flag.initiative.judicial)) || flag.fiscal_relief_seed_planted || flag.public_credit)"
background: president-office
portraits: [salgado]
---

## opening

> **Renata Salgado:** "The district offices have separate forms for a water connection and a land claim. The same clerk checks both."

> `[if: flag.mognagna_title == 'hearings']` **Renata Salgado:** "A scheduled hearing is enough to establish residence. It can take months to settle ownership."

> `[if: flag.public_credit]` **Renata Salgado:** "The bank wants permission to use the same register for small loans."

1. **"Keep the files separate."** `[flag: joint_register = no]`
   ↳ > **Renata Salgado:** "I'll have the offices accept copies of the original survey."
2. **"Allow proof of residence for a water connection."** `[cost: 4 FC]` `[flag: joint_register = water]` `[health +1.5 @ mognagna]`
   ↳ > **Renata Salgado:** "The utility can begin with the streets already on the mains."
3. **"Give the bank access with the applicant's consent."** `[show if: flag.public_credit]` `[flag: joint_register = bank]` `[household +1 @ mognagna]`
   ↳ > **Renata Salgado:** "A signed release will save the borrower a second survey fee."

→ END
