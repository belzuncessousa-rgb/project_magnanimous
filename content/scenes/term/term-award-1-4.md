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

⚙️ Required when the railway is the selected project and not held (pacing dossier): the work order is the one decision of 3.3 that spends the capital kept since January. Keeping it unsigned or reserving the capital is a complete answer (`project1_held`), read by Marne at the second selection (`term-project-second`, 5.3).

## opening

> **Tobias Marne:** "We can open the junction ahead of the full line. The engineers' plan uses the existing yard. Tapira's proposal puts the loading point closer to the warehouses, including the governor's."

> `[if: flag.rail_route == 3]` **Tobias Marne:** "The towns that came to the hearing asked for the same loading terms as the big warehouses. The yard operator agreed. Those terms are in Tapira's copy."

> `[if: flag.rail_route == 2]` **Tobias Marne:** "The state sent us its land and cost papers. Its yard operator will sign if the order includes published loading charges for every producer."

> `[if: flag.rail_route != 2 && flag.rail_route != 3]` **Tobias Marne:** "The engineers have clearance for the existing yard. Tapira's proposal would need a separate review of access and land."

1. **"Sign the work order for the existing yard."** `[flag: rail_award_alignment = engineers]` `→ operator`
   ↳ > **Tobias Marne:** "I'll give the towns the stops and access points this order covers."
2. **"Sign Tapira's alignment with the published loading terms."** `[show if: flag.rail_route == 2 || flag.rail_route == 3]` `[flag: rail_award_alignment = tapira]` `→ operator`
   ↳ > **Tobias Marne:** "I'll send the access terms with the order. The operator has to put up the same schedule at both entrances."
3. **"Keep the railway unsigned for a later investment decision."** `[flag: project1_held = true]` `→ END`
   ↳ > **Alexander Fontes:** "I'll keep the capital available. Planning will file the clearance we already have and the work each alternative still needs."
4. **"Sign the existing yard with the Zharani equipment loan."** `[show if: flag.project_financing_followup == 'early_equipment']` `[flag: rail_award_alignment = engineers]` `[flag: rail_equipment_loan_signed = true]` `[zharan relation +2]` `→ operator`
   ↳ > **Alexander Fontes:** "The bank pays its named supplier. We take on the 12.0 billion debt at signature. The contract covers the cleared yard and its loading equipment."

## operator | Who Runs It

⚙️ Who runs it (Claude, skeleton; author's direction D4, second budget follow-up). The operating form of the finished project, chosen once, at signature; who builds it was settled earlier and is a separate fact. Must convey the trade in money and in plain words: a state company costs the whole price now and pays the Treasury every turn once it operates; a concession costs nothing, pays once, less than a state company would earn by the end of the term, and the country produces more, sooner; a partnership sits between on each. No figure for output. The foreign concession appears only when a foreign partner is already on the works; it pays more and ties the project to that partner. With the Zharani equipment loan signed the state company pays less at signature (the bank pays its supplier, and the debt is ours). Compass: state company +2 ECON, concession -2 ECON, partnership none. Tone: Fontes reading three lines of a page, Marne adding one sentence; neither recommends. Figures: TUNING.control.project.

> **Alexander Fontes:** "Before you sign, the order needs the name of whoever runs the railway when it opens. There are three ways to write it."

> **Alexander Fontes:** "A state company. We pay the 65.0 now. Once it operates, it pays the Treasury every turn."

> **Alexander Fontes:** "A partnership. We pay 39.0, a private operator pays the rest, and we share the income every turn."

> **Alexander Fontes:** "A concession. We pay nothing. The operator pays us 15.0 at signature and keeps the income. That is less than a state company would earn by the end of the term."

> **Tobias Marne:** "A private operator will get more out of it, and sooner. It will also be theirs to run."

1. **"A state company runs it."** `[show if: !flag.rail_equipment_loan_signed]` `[cost: 65 FC]` `[flag: project1_awarded = 4]` `[flag: control.project1 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"A partnership with a private operator."** `[cost: 39 FC]` `[flag: project1_awarded = 4]` `[flag: control.project1 = mixed]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The partner signs the operating agreement this week."
3. **"A concession to a private operator."** `[gain: 15 FC]` `[flag: project1_awarded = 4]` `[flag: control.project1 = private]` `[-2 ECON]`
   ↳ > **Alexander Fontes:** "The payment arrives at signature. After that the Treasury has no line for it, in either column."
4. **"A concession to the foreign partner already on the works."** `[show if: flag.contractor == 3 || flag.zharan_financing_project == 4]` `[gain: 19.5 FC]` `[flag: project1_awarded = 4]` `[flag: control.project1 = private]` `[flag: concession_foreign.project1 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ > **Alexander Fontes:** "They pay 19.5 at signature. Their bank and their operator come with it."
6. **"A state company runs it, with the equipment loan."** `[show if: flag.rail_equipment_loan_signed]` `[cost: 44 FC]` `[flag: project1_awarded = 4]` `[flag: control.project1 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I’ll send the signed order to the supplier and put the bank's payment on the equipment schedule."
5. **"Not today. Reserve the capital."** `[flag: project1_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."

→ END
