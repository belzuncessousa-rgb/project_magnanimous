---
id: gov-titles
title: "The estate register"
kind: briefing
location: tapira
required: false
chapter: 5
turn: 3
when: "turn == 3 && ((done.term-tapira && (flag.initiative.municipal_works || flag.initiative.judicial || flag.planting_order || flag.tapira_bailout)) || flag.judicial_target == 2 || flag.tapira_trial_recorded)"
background: president-office
portraits: [salgado]
---

## opening

The court has returned a strip of disputed land to the state. The tenants' leases expire after the harvest.

> **Renata Salgado:** "We have the authority to issue new titles on these lots. The neighbouring estates are still before the court."

> `[if: flag.judicial_target == 2 && flag.initiative.judicial]` **Renata Salgado:** "Our title unit has checked the tenants against the register. We can file their deeds this week."

> `[if: !(flag.judicial_target == 2 && flag.initiative.judicial)]` **Renata Salgado:** "The district registrar is working through the claims alone. With individual transfers we could miss the bank's deadline."

> **Renata Salgado:** "The association has a second proposal. It would buy the neighbouring plots that are for sale and hold them in common."

> **Renata Salgado:** "The big estates guarantee the seed accounts. They’ve told the merchants that stops on the day we transfer the lots. The tenants will need registered deeds or a guarantee of their own."

> **Lara Vento:** "If I leave the leases alone, can the tenants buy equipment together?"

> **Renata Salgado:** "They can buy it. Try getting a loan for a machine that takes six seasons to pay off when your lease runs out in one."

> **Renata Salgado:** "Trembolo has the finance arranged for the estates. The bank would take an application from the tenants if they owned the plots. Or the association could borrow on a single title."

1. **"Renew the leases for another season."** `[flag: farm_title = lease]` `[cp opinion +1]`
   ↳ > **Renata Salgado:** "I'll have the tenants sent their new dates."
2. **"Transfer the recovered lots to the tenant farmers."** `[cost: 8 FC]` `[flag: farm_title = transfer]` `[landless opinion +2]` `[cp opinion -2]` `[+1 WELF]`
   ↳ > **Renata Salgado:** "We'll register each family separately. The bank will want the deed before it opens a line of credit."
3. **"Match the cooperative's purchase fund."** `[cost: 12 FC]` `[flag: farm_title = purchase]` `[landless opinion +1]` `[unions opinion +1]` `[stability_rv +0.5 @ tapira]`
   ↳ > **Renata Salgado:** "The association will hold the title. Its members will vote on the leases."

→ END
