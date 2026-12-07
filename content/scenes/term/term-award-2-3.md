---
id: term-award-2-3
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2 == 3"
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 1
---

## opening

⚙️ The site visit comes back at the signature (Claude, skeleton; `term-project-site-second`, 6.1). One line by Marne naming who holds the cistern keys (`water_keys`). No line when the visit was not made.

> `[if: flag.water_keys == 'municipal']` **Tobias Marne:** "The order names the municipalities as keepers of the cisterns. The well-keepers' association starts its training this month."

> `[if: flag.water_keys == 'state']` **Tobias Marne:** "The order names the state utility as keeper of the cisterns. It has printed the telephone number already."

> `[if: flag.water_keys == 'estates']` **Tobias Marne:** "The order leaves the cisterns in the estates' keeping. Their agent has asked for six copies."

> **Tobias Marne:** "The first works would reach only part of the area. The current relief deliveries have to continue."

1. **"Prepare the work order."** `→ operator`
2. **"Return the estimate for revision."** `[flag: project2_held = true]` `→ END`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
3. **"Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."

## operator | Who Runs It

⚙️ Who runs it (Claude, skeleton; author's direction D4, second budget follow-up). The operating form of the finished project, chosen once, at signature; who builds it was settled earlier and is a separate fact. Must convey the trade in money and in plain words: a state company costs the whole price now and pays the Treasury every turn once it operates; a concession costs nothing, pays once, less than a state company would earn by the end of the term, and the country produces more, sooner; a partnership sits between on each. No figure for output. The foreign concession appears only when a foreign partner is already on the works; it pays more and ties the project to that partner. Compass: state company +2 ECON, concession -2 ECON, partnership none. Tone: Fontes reading three lines of a page, Marne adding one sentence; neither recommends. Figures: TUNING.control.project.

> **Alexander Fontes:** "Before you sign, the order needs the name of whoever runs the water system when it opens. There are three ways to write it."

> **Alexander Fontes:** "A state company. We pay the 43.0 now. Once it operates, it pays the Treasury every turn."

> **Alexander Fontes:** "A partnership. We pay 26.0, a private operator pays the rest, and we share the income every turn."

> **Alexander Fontes:** "A concession. We pay nothing. The operator pays us 3.0 at signature and keeps the income. That is less than a state company would earn by the end of the term."

> **Tobias Marne:** "A private operator will get more out of it, and sooner. It will also be theirs to run."

1. **"A state company runs it."** `[cost: 43 FC]` `[flag: project2_awarded = 3]` `[flag: control.project2 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The first inspection is still ahead of us."
2. **"A partnership with a private operator."** `[cost: 26 FC]` `[flag: project2_awarded = 3]` `[flag: control.project2 = mixed]`
   ↳ > **Tobias Marne:** "I’ll send the order to the site. The partner signs the operating agreement this week."
3. **"A concession to a private operator."** `[gain: 3 FC]` `[flag: project2_awarded = 3]` `[flag: control.project2 = private]` `[-2 ECON]`
   ↳ > **Alexander Fontes:** "The payment arrives at signature. After that the Treasury has no line for it, in either column."
4. **"A concession to the foreign partner from Zharan."** `[show if: flag.project2_financing == 'zharan' || flag.project2_financing == 'both']` `[gain: 4 FC]` `[flag: project2_awarded = 3]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ > **Alexander Fontes:** "They pay 4.0 at signature. Their bank and their operator come with it."
7. **"A concession to the Arennian partner."** `[show if: flag.project2_financing == 'federation' || flag.project2_financing == 'both']` `[gain: 4 FC]` `[flag: project2_awarded = 3]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[federation relation +1]` `[zharan relation -1]`
   ↳ Fontes records the payment of 4.0. Marne adds the operator's name to the water system handover papers.
5. **"Not today. Reserve the capital."** `[flag: project2_held = true]`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."

→ END
