---
id: term-regional-water
title: "Whose Roads Stay Open"
kind: briefing
location: mognagna
required: false
scheduled: true
when: "done.p2-dry-season"
background: president-office
portraits: []
chapter: 5
turn: 1
---

## opening

> **District officer:** "The village can make do with deliveries if the road stays open. The next settlement still has no storage."

> **District officer:** "For 10.0 billion we can send a temporary convoy to both settlements. It finishes after the delivery round. The current deliveries can continue on their own schedule."

> `[if: flag.constitution.emergency == 'review']` **Counsel:** "The new rule sends this temporary order to the Senate. Trucks on the ordinary schedule can still leave while the clerk has the order."

⚙️ Restricted decrees in force (`constitution.emergency == 'restricted'`): there is no temporary order at all. The convoy can only wait for an ordinary allocation. Counsel says it once, plainly.

> `[if: flag.constitution.emergency == 'restricted']` **Counsel:** "The new rule leaves no temporary order to sign. The convoy needs an ordinary allocation. Trucks on the ordinary schedule can still leave."

1. **"Authorize the temporary delivery order."** `[show if: flag.constitution.emergency != 'review' && flag.constitution.emergency != 'restricted']` `[cost: 10 FC]` `[flag: regional_water = funded]` `→ dispatch`
2. **"Send the temporary delivery order to the Senate."** `[show if: flag.constitution.emergency == 'review']` `[vote: mognagna_water_order]` `→ senate-return`
3. **"Keep the convoy on the list for the ordinary allocation."** `[show if: flag.constitution.emergency == 'restricted']` `[flag: regional_water = held]` `→ held`
4. **"Leave the existing schedule in place."** `[flag: regional_water = held]` `→ held`

## senate-return

`[if: flag.vote.mognagna_water_order == 'passed']` `→ appropriation`

> **District officer:** "The clerk says the motion fell short. The ordinary trucks will still leave, and I have the names of the households they won't reach."

1. **"Keep the current deliveries running."** `[flag: regional_water = review_failed]` `→ held`

## appropriation

> **District officer:** "The Senate approved the order. We need the allocation before I can book the trucks."

1. **"Fund the delivery order the Senate approved."** `[cost: 10 FC]` `[flag: regional_water = funded]` `→ dispatch`
2. **"Keep the convoy on the list for a later allocation."** `[flag: regional_water = held]` `→ held`

## dispatch

> **District officer:** "I'll book the trucks and send the receipt sheets to the receiving offices."

→ END

## held

> **District officer:** "I'll keep the unserved households on the next list."

→ END
