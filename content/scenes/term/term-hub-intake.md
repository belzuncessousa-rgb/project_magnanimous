---
id: term-hub-intake
title: "The First Intake"
kind: briefing
location: atiaiaba
token: education
required: false
scheduled: true
when: "flag.project.2 == 'awarded' || flag.project.2 == 'operating'"
background: university-hall
portraits: [kaval, marne, works]
chapter: 7
turn: 1
---

⚙️ The technology hub's first class (education dossier `term-hub-intake`; draft 1, 7.1 "hub routes"). Practical good news with a snag: more applicants than places, and part of the laboratory equipment held at customs. Helena Kaval wants a class that is real and not a ribbon; if she has resigned, the acting minister says her lines (`kaval_resigned`, written at 6.2 or 7.2 by other scenes). Tobias Marne wants an opening date he can keep. A placement officer has the list of names. Martin Works attends when Strawberry is the hub's partner (`hub_partner == 'strawberry'`). The hub always opens; only how changes. Art: the background is a placeholder for a converted monastery wing in Atiaiaba.
⚙️ Earlier decisions answered for: the hub itself (round one or two of the Great Projects), who the partner is (`hub_partner` = strawberry / university / veldmoor, chosen at the award), where the technology was bought (`tech_partner` = federation / zharan / veldmoor: whose crates sit at customs), Veldmoor's twenty places at 2.3 (`veldmoor_exchange == 'accepted'`: the researchers who came back can teach), the student of the first Education briefing (`grad_student`). Later: `term-campaign-tekoku` (8.2) and one epilogue line read `hub_intake` = full / reduced / returnees. Skipped: the class opens in borrowed rooms (`hub_intake = reduced`, engine), which is also the default answer here and moves nothing; only the full class on the promised day is felt in Tekoku.

## opening

In the cloister of the old monastery in Atiaiaba, the placement officer has pinned up the first intake's application lists. People are checking their numbers and passing the notice of office hours down the line.

> `[if: flag.project.2 == 'awarded']` **Tobias Marne:** "We've signed the work order, but I'm still waiting for the local office to tell me we can open the doors. I need to know where to send those students for their first class."

> `[if: flag.project.2 == 'operating']` **Tobias Marne:** "The first part of the hub is open. Today we have to tell the applicants how many students it can take and where their first classes will be."

`[if: flag.hub_missing == 'both']` A woman near the front has circled two empty spaces on the timetable. She can enrol for lectures. Nobody can tell her where to take the preparatory course or who will supervise her first laboratory shift.

`[if: flag.hub_missing == 'training']` The laboratory supervisor is taking names for the practical course. Halfway down the line he runs out of applicants who have done the preparatory work. He leaves the other places open.

`[if: flag.hub_missing == 'partner']` The first students have brought their course certificates. The placement officer copies the numbers into a ledger. She has left a column for the laboratory supervisor to sign when the university finds one.

> `[if: !flag.kaval_resigned]` **Helena Kaval:** "The placement office counts four applicants for every place. Come down the list with me. People have come in to find out whether they should give notice at work or keep their shifts for now."

> `[if: flag.kaval_resigned]` **Acting Education Minister:** "The placement office counts four applicants for every place, Madam President. I asked it to have someone here today to tell the applicants when they will get an answer."

> `[if: flag.hub_partner == 'strawberry']` **Martin Works:** "Thirty of those names already work for me in the evenings. I would rather they studied here than left for Saint Alder."

> `[if: flag.grad_student == 'come_back']` **Placement officer:** "Number forty-one asked us to send her letters to her grandmother in Mognagna. We did. She took two buses to be here this morning."

`[if: flag.grad_student == 'come_back']` You find her halfway down the cloister, where somebody has pinned the second sheet too high to read. She's copying the names onto the back of a bus timetable for the people behind her.

> `[if: flag.grad_student == 'come_back']` **Physics graduate:** "My grandmother rang me in Moreya and read me the whole letter. Even the bit about office hours. She's waiting by the phone to hear about today."

> `[if: flag.tech_partner == 'federation']` **Tobias Marne:** "Some of the equipment on the Arennian supply papers is still at Katanaí. Customs is holding the latest consignment for a fee and a missing form."

> `[if: flag.tech_partner == 'zharan']` **Tobias Marne:** "The latest consignment under the Zharani supply agreement is at Katanaí. Customs has asked for a fee and a certificate. The manuals are with the crates."

> `[if: flag.tech_partner != 'federation' && flag.tech_partner != 'zharan']` **Tobias Marne:** "Customs is holding the latest equipment consignment at Katanaí until we pay the clearance fee. I've brought their notice for Treasury."

