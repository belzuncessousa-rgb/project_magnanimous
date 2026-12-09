---
id: term-award-2-2
title: "The Signature Page"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2 == 2"
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 1
---

## opening

Marne unfolds the plan of the Atiaiaba laboratories. In the margin the rector has pencilled in how many students he thinks they can take in the first year. He's still waiting for confirmation from staff and the firms offering placements.

⚙️ The site visit comes back at the signature (Claude, skeleton; `term-project-site-second`, 6.1). One line by Marne naming who was given the laboratories that morning (`hub_partner`), so the award is signed knowing whose project it now is. No line when the visit was not made.

> `[if: flag.hub_partner == 'university']` **Tobias Marne:** "The university would run the laboratories. The rector has the proposed intake and will confirm which firms can take students."

> `[if: flag.hub_partner == 'strawberry']` **Tobias Marne:** "Under these terms, Strawberry's engineers have the laboratory keys from the day the labs open. The rector still needs the hours set aside for students in writing."

> `[if: flag.hub_partner == 'veldmoor']` **Tobias Marne:** "We've named the Academy of Veldmoor as the research partner. Education will ask it and the rector for a staff list before we set an intake date."

1. **"Prepare the work order."** `→ operator`
2. **"Return the estimate for revision."** `[flag: project2_held = true]` `→ END`
   ↳ > **Alexander Fontes:** "I'll send the estimate back to Planning. The capital stays in reserve while the campus costs are checked."
3. **"Reserve the capital."** `[flag: project2_held = true]` `→ END`
   ↳ > **Tobias Marne:** "I'll tell the rector the work order is unsigned. He can keep the intake estimate on file."

## operator | Who Runs It

⚙️ Who runs it (Claude, skeleton; author's direction D4, second budget follow-up). The operating form of the finished project, chosen once, at signature; who builds it was settled earlier and is a separate fact. Must convey the trade in money and in plain words: a state company costs the whole price now and pays the Treasury every turn once it operates; a concession costs nothing, pays once, less than a state company would earn by the end of the term, and the country produces more, sooner; a partnership sits between on each. No figure for output. The foreign concession appears only when a foreign partner is already on the works; it pays more and ties the project to that partner. Compass: state company +2 ECON, concession -2 ECON, partnership none. Tone: Fontes reading three lines of a page, Marne adding one sentence; neither recommends. Figures: TUNING.control.project.

> **Alexander Fontes:** "We've settled who gets the keys to the laboratories. We still have to decide who'll run the whole hub and how we'll pay for it. The builders have a separate contract."

> `[if: flag.project2_advance > 0]` **Alexander Fontes:** "The advance we took earlier is already in the accounts. The operating choice is separate. If the order stays unsigned, the advance goes back."

> **Alexander Fontes:** "Let's start with what it would cost to run the hub ourselves. We pay the 50.0 now. Once the hub opens, the state company makes regular payments to the Treasury."

> **Lara Vento:** "Does keeping the laboratories here mean Treasury has to pay for the entire hub?"

> **Alexander Fontes:** "A partnership. We pay 30.0, a private operator pays the rest, and we share the receipts from the hub."

> **Alexander Fontes:** "A concession requires no payment from Treasury. The operator pays us 4.5 at signature and keeps the receipts once the hub is operating. Over the rest of the term, I'd expect a state company to pay us more."

> **Tobias Marne:** "Under a concession, the operator could take on more paid lab work sooner. It would manage those bookings within the terms we set for the host and students."

> `[if: flag.project2_financing == 'federation' || flag.project2_financing == 'zharan' || flag.project2_financing == 'both']` **Alexander Fontes:** "A foreign concession would pay 6.0 at signature and put the chosen partner's operator in charge. The advance and its terms are already on their own page."

1. **"A state company runs it."** `[cost: 50 FC]` `[flag: project2_awarded = 2]` `[flag: control.project2 = state]` `[+2 ECON]`
   ↳ Marne names the state company on the page for signature and clips the host arrangements behind it.
2. **"A partnership with a private operator."** `[cost: 30 FC]` `[flag: project2_awarded = 2]` `[flag: control.project2 = mixed]`
   ↳ > **Tobias Marne:** "I'll ask the partner and the laboratory host to check their responsibilities against the order before the work begins."
3. **"A concession to a private operator."** `[gain: 4.5 FC]` `[flag: project2_awarded = 2]` `[flag: control.project2 = private]` `[-2 ECON]`
   ↳ Fontes enters the one-time payment on the Treasury copy.
4. **"A concession to the foreign partner from Zharan."** `[show if: flag.project2_financing == 'zharan' || flag.project2_financing == 'both']` `[gain: 6 FC]` `[flag: project2_awarded = 2]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ > **Alexander Fontes:** "The 6.0 goes on the concession line. I'll send the Zharani operator the signed terms for running the hub."
7. **"A concession to the Arennian partner."** `[show if: flag.project2_financing == 'federation' || flag.project2_financing == 'both']` `[gain: 6 FC]` `[flag: project2_awarded = 2]` `[flag: control.project2 = private]` `[flag: concession_foreign.project2 = true]` `[-2 ECON]` `[federation relation +1]` `[zharan relation -1]`
   ↳ > **Alexander Fontes:** "I'll enter the 6.0 from the Arennian operator separately from the financing we already received."
5. **"Not today. Reserve the capital."** `[flag: project2_held = true]`
   ↳ > **Tobias Marne:** "I'll keep this draft with the campus plan and tell the site there's no signed order."

`[if: flag.project2_awarded == 2]` You sign the order. Marne clips the operating page to the campus plan for the contract office.

→ END
