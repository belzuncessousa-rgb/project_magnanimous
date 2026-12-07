---
id: diplomacy-arenza-charter
title: "The Trade Charter"
kind: briefing
location: capital
required: false
scheduled: false
when: "flag.arenza_terms == 'signed' && done.diplomacy-arenza-delegation && (flag.arenza_government == 'arguedas' || (flag.arenza_freeze == 'bargained' && turn >= 3))"
background: president-office
portraits: [aroun]
chapter: 7
turn: 2
follows: diplomacy-arenza-delegation   # merged by meeting (revision, December 2026): one meeting with Aroun on the neighbours in 7.2
---

## opening

Aroun takes the Arenzan instrument out of the embassy envelope. She leaves the commission's papers on your desk and hands you the new text.

⚙️ Added in the skeleton pass (draft 2 D "7.2–7.3"): the charter stays at 7.2 under Arguedas; under Leiva it plays once at 7.3, and only when Lara widened the cattle quota in `diplomacy-arenza-delegation` (`arenza_freeze == 'bargained'`). Aroun says how it came back. The Senate vote and both endings are unchanged.

> `[if: flag.arenza_freeze == 'bargained']` **Celeste Aroun:** "Leiva sent it to her legislature after the quota was widened, as she said she would. It passed by four votes."

> **Celeste Aroun:** "Arenza's legislature approved this text. Both countries keep their own tariffs. The council can agree on how to handle things like duplicated customs papers, but both members have to agree to each change. A country that wants to join needs consent from every member and has to ratify its own terms."

> **Celeste Aroun:** "Our Senate has to approve the same text. After that you can register our instrument for exchange. If you leave it here, the commission keeps its appointments under the December agreement."

1. **"Submit the charter to the Senate."** `[vote: arenza_trade_charter]` `→ senate-return`
2. **"Keep our work under the bilateral commission."** `[flag: arenza_charter_decision = bilateral]` `→ END`
   ↳ Aroun sends the next appointment back to the commission offices.

## senate-return

`[if: flag.vote.arenza_trade_charter == 'passed']` `→ ratification`

> **Celeste Aroun:** "The charter fell short. The embassy will get the return and the dates we already owe under the commission."

1. **"Send the Senate's return to Arenza."** `[flag: arenza_charter_decision = failed]` `→ END`

## ratification

> **Celeste Aroun:** "The Senate assented to the same text Arenza approved. We can register our instrument for exchange."

1. **"Register our instrument with the embassy."** `[flag: arenza_charter_decision = ratified]` `→ END`
   ↳ Aroun sends the registered instrument to the embassy. The charter can take effect when both instruments are exchanged.
2. **"Keep the instrument here for now."** `[flag: arenza_charter_decision = held]` `→ END`
   ↳ The Senate's return goes on file. The commission keeps its appointments under the existing agreement.
