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

Aroun lays the Arenzan ratification instrument beside the existing commission papers.

⚙️ Added in the skeleton pass (draft 2 D "7.2–7.3"): the charter stays at 7.2 under Arguedas; under Leiva it plays once at 7.3, and only when Lara widened the cattle quota in `diplomacy-arenza-delegation` (`arenza_freeze == 'bargained'`). Aroun says how it came back. The Senate vote and both endings are unchanged.

> `[if: flag.arenza_freeze == 'bargained']` **Celeste Aroun:** "Leiva sent it to her legislature after the quota was widened, as she said she would. It passed by four votes."

> **Celeste Aroun:** "Their legislature approved the charter. Both countries keep their own tariffs. The joint council can settle procedures only when both members agree. An applicant needs each member's consent and must ratify its own terms."

> **Celeste Aroun:** "If you submit this text and the Senate assents, we can exchange the instruments at the next meeting. The commission can keep working under its current authority if the charter stays here."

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
   ↳ Aroun gives the embassy the date for the exchange.
2. **"Keep the instrument here for now."** `[flag: arenza_charter_decision = held]` `→ END`
   ↳ The Senate's return goes on file. The commission keeps its appointments under the existing agreement.
