---
id: term-port
title: "Names for the Port"
kind: briefing
location: capital
required: false
scheduled: true
background: president-office
portraits: []
chapter: 2
turn: 1
---

## opening

> **Livia Harvan:** "You can ask them for names. An appointment is a separate instruction."

1. **"Use the independent shortlist."** `[flag: port_appointed = merit]`
   ↳ > **Livia Harvan:** "I’ll send the published requirements with the decision."
2. **"Appoint the qualified OPP nominee."** `[show if: flag.opp_price_1 == 1 || flag.opp_price_1 == 2]` `[flag: port_appointed = opp]` `[opp opinion +2]`
   ↳ > **Caio Mertens:** "I’ll give them this decision, and ask for their position when they see the budget."
3. **"Keep the acting director."** `[flag: port_appointed = acting]`
   ↳ > **Livia Harvan:** "The acting authority stays in place."
