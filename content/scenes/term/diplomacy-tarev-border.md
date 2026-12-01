---
id: diplomacy-tarev-border
title: The Crossings Close
kind: crisis
location: ibira
token: foreign
required: true
order: -12
when: "!flag.crisis_cartel_war && !flag.tarev_outcome"
portraits: [voss, aroun, salgado, sadrah]
background: president-office
---

⚙️ Tarev closes the river crossings (foreign-regional dossier 10b; merged plan 6.1; draft 2 D). An ordinary crisis from its own meter (`tarev_border`): the stance Lara took on Tarev in chapters 4 and 5 (`tarev_stance`, written once by the first host: pressure feeds it, joint patrols calm it), the cartels on the river, order in Ibira. It plays alone only when no cartel war is open: in a war the closure is the war scene's second beat, written there. It cannot fire in the turn the stance was written. Cast: the Defense minister, Aroun, the Justice minister, and Zharan's envoy on the telephone offering to "help". A proxy squeeze, not a war: nobody mobilises and nobody apologises. Art: placeholder background.
⚙️ Earlier decisions answered for: `tarev_stance` (whoever was told to lean on Tarev now reports what leaning produced), the Arenza terms (`arenza_terms`, `arenza_charter_in_force`: only a president who built the regional table can ask the neighbours to speak), and the line taken with the cartels at 1.1 (`cartel_line`), in Voss's one sentence about who really uses the crossings.
⚙️ Decision: `tarev_outcome` = held / zharan / regional. Who answers for it: the Ibira traders at the election, Sadrah or Pryce at the creditor's visit (7.1), the epilogue's line on the region. Compass: Zharan's good offices -1 IDEN (a great power settles a Kunasaian border). The first option holds what is already policy.

## opening

Tarev closed the river crossings at dawn, after a shooting at the Santa Fé landing. Four hundred Ibira traders are on the wrong bank with their boats.

> **Celeste Aroun:** "Chairman Morav's office says the closure is a police measure and will last as long as it is needed. They have not asked us for anything. That is the message."

> `[if: flag.tarev_stance == 'pressure']` **Celeste Aroun:** "We pressed them on the river for a year. This is the bill for that."

> **Aldric Voss:** "The traders are not the ones who shot. The landing belongs to the Blue Piranhas in everything but name, and Tarev knows which boats are whose."

> **Renata Salgado:** "The governor of Ibira has four hundred families asking when the boats come home. She has asked me. I am asking you."

> **Celeste Aroun:** "Envoy Sadrah telephoned within the hour. Zharan offers its good offices. Tarev listens to Zharan."

1. **"We hold our line. The crossings are theirs to reopen."** `[flag: tarev_outcome = held]` `[stability -2 @ ibira]` `[approval -2 @ ibira]` `[cartels capacity -2]` `[nf opinion +1]`
   ↳ > **Aldric Voss:** "Then it lasts some weeks. The posts will hold. The traders will remember who made them wait."
2. **"Accept Zharan's good offices."** `[flag: tarev_outcome = zharan]` `[-1 IDEN]` `[zharan relation +1]` `[federation relation -1]` `[approval +1 @ ibira]`
   ↳ > **Celeste Aroun:** "The crossings will open within the week. Sadrah will not send an invoice. He will remember that he did not."
3. **"Ask Arenza and Vassel for a joint statement on the river."** `[show if: flag.arenza_charter_in_force || flag.arenza_terms == 'signed']` `[flag: tarev_outcome = regional]` `[arenza relation +1]` `[aroun loyalty +1]`
   ↳ > **Celeste Aroun:** "President Arguedas will sign by tomorrow. It is slower than Zharan, and Tarev will open the landings without being able to say who made it."

→ END
