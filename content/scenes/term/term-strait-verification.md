---
id: term-strait-verification
title: The Embassy's Confirmation
kind: crisis
location: strait
token: foreign
required: true
order: -19
portraits: [aroun, voss]
background: president-office
---

⚙️ Second step of the Strait chain (author D8; content/crises.json `strait_verification`). It comes only after a standoff at the first step (`strait_outcome == 'standoff'`, `strait_verification_pending`), not before chapter 7, and a turn after its note about the freighter is printed. A Kunasaian freighter has been held at the narrows and her crew taken ashore. Celeste Aroun wants the crew home and a way back to a table; Aldric Voss has the escort ready and says what it risks. Tone: quieter than the first meeting; everyone knows this is the last ordinary one.
⚙️ Earlier decisions answered for: the public statement of the first step (Aroun says whose sentence put the freighter there), and the neighbours (`arenza_charter_in_force`, `vassel_member`, `arenza_terms == 'signed'`, or the talks of 3.2: only a president with neighbours can ask them to sit between).
⚙️ Decision: `strait_second` = conceded / mediated / held. Paying the harbour charge and asking the neighbours both end the chain (`strait_crisis_resolved`, and `strait_outcome` is rewritten to how it ended). The escort is the last step Lara takes herself: it writes `strait_second = held`, and in chapter 8 the war comes with no further scene of its own (`strait_war`: the term ends, `term-strait-bulletin`). Aroun says so in as many words before the choice; this is the warning for the ending, at least one turn before it. Compass: the escort +2 FORCE and +1 IDEN; paying -1 IDEN.

## opening

Aroun has come without a folder. Voss is already in the room, standing.

> **Celeste Aroun:** "The embassy has confirmed it. The freighter Santa Rita, out of Katanaí, was stopped at the narrows on Tuesday and has not been released. Her crew are ashore, 'as guests of the harbour master'. There are nineteen of them."

> **Celeste Aroun:** "The Chancellery asks for a harbour charge and a signed acceptance of the inspections. It quotes your statement that no Kunasaian ship stops for a foreign frigate. This one did."

> **Aldric Voss:** "A third frigate joined the other two on Sunday. I can put an escort on the next convoy within the week. If a frigate does not move aside for it, a lieutenant decides what happens next, and he will be twenty-six."

> `[if: flag.arenza_charter_in_force || flag.vassel_member]` **Celeste Aroun:** "Arenza's president telephoned before I could. Under the charter Arenza has standing to ask both of us to a table, and it is willing to use it."

> `[if: !flag.arenza_charter_in_force && !flag.vassel_member && (flag.arenza_terms == 'signed' || flag.mondrath_reply == 3)]` **Celeste Aroun:** "Vassel has offered a room and a date. It is a small country to stand behind. It is the one we have."

> `[if: !flag.arenza_charter_in_force && !flag.vassel_member && flag.arenza_terms != 'signed' && flag.mondrath_reply != 3]` **Celeste Aroun:** "I looked for a neighbour who would sit between us. We never built that table, and nobody offers one in a week like this."

> **Celeste Aroun:** "I will say this once, as plainly as I can. If the navy escorts the next convoy, there is no fourth meeting like this one. Whatever comes after will not come through my ministry, and it will come before the election."

→ decide

## decide

1. **"Pay the harbour charge and bring the crew home."** `[flag: strait_second = conceded]` `[flag: strait_outcome = conceded]` `[flag: strait_crisis_resolved = true]` `[mondrath relation +1]` `[mondrath aggressiveness_rv -2]` `[approval -2 @ ibicui, tekoku]` `[nf opinion -2]` `[-1 IDEN]`
   ↳ > **Celeste Aroun:** "They will be home by Sunday. The Front will print the receipt. I would rather explain a receipt than a funeral."
2. **"Ask the neighbours to sit between us."** `[show if: flag.arenza_charter_in_force || flag.vassel_member || flag.arenza_terms == 'signed' || flag.mondrath_reply == 3]` `[flag: strait_second = mediated]` `[flag: strait_outcome = mediated]` `[flag: strait_crisis_resolved = true]` `[mondrath relation +2]` `[mondrath aggressiveness_rv -2]` `[arenza relation +1]` `[vassel relation +1]` `[aroun loyalty +1]`
   ↳ > **Celeste Aroun:** "The crew comes home as the first item, before anyone sits down. The inspections become a joint register that both navies sign. Nobody will call it a victory, which is why it will hold."
3. **"The navy escorts the next convoy through the narrows."** `[flag: strait_second = held]` `[mondrath relation -4]` `[mondrath aggressiveness_rv +3]` `[armed_forces opinion +1]` `[nf opinion +1]` `[+2 FORCE]` `[+1 IDEN]` `[flag: path_harden += 1]`
   ↳ > **Aldric Voss:** "The convoy sails on the twelfth. I will be at the naval staff that night, and I will telephone you myself."
   ↳ > **Celeste Aroun:** "I will keep the channel to their chargé open for as long as he answers it."

→ END
