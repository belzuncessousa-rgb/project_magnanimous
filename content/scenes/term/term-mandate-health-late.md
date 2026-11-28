---
id: term-mandate-health-late
title: "Owin Dara — Final instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.second_budget_signed && flag.mandate_open.health"
background: president-office
portraits: []
chapter: 6
turn: 2
---

## opening

> **Owin Dara:** "The clinics need people on the rota. A payment can reach a household sooner. Which should my office start with?"

1. **"Staff additional clinics"** `[show if: !flag.initiative.public_health]` `[flag: mandate.public_health = true]`
   ↳ > **Owin Dara:** "I’ll ask the offices which sessions they can actually cover."
2. **"Expand household transfers"** `[show if: !flag.initiative.transfers]` `[flag: mandate.transfers = true]`
   ↳ > **Owin Dara:** "The district offices can confirm who receives the payments as they go out."
3. **"Keep the current instructions."**
   ↳ > **Owin Dara:** "I’ll leave the existing work on its schedule."
