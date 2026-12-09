---
id: diplomacy-arenza-delegation
title: "A Different Delegation"
kind: briefing
location: capital
required: false
background: president-office
portraits: [aroun, arguedas]
openingCast: [aroun]
chapter: 7
turn: 2
when: "flag.arenza_government && (flag.arenza_terms == 'signed' || flag.arenza_terms == 'narrow' || (done.p2-arguedas && flag.np_seed >= 1))"
---

## opening

Aroun brings the Arenzan election return and the list of officials its embassy has cleared to take calls. She sets the December papers beside them.

> `[if: flag.arenza_government == 'arguedas']` **Celeste Aroun:** "Arguedas was returned to office."

> `[if: flag.arenza_government == 'leiva']` **Celeste Aroun:** "Inés Leiva has taken office. Her foreign minister says they'll honour what their predecessors agreed."

> `[if: flag.arenza_terms == 'signed']` **Celeste Aroun:** "The commission has its next meeting on the same date. I checked with the embassy this morning."

> `[if: flag.arenza_terms == 'narrow']` **Celeste Aroun:** "The customs article still stands. Drivers can use the agreed form at the border. Kunasai hasn't signed the rest of the commission terms."

> `[if: flag.arenza_terms != 'signed' && flag.arenza_terms != 'narrow']` **Celeste Aroun:** "We never signed the draft. I'll check with the embassy before we send anything to the new cabinet."

1. **"Send official greetings and keep the commission papers separate."** `[flag: arenza_delegation_reply = greet]`
   ↳ Aroun sends the greeting through the embassy. She puts the papers in a separate envelope.
2. **"Keep the current instructions and wait for their next invitation."** `[flag: arenza_delegation_reply = current]`
   ↳ Aroun leaves the current instructions with the desk that handles Arenza.

## after

`[if: flag.arenza_government == 'leiva']` `→ leiva`

→ END

## leiva | A Neighbour Refuses

⚙️ The Leiva branch (foreign-regional dossier `diplomacy-leiva`; draft 2 D "7.2–7.3": it lives here, not in the charter scene). Arenza elected Inés Leiva, Arguedas's rival. She keeps what was signed and refuses the charter; she wants the cattle quota widened and no "Kunasaian bloc" in her newspapers. A short call, Celeste Aroun beside the telephone. Cold and correct. Earlier decisions answered for: the state dinner at 3.2 (`np_seed`), the commission terms (`arenza_terms`), and whether Lara was seen to favour Arguedas (`arenza_leiva_grievance`, when a scene wrote it). `arenza_freeze` = kept / bargained / lapsed; unset when this is skipped, which the epilogue reads as kept. Bargaining costs a favour abroad and Tapira's growers a little; it lets the trade charter come back once, at 7.3 (`diplomacy-arenza-charter`). No compass mark: the regional line was chosen at 3.2 and 6.3.

The telephone rings. Aroun answers it and passes you the receiver. She holds up four fingers. The embassy has arranged four minutes.

> **Inés Leiva:** "Madam President. I've read the charter my predecessor negotiated. I won't send it to my legislature."

> `[if: flag.arenza_terms == 'signed']` **Inés Leiva:** "Arenza keeps its signature on the commission. Our customs people will be there on the agreed dates."

> `[if: flag.arenza_terms == 'narrow']` **Inés Leiva:** "I've told our border officials to keep using the agreed form. That's the article you signed."

> `[if: flag.arenza_leiva_grievance]` **Inés Leiva:** "You were photographed with him a week before my election. I noticed."

> `[if: flag.arenza_terms == 'signed']` **Inés Leiva:** "My ranchers want you to let in more of our cattle. Widen the quota and I'll put the charter before the legislature."

> `[if: flag.arenza_terms != 'signed']` **Inés Leiva:** "My ranchers want a quota that lets them sell more cattle across your border. I can ask my legislature to look at trade again if you'll agree to that."

> **Inés Leiva:** "I'm told your producers in Tapira would have something to say about it."

1. **"Keep the commission. The charter can wait for another year."** `[flag: arenza_freeze = kept]` `→ END`
   ↳ > **Celeste Aroun:** "I'll ring the commission secretary. She's got people waiting to hear whether they should pack up their desks. She can tell them to come in tomorrow as usual."
2. **"Widen the quota. Send the charter to your legislature."** `[cost: 1 EPI]` `[flag: arenza_freeze = bargained]` `[approval_rv -1 @ tapira]` `[arenza relation +1]` `→ END`
   ↳ > **Inés Leiva:** "I'll send it. I wish I could tell you how they'll vote."
3. **"Then we'll build with Vassel, the two of us."** `[show if: flag.strait_port_terms == 'capacity_requested']` `[flag: arenza_freeze = kept]` `[flag: vassel_port_instruction = separate_agreement]` `→ END`
   ↳ > **Celeste Aroun:** "I'll ask Vassel what it would take to run those sailings under a separate agreement."
4. **"If the charter is dead, say so. We will not pretend."** `[flag: arenza_freeze = lapsed]` `[arenza relation -1]` `→ END`
   ↳ > **Inés Leiva:** "I have said so. Good afternoon."
