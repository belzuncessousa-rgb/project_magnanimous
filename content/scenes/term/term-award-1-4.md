---
id: term-award-1-4
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project == 4 && !flag.project1_held"
background: president-office
portraits: [marne, fontes]
chapter: 3
turn: 3
---

## opening

> **Tobias Marne:** "We can open the junction ahead of the full line. The engineers' plan uses the existing yard. Tapira's proposal puts the loading point closer to the warehouses, including the governor's."

> `[if: flag.rail_route == 3]` **Tobias Marne:** "The towns that came to the hearing asked for the same loading terms as the big warehouses. The yard operator agreed. Those terms are in Tapira's copy."

> `[if: flag.rail_route == 2]` **Tobias Marne:** "The state sent us its land and cost papers. Its yard operator will sign if the order includes published loading charges for every producer."

> `[if: flag.rail_route != 2 && flag.rail_route != 3]` **Tobias Marne:** "The engineers have clearance for the existing yard. Tapira's proposal would need a separate review of access and land."

1. **"Sign the work order for the existing yard."** `[cost: 65 FC]` `[flag: project1_awarded = 4]` `[flag: rail_award_alignment = engineers]`
   ↳ > **Tobias Marne:** "I'll give the towns the stops and access points this order covers."
2. **"Sign Tapira's alignment with the published loading terms."** `[show if: flag.rail_route == 2 || flag.rail_route == 3]` `[cost: 65 FC]` `[flag: project1_awarded = 4]` `[flag: rail_award_alignment = tapira]`
   ↳ > **Tobias Marne:** "I'll send the access terms with the order. The operator has to put up the same schedule at both entrances."
3. **"Keep the railway unsigned for a later investment decision."** `[flag: project1_held = true]`
   ↳ > **Alexander Fontes:** "I'll keep the capital available. Planning will file the clearance we already have and the work each alternative still needs."
4. **"Sign the existing yard with the Zharani equipment loan."** `[show if: flag.project_financing_followup == 'early_equipment']` `[cost: 44 FC]` `[flag: project1_awarded = 4]` `[flag: rail_award_alignment = engineers]` `[flag: rail_equipment_loan_signed = true]`
   ↳ > **Alexander Fontes:** "The bank pays its named supplier. We take on the 12.0 billion debt at signature. The contract covers the cleared yard and its loading equipment."
