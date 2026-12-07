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

> **Tobias Marne:** "Here is the first load the buyer signed for. The depot can use this copy to close its dispatch record."

> `[if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` **Cooperative secretary:** "Our truck lost its morning slot. By the time the afternoon load reaches the market, the stalls have closed. These are the orders we brought back."

> `[if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` **Tobias Marne:** "The buyer will release the morning slots if we reduce its order to one shared departure. We can also keep the signed schedule."

1. **"Keep the reserved export schedule."** `[show if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` `[flag: rail_export_review = retained]` `[zharan relation +1]`
   ↳ The operator renews the morning reservations. The cooperatives can still use the afternoon run under the posted terms.
2. **"Accept one shared departure and restore the morning bookings."** `[show if: flag.rail_export_order == 'reserved' && !flag.rail_export_port_clearance]` `[flag: rail_export_review = released]`
   ↳ The buyer countersigns the smaller order. The yard restores the cooperative times for the next loading day.
3. **"Send the shared timetable to both desks."** `[show if: flag.rail_export_order == 'shared' || flag.rail_export_port_clearance]`
   ↳ The yard and the customs desk post the same times for producers and the buyer.
