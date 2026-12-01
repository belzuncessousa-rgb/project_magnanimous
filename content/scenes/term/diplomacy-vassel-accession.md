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
chapter: 7
turn: 3
---

⚙️ The neighbours' last sitting (foreign-regional dossier; review round 2 for the Veldmoor block). Two items with Celeste Aroun, each shown only when its own road was taken: Vassel's accession to the partnership (the Arenza charter in force and the port capacity asked for at 4.1), and the Royal Academy of Veldmoor's answer (the academy accepted at 4.2, `veldmoor_terms == 'academy'`). Tone: papers being filed at the end of a term; nobody raises anything new.
⚙️ The Veldmoor block answers `diplomacy-veldmoor-academy` (4.2). There the envoy named one objection from Lara's record and she could take the academy on her word to have it looked at again (`veldmoor_condition` = cartels / files / taua). Here the Academy's council says whether that word was kept, by the arc that owns it: the files (`files_outcome` opened or compact, 6.1), the cartels (an investigation backed or the arrangement ended at the case lists, 7.2, and the cartels' order not standing), the Tauá Hills (the second scope sent to a hearing, or the land consulted). Kept, or no condition was ever attached: Kunasai's university is admitted to the Academy's council (`veldmoor_member = true`). Not kept: the envoy declines and names the decision. No choice: the answer was given earlier.

## opening

`[if: !(flag.arenza_charter_in_force && flag.strait_port_terms == 'capacity_requested')]` `→ veldmoor`

> **Vasseli delegate:** "Our operator has reserved the Tuesday and Thursday calls. Our assembly will take up accession if the text says a member has to approve changes to calls at its ports."

> **Celeste Aroun:** "Arenza has signed its consent on those terms. Under the charter you can give Kunasai's consent. Vassel will still have to deposit its own instrument before the calls move to the joint timetable."

1. **"Give Kunasai's consent with the port safeguard."** `[flag: vassel_accession_decision = consent]`
   ↳ Aroun files both members' consents with the council. Vassel's delegate sends the text to her assembly for ratification.
2. **"Ask for a separate service agreement on those calls."** `[flag: vassel_accession_decision = bilateral]` `[flag: vassel_port_instruction = separate_agreement]`
   ↳ The delegate takes the accession page out of her copy and sends the port proposal home on its own.
3. **"Leave Vassel's application open."** `[flag: vassel_accession_decision = held]`
   ↳ The council keeps the candidate timetable in the file. The existing departures stay on the board.

→ veldmoor

## veldmoor | The Academy's Answer

`[if: flag.veldmoor_terms != 'academy']` `→ END`

Aroun has one more letter, on the Royal Academy of Veldmoor's paper. Helena Kaval has come up for it.

> **Celeste Aroun:** "The Academy's council met last month. It had the joint programme in Atiaiaba on its agenda, and one line about this government."

`[if: !flag.veldmoor_condition || (flag.veldmoor_condition == 'files' && (flag.files_outcome == 'opened' || flag.files_outcome == 'compact')) || (flag.veldmoor_condition == 'cartels' && !flag.cartel_dominance && (flag.case_lists == 'both' || flag.case_lists == 'tree' || flag.case_lists == 'piranhas' || flag.case_lists == 'ended')) || (flag.veldmoor_condition == 'taua' && (flag.taua_second_scope == 'hearing' || flag.taua_consulted))]` `[flag: veldmoor_member = true]`

`[if: flag.veldmoor_member]` `[veldmoor relation +1]`

`[if: flag.veldmoor_member]` The letter admits the University of Atiaiaba to the Academy's council, with a seat and a vote.

> `[if: flag.veldmoor_member && flag.veldmoor_condition == 'files']` **Celeste Aroun:** "The council notes that the families' registers were opened. It says an academy can work where that is done."

> `[if: flag.veldmoor_member && flag.veldmoor_condition == 'cartels']` **Celeste Aroun:** "The council notes that the river cases went to the courts. It withdraws its doubt about the arrangement, in those words."

> `[if: flag.veldmoor_member && flag.veldmoor_condition == 'taua']` **Celeste Aroun:** "The council notes that the Tauá works were put to the people on the land. Its field stations will open in the spring."

> `[if: flag.veldmoor_member]` **Helena Kaval:** "A seat on that council is what our researchers have applied for and been refused for thirty years. I'll tell the rector tonight."

> `[if: !flag.veldmoor_member && flag.veldmoor_condition == 'files']` **Celeste Aroun:** "The council declines the seat. You told its envoy that the families' petition would be looked at again. It records that the registers are still closed."

> `[if: !flag.veldmoor_member && flag.veldmoor_condition == 'cartels']` **Celeste Aroun:** "The council declines the seat. You told its envoy that the arrangement on the river would be looked at again. It records that the arrangement is still there."

> `[if: !flag.veldmoor_member && flag.veldmoor_condition == 'taua']` **Celeste Aroun:** "The council declines the seat. You told its envoy that the works in the Tauá Hills would be looked at again. It records that they went on as before."

> `[if: !flag.veldmoor_member]` **Helena Kaval:** "The programme stays. The rooms stay. We remain guests in our own laboratory, and they have written down why."

→ END
