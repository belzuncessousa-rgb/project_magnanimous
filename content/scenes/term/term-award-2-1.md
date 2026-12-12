---
id: term-award-2-1
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2 == 1 && flag.taua_second_scope == 'yard' && !flag.project2_held"
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 1
---

## opening

Marne sets a copy of the councils' map beside the draft order. The yard is shaded on both copies. Someone in the contract office has added the parcel number in the margin.

> **Tobias Marne:** "This is the yard the two councils agreed to and the title office cleared. The third landing and its road are both outside the line. That hearing can still go ahead on its own."

Fontes turns the draft to the signature page.

> **Alexander Fontes:** "If you're satisfied with the boundary, we can fill in the operator. Then the order will be ready for your signature."

1. **"Prepare the order for the cleared yard."** `[flag: project2_draft = yard]` `→ operator`
   ↳ Marne leaves the signed map open beside the draft and slides the Treasury figures towards you.
2. **"Return the estimate for revision."** `[flag: project2_held = true]` `→ END`
   ↳ > **Alexander Fontes:** "I'll send the figures back to Planning. The funds stay in reserve while they revise the estimate."
3. **"Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I'll tell the site the order is on hold. I'll keep the map with the draft."

## operator | Who Runs It

> **Alexander Fontes:** "Let me go through the figures with you before you decide. Some of the money changes hands today. The rest depends on how well the mine does once it opens."

> **Alexander Fontes:** "If we want all the income, we'd have to set up a state company. We pay the 65.0 now. The Treasury starts getting regular payments when the mine opens."

> **Alexander Fontes:** "In a partnership, we share the cost. We pay 39.0, a private operator pays the rest, and we split the income once the mine opens."

> **Lara Vento:** "Why is there a payment to us on the day we sign? Nobody has taken so much as a stone out yet."

> **Alexander Fontes:** "A concession requires no payment from us. The operator pays us 12.0 at signature and keeps the income from production. A state company would be worth more to the Treasury over the rest of the term."

> **Tobias Marne:** "Under a concession, the company makes the decisions about production. I'd expect it to increase output more quickly than we could on our own."

> `[if: flag.zharan_financing_project == 1 && !flag.zharan_financing_closed]` **Alexander Fontes:** "The Zharani offer for the concession is 15.5. Their own operator would take over once the mine is open."

1. **"A state company runs it."** `[cost: 65 FC]` `[flag: project2_awarded = 1]` `[flag: control.project2 = state]` `[+2 ECON]`
   ↳ Fontes fills in the line for a state company. Marne checks it against the Treasury sheet.
2. **"A partnership with a private operator."** `[cost: 39 FC]` `[flag: project2_awarded = 1]` `[flag: control.project2 = mixed]`
   ↳ > **Tobias Marne:** "I'll arrange for the partner to sign its operating agreement this week."
3. **"A concession to a private operator."** `[gain: 12 FC]` `[flag: project2_awarded = 1]` `[flag: control.project2 = private]` `[-2 ECON]`
   ↳ Fontes enters the one-time payment on the Treasury copy and returns the order to Marne.
4. **"A concession to the foreign partner from Zharan."** `[show if: !flag.zharan_financing_closed && (flag.project2_financing == 'zharan' || flag.project2_financing == 'both')]` `[gain: 15.5 FC]` `[flag: project2_awarded = 1]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ Fontes records the foreign partner's offer on the Treasury copy.
7. **"A concession to the Arennian partner."** `[show if: flag.project2_financing == 'federation' || flag.project2_financing == 'both']` `[gain: 15.5 FC]` `[flag: project2_awarded = 1]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[federation relation +1]` `[zharan relation -1]`
   ↳ Fontes enters 15.5 beside the Arennian operator's name. Marne sets aside a copy of the yard plan for the operator.
5. **"Not today. Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ Marne puts the cap back on his pen.
   ↳ > **Tobias Marne:** "I'll tell the site we're leaving the order unsigned."

`[if: flag.project2_draft == 'yard']` `[flag: taua_award_scope = yard]`

You sign the completed order. Marne puts a copy of the councils' map with the papers for the site office.

→ END
