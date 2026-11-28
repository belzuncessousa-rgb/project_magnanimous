---
id: term-results
title: "First Results in the Districts"
kind: briefing
location: capital
required: true
scheduled: true
background: president-office
portraits: [dara, livia]
chapter: 3
turn: 1
---

## opening

> `[if: flag.initiative.public_health]` **Owin Dara:** "The first funded staff are on the rota. The office still has a list of patients it cannot see."

> `[if: flag.initiative.transfers]` **Owin Dara:** "The district has confirmed its first payments. I want the next report to include the households it could not reach."

> `[if: flag.budget.health == 'cut']` **District administrator:** "The amended rota is on the door. People are still arriving with the old copy."

> `[if: flag.budget.health != 'cut' && !flag.initiative.public_health && !flag.initiative.transfers]` **District administrator:** "We are working the same hours as before the budget. The requests we couldn’t answer are still here."

1. **"Bring the office’s answer back with the original request."** `[flag: results_review = followup]`
   ↳ > **Livia Harvan:** "I’ll keep both together so we can see what was actually agreed."
2. **"Keep the existing instructions."** `[flag: results_review = keep]`
