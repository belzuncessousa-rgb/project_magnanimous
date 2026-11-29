---
id: term-export-order
title: "The Loading Schedule"
kind: briefing
location: capital
required: false
when: "(flag.project1_operating == 4 || flag.project2_operating == 4) && (flag.rail_equipment_loan_drawn || flag.arenza_terms == 'signed')"
background: president-office
portraits: [aroun, marne]
chapter: 7
turn: 1
---

## opening

> **Celeste Aroun:** "The yard has checked the offers on this sheet. The buyers need a booking before they send their first order to the depot."

> `[if: flag.rail_equipment_loan_drawn]` **Celeste Aroun:** "The Zharani buyer will take two departures a week for the rest of the term if we reserve the morning slots. The small cooperatives use those slots now. The supplier loan is due under its own terms whichever schedule you choose."

> `[if: flag.arenza_terms == 'signed']` **Tobias Marne:** "The Arenzan buyer can take one shared departure a week. The commission has confirmed the customs hours. We'll leave the current farm bookings in place."

1. **"Sign the Zharani order with reserved morning slots."** `[show if: flag.rail_equipment_loan_drawn]` `[flag: rail_export_order = reserved]`
   ↳ The operator sends the accepted order to the buyer and sends revised loading times to the cooperatives.
2. **"Sign the Arenzan order on the shared schedule."** `[show if: flag.arenza_terms == 'signed']` `[flag: rail_export_order = shared]`
   ↳ The operator issues the buyer a booking and leaves the cooperative times on the board.
3. **"Keep the yard on its current schedule."** `[flag: rail_export_order = declined]`
   ↳ The operator sends back the unsigned terms and keeps the current bookings.
