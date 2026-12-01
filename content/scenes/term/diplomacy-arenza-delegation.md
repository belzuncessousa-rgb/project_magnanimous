---
id: diplomacy-arenza-delegation
title: "A Different Delegation"
kind: briefing
location: capital
required: false
background: president-office
portraits: [aroun, arguedas]
chapter: 7
turn: 2
when: "flag.arenza_government && (flag.arenza_terms == 'signed' || flag.arenza_terms == 'narrow' || (done.p2-arguedas && flag.np_seed >= 1))"
---

## opening

Aroun brings the certified return and the embassy's notice of who can speak for the new government.

> `[if: flag.arenza_government == 'arguedas']` **Celeste Aroun:** "Arguedas was returned to office. His delegation can discuss a separate pilot for publishing customs waiting times."

> `[if: flag.arenza_government == 'leiva']` **Celeste Aroun:** "Inés Leiva has taken office. Her instructions cover existing obligations. She has left the waiting-time pilot off the agenda."

> `[if: flag.arenza_terms == 'signed']` **Celeste Aroun:** "The embassy confirmed the signed commission dates under either brief."

> `[if: flag.arenza_terms != 'signed']` **Celeste Aroun:** "The previous commission draft stayed unsigned. We can ask the embassy who should receive any papers we send."

1. **"Send official greetings and keep the commission papers separate."** `[flag: arenza_delegation_reply = greet]`
   ↳ Aroun sends the greeting through the embassy. She puts the papers in a separate envelope.
2. **"Ask for a proposal on customs waiting times."** `[show if: flag.arenza_government == 'arguedas' && flag.arenza_terms == 'signed']` `[flag: arenza_delegation_reply = customs_request]`
   ↳ Aroun sends the request for terms to the authorized delegation.
3. **"Keep the current instructions and wait for their next invitation."** `[flag: arenza_delegation_reply = current]`
   ↳ Aroun files the result and routes any obligations already due to the commission's offices.

## after

`[if: flag.arenza_government == 'leiva']` `→ leiva`

→ END

## leiva | A Neighbour Refuses

⚙️ The Leiva branch (foreign-regional dossier `diplomacy-leiva`; draft 2 D "7.2–7.3": it lives here, not in the charter scene). Arenza elected Inés Leiva, Arguedas's rival. She keeps what was signed and refuses the charter; she wants the cattle quota widened and no "Kunasaian bloc" in her newspapers. A short call, Celeste Aroun beside the telephone. Cold and correct. Earlier decisions answered for: the state dinner at 3.2 (`np_seed`), the commission terms (`arenza_terms`), and whether Lara was seen to favour Arguedas (`arenza_leiva_grievance`, when a scene wrote it). `arenza_freeze` = kept / bargained / lapsed; unset when this is skipped, which the epilogue reads as kept. Bargaining costs a favour abroad and Tapira's growers a little; it lets the trade charter come back once, at 7.3 (`diplomacy-arenza-charter`). No compass mark: the regional line was chosen at 3.2 and 6.3.

Aroun asks whether you will take a call from the new President of Arenza. It has been arranged for four minutes.

> **Inés Leiva:** "Madam President. Arenza keeps its signature. The commission will meet on its dates. The charter my predecessor liked so much will stay in his drawer."

> `[if: flag.arenza_leiva_grievance]` **Inés Leiva:** "You were photographed with him a week before my election. I do not hold grudges. I keep photographs."

> **Inés Leiva:** "If you want a different answer, my ranchers have wanted a wider cattle quota for ten years. I am told your Tapira growers would dislike it."

1. **"Keep the commission. The charter can wait for another year."** `[flag: arenza_freeze = kept]` `→ END`
   ↳ > **Celeste Aroun:** "Then we have what we had. It is not nothing."
2. **"Widen the quota. Send the charter to your legislature."** `[cost: 1 EPI]` `[flag: arenza_freeze = bargained]` `[approval -1 @ tapira]` `[arenza relation +1]` `→ END`
   ↳ > **Inés Leiva:** "I will send it. I do not promise how they vote."
3. **"Then we'll build with Vassel, the two of us."** `[show if: flag.strait_port_terms == 'capacity_requested']` `[flag: arenza_freeze = kept]` `[flag: vassel_port_instruction = separate_agreement]` `→ END`
   ↳ > **Celeste Aroun:** "Vassel will sign with us alone. It is a smaller thing than a council, and it is ours."
4. **"If the charter is dead, say so. We will not pretend."** `[flag: arenza_freeze = lapsed]` `[arenza relation -1]` `→ END`
   ↳ > **Inés Leiva:** "I have said so. Good afternoon."
