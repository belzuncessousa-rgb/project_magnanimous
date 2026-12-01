---
id: term-strait-crisis
title: The Announcement from the Strait
kind: crisis
location: strait
token: foreign
required: true
order: -19
portraits: [aroun, voss]
background: president-office
---

⚙️ First step of the Strait chain (author D8, 1 December; foreign-regional dossier, review round 2; content/crises.json `strait_escalation`). An ordinary crisis from its own meter, built from what Lara did with Mondrath and its neighbours; two notes are printed before it. The Chancellery of Mondrath announces that ships bound for Katanaí will be stopped for inspection at the narrows. It is not yet a blockade: an inspection costs each ship a day. Celeste Aroun brings it and wants one answer she can defend in both capitals; Aldric Voss counts ships and will not recommend using them. Tone: a short office meeting; the danger is in how ordinary the paper looks.
⚙️ Earlier decisions answered for, each by one line from Aroun: the reply to the Archduke's letter about the fees at 3.2 (`mondrath_reply`: 0 never answered, 1 acknowledged, 2 protest, 3 talks with Vassel), the note at 5.3 (`mondrath_note`: rebuke / unanswered), the St. Veldra name (`veldra_name_effective`), the Defense total (`budget.defense`).
⚙️ Decision: `strait_outcome` = conceded / mediated / rerouted / standoff. Each of the first three ends the chain (`strait_crisis_resolved`). Mediation is offered only to a president who built a table to go to: talks with Vassel at 3.2, the review date accepted at 5.3 (`strait_port_terms == 'hold_charge_agreed'`), the Arenza charter in force, or Vassel inside the partnership. The other berths are offered only when there are other berths: capacity asked for at 4.1 (`strait_port_terms == 'capacity_requested'`), the agreement with Vassel (`vassel_port_instruction`), or the railway. Letting the notice stand is always there and is what silence amounts to. The standoff is always there and is the only way on: it writes `strait_verification_pending`, and the second step (`term-strait-verification`) comes in chapter 7. Aroun says before the choice what the standoff starts. Who answers later: Lucia Brandt at Katanaí (7.2), the last address and the epilogue (`record.abroad.mondrath`), the second step. Compass: the standoff +1 IDEN and +1 FORCE; letting the notice stand -1 IDEN.

## opening

Celeste Aroun puts two papers on your desk. One has the Archduke's seal. The other is this morning's notice from the port of Katanaí, with nothing on it yet.

> **Celeste Aroun:** "The Chancellery of Mondrath published it an hour ago. From Monday, every ship bound for Katanaí will be stopped at the narrows 'for the inspection of its papers'. Two of their frigates anchored there last night."

> `[if: flag.mondrath_reply == 0]` **Celeste Aroun:** "It says the Republic 'has shown no wish to be consulted'. That is the letter about the fees. We never answered it."

> `[if: flag.mondrath_reply == 1]` **Celeste Aroun:** "It thanks us for 'the understanding shown when the fees were revised'. That is our acknowledgement, read back to us as consent."

> `[if: flag.mondrath_reply == 2]` **Celeste Aroun:** "It quotes our protest about the fees, with the date. They kept it for this."

> `[if: flag.mondrath_reply == 3]` **Celeste Aroun:** "It does not mention the talks we proposed with Vassel. That is the one door they have left open."

> `[if: flag.mondrath_note == 'rebuke']` **Celeste Aroun:** "And it quotes your statement on Tekoku, in full. I told you their admiralty would answer it."

> `[if: flag.mondrath_note == 'unanswered']` **Celeste Aroun:** "Their last note is still in my tray without a reply. They mention that as well."

> `[if: flag.veldra_name_effective]` **Celeste Aroun:** "St. Veldra appears twice, under the name it had before the council changed it."

> `[if: flag.budget.defense == 'high']` **Aldric Voss:** "They have read our Defense budget. Their naval attaché asked for the published tables in the spring."

> **Aldric Voss:** "Two frigates can stop every ship that passes. I have the vessels to make them think again. I do not have the vessels to make them leave."

> **Celeste Aroun:** "This is an inspection, not a blockade. Each ship loses a day and Katanaí can live with that for a season. One warning before you choose. If we answer this with a statement and ships, they will answer with ships, and the next paper from the Strait will be worse than this one."

→ decide

## decide

1. **"Let the port issue its notice. The ships will stop when they are asked."** `[flag: strait_outcome = conceded]` `[flag: strait_crisis_resolved = true]` `[flag: strait_response = conceded]` `[mondrath aggressiveness_rv -1]` `[approval -2 @ ibicui]` `[nf opinion -1]` `[-1 IDEN]`
   ↳ > **Celeste Aroun:** "Then it becomes a customs matter. The operators will add a day to every sailing, and the Chancellery will have learned what an announcement buys."
2. **"Take the mediation offer."** `[show if: flag.mondrath_reply == 3 || flag.strait_port_terms == 'hold_charge_agreed' || flag.arenza_charter_in_force || flag.vassel_member]` `[flag: strait_outcome = mediated]` `[flag: strait_crisis_resolved = true]` `[flag: strait_response = mediation]` `[mondrath relation +2]` `[mondrath aggressiveness_rv -2]` `[vassel relation +1]` `[aroun loyalty +1]`
   ↳ > `[if: flag.arenza_charter_in_force || flag.vassel_member]` **Celeste Aroun:** "Vassel will take the call tonight, and Arenza will sit beside it. Mondrath dislikes being the only one absent from a table."
   ↳ > `[if: !flag.arenza_charter_in_force && !flag.vassel_member]` **Celeste Aroun:** "Vassel will take the call tonight. The Chancellery agreed to talk once before, and it will not want to be seen refusing the same people twice."
   ↳ The inspections are suspended on the Friday, "pending the conversations". The frigates stay another week and then go home.
3. **"Send the Katanaí traffic by the other berths until they tire of it."** `[show if: flag.strait_port_terms == 'capacity_requested' || flag.vassel_port_instruction || flag.project1_operating == 4 || flag.project2_operating == 4]` `[cost: 8 FC]` `[flag: strait_outcome = rerouted]` `[flag: strait_crisis_resolved = true]` `[flag: strait_response = rerouted]` `[mondrath aggressiveness_rv -1]` `[approval -1 @ ibicui]`
   ↳ > `[if: flag.project1_operating == 4 || flag.project2_operating == 4]` **Celeste Aroun:** "The railway takes what the southern berths land. It costs more a tonne, and nobody at the narrows gets to open a hatch."
   ↳ > `[if: !(flag.project1_operating == 4 || flag.project2_operating == 4)]` **Celeste Aroun:** "The operators have the departures we asked them to verify. It costs more a tonne, and nobody at the narrows gets to open a hatch."
   ↳ Two frigates inspect an empty channel for a month. The announcement is not withdrawn. It is not renewed.
4. **"No Kunasaian ship stops for a foreign frigate. Say so in public."** `[flag: strait_outcome = standoff]` `[flag: strait_verification_pending = true]` `[flag: strait_response = standoff]` `[mondrath relation -3]` `[mondrath aggressiveness_rv +2]` `[nf opinion +1]` `[approval +2 @ tekoku]` `[approval -1 @ ibicui]` `[+1 IDEN]` `[+1 FORCE]` `[flag: path_harden += 1]`
   ↳ > **Aldric Voss:** "I will move the two corvettes to Katanaí. They will be seen. I ask you not to tell the newspapers what they are for."
   ↳ > **Celeste Aroun:** "I'll draft it. Then we wait to learn which captain is the first to be tested, ours or theirs. I will come to you the day I know."

→ END
