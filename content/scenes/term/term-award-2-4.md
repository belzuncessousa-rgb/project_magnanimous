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

1. **"Sign the work order for the existing yard."** `[flag: rail_award_alignment = engineers]` `→ operator`
2. **"Sign Tapira's alignment with the published loading terms."** `[show if: flag.rail_route == 2 || flag.rail_route == 3]` `[flag: rail_award_alignment = tapira]` `→ operator`
   ↳ > **Tobias Marne:** "I'll send the order and the loading terms together."
3. **"Return the estimate for revision."** `[flag: project2_held = true]` `→ END`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
4. **"Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
5. **"Sign the order for the existing yard with the Zharani equipment loan."** `[show if: flag.zharan_financing_project == 4 && flag.project_financing_followup == 'smaller_quote']` `[flag: rail_award_alignment = engineers]` `[flag: rail_equipment_loan_signed = true]` `[zharan relation +2]` `→ operator`
   ↳ > **Tobias Marne:** "I'll send the signed order to the supplier and put the bank's payment on the equipment schedule."

## operator | Who Runs It

⚙️ Who runs it (Claude, skeleton; author's direction D4, second budget follow-up). The operating form of the finished project, chosen once, at signature; who builds it was settled earlier and is a separate fact. Must convey the trade in money and in plain words: a state company costs the whole price now and pays the Treasury every turn once it operates; a concession costs nothing, pays once, less than a state company would earn by the end of the term, and the country produces more, sooner; a partnership sits between on each. No figure for output. The foreign concession appears only when a foreign partner is already on the works; it pays more and ties the project to that partner. With the Zharani equipment loan signed the state company pays less at signature (the bank pays its supplier, and the debt is ours). Compass: state company +2 ECON, concession -2 ECON, partnership none. Tone: Fontes reading three lines of a page, Marne adding one sentence; neither recommends. Figures: TUNING.control.project.

> **Alexander Fontes:** "Before you sign, the order needs the name of whoever runs the railway when it opens. There are three ways to write it."

> **Alexander Fontes:** "A state company. We pay the 68.0 now. Once it operates, it pays the Treasury every turn."

> **Alexander Fontes:** "A partnership. We pay 41.0, a private operator pays the rest, and we share the income every turn."

> **Alexander Fontes:** "A concession. We pay nothing. The operator pays us 9.0 at signature and keeps the income. That is less than a state company would earn by the end of the term."

> **Tobias Marne:** "A private operator will get more out of it, and sooner. It will also be theirs to run."

1. **"A state company runs it."** `[show if: !flag.rail_equipment_loan_signed]` `[cost: 68 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"A partnership with a private operator."** `[cost: 41 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = mixed]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The partner signs the operating agreement this week."
3. **"A concession to a private operator."** `[gain: 9 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = private]` `[-2 ECON]`
   ↳ > **Alexander Fontes:** "The payment arrives at signature. After that the Treasury has no line for it, in either column."
4. **"A concession to the foreign partner already on the works."** `[show if: flag.zharan_financing_project == 4]` `[gain: 11.5 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ > **Alexander Fontes:** "They pay 11.5 at signature. Their bank and their operator come with it."
6. **"A state company runs it, with the equipment loan."** `[show if: flag.rail_equipment_loan_signed]` `[cost: 47 FC]` `[flag: project2_awarded = 4]` `[flag: control.project2 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I’ll send the signed order to the supplier and put the bank's payment on the equipment schedule."
5. **"Not today. Reserve the capital."** `[flag: project2_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."

→ END
