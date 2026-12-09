---
id: term-award-1-4
title: "The Signature Page"
kind: briefing
location: capital
required: true
scheduled: true
when: "flag.great_project == 4 && !flag.project1_held"
background: president-office
portraits: [marne, fontes]
chapter: 3
turn: 3
---

## opening

Marne lays a folded survey map across your desk. The first section is marked in pencil. Fontes sets the draft work orders beside it, with the signature pages on top.

> **Tobias Marne:** "The first junction can carry freight before the rest of the line opens. The engineers would connect it to the existing yard. The state's route brings it past the warehouses. Two of those warehouses belong to the governor's family."

> `[if: flag.rail_route == 3]` **Tobias Marne:** "At the hearings, the towns asked for the same loading charges for the farms that share trucks as for the big warehouses. The state agreed. I've put the terms into its draft."

> `[if: flag.rail_route == 2]` **Tobias Marne:** "We've checked the land and the estimate for the state's route. The state agreed to make the loading charges public, with the same terms for every producer. Any operator we appoint would have to follow them."

> `[if: flag.rail_route != 2 && flag.rail_route != 3]` **Tobias Marne:** "We have clearance for the existing yard. We'd need to assess the land and the loading arrangements before I could bring you an order for the state's route."

Fontes lifts the top signature page. The space for the operator is blank.

> **Alexander Fontes:** "Choose the route you'd like written into the order. You'll sign once we've filled in who'll run the yard."

1. **"Prepare the order for the existing yard."** `[flag: project1_draft = engineers]` `→ operator`
   ↳ Marne pulls out the draft with the existing yard on the front. He leaves the map open on the desk.
2. **"Use Tapira's alignment with the published loading terms."** `[show if: flag.rail_route == 2 || flag.rail_route == 3]` `[flag: project1_draft = tapira]` `→ operator`
   ↳ Marne turns to the loading terms and shows you the clause requiring the same schedule of charges at both entrances.
3. **"Keep the railway unsigned for a later investment decision."** `[flag: project1_held = true]` `→ END`
   ↳ Fontes puts the signature pages back in the folder.
   ↳ > **Alexander Fontes:** "I'll leave the money available for the next review. Marne can keep the clearances on file."
4. **"Use the existing yard with the Zharani equipment loan."** `[show if: flag.project_financing_followup == 'early_equipment']` `[flag: project1_draft = loan]` `→ operator`
   ↳ Fontes puts the bank's signed offer beside the draft for the existing yard.
   ↳ > **Alexander Fontes:** "The equipment on this offer is for that yard. The bank names the supplier here."

## operator | Who Runs It

> **Alexander Fontes:** "The building contract has its own papers. This page is for whoever will take over when the work is finished."

> `[if: flag.project1_draft == 'loan']` **Alexander Fontes:** "A state company costs us 44.0 up front with this offer. The bank pays the supplier directly when you sign. We owe the bank 12.0 billion whichever operator you choose. When the state company opens the yard, its earnings come to the Treasury."

> `[if: flag.project1_draft != 'loan']` **Alexander Fontes:** "A state company would cost us the full amount on this page. We pay the 65.0 now. Once the yard opens, the Treasury gets regular payments from the company."

> **Alexander Fontes:** "We could bring in a partner. We pay 39.0, a private operator pays the rest, and we share the income from the yard."

> **Lara Vento:** "Suppose the trains run full from the first week. Who gets the freight money if we sign the yard over?"

> **Alexander Fontes:** "With a concession, we don't put up any money. The operator pays us 15.0 at signature and keeps the income. By the end of the term I'd expect us to have earned more with a state company."

Marne turns back to the first page of the estimate.

> **Tobias Marne:** "We expect a private operator to carry more freight in the first year. Under a concession, it would set the service within the terms of the order. With a partnership, we'd share those decisions."

1. **"A state company runs it."** `[show if: flag.project1_draft != 'loan']` `[cost: 65 FC]` `[flag: project1_awarded = 4]` `[flag: control.project1 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I'll send the signed order to the site and ask when they can hold the first inspection."
2. **"A partnership with a private operator."** `[cost: 39 FC]` `[flag: project1_awarded = 4]` `[flag: control.project1 = mixed]`
   ↳ > **Tobias Marne:** "I'll send our copy down after you sign it. We'll need the partner's signature on the operating agreement this week."
3. **"A concession to a private operator."** `[gain: 15 FC]` `[flag: project1_awarded = 4]` `[flag: control.project1 = private]` `[-2 ECON]`
   ↳ > **Alexander Fontes:** "I'll book their payment once you've signed. The operator keeps the income from running the yard."
4. **"A concession to the foreign partner from Zharan."** `[show if: flag.contractor == 3 || flag.project1_draft == 'loan']` `[gain: 19.5 FC]` `[flag: project1_awarded = 4]` `[flag: control.project1 = private]` `[flag: concession_foreign.project1 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ > **Alexander Fontes:** "They pay 19.5 at signature. Their operating company will take charge when the yard opens."
6. **"A state company runs it, with the equipment loan."** `[show if: flag.project1_draft == 'loan']` `[cost: 44 FC]` `[flag: project1_awarded = 4]` `[flag: control.project1 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I'll send the equipment schedule with the signed order. The supplier can confirm a delivery date once the bank issues the payment."
5. **"Not today. Reserve the capital."** `[flag: project1_held = true]` `→ END`
   ↳ Marne closes the folder and takes it back.
   ↳ > **Tobias Marne:** "I'll let the site know to keep the estimate on file."

Fontes indicates the line for your signature. When you've signed, Marne collects the order and leaves the estimate with Fontes.

`[if: flag.project1_draft == 'engineers']` `[flag: rail_award_alignment = engineers]`
`[if: flag.project1_draft == 'tapira']` `[flag: rail_award_alignment = tapira]`
`[if: flag.project1_draft == 'loan']` `[flag: rail_award_alignment = engineers]` `[flag: rail_equipment_loan_signed = true]` `[zharan relation +2]`

→ END
