---
id: term-award-1-1
title: "The Signature Page"
kind: briefing
location: capital
required: true
scheduled: true
when: "flag.great_project == 1 && !flag.project1_held"
background: president-office
portraits: [marne, fontes, tuyu]
chapter: 3
turn: 3
---

⚙️ The first work order for the rare-earth mine (great-projects dossier A). Required when the mine is the selected project and not held; "return the estimate" and "reserve the capital" are complete answers. Tobias Marne wants to build and has the page ready; Alexander Fontes guards the money; Iracema Tuyú, who speaks for the Ibira Peoples' Council, is in the room when Lara consulted the councils first or overrode them, because the page carries what was said under the shelter in May. Tone: paperwork.
⚙️ Earlier decision answered for: the stance taken at the Tauá site at 3.1 (`p2-site-taua`), one opening and one order per stance. Parallel review (`taua_parallel_review`) or no site visit: the cleared yard, as before (`taua_award_scope = yard`). Consulted first (`taua_consulted`): two councils signed for the survey road and the landing only; the smaller first order (`taua_award_scope = road`) takes one turn longer (src/game/course.ts) and the full yard waits for the second scope (`region-taua-second-scope`, 6.1). Schedule kept over objections (`taua_forced`): the full yard, signed over two councils' objections (`taua_award_scope = full`, `ibira_consent_breach`). Who answers for it: Tuyú and the district officer at the incident of 4.1 (`p3-project-incident`), the second scope at 6.1, the residents at the campaign stop in Ibira (8.2). Simplification: the three orders pay the same price in the section below; a cheaper survey-road order is left for the tuning pass. No compass here: the stance moved it at 3.1; who runs the mine moves it below.

## opening

> `[if: !flag.taua_consulted && !flag.taua_forced]` **Tobias Marne:** "The title office cleared the old loading yard. Tuyú brought the two communities' signed access terms for that parcel. The third landing still has a hearing to come, so its road stays off this order."

> `[if: flag.taua_consulted]` **Tobias Marne:** "The councils met, as you asked at the site. Two of them signed. The third wants its hearing first. What they signed for is the survey road and the landing. The loading yard is not on their page."

> `[if: flag.taua_consulted]` **Iracema Tuyú:** "You said in May that nothing irreversible would start before we were heard. A road and a landing can be taken up again. A yard cannot. That is why the page is this size."

> `[if: flag.taua_forced]` **Tobias Marne:** "The title office cleared the whole yard on the existing schedule. Two councils filed objections. The procedure heard them and closed."

> `[if: flag.taua_forced]` **Iracema Tuyú:** "I came so that somebody from the river is in the room when it is signed. The objections are in the file. Nobody in this office has read them aloud."

1. **"Sign the work order for the cleared yard."** `[show if: !flag.taua_consulted && !flag.taua_forced]` `[flag: taua_award_scope = yard]` `→ operator`
2. **"Return the estimate for revision."** `[flag: project1_held = true]` `→ END`
   ↳ > **Alexander Fontes:** "I’ll leave the money uncommitted. The office can bring back a complete estimate."
3. **"Reserve the capital."** `[flag: project1_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I’ll tell the site there is no order to begin."
4. **"Sign the survey road and the landing."** `[show if: flag.taua_consulted]` `[flag: taua_award_scope = road]` `[approval +2 @ ibira]` `→ operator`
   ↳ > **Tobias Marne:** "It is a season slower. I'll plan the yard for the second order."
   ↳ > **Iracema Tuyú:** "I'll take the signed page back up the river myself."
5. **"Sign the full yard."** `[show if: flag.taua_forced]` `[flag: taua_award_scope = full]` `[flag: ibira_consent_breach = true]` `[approval_rv -3 @ ibira]` `→ operator`
   ↳ > **Tobias Marne:** "The crews can start at the yard this month."
   ↳ Tuyú writes the date in a small notebook and leaves before the others.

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
