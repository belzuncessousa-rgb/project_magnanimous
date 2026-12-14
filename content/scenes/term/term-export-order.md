---
id: term-export-order
title: "The Loading Schedule"
kind: briefing
location: capital
required: false
when: "((flag.project1_operating == 4 || flag.project2_operating == 4 || flag.project.4 == 'operating') && (flag.rail_equipment_loan_drawn || flag.arenza_terms == 'signed' || flag.arenza_terms == 'narrow') && !flag.rail_export_order) || (((flag.project1_operating == 1 || flag.project2_operating == 1 || flag.project.1 == 'operating') && !(flag.project1_operating == 1 && flag.taua_award_scope == 'road')) && !flag.ore_offtake) || (((flag.project1_operating == 1 || flag.project2_operating == 1 || flag.project.1 == 'operating') && !(flag.project1_operating == 1 && flag.taua_award_scope == 'road')) && (flag.project1_operating == 4 || flag.project2_operating == 4 || flag.project.4 == 'operating') && !flag.ore_on_rail) || ((flag.project1_operating == 3 || flag.project2_operating == 3 || flag.project.3 == 'operating') && (flag.project1_operating == 4 || flag.project2_operating == 4 || flag.project.4 == 'operating') && done.p2-sadrah && !flag.zharan_trade) || ((flag.project1_operating == 5 || flag.project2_operating == 5 || flag.project.5 == 'operating') && !flag.river_freight_agreement)"
background: president-office
portraits: [aroun, marne, pryce, sadrah]
openingCast: [aroun, marne]
---

⚙️ What Kunasai ships, and on whose terms (merged plan 5.1, draft 2 section D; great-projects review 2.1 and 2.2; economy-market review 2). Unslotted on purpose: it opens the turn after any of its five gates holds, and it comes back when a later project opens a new section (src/game/chapter-five.ts reopenExportOrder), so a mine taken as the second project still gets its buyer. One meeting, Celeste Aroun and Tobias Marne, with up to five items in a fixed order; an item whose gate fails is passed over; each is decided once. Chapter question: what will you build or sell for the long run? This is where a finished project is turned into a contract, and each contract says who sets the terms.
⚙️ Earlier decisions answered for: the project that opened (Marne built it and wants it used), the Zharani equipment loan (`rail_equipment_loan_drawn`), the Arenzan commission (`arenza_terms`), the ore first refusal granted to Pryce at 4.2 (`export_agreement == 'concession'`), the berth at Katanaí (`zharan_port`). Who answers later: the cooperatives at the depot (`term-export-dispatch`), the Katanaí terms at 7.2, the creditor's visit at 7.1, the campaign stops in Tapira, Ibira and Mognagna, the epilogue. Engine: src/game/exports.ts reads `rail_export_order`, `export_agreement` and `export_order`; a cartel toll or the cartels' order takes a share of what Ibira ships (src/game/security.ts). Compass: only the concession on the ore and the Zharani buyer for Mognagna carry a mark (-1 IDEN each); the rail order's options are left unmarked because calibrated routes take them (see _COMPASS-COVERAGE.md).

## opening

`[if: (flag.project1_operating == 4 || flag.project2_operating == 4 || flag.project.4 == 'operating') && (flag.rail_equipment_loan_drawn || flag.arenza_terms == 'signed' || flag.arenza_terms == 'narrow') && !flag.rail_export_order]` `→ rail`

→ ore-gate

## rail

> **Celeste Aroun:** "I've asked the yard to mark the bookings on these offers. Until we find each buyer a place on the timetable, the depot can't give them a date."

> `[if: flag.rail_equipment_loan_drawn]` **Celeste Aroun:** "The Zharani buyer will take two departures a week for the rest of the term if we reserve the morning slots. The small cooperatives use those slots now. The supplier loan is due under its own terms whichever schedule you choose."

> `[if: flag.arenza_terms == 'signed' || flag.arenza_terms == 'narrow']` **Tobias Marne:** "The Arenzan buyer can take one shared departure a week. The customs desks have given the yard their hours. The farms can keep the bookings already on the board."

1. **"Sign the Zharani order with reserved morning slots."** `[show if: flag.rail_equipment_loan_drawn]` `[flag: rail_export_order = reserved]` `[zharan relation +2]`
   ↳ The operator sends the accepted order to the buyer and sends revised loading times to the cooperatives.
2. **"Sign the Arenzan order on the shared schedule."** `[show if: flag.arenza_terms == 'signed' || flag.arenza_terms == 'narrow']` `[flag: rail_export_order = shared]`
   ↳ The operator issues the buyer a booking and leaves the cooperative times on the board.
3. **"Keep the yard on its current schedule."** `[flag: rail_export_order = declined]`
   ↳ The operator sends back the unsigned terms and keeps the current bookings.

→ ore-gate

## ore-gate

> `[if: flag.project1_operating == 1 && flag.taua_award_scope == 'road']` **Tobias Marne:** "The survey road and landing at Tauá are open. I left the ore off the freight list. The councils have yet to agree to a loading yard."

