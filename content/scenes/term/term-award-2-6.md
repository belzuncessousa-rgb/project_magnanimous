---
id: term-award-2-6
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2 == 6"
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 1
---

## opening

Marne brings a bound copy of the new appraisal. He opens it at the foldout map. The upper lane and the lower blocks have separate address lists, each with a space for the work order number.

> `[if: flag.project1_held && flag.great_project == 6]` **Tobias Marne:** "We kept the old survey when you left the order unsigned. The engineers have gone back over the streets and checked what it would take to serve them now."

> **Tobias Marne:** "The new appraisal clears two plans. We have one street crew. It can take the lower blocks, which have more houses, or the upper lane in Vila Tamarin, where they're still using temporary tanks. Whichever area waits will need its own work order."

> **Alexander Fontes:** "I'll attach the addresses you choose. Then we can complete the operating agreement and sign the order."

1. **"Prepare the order for the lower blocks."** `[flag: project2_draft = lower_blocks]` `→ operator`
   ↳ Marne slips the lower blocks' list under the order. He leaves the upper lane's list in the appraisal.
2. **"Prepare the order for Tamarin's upper lane."** `[flag: project2_draft = upper_lane]` `→ operator`
   ↳ Marne clips the upper lane's list to the order.
   ↳ > **Tobias Marne:** "If you sign for the upper lane, the works office will have to update the lower blocks' estimate. The district will need it before they can put a date on the notice."
3. **"Return the estimate for revision."** `[flag: project2_held = true]` `→ END`
   ↳ Fontes puts the estimate back inside the appraisal.
   ↳ > **Alexander Fontes:** "I'll leave the money uncommitted while Planning revises it. Both lists can stay with the survey."
4. **"Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I'll tell the works office to file the appraisal. The district can let households know to keep using the tanks."

## operator | Who Runs It

⚙️ Who runs it (Claude, skeleton; author's direction D4, second budget follow-up). The operating form of the finished project, chosen once, at signature; who builds it was settled earlier and is a separate fact. Must convey the trade in money and in plain words: a state company costs the whole price now and pays the Treasury every turn once it operates; a concession costs nothing, pays once, less than a state company would earn by the end of the term, and the country produces more, sooner; a partnership sits between on each. No figure for output. The foreign concession appears only when a foreign partner is already on the works; it pays more and ties the project to that partner. Compass: state company +2 ECON, concession -2 ECON, partnership none. Tone: Fontes reading three lines of a page, Marne adding one sentence; neither recommends. Figures: TUNING.control.project.

Fontes checks which address list is attached and sets out the operating agreement.

> **Alexander Fontes:** "We still need to decide who will run the network after the crew has finished. With a state company, the whole cost is ours. We pay the 36.0 now. The income comes to Treasury once service starts."

> **Alexander Fontes:** "We could share the cost with a partner. We pay 21.5, a private operator pays the rest, and we split the income once the network opens."

> **Lara Vento:** "That last figure looks low. What have we sold them for it?"

> **Alexander Fontes:** "With a concession we wouldn't have to put up any money. The operator pays us 3.0 at signature and keeps the income. We'd earn more by the end of the term with a state company."

> `[if: flag.zharan_financing_project == 6]` **Alexander Fontes:** "The foreign partner offers 4.0. Its operator would hold the concession."

> **Tobias Marne:** "I'd expect a company with a concession to get the plant up to capacity sooner. We'd have a say in those decisions with a partner. The crew in the street still has to finish the same work before anyone can use the sewer."

1. **"A state company runs it."** `[cost: 36 FC]` `[flag: project2_awarded = 6]` `[flag: control.project2 = state]` `[+2 ECON]`
   ↳ You sign. Fontes records the charge, and Marne takes the site's copy out of the folder.
   ↳ > **Tobias Marne:** "I'll send the work order today. The district gets the list of addresses and the inspection schedule."
2. **"A partnership with a private operator."** `[cost: 21.5 FC]` `[flag: project2_awarded = 6]` `[flag: control.project2 = mixed]`
   ↳ You sign. Fontes takes the operating agreement and leaves the work order with Marne.
   ↳ > **Alexander Fontes:** "The partner signs this week. I'll send them the inspections that have to be completed before handover."
3. **"A concession to a private operator."** `[gain: 3 FC]` `[flag: project2_awarded = 6]` `[flag: control.project2 = private]` `[-2 ECON]`
   ↳ You sign. Fontes marks the payment due under the concession. Marne checks that the district's copy has the address list.
   ↳ > **Tobias Marne:** "The district can post this. The operator takes over once the work has passed inspection."
4. **"A concession to the foreign partner from Zharan."** `[show if: flag.project2_financing == 'zharan' || flag.project2_financing == 'both']` `[gain: 4 FC]` `[flag: project2_awarded = 6]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ You sign. Fontes sets aside the payment instructions from the partner's bank.
   ↳ > **Tobias Marne:** "I'll send the district the scope and give the partner's operator a copy of the handover terms."
7. **"A concession to the Arennian partner."** `[show if: flag.project2_financing == 'federation' || flag.project2_financing == 'both']` `[gain: 4 FC]` `[flag: project2_awarded = 6]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[federation relation +1]` `[zharan relation -1]`
   ↳ You sign. Fontes records the payment of 4.0 while Marne clips the address list to the operator's copy.
5. **"Not today. Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ Fontes puts the unsigned agreement back in front of the addresses.
   ↳ > **Tobias Marne:** "I'll file both plans and tell the site the crew is on hold."

`[if: flag.project2_draft == 'lower_blocks']` `[flag: sanitation_first_service = lower_blocks]`
`[if: flag.project2_draft == 'upper_lane']` `[flag: sanitation_first_service = upper_lane]`

→ END
