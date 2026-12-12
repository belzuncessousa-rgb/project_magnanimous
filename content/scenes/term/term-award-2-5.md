---
id: term-award-2-5
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2 == 5"
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 1
---

## opening

Marne opens the river plan beside a sheet of proposed sailing times. The survey has a tab for each landing. The work order lies unsigned beside them.

> **Tobias Marne:** "This order pays for work at the landings. To run a regular boat we'll still need an operator and sailing times it can confirm."

> `[if: flag.ibira_landing == 'suspended']` **Tobias Marne:** "This is the stretch where work stopped. See the path up from the landing? We're still paying for that in this estimate. I can't ask you to sign it until we've settled who can use the path."

> `[if: flag.ibira_landing == 'revision']` **Tobias Marne:** "The community is waiting to see the revised plan. This drawing still leaves out both places their boat ties up. Planning has to put them and the path on the map, and bring the access and environmental terms back to the people who use it."

> `[if: flag.ibira_landing == 'excluded']` **Tobias Marne:** "I've taken the disputed landing and its path off the order. The work covers the landings with clearance. The request about the excluded stretch stays in the title office's file."

> `[if: !flag.ibira_landing]` **Tobias Marne:** "I've listed the landings where the office can bring forward work. The operator will still need to check the access conditions at each stop before it puts that stop on the timetable."

1. **"Prepare the order for agreed landings."** `[show if: flag.ibira_landing != 'suspended' && flag.ibira_landing != 'revision']` `→ operator`
2. **"Return the estimate for revision."** `[flag: project2_held = true]` `→ END`
   ↳ > **Alexander Fontes:** "I'll keep the capital in reserve until Planning comes back with the landings and the cost on the same sheet."
3. **"Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I'll tell the river office the draft stayed unsigned. It can keep using the existing notices."

## operator | Who Runs It

⚙️ Who runs it (Claude, skeleton; author's direction D4, second budget follow-up). The operating form of the finished project, chosen once, at signature; who builds it was settled earlier and is a separate fact. Must convey the trade in money and in plain words: a state company costs the whole price now and pays the Treasury every turn once it operates; a concession costs nothing, pays once, less than a state company would earn by the end of the term, and the country produces more, sooner; a partnership sits between on each. No figure for output. The foreign concession appears only when a foreign partner is already on the works; it pays more and ties the project to that partner. Compass: state company +2 ECON, concession -2 ECON, partnership none. Tone: Fontes reading three lines of a page, Marne adding one sentence; neither recommends. Figures: TUNING.control.project.

> **Alexander Fontes:** "The builders will hand us the landings when they're ready. What we need here is the name of whoever's going to run the boats."

> `[if: flag.project2_advance > 0]` **Alexander Fontes:** "The advance is already in the accounts. A concession would give an operator separate rights under this order. Leave the order unsigned and the advance goes back."

> **Alexander Fontes:** "We could set up a state company. We pay the 40.0 now. Once the boats are running, the fares go to the Treasury."

> **Lara Vento:** "What if the fares in the first year barely cover the crews? Could we share that risk?"

> **Alexander Fontes:** "A partnership. We pay 24.0, a private operator pays the rest, and we share the receipts from the service."

> **Alexander Fontes:** "A concession requires no Treasury payment. The operator pays us 6.0 at signature and keeps the service receipts. A state company would pay more to the Treasury across the rest of the term."

> **Tobias Marne:** "I'd expect a concession operator to put more boats into regular use sooner. They would still be working from the list of stops that the order covers."

> `[if: flag.project2_financing == 'federation' || flag.project2_financing == 'zharan' || flag.project2_financing == 'both']` **Alexander Fontes:** "The foreign concession offer is 8.0 at signature. That gives the named partner's operator the service. It is a separate entry from the financing advance."

1. **"A state company runs it."** `[cost: 40 FC]` `[flag: project2_awarded = 5]` `[flag: control.project2 = state]` `[+2 ECON]`
   ↳ Marne enters the state company on the operating page and gives Fontes the list of landings for the signed copy.
2. **"A partnership with a private operator."** `[cost: 24 FC]` `[flag: project2_awarded = 5]` `[flag: control.project2 = mixed]`
   ↳ > **Tobias Marne:** "I'll send the partner the list of landings and ask for a timetable it can confirm once the inspections are done."
3. **"A concession to a private operator."** `[gain: 6 FC]` `[flag: project2_awarded = 5]` `[flag: control.project2 = private]` `[-2 ECON]`
   ↳ Fontes enters the one-time payment and leaves the requirements for access attached to the operator's copy.
4. **"A concession to the foreign partner from Zharan."** `[show if: !flag.zharan_financing_closed && (flag.project2_financing == 'zharan' || flag.project2_financing == 'both')]` `[gain: 8 FC]` `[flag: project2_awarded = 5]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ > **Alexander Fontes:** "I'll enter the 8.0 for the concession and send the Zharani operator the terms for the agreed landings."
7. **"A concession to the Arennian partner."** `[show if: flag.project2_financing == 'federation' || flag.project2_financing == 'both']` `[gain: 8 FC]` `[flag: project2_awarded = 5]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[federation relation +1]` `[zharan relation -1]`
   ↳ Fontes enters the Arennian operator's 8.0 on the concession line. Marne sets aside its copy of the agreed landings.
5. **"Not today. Reserve the capital."** `[flag: project2_held = true]`
   ↳ > **Tobias Marne:** "I'll put the draft away with the river plan and tell the site office to wait."

`[if: flag.project2_awarded == 5]` You sign the order. Marne takes the list of landings with the operating page for the river office.

→ END
