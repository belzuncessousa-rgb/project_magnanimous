---
id: term-award-1-6
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project == 6 && !flag.project1_held"
background: president-office
portraits: [marne, fontes]
chapter: 3
turn: 3
---

## opening

> **Tobias Marne:** "The survey lists the streets that can be connected first. The contract still has to cover that work."

> `[if: flag.tamarin_first_phase_estimate]` **Tobias Marne:** "The engineer has cleared both plans. We have one street crew. It can do the lower blocks, which have more households, or the upper lane in Vila Tamarin, which still uses the temporary tanks. The other area will need a later order."

1. **"Sign the work order for the lower blocks."** `[cost: 34 FC]` `[flag: project1_awarded = 6]` `[flag: sanitation_first_service = lower_blocks]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"Sign the work order for Tamarin's upper lane."** `[show if: flag.tamarin_first_phase_estimate]` `[cost: 34 FC]` `[flag: project1_awarded = 6]` `[flag: sanitation_first_service = upper_lane]`
   ↳ > **Tobias Marne:** "The upper lane goes on the order. I'll tell the lower blocks to expect a new estimate before they get a date."
3. **"Return the estimate for revision."** `[flag: project1_held = true]`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
4. **"Reserve the capital."** `[flag: project1_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
