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

Marne lays out the map of the first cisterns and a copy of the delivery schedule the towns are using now. Fontes places the unsigned works order beside them.

⚙️ The site visit comes back at the signature (Claude, skeleton; `term-project-site-second`, 6.1). One line by Marne naming who holds the cistern keys (`water_keys`). No line when the visit was not made.

> `[if: flag.water_keys == 'municipal']` **Tobias Marne:** "The order puts the municipalities in charge of the cisterns. I'll send the first list to the well-keepers' association so it can arrange training with the towns."

> `[if: flag.water_keys == 'state']` **Tobias Marne:** "The state utility will keep the keys. They've given us a phone number to put on the notices so people know who to call once the tanks are ready."

> `[if: flag.water_keys == 'estates']` **Tobias Marne:** "The order leaves the cisterns in the estates' keeping. The district office will need the name of the person responsible at each tank before it can tell families whom to ask."

> **Lara Vento:** "Which of these stops could the water trucks give up?"

Marne puts the map over the delivery schedule. Three of the stops disappear under the margin. He draws the sheet back until you can see them again.

> **Tobias Marne:** "None yet. Even when the first cisterns fill, the people out here will still need a delivery. If we pay for the digging out of the truck money, they'll run dry before we get a tank to them."

1. **"Prepare the work order."** `→ operator`
2. **"Return the estimate for revision."** `[flag: project2_held = true]` `→ END`
   ↳ > **Alexander Fontes:** "I'll leave the capital uncommitted and ask Planning for a revised cost of the first connections."
3. **"Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I'll tell the district the works order stayed unsigned. The trucks should keep to their current delivery list."

## operator | Who Runs It

⚙️ Who runs it (Claude, skeleton; author's direction D4, second budget follow-up). The operating form of the finished project, chosen once, at signature; who builds it was settled earlier and is a separate fact. Must convey the trade in money and in plain words: a state company costs the whole price now and pays the Treasury every turn once it operates; a concession costs nothing, pays once, less than a state company would earn by the end of the term, and the country produces more, sooner; a partnership sits between on each. No figure for output. The foreign concession appears only when a foreign partner is already on the works; it pays more and ties the project to that partner. Compass: state company +2 ECON, concession -2 ECON, partnership none. Tone: Fontes reading three lines of a page, Marne adding one sentence; neither recommends. Figures: TUNING.control.project.

> **Alexander Fontes:** "Marne's map tells you who can open each tank. What I need here is the name of the company that takes over the whole system when the builders finish."

> `[if: flag.project2_advance > 0]` **Alexander Fontes:** "The earlier advance is in the accounts already. It gives the partner no operating right on its own. If we leave the order unsigned, Treasury has to send it back."

> **Alexander Fontes:** "If we set up a state company, we cover the whole bill. We pay the 43.0 now. The Treasury gets the receipts once the water starts running."

> **Lara Vento:** "We have to keep those trucks on the road too. How much would we need today if somebody shared the cost?"

> **Alexander Fontes:** "A partnership. We pay 26.0, a private operator pays the rest, and we share the receipts from the system."

> **Alexander Fontes:** "A concession would need no payment from Treasury. The operator pays us 3.0 at signature and keeps the receipts. I'd expect more to reach the Treasury through a state company by the end of the term."

> **Tobias Marne:** "I'd expect a company with a concession to get more of the system running sooner. They'll still need to know which towns they're serving and who's allowed to open each tank."

> `[if: flag.project2_financing == 'federation' || flag.project2_financing == 'zharan' || flag.project2_financing == 'both']` **Alexander Fontes:** "The foreign concession offer is 4.0 at signature. It would put that partner's operator in charge. I've put the advance on its own line."

1. **"A state company runs it."** `[cost: 43 FC]` `[flag: project2_awarded = 3]` `[flag: control.project2 = state]` `[+2 ECON]`
   ↳ Marne enters the state company as operator and puts the first inspection schedule behind the draft.
2. **"A partnership with a private operator."** `[cost: 26 FC]` `[flag: project2_awarded = 3]` `[flag: control.project2 = mixed]`
   ↳ > **Tobias Marne:** "I'll send the partner the system's operating terms and the list of cisterns it will have to coordinate with."
3. **"A concession to a private operator."** `[gain: 3 FC]` `[flag: project2_awarded = 3]` `[flag: control.project2 = private]` `[-2 ECON]`
   ↳ Fontes enters the one-time payment. Marne leaves the approved coverage map with the operating terms.
4. **"A concession to the foreign partner from Zharan."** `[show if: flag.project2_financing == 'zharan' || flag.project2_financing == 'both']` `[gain: 4 FC]` `[flag: project2_awarded = 3]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ > **Alexander Fontes:** "I'll enter the 4.0 for the concession and put the Zharani operator's name on the handover sheet."
7. **"A concession to the Arennian partner."** `[show if: flag.project2_financing == 'federation' || flag.project2_financing == 'both']` `[gain: 4 FC]` `[flag: project2_awarded = 3]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[federation relation +1]` `[zharan relation -1]`
   ↳ Fontes records the 4.0 from the Arennian operator on the concession page. Marne checks its name against the handover papers.
5. **"Not today. Reserve the capital."** `[flag: project2_held = true]`
   ↳ > **Tobias Marne:** "I'll put the draft away and tell the site to keep using the existing delivery schedule."

`[if: flag.project2_awarded == 3]` You sign the order. Marne sends it to the contract office with the cistern list attached.

→ END
