---
id: term-award-1-6
title: "The Signature Page"
kind: briefing
location: capital
required: true
scheduled: true
when: "flag.great_project == 6 && !flag.project1_held"
background: president-office
portraits: [marne, fontes]
chapter: 3
turn: 3
---

⚙️ Required when the sanitation works is the selected project and not held (pacing dossier): the work order is the one decision of 3.3 that spends the capital kept since January. Keeping it unsigned or reserving the capital is a complete answer (`project1_held`), read by Marne at the second selection (`term-project-second`, 5.3).

## opening

> **Tobias Marne:** "The survey lists the streets that can be connected first. The contract still has to cover that work."

> `[if: flag.tamarin_first_phase_estimate]` **Tobias Marne:** "The engineer has cleared both plans. We have one street crew. It can do the lower blocks, which have more households, or the upper lane in Vila Tamarin, which still uses the temporary tanks. The other area will need a later order."

1. **"Sign the work order for the lower blocks."** `[flag: sanitation_first_service = lower_blocks]` `→ operator`
2. **"Sign the work order for Tamarin's upper lane."** `[show if: flag.tamarin_first_phase_estimate]` `[flag: sanitation_first_service = upper_lane]` `→ operator`
   ↳ > **Tobias Marne:** "The upper lane goes on the order. I'll tell the lower blocks to expect a new estimate before they get a date."
3. **"Return the estimate for revision."** `[flag: project1_held = true]` `→ END`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
4. **"Reserve the capital."** `[flag: project1_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."

## operator | Who Runs It

⚙️ Who runs it (Claude, skeleton; author's direction D4, second budget follow-up). The operating form of the finished project, chosen once, at signature; who builds it was settled earlier and is a separate fact. Must convey the trade in money and in plain words: a state company costs the whole price now and pays the Treasury every turn once it operates; a concession costs nothing, pays once, less than a state company would earn by the end of the term, and the country produces more, sooner; a partnership sits between on each. No figure for output. The foreign concession appears only when a foreign partner is already on the works; it pays more and ties the project to that partner. Compass: state company +2 ECON, concession -2 ECON, partnership none. Tone: Fontes reading three lines of a page, Marne adding one sentence; neither recommends. Figures: TUNING.control.project.

> **Alexander Fontes:** "Before you sign, the order needs the name of whoever runs the sanitation network when it opens. There are three ways to write it."

> **Alexander Fontes:** "A state company. We pay the 34.0 now. Once it operates, it pays the Treasury every turn."

> **Alexander Fontes:** "A partnership. We pay 20.5, a private operator pays the rest, and we share the income every turn."

> **Alexander Fontes:** "A concession. We pay nothing. The operator pays us 5.0 at signature and keeps the income. That is less than a state company would earn by the end of the term."

> **Tobias Marne:** "A private operator will get more out of it, and sooner. It will also be theirs to run."

1. **"A state company runs it."** `[cost: 34 FC]` `[flag: project1_awarded = 6]` `[flag: control.project1 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"A partnership with a private operator."** `[cost: 20.5 FC]` `[flag: project1_awarded = 6]` `[flag: control.project1 = mixed]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The partner signs the operating agreement this week."
3. **"A concession to a private operator."** `[gain: 5 FC]` `[flag: project1_awarded = 6]` `[flag: control.project1 = private]` `[-2 ECON]`
   ↳ > **Alexander Fontes:** "The payment arrives at signature. After that the Treasury has no line for it, in either column."
4. **"A concession to the foreign partner already on the works."** `[show if: flag.zharan_financing_project == 6]` `[gain: 6.5 FC]` `[flag: project1_awarded = 6]` `[flag: control.project1 = private]` `[flag: concession_foreign.project1 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ > **Alexander Fontes:** "They pay 6.5 at signature. Their bank and their operator come with it."
5. **"Not today. Reserve the capital."** `[flag: project1_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."

→ END
