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

## opening

Marne spreads a site plan on your desk and sets the draft work order beside it. Fontes has brought the Treasury figures. He gives you the page with the price and keeps a second copy in front of him.

`[if: flag.taua_consulted || flag.taua_forced]` Iracema Tuyú is sitting beside Marne. The map she brought to the shelter lies folded on her lap.

> **Tobias Marne:** "This is the first work order for Tauá. I'll show you the area it covers. If you're ready to use this draft, we'll fill in who operates the mine and put the finished page in front of you."

> `[if: !flag.taua_consulted && !flag.taua_forced && flag.taua_parallel_review]` **Tobias Marne:** "We kept the surveys going while the councils discussed access. Here's where those surveys stopped. The title office has since cleared the old loading yard, and Tuyú brought signed access terms from two councils for that parcel. The third landing still has its hearing to come. Its road is outside the order."

> `[if: !flag.taua_consulted && !flag.taua_forced && !flag.taua_parallel_review]` **Tobias Marne:** "The title office cleared the old loading yard. Tuyú brought signed access terms from two councils for that parcel. The third landing still has its hearing to come. Its road is outside the order."

> `[if: flag.taua_consulted]` **Tobias Marne:** "The councils met after our visit. Two agreed to work on the survey road and this landing. The third asked for its own hearing. The loading yard is outside the area they agreed on."

> `[if: flag.taua_consulted]` **Iracema Tuyú:** "You said in May that nothing irreversible would start before we were heard. People walked the route with the survey team. They agreed to work on the steps and the road they use to reach them. We still have to sit down over the yard."

> `[if: flag.taua_forced]` **Tobias Marne:** "The title office reviewed two councils' objections and cleared the full yard on the original timetable. The start date on this page still stands if you sign."

> `[if: flag.taua_forced]` **Iracema Tuyú:** "The objections are in the file. I'd like you to see the one about the landing before you sign. The council asked where people would walk when the trucks start coming through."

`[if: flag.taua_forced]` Marne takes the letters out from under the title office's finding and sets them beside your copy.

1. **"Prepare the order for the cleared yard."** `[show if: !flag.taua_consulted && !flag.taua_forced]` `[flag: project1_draft = yard]` `→ operator`
   ↳ Marne leaves the cleared parcel on your desk and opens the draft to the signature page.
2. **"Return the estimate for revision."** `[flag: project1_held = true]` `→ END`
   ↳ Fontes gathers both copies of the figures.
   ↳ > **Alexander Fontes:** "I'll leave the funds in reserve until Planning brings you a new estimate."
3. **"Reserve the capital."** `[flag: project1_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I'll leave the draft here. I'll tell the site the work order is on hold."
4. **"Include the survey road and the landing."** `[show if: flag.taua_consulted]` `[flag: project1_draft = road]` `→ operator`
   ↳ > **Tobias Marne:** "On this scope I expect the mine to open a season later. I'll leave the yard for a separate order."
   ↳ > **Iracema Tuyú:** "If you sign, may I take a copy? The boatman will want to see the landing works marked on it."
5. **"Put the full yard in the order."** `[show if: flag.taua_forced]` `[flag: project1_draft = full]` `→ operator`
   ↳ > **Tobias Marne:** "Once you sign, the crew can start on the full yard this month."
   ↳ Tuyú opens her notebook to the dates the councils filed their letters.

## operator | Who Runs It

Fontes points to a blank line above the place for your signature.

> **Alexander Fontes:** "The draft needs the operator before you can sign. That's the company responsible for the mine when the works are finished. I've put the financing for each arrangement on this sheet."

> **Alexander Fontes:** "A state company. We pay the 61.0 now. Once the mine opens, the company makes regular payments to the Treasury."

> **Alexander Fontes:** "With a partnership, we put up part of the cost. We pay 36.5, a private operator pays the rest, and we share the income once the mine opens."

> **Alexander Fontes:** "A concession requires no payment from the Treasury. The operator pays us 20.0 at signature and keeps the income from the mine. I expect the state company would pay us more over what's left of the term."

> **Tobias Marne:** "With a concession, I'd expect the company to get more ore out of the mine and reach that level sooner. The company would run the mine itself."

> `[if: flag.zharan_in_ibira || flag.zharan_financing_project == 1]` **Alexander Fontes:** "The Zharani offer for the concession is 26.0. We'd be accepting their operator and their bank with it."

1. **"A state company runs it."** `[cost: 61 FC]` `[flag: project1_awarded = 1]` `[flag: control.project1 = state]` `[+2 ECON]`
   ↳ Fontes fills in the line for a state company and passes the draft back to Marne.
2. **"A partnership with a private operator."** `[cost: 36.5 FC]` `[flag: project1_awarded = 1]` `[flag: control.project1 = mixed]`
   ↳ > **Tobias Marne:** "I'll have the partner sign the operating agreement this week."
3. **"A concession to a private operator."** `[gain: 20 FC]` `[flag: project1_awarded = 1]` `[flag: control.project1 = private]` `[-2 ECON]`
   ↳ Fontes enters the concession payment on the Treasury copy.
4. **"A concession to the foreign partner from Zharan."** `[show if: flag.zharan_in_ibira]` `[gain: 26 FC]` `[flag: project1_awarded = 1]` `[flag: control.project1 = private]` `[flag: concession_foreign.project1 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ Fontes enters the partner's offer on the Treasury copy and passes it to Marne to check.
7. **"A concession to the Arennian partner."** `[show if: flag.contractor == 2]` `[gain: 26 FC]` `[flag: project1_awarded = 1]` `[flag: control.project1 = private]` `[flag: concession_foreign.project1 = true]` `[-2 ECON]` `[federation relation +1]` `[zharan relation -1]`
   ↳ Fontes writes 26.0 on the Treasury copy. Marne enters Halvard Minerals as the operator at Tauá.
5. **"Not today. Reserve the capital."** `[flag: project1_held = true]` `→ END`
   ↳ Marne takes the draft off the blotter.
   ↳ > **Tobias Marne:** "I'll tell the site we're leaving the order unsigned."

`[if: flag.project1_draft == 'yard']` `[flag: taua_award_scope = yard]`
`[if: flag.project1_draft == 'road']` `[flag: taua_award_scope = road]` `[approval +2 @ ibira]`
`[if: flag.project1_draft == 'full']` `[flag: taua_award_scope = full]` `[flag: ibira_consent_breach = true]` `[approval_rv -3 @ ibira]`

Marne turns the completed page towards you. You sign below the line for the operator. He clips the plan to the order for dispatch to Tauá.

`[if: flag.project1_draft == 'road']` Tuyú waits for an office copy and folds it into the map she brought from the river.

`[if: flag.project1_draft == 'full']` Tuyú enters the date of the signature in her notebook next to the dates on the letters.

→ END
