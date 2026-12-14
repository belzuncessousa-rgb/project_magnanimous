---
id: diplomacy-tarev-border
title: The Crossings Close
kind: crisis
location: ibira
token: foreign
required: true
order: -12
when: "!flag.tarev_outcome"
portraits: [voss, aroun, salgado, sadrah]
openingCast: [voss, aroun, salgado]
background: president-office
---

⚙️ Tarev closes the river crossings (foreign-regional dossier 10b; merged plan 6.1; draft 2 D). An ordinary crisis from its own meter (`tarev_border`): the stance Lara took on Tarev in chapters 4 and 5 (`tarev_stance`, written once by the first host: pressure feeds it, joint patrols calm it), the cartels on the river, order in Ibira. During a cartel war this scene is the war's second beat (cartels dossier, review round 2): the open war fills the meter, and Voss or Salgado reports on the response Lara chose in `term-cartel-war` (`cartel_war_response`: the army upriver, or police and courts). It cannot fire in the turn the stance was written. Cast: the Defense minister, Aroun, the Justice minister, and Zharan's envoy on the telephone offering to "help". A proxy squeeze, not a war: nobody mobilises and nobody apologises. Art: placeholder background.
⚙️ Earlier decisions answered for: `tarev_stance` (whoever was told to lean on Tarev now reports what leaning produced), the Arenza terms (`arenza_terms`, `arenza_charter_in_force`: only a president who built the regional table can ask the neighbours to speak), and the line taken with the cartels at 1.1 (`cartel_line`), in Voss's one sentence about who really uses the crossings.
⚙️ Decision: `tarev_outcome` = held / zharan / regional. Who answers for it: the Ibira traders at the election, Sadrah or Pryce at the creditor's visit (7.1), the epilogue's line on the region. Compass: Zharan's good offices -1 IDEN (a great power settles a Kunasaian border). The first option holds what is already policy.

## opening

Tarev closed the river crossings at dawn after a shooting at the Santa Fé landing. Four hundred traders from Ibira are waiting on the far bank. Some have produce aboard that will miss the market even if the crossing opens that afternoon.

Aroun has a message from a boatman who called his wife from the other bank. He asked her to collect their daughter from school. She rang the landing to say she was already there with the child, waiting for his boat.

> **Celeste Aroun:** "Chairman Morav's office says the closure is a police measure and will last as long as it is needed. I've read it twice. As far as I can tell, they aren't asking us for anything."

> `[if: flag.tarev_stance == 'pressure']` **Celeste Aroun:** "Morav's office has attached our earlier demands about the river. It treats this closure as its answer."

⚙️ The war's second beat: who is on the river since the morning after, by the answer given then.

> `[if: flag.cartel_war == true && flag.cartel_war_response == 'army']` **Aldric Voss:** "Two battalions are assigned to the upper river. Tarev still controls its landing. The traders need permission from its authorities to go home."

> `[if: flag.cartel_war == true && flag.cartel_war_response != 'army']` **Renata Salgado:** "Justice has warrants in the Santa Fé case. They run on our side of the river. Tarev's authorities would have to decide what their own courts can do."

> **Aldric Voss:** "The landing sent a list of crews waiting with their cargo. The closure applies to every name on it."

> **Renata Salgado:** "Governor Gaciarez has asked where families can get a date for the boats to come home. The office in Santa Fé is taking their names. It has a list of boats and no date to give them."

> **Celeste Aroun:** "Envoy Sadrah telephoned within the hour. Zharan offers its good offices. Tarev listens to Zharan."

> `[if: (flag.np_seed == 1 || flag.np_seed == 2) && flag.strait_port_terms == 'capacity_requested' && !flag.arenza_terms]` **Celeste Aroun:** "There's another way. The people who checked the sailings for us in Vassel still have the shipping lists. Arguedas offered to help with customs. I could get both offices on a call this afternoon."

1. **"We hold our line. The crossings are theirs to reopen."** `[flag: tarev_outcome = held]` `[stability_rv -2 @ ibira]` `[approval_rv -2 @ ibira]` `[cartels capacity -2]` `[nf opinion +1]`
   ↳ > **Aldric Voss:** "We can hold the posts for weeks if we have to. What do I tell the traders in the meantime?"
2. **"Accept Zharan's good offices."** `[flag: tarev_outcome = zharan]` `[-1 IDEN]` `[zharan relation +1]` `[federation relation -1]` `[approval +1 @ ibira]`
   ↳ > **Celeste Aroun:** "I'll ask Sadrah to take the crossing request to Morav. Gaciarez needs the reopening date in writing before the traders set out."
3. **"Ask Arenza and Vassel for a joint statement on the river."** `[show if: flag.arenza_charter_in_force || flag.arenza_terms == 'signed' || ((flag.np_seed == 1 || flag.np_seed == 2) && flag.strait_port_terms == 'capacity_requested' && !flag.arenza_terms)]` `[flag: tarev_outcome = regional]` `[arenza relation +1]` `[aroun loyalty +1]`
   ↳ > `[if: flag.arenza_government == 'leiva']` **Celeste Aroun:** "I'll send President Leiva the proposed statement and ask Vassel for its assent. It asks Tarev for a crossing date the traders can use."
   ↳ > `[if: flag.arenza_government != 'leiva']` **Celeste Aroun:** "I'll send President Arguedas the proposed statement and ask Vassel for its assent. It asks Tarev for a crossing date the traders can use."

→ END