`[if: ((flag.project1_operating == 1 || flag.project2_operating == 1 || flag.project.1 == 'operating') && !(flag.project1_operating == 1 && flag.taua_award_scope == 'road')) && !flag.ore_offtake]` `→ ore`

→ ore-rail-gate

## ore | The Buyer for Tauá

⚙️ The ore offtake (economy-market S3 `diplomacy-mine-offtake`, hosted here). The mine in Ibira is open and its rare earths need a buyer. If the first refusal was granted to the Federation at 4.2 the contract already exists and Lionel Pryce only comes to confirm the departures: the choice is whether to sign them or let them wait. Otherwise two contracts are on the sheet: a standard offtake at the market price, or a concession, which pays and ships more and lets the buyer set terms (engine: a faster export rate, with living conditions and approval paying for it while the terms are kept). Marne wants the mine shipping this quarter. Aroun says what each signature says abroad. Leaving the ore in the yard is the non-committal answer (and the one a route with no plan takes): a mine ships only when the President signs a buyer.

> **Tobias Marne:** "The yard at Tauá can take the loads under its existing order. I need a buyer's name before it can arrange the first dispatch."

> `[if: flag.cartel_toll || flag.cartel_dominance]` **Tobias Marne:** "One thing for this room only. Part of every load on that river is paid for before it reaches the scale. The contractor calls it insurance."

> `[if: flag.export_agreement == 'concession']` **Lionel Pryce:** "Madam President. You gave my government the first refusal last year, and we are taking it up. I have come only for the dates of the first departures." `[room: pryce]`

> `[if: flag.export_agreement != 'concession']` **Celeste Aroun:** "The Arennian consortium has given us two offers. We can sell one shipment at a time at the going price. They'll pay more, and pay sooner, if we let them set the terms and take everything the mine produces for ten years."

1. **"Sign the departures."** `[show if: flag.export_agreement == 'concession']` `[flag: export_order = signed]` `[flag: ore_offtake = concession]` `[federation relation +1]` `→ ore-rail-gate`
   ↳ > **Lionel Pryce:** "I'll give the buyer the signed terms. Let its shipping office know the first date the yard can confirm." `[room: pryce]`
2. **"Sell at the market price, departure by departure."** `[show if: flag.export_agreement != 'concession']` `[flag: export_agreement = standard]` `[flag: export_order = signed]` `[flag: ore_offtake = standard]` `[marne loyalty +1]` `→ ore-rail-gate`
   ↳ > **Tobias Marne:** "I'll enter the market-price terms. Each departure will have its own price and booking."
3. **"Give them the whole output, on their terms."** `[show if: flag.export_agreement != 'concession']` `[flag: export_agreement = concession]` `[flag: export_order = signed]` `[flag: ore_offtake = concession]` `[federation relation +2]` `[zharan relation -1]` `[business opinion_rv +1]` `[nf opinion_rv -1]` `[-1 IDEN]` `→ ore-rail-gate`
   ↳ > **Celeste Aroun:** "They will sign this week. Zharan will ask why it was not shown the sheet."
4. **"Keep the ore in the yard for now."** `[flag: ore_offtake = declined]` `→ ore-rail-gate`
   ↳ > **Tobias Marne:** "Then it waits in the yard, and I explain to Ibira why the trucks are parked."

## ore-rail-gate

`[if: ((flag.project1_operating == 1 || flag.project2_operating == 1 || flag.project.1 == 'operating') && !(flag.project1_operating == 1 && flag.taua_award_scope == 'road')) && (flag.project1_operating == 4 || flag.project2_operating == 4 || flag.project.4 == 'operating') && !flag.ore_on_rail]` `→ ore-rail`

→ water-rail-gate

## ore-rail | Ore on the Railway

⚙️ Mine and railway both open (great-projects combo 1+4). Ibira's ore can go down the river as it does, or by road to the railhead at Tapira and by rail to Katanaí, which is faster and takes it off the cartels' river. It needs the morning slots, which the cooperatives use. Marne wants it; the cooperatives' representative is the same grower the President met in Tapira. `ore_on_rail` = rail / river. Engine (review round 2 B41, the one combination between output projects): with the ore on the railway Ibira ships more and the cartels' share on the river is no longer taken from it (src/game/exports.ts `oreOnRail`), which is what Marne's two lines promise; the cooperatives' lost mornings are the price. The gates read `project.<id>` beside the round flags so that a mine or a railway opened as an extra order reaches this desk.

> **Tobias Marne:** "The rail estimate is two days from the road to the port. The river schedule allows nine. For the rail estimate to work, the freight office needs morning slots for the ore."

> **Celeste Aroun:** "The Tapira cooperatives hold those slots. They will ask what the railway was built for."

1. **"The ore goes by rail. Find the cooperatives another hour."** `[flag: ore_on_rail = rail]` `[infrastructure +2 @ ibira]` `[approval_rv -2 @ tapira]` `[marne loyalty +1]` `→ water-rail-gate`
   ↳ > **Tobias Marne:** "I'll redraw the timetable. The growers get the afternoon."
