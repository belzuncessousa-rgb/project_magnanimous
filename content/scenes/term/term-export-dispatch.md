---
id: term-export-dispatch
title: "The First Waybill"
kind: briefing
location: tapira
required: false
when: "flag.rail_export_dispatched && !flag.rail_export_suspended"
background: president-office
portraits: [marne]
---

## opening

Marne lays the railway's waybill beside a receipt signed by the buyer. The two carry the same consignment number.

> **Tobias Marne:** "The buyer signed for this load. See the number here? It matches the railway's copy. That's all the depot needs to close the books on it."

> `[if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` **Cooperative secretary:** "Our truck lost its morning slot. By the time the afternoon load reaches the market, the stalls have closed. These are the orders we brought back."

> `[if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` **Lara Vento:** "How late were you?"

> `[if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` **Cooperative secretary:** "The last woman was packing up when we got there. She took a look at what we'd brought and asked if we could come back in the morning."

`[if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` The secretary passes you the orders. Marne moves the waybill out of the way.

> `[if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` **Tobias Marne:** "I asked the buyer if we could have those mornings back. They'll agree if we cut the order to one departure and let the cooperatives share it. Otherwise we're on the timetable we signed."

1. **"Keep the reserved export schedule."** `[show if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` `[flag: rail_export_review = retained]` `[zharan relation +1]`
   ↳ The operator renews the morning reservations. The cooperatives can still use the afternoon run under the posted terms.
2. **"Accept one shared departure and restore the morning bookings."** `[show if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` `[flag: rail_export_review = released]`
   ↳ The buyer countersigns the smaller order. The yard restores the cooperative times for the next loading day.
3. **"Send the shared timetable to both desks."** `[show if: flag.rail_export_order == 'shared' || flag.rail_export_port_clearance]`
   ↳ The yard and the customs desk post the same times for producers and the buyer.
