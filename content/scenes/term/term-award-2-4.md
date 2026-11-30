---
id: term-award-2-4
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2 == 4"
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 1
---

## opening

> **Tobias Marne:** "The existing yard has clearance for the first junction. We can open it before the full line."

> `[if: flag.rail_route == 2 || flag.rail_route == 3]` **Tobias Marne:** "We can still use Tapira's alignment. The operator has renewed its consent to the same published charges for all producers."

> `[if: flag.zharan_financing_project == 4 && flag.project_financing_followup == 'smaller_quote']` **Alexander Fontes:** "The Zharani state bank signed a loan offer of 12.0 billion for loading equipment at the existing yard. The equipment order goes to their named supplier. Our share is 26.0 billion. The bank pays the supplier when the order takes effect, and we service the loan through the Treasury from this turn."

1. **"Sign the work order for the existing yard."** `[cost: 68 FC]` `[flag: project2_awarded = 4]` `[flag: rail_award_alignment = engineers]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"Sign Tapira's alignment with the published loading terms."** `[show if: flag.rail_route == 2 || flag.rail_route == 3]` `[cost: 68 FC]` `[flag: project2_awarded = 4]` `[flag: rail_award_alignment = tapira]`
   ↳ > **Tobias Marne:** "I'll send the order and the loading terms together."
3. **"Return the estimate for revision."** `[flag: project2_held = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
4. **"Reserve the capital."** `[flag: project2_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
5. **"Sign the order for the existing yard with the Zharani equipment loan."** `[show if: flag.zharan_financing_project == 4 && flag.project_financing_followup == 'smaller_quote']` `[cost: 47 FC]` `[flag: project2_awarded = 4]` `[flag: rail_award_alignment = engineers]` `[flag: rail_equipment_loan_signed = true]`
   ↳ > **Tobias Marne:** "I'll send the signed order to the supplier and put the bank's payment on the equipment schedule."
