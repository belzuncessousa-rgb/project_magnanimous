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

Marne brings in a folder with the latest estimate clipped to the front. Inside is the survey of the existing yard. He turns it so you can see where the new track would join the old sidings.

> **Tobias Marne:** "We have clearance to build into this yard. We can have freight running from the first junction while work continues on the rest of the line."

> `[if: flag.rail_route == 2 || flag.rail_route == 3]` **Tobias Marne:** "The state still wants the yard by the warehouses. Two of them belong to the governor's family. The trip would be shorter for nearby farms and the operator would have to post the same loading charges at both gates."

> `[if: flag.zharan_financing_project == 4 && flag.project_financing_followup == 'smaller_quote']` **Alexander Fontes:** "The Zharani state bank signed the smaller offer. It's 12.0 billion for loading equipment at the existing yard. The supplier's name is on the offer."

Fontes asks Marne to leave the draft with him once you've chosen the route.

> **Alexander Fontes:** "We'll fill in the operator and sign the whole order together."

1. **"Prepare the order for the existing yard."** `[flag: project2_draft = engineers]` `→ operator`
   ↳ Marne sets the site plan for the existing yard on top of the papers.
2. **"Use Tapira's alignment with the published loading terms."** `[show if: flag.rail_route == 2 || flag.rail_route == 3]` `[flag: project2_draft = tapira]` `→ operator`
   ↳ Marne clips the state's loading terms to the draft. The same rates appear on both copies of the schedule.
3. **"Return the estimate for revision."** `[flag: project2_held = true]` `→ END`
   ↳ Fontes unclips the estimate from the order and hands it back to Marne.
   ↳ > **Alexander Fontes:** "I'll wait for the revised estimate before I put this money down against the work."
4. **"Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I'll let the site know to keep the figures on file."
5. **"Prepare the order for the existing yard with the Zharani equipment loan."** `[show if: flag.zharan_financing_project == 4 && flag.project_financing_followup == 'smaller_quote']` `[flag: project2_draft = loan]` `→ operator`
   ↳ Fontes opens the offer to the equipment schedule and draws it next to the draft for the existing yard.

## operator | Who Runs It

Marne finds the page for the operator. It starts with the duties that come with running the yard once the builders hand it over.

> `[if: flag.project2_draft == 'loan']` **Alexander Fontes:** "A state company costs us 47.0 up front with this offer. The bank pays its supplier when the order takes effect. The Treasury owes the 12.0 billion whichever operator we appoint. Once a state company opens the yard, the earnings come to us."

> `[if: flag.project2_draft != 'loan']` **Alexander Fontes:** "Without the loan we'd have to find the full amount for a state company. We pay the 68.0 now. Once the yard opens, its earnings come to the Treasury."

> **Alexander Fontes:** "We can also split the cost. We pay 41.0, a private operator pays the rest, and we share the income from the yard."

> **Lara Vento:** "So the same train could bring in money for the yard every morning and Treasury would see it only once?"

> **Alexander Fontes:** "Give them a concession and we pay nothing up front. The operator pays us 9.0 at signature and keeps the income. A state company would bring us more by the end of the term."

> **Tobias Marne:** "We expect a private operator to bring in more freight sooner. If you choose a concession, it'll be their timetable once the yard opens, within the terms on this page. We'd have a say under a partnership."

1. **"A state company runs it."** `[show if: flag.project2_draft != 'loan']` `[cost: 68 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I'll send the order as soon as you've signed. Then I can give the inspector a copy of the schedule."
2. **"A partnership with a private operator."** `[cost: 41 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = mixed]`
   ↳ > **Tobias Marne:** "I'll bring the partner in this week to sign the operating agreement. I'll give the site our order in the meantime."
3. **"A concession to a private operator."** `[gain: 9 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = private]` `[-2 ECON]`
   ↳ > **Alexander Fontes:** "Their payment comes in at signature. I'll record it separately from their earnings at the yard. Those go to the operator."
4. **"A concession to the foreign partner from Zharan."** `[show if: flag.project2_financing == 'zharan' || flag.project2_financing == 'both' || flag.project2_draft == 'loan']` `[gain: 11.5 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ > **Alexander Fontes:** "They pay 11.5 at signature. I'll put the operating company's name on the receipt."
6. **"A state company runs it, with the equipment loan."** `[show if: flag.project2_draft == 'loan']` `[cost: 47 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I'll send the supplier a copy. Once the bank has paid, the site can book the delivery."
7. **"A concession to the Arennian partner."** `[show if: flag.project2_financing == 'federation' || flag.project2_financing == 'both']` `[gain: 11.5 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[federation relation +1]` `[zharan relation -1]`
   ↳ Fontes records 11.5 as the concession payment. Marne sets aside a copy of the yard plan so the operator can draw up a freight timetable.
5. **"Not today. Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ Marne takes the draft back and leaves the estimate on the desk with Fontes.

Fontes passes you his pen. You sign the order and wait while he checks that both copies have the same date.

`[if: flag.project2_draft == 'engineers']` `[flag: rail_award_alignment = engineers]`
`[if: flag.project2_draft == 'tapira']` `[flag: rail_award_alignment = tapira]`
`[if: flag.project2_draft == 'loan']` `[flag: rail_award_alignment = engineers]` `[flag: rail_equipment_loan_signed = true]` `[zharan relation +2]`

→ END