⚙️ Two earlier answers about the hub come back as things in the building (Claude, review round 2 B42, B46): the share of Tauá's ore reserved for it or sold whole (`hub_ore_share`, the second site at 6.1) and who supplied the machines (`hub_supplier`, the works of 6.3). Marne says them as stock on a floor; no judgement.

> `[if: flag.hub_ore_share == 'reserved' && flag.project.1 != 'awarded']` **Tobias Marne:** "The share of Tauá's ore you reserved is in the store room, in drums. The materials class can draw samples from those."

> `[if: flag.hub_ore_share == 'reserved' && flag.project.1 == 'awarded']` **Tobias Marne:** "The labs have a reserved share of Tauá's ore once the mine can ship it. The placement office has planned the first classes around the material it can get now."

> `[if: flag.hub_ore_share == 'export' && flag.project.1 != 'awarded']` **Tobias Marne:** "The materials class has its first samples. We bought them back from the consortium that bought the ore from us."

> `[if: flag.hub_ore_share == 'export' && flag.project.1 == 'awarded']` **Tobias Marne:** "The labs will buy their samples on the market. The mine's export order stays separate from the university's supplies."

> `[if: flag.hub_supplier == 'federation']` **Tobias Marne:** "The machines we bought from the Federation's approved supplier arrived under the earlier order. Those are already here. Customs is asking about a different consignment today."

> `[if: flag.hub_supplier == 'tarev']` **Tobias Marne:** "The machines from the broker in Tarev are already here. Our purchasing file shows which papers are still missing. Today's fee is on a different consignment."

Marne shows you the customs notice. The placement officer moves her list to the edge of the table to give him room.

> **Tobias Marne:** "The clearance costs 8.0. Pay it and we can plan for the full class on the date we gave them. Otherwise the university can lend us rooms for a smaller intake."

`[if: flag.school_term_followup == 'supervisors' && flag.initiative.higher_ed && flag.budget.education != 'cut' && flag.project.2 == 'operating' && flag.hub_missing == 'none']` The placement officer turns the sheet over. On the back are the names of the supervisors you asked for at the school in Mognagna. Each has put an evening beside their name.

> `[if: flag.school_term_followup == 'supervisors' && flag.initiative.higher_ed && flag.budget.education != 'cut' && flag.project.2 == 'operating' && flag.hub_missing == 'none' && education@tekoku >= 80]` **Placement officer:** "We've got enough final-year students to pair them with the first years. We could take a small class into the labs at night with the equipment we have. We'd have to pay the technicians. And people on the evening shift couldn't come."

> `[if: flag.school_term_followup == 'supervisors' && flag.initiative.higher_ed && flag.budget.education != 'cut' && flag.project.2 == 'operating' && flag.hub_missing == 'none' && education@tekoku < 80]` **Placement officer:** "They offered to run a night class. There are only three final-year students ready to take a bench alongside them. We'd need twice that to open the room."

1. **"Start smaller, in the borrowed rooms."** `[flag: hub_intake = reduced]`
   ↳ > **Placement officer:** "I'll write to the people we can take now and give them the borrowed rooms' addresses. The other applicants need to know when to check in again."
2. **"Pay the fee. The full class starts on the day we said."** `[cost: 8 FC]` `[flag: hub_intake = full]` `[approval +2 @ tekoku]`
   ↳ > `[if: !flag.kaval_resigned]` **Helena Kaval:** "I'll have the placement office confirm the full list and the rooms for the first morning. When they send those letters out, I'd like someone to check them against the list on this wall."
   ↳ > `[if: flag.kaval_resigned]` **Acting Education Minister:** "I'll have the placement office send each student their room and the time to report on the first morning."
3. **"Ask the researchers who came back from Veldmoor to teach the first term."** `[show if: flag.veldmoor_exchange == 'accepted']` `[flag: hub_intake = returnees]` `[veldmoor relation +1]`
   ↳ > **Placement officer:** "Six are in the city. Two have already asked whether there's a blackboard. I'll ask which of them can teach a full term and put those classes on the first timetable."
4. **"Pay the technicians. Give the smaller class the evening lab."** `[show if: flag.school_term_followup == 'supervisors' && flag.initiative.higher_ed && flag.budget.education != 'cut' && flag.project.2 == 'operating' && flag.hub_missing == 'none' && education@tekoku >= 80]` `[cost: 3 FC]` `[flag: hub_intake = reduced]` `[flag: hub_evening = true]` `[nation technology +1]`
   ↳ The placement officer writes the hours beside the first six names. A man in a work shirt takes a pencil from behind his ear and crosses his name off the list.
   ↳ > **Placement officer:** "Leave your number with me. If I get you a day place, where can I ring you?"
   ↳ > **Applicant:** "The gate. Ask them to put it over the loudspeaker. I can hear that from anywhere on the floor."

→ END
