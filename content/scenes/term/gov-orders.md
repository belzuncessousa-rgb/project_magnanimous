---
id: gov-orders
title: "Surplus at the yard"
kind: briefing
location: tapira
required: false
chapter: 7
turn: 2
when: "turn == 2 && (flag.farm_result == 'orders')"
background: president-office
portraits: [fontes]
---

## opening

> `[if: !flag.grain_plan]` **Alexander Fontes:** "The association filled its orders early. The members can buy a second dryer or distribute the balance."

`[if: flag.grain_plan]` Fontes sets a glass jar on your desk. A few grains of wheat have caught in the thread of the lid.

> `[if: flag.grain_plan == 'estates']` **Alexander Fontes:** "Trembolo sent you the first wheat. The estates had their last field cut before the first rain. The wages came in this morning too. Some of the crews got six days."

> `[if: flag.grain_plan == 'cooperative']` **Alexander Fontes:** "Every member has been paid for the grain. On Monday they vote on the dividend. The secretary wants an accountant there to explain how much tax they'll owe."

> `[if: flag.grain_plan == 'public']` **Alexander Fontes:** "The public depots sent in the last returns. Every district had to weigh its wheat before sending a truck out. That's how I know we've filled the mill orders."

> `[if: flag.grain_plan && flag.farm_sales_route == 'train']` **Alexander Fontes:** "The grain trains are getting to Katanaí in time for the morning auction."

> `[if: flag.grain_plan && flag.farm_sales_route != 'train']` **Alexander Fontes:** "We're running the loads to Katanaí by road. The auctioneer will take part deliveries."

> `[if: flag.farm_loan == 'bank']` **Alexander Fontes:** "The development bank has already received its first payment."

> **Alexander Fontes:** "They've asked whether the Treasury would match the equipment purchase."

1. **"Let the members decide."** `[flag: harvest_use = members]`
   ↳ > **Alexander Fontes:** "I'll leave the decision with the association."
2. **"Match the purchase."** `[cost: 4 FC]` `[flag: harvest_use = dryer]` `[infrastructure +1 @ tapira]`
   ↳ > **Alexander Fontes:** "The dryer will take grain from neighbouring farms as well."
3. **"Offer a rebate on the workers' share."** `[cost: 3 FC]` `[flag: harvest_use = share]` `[household +1.5 @ tapira]` `[unions opinion +1]`
   ↳ > **Alexander Fontes:** "The accountant can include it on the final wage sheet."

`[if: !flag.grain_plan]` `→ END`

→ bids

## bids | The Sample

> **Lara Vento:** "May I keep the jar?"

> **Alexander Fontes:** "You've got to give it back. That's the sealed sample for the exchange."

You take your hand off the lid.

> **Alexander Fontes:** "The mills at home have their six million tonnes. Their second order is for a reserve. They'll take the entire balance if you let them."

> `[if: flag.grain_surplus >= 9000000]` **Alexander Fontes:** "The exchange sells in lots of three million tonnes over a season. We could sell at least three lots abroad if the freight holds up."

> `[if: flag.grain_surplus < 9000000]` **Alexander Fontes:** "There's something left for export. The exchange quotes three million tonnes to a lot. We have less than three lots, even with good drying weather."

> `[if: flag.grain_bid.arenza]` **Alexander Fontes:** "The Arenzans have a flour contract for the army. Under the customs agreement they'll accept our inspection here."

> `[if: flag.grain_bid.federation]` **Alexander Fontes:** "The Federation's milling association has taken a sample. They're particular about colour. There's a woman at the exchange sorting grains onto a white plate."

> `[if: flag.federation_preferences_cut || flag.trade_preference_cut]` **Alexander Fontes:** "At the new tariff the Federation buyer can't meet the millers' price. They've withdrawn."

> `[if: flag.grain_bid.zharan]` **Alexander Fontes:** "The Zharani mills want a first shipment before they book the rest. Their carriers have offered a rate on the return sailings."

> `[if: !flag.grain_bid.arenza && !flag.grain_bid.federation && !flag.grain_bid.zharan]` **Alexander Fontes:** "Nobody abroad has made a firm offer. We can still use the surplus here."

> **Lara Vento:** "And if we sell abroad, what happens to the flour price here?"

> **Alexander Fontes:** "The bakers have a price through September. A reserve would carry it through the election. Otherwise they take their chances on the next crop."

1. **"Keep the surplus for our mills. Fix the flour price through the election."** `[flag: grain_buyer = home]` `[household +1.5]` `[stability_rv +1 @ tapira]` `→ END`
   ↳ > **Alexander Fontes:** "I'll call the millers. They can give the bakeries their price sheets this afternoon."
2. **"Take the Arenzan flour order."** `[show if: flag.grain_bid.arenza]` `[flag: grain_buyer = arenza]` `→ loading`
3. **"Ship the first lot to the Federation."** `[show if: flag.grain_bid.federation]` `[flag: grain_buyer = federation]` `→ loading`
4. **"Start with the Zharani mills."** `[show if: flag.grain_bid.zharan]` `[flag: grain_buyer = zharan]` `→ loading`

## loading

> **Alexander Fontes:** "I'll have Marne bring you the weight they actually take. After that we can give the next lot to somebody else."

> `[if: flag.strike_unresolved && !flag.rail_export_port_clearance && !flag.rail_export_berth_assigned]` **Alexander Fontes:** "I ought to warn you, I haven't got a berth. Until Katanaí gives us one, that wheat stays in the bins."

> `[if: flag.delta_restricted]` **Alexander Fontes:** "The pilots have cut the loading limit again. We're paying for space below the waterline we can't use."

Fontes collects the jar. The round mark stays on the blotter.

→ END
