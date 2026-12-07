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

Aroun carries a single sheet from the embassy. The Defense minister has left the telephone free. Beside it is a list of relatives the port has been able to reach.

> **Celeste Aroun:** "The embassy has confirmed that Mondrath stopped the Santa Rita on Tuesday. It is still being held. There are nineteen crew ashore. One of their families rang the port this morning to ask where to send a letter."

> **Celeste Aroun:** "The Chancellery asks for a harbour charge and a signed acceptance of the inspections. They've attached our statement telling Kunasaian ships to refuse. They'll give the embassy a release date when they have an answer."

> **Aldric Voss:** "An escort would change the dispute. A master carrying a cargo would have to wait on a military decision from both countries. We could have another set of families asking the same question tomorrow."

> `[if: (flag.arenza_charter_in_force || flag.vassel_member) && flag.arenza_government == 'leiva']` **Celeste Aroun:** "President Leiva's office telephoned. It is willing to use the charter council to bring us and Mondrath together. They can put the release of the crew first."

> `[if: (flag.arenza_charter_in_force || flag.vassel_member) && flag.arenza_government != 'leiva']` **Celeste Aroun:** "Arenza's government has offered to use the charter council to bring us and Mondrath together. They can put the release of the crew first."

> `[if: !flag.arenza_charter_in_force && !flag.vassel_member && (flag.arenza_terms == 'signed' || flag.mondrath_reply == 3)]` **Celeste Aroun:** "Vassel has offered a room and a date. We can ask it to carry a proposal for the crew's release while the governments arrange to meet."

> `[if: !flag.arenza_charter_in_force && !flag.vassel_member && flag.arenza_terms != 'signed' && flag.mondrath_reply != 3]` **Celeste Aroun:** "I asked whether a neighbour could bring the two governments together. The embassy has no offer it can take back to the families."

> **Celeste Aroun:** "Madam President, ordering the escort could bring us to war before the election. I can keep asking for a reply through the embassy. I may have nothing to bring you next time."

→ decide

## decide

1. **"Pay the harbour charge and bring the crew home."** `[flag: strait_second = conceded]` `[flag: strait_outcome = conceded]` `[flag: strait_crisis_resolved = true]` `[mondrath relation +1]` `[mondrath aggressiveness_rv -2]` `[approval -2 @ ibicui, tekoku]` `[nf opinion -2]` `[-1 IDEN]`
   ↳ > **Celeste Aroun:** "The embassy can arrange the crew's return now. I'll give the port the confirmed time as soon as I have it, so someone can call the families."
2. **"Ask the neighbours to sit between us."** `[show if: flag.arenza_charter_in_force || flag.vassel_member || flag.arenza_terms == 'signed' || flag.mondrath_reply == 3]` `[flag: strait_second = mediated]` `[flag: strait_outcome = mediated]` `[flag: strait_crisis_resolved = true]` `[mondrath relation +2]` `[mondrath aggressiveness_rv -2]` `[arenza relation +1]` `[vassel relation +1]` `[aroun loyalty +1]`
   ↳ > **Celeste Aroun:** "The crew's release comes first. The neighbours will ask us both to sign the same inspection register. I'll give the families the release notice as soon as it reaches the embassy."
3. **"The navy escorts the next convoy through the narrows."** `[flag: strait_second = held]` `[mondrath relation -4]` `[mondrath aggressiveness_rv +3]` `[armed_forces opinion +1]` `[nf opinion +1]` `[+2 FORCE]` `[+1 IDEN]` `[flag: path_harden += 1]`
   ↳ > **Aldric Voss:** "I'll give the port the government's decision. I'll report back when the ministry has confirmation."
   ↳ > **Celeste Aroun:** "I'll keep asking their chargé for a release date. The families should still have an answer from our office, even if what we have to say is that we're waiting."

→ END
