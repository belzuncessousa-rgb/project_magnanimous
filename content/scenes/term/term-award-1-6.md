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

Marne lays the survey on your desk. The address list is clipped to an unsigned work order. Fontes has brought a separate sheet for the operating agreement.

> **Tobias Marne:** "We can start on the lower blocks. These are the houses we'd connect. I've put the tests in the contract too. The crew has to finish those before the first household can use the sewer."

> `[if: flag.corvel_separate_lot]` **Tobias Marne:** "The trench crew has a price and a start date. If you sign today they can dig while Justice deals with Corvel. We can take one tender period off the schedule."

> `[if: flag.site_audit]` **Alexander Fontes:** "The independent team matched the invoices to the site books. Some equipment was billed as delivered, but the records don't say whether it's still there. I've kept that claim out of the order while they check it."

> `[if: flag.site_acceleration_requested]` **Tobias Marne:** "We priced a second crew. They could dig some of the street trenches sooner. The first houses would still have to wait for the tests at the plant, so we left the extra cost out of today's order."

> `[if: flag.site_visits]` **Tobias Marne:** "The progress reports are going to the district as well as your office. A neighbourhood representative asked to see where the survey team found the old line. We've told her when the next inspection is."

> `[if: flag.tamarin_first_phase_estimate]` **Tobias Marne:** "The engineer cleared the upper lane too. Here's the estimate you asked for. We've only got one crew. Do we start where there are more houses, down here, or up in the lane where they're still using temporary tanks? We'll need another order for whichever we leave till later."

Fontes keeps the operating sheet beside the address list.

> **Alexander Fontes:** "Choose which streets to put in the order. Then we'll fill in who runs the network and you can sign both parts together."

1. **"Prepare the order for the lower blocks."** `[flag: project1_draft = lower_blocks]` `→ operator`
   ↳ Marne clips the lower blocks' address list to the signature page.
2. **"Prepare the order for Tamarin's upper lane."** `[show if: flag.tamarin_first_phase_estimate]` `[flag: project1_draft = upper_lane]` `→ operator`
   ↳ Marne unclips the lower blocks' list and puts the upper lane's list in its place.
   ↳ > **Tobias Marne:** "If you sign for the upper lane, the lower blocks will need a new estimate before we can put a date on their notice."
3. **"Return the estimate for revision."** `[flag: project1_held = true]` `→ END`
   ↳ Fontes takes back the estimate. Marne leaves the address list on the desk.
   ↳ > **Alexander Fontes:** "I'll keep the capital available. Planning can use the survey for the revision. The site will need a signed order before anyone starts."
4. **"Reserve the capital."** `[flag: project1_held = true]` `→ END`
   ↳ Marne gathers the order and the address list.
   ↳ > **Tobias Marne:** "I'll tell the site to keep the survey on file. The district can tell residents we're still waiting on a work order."

## operator | Who Runs It

⚙️ Who runs it (Claude, skeleton; author's direction D4, second budget follow-up). The operating form of the finished project, chosen once, at signature; who builds it was settled earlier and is a separate fact. Must convey the trade in money and in plain words: a state company costs the whole price now and pays the Treasury every turn once it operates; a concession costs nothing, pays once, less than a state company would earn by the end of the term, and the country produces more, sooner; a partnership sits between on each. No figure for output. The foreign concession appears only when a foreign partner is already on the works; it pays more and ties the project to that partner. Compass: state company +2 ECON, concession -2 ECON, partnership none. Tone: Fontes reading three lines of a page, Marne adding one sentence; neither recommends. Figures: TUNING.control.project.

Fontes turns the operating sheet towards you. The addresses you have chosen are on the page beneath it.

> **Alexander Fontes:** "If we set up a state company, the whole cost is ours. We pay the 34.0 now. The Treasury receives the income once service begins."

> **Lara Vento:** "Could we keep some of that income and still leave Treasury enough to start another job?"

> **Alexander Fontes:** "With a partnership the bill is split. We pay 20.5, a private operator pays the rest, and we share the income when the network is running."

> **Alexander Fontes:** "With a concession we put up none of the capital. The operator pays us 5.0 at signature and keeps the income. By the end of the term, we'd expect more income from a state company than from that single payment."

> `[if: flag.zharan_financing_project == 6]` **Alexander Fontes:** "The foreign partner on the works offers 6.5 for the concession. Its operator would take over when the network opens."

> **Tobias Marne:** "I'd expect a company with a concession to get the plant running at full capacity sooner. We'd have more say with a partner. Whoever runs it has to stick to the same repair and inspection schedule."

1. **"A state company runs it."** `[cost: 34 FC]` `[flag: project1_awarded = 6]` `[flag: control.project1 = state]` `[+2 ECON]`
   ↳ You sign. Fontes records the payment while Marne prepares a copy for the site office.
   ↳ > **Tobias Marne:** "I'll have the district post the addresses covered by the order. We'll give them an opening date after we've been through the inspections."
2. **"A partnership with a private operator."** `[cost: 20.5 FC]` `[flag: project1_awarded = 6]` `[flag: control.project1 = mixed]`
   ↳ You sign. Marne separates the site's copy from the operating agreement.
   ↳ > **Tobias Marne:** "The partner signs its agreement this week. I'll send the work order to the site and the list of included addresses to the district."
3. **"A concession to a private operator."** `[gain: 5 FC]` `[flag: project1_awarded = 6]` `[flag: control.project1 = private]` `[-2 ECON]`
   ↳ You sign. Fontes marks the concession payment for Treasury. Marne takes the copy for the site office.
   ↳ > **Tobias Marne:** "The district can post the list. The operator will take over after the work is finished and tested."
4. **"A concession to the foreign partner proposed by Sadrah."** `[show if: flag.zharan_financing && flag.zharan_financing_project == 6 && flag.project_financing_instruction == 'request']` `[gain: 6.5 FC]` `[flag: project1_awarded = 6]` `[flag: control.project1 = private]` `[flag: concession_foreign.project1 = true]` `[-2 ECON]` `[zharan relation +1]` `[federation relation -1]`
   ↳ You sign. Fontes puts the bank's instructions with his copy. Marne takes the signed order and address list.
   ↳ > **Tobias Marne:** "I'll send the addresses to the district and the handover requirements to the partner. We'll need its operator at the final inspection."
5. **"Not today. Reserve the capital."** `[flag: project1_held = true]` `→ END`
   ↳ Fontes takes back the unsigned sheet. Marne puts the address list with the survey.
   ↳ > **Tobias Marne:** "I'll tell the site we're holding the order. The crew won't be called in."

`[if: flag.project1_draft == 'lower_blocks']` `[flag: sanitation_first_service = lower_blocks]`
`[if: flag.project1_draft == 'upper_lane']` `[flag: sanitation_first_service = upper_lane]`

→ END
