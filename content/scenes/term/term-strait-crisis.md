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

Celeste Aroun brings the announcement from Mondrath and the port's draft reply. Its last line is blank. The passenger office has asked whether to sell Monday's tickets on the current timetable.

> **Celeste Aroun:** "Mondrath announced this an hour ago. Starting Monday, they’ll be stopping ships bound for Katanaí for inspection. What do we tell people who’ve already bought their tickets?"

> `[if: flag.mondrath_reply == 0]` **Celeste Aroun:** "It says the Republic 'has shown no wish to be consulted'. They're referring to the pilotage letter we left unanswered."

> `[if: flag.mondrath_reply == 1]` **Celeste Aroun:** "It thanks us for 'the understanding shown when the fees were revised'. I checked the file. Our reply confirmed receipt."

> `[if: flag.mondrath_reply == 2]` **Celeste Aroun:** "They’ve quoted the date of our protest and left out the part where we asked them to consult us. Again."

> `[if: flag.mondrath_reply == 3]` **Celeste Aroun:** "There's no reference to the talks we proposed with Vassel. I can ask Vassel to take that invitation back to them."

> `[if: flag.mondrath_trade]` **Celeste Aroun:** "The Ibicuí fruit merchants have rung twice. They heard we offered a trade schedule and want to know whether to book space on the next sailing. I told them nobody had signed."

> `[if: flag.mondrath_note == 'rebuke']` **Celeste Aroun:** "They attached your published reply about Tekoku. The passenger office has been asked to explain why it's attached to a notice about shipping."

> `[if: flag.mondrath_note == 'unanswered']` **Celeste Aroun:** "Their last note is still in my tray without a reply. They mention that as well."

> `[if: flag.veldra_name_effective]` **Celeste Aroun:** "St. Veldra appears twice, under the name it had before the council changed it."

> `[if: flag.budget.defense == 'high']` **Aldric Voss:** "They have read our Defense budget. Their naval attaché asked for the published tables in the spring."

> **Aldric Voss:** "The ministry has confirmed the announcement. An attempt to force a passage would put the crews in a dispute that the two governments still have time to settle."

> **Celeste Aroun:** "The inspections could cost a ship a day. I'll ask the port to put revised times where passengers can read them. If we publicly order the captains to refuse, Mondrath can make an example of the first ship. I'll have to call that crew's families."

→ decide

## decide

1. **"Let the port issue its notice. The ships will stop when they are asked."** `[flag: strait_outcome = conceded]` `[flag: strait_crisis_resolved = true]` `[flag: strait_response = conceded]` `[mondrath aggressiveness_rv -1]` `[approval -2 @ ibicui]` `[nf opinion -1]` `[-1 IDEN]`
   ↳ > **Celeste Aroun:** "I'll tell Customs to send the port the new instructions. The ticket desk needs to know which departures have moved and what happens to tickets people already hold."
2. **"Take the mediation offer."** `[show if: flag.mondrath_reply == 3 || flag.strait_port_terms == 'hold_charge_agreed' || flag.arenza_charter_in_force || flag.vassel_member]` `[flag: strait_outcome = mediated]` `[flag: strait_crisis_resolved = true]` `[flag: strait_response = mediation]` `[mondrath relation +2]` `[mondrath aggressiveness_rv -2]` `[vassel relation +1]` `[aroun loyalty +1]`
   ↳ > `[if: flag.arenza_charter_in_force || flag.vassel_member]` **Celeste Aroun:** "I'll use our contacts in Arenza and Vassel. We can ask them to carry a request to suspend the inspections while the governments talk."
   ↳ > `[if: !flag.arenza_charter_in_force && !flag.vassel_member]` **Celeste Aroun:** "I'll ask Vassel to take the request to the Chancellery. We've already discussed pilotage. This request is to keep people moving while both governments talk."
   ↳ On Friday Mondrath suspends the inspections pending talks. The port asks passengers to check their departure times before leaving for the terminal.
3. **"Send the Katanaí traffic by the other berths until they tire of it."** `[show if: flag.strait_port_terms == 'capacity_requested' || flag.vassel_port_instruction || flag.project1_operating == 4 || flag.project2_operating == 4]` `[cost: 8 FC]` `[flag: strait_outcome = rerouted]` `[flag: strait_crisis_resolved = true]` `[flag: strait_response = rerouted]` `[mondrath aggressiveness_rv -1]` `[approval -1 @ ibicui]`
   ↳ > `[if: flag.project1_operating == 4 || flag.project2_operating == 4]` **Celeste Aroun:** "The southern berths can take cargo for the railway. The freight office can tell the merchants what it will cost and when the loads are expected."
   ↳ > `[if: !(flag.project1_operating == 4 || flag.project2_operating == 4)]` **Celeste Aroun:** "I'll ask the operators to put the alternative calls on the notices as they confirm them. The ticket office will have to answer for the people whose sailings have moved."
   ↳ The temporary inspection notice runs out a month later. The port has a month's worth of changed bookings to reconcile.
4. **"No Kunasaian ship stops for a foreign frigate. Say so in public."** `[flag: strait_outcome = standoff]` `[flag: strait_verification_pending = true]` `[flag: strait_response = standoff]` `[mondrath relation -3]` `[mondrath aggressiveness_rv +2]` `[nf opinion +1]` `[approval +2 @ tekoku]` `[approval -1 @ ibicui]` `[+1 IDEN]` `[+1 FORCE]` `[flag: path_harden += 1]`
   ↳ > **Aldric Voss:** "The ministry will carry the government's instruction. The port has asked who will answer the masters if Mondrath stops one of them."
   ↳ > **Celeste Aroun:** "I'll draft the statement and give the port an embassy contact. If a ship is stopped, its agent should have somebody to call before the families hear it on the radio."

→ END