2. **"The ore keeps to the river. The railway carries what it carries now."** `[flag: ore_on_rail = river]` `→ water-rail-gate`
   ↳ > **Tobias Marne:** "I'll keep the river booking on the freight schedule. The growers keep their railway times."

## water-rail-gate

`[if: (flag.project1_operating == 3 || flag.project2_operating == 3 || flag.project.3 == 'operating') && (flag.project1_operating == 4 || flag.project2_operating == 4 || flag.project.4 == 'operating') && done.p2-sadrah && !flag.zharan_trade]` `→ water-rail`

→ freight-gate

## water-rail | Mognagna's Harvest

⚙️ Water and railway both open (great-projects combo 3+4, with Nima Sadrah). The irrigated land in Mognagna has a harvest to sell for the first time, and a Zharani buyer will take it by rail through Katanaí at a fixed price for five years. Sadrah wants a steady supplier and a second reason for the berth. `zharan_trade` = mognagna / declined. The fixed price is good now and binds later; the 7.1 creditor's visit and the Mognagna campaign stop read it.

> **Nima Sadrah:** "Madam President, now that Mognagna has water, your growers will be looking for a buyer. We'd take the entire harvest by rail and guarantee them the same price for five years." `[room: sadrah]`

> **Celeste Aroun:** "I'd be happy to get that price this year. I'm less sure about the fourth year. Even if the market goes up, we'll still have to sell at today's price."

1. **"Leave Mognagna free to sell where it chooses, year by year."** `[flag: zharan_trade = declined]` `[zharan relation -1]` `→ freight-gate`
   ↳ > **Nima Sadrah:** "As you prefer. The offer does not improve with waiting." `[room: sadrah]`
2. **"Sell Mognagna's harvest to Zharan."** `[flag: zharan_trade = mognagna]` `[zharan relation +1]` `[federation relation -1]` `[household +4 @ mognagna]` `[approval_rv +2 @ mognagna]` `[-1 IDEN]` `→ freight-gate`
   ↳ > **Nima Sadrah:** "I'll send the price to the growers before planting. The first autumn loading dates can go on the freight schedule when the yard confirms them." `[room: sadrah]`

## freight-gate

`[if: (flag.project1_operating == 5 || flag.project2_operating == 5 || flag.project.5 == 'operating') && !flag.river_freight_agreement]` `→ freight`

→ END

## freight | The First Boat Out

Marne unfolds a sheet of brown paper. Six addresses in the same hand, with a greasy circle round each one.

> **Tobias Marne:** "A soap works across the water has offered to buy oil from all six presses. The women who run them sent samples through the post. That's the wrapping."

> **Celeste Aroun:** "They want the first loading hour twice a week. That's when the market boat takes on passengers. Give it to the presses and the boat leaves an hour later. The bus at the other end won't wait."

> `[if: flag.ore_offtake == 'concession' || flag.ore_offtake == 'standard']` **Tobias Marne:** "Where the ore takes up the whole quay, the drums will have to wait for space. There's only one set of scales."

> `[if: flag.cartel_toll || flag.export_disrupted.ibira]` **Tobias Marne:** "The price is for delivery at the port. Anything the carriers pay on the way comes out of what the presses get."

> `[if: since.relation.selvara > 0 && since.relation.orvane > 0 && infrastructure@ibira > flag.baseline.infrastructure.ibira]` **Celeste Aroun:** "The carriers in Selvara and Orvane will take a combined afternoon load if we hire a shed near the landing. The presses will have to bring the drums down the night before."

> `[if: since.relation.torreval < 0 && since.relation.cabral < 0]` **Tobias Marne:** "The two southern quotes have expired. The agent in Cabral won't guarantee a freight price until the canal office in Torreval confirms a date. That's why I've only brought you the order for soap."

1. **"Leave the first hour to the market boat."** `[flag: river_freight_agreement = declined]` `[approval_rv +1 @ ibira]`
   ↳ > **Tobias Marne:** "I'll ring the presses. They're keeping the oil in the school hall until they hear from us."
2. **"Book the oil through to the port. Move the market boat."** `[flag: river_freight_agreement = standard]` `[flag: river_bus = missed]` `[approval_rv -1 @ ibira]`
   ↳ > **Celeste Aroun:** "I'll have the boat office change the notice at both ends. Anyone going on by bus will have to take the afternoon service."
3. **"Take the order and pay for a connecting bus."** `[cost: 4 FC]` `[flag: river_freight_agreement = standard]` `[flag: river_bus = connected]`
   ↳ > **Tobias Marne:** "The driver wants a name to put on the board. I'll tell him to write 'Market boat' in big letters. Half the people coming off it have never been to town."
4. **"Rent the shed for two. Keep the morning boat and use the afternoon carriers."** `[show if: since.relation.selvara > 0 && since.relation.orvane > 0 && infrastructure@ibira > flag.baseline.infrastructure.ibira]` `[cost: 2 FC]` `[flag: river_freight_agreement = standard]` `[flag: river_bus = original]` `[flag: overnight_oil = true]` `[household -0.3 @ ibira]`
   ↳ > **Tobias Marne:** "The presses will pay the night porter. I'll put the key in the cooperative's name."

→ END
