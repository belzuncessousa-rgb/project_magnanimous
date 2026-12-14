---
id: diplomacy-vassel-accession
title: "Vassel's Accession"
kind: briefing
location: capital
required: false
scheduled: false
when: "(flag.arenza_charter_in_force && flag.strait_port_terms == 'capacity_requested') || flag.veldmoor_terms == 'academy'"
background: president-office
portraits: [aroun, kaval]
openingCast: [aroun]
chapter: 7
turn: 3
---

⚙️ The neighbours' last sitting (foreign-regional dossier; review round 2 for the Veldmoor block). Two items with Celeste Aroun, each shown only when its own road was taken: Vassel's accession to the partnership (the Arenza charter in force and the port capacity asked for at 4.1), and the Royal Academy of Veldmoor's answer (the academy accepted at 4.2, `veldmoor_terms == 'academy'`). Tone: papers being filed at the end of a term; nobody raises anything new.
⚙️ The Veldmoor block answers `diplomacy-veldmoor-academy` (4.2). There the envoy named one objection from Lara's record and she could take the academy on her word to have it looked at again (`veldmoor_condition` = cartels / files / taua). Here the Academy's council says whether that word was kept, by the arc that owns it: the files (`files_outcome` opened or compact, 6.1), the cartels (an investigation backed or the arrangement ended at the case lists, 7.2, and the cartels' order not standing), the Tauá Hills (the second scope sent to a hearing, or the land consulted). Kept, or no original objection, and any outstanding environmental readings cleared: Kunasai's university is admitted to the Academy's council (`veldmoor_member = true`). Not kept: the envoy declines and names the decision. No choice: the answer was given earlier.

## opening

`[if: !(flag.arenza_charter_in_force && flag.strait_port_terms == 'capacity_requested')]` `→ veldmoor`

The Vasseli delegate slides over the proposed timetable. She has marked the two new calls in pencil.

> **Vasseli delegate:** "Our operator has held the Tuesday and Thursday slots. My assembly will consider joining if you put one thing in writing. We decide which ships can call at our ports."

> **Celeste Aroun:** "Arenza has signed its consent with that provision. You can give ours today. Then Vassel's assembly has to ratify, and its government has to deposit the instrument. The sailings keep to the present timetable until that is done."

1. **"Give Kunasai's consent with the port safeguard."** `[flag: vassel_accession_decision = consent]`
   ↳ Aroun files both members' consents with the council. Vassel's delegate sends the text to her assembly for ratification.
2. **"Ask for a separate service agreement on those calls."** `[flag: vassel_accession_decision = bilateral]` `[flag: vassel_port_instruction = separate_agreement]`
   ↳ The delegate asks for a copy of the proposed port terms to take back separately. Her assembly can consider them on their own.
3. **"Leave Vassel's application open."** `[flag: vassel_accession_decision = held]`
   ↳ The council keeps the candidate timetable in the file. The existing departures stay on the board.

→ veldmoor

## veldmoor | The Academy's Answer

`[if: flag.veldmoor_terms != 'academy']` `→ END`

Aroun opens a letter on the Royal Academy of Veldmoor's paper. The Education minister has come up to hear its decision.

> **Celeste Aroun:** "The council considered Atiaiaba's application for a seat last month. The joint programme has its own agreement."

`[if: flag.veldmoor_water_objection && (flag.mine_water_turns || flag.bank_turns)]` `[flag: veldmoor_samples_pending = true]`

`[if: !flag.veldmoor_samples_pending && ((!flag.veldmoor_condition && !flag.veldmoor_objection) || (flag.veldmoor_condition == 'files' && (flag.files_outcome == 'opened' || flag.files_outcome == 'compact')) || (flag.veldmoor_condition == 'cartels' && !flag.cartel_dominance && (flag.case_lists == 'both' || flag.case_lists == 'tree' || flag.case_lists == 'piranhas' || flag.case_lists == 'ended')) || (flag.veldmoor_condition == 'taua' && (flag.taua_second_scope == 'hearing' || flag.taua_consulted)))]` `[flag: veldmoor_member = true]`

`[if: flag.veldmoor_member]` `[veldmoor relation +1]`

`[if: flag.veldmoor_member]` The letter admits the Federal University of Tekoku to the Academy's council, with a seat and a vote.

> `[if: flag.veldmoor_member && flag.veldmoor_condition == 'files']` **Celeste Aroun:** "The council cites the decision to give families the records of what happened to their relatives. They've accepted that as an answer to the question they put to us."

> `[if: flag.veldmoor_member && flag.veldmoor_condition == 'cartels']` **Celeste Aroun:** "The council reviewed how we dealt with the arrangement on the river. It says its objection has been answered."

> `[if: flag.veldmoor_member && flag.veldmoor_condition == 'taua']` **Celeste Aroun:** "The council is satisfied that the people on the land at Tauá have a say in the works. That's the question it put to us."

> `[if: flag.veldmoor_member]` **Helena Kaval:** "Our researchers have applied for that seat for thirty years. I'll tell the rector tonight and ask who can go to the next meeting." `[room: kaval]`

> `[if: flag.veldmoor_samples_pending]` **Celeste Aroun:** "The Academy asked for a clean set of readings before it put the application to a vote. The field office couldn't supply one in time."

> `[if: !flag.veldmoor_samples_pending && flag.veldmoor_objection && !flag.veldmoor_condition]` **Celeste Aroun:** "They looked for the review the envoy suggested. We signed the research agreement on its own, so the council set the application aside."

> `[if: !flag.veldmoor_member && !flag.veldmoor_samples_pending && flag.veldmoor_condition == 'files']` **Celeste Aroun:** "They've turned down our application. It says our decision still leaves the families without the records they asked for."

> `[if: !flag.veldmoor_member && !flag.veldmoor_samples_pending && flag.veldmoor_condition == 'cartels']` **Celeste Aroun:** "They've turned down our application. It says we haven't answered its concern about the arrangement on the river."

> `[if: !flag.veldmoor_member && !flag.veldmoor_samples_pending && flag.veldmoor_condition == 'taua']` **Celeste Aroun:** "They've turned down our application. It says the file still gives it no assurance that the people at Tauá will be heard on the works."

> `[if: !flag.veldmoor_member]` **Helena Kaval:** "The researchers can carry on with the programme. I'll tell the rector what the council decided. Our people still won't have a vote when it meets." `[room: kaval]`

→ END
