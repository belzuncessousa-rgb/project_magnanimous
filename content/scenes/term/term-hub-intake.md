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

The east wing of the old monastery in Atiaiaba has new windows and no furniture yet. The placement officer has pinned the list of applicants along one wall of the cloister because it did not fit on a table.

> `[if: !flag.kaval_resigned]` **Helena Kaval:** "Four applicants for every place. I have read the first hundred files myself. Some of them taught themselves from borrowed books."

> `[if: flag.kaval_resigned]` **Acting Education Minister:** "Four applicants for every place, Madam President. Minister Kaval read the first hundred files before she left. Her notes are in the margins."

> `[if: flag.hub_partner == 'strawberry']` **Martin Works:** "Thirty of those names already work for me in the evenings. I would rather they studied here than left for Saint Alder."

> `[if: flag.grad_student == 'come_back']` **Placement officer:** "Number forty-one asked us to send her letters to her grandmother in Mognagna. We did. She took two buses to be here this morning."

`[if: flag.grad_student == 'come_back']` You find her halfway down the cloister, where somebody has pinned the second sheet too high to read. She's copying the names onto the back of a bus timetable for the people behind her.

> `[if: flag.grad_student == 'come_back']` **Physics graduate:** "My grandmother rang me in Moreya and read me the whole letter. Even the bit about office hours. She's waiting by the phone to hear about today."

> `[if: flag.tech_partner == 'federation']` **Tobias Marne:** "The snag. Half the laboratory is in crates at Katanaí. Arennian crates. Customs wants a fee and a form the supplier did not send."

> `[if: flag.tech_partner == 'zharan']` **Tobias Marne:** "The snag. Half the laboratory is in crates at Katanaí. Zharani crates, with manuals nobody here can read yet. Customs wants a fee and a certificate."

> `[if: flag.tech_partner != 'federation' && flag.tech_partner != 'zharan']` **Tobias Marne:** "The snag. Half the laboratory is in crates at Katanaí. Customs wants a fee, and the Treasury has not been asked for it."

⚙️ Two earlier answers about the hub come back as things in the building (Claude, review round 2 B42, B46): the share of Tauá's ore reserved for it or sold whole (`hub_ore_share`, the second site at 6.1) and who supplied the machines (`hub_supplier`, the works of 6.3). Marne says them as stock on a floor; no judgement.

> `[if: flag.hub_ore_share == 'reserved']` **Tobias Marne:** "The share of Tauá's ore you reserved is in the store room, in drums. The materials class will start on something dug in this country."

> `[if: flag.hub_ore_share == 'export']` **Tobias Marne:** "The materials class has its first samples. We bought them back from the consortium that bought the ore from us. The students have noticed."

> `[if: flag.hub_supplier == 'federation']` **Tobias Marne:** "The machines from the Federation's approved supplier are the half that arrived. They came with an inspector, who has asked for a desk."

> `[if: flag.hub_supplier == 'tarev']` **Tobias Marne:** "The machines the broker in Tarev found are on the floor already. They came with no papers. Customs has not asked about those, and I have not raised it."

> **Tobias Marne:** "8.0 clears it this week and the full class starts in the rooms we built. Without it we start smaller, in rooms the university lends us."

1. **"Start smaller, in the borrowed rooms."** `[flag: hub_intake = reduced]`
   ↳ > **Placement officer:** "Then I will write to sixty of them tonight, and to the others in the spring."
2. **"Pay the fee. The full class starts on the day we said."** `[cost: 8 FC]` `[flag: hub_intake = full]` `[approval +2 @ tekoku]`
   ↳ > `[if: !flag.kaval_resigned]` **Helena Kaval:** "Then I will stand in that doorway on the first morning and count them in."
   ↳ > `[if: flag.kaval_resigned]` **Acting Education Minister:** "The ministry will be at the door on the first morning."
3. **"Ask the researchers who came back from Veldmoor to teach the first term."** `[show if: flag.veldmoor_exchange == 'accepted']` `[flag: hub_intake = returnees]` `[veldmoor relation +1]`
   ↳ > **Placement officer:** "Six of them are already in the city. Two have asked whether there is a blackboard."

→ END
