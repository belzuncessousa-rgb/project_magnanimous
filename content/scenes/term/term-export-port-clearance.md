---
id: term-export-port-clearance
title: "The Loads at the Gate"
kind: briefing
location: ibicui
required: false
when: "flag.rail_export_suspended"
background: president-office
portraits: [marne]
---

## opening

> **Tobias Marne:** "Our loads missed the ship while they waited at the gate. Out of the berths working tomorrow, the board gives the first hours to the cargo already inside."

> **Port delegate:** "The director and our members have agreed to one shared unloading window if the revised schedule leaves time for the cooperatives and gives the crews the hours in writing. The buyer will accept one departure."

1. **"Register the shared window and post the crews' hours."** `[flag: rail_export_port_clearance = shared]` `[flag: rail_export_review = released]`
   ↳ The director, delegate and buyer file matching copies. Dispatch posts the next berth window beside the crews' hours.
2. **"Keep the signed order and wait for a berth."** `[flag: rail_export_port_decision = wait]`
   ↳ The director leaves the loads on the waiting list. The buyer keeps the order open pending a new berth notice.
