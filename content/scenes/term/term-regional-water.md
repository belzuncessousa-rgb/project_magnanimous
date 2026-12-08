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

⚙️ The dry interior of Mognagna, February of Year 3 after the first drought visit in July of Year 1 (`p2-dry-season`, required). A district officer of the sertão asks for a temporary water convoy to two settlements for 10.0. Chapter question: what will you build or sell for the long run? Earlier decisions answered for: the relief chosen at 3.2 (`famine_relief`: 1 the emergency programme, 2 the army's trucks, 3 the state told to pay first), and the constitutional sitting (`constitution.emergency`: with reviewed decrees the order goes to the Senate, with restricted decrees there is no temporary order). Who answers later: the convoy's receipts next turn (engine, `regional_water` = funded / delivered / held / review_failed), `region-mognagna-relocation` and `region-mognagna-route` at 5.2, the Mognagna campaign stop. Compass: paying for the convoy +1 WELF; leaving the schedule moves nothing.

## opening

A woman from the last settlement on the road comes in with the district officer. She takes a water delivery notice out of her pocket and unfolds it on your desk. One of the dates has been crossed out and written again a week later.

> `[if: flag.famine_relief == 1]` **District officer:** "I copied both names from the first emergency deliveries. The chapel is what the residents put on the receipt. The mill is the driver's turn. I'll keep them together so the depot sends one truck to the right place."

> `[if: flag.famine_relief == 2]` **District officer:** "The army's drivers had the turn by the mill marked on their route. The military run ended after the emergency. The civilian depot can use the same road if we have trucks to spare."

> `[if: flag.famine_relief == 3]` **District officer:** "The state paid to reach the first village when you asked it to cover the drought. The truck still turns back there. The next settlement is outside the schedule."

The woman opens the notice and points to the revised date.

> **Resident:** "They said the ordinary truck would come this far if there was enough left after the other stops. We went to the well again. It's eleven kilometres each way. We don't have a tank big enough to put much by."

The officer marks the turn where the truck would leave the main road. He shows you which two stops the extra trucks would take.

> **District officer:** "For 10.0 billion we can send a temporary convoy to both settlements for the next delivery round. The ordinary trucks keep their dates. After the convoy, these stops will still need a regular water route."

> `[if: flag.constitution.emergency == 'review']` **Counsel:** "The new rule sends this temporary order to the Senate. Trucks on the ordinary schedule can still leave while the clerk has the order."

⚙️ Restricted decrees in force (`constitution.emergency == 'restricted'`): there is no temporary order at all. The convoy can only wait for an ordinary allocation. Counsel says it once, plainly.

> `[if: flag.constitution.emergency == 'restricted']` **Counsel:** "The new rule leaves no temporary order to sign. The convoy needs an ordinary allocation. Trucks on the ordinary schedule can still leave."

1. **"Authorize the temporary delivery order."** `[show if: flag.constitution.emergency != 'review' && flag.constitution.emergency != 'restricted']` `[cost: 10 FC]` `[flag: regional_water = funded]` `[+1 WELF]` `→ dispatch`
2. **"Send the temporary delivery order to the Senate."** `[show if: flag.constitution.emergency == 'review']` `[vote: mognagna_water_order]` `→ senate-return`
3. **"Keep the convoy on the list for the ordinary allocation."** `[show if: flag.constitution.emergency == 'restricted']` `[flag: regional_water = held]` `→ held`
4. **"Leave the existing schedule in place."** `[flag: regional_water = held]` `→ held`

## senate-return

`[if: flag.vote.mognagna_water_order == 'passed']` `→ appropriation`

> **District officer:** "The clerk says the motion fell short. The ordinary trucks can still leave. I'll tell the depot which households are waiting beyond the last scheduled stop."

1. **"Keep the current deliveries running."** `[flag: regional_water = review_failed]` `→ held`

## appropriation

> **District officer:** "The Senate approved the order. I still need the 10.0 allocation before the depot can book the extra trucks."

1. **"Fund the delivery order the Senate approved."** `[cost: 10 FC]` `[flag: regional_water = funded]` `[+1 WELF]` `→ dispatch`
2. **"Keep the convoy on the list for a later allocation."** `[flag: regional_water = held]` `→ held`

## dispatch

The district officer marks both stops on the funded order.

> **District officer:** "I'll book the trucks for the next round. Each settlement gets a receipt to sign after the water is unloaded."

> **Resident:** "I'll tell the people at our stop to watch for the date at the town hall. We can borrow more containers once we know which day."

→ END

## held

The officer puts the proposed route away. The woman looks down the list of stops on the timetable he hands her.

> **District officer:** "These are the dates the depot can confirm. I'll keep the households beyond the route on the next request."

> **Resident:** "I'll tell the people who fetch water with me. We'll need the cart again."

→ END
