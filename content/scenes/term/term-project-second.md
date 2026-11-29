---
id: term-project-second
title: "The Second Selection"
kind: briefing
location: capital
required: true
scheduled: true
order: 90
background: president-office
portraits: [marne, fontes]
chapter: 5
turn: 3
---

## opening

Marne spreads the appraisals across the table. Fontes leaves the payment schedule beside them.

> **Tobias Marne:** "We can give an office a priority today. The work order comes when the price, access and financing are settled."

> `[if: flag.fiscal_estimate_instruction == 'transfer_review']` **Alexander Fontes:** "I checked the transfer against the signed schedules. The other lines belong to commitments already in force. The balance can go to a new award under this review. It can't be moved out of those commitments."

> `[if: flag.project1_held && flag.project_financing_followup == 'smaller_quote' && flag.zharan_financing_project == 4]` **Alexander Fontes:** "If you reopen the railway, we'll bring the domestic estimate and the bank's signed offer for the smaller equipment order."

> `[if: flag.project1_held && flag.project_financing_followup == 'smaller_quote' && flag.zharan_financing_project != 4]` **Alexander Fontes:** "The lender's smaller quote never reached signature. If you reopen the appraisal, we'll bring the domestic estimate."

> `[if: flag.project1_held && flag.project_financing_followup != 'smaller_quote']` **Alexander Fontes:** "The earlier work order stayed unsigned. You can put that appraisal back on the list without paying for any work we didn't order."

1. **"Develop the rare earths in Ibira."** `[show if: flag.project1_awarded != 1]` `[flag: great_project2 = 1]`
   ↳ > **Tobias Marne:** "The survey can tell us where the work could begin. It can’t tell us what the communities will agree to."
2. **"Open a technology and university hub."** `[show if: flag.project1_awarded != 2 && flag.initiative.higher_ed && flag.strawberry_research]` `[flag: great_project2 = 2]`
   ↳ > **Tobias Marne:** "The host can take the first intake if the industry placements are confirmed."
3. **"Expand the Mognagna water system."** `[show if: flag.project1_awarded != 3]` `[flag: great_project2 = 3]`
   ↳ > **Tobias Marne:** "The first works would reach only part of the area. The current relief deliveries have to continue."
4. **"Develop the national railway."** `[show if: flag.project1_awarded != 4]` `[flag: great_project2 = 4]`
   ↳ > **Tobias Marne:** "The junction can come into use ahead of the full line. We still need a route the local offices can act on."
5. **"Develop the Ibira river network."** `[show if: flag.project1_awarded != 5]` `[flag: great_project2 = 5]`
   ↳ > **Tobias Marne:** "The landings and a regular boat service need separate agreements."
6. **"Finish the housing and sanitation works."** `[show if: flag.project1_awarded != 6]` `[flag: great_project2 = 6]`
   ↳ > **Tobias Marne:** "The survey lists the streets that can be connected first. The contract still has to cover that work."
7. **"Leave the capital uncommitted."** `[flag: great_project2 = 0]`
   ↳ > **Alexander Fontes:** "I’ll keep the estimates. No one can order work against them."
