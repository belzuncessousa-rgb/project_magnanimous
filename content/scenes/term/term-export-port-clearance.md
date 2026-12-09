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

> **Tobias Marne:** "Our loads were still at the gate when the ship sailed. The board says the first berths available tomorrow will go to the cargo that's already inside."

> **Port delegate:** "The director's agreed we can share a slot. My members want the hours in writing and time left for the cooperatives to unload. I've checked with the buyer. They'll take one departure."

1. **"Register the shared window and post the crews' hours."** `[flag: rail_export_port_clearance = shared]` `[flag: rail_export_review = released]`
   ↳ The director, delegate and buyer file matching copies. Dispatch posts the next berth window beside the crews' hours.
2. **"Keep the signed order and wait for a berth."** `[flag: rail_export_port_decision = wait]`
   ↳ The director telephones the yard. "Leave the loads where they are. I'll ring the minute there's a berth." The buyer wants to know whether to cancel the order. He asks her to keep it open.
