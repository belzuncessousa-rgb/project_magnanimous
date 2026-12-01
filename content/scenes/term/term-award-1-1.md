---
id: term-award-1-1
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project == 1 && done.p2-site-taua && flag.taua_parallel_review && !flag.project1_held"
background: president-office
portraits: [marne, fontes]
chapter: 3
turn: 3
---

## opening

> **Tobias Marne:** "The title office cleared the old loading yard. Tuyú brought the two communities' signed access terms for that parcel. The third landing still has a hearing to come, so its road stays off this order."

1. **"Sign the work order for the cleared yard."** `[flag: taua_award_scope = yard]` `→ operator`
2. **"Return the estimate for revision."** `[flag: project1_held = true]` `→ END`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
3. **"Reserve the capital."** `[flag: project1_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."

## operator | Who Runs It

⚙️ Who runs it (Claude, skeleton; author's direction D4, second budget follow-up). The operating form of the finished project, chosen once, at signature; who builds it was settled earlier and is a separate fact. Must convey the trade in money and in plain words: a state company costs the whole price now and pays the Treasury every turn once it operates; a concession costs nothing, pays once, less than a state company would earn by the end of the term, and the country produces more, sooner; a partnership sits between on each. No figure for output. The foreign concession appears only when a foreign partner is already on the works; it pays more and ties the project to that partner. Compass: state company +2 ECON, concession -2 ECON, partnership none. Tone: Fontes reading three lines of a page, Marne adding one sentence; neither recommends. Figures: TUNING.control.project.

> **Alexander Fontes:** "Before you sign, the order needs the name of whoever runs the mine when it opens. There are three ways to write it."

> **Alexander Fontes:** "A state company. We pay the 61.0 now. Once it operates, it pays the Treasury every turn."

> **Alexander Fontes:** "A partnership. We pay 36.5, a private operator pays the rest, and we share the income every turn."

> **Alexander Fontes:** "A concession. We pay nothing. The operator pays us 20.0 at signature and keeps the income. That is less than a state company would earn by the end of the term."

> **Tobias Marne:** "A private operator will get more out of it, and sooner. It will also be theirs to run."

1. **"A state company runs it."** `[cost: 61 FC]` `[flag: project1_awarded = 1]` `[flag: control.project1 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"A partnership with a private operator."** `[cost: 36.5 FC]` `[flag: project1_awarded = 1]` `[flag: control.project1 = mixed]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The partner signs the operating agreement this week."
3. **"A concession to a private operator."** `[gain: 20 FC]` `[flag: project1_awarded = 1]` `[flag: control.project1 = private]` `[-2 ECON]`
   ↳ > **Alexander Fontes:** "The payment arrives at signature. After that the Treasury has no line for it, in either column."
4. **"A concession to the foreign partner already on the works."** `[show if: flag.zharan_in_ibira || flag.zharan_financing_project == 1]` `[gain: 26 FC]` `[flag: project1_awarded = 1]` `[flag: control.project1 = private]` `[flag: concession_foreign.project1 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ > **Alexander Fontes:** "They pay 26.0 at signature. Their bank and their operator come with it."
5. **"Not today. Reserve the capital."** `[flag: project1_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."

→ END
