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

> **Celeste Aroun:** "We'd each keep our own tariffs. Say a driver has to fill in the same form twice at the border. The council could drop one of the copies if we both agree. A country that wants to join needs consent from every member and has to ratify its own terms."

> **Celeste Aroun:** "Our Senate has to approve the same text. After that you can register our instrument for exchange. If you leave it here, the commission keeps its appointments under the December agreement."

1. **"Submit the charter to the Senate."** `[vote: arenza_trade_charter]` `→ senate-return`
2. **"Keep our work under the bilateral commission."** `[flag: arenza_charter_decision = bilateral]` `→ END`
   ↳ Aroun sends the next appointment back to the commission offices.

## senate-return

`[if: flag.vote.arenza_trade_charter == 'passed']` `→ ratification`

> **Celeste Aroun:** "We lost the vote. I'll give the embassy the result and confirm the dates for the commission."

1. **"Send the Senate's return to Arenza."** `[flag: arenza_charter_decision = failed]` `→ END`

## ratification

> **Celeste Aroun:** "The Senate assented to the same text Arenza approved. We can register our instrument for exchange."

1. **"Register our instrument with the embassy."** `[flag: arenza_charter_decision = ratified]` `→ END`
   ↳ Aroun sends the registered instrument to the embassy. The charter can take effect when both instruments are exchanged.
2. **"Keep the instrument here for now."** `[flag: arenza_charter_decision = held]` `→ END`
   ↳ The Senate's return goes on file. The commission keeps its appointments under the existing agreement.
