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

Fontes has laid the replies beside the domestic estimate. He shows you the space where Treasury enters the first payment date. It's still blank.

> `[if: flag.pryce_financing_project == flag.great_project]` **Alexander Fontes:** "Pryce sent us the lender's name. They want to agree on the review conditions before they give us a repayment schedule. I can't put a date on that."

> `[if: flag.zharan_financing_project == flag.great_project]` **Tobias Marne:** "Sadrah sent us a list of what his suppliers can deliver. Look how much of the work we'd still have to get quotes for ourselves."

Fontes turns the domestic estimate towards you.

> **Alexander Fontes:** "This is what it would cost to finance the work ourselves. At the award we'll need the money in the budget and clearance for the site before you can give an order."

1. **"Ask for a smaller foreign quote and hold this round's award."** `[flag: project_financing_followup = smaller_quote]` `[flag: project1_held = true]`
   ↳ > **Alexander Fontes:** "I'll ask what they would lend for specific orders. We can compare any offers they send with the domestic estimate at the next investment review."
   ↳ Marne closes the work order and leaves the replies open for Fontes.
2. **"Send the domestic estimate to the award review."** `[flag: project_financing_followup = domestic]`
   ↳ > **Tobias Marne:** "I'll attach the site papers. You'll have the details and the price in front of you when you decide whether to sign."
3. **"Close the financing request and reserve the capital."** `[flag: project_financing_followup = reserve]` `[flag: project1_held = true]`
   ↳ Fontes slips the replies back into their envelopes. Marne keeps the draft work order. "If anyone rings about a start date," he says, "give them my number. I've had two calls already."
4. **"Send the equipment-only offer to the first rail award."** `[show if: flag.great_project == 4 && flag.zharan_financing_project == 4 && flag.zharan_financing]` `[flag: project_financing_followup = early_equipment]`
   ↳ Fontes takes the bank's offer for the equipment out from under the rest of the proposal.
   ↳ > **Alexander Fontes:** "This is the 12.0 billion for loading equipment at the existing yard. The bank would pay the supplier named on the schedule, and we would repay the bank. I'll put this beside the domestic order. We'd take on the loan only if you sign the order that uses it."
