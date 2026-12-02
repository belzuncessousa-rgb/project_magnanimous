---
id: diplomacy-financing-return
title: "The Unsigned Schedules"
kind: briefing
location: capital
required: false
background: president-office
portraits: [fontes, marne]
chapter: 3
turn: 2
when: "(flag.pryce_financing_project == flag.great_project || flag.zharan_financing_project == flag.great_project) && flag.great_project >= 1 && !flag.project1_awarded && !flag.project1_held && (!flag.project_financing_instruction || flag.project_financing_instruction == 'request')"
---

## opening

Fontes has crossed out the space on the cover sheet where the Treasury usually records the date it can draw the money.

> `[if: flag.pryce_financing_project == flag.great_project]` **Alexander Fontes:** "Pryce's office identified a lender. The lender will only quote a repayment schedule once the review conditions are settled."

> `[if: flag.zharan_financing_project == flag.great_project]` **Tobias Marne:** "Sadrah's memorandum describes the work Zharani suppliers want. It's missing a separate price for the work we'd have to pay for ourselves."

> **Alexander Fontes:** "I can give you the domestic estimate. Any award still needs an appropriation and a site we can use."

1. **"Ask for a smaller foreign quote and hold this round's award."** `[flag: project_financing_followup = smaller_quote]` `[flag: project1_held = true]`
   ↳ > **Alexander Fontes:** "I'll tell the lenders which orders to price. Planning can bring back any usable figures for the next investment decision."
2. **"Send the domestic estimate to the award review."** `[flag: project_financing_followup = domestic]`
   ↳ > **Tobias Marne:** "I'll check the estimate against the money we have and the work the site can clear. We'll bring you an order only for the section that meets both."
3. **"Close the financing request and reserve the capital."** `[flag: project_financing_followup = reserve]` `[flag: project1_held = true]`
   ↳ Fontes returns the unsigned schedules and takes the current work order out of the signature folder.
4. **"Send the equipment-only offer to the first rail award."** `[show if: flag.great_project == 4 && flag.zharan_financing_project == 4 && flag.zharan_financing]` `[flag: project_financing_followup = early_equipment]`
   ↳ > **Alexander Fontes:** "Sadrah's bank has priced the equipment at 12.0 billion on its supplier schedule. Put that offer beside the domestic order. We can still choose either at signature."
