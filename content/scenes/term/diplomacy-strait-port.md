---
id: diplomacy-strait-port
title: "The Agreement at the Port"
kind: briefing
location: katanai
required: false
background: port-office
portraits: [aroun]
chapter: 4
turn: 1
when: "done.p2-mondrath && flag.mondrath_reply == 3 && !flag.term_ending"
---

## opening

The port authority lends you a room overlooking the passenger hall. A ferry attendant brings the current notices in from the hall and spreads them across the end of the table.

> **Celeste Aroun:** "Mondrath has answered our invitation. Their delegation can discuss the announced fifteen percent pilotage increase and when it should be reviewed. Vassel's office has our invitation. I'm waiting for them to confirm which sailings they could take."

> **Mondrathi delegate:** "I can take a proposal on charges and review dates back to the Chancellery. I'd like to leave sovereignty outside the text."

1. **"Ask them to hold the existing charge pending a joint review."** `[flag: strait_port_terms = hold_charge_proposed]`
   ↳ > **Mondrathi delegate:** "I'll take that wording home. The port should use the current notice until the Chancellery answers."
2. **"Ask the port authority to verify alternative capacity."** `[flag: strait_port_terms = capacity_requested]`
   ↳ > **Celeste Aroun:** "I'll ask the operators for departures they can commit to. Until then the attendant keeps today's timetable."
3. **"Leave the current arrangements in force."** `[flag: strait_port_terms = current]`
   ↳ The attendant gathers the notices and returns to the passenger hall.
