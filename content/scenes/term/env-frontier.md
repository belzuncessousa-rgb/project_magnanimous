---
id: env-frontier
title: "The South Bank Leases"
kind: briefing
location: capital
required: true
background: president-office
portraits: [vando, tuyu]
chapter: 5
turn: 2
---

## opening

Vando Trembolo comes in carrying a rolled map. Iracema Tuyú has brought the same map, folded to the one stretch of bank the two of them disagree about.

> **Vando Trembolo:** "The land office has a hundred and twelve applications for grazing leases. They're from Tapira. The land is over the line in Ibira, so we need your signature."

> **Iracema Tuyú:** "We asked for the names. I'd like to know how many people applied for those hundred and twelve leases."

> **Vando Trembolo:** "I'll get you the names."

> **Iracema Tuyú:** "You said that in March."

She turns the map so you can read the pencil marks. Each cross is a place where a boat can get close enough to take passengers.

> **Iracema Tuyú:** "Three councils would keep the trees and run boats to the falls. We want a narrow service road for the rangers, a landing and a share of the fares. The boatmen will sign once they have a safe run."

> `[if: flag.cartel_war || flag.cartel_dominance]` **Iracema Tuyú:** "Nobody's taking visitors up there this week. You know why."

> `[if: flag.tapira_trial_recorded]` **Vando Trembolo:** "Before you ask, yes, the trial plots can carry more cattle on the old pasture. The smaller growers have seen the figures."

1. **"How much of the bank would they clear?"** `[once]` `→ bank`
2. **"Show me where to sign."** `→ deed`

## bank

Trembolo runs a finger along the road from the cattle market and stops short of the water.

> **Vando Trembolo:** "They'd clear up to here. They'll pay the first season in advance. That's money for the Treasury and a second season for the hauliers."

> **Iracema Tuyú:** "That pencil line is the bank in September. In February his finger's in the river. Ask the pilots what a load of loose earth does to a channel."

> `[if: flag.water_register == 'public']` **Lara Vento:** "I have the February soundings. She's right about the line."

→ deed

## deed

> **Vando Trembolo:** "I brought a renewal for the old pasture as well. You can sign it today and leave the forest alone."

1. **"Keep the herds on the old pasture. Renew those leases only."** `[flag: frontier_order = pasture]`
   ↳ > **Vando Trembolo:** "At least I can take something back to the people who already have cattle there."
2. **"Take the advance. Open the south bank for grazing."** `[flag: frontier_order = leases]` `[gain: 14 FC]` `[cp opinion +2]` `[business opinion +1]` `[flag: deforestation_controlled = false]`
   ↳ > **Iracema Tuyú:** "I'll send you our soundings after the first rains. Where should I send the bill for moving the jetty?"
3. **"Give the councils the corridor. Pay for the ranger road and let the boatmen keep the fares."** `[cost: 9 FC]` `[flag: frontier_order = corridor]` `[cp opinion -1]` `[veldmoor relation +1]`
   ↳ > **Iracema Tuyú:** "The pilots will want to inspect the approaches first. If they can get in and out safely we'll take bookings."
4. **"Publish the names first. Freeze the applications and send the register to Justice."** `[flag: frontier_order = register]` `[cost: 1 PT]` `[cp opinion -2]` `[landless opinion +1]` `[indigenous opinion +1]`
   ↳ > **Vando Trembolo:** "I suppose I'll have those names for you by Friday."

→ END
